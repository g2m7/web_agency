import type { BlockProps } from "@/lib/block-types";
import { Section, SectionHeader, Grid, IconBox } from "@/components/layout";
import { ServiceIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

export function IconGridServices({ content, className }: BlockProps) {
  const { services } = content;

  return (
    <Section background="white" className={className}>
      <SectionHeader
        badge="Services"
        title="What We Offer"
        description="Professional solutions tailored to your needs"
        align="center"
      />

      <Grid cols={3} gap={8}>
        {services.map((service) => (
          <div
            key={service.name}
            className={cn(
              "group rounded-xl border bg-card p-6 transition-all duration-300",
              "hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5 hover:border-primary/20"
            )}
          >
            <IconBox className="mb-4">
              <ServiceIcon name={service.icon} className="h-6 w-6" />
            </IconBox>

            <h3 className="mb-2 text-lg font-semibold tracking-tight">
              {service.name}
            </h3>

            <p className="text-sm leading-relaxed text-muted-foreground">
              {service.description}
            </p>
          </div>
        ))}
      </Grid>
    </Section>
  );
}
