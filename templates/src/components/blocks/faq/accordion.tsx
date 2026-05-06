import { type BlockProps } from "@/lib/block-types";
import { cn } from "@/lib/utils";
import { Section, SectionHeader } from "@/components/layout";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function AccordionFAQ({ content, className }: BlockProps) {
  const faqs = content.faq ?? [];

  return (
    <Section background="muted" className={className}>
      <SectionHeader
        badge="FAQ"
        title="Common Questions"
        description="Everything you need to know to get started."
      />
      <div className="mx-auto max-w-3xl">
        <Accordion defaultValue={[0]} className="gap-3">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={i}
              className="rounded-lg border bg-card px-5 ring-1 ring-foreground/10 not-last:border-b-0"
            >
              <AccordionTrigger className="py-4 text-base font-medium">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>
  );
}
