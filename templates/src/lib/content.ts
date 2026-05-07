import type { DemoContent } from "./types";

// Static imports for all niche content packs — required for Next.js static export
import hvacContent from "../../data/niches/hvac/content.json";
import poolContent from "../../data/niches/pool-services/content.json";
import detailingContent from "../../data/niches/auto-detailing/content.json";
import chiroContent from "../../data/niches/chiropractor/content.json";
import groomingContent from "../../data/niches/dog-grooming/content.json";

// Legacy default (backwards compat)
import defaultContent from "../../data/content.json";

export type NicheSlug =
  | "hvac"
  | "pool-services"
  | "auto-detailing"
  | "chiropractor"
  | "dog-grooming";

export interface NicheMeta {
  slug: NicheSlug;
  label: string;
  vertical: string;
  city: string;
  state: string;
}

const nicheContentMap: Record<NicheSlug, DemoContent> = {
  hvac: hvacContent as DemoContent,
  "pool-services": poolContent as DemoContent,
  "auto-detailing": detailingContent as DemoContent,
  chiropractor: chiroContent as DemoContent,
  "dog-grooming": groomingContent as DemoContent,
};

export const NICHE_CATALOG: NicheMeta[] = [
  { slug: "hvac", label: "HVAC", vertical: "Home Services", city: "Austin", state: "TX" },
  { slug: "pool-services", label: "Pool Services", vertical: "Home Services", city: "Tampa", state: "FL" },
  { slug: "auto-detailing", label: "Auto Detailing", vertical: "Auto", city: "Charlotte", state: "NC" },
  { slug: "chiropractor", label: "Chiropractor", vertical: "Health & Wellness", city: "San Antonio", state: "TX" },
  { slug: "dog-grooming", label: "Dog Grooming", vertical: "Pets", city: "Denver", state: "CO" },
];

export function getContent(niche?: NicheSlug): DemoContent {
  if (niche && nicheContentMap[niche]) {
    return nicheContentMap[niche];
  }
  return defaultContent as DemoContent;
}

export function getNicheContent(slug: NicheSlug): DemoContent {
  return nicheContentMap[slug];
}

export function getAllNiches(): NicheSlug[] {
  return Object.keys(nicheContentMap) as NicheSlug[];
}
