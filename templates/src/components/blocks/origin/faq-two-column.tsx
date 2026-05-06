"use client";

import { useState } from "react";
import type { BlockProps } from "@/lib/block-types";
import { Section, Container } from "@/components/layout";
import { cn } from "@/lib/utils";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";
import { ChevronDown } from "lucide-react";

const categories = ["General", "Pricing", "Service"] as const;
type Category = (typeof categories)[number];

const faqData: Record<Category, Array<{ q: string; a: string }>> = {
  General: [
    {
      q: "What areas do you serve?",
      a: "We serve the greater metro area and surrounding communities within a 30-mile radius. Contact us to confirm availability in your specific location.",
    },
    {
      q: "How quickly can you start a project?",
      a: "Most projects begin within 1-2 weeks of signing. Rush timelines are available for an additional fee depending on scope.",
    },
    {
      q: "Do you offer free consultations?",
      a: "Yes, we offer a complimentary 30-minute discovery call to understand your needs and outline a proposal.",
    },
    {
      q: "What makes you different from competitors?",
      a: "We specialize exclusively in home service businesses, which means deep industry knowledge, proven templates, and faster delivery.",
    },
  ],
  Pricing: [
    {
      q: "What are your payment terms?",
      a: "We require 50% upfront to begin work, with the remaining 50% due upon project completion. Monthly retainer plans are also available.",
    },
    {
      q: "Do you offer refunds?",
      a: "We offer a satisfaction guarantee on all projects. If the delivered work doesn't match the agreed scope, we'll revise at no extra cost.",
    },
    {
      q: "Are there any hidden fees?",
      a: "Never. All costs are outlined in the proposal before you commit. Third-party costs (domains, hosting, ad spend) are billed separately at cost.",
    },
  ],
  Service: [
    {
      q: "What's included in website maintenance?",
      a: "Security updates, content changes, performance monitoring, monthly reports, and priority support for any issues.",
    },
    {
      q: "Can I make changes to my site after launch?",
      a: "Absolutely. You'll have access to a simple editor for basic changes, and we handle complex updates as part of your plan.",
    },
    {
      q: "Do you provide ongoing SEO?",
      a: "Our Growth and Pro plans include monthly SEO optimization, keyword tracking, and content recommendations to improve rankings over time.",
    },
    {
      q: "How do you handle communication during a project?",
      a: "You'll have a dedicated project manager reachable via email, phone, or Slack. We also send weekly progress updates.",
    },
  ],
};

export function FAQTwoColumn({ content, className }: BlockProps) {
  const [active, setActive] = useState<Category>("General");
  const items = faqData[active];

  return (
    <Section background="white" className={className}>
      <Container size="sm">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[200px_1fr]">
          <div>
            <h2 className="text-lg font-bold">FAQ</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Find answers to common questions.
            </p>
            <div className="mt-6 flex flex-col gap-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActive(cat)}
                  className={cn(
                    "rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors",
                    active === cat
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col divide-y divide-border rounded-xl border">
            {items.map((item, i) => (
              <Collapsible key={i}>
                <CollapsibleTrigger className="group/faq-trigger flex w-full items-center justify-between px-5 py-4 text-left text-sm font-medium transition-colors hover:bg-muted/40">
                  {item.q}
                  <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-aria-expanded/faq-trigger:rotate-180" />
                </CollapsibleTrigger>
                <CollapsibleContent className="px-5 pb-4 text-sm leading-relaxed text-muted-foreground">
                  {item.a}
                </CollapsibleContent>
              </Collapsible>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
