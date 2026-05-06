"use client";

import { useState } from "react";
import { type BlockProps } from "@/lib/block-types";
import { cn } from "@/lib/utils";
import { Section, SectionHeader } from "@/components/layout";

export function SideNavFAQ({ content, className }: BlockProps) {
  const faqs = content.faq ?? [];
  const [activeIndex, setActiveIndex] = useState(0);
  const active = faqs[activeIndex];

  return (
    <Section background="white" className={className}>
      <SectionHeader
        badge="FAQ"
        title="Questions & Answers"
        description="Find what you need, fast."
      />
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 lg:grid-cols-[280px_1fr]">
        <nav className="flex flex-row gap-1 overflow-x-auto lg:flex-col lg:overflow-x-visible">
          {faqs.map((faq, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActiveIndex(i)}
              className={cn(
                "whitespace-nowrap rounded-lg px-3 py-2 text-left text-sm transition-colors lg:whitespace-normal",
                activeIndex === i
                  ? "bg-primary/10 font-medium text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {faq.question}
            </button>
          ))}
        </nav>
        <div className="min-h-[200px] rounded-xl border bg-card p-6 ring-1 ring-foreground/10">
          {active ? (
            <>
              <h3 className="text-lg font-semibold leading-snug">
                {active.question}
              </h3>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                {active.answer}
              </p>
            </>
          ) : (
            <p className="text-muted-foreground">
              Select a question to see the answer.
            </p>
          )}
        </div>
      </div>
    </Section>
  );
}
