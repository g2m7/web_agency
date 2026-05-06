import type { BlockProps } from "@/lib/block-types";
import { Section, Container } from "@/components/layout";
import { cn } from "@/lib/utils";

const logos = [
  "Apex Corp",
  "Meridian Co",
  "Summit Ltd",
  "Pinnacle Inc",
  "Horizon Group",
  "Vantage LLC",
];

export function LogoCloud({ content, className }: BlockProps) {
  return (
    <Section background="white" padding="sm" className={className}>
      <Container>
        <p className="mb-8 text-center text-sm font-medium tracking-wide text-muted-foreground uppercase">
          Trusted by leading companies
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          {logos.map((name) => (
            <div
              key={name}
              className={cn(
                "flex h-10 items-center rounded-lg border border-border/60 bg-muted/30 px-6",
                "text-sm font-semibold tracking-tight text-muted-foreground/70"
              )}
            >
              {name}
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
