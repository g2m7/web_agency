"use client";

import { useState } from "react";
import { type BlockProps } from "@/lib/block-types";
import { cn } from "@/lib/utils";
import { Section, SectionHeader, Grid } from "@/components/layout";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronDownIcon } from "lucide-react";

export function GridExpandFAQ({ content, className }: BlockProps) {
  const faqs = content.faq ?? [];
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <Section background="white" className={className}>
      <SectionHeader
        badge="FAQ"
        title="Frequently Asked Questions"
        description="Quick answers to the things people ask most."
      />
      <Grid cols={2} gap={6}>
        {faqs.map((faq, i) => {
          const isOpen = openIndex === i;

          return (
            <Card
              key={i}
              className={cn(
                "cursor-pointer transition-all duration-200 hover:shadow-md",
                isOpen && "ring-primary/30 shadow-md"
              )}
              onClick={() => setOpenIndex(isOpen ? null : i)}
            >
              <CardContent className="flex flex-col gap-3 pt-0">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-sm font-semibold leading-snug">
                    {faq.question}
                  </h3>
                  <ChevronDownIcon
                    className={cn(
                      "mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform duration-200",
                      isOpen && "rotate-180"
                    )}
                  />
                </div>
                <div
                  className={cn(
                    "grid transition-all duration-200",
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </Grid>
    </Section>
  );
}
