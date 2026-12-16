import Image from "next/image";
import Link from "next/link";

const faqs = [
  {
    question: "What can I do with these free online PDF tools?",
    answer:
      "You can merge PDF files, organize pages, rotate pages, remove unwanted pages, extract selected pages, protect a PDF with a password, or unlock a PDF when you know its password. You can also create PDFs from JPG and PNG images, TXT files, and DOCX Word documents.",
  },
  {
    question: "How do I merge PDF files?",
    answer:
      "Open Merge PDF, choose the PDF files you want to combine, arrange their pages in the workspace, and select Save & Download to create a combined PDF.",
  },
  {
    question: "Are my files uploaded to a server?",
    answer:
      "Supported PDF page edits and file conversions run in your browser. Your selected files are read on your device and are not uploaded to our server by these tools.",
  },
  {
    question: "Which formats can I convert to PDF?",
    answer:
      "The available converters support JPG and PNG images, plain-text TXT files, DOCX Word documents, and XLS or XLSX spreadsheets. Excel conversion exports visible cell values as tables; it does not reproduce spreadsheet styling or charts.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: {
      "@type": "Answer",
      text: answer,
    },
  })),
};

const linkClassName =
  "font-semibold text-orange-700 underline decoration-orange-200 underline-offset-4 transition hover:text-orange-900";
const brightLinkClassName =
  "font-semibold text-white underline decoration-white/60 underline-offset-4 transition hover:text-orange-200";

export default function HomeSeoContent() {
  return (
    <section
      className="mx-auto w-full max-w-7xl px-6 pb-24"
      aria-labelledby="home-guide-title"
    >
      <header className="mx-auto mb-14 max-w-3xl text-center">
        <p className="mx-auto mb-4 inline-flex rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-orange-800">
          A practical guide to PDF tools
        </p>
        <h2
          id="home-guide-title"
          className="mb-5 bg-gradient-to-r from-orange-600 via-rose-600 to-violet-700 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl"
        >
          Free online PDF tools for everyday documents
        </h2>
        <p className="text-base leading-8 text-slate-600 sm:text-lg">
        Bring common document tasks together in one place. Compress PDF
        streams, combine documents, arrange or rotate pages, remove pages you
        no longer need, and extract selected pages. You can also make PDFs
        from JPG and PNG images, plain-text files, and DOCX Word documents.
        </p>
      </header>

      <div className="space-y-8">
        <article className="grid items-center gap-8 overflow-hidden rounded-[2rem] border border-orange-200 bg-gradient-to-br from-white via-orange-50/70 to-amber-100/70 p-6 shadow-lg shadow-orange-950/5 sm:p-8 lg:grid-cols-2 lg:gap-14 lg:p-12">
          <div className="py-2">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-orange-700">
              Edit and organize
            </p>
            <h3 className="mb-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Put every PDF page in the right place
            </h3>
            <p className="mb-6 leading-7 text-slate-600">
              Work with page previews to combine documents, change page order,
              correct orientation, remove unwanted pages, or save only the
              pages you need. Your original PDF remains unchanged.
            </p>
            <ul className="flex flex-wrap gap-x-5 gap-y-3">
              <li><Link className={linkClassName} href="/merge-pdf">Merge PDF files</Link></li>
              <li><Link className={linkClassName} href="/organize-pdf">Organize pages</Link></li>
              <li><Link className={linkClassName} href="/rotate-pdf">Rotate pages</Link></li>
              <li><Link className={linkClassName} href="/remove-pages">Remove pages</Link></li>
              <li><Link className={linkClassName} href="/extract-pdf-pages">Extract pages</Link></li>
              <li><Link className={linkClassName} href="/compress-pdf">Compress PDF</Link></li>
              <li><Link className={linkClassName} href="/protect-pdf">Protect PDF</Link></li>
              <li><Link className={linkClassName} href="/unlock-pdf">Unlock PDF</Link></li>
            </ul>
          </div>
          <div className="rounded-3xl bg-gradient-to-br from-orange-200 via-amber-100 to-white p-3 sm:p-5">
            <Image
              src="/illustrations/pdf-workspace.svg"
              alt="Illustration of PDF page previews arranged in a browser workspace"
              width={600}
              height={420}
              className="h-auto w-full rounded-2xl shadow-sm"
            />
          </div>
        </article>

        <article className="grid items-center gap-8 overflow-hidden rounded-[2rem] border border-blue-700 bg-gradient-to-br from-blue-700 via-indigo-700 to-violet-800 p-6 text-white shadow-xl shadow-blue-950/15 sm:p-8 lg:grid-cols-2 lg:gap-14 lg:p-12">
          <div className="order-2 rounded-3xl bg-white/10 p-3 ring-1 ring-white/20 backdrop-blur sm:p-5 lg:order-1">
            <Image
              src="/illustrations/file-conversion.svg"
              alt="Illustration showing a DOCX document being converted into a PDF"
              width={600}
              height={420}
              className="h-auto w-full rounded-2xl shadow-lg"
            />
          </div>
          <div className="order-1 py-2 lg:order-2">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-blue-100">
              Create a PDF
            </p>
            <h3 className="mb-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Convert supported files in a few steps
            </h3>
            <p className="mb-6 leading-7 text-blue-50">
              Create a PDF from a JPG or PNG image, a plain-text TXT file, a
              DOCX Word document, or an XLS/XLSX workbook. Document and
              spreadsheet conversions focus on text and cell values rather
              than reproducing every original layout or style.
            </p>
            <ul className="flex flex-wrap gap-x-5 gap-y-3">
              <li><Link className={brightLinkClassName} href="/jpg-to-pdf">JPG to PDF</Link></li>
              <li><Link className={brightLinkClassName} href="/png-to-pdf">PNG to PDF</Link></li>
              <li><Link className={brightLinkClassName} href="/word-to-pdf">DOCX to PDF</Link></li>
              <li><Link className={brightLinkClassName} href="/txt-to-pdf">TXT to PDF</Link></li>
              <li><Link className={brightLinkClassName} href="/excel-to-pdf">Excel to PDF</Link></li>
            </ul>
          </div>
        </article>

        <article className="grid items-center gap-8 overflow-hidden rounded-[2rem] border border-slate-800 bg-gradient-to-br from-slate-950 via-slate-900 to-orange-950 p-6 text-white shadow-xl shadow-slate-950/15 sm:p-8 lg:grid-cols-2 lg:gap-14 lg:p-12">
          <div className="py-2">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-orange-300">
              Made for your browser
            </p>
            <h3 className="mb-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              A straightforward workflow, from file to download
            </h3>
            <p className="mb-5 leading-7 text-slate-200">
              Select a file from your device, use the available controls, and
              download the finished copy. Supported PDF page edits and
              conversions, plus PDF stream compression, run in your browser,
              so you do not need to upload documents to use these tools.
            </p>
            <p className="rounded-xl border border-orange-300/30 bg-orange-400/10 p-4 text-sm leading-6 text-orange-50">
              Tool availability varies. Grayscale conversion, repair, and some
              other file formats are not currently supported.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-3 sm:p-5">
            <Image
              src="/illustrations/browser-workflow.svg"
              alt="Illustration of a document being processed in a browser and prepared for download"
              width={600}
              height={420}
              className="h-auto w-full rounded-2xl"
            />
          </div>
        </article>
      </div>

      <div className="mt-16 grid overflow-hidden rounded-[2rem] bg-gradient-to-br from-orange-500 via-rose-500 to-orange-600 text-white shadow-xl shadow-orange-900/20 lg:grid-cols-2">
        <div className="p-6 sm:p-9 lg:p-12">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-orange-100">
            Get started
          </p>
          <h3 className="mb-6 text-2xl font-extrabold tracking-tight text-white">
            How to use the PDF tools
          </h3>
          <ol className="space-y-4">
            {[
              "Choose the tool that matches your task.",
              "Select a file from your device.",
              "Review the pages or conversion, then download your result.",
            ].map((step, index) => (
              <li key={step} className="flex items-start gap-3 text-white">
                <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-white text-sm font-bold text-orange-700 shadow-sm">
                  {index + 1}
                </span>
                <span className="pt-0.5 leading-6">{step}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="flex items-center bg-white/10 p-5 sm:p-8">
          <div className="w-full rounded-3xl bg-white p-3 sm:p-5">
            <Image
              src="/illustrations/pdf-workspace.svg"
              alt="Preview of PDF pages inside the editing workspace"
              width={600}
              height={420}
              className="h-auto w-full rounded-2xl"
            />
          </div>
        </div>
      </div>

      <section className="mx-auto mt-20 max-w-4xl rounded-[2rem] border border-orange-100 bg-gradient-to-br from-white via-orange-50/70 to-blue-50/70 p-6 sm:p-10" aria-labelledby="home-faq-title">
        <header className="mb-8 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-orange-700">
            Helpful answers
          </p>
          <h3
            id="home-faq-title"
            className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl"
          >
            PDF tools FAQs
          </h3>
        </header>
        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {faqs.map(({ question, answer }, index) => (
            <details key={question} className="group py-5" open={index === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900 marker:hidden">
                {question}
                <span
                  aria-hidden="true"
                  className="text-xl font-normal text-orange-700 transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-3xl pr-8 leading-7 text-slate-600">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </section>
  );
}
