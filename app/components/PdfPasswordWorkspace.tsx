"use client";

import { useEffect, useRef, useState } from "react";
import type { Qpdf } from "@mssio/qpdf-wasm";
import { Check, Download, Eye, EyeOff, LockKeyhole, UnlockKeyhole } from "lucide-react";
import { translate, type LanguageCode } from "../lib/i18n";

type PdfPasswordWorkspaceProps = {
  file: File;
  language: LanguageCode;
  mode: "protect" | "unlock";
};

export default function PdfPasswordWorkspace({
  file,
  language,
  mode,
}: PdfPasswordWorkspaceProps) {
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [showPasswords, setShowPasswords] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState<number | null>(null);
  const [output, setOutput] = useState<Blob | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [warnings, setWarnings] = useState<string[]>([]);
  const qpdfRef = useRef<Qpdf | null>(null);
  const runIdRef = useRef(0);
  const isProtecting = mode === "protect";
  const t = (text: string) => translate(language, text);

  useEffect(() => () => {
    runIdRef.current += 1;
    qpdfRef.current?.terminate();
    qpdfRef.current = null;
  }, []);

  async function processPdf(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (processing) return;

    if (isProtecting && password !== confirmation) {
      setError(t("Passwords do not match."));
      return;
    }

    const runId = ++runIdRef.current;
    setProcessing(true);
    setProgress(null);
    setOutput(null);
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

      const result = isProtecting
        ? await qpdf.encrypt(file, {
            userPassword: password,
            ownerPassword: password,
            bits: 256,
            onProgress: (value) => {
              if (runId === runIdRef.current) setProgress(value);
            },
          })
        : await qpdf.decrypt(file, {
            password,
            onProgress: (value) => {
              if (runId === runIdRef.current) setProgress(value);
            },
          });
      if (runId !== runIdRef.current) return;

      setOutput(new Blob([result.output], { type: "application/pdf" }));
      setWarnings(result.warnings);
      setPassword("");
      setConfirmation("");
    } catch (processingError) {
      if (runId !== runIdRef.current) return;
      console.error(`Could not ${isProtecting ? "protect" : "unlock"} PDF.`, processingError);
      if (
        processingError instanceof Error &&
        "code" in processingError &&
        processingError.code === "INVALID_PASSWORD"
      ) {
        setError(t("The password is incorrect, or this PDF cannot be unlocked with the supplied password."));
      } else {
        const reason = processingError instanceof Error
          ? processingError.message
          : t("Unknown PDF processing error.");
        setError(`${t(isProtecting ? "Could not protect this PDF." : "Could not unlock this PDF.")} ${reason}`);
      }
    } finally {
      if (qpdf && qpdfRef.current === qpdf) {
        qpdfRef.current = null;
        qpdf.terminate();
      }
      if (runId === runIdRef.current) setProcessing(false);
    }
  }

  function downloadPdf() {
    if (!output) return;
    const url = URL.createObjectURL(output);
    const link = window.document.createElement("a");
    link.href = url;
    link.download = `${file.name.replace(/\.pdf$/i, "")}-${isProtecting ? "protected" : "unlocked"}.pdf`;
    window.document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const PasswordIcon = isProtecting ? LockKeyhole : UnlockKeyhole;

  return (
    <section className="mx-auto max-w-3xl overflow-hidden rounded-xl border-2 border-orange-500 bg-white text-left shadow-lg shadow-orange-950/5">
      <header className="bg-gradient-to-r from-slate-950 via-slate-900 to-orange-950 px-5 py-5 text-white sm:px-7">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-orange-500/15 text-orange-300 ring-1 ring-orange-300/20">
            <PasswordIcon aria-hidden="true" className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <h2 className="text-xl font-bold">
              {t(isProtecting ? "Protect your PDF" : "Unlock your PDF")}
            </h2>
            <p className="mt-1 truncate text-sm text-slate-300">{file.name}</p>
          </div>
        </div>
      </header>

      <div className="space-y-5 p-5 sm:p-7">
        <p className="text-sm leading-6 text-slate-600">
          {t(isProtecting
            ? "Set a password to encrypt this PDF with AES-256."
            : "Enter the password to remove encryption and download an unlocked copy.")}
        </p>

        <form onSubmit={processPdf} className="space-y-4">
          <div className="relative">
            <label htmlFor="pdf-password" className="mb-2 block text-sm font-semibold text-slate-800">
              {t(isProtecting ? "Password" : "PDF password")}
            </label>
            <input
              id="pdf-password"
              type={showPasswords ? "text" : "password"}
              autoComplete={isProtecting ? "new-password" : "current-password"}
              required
              minLength={isProtecting ? 8 : undefined}
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setError(null);
                setOutput(null);
              }}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 pr-12 text-sm text-slate-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
            />
            {isProtecting && (
              <button
                type="button"
                onClick={() => setShowPasswords((visible) => !visible)}
                className="absolute right-3 top-[2.4rem] rounded p-1 text-slate-500 transition hover:text-orange-700"
                aria-label={t(showPasswords ? "Hide password" : "Show password")}
              >
                {showPasswords
                  ? <EyeOff aria-hidden="true" className="h-4 w-4" />
                  : <Eye aria-hidden="true" className="h-4 w-4" />}
              </button>
            )}
          </div>

          {isProtecting && (
            <div>
              <label htmlFor="pdf-password-confirm" className="mb-2 block text-sm font-semibold text-slate-800">
                {t("Confirm password")}
              </label>
              <input
                id="pdf-password-confirm"
                type={showPasswords ? "text" : "password"}
                autoComplete="new-password"
                required
                minLength={8}
                value={confirmation}
                onChange={(event) => {
                  setConfirmation(event.target.value);
                  setError(null);
                  setOutput(null);
                }}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              />
              <p className="mt-2 text-xs leading-5 text-slate-500">
                {t("Use at least 8 characters. Keep this password safe; it cannot be recovered if you forget it.")}
              </p>
            </div>
          )}

          {error && (
            <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm leading-6 text-red-800" role="alert">
              {error}
            </p>
          )}

          {processing && (
            <div className="space-y-2" role="status" aria-live="polite">
              <div className="flex items-center justify-between gap-3 text-sm text-slate-600">
                <span>{t("Processing PDF…")}</span>
                {progress !== null && <span>{progress}%</span>}
              </div>
              <progress
                className="h-2 w-full accent-orange-600"
                max={100}
                value={progress ?? undefined}
                aria-label={t("PDF processing progress")}
              />
            </div>
          )}

          <button
            type="submit"
            disabled={processing}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-orange-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-orange-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {processing
              ? t("Processing…")
              : t(isProtecting ? "Encrypt PDF" : "Unlock PDF")}
          </button>
        </form>

        {output && (
          <div className="space-y-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
            <div className="flex items-center gap-2 text-sm font-semibold" role="status">
              <Check aria-hidden="true" className="h-5 w-5 flex-none" />
              {t(isProtecting ? "Your PDF is now password protected." : "Your PDF is now unlocked.")}
            </div>
            <button
              type="button"
              onClick={downloadPdf}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
            >
              <Download aria-hidden="true" className="h-4 w-4" />
              {t(isProtecting ? "Download protected PDF" : "Download unlocked PDF")}
            </button>
          </div>
        )}

        {warnings.length > 0 && (
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
            <p className="mb-2 font-semibold">{t("QPDF reported warnings:")}</p>
            <ul className="list-inside list-disc space-y-1">
              {warnings.map((warning, index) => (
                <li key={`${warning}-${index}`}>{warning}</li>
              ))}
            </ul>
          </div>
        )}

        <p className="border-t border-slate-100 pt-4 text-xs leading-5 text-slate-500">
          {t("Your file is processed in your browser and is not uploaded. The original PDF is not changed.")}
        </p>
      </div>
    </section>
  );
}
