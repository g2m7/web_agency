import type { BlockProps } from "@/lib/block-types";
import { Section, Container, SectionHeader, Grid } from "@/components/layout";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";

const integrations = [
  { name: "QuickBooks", category: "Accounting", color: "bg-green-50 text-green-700 border-green-200" },
  { name: "ServiceTitan", category: "Field Service", color: "bg-blue-50 text-blue-700 border-blue-200" },
  { name: "Housecall Pro", category: "Scheduling", color: "bg-violet-50 text-violet-700 border-violet-200" },
  { name: "Jobber", category: "CRM", color: "bg-amber-50 text-amber-700 border-amber-200" },
  { name: "Zapier", category: "Automation", color: "bg-orange-50 text-orange-700 border-orange-200" },
  { name: "Google", category: "Search & Ads", color: "bg-red-50 text-red-700 border-red-200" },
];

export function IntegrationLogos({ content, className }: BlockProps) {
  return (
    <Section background="muted" padding="sm" className={className}>
      <Container>
        <SectionHeader
          badge="Integrations"
          title="Trusted Tools We Work With"
          description="Seamlessly connect with the platforms you already use every day."
        />

        <Grid cols={3} gap={4}>
          {integrations.map((tool) => (
            <Card key={tool.name} className="group py-0 transition-colors hover:border-primary/20">
              <CardContent className="flex items-center gap-4 p-4">
                <div
                  className={cn(
                    "flex size-11 shrink-0 items-center justify-center rounded-lg border text-sm font-bold transition-transform group-hover:scale-105",
                    tool.color
                  )}
                >
                  {tool.name.slice(0, 2)}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{tool.name}</p>
                  <p className="text-xs text-muted-foreground">{tool.category}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </Grid>
      </Container>
    </Section>
  );
}
