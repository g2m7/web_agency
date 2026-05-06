"use client";

import { useState } from "react";
import type { BlockProps } from "@/lib/block-types";
import { Section, SectionHeader, IconBox } from "@/components/layout";
import { ServiceIcon, ChevronRight } from "@/components/icons";
import { cn } from "@/lib/utils";

export function ListDetailedServices({ content, className }: BlockProps) {
  const { services } = content;
  const [expanded, setExpanded] = useState<string | null>(null);

  const toggle = (name: string) =>
    setExpanded((prev) => (prev === name ? null : name));

  return (
    <Section background="white" className={className}>
      <SectionHeader
        badge="Services"
        title="What We Do"
        description="Tap any service to learn more"
        align="center"
      />

      <div className="mx-auto max-w-3xl divide-y">
        {services.map((service) => {
          const isOpen = expanded === service.name;

          return (
            <div key={service.name} className="group">
              <button
                type="button"
                onClick={() => toggle(service.name)}
                className={cn(
                  "flex w-full items-center gap-4 py-5 text-left transition-colors",
                  "hover:bg-muted/40 -mx-4 px-4 rounded-lg"
                )}
              >
                <IconBox className="shrink-0">
                  <ServiceIcon name={service.icon} className="h-5 w-5" />
                </IconBox>

                <div className="min-w-0 flex-1">
                  <h3 className="text-base font-semibold tracking-tight">
                    {service.name}
                  </h3>
                  {!isOpen && (
                    <p className="mt-0.5 truncate text-sm text-muted-foreground">
                      {service.description}
                    </p>
                  )}
                </div>

                <ChevronRight
                  className={cn(
                    "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200",
                    isOpen && "rotate-90"
                  )}
                />
              </button>

              <div
                className={cn(
                  "grid transition-all duration-200",
                  isOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                )}
              >
                <div className="overflow-hidden">
                  <p className="pb-5 pl-16 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
