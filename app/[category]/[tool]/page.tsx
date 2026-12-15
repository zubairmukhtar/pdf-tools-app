import { notFound, permanentRedirect } from "next/navigation";
import { Suspense } from "react";
import { getToolBySlug, getToolPath, tools } from "../../lib/tools";

export function generateStaticParams() {
  return tools.map(({ slug }) => ({ category: slug, tool: slug }));
}

export default function ToolPage({
  params,
}: PageProps<"/[category]/[tool]">) {
  return (
    <Suspense fallback={null}>
      <LegacyToolRedirect params={params} />
    </Suspense>
  );
}

async function LegacyToolRedirect({
  params,
}: Pick<PageProps<"/[category]/[tool]">, "params">) {
  const { category, tool: slug } = await params;
  if (!getToolBySlug(slug) || category !== slug) notFound();

  return permanentRedirect(getToolPath(slug));
}
