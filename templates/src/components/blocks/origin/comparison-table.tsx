import type { BlockProps } from "@/lib/block-types";
import { Section, Container, SectionHeader } from "@/components/layout";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Check, X, Minus } from "lucide-react";

const tiers = [
  { name: "Starter", price: "$49", period: "/month" },
  { name: "Growth", price: "$99", period: "/month", popular: true },
  { name: "Pro", price: "$199", period: "/month" },
];

type CellValue = "yes" | "no" | "partial";

const features: { name: string; tiers: CellValue[] }[] = [
  { name: "Responsive Website", tiers: ["yes", "yes", "yes"] },
  { name: "SEO Optimization", tiers: ["no", "yes", "yes"] },
  { name: "Google Business Profile", tiers: ["yes", "yes", "yes"] },
  { name: "Online Scheduling", tiers: ["no", "yes", "yes"] },
  { name: "Review Management", tiers: ["no", "partial", "yes"] },
  { name: "Lead Tracking Dashboard", tiers: ["no", "yes", "yes"] },
  { name: "Automated Follow-ups", tiers: ["no", "no", "yes"] },
  { name: "Priority Support", tiers: ["no", "no", "yes"] },
  { name: "Custom Integrations", tiers: ["no", "no", "yes"] },
  { name: "Dedicated Account Manager", tiers: ["no", "no", "yes"] },
];

function CellValue({ value }: { value: CellValue }) {
  if (value === "yes")
    return (
      <span className="inline-flex size-5 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
        <Check className="size-3" strokeWidth={3} />
      </span>
    );
  if (value === "partial")
    return (
      <span className="inline-flex size-5 items-center justify-center rounded-full bg-amber-50 text-amber-600">
        <Minus className="size-3" strokeWidth={3} />
      </span>
    );
  return (
    <span className="inline-flex size-5 items-center justify-center text-muted-foreground/40">
      <X className="size-3.5" />
    </span>
  );
}

export function ComparisonTable({ content, className }: BlockProps) {
  return (
    <Section background="muted" className={className}>
      <Container>
        <SectionHeader
          badge="Compare Plans"
          title="Find the right plan for your business"
          description="Transparent pricing with no hidden fees. Upgrade or downgrade anytime."
        />

        <div className="overflow-hidden rounded-xl border bg-background">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="px-6 py-4 text-left font-semibold">Features</th>
                  {tiers.map((tier) => (
                    <th key={tier.name} className="px-6 py-4 text-center">
                      <div className="flex flex-col items-center gap-1">
                        {tier.popular && (
                          <Badge className="mb-1 rounded-md px-2 py-0 text-[10px]">
                            Popular
                          </Badge>
                        )}
                        <span className="font-semibold">{tier.name}</span>
                        <span className="text-muted-foreground">
                          {tier.price}
                          <span className="text-xs">{tier.period}</span>
                        </span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {features.map((feature, i) => (
                  <tr
                    key={feature.name}
                    className={cn(
                      "border-b last:border-b-0 transition-colors hover:bg-muted/30",
                      i % 2 === 0 ? "bg-background" : "bg-muted/20"
                    )}
                  >
                    <td className="px-6 py-3.5 font-medium">{feature.name}</td>
                    {feature.tiers.map((val, j) => (
                      <td key={j} className="px-6 py-3.5 text-center">
                        <CellValue value={val} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Container>
    </Section>
  );
}
