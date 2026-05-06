import type { BlockProps } from "@/lib/block-types";
import { Section, SectionHeader, Container } from "@/components/layout";
import { cn } from "@/lib/utils";

const steps = [
  {
    number: 1,
    title: "Contact Us",
    description: "Reach out by phone or form — we respond fast.",
  },
  {
    number: 2,
    title: "Get a Quote",
    description: "Receive a transparent, no-obligation estimate.",
  },
  {
    number: 3,
    title: "We Fix It",
    description: "Our team handles the rest, start to finish.",
  },
];

export function ProcessSteps({ content, className }: BlockProps) {
  return (
    <Section background="white" className={className}>
      <SectionHeader
        badge="How It Works"
        title="Simple. Fast. Done."
        description="Three easy steps from problem to solution."
        align="center"
      />

      <Container size="sm">
        <div className="flex flex-col items-center gap-0 sm:flex-row sm:gap-0">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className={cn(
                "flex flex-col items-center text-center",
                i < steps.length - 1 && "sm:flex-1"
              )}
            >
              <div className="flex items-center gap-0 w-full">
                <div className="flex flex-col items-center">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground shadow-lg shadow-primary/25">
                    {step.number}
                  </div>
                </div>

                {i < steps.length - 1 && (
                  <div className="hidden h-0.5 flex-1 bg-border sm:block" />
                )}
              </div>

              <h3 className="mt-4 text-lg font-semibold tracking-tight">
                {step.title}
              </h3>
              <p className="mt-1.5 max-w-[200px] text-sm text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
