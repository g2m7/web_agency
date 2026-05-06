import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { getContent } from "@/lib/content";

export function FAQ() {
  const { faq } = getContent();

  return (
    <section id="faq" className="py-24 sm:py-32 bg-muted/50">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">FAQ</Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Common Questions
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Quick answers to the things people ask most.
          </p>
        </div>

        <Accordion defaultValue={[0]} className="space-y-3">
          {faq.map((item, i) => (
            <AccordionItem
              key={i}
              value={i}
              className="rounded-lg border bg-card px-6 data-[state=open]:shadow-sm"
            >
              <AccordionTrigger className="text-left font-medium hover:no-underline py-4">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-4">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
