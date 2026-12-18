import type { Metadata } from "next";
import Link from "next/link";
import BrandMark from "../components/BrandMark";
import { siteUrl } from "../lib/site";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description:
    "Learn how ezpdfly handles files, browser preferences, and optional Google Drive and Dropbox imports.",
  alternates: siteUrl ? { canonical: "/privacy-notice" } : undefined,
};

const sectionClassName = "scroll-mt-8 border-t border-slate-200 pt-8";
const headingClassName = "mb-3 text-xl font-bold text-slate-900";
const paragraphClassName = "leading-7 text-slate-600";

export default function PrivacyNoticePage() {
  return (
    <>
      <header className="border-b border-white/10 bg-gradient-to-r from-slate-950 via-slate-900 to-orange-950 text-white shadow-xl shadow-orange-950/10">
        <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="ezpdfly home">
            <BrandMark size={42} />
            <span className="text-2xl font-extrabold tracking-[-0.06em]">
              <span className="text-orange-400">ez</span>
              <span className="text-white">pdfly</span>
            </span>
          </Link>
          <nav aria-label="Main navigation" className="flex flex-wrap justify-end gap-1 text-xs font-semibold sm:gap-2 sm:text-sm">
            <Link href="/" className="rounded-full px-2.5 py-2 text-slate-200 transition hover:bg-orange-500/15 hover:text-orange-200 sm:px-3.5">
              Home
            </Link>
            <Link href="/merge-pdf" className="hidden rounded-full px-2.5 py-2 text-slate-200 transition hover:bg-orange-500/15 hover:text-orange-200 sm:inline-flex sm:px-3.5">
              Merge PDF
            </Link>
            <Link href="/compress-pdf" className="hidden rounded-full px-2.5 py-2 text-slate-200 transition hover:bg-orange-500/15 hover:text-orange-200 sm:inline-flex sm:px-3.5">
              Compress PDF
            </Link>
            <Link href="/privacy-notice" aria-current="page" className="rounded-full bg-orange-500 px-2.5 py-2 text-white sm:px-3.5">
              Privacy Notice
            </Link>
          </nav>
        </div>
      </header>
      <main className="min-h-screen bg-slate-50 px-5 py-12 sm:px-8 sm:py-16">
        <article className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white px-6 py-8 shadow-sm sm:px-10 sm:py-12">
        <header className="mb-10">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-orange-700">
            ezpdfly
          </p>
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            Privacy Notice
          </h1>
          <p className="mb-5 text-lg leading-8 text-slate-600">
            This notice explains what information is handled when you use the
            ezpdfly website and PDF tools.
          </p>
          <p className="text-sm text-slate-500">
            Last updated: December 18, 2026
          </p>
        </header>

        <div className="space-y-8">
          <section className={sectionClassName}>
            <h2 className={headingClassName}>Files you use with our tools</h2>
            <p className={paragraphClassName}>
              PDF editing and supported file conversions run in your browser.
              Files you choose are read and processed on your device; ezpdfly
              does not upload or store their contents on its servers. Results
              are created in your browser for you to download.
            </p>
          </section>

          <section className={sectionClassName}>
            <h2 className={headingClassName}>Google Drive and Dropbox</h2>
            <p className={paragraphClassName}>
              If cloud pickers are configured, their provider scripts are loaded
              on PDF tool pages. When you choose Google Drive, Google asks you
              to authorize access to the file you select. The access token is
              held in page memory, and the selected PDF is fetched directly
              into your browser. Dropbox provides a temporary direct download
              link for your selection, which your browser uses to fetch the
              PDF. The file contents are not sent to ezpdfly&apos;s servers.
            </p>
            <p className={`${paragraphClassName} mt-3`}>
              Your use of these provider services is also subject to their own
              privacy notices:{" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-orange-700 underline decoration-orange-300 underline-offset-2 hover:text-orange-800"
              >
                Google Privacy Policy
              </a>{" "}
              and{" "}
              <a
                href="https://www.dropbox.com/privacy"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-orange-700 underline decoration-orange-300 underline-offset-2 hover:text-orange-800"
              >
                Dropbox Privacy Policy
              </a>
              .
            </p>
          </section>

          <section className={sectionClassName}>
            <h2 className={headingClassName}>Technical information</h2>
            <p className={paragraphClassName}>
              When your browser connects to the website, the hosting
              infrastructure may process technical request information such as
              your IP address, browser and device details, requested pages, and
              timestamps to deliver and protect the service. The app does not
              include analytics or advertising tracking tools.
            </p>
          </section>

          <section className={sectionClassName}>
            <h2 className={headingClassName}>Browser storage</h2>
            <p className={paragraphClassName}>
              The language selector saves your chosen language in your
              browser&apos;s local storage so it can be remembered on your next
              visit. The cookie consent banner saves your consent choice in a
              cookie for one year. You can remove these preferences by clearing
              this site&apos;s browser storage and cookies. Google or Dropbox
              scripts may use their own browser storage when cloud pickers are
              configured.
            </p>
          </section>

          <section className={sectionClassName}>
            <h2 className={headingClassName}>Retention and your choices</h2>
            <p className={paragraphClassName}>
              ezpdfly does not retain the documents you process. Your browser
              keeps the language preference until you clear it, and downloaded
              files remain under your control. You can choose files from your
              device instead of using a cloud picker, and you can manage
              Google&apos;s access to connected apps in your Google Account.
            </p>
          </section>

          <section className={sectionClassName}>
            <h2 className={headingClassName}>Changes and contact</h2>
            <p className={paragraphClassName}>
              We may update this notice when the service or its data practices
              change. The date at the top indicates when it was last revised.
              For privacy questions, contact{" "}
              <a
                href="mailto:zubairmukhtar92@gmail.com"
                className="font-semibold text-orange-700 underline decoration-orange-300 underline-offset-2 hover:text-orange-800"
              >
                zubairmukhtar92@gmail.com
              </a>
              .
            </p>
          </section>
        </div>
        </article>
      </main>
    </>
  );
}
