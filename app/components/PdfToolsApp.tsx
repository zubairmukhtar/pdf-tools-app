"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { jsPDF } from "jspdf";
import mammoth from "mammoth";
import Link from "next/link";
import PdfWorkspace from "./PdfWorkspace";
import PdfCompressionWorkspace from "./PdfCompressionWorkspace";
import PdfPasswordWorkspace from "./PdfPasswordWorkspace";
import BrandMark from "./BrandMark";
import CloudPdfPicker from "./CloudPdfPicker";
import {
  ChevronDown,
  Upload,
  X,
} from "lucide-react";
import {
  getLanguageSnapshot,
  getServerLanguageSnapshot,
  languages,
  saveLanguage,
  subscribeToLanguage,
  translate,
  type LanguageCode,
} from "../lib/i18n";
import { getToolPath, tools, type Tool } from "../lib/tools";

const submenuIconColors: Record<string, string> = {
  "merge-pdf": "bg-violet-100 text-violet-700",
  "rotate-pdf": "bg-sky-100 text-sky-700",
  "remove-pages": "bg-rose-100 text-rose-700",
  "organize-pdf": "bg-cyan-100 text-cyan-700",
  "compress-pdf": "bg-blue-100 text-blue-700",
  "grayscale-pdf": "bg-slate-200 text-slate-700",
  "extract-pdf-pages": "bg-amber-100 text-amber-700",
  "repair-pdf": "bg-red-100 text-red-700",
  "jpg-to-pdf": "bg-orange-100 text-orange-700",
  "png-to-pdf": "bg-emerald-100 text-emerald-700",
  "bmp-to-pdf": "bg-lime-100 text-lime-700",
  "tiff-to-pdf": "bg-teal-100 text-teal-700",
  "word-to-pdf": "bg-indigo-100 text-indigo-700",
  "powerpoint-to-pdf": "bg-fuchsia-100 text-fuchsia-700",
  "txt-to-pdf": "bg-purple-100 text-purple-700",
  "excel-to-pdf": "bg-green-100 text-green-700",
  "protect-pdf": "bg-orange-100 text-orange-700",
  "unlock-pdf": "bg-emerald-100 text-emerald-700",
};

async function convertExcelWorkbook(file: File) {
  const XLSX = await import("@e965/xlsx");
  const { default: autoTable } = await import("jspdf-autotable");
  const workbook = XLSX.read(await file.arrayBuffer(), {
    type: "array",
    cellDates: true,
  });
  const pdf = new jsPDF({ orientation: "landscape", format: "a4", unit: "mm" });
  let hasContent = false;

  for (const [sheetIndex, sheetName] of workbook.SheetNames.entries()) {
    if (workbook.Workbook?.Sheets?.[sheetIndex]?.Hidden) continue;

    const worksheet = workbook.Sheets[sheetName];
    if (!worksheet) {
      throw new Error(`Could not read worksheet "${sheetName}".`);
    }

    const rows = XLSX.utils.sheet_to_json<unknown[]>(worksheet, {
      header: 1,
      raw: false,
      defval: "",
      blankrows: false,
    });
    const tableRows = rows.map((row) => row.map((value) => String(value ?? "")));
    const columnCount = tableRows.reduce(
      (maxColumns, row) => Math.max(maxColumns, row.length),
      0,
    );
    if (columnCount === 0) continue;

    const normalizedRows = tableRows.map((row) =>
      Array.from({ length: columnCount }, (_, columnIndex) => row[columnIndex] ?? ""),
    );
    if (hasContent) pdf.addPage();

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(12);
    pdf.setTextColor(30, 41, 59);
    pdf.text(sheetName, 10, 12);
    autoTable(pdf, {
      startY: 18,
      head: [normalizedRows[0]],
      body: normalizedRows.slice(1),
      theme: "grid",
      horizontalPageBreak: true,
      horizontalPageBreakRepeat: 0,
      styles: {
        fontSize: 7,
        cellPadding: 1.5,
        overflow: "linebreak",
      },
      headStyles: {
        fillColor: [22, 101, 52],
        textColor: 255,
      },
      margin: { top: 18, right: 8, bottom: 10, left: 8 },
    });
    hasContent = true;
  }

  if (!hasContent) {
    throw new Error("This workbook has no visible cell data to convert.");
  }

  const baseName = file.name.replace(/\.(xlsx?|xls)$/i, "");
  pdf.save(`${baseName}-converted.pdf`);
}

export default function PdfToolsApp({ initialToolSlug }: { initialToolSlug?: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const language = useSyncExternalStore(
    subscribeToLanguage,
    getLanguageSnapshot,
    getServerLanguageSnapshot,
  );
  const [languagePickerOpen, setLanguagePickerOpen] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [activeTool] = useState<Tool | null>(() =>
    initialToolSlug ? tools.find((tool) => tool.slug === initialToolSlug) ?? null : null,
  );
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [dragging, setDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const menuCloseTimerRef = useRef<number | null>(null);
  const isMoreToolsActive = Boolean(
    activeTool && activeTool.slug !== tools[0].slug && activeTool.slug !== tools[4].slug,
  );
  const t = (text: string, values?: Record<string, string | number>) =>
    translate(language, text, values);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]);

  function chooseLanguage(code: LanguageCode) {
    saveLanguage(code);
    setLanguagePickerOpen(false);
  }

  useEffect(() => {
    if (!languagePickerOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setLanguagePickerOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [languagePickerOpen]);

  useEffect(() => () => {
    if (menuCloseTimerRef.current !== null) {
      window.clearTimeout(menuCloseTimerRef.current);
    }
  }, []);

  function cancelMenuClose() {
    if (menuCloseTimerRef.current !== null) {
      window.clearTimeout(menuCloseTimerRef.current);
      menuCloseTimerRef.current = null;
    }
  }

  function scheduleMenuClose() {
    cancelMenuClose();
    menuCloseTimerRef.current = window.setTimeout(() => {
      setMenuOpen(false);
      menuCloseTimerRef.current = null;
    }, 160);
  }

  function openFilePicker() {
    if (!activeTool || !fileInputRef.current) return;
    fileInputRef.current.accept = activeTool.accept;
    fileInputRef.current.multiple = Boolean(activeTool.multiple);
    fileInputRef.current.click();
  }

  function handleFiles(files: FileList | null) {
    if (!files || !activeTool) return;
    setSelectedFiles(activeTool.multiple ? Array.from(files) : [files[0]]);
  }

  async function handleFile(event: React.ChangeEvent<HTMLInputElement>) {
    handleFiles(event.target.files);
    event.target.value = "";
  }

  async function processFile() {
    const file = selectedFiles[0];
    if (!file || !activeTool) return;
    const extension = file.name.split(".").pop()?.toLowerCase();
    const isDocx = activeTool.name === "Word to PDF" && extension === "docx";
    const isExcel = activeTool.slug === "excel-to-pdf" && /\.(xlsx|xls)$/i.test(file.name);
    if (
      activeTool.accept !== ".txt" &&
      activeTool.accept !== "image/jpeg" &&
      activeTool.accept !== "image/png" &&
      !isDocx &&
      !isExcel
    ) {
      alert(t("This file format is not supported in this browser version."));
      return;
    }

    setProcessing(true);
    try {
      if (isExcel) {
        await convertExcelWorkbook(file);
      } else if (activeTool.accept === ".txt" || isDocx) {
        const text = isDocx
          ? (await mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() })).value
          : await file.text();
        const pdf = new jsPDF();
        const lines = pdf.splitTextToSize(text, 180);
        const lineHeight = 7;
        const pageHeight = pdf.internal.pageSize.getHeight();
        const linesPerPage = Math.floor((pageHeight - 30) / lineHeight);
        for (let index = 0; index < lines.length; index += linesPerPage) {
          if (index > 0) pdf.addPage();
          pdf.text(lines.slice(index, index + linesPerPage), 15, 15);
        }
        pdf.save(isDocx ? "converted-word.pdf" : "converted-text.pdf");
      } else {
        const dataUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result));
          reader.onerror = () => reject(reader.error);
          reader.readAsDataURL(file);
        });
        const image = await new Promise<HTMLImageElement>((resolve, reject) => {
          const img = new window.Image();
          img.onload = () => resolve(img);
          img.onerror = () => reject(new Error("Unable to load image"));
          img.src = dataUrl;
        });
        const pdf = new jsPDF();
        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();
        const ratio = Math.min(pageWidth / image.width, pageHeight / image.height);
        const width = image.width * ratio;
        const height = image.height * ratio;
        const format = file.type === "image/png" ? "PNG" : "JPEG";
        pdf.addImage(dataUrl, format, (pageWidth - width) / 2, (pageHeight - height) / 2, width, height);
        pdf.save("converted-image.pdf");
      }
    } catch (conversionError) {
      console.error("Could not convert the selected file.", conversionError);
      const reason = conversionError instanceof Error
        ? conversionError.message
        : t("Unknown conversion error.");
      alert(`${t("The selected file could not be converted.")} ${reason}`);
    } finally {
      setProcessing(false);
    }
  }

  return (
    <div className="min-h-screen bg-white text-slate-800">
      {processing && (
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white/85">
          <div className="mb-4 h-14 w-14 animate-spin rounded-full border-4 border-orange-100 border-t-orange-500" />
          <p className="text-lg font-bold text-orange-600">{t("Processing...")}</p>
        </div>
      )}

      <header className="relative z-50 overflow-visible border-b border-white/10 bg-gradient-to-r from-slate-950 via-slate-900 to-orange-950 text-white shadow-xl shadow-orange-950/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[15%] top-0 h-32 w-64 rounded-full bg-orange-500/10 blur-3xl"
        />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-400/80 to-transparent" />
        <div className="relative mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link href="/" className="flex min-w-0 select-none items-center gap-2.5 sm:gap-3" aria-label="ezpdfly home">
            <span className="shrink-0 rounded-2xl shadow-lg shadow-orange-950/30">
              <BrandMark size={42} />
            </span>
            <span className="flex flex-col">
              <span className="text-[1.55rem] font-extrabold leading-none tracking-[-0.065em] sm:text-[1.65rem]">
                <span className="text-orange-400">ez</span>
                <span className="text-white">pdfly</span>
              </span>
              <span className="mt-1 text-[8px] font-semibold uppercase leading-none tracking-[0.16em] text-orange-100/70 sm:text-[9px] sm:tracking-[0.2em]">
                PDF tools, made easy
              </span>
            </span>
          </Link>

          <nav
            aria-label={t("Main navigation")}
            onMouseEnter={cancelMenuClose}
            onMouseLeave={scheduleMenuClose}
            className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.05] p-1.5 text-sm font-medium text-slate-200 shadow-inner shadow-white/[0.03] backdrop-blur md:flex"
          >
            <Link
              href="/"
              aria-current={!activeTool ? "page" : undefined}
              className={`rounded-full px-3.5 py-2 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-orange-500/15 hover:text-orange-200 ${
                !activeTool ? "bg-orange-500 font-bold text-white shadow-md shadow-orange-950/30" : ""
              }`}
            >
              {t("Home")}
            </Link>
            <Link
              href={getToolPath(tools[0].slug)}
              aria-current={activeTool?.slug === tools[0].slug ? "page" : undefined}
              className={`rounded-full px-3.5 py-2 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-orange-500/15 hover:text-orange-200 ${
                activeTool?.slug === tools[0].slug
                  ? "bg-orange-500 font-bold text-white shadow-md shadow-orange-950/30"
                  : ""
              }`}
            >
              {t("Merge PDF")}
            </Link>
            <Link
              href={getToolPath(tools[4].slug)}
              aria-current={activeTool?.slug === tools[4].slug ? "page" : undefined}
              className={`rounded-full px-4 py-2 font-bold transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-orange-500 hover:text-white hover:shadow-md hover:shadow-orange-950/30 ${
                activeTool?.slug === tools[4].slug ? "bg-orange-500 text-white shadow-md shadow-orange-950/30" : "text-slate-200"
              }`}
            >
              {t("Compress PDF")}
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              onMouseEnter={() => {
                cancelMenuClose();
                setMenuOpen(true);
              }}
              className={`flex items-center gap-1 rounded-full px-3.5 py-2 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-orange-500/15 hover:text-orange-200 ${
                menuOpen || isMoreToolsActive ? "bg-orange-500/15 text-orange-200" : ""
              }`}
              aria-expanded={menuOpen}
            >
              {t("All PDF Tools")}
              <ChevronDown className={`h-4 w-4 transition-transform ${menuOpen ? "rotate-180" : ""}`} />
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] px-3 py-2 text-xs font-semibold text-slate-100 transition hover:border-orange-300/40 hover:bg-white/10 hover:text-orange-200 md:hidden"
            aria-expanded={menuOpen}
          >
            {t("Tools")}
            <ChevronDown className={`h-4 w-4 transition-transform ${menuOpen ? "rotate-180" : ""}`} />
          </button>

          <button
            type="button"
            onClick={() => setLanguagePickerOpen(true)}
            className="flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-2 text-sm font-medium text-slate-200 transition hover:border-orange-300/40 hover:bg-white/10 hover:text-orange-200 sm:px-3.5"
            aria-haspopup="dialog"
            aria-expanded={languagePickerOpen}
          >
            <span aria-hidden="true">{languages.find((item) => item.code === language)?.flag}</span>
            <span className="hidden sm:inline">{languages.find((item) => item.code === language)?.name}</span>
          </button>
        </div>

        {menuOpen && (
          <div
            onMouseEnter={cancelMenuClose}
            onMouseLeave={scheduleMenuClose}
            className="absolute left-0 top-full w-full border-b border-slate-200 bg-white shadow-2xl shadow-slate-950/15"
          >
            <div className="mx-auto max-w-7xl px-6 py-8">
              <div className="grid grid-cols-2 gap-8 lg:grid-cols-5">
                {[
                  [t("Merge & Edit"), tools.slice(0, 4)],
                  [t("Optimize & Extract"), tools.slice(4, 8)],
                  [t("Convert To PDF"), tools.slice(8, 16)],
                  [t("Convert From PDF"), []],
                  [t("PDF Security"), tools.slice(16)],
                ].map(([title, items]) => (
                  <div key={String(title)}>
                    <h4 className="mb-4 text-sm font-bold text-slate-900">{String(title)}</h4>
                    {Array.isArray(items) && items.length > 0 ? (
                      <ul className="space-y-3">
                        {items.map((tool) => (
                          <li key={tool.name}>
                            <Link
                              href={getToolPath(tool.slug)}
                              aria-current={activeTool?.slug === tool.slug ? "page" : undefined}
                              className={`flex items-center gap-3 rounded-lg px-2 py-1.5 text-left text-sm transition-all duration-300 ease-out hover:bg-orange-50 hover:text-orange-700 ${
                                activeTool?.slug === tool.slug
                                  ? "bg-orange-50 font-semibold text-orange-700"
                                  : "text-slate-600"
                              }`}
                            >
                              <span className={`flex h-9 w-9 flex-none items-center justify-center rounded-lg shadow-sm ${submenuIconColors[tool.slug] ?? "bg-orange-50 text-orange-600"}`}>
                                <tool.icon aria-hidden="true" className="h-4 w-4" />
                              </span>
                              {t(tool.name)}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-slate-400">{t("Available soon")}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-12 text-center">
          {activeTool ? (
            <>
              <div className="mb-6 flex items-center justify-center gap-3">
                <h1 className="text-3xl font-bold tracking-tight text-slate-800 md:text-4xl">{activeTool.name}</h1>
                <Link
                  href="/"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                  aria-label={t("Close uploader")}
                >
                  <X className="h-5 w-5" />
                </Link>
              </div>
              <p className="mb-6 text-lg text-slate-600">{t(activeTool.description)}</p>

              {activeTool.accept === "application/pdf" && selectedFiles.length > 0 ? (
                activeTool.slug === "compress-pdf" ? (
                  <PdfCompressionWorkspace
                    key={`${selectedFiles[0].name}:${selectedFiles[0].size}:${selectedFiles[0].lastModified}`}
                    file={selectedFiles[0]}
                    language={language}
                    onFileChange={(file) => setSelectedFiles(file ? [file] : [])}
                  />
                ) : activeTool.slug === "protect-pdf" || activeTool.slug === "unlock-pdf" ? (
                  <PdfPasswordWorkspace
                    key={`${selectedFiles[0].name}:${selectedFiles[0].size}:${selectedFiles[0].lastModified}`}
                    file={selectedFiles[0]}
                    language={language}
                    mode={activeTool.slug === "protect-pdf" ? "protect" : "unlock"}
                  />
                ) : (
                  <PdfWorkspace
                    key={selectedFiles.map((file) => `${file.name}:${file.size}`).join("|")}
                    initialFiles={selectedFiles}
                    toolName={activeTool.name}
                    language={language}
                  />
                )
              ) : (
              <div
                onDragOver={(event) => {
                  event.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(event) => {
                  event.preventDefault();
                  setDragging(false);
                  handleFiles(event.dataTransfer.files);
                }}
                className={`mx-auto flex min-h-72 max-w-5xl flex-col items-center justify-center rounded-xl border-2 border-orange-500 bg-orange-50 px-6 py-10 transition ${
                  dragging ? "bg-orange-100" : ""
                }`}
              >
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl text-orange-600">
                  <activeTool.icon className="h-14 w-14" strokeWidth={1.5} />
                </div>
                {selectedFiles.length > 0 ? (
                  <div className="mb-5 w-full max-w-md space-y-2">
                    {selectedFiles.map((file) => (
                      <div key={file.name} className="flex items-center justify-between rounded-lg bg-white px-4 py-3 text-sm shadow-sm">
                        <span className="truncate pr-3 text-slate-700">{file.name}</span>
                        <span className="flex-none text-slate-400">{new Intl.NumberFormat(language, { maximumFractionDigits: 1 }).format(file.size / 1024)} KB</span>
                      </div>
                    ))}
                  </div>
                ) : null}
                <button
                  type="button"
                  onClick={openFilePicker}
                  className="flex items-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-bold text-slate-800 shadow-md transition hover:bg-slate-50"
                >
                  <Upload className="h-5 w-5" />
                  {t("Choose Files")}
                </button>
                {activeTool.accept === "application/pdf" && (
                  <CloudPdfPicker
                    language={language}
                    multiple={Boolean(activeTool.multiple)}
                    onFilesSelected={(files) => setSelectedFiles(files)}
                  />
                )}
                <p className="mt-3 text-sm text-slate-600">
                  {t("or drop {format} here", {
                    format: t(activeTool.accept.startsWith(".")
                      ? "files"
                      : activeTool.accept.includes("/")
                        ? activeTool.accept.split("/").pop()?.toUpperCase() ?? "files"
                        : "files"),
                  })}
                </p>
                {selectedFiles.length > 0 && (
                  <button
                    type="button"
                    onClick={processFile}
                    className="mt-5 rounded-md bg-orange-500 px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
                  >
                    {t(activeTool.name.includes("To PDF") || activeTool.name.includes("to PDF")
                      ? "Convert to PDF"
                      : "Process PDF")}
                  </button>
                )}
              </div>
              )}
            </>
          ) : (
            <>
              <h1 className="mb-4 text-3xl font-bold tracking-tight text-slate-800 md:text-5xl">{t("Free Online PDF Tools")}</h1>
              <p className="mb-8 text-lg text-slate-600">{t("Your Favorite PDF Tools In One Place! All are 100% FREE and easy to use!")}</p>
            </>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map((tool) => (
            <Link
              key={tool.name}
              href={getToolPath(tool.slug)}
              className="tool-card rounded-xl border border-transparent bg-[#fff7ed] p-6 text-left"
            >
              <div className="relative mb-4 h-10 w-10">
                <tool.icon className="h-10 w-10 text-orange-600" strokeWidth={1.5} />
                {tool.badge && (
                  <span className="absolute bottom-0 right-0 rounded bg-[#fff7ed] px-0.5 text-[9px] font-bold leading-none text-orange-700">
                    {tool.badge}
                  </span>
                )}
              </div>
              <h3 className="mb-1.5 text-lg font-bold text-slate-900">{t(tool.name)}</h3>
              <p className="text-sm leading-snug text-slate-600">{t(tool.description)}</p>
            </Link>
          ))}
        </div>
      </main>

      {languagePickerOpen && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-900/60 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setLanguagePickerOpen(false);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="language-picker-title"
            className="relative max-h-[85vh] w-full max-w-md overflow-y-auto rounded-lg bg-white px-6 py-7 text-slate-900 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLanguagePickerOpen(false)}
              className="absolute right-3 top-3 rounded p-1 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
              aria-label={t("Close language selector")}
            >
              <X className="h-4 w-4" />
            </button>
            <h2 id="language-picker-title" className="mb-5 text-center text-base font-bold">
              {t("Select language")}
            </h2>
            <div className="grid grid-cols-2 gap-x-5 gap-y-1">
              {languages.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => chooseLanguage(item.code)}
                  aria-current={language === item.code ? "true" : undefined}
                  className={`flex items-center gap-2 rounded px-3 py-2 text-left text-sm transition hover:bg-orange-50 hover:text-orange-700 ${
                    language === item.code ? "bg-orange-50 font-semibold text-orange-700" : "text-slate-700"
                  }`}
                >
                  <span aria-hidden="true">{item.flag}</span>
                  <span>{item.name}</span>
                </button>
              ))}
            </div>
          </section>
        </div>
      )}

      <input ref={fileInputRef} type="file" accept="image/jpeg,image/png" onChange={handleFile} className="hidden" />
    </div>
  );
}
