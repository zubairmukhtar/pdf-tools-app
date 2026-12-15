"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Qpdf } from "@mssio/qpdf-wasm";
import { Check, Download, RefreshCw } from "lucide-react";
import { translate, type LanguageCode } from "../lib/i18n";

type PdfCompressionWorkspaceProps = {
  file: File;
  language: LanguageCode;
};

function formatFileSize(bytes: number, language: LanguageCode) {
  const units = ["B", "KB", "MB", "GB", "TB"];
  if (bytes < 1024) return `${bytes} B`;

  const unitIndex = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1,
  );
  const value = bytes / 1024 ** unitIndex;
  return `${new Intl.NumberFormat(language, { maximumFractionDigits: 1 }).format(value)} ${units[unitIndex]}`;
}

export default function PdfCompressionWorkspace({
  file,
  language,
}: PdfCompressionWorkspaceProps) {
  const [compressedFile, setCompressedFile] = useState<Blob | null>(null);
  const [compressing, setCompressing] = useState(false);
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [warnings, setWarnings] = useState<string[]>([]);
  const qpdfRef = useRef<Qpdf | null>(null);
  const runIdRef = useRef(0);
  const t = useCallback(
    (text: string, values?: Record<string, string | number>) =>
      translate(language, text, values),
    [language],
  );

  const compress = useCallback(async () => {
    const runId = ++runIdRef.current;
    setCompressedFile(null);
    setCompressing(true);
    setProgress(null);
    setError(null);
    setWarnings([]);

    let qpdf: Qpdf | null = null;
    try {
      const { createQpdf } = await import("@mssio/qpdf-wasm");
      if (runId !== runIdRef.current) return;

      qpdf = await createQpdf();
      if (runId !== runIdRef.current) {
        qpdf.terminate();
        return;
      }
      qpdfRef.current = qpdf;

      const result = await qpdf.compress(file, {
        level: 9,
        onProgress: (value) => {
          if (runId === runIdRef.current) setProgress(value);
        },
      });
      if (runId !== runIdRef.current) return;

      setCompressedFile(new Blob([result.output], { type: "application/pdf" }));
      setWarnings(result.warnings);
    } catch (compressionError) {
      if (runId !== runIdRef.current) return;
      console.error("Could not compress PDF.", compressionError);
      const reason = compressionError instanceof Error
        ? compressionError.message
        : t("Unknown compression error.");
      setError(`${t("Could not compress this PDF.")} ${reason}`);
    } finally {
      if (qpdf && qpdfRef.current === qpdf) {
        qpdfRef.current = null;
        qpdf.terminate();
      }
      if (runId === runIdRef.current) setCompressing(false);
    }
  }, [file, t]);

  useEffect(() => {
    const timer = window.setTimeout(() => void compress(), 0);
    return () => {
      window.clearTimeout(timer);
      runIdRef.current += 1;
      qpdfRef.current?.terminate();
      qpdfRef.current = null;
    };
  }, [compress]);

  function downloadCompressedFile() {
    if (!compressedFile) return;
    const url = URL.createObjectURL(compressedFile);
    const link = window.document.createElement("a");
    link.href = url;
    link.download = `${file.name.replace(/\.pdf$/i, "")}-compressed.pdf`;
    window.document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const compressedSize = compressedFile?.size;
  const bytesSaved = compressedSize === undefined ? 0 : file.size - compressedSize;
  const percentage = file.size > 0 && compressedSize !== undefined
    ? Math.abs((bytesSaved / file.size) * 100)
    : 0;
  const percentageText = new Intl.NumberFormat(language, {
    maximumFractionDigits: 1,
  }).format(percentage);

  return (
    <section className="mx-auto max-w-5xl overflow-hidden rounded-xl border-2 border-orange-500 bg-white text-left shadow-lg shadow-orange-950/5">
      <header className="bg-neutral-950 px-5 py-5 text-white sm:px-7">
        <h2 className="text-xl font-bold">{t("PDF compression results")}</h2>
        <p className="mt-1 break-all text-sm text-slate-300">{file.name}</p>
      </header>

      <div className="space-y-6 p-5 sm:p-7">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-sm font-semibold text-slate-500">
              {t("Original size")}
            </p>
            <p className="mt-2 text-2xl font-extrabold text-slate-900">
              {formatFileSize(file.size, language)}
            </p>
          </div>
          <div className="rounded-xl border border-orange-200 bg-orange-50 p-5">
            <p className="text-sm font-semibold text-orange-800">
              {t("Compressed size")}
            </p>
            <p className="mt-2 text-2xl font-extrabold text-slate-900">
              {compressedFile
                ? formatFileSize(compressedFile.size, language)
                : compressing
                  ? t("Compressing…")
                  : t("Not available")}
            </p>
          </div>
        </div>

        {compressing && (
          <div className="space-y-2" role="status" aria-live="polite">
            <div className="flex items-center justify-between gap-3 text-sm text-slate-600">
              <span>
                {progress === null
                  ? t("Preparing your PDF…")
                  : t("Compressing PDF…")}
              </span>
              {progress !== null && <span>{progress}%</span>}
            </div>
            <progress
              className="h-2 w-full accent-orange-600"
              max={100}
              value={progress ?? undefined}
              aria-label={t("Compression progress")}
            />
          </div>
        )}

        {compressedFile && (
          <div
            className={`flex items-start gap-3 rounded-xl border p-4 ${
              bytesSaved > 0
                ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                : "border-amber-200 bg-amber-50 text-amber-950"
            }`}
            role="status"
          >
            <Check aria-hidden="true" className="mt-0.5 h-5 w-5 flex-none" />
            <p className="text-sm font-semibold leading-6">
              {bytesSaved > 0
                ? t("Reduced by {percent}% ({size} saved).", {
                    percent: percentageText,
                    size: formatFileSize(bytesSaved, language),
                  })
                : bytesSaved === 0
                  ? t("The compressed file is the same size as the original.")
                  : t("The optimized output is {percent}% larger than the original.", {
                      percent: percentageText,
                    })}
            </p>
          </div>
        )}

        {error && (
          <p
            className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-800"
            role="alert"
          >
            {error}
          </p>
        )}

        {warnings.length > 0 && (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
            <p className="mb-2 font-semibold">{t("QPDF reported warnings:")}</p>
            <ul className="list-inside list-disc space-y-1">
              {warnings.map((warning, index) => (
                <li key={`${warning}-${index}`}>{warning}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-wrap gap-3">
          {compressedFile && (
            <button
              type="button"
              onClick={downloadCompressedFile}
              className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-orange-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
            >
              <Download aria-hidden="true" className="h-4 w-4" />
              {t(bytesSaved >= 0 ? "Download compressed PDF" : "Download recompressed PDF")}
            </button>
          )}
          {!compressing && (
            <button
              type="button"
              onClick={() => void compress()}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
            >
              <RefreshCw aria-hidden="true" className="h-4 w-4" />
              {t("Compress again")}
            </button>
          )}
        </div>

        <p className="border-t border-slate-100 pt-4 text-sm leading-6 text-slate-500">
          {t("Your PDF is processed in your browser. Text remains selectable and vector graphics stay as vectors; image-heavy or already optimized PDFs may see little or no size reduction.")}
        </p>
      </div>
    </section>
  );
}
