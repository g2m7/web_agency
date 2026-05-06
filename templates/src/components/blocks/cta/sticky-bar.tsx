"use client";

import type { BlockProps } from "@/lib/block-types";
import { buttonVariants } from "@/components/ui/button";
import { Phone } from "@/components/icons";
import { cn } from "@/lib/utils";

export function StickyBarCTA({ content, className }: BlockProps) {
  const { business, cta } = content;
  const initial = business.name.charAt(0).toUpperCase();

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-50 border-t border-border/60 bg-background/95 backdrop-blur-md shadow-[0_-4px_20px_-4px_rgba(0,0,0,0.1)]",
        className
      )}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
            {initial}
          </div>
          <div className="hidden min-w-0 sm:block">
            <p className="truncate text-sm font-semibold">
              Ready to get started?
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {business.name} &bull; {business.city}
            </p>
          </div>
          <p className="truncate text-sm font-semibold sm:hidden">
            Ready to get started?
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={`tel:${business.phone}`}
            className="hidden items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:flex"
          >
            <Phone className="h-3.5 w-3.5" />
            {business.phone}
          </a>
          <a
            href={cta.primary_action}
            className={cn(
              buttonVariants({ size: "sm" }),
              "gap-1.5 shadow-sm"
            )}
          >
            <Phone className="h-3.5 w-3.5" />
            {cta.primary_text}
          </a>
        </div>
      </div>
    </div>
  );
}
