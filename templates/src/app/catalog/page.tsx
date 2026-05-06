"use client";

import { useState } from "react";
import { allBlocks, categories, totalBlocks } from "@/components/blocks/registry";
import { getContent } from "@/lib/content";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function CatalogPage() {
  const content = getContent();
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filtered =
    activeCategory === "all"
      ? allBlocks
      : allBlocks.filter((b) => b.category === activeCategory);

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-bold tracking-tight">Block Library</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            {totalBlocks} blocks across {categories.length} categories. Mix and match to build demo sites.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-10">
          <button
            onClick={() => setActiveCategory("all")}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
              activeCategory === "all"
                ? "bg-primary text-primary-foreground"
                : "bg-card hover:bg-accent border"
            )}
          >
            All ({totalBlocks})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                activeCategory === cat.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-card hover:bg-accent border"
              )}
            >
              {cat.label} ({cat.count})
            </button>
          ))}
        </div>

        <div className="space-y-16">
          {filtered.map((block) => (
            <div key={block.id} id={block.id} className="scroll-mt-24">
              <div className="flex items-center gap-3 mb-4">
                <h2 className="text-xl font-semibold">{block.label}</h2>
                <Badge variant="outline" className="text-xs">
                  {block.category}
                </Badge>
                <code className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded">
                  {block.id}
                </code>
              </div>
              <p className="text-sm text-muted-foreground mb-6">{block.description}</p>
              <div className="rounded-2xl border bg-card overflow-hidden shadow-sm">
                <block.component content={content} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
