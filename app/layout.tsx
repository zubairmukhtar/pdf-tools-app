import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { siteUrl } from "./lib/site";
import SiteFooter from "./components/SiteFooter";
import CookieConsent from "./components/CookieConsent";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: {
    default: "Free Online PDF Tools | ezpdfly",
    template: "%s | ezpdfly",
  },
  description:
    "Free browser-based PDF tools to compress, merge, rotate, organize, protect, unlock, remove, and extract PDF pages, plus convert Excel, image, text, and Word files.",
  applicationName: "ezpdfly",
  category: "Utilities",
  keywords: [
    "free PDF tools",
    "compress PDF online",
    "merge PDF online",
    "rotate PDF pages",
    "organize PDF",
    "remove PDF pages",
    "extract PDF pages",
    "protect PDF with password",
    "unlock PDF with password",
    "JPG to PDF",
    "PNG to PDF",
    "Word to PDF",
    "TXT to PDF",
    "Excel to PDF",
  ],
  alternates: siteUrl ? { canonical: "/" } : undefined,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "ezpdfly",
    title: "Free Online PDF Tools | ezpdfly",
    description:
      "Compress, merge, rotate, organize, protect, and unlock PDF files with free browser-based tools.",
    url: siteUrl,
    images: siteUrl
      ? [{ url: "/opengraph", width: 1200, height: 630, alt: "ezpdfly — free online PDF tools" }]
      : undefined,
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Online PDF Tools | ezpdfly",
    description:
      "Compress, merge, rotate, organize, protect, and unlock PDF files with free browser-based tools.",
    images: siteUrl ? ["/opengraph"] : undefined,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <SiteFooter />
        <CookieConsent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                name: "ezpdfly",
                description: metadata.description,
                url: siteUrl,
                inLanguage: "en",
              },
              {
                "@context": "https://schema.org",
                "@type": "SoftwareApplication",
                name: "ezpdfly",
                applicationCategory: "UtilitiesApplication",
                operatingSystem: "Web",
                description: metadata.description,
                url: siteUrl,
                offers: {
                  "@type": "Offer",
                  price: "0",
                  priceCurrency: "USD",
                },
                featureList: [
                  "Compress PDF streams",
                  "Merge PDF files",
                  "Rotate PDF pages",
                  "Organize and remove PDF pages",
                  "Extract PDF pages",
                  "Protect PDF files with AES-256 password encryption",
                  "Unlock password-protected PDF files",
                  "Convert JPG and PNG images to PDF",
                  "Convert TXT and DOCX files to PDF",
                  "Convert XLS and XLSX workbooks to PDF",
                ],
              },
            ]).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
