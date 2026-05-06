import type { BlockProps } from "@/lib/block-types";
import { Section, SectionHeader, Grid } from "@/components/layout";
import { ServiceIcon, ChevronRight } from "@/components/icons";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const borderColors = [
  "border-t-primary",
  "border-t-blue-500",
  "border-t-emerald-500",
  "border-t-amber-500",
  "border-t-violet-500",
  "border-t-rose-500",
];

export function CardGridServices({ content, className }: BlockProps) {
  const { services } = content;

  return (
    <Section background="muted" className={className}>
      <SectionHeader
        badge="Our Services"
        title="Expert Solutions You Can Trust"
        description="Comprehensive services designed to deliver outstanding results"
        align="center"
      />

      <Grid cols={3} gap={8}>
        {services.map((service, i) => (
          <Card
            key={service.name}
            className={cn(
              "group relative overflow-hidden border-t-2 pt-6 transition-all duration-300",
              borderColors[i % borderColors.length],
              "hover:-translate-y-1 hover:shadow-xl hover:shadow-black/[0.04]"
            )}
          >
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/[0.02] via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            <CardContent className="relative">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <ServiceIcon name={service.icon} className="h-5 w-5" />
              </div>

              <h3 className="mb-2 text-lg font-semibold tracking-tight">
                {service.name}
              </h3>

              <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>

              <span className="inline-flex items-center gap-1 text-sm font-medium text-primary opacity-0 transition-all duration-200 group-hover:opacity-100">
                Learn more
                <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </CardContent>
          </Card>
        ))}
      </Grid>
    </Section>
  );
}
