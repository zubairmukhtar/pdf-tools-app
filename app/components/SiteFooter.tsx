import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import BrandMark from "./BrandMark";
import { tools } from "../lib/tools";

const linkClassName =
  "text-sm text-slate-400 transition hover:text-orange-300";

const popularTools = [
  "compress-pdf",
  "merge-pdf",
  "organize-pdf",
  "rotate-pdf",
  "extract-pdf-pages",
];

const conversionTools = [
  "jpg-to-pdf",
  "png-to-pdf",
  "word-to-pdf",
  "txt-to-pdf",
  "excel-to-pdf",
];

function ToolLinks({ slugs }: { slugs: string[] }) {
  return (
    <ul className="mt-5 space-y-3">
      {slugs.map((slug) => {
        const tool = tools.find((item) => item.slug === slug);
        if (!tool) return null;

        return (
          <li key={tool.slug}>
            <Link href={`/${tool.slug}`} className={linkClassName}>
              {tool.name}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default function SiteFooter() {
  return (
    <footer className="relative isolate mt-auto overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-orange-950 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-40 -z-10 h-96 w-96 rounded-full bg-orange-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 left-1/4 -z-10 h-80 w-80 rounded-full bg-amber-500/10 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-6 pb-7 pt-14 sm:pt-20">
        <section className="grid gap-8 rounded-[2rem] border border-white/10 bg-white/[0.05] p-7 shadow-2xl shadow-black/10 backdrop-blur sm:p-10 md:grid-cols-[1fr_auto] md:items-center">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-300/20 bg-orange-300/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-orange-200">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
              PDF tasks, made simple
            </span>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Your next PDF task?
              <span className="block bg-gradient-to-r from-orange-300 to-amber-200 bg-clip-text text-transparent">
                Done in a few clicks.
              </span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
              Useful PDF tools for everyday documents, right in your browser.
              No account needed.
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-orange-950/30 transition hover:-translate-y-0.5 hover:from-orange-400 hover:to-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-300 md:self-center"
          >
            Explore all tools
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </section>

        <div className="grid gap-10 border-b border-white/10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <BrandMark size={42} />
              <span className="text-2xl font-extrabold tracking-[-0.06em]">
                <span className="text-orange-400">ez</span>
                <span className="text-white">pdfly</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-6 text-slate-400">
              Straightforward tools to help you work with PDFs and everyday
              document formats.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-emerald-300/15 bg-emerald-300/[0.06] px-3 py-2 text-xs font-medium text-emerald-200">
              <ShieldCheck aria-hidden="true" className="h-4 w-4" />
              Your files stay on your device
            </div>
          </div>

          <nav aria-label="Popular PDF tools">
            <h3 className="text-sm font-bold text-white">Popular tools</h3>
            <ToolLinks slugs={popularTools} />
          </nav>

          <nav aria-label="PDF conversion tools">
            <h3 className="text-sm font-bold text-white">Convert to PDF</h3>
            <ToolLinks slugs={conversionTools} />
          </nav>

          <nav aria-label="More PDF tools">
            <h3 className="text-sm font-bold text-white">More tools</h3>
            <ToolLinks slugs={["remove-pages", "protect-pdf", "unlock-pdf", "grayscale-pdf", "repair-pdf"]} />
          </nav>
        </div>

        <div className="flex flex-col gap-3 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© ezpdfly. Free tools for everyday files.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/privacy-notice" className={linkClassName}>
              Privacy Notice
            </Link>
            <p>Simple, useful, and ready when you are.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
