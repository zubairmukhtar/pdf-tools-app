import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import PdfToolsApp from "../components/PdfToolsApp";
import ToolSeoContentSection from "../components/ToolSeoContent";
import { siteUrl } from "../lib/site";
import { getToolSeoContent } from "../lib/tool-seo";
import { getToolBySlug, getToolPath, tools } from "../lib/tools";

export function generateStaticParams() {
  return tools.map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[category]">): Promise<Metadata> {
  const { category } = await params;
  const tool = getToolBySlug(category);
  if (!tool) notFound();

  const seoContent = getToolSeoContent(tool.slug);
  if (!seoContent) notFound();

  const path = getToolPath(tool.slug);
  return {
    title: tool.name,
    description: seoContent.description,
    alternates: siteUrl ? { canonical: path } : undefined,
    openGraph: {
      type: "website",
      title: `${tool.name} | PDF Tools`,
      description: seoContent.description,
      url: siteUrl ? `${siteUrl}${path}` : undefined,
      images: siteUrl ? ["/opengraph"] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: `${tool.name} | PDF Tools`,
      description: seoContent.description,
      images: siteUrl ? ["/opengraph"] : undefined,
    },
  };
}

export default function ToolPage({
  params,
}: PageProps<"/[category]">) {
  return (
    <Suspense
      fallback={
        <div
          className="flex min-h-screen items-center justify-center bg-white"
          role="status"
          aria-label="Loading tool"
        >
          <span className="h-10 w-10 animate-spin rounded-full border-4 border-orange-100 border-t-orange-500" />
        </div>
      }
    >
      <ToolPageContent params={params} />
    </Suspense>
  );
}

async function ToolPageContent({
  params,
}: Pick<PageProps<"/[category]">, "params">) {
  const { category } = await params;
  const tool = getToolBySlug(category);
  if (!tool) notFound();
  const seoContent = getToolSeoContent(tool.slug);
  if (!seoContent) notFound();

  return (
    <>
      <PdfToolsApp key={tool.slug} initialToolSlug={tool.slug} />
      <ToolSeoContentSection name={tool.name} content={seoContent} />
    </>
  );
}