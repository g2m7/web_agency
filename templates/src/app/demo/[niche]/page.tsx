import { PageAssembler } from "@/components/blocks/assembler";
import { getNicheContent, NICHE_CATALOG, type NicheSlug } from "@/lib/content";
import { getNicheConfig } from "@/lib/niche-configs";
import { notFound } from "next/navigation";

// Generate static paths for all niches
export function generateStaticParams() {
  return NICHE_CATALOG.map((n) => ({ niche: n.slug }));
}

interface NichePageProps {
  params: Promise<{ niche: string }>;
}

export default async function NichePage({ params }: NichePageProps) {
  const { niche } = await params;
  const validSlugs = NICHE_CATALOG.map((n) => n.slug);

  if (!validSlugs.includes(niche as NicheSlug)) {
    notFound();
  }

  const slug = niche as NicheSlug;
  const content = getNicheContent(slug);
  const config = getNicheConfig(slug);

  return <PageAssembler content={content} config={config} />;
}
