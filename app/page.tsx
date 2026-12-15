import type { Metadata } from "next";
import HomeSeoContent from "./components/HomeSeoContent";
import PdfToolsApp from "./components/PdfToolsApp";
import { siteUrl } from "./lib/site";

export const metadata: Metadata = {
  title: "Free Online PDF Tools to Merge, Organize & Convert Files",
  description:
    "Compress, merge, organize, rotate, remove, and extract PDF pages online for free. Convert JPG, PNG, TXT, and DOCX files to PDF in your browser.",
  keywords: [
    "free online PDF tools",
    "compress PDF online",
    "merge PDF online",
    "organize PDF pages",
    "rotate PDF pages",
    "remove PDF pages",
    "extract PDF pages",
    "JPG to PDF",
    "PNG to PDF",
    "Word to PDF",
    "TXT to PDF",
  ],
  alternates: siteUrl ? { canonical: "/" } : undefined,
  openGraph: {
    type: "website",
    siteName: "PDF Tools",
    title: "Free Online PDF Tools to Merge, Organize & Convert Files",
    description:
      "Compress, merge, organize, rotate, remove, and extract PDF pages online for free. Convert JPG, PNG, TXT, and DOCX files to PDF in your browser.",
    url: siteUrl,
    images: siteUrl
      ? [{ url: "/opengraph", width: 1200, height: 630, alt: "PDF Tools — free online PDF tools" }]
      : undefined,
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Online PDF Tools to Merge, Organize & Convert Files",
    description:
      "Compress, merge, organize, rotate, remove, and extract PDF pages online for free. Convert JPG, PNG, TXT, and DOCX files to PDF in your browser.",
    images: siteUrl ? ["/opengraph"] : undefined,
  },
};

export default function HomePage() {
  return (
    <>
      <PdfToolsApp key="home" />
      <HomeSeoContent />
    </>
  );
}
