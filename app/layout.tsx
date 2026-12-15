import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { siteUrl } from "./lib/site";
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
    default: "Free Online PDF Tools | PDF Tools",
    template: "%s | PDF Tools",
  },
  description:
    "Free browser-based PDF tools to compress, merge, rotate, organize, remove, and extract PDF pages, plus convert images, text, and Word files.",
  applicationName: "PDF Tools",
  category: "Utilities",
  keywords: [
    "free PDF tools",
    "compress PDF online",
    "merge PDF online",
    "rotate PDF pages",
    "organize PDF",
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
    locale: "en_US",
    siteName: "PDF Tools",
    title: "Free Online PDF Tools | PDF Tools",
    description:
      "Compress, merge, rotate, organize, and extract PDF pages with free browser-based tools.",
    url: siteUrl,
    images: siteUrl
      ? [{ url: "/opengraph", width: 1200, height: 630, alt: "PDF Tools — free online PDF tools" }]
      : undefined,
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Online PDF Tools | PDF Tools",
    description:
      "Compress, merge, rotate, organize, and extract PDF pages with free browser-based tools.",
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                name: "PDF Tools",
                description: metadata.description,
                url: siteUrl,
                inLanguage: "en",
              },
              {
                "@context": "https://schema.org",
                "@type": "SoftwareApplication",
                name: "PDF Tools",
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
                  "Convert JPG and PNG images to PDF",
                  "Convert TXT and DOCX files to PDF",
                ],
              },
            ]).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
