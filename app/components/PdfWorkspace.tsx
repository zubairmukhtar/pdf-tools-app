"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { PDFDocument, degrees } from "pdf-lib";
import {
  Plus,
  RotateCcw,
  RotateCw,
  Trash2,
  X,
  ZoomIn,
} from "lucide-react";
import { translate, type LanguageCode } from "../lib/i18n";

type PdfPage = {
  id: string;
  fileIndex: number;
  pageIndex: number;
  fileName: string;
  thumbnail: string;
  rotation: number;
  selected: boolean;
  deleted: boolean;
};

type PdfWorkspaceProps = {
  initialFiles: File[];
  toolName: string;
  language: LanguageCode;
};

export default function PdfWorkspace({ initialFiles, toolName, language }: PdfWorkspaceProps) {
  const t = (text: string, values?: Record<string, string | number>) =>
    translate(language, text, values);
  const [files, setFiles] = useState(initialFiles);
  const [pages, setPages] = useState<PdfPage[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [preview, setPreview] = useState<PdfPage | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const draggedPageRef = useRef<string | null>(null);
  const languageRef = useRef(language);

  useEffect(() => {
    languageRef.current = language;
  }, [language]);

  useEffect(() => {
    let cancelled = false;

    async function loadPages() {
      setLoading(true);
      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = new URL(
          "pdfjs-dist/build/pdf.worker.min.mjs",
          import.meta.url,
        ).toString();

        const allPages: PdfPage[] = [];
        for (const [fileIndex, file] of files.entries()) {
          const document = await pdfjs.getDocument({ data: await file.arrayBuffer() }).promise;
          for (let pageIndex = 0; pageIndex < document.numPages; pageIndex += 1) {
            const page = await document.getPage(pageIndex + 1);
            const viewport = page.getViewport({ scale: 0.32 });
            const canvas = window.document.createElement("canvas");
            const context = canvas.getContext("2d");
            if (!context) throw new Error("Unable to create a PDF preview.");
            canvas.width = viewport.width;
            canvas.height = viewport.height;
            await page.render({ canvas, canvasContext: context, viewport }).promise;
            allPages.push({
              id: `${fileIndex}:${pageIndex}`,
              fileIndex,
              pageIndex,
              fileName: file.name,
              thumbnail: canvas.toDataURL("image/jpeg", 0.82),
              rotation: 0,
              selected: allPages.length === 0,
              deleted: false,
            });
          }
          await document.cleanup();
        }
        if (!cancelled) {
          setPages((current) => {
            const previousPages = new Map(current.map((page) => [page.id, page]));
            const currentIds = new Set(current.map((page) => page.id));
            const updatedPages = current.map((page) => previousPages.get(page.id) ?? page);
            return [
              ...updatedPages,
              ...allPages.filter((page) => !currentIds.has(page.id)),
            ];
          });
        }
      } catch (error) {
        console.error("Could not load PDF pages.", error);
        if (!cancelled) {
          setPages([]);
          window.alert(translate(
            languageRef.current,
            "This PDF could not be opened. Please choose a valid, unencrypted PDF file.",
          ));
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void loadPages();
    return () => {
      cancelled = true;
    };
  }, [files]);

  function addFiles(fileList: FileList | null) {
    if (!fileList) return;
    const newFiles = Array.from(fileList).filter((file) => file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf"));
    if (newFiles.length === 0) {
      window.alert(t("Please choose PDF files."));
      return;
    }
    setFiles((current) => [...current, ...newFiles]);
  }

  function updatePage(id: string, update: Partial<PdfPage>) {
    setPages((current) => current.map((page) => page.id === id ? { ...page, ...update } : page));
  }

  function rotatePage(id: string, amount: number) {
    setPages((current) =>
      current.map((page) =>
        page.id === id ? { ...page, rotation: (page.rotation + amount + 360) % 360 } : page,
      ),
    );
  }

  function rotateAll(amount: number) {
    setPages((current) =>
      current.map((page) => ({ ...page, rotation: (page.rotation + amount + 360) % 360 })),
    );
  }

  function deleteSelected() {
    const selectedPages = pages.filter((page) => !page.deleted && page.selected);
    const remainingPages = pages.filter((page) => !page.deleted && !page.selected);
    if (selectedPages.length > 0 && remainingPages.length === 0) {
      window.alert(t("Keep at least one page in the PDF."));
      return;
    }
    setPages((current) =>
      current.map((page) => page.selected ? { ...page, deleted: true } : page),
    );
  }

  function deletePage(id: string) {
    if (visiblePages.length <= 1) {
      window.alert(t("Keep at least one page in the PDF."));
      return;
    }
    updatePage(id, { deleted: true });
  }

  function restoreDeletedPages() {
    setPages((current) => current.map((page) => ({ ...page, deleted: false })));
  }

  function reorderPage(targetId: string) {
    const sourceId = draggedPageRef.current;
    draggedPageRef.current = null;
    if (!sourceId || sourceId === targetId) return;
    setPages((current) => {
      const reordered = [...current];
      const sourceIndex = reordered.findIndex((page) => page.id === sourceId);
      const targetIndex = reordered.findIndex((page) => page.id === targetId);
      if (sourceIndex < 0 || targetIndex < 0) return current;
      const [movedPage] = reordered.splice(sourceIndex, 1);
      reordered.splice(targetIndex, 0, movedPage);
      return reordered;
    });
  }

  async function savePdf() {
    const availablePages = pages.filter((page) => !page.deleted);
    const exportPages = toolName === "Extract PDF Pages"
      ? availablePages.filter((page) => page.selected)
      : availablePages;
    if (exportPages.length === 0) {
      window.alert(t("Keep or select at least one page before downloading."));
      return;
    }

    setSaving(true);
    try {
      const sourceDocuments = new Map<number, PDFDocument>();
      const output = await PDFDocument.create();
      for (const page of exportPages) {
        let source = sourceDocuments.get(page.fileIndex);
        if (!source) {
          source = await PDFDocument.load(await files[page.fileIndex].arrayBuffer());
          sourceDocuments.set(page.fileIndex, source);
        }
        const [copiedPage] = await output.copyPages(source, [page.pageIndex]);
        const originalRotation = copiedPage.getRotation().angle;
        copiedPage.setRotation(degrees((originalRotation + page.rotation) % 360));
        output.addPage(copiedPage);
      }
      const bytes = await output.save();
      const buffer = new ArrayBuffer(bytes.byteLength);
      new Uint8Array(buffer).set(bytes);
      const blob = new Blob([buffer], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const link = window.document.createElement("a");
      link.href = url;
      link.download = `${t(toolName).toLowerCase().replaceAll(" ", "-")}.pdf`;
      window.document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (error) {
      console.error("Could not save edited PDF.", error);
      window.alert(t("The PDF could not be saved. Please try another file."));
    } finally {
      setSaving(false);
    }
  }

  const visiblePages = pages.filter((page) => !page.deleted);
  const selectedCount = visiblePages.filter((page) => page.selected).length;

  return (
    <section className="mx-auto max-w-5xl overflow-hidden rounded-xl border-2 border-orange-500 bg-white text-left shadow-lg shadow-orange-950/5">
      <div className="flex min-h-12 items-center justify-between gap-3 bg-neutral-950 px-5 py-2">
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="flex h-8 w-8 items-center justify-center rounded-md bg-white text-neutral-800 transition hover:bg-orange-100"
          title={t("Add PDF files")}
          aria-label={t("Add PDF files")}
        >
          <Plus className="h-4 w-4" />
        </button>
        <div className="flex flex-wrap justify-end gap-2">
          <button type="button" onClick={() => rotateAll(-90)} className="workspace-action">
            <RotateCcw className="h-3.5 w-3.5" /> {t("Rotate Left")}
          </button>
          <button type="button" onClick={() => rotateAll(90)} className="workspace-action">
            <RotateCw className="h-3.5 w-3.5" /> {t("Rotate Right")}
          </button>
          <button type="button" onClick={deleteSelected} className="workspace-action">
            <Trash2 className="h-3.5 w-3.5" /> {t("Delete Selected")}
          </button>
          {pages.some((page) => page.deleted) && (
            <button type="button" onClick={restoreDeletedPages} className="workspace-action">
              {t("Restore Pages")}
            </button>
          )}
        </div>
      </div>

      <div
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          addFiles(event.dataTransfer.files);
        }}
        className={`min-h-56 p-6 transition-colors sm:p-7 ${dragging ? "bg-orange-50" : "bg-white"}`}
      >
        {loading ? (
          <div className="flex min-h-44 items-center justify-center gap-3 text-sm text-orange-700">
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-orange-200 border-t-orange-600" />
            {t("Loading PDF pages...")}
          </div>
        ) : visiblePages.length > 0 ? (
          <div className="flex flex-wrap items-start gap-5">
            {visiblePages.map((page, index) => (
              <div
                key={page.id}
                draggable
                onDragStart={(event) => {
                  draggedPageRef.current = page.id;
                  event.dataTransfer.effectAllowed = "move";
                }}
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault();
                  reorderPage(page.id);
                }}
                onDragEnd={() => {
                  draggedPageRef.current = null;
                }}
                className={`group relative flex h-40 w-32 flex-col items-center rounded-lg border p-2 transition-all duration-200 hover:-translate-y-0.5 ${
                  page.selected
                    ? "border-orange-400 bg-orange-50 shadow-md"
                    : "border-transparent bg-slate-100 hover:border-orange-200 hover:bg-orange-50 hover:shadow-sm"
                } cursor-grab active:cursor-grabbing`}
                title={page.fileName}
              >
                <div className="absolute left-1/2 top-1 z-10 flex -translate-x-1/2 items-center gap-0.5 rounded-md bg-neutral-950 p-0.5 text-white opacity-100 shadow transition-opacity duration-150 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100">
                  <button
                    type="button"
                    onClick={() => setPreview(page)}
                    className="rounded p-1 transition-colors hover:bg-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                    title={t("Zoom preview")}
                    aria-label={t("Zoom page {page}", { page: index + 1 })}
                  >
                    <ZoomIn className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => rotatePage(page.id, -90)}
                    className="rounded p-1 transition-colors hover:bg-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                    title={t("Rotate left")}
                    aria-label={t("Rotate page {page} left", { page: index + 1 })}
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => rotatePage(page.id, 90)}
                    className="rounded p-1 transition-colors hover:bg-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                    title={t("Rotate right")}
                    aria-label={t("Rotate page {page} right", { page: index + 1 })}
                  >
                    <RotateCw className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deletePage(page.id)}
                    className="rounded p-1 transition-colors hover:bg-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                    title={t("Delete page")}
                    aria-label={t("Delete page {page}", { page: index + 1 })}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => updatePage(page.id, { selected: !page.selected })}
                  className="flex h-full w-full flex-col items-center justify-center rounded-md pt-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-600"
                  aria-pressed={page.selected}
                  aria-label={t("Select page {page}", { page: index + 1 })}
                >
                  <Image
                    src={page.thumbnail}
                    alt={t("Page {page}", { page: index + 1 })}
                    width={100}
                    height={110}
                    unoptimized
                    className="h-[110px] max-w-full bg-white object-contain shadow-sm transition-transform"
                    style={{ transform: `rotate(${page.rotation}deg)` }}
                  />
                  <span className="mt-1 text-xs font-semibold text-orange-700">{index + 1}</span>
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex min-h-44 flex-col items-center justify-center text-sm text-slate-500">
            <p>{t("No pages remain. Add another PDF to continue.")}</p>
            <button type="button" onClick={() => fileInputRef.current?.click()} className="mt-3 text-orange-700 underline">
              {t("Add PDF files")}
            </button>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 bg-neutral-950 px-5 py-2 text-white">
        <span className="text-sm">{selectedCount} {t("Selected")}</span>
        <button
          type="button"
          onClick={savePdf}
          disabled={loading || saving || visiblePages.length === 0}
          className="rounded-md bg-orange-500 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? t("Saving...") : t("Save & Download")}
        </button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="application/pdf,.pdf"
        multiple
        onChange={(event) => {
          addFiles(event.target.files);
          event.target.value = "";
        }}
        className="hidden"
      />

      {preview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t("Preview {fileName}", { fileName: preview.fileName })}
          onClick={() => setPreview(null)}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-900/70 p-6"
        >
          <button
            type="button"
            onClick={() => setPreview(null)}
            className="absolute right-6 top-6 rounded-full bg-white p-2 text-slate-700"
            aria-label={t("Close preview")}
          >
            <X className="h-5 w-5" />
          </button>
          <Image
            src={preview.thumbnail}
            alt={t("Preview of {fileName}", { fileName: preview.fileName })}
            onClick={(event) => event.stopPropagation()}
            width={800}
            height={1100}
            unoptimized
            className="max-h-[85vh] max-w-[85vw] bg-white object-contain shadow-2xl"
            style={{ transform: `rotate(${preview.rotation}deg)` }}
          />
        </div>
      )}
    </section>
  );
}
