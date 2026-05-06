import type { BlockProps } from "@/lib/block-types";
import { Section, SectionHeader, Grid } from "@/components/layout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

const tiers = [
  {
    name: "Basic",
    price: "$99",
    highlighted: false,
    features: [
      "Diagnostic assessment",
      "Standard repair service",
      "30-day warranty",
      "Email support",
    ],
  },
  {
    name: "Standard",
    price: "$199",
    highlighted: true,
    features: [
      "Priority scheduling",
      "Full repair + tune-up",
      "90-day warranty",
      "Phone & email support",
    ],
  },
  {
    name: "Pro",
    price: "$349",
    highlighted: false,
    features: [
      "Same-day emergency service",
      "Full system overhaul",
      "12-month warranty",
      "24/7 priority support",
    ],
  },
];

export function PricingTable({ content, className }: BlockProps) {
  return (
    <Section background="muted" className={className}>
      <SectionHeader
        badge="Pricing"
        title="Straightforward Pricing"
        description="No hidden fees. Pick the plan that fits your needs."
        align="center"
      />

      <Grid cols={3} gap={6}>
        {tiers.map((tier) => (
          <Card
            key={tier.name}
            className={cn(
              "relative overflow-hidden rounded-2xl transition-all duration-300",
              tier.highlighted
                ? "scale-[1.03] border-primary/30 shadow-xl shadow-primary/10 ring-2 ring-primary/20"
                : "hover:-translate-y-1 hover:shadow-lg"
            )}
          >
            {tier.highlighted && (
              <div className="absolute inset-x-0 top-0 h-1 bg-primary" />
            )}

            <CardContent className="flex flex-col items-center gap-6 py-8">
              {tier.highlighted && (
                <Badge className="rounded-full">Most Popular</Badge>
              )}

              <div className="text-center">
                <h3 className="text-lg font-semibold tracking-tight">
                  {tier.name}
                </h3>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold tracking-tight">
                    {tier.price}
                  </span>
                  <span className="text-sm text-muted-foreground">/job</span>
                </div>
              </div>

              <ul className="flex w-full flex-col gap-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm">
                    <Check className="size-4 shrink-0 text-primary" />
                    <span className="text-foreground/80">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href={content.cta?.primary_action ?? "#"}
                className={cn(
                  buttonVariants({
                    variant: tier.highlighted ? "default" : "outline",
                    size: "lg",
                  }),
                  "mt-2 w-full text-center"
                )}
              >
                {content.cta?.primary_text ?? "Get Started"}
              </a>
            </CardContent>
          </Card>
        ))}
      </Grid>
    </Section>
  );
}
