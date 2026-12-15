import Image from "next/image";
import type { ToolSeoContent } from "../lib/tool-seo";
import { Check, ChevronDown, CircleHelp, ListChecks, Sparkles } from "lucide-react";

type ToolSeoContentProps = {
  name: string;
  content: ToolSeoContent;
};

export default function ToolSeoContentSection({ name, content }: ToolSeoContentProps) {
  const isUnavailable = /not available|not implemented|not currently/i.test(
    content.description,
  );
  const isConversion = /to pdf/i.test(name) && !isUnavailable;
  const illustration = isConversion
    ? {
        src: "/illustrations/file-conversion.svg",
        alt: `Illustration of a file being converted with ${name}`,
      }
    : {
        src: "/illustrations/pdf-workspace.svg",
        alt: `Illustration of PDF pages arranged in a browser workspace for ${name}`,
      };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };

  return (
    <section
      className="mx-auto max-w-7xl px-6 pb-24"
      aria-labelledby="tool-guide-title"
    >
      <div className="mx-auto max-w-5xl rounded-[2rem] bg-gradient-to-br from-orange-50 via-white to-blue-50/80 p-5 sm:p-8 lg:p-12">
        <header className="mb-12 max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-300 bg-gradient-to-r from-orange-100 to-rose-100 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-orange-900">
            <Sparkles aria-hidden="true" className="h-4 w-4" />
            A practical guide
          </div>
          <h2
            id="tool-guide-title"
            className="mb-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl"
          >
            Let&apos;s make {name} easy
          </h2>
          <p className="text-base leading-8 text-slate-600 sm:text-lg">
            {content.intro}
          </p>
        </header>

        <div className="grid items-center gap-8 overflow-hidden rounded-[2rem] border border-blue-100 bg-white p-5 shadow-xl shadow-blue-950/5 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-10">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-100 text-orange-700">
                <ListChecks aria-hidden="true" className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-bold text-slate-900">How it works</h3>
                <p className="text-sm text-slate-500">
                  A few clear steps to get started
                </p>
              </div>
            </div>
            <ol className="space-y-4">
              {content.steps.map((step, index) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-7 w-7 flex-none items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-rose-600 text-xs font-bold text-white shadow-sm">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="leading-7 text-slate-600">{step}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-3xl bg-gradient-to-br from-orange-300 via-amber-200 to-rose-200 p-1.5 shadow-inner sm:p-2">
            <Image
              src={illustration.src}
              alt={illustration.alt}
              width={600}
              height={420}
              className="h-auto w-full rounded-[1.25rem] border-4 border-white"
            />
          </div>
        </div>

        <section
          className="mt-12 grid gap-8 overflow-hidden rounded-[2rem] border border-blue-950 bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 p-6 text-white shadow-xl shadow-blue-950/15 sm:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:p-10"
          aria-labelledby="tool-tips-title"
        >
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-orange-300">
              Before you download
            </p>
            <h3
              id="tool-tips-title"
              className="mb-5 text-2xl font-extrabold tracking-tight text-white"
            >
              A few handy tips
            </h3>
            <ul className="space-y-4">
              {content.tips.map((tip) => (
                <li key={tip} className="flex items-start gap-3 leading-7 text-blue-50">
                  <Check
                    aria-hidden="true"
                    className="mt-1 h-4 w-4 flex-none text-orange-300"
                  />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-white p-3 sm:p-5">
            <Image
              src="/illustrations/browser-workflow.svg"
              alt="Illustration of a document workflow in a browser"
              width={600}
              height={420}
              className="h-auto w-full rounded-2xl"
            />
          </div>
        </section>

        {content.faqs.length > 0 && (
          <section
            className="mx-auto mt-16 max-w-4xl"
            aria-labelledby="tool-faq-title"
          >
            <header className="mb-7 text-center">
              <span className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-100 text-orange-700">
                <CircleHelp aria-hidden="true" className="h-5 w-5" />
              </span>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-700">
                Helpful answers
              </p>
              <h3
                id="tool-faq-title"
                className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl"
              >
                {name} FAQs
              </h3>
            </header>
            <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-5 shadow-sm">
              {content.faqs.map(({ question, answer }, index) => (
                <details
                  key={question}
                  className="group py-5"
                  open={index === 0}
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900 outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-4 [&::-webkit-details-marker]:hidden">
                    {question}
                    <ChevronDown
                      aria-hidden="true"
                      className="h-5 w-5 flex-none text-orange-700 transition-transform group-open:rotate-180"
                    />
                  </summary>
                  <p className="mt-3 pr-8 leading-7 text-slate-600">{answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}
      </div>
      {content.faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      )}
    </section>
  );
}
