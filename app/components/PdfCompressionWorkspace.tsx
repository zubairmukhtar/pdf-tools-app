"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { Qpdf } from "@mssio/qpdf-wasm";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Download,
  Plus,
  RotateCw,
  Trash2,
} from "lucide-react";
import { translate, type LanguageCode } from "../lib/i18n";

type PdfCompressionWorkspaceProps = {
  file: File;
  language: LanguageCode;
  onFileChange: (file: File | null) => void;
};

type CompressionLevel = "less" | "recommended" | "extreme";
type RotationAngle = 0 | 90 | 180 | 270;
type CompressionOption = {
  id: CompressionLevel;
  title: string;
  description: string;
  qpdfLevel: number;
  estimatedRatio: number;
};

const compressionOptions: CompressionOption[] = [
  {
    id: "less",
    title: "LESS COMPRESSION",
    description: "High quality, less compression",
    qpdfLevel: 1,
    estimatedRatio: 0.94,
  },
  {
    id: "recommended",
    title: "RECOMMENDED COMPRESSION",
    description: "Good quality, good compression",
    qpdfLevel: 6,
    estimatedRatio: 0.87,
  },
  {
    id: "extreme",
    title: "EXTREME COMPRESSION",
    description: "Lossless, strongest stream compression",
    qpdfLevel: 9,
    estimatedRatio: 0.8,
  },
];

const rotationAngles = [0, 90, 180, 270] as const;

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
  onFileChange,
}: PdfCompressionWorkspaceProps) {
  const [step, setStep] = useState<"file" | "level" | "results">("file");
  const [compressionLevel, setCompressionLevel] =
    useState<CompressionLevel>("recommended");
  const [rotation, setRotation] = useState<RotationAngle>(0);
  const [thumbnail, setThumbnail] = useState<string | null>(null);
  const [previewError, setPreviewError] = useState<string | null>(null);
  const [compressedFile, setCompressedFile] = useState<Blob | null>(null);
  const [compressing, setCompressing] = useState(false);
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [warnings, setWarnings] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const qpdfRef = useRef<Qpdf | null>(null);
  const runIdRef = useRef(0);
  const t = useCallback(
    (text: string, values?: Record<string, string | number>) =>
      translate(language, text, values),
    [language],
  );

  useEffect(() => {
    let cancelled = false;

    async function createThumbnail() {
      setThumbnail(null);
      setPreviewError(null);
      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = new URL(
          "pdfjs-dist/build/pdf.worker.min.mjs",
          import.meta.url,
        ).toString();
        const pdfDocument = await pdfjs.getDocument({ data: await file.arrayBuffer() }).promise;
        const page = await pdfDocument.getPage(1);
        const viewport = page.getViewport({ scale: 0.5 });
        const canvas = window.document.createElement("canvas");
        const context = canvas.getContext("2d");
        if (!context) throw new Error("Unable to create a PDF preview.");
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        await page.render({ canvas, canvasContext: context, viewport }).promise;
        if (!cancelled) setThumbnail(canvas.toDataURL("image/jpeg", 0.82));
        await pdfDocument.cleanup();
      } catch (previewError) {
        if (cancelled) return;
        console.error("Could not preview PDF.", previewError);
        setPreviewError(t("Could not preview this PDF."));
      }
    }

    void createThumbnail();
    return () => {
      cancelled = true;
    };
  }, [file, t]);

  useEffect(() => () => {
    runIdRef.current += 1;
    qpdfRef.current?.terminate();
    qpdfRef.current = null;
  }, []);

  const compress = useCallback(async () => {
    const runId = ++runIdRef.current;
    const option = compressionOptions.find(({ id }) => id === compressionLevel);
    if (!option) return;

    setCompressedFile(null);
    setCompressing(true);
    setProgress(null);
    setError(null);
    setWarnings([]);
    setStep("results");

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

      let input: File | Uint8Array = file;
      let collectedWarnings: string[] = [];
      if (rotation !== 0) {
        const rotated = await qpdf.rotate(file, [{ angle: rotation }]);
        input = rotated.output;
        collectedWarnings = rotated.warnings;
      }

      const result = await qpdf.compress(input, {
        level: option.qpdfLevel,
        onProgress: (value) => {
          if (runId === runIdRef.current) setProgress(value);
        },
      });
      if (runId !== runIdRef.current) return;

      setCompressedFile(new Blob([result.output], { type: "application/pdf" }));
      setWarnings([...collectedWarnings, ...result.warnings]);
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
  }, [compressionLevel, file, rotation, t]);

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
      {step === "file" && (
        <>
          <div className="flex min-h-12 items-center justify-between gap-3 bg-orange-500 px-5 py-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex h-8 w-8 items-center justify-center rounded-md bg-white text-slate-700 transition hover:bg-orange-100"
              title={t("Add PDF")}
              aria-label={t("Add PDF")}
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={() => setRotation((current) =>
                  rotationAngles[(rotationAngles.indexOf(current) + 1) % rotationAngles.length],
                )}
                className="workspace-action"
              >
                <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                {t("Rotate All")}
              </button>
              <button
                type="button"
                onClick={() => onFileChange(null)}
                className="workspace-action"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                {t("Delete All")}
              </button>
            </div>
          </div>

          <div className="min-h-56 p-6 sm:p-7">
            <div className="flex flex-wrap items-start gap-5">
              <div className="flex h-40 w-32 flex-col items-center rounded-lg border border-slate-200 bg-slate-100 p-2 shadow-sm">
                <div className="flex h-[124px] w-full items-center justify-center overflow-hidden">
                  {thumbnail ? (
                    <Image
                      src={thumbnail}
                      alt={t("Preview of {fileName}", { fileName: file.name })}
                      width={100}
                      height={110}
                      unoptimized
                      className="max-h-full max-w-full bg-white object-contain shadow-sm"
                      style={{ transform: `rotate(${rotation}deg)` }}
                    />
                  ) : previewError ? (
                    <span className="px-1 text-center text-xs text-red-700" role="alert">
                      {previewError}
                    </span>
                  ) : (
                    <span
                      className="h-5 w-5 animate-spin rounded-full border-2 border-orange-200 border-t-orange-600"
                      role="status"
                      aria-label={t("Loading PDF preview")}
                    />
                  )}
                </div>
                <span className="mt-1 w-full truncate text-center text-xs text-slate-700" title={file.name}>
                  {file.name}
                </span>
              </div>
            </div>
          </div>

          <div className="flex justify-center bg-orange-500 px-5 py-2">
            <button
              type="button"
              onClick={() => setStep("level")}
              className="rounded-md bg-white px-5 py-2 text-base font-bold text-slate-800 shadow-sm transition hover:bg-orange-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {t("Select Compression Level")}
            </button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf,.pdf"
            onChange={(event) => {
              const nextFile = event.target.files?.[0];
              if (nextFile) onFileChange(nextFile);
              event.target.value = "";
            }}
            className="hidden"
          />
        </>
      )}

      {step === "level" && (
        <div className="mx-auto max-w-lg p-5 sm:p-7">
          <h2 className="mb-5 text-center text-xl font-extrabold text-slate-800">
            {t("Select compression level")}
          </h2>
          <fieldset className="space-y-3">
            <legend className="sr-only">{t("Select compression level")}</legend>
            {compressionOptions.map((option) => (
              <label
                key={option.id}
                className={`flex cursor-pointer items-center gap-4 rounded-md border px-4 py-3 transition ${
                  compressionLevel === option.id
                    ? "border-orange-500 shadow-md shadow-orange-950/10"
                    : "border-orange-100 hover:border-orange-300"
                }`}
              >
                <input
                  type="radio"
                  name="compression-level"
                  value={option.id}
                  checked={compressionLevel === option.id}
                  onChange={() => setCompressionLevel(option.id)}
                  className="accent-blue-600"
                />
                <span className="min-w-0 text-left">
                  <span className="block text-xs font-extrabold text-slate-900">
                    {t(option.title)}{" "}
                    <span className="font-semibold">({t(option.description)})</span>
                  </span>
                  <span className="mt-0.5 block text-xs font-bold text-orange-500">
                    {t("Estimated size: ~ {size}", {
                      size: formatFileSize(file.size * option.estimatedRatio, language),
                    })}
                  </span>
                </span>
              </label>
            ))}
          </fieldset>
          <p className="mt-3 text-xs leading-5 text-slate-500">
            {t("Estimates are approximate. QPDF compression is lossless and actual results depend on the PDF contents.")}
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setStep("file")}
              className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {t("Back")}
            </button>
            <button
              type="button"
              onClick={() => void compress()}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-orange-500 px-5 py-2.5 text-base font-semibold text-white transition hover:bg-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
              {t("Compress File")}
            </button>
          </div>
        </div>
      )}

      {step === "results" && (
        <>
          <header className="bg-neutral-950 px-5 py-5 text-white sm:px-7">
            <h2 className="text-xl font-bold">{t("PDF compression results")}</h2>
            <p className="mt-1 break-all text-sm text-slate-300">{file.name}</p>
          </header>

          <div className="space-y-6 p-5 sm:p-7">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm font-semibold text-slate-500">{t("Original size")}</p>
                <p className="mt-2 text-2xl font-extrabold text-slate-900">
                  {formatFileSize(file.size, language)}
                </p>
              </div>
              <div className="rounded-xl border border-orange-200 bg-orange-50 p-5">
                <p className="text-sm font-semibold text-orange-800">{t("Compressed size")}</p>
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
                    {progress === null ? t("Preparing your PDF…") : t("Compressing PDF…")}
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
                <>
                  <button
                    type="button"
                    onClick={() => setStep("level")}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
                  >
                    <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                    {t("Back to compression levels")}
                  </button>
                  {error && (
                    <button
                      type="button"
                      onClick={() => void compress()}
                      className="rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
                    >
                      {t("Try again")}
                    </button>
                  )}
                </>
              )}
            </div>

            <p className="border-t border-slate-100 pt-4 text-sm leading-6 text-slate-500">
              {t("Your PDF is processed in your browser. Text remains selectable and vector graphics stay as vectors; image-heavy or already optimized PDFs may see little or no size reduction.")}
            </p>
          </div>
        </>
      )}
    </section>
  );
}
