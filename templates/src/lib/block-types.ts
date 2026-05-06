import type { ComponentType } from "react";
import type { DemoContent } from "./types";

export type BlockCategory =
  | "hero"
  | "nav"
  | "services"
  | "testimonials"
  | "cta"
  | "about"
  | "contact"
  | "faq"
  | "footer"
  | "utility";

export interface BlockDef {
  id: string;
  category: BlockCategory;
  label: string;
  description: string;
  component: ComponentType<BlockProps>;
}

export interface BlockProps {
  content: DemoContent;
  className?: string;
}

export interface PageConfig {
  nav?: string;
  sections: string[];
  footer?: string;
}

export type BlockRegistry = Map<string, BlockDef>;

export function createRegistry(blocks: BlockDef[]): BlockRegistry {
  const map = new Map<string, BlockDef>();
  for (const b of blocks) map.set(b.id, b);
  return map;
}

export function resolvePage(
  registry: BlockRegistry,
  config: PageConfig
): { nav?: BlockDef; sections: BlockDef[]; footer?: BlockDef } {
  return {
    nav: config.nav ? registry.get(config.nav) : undefined,
    sections: config.sections
      .map((id) => registry.get(id))
      .filter((b): b is BlockDef => b !== undefined),
    footer: config.footer ? registry.get(config.footer) : undefined,
  };
}
