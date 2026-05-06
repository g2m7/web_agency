import type { BlockProps } from "@/lib/block-types";
import { Section, SectionHeader, Container } from "@/components/layout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { X, Check } from "lucide-react";

const beforeItems = [
  "Recurring problems never fully resolved",
  "Unreliable scheduling & no-shows",
  "Hidden fees and unclear pricing",
  "Slow response times to urgent issues",
];

const afterItems = [
  "Fixed right the first time, guaranteed",
  "On-time arrivals with real-time updates",
  "Transparent, upfront pricing — no surprises",
  "Same-day emergency service available",
];

export function BeforeAfter({ content, className }: BlockProps) {
  return (
    <Section background="white" className={className}>
      <SectionHeader
        badge="The Difference"
        title="Before vs. After"
        description="See what changes when you work with professionals."
        align="center"
      />

      <Container size="default">
        <div className="relative grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
          <Card className="overflow-hidden rounded-2xl border-destructive/20 bg-gradient-to-br from-destructive/5 to-transparent">
            <CardContent className="flex flex-col gap-4 py-8">
              <div className="mb-2 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-destructive/10">
                  <X className="size-4 text-destructive" />
                </div>
                <h3 className="text-lg font-semibold tracking-tight text-destructive/80">
                  Before
                </h3>
              </div>

              <ul className="flex flex-col gap-3">
                {beforeItems.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <X className="mt-0.5 size-4 shrink-0 text-destructive/60" />
                    <span className="text-foreground/70">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Badge
            variant="outline"
            className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-primary/30 bg-background px-4 py-1 text-xs font-bold tracking-widest text-primary shadow-md hidden lg:flex"
          >
            VS
          </Badge>

          <Card className="overflow-hidden rounded-2xl border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
            <CardContent className="flex flex-col gap-4 py-8">
              <div className="mb-2 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                  <Check className="size-4 text-primary" />
                </div>
                <h3 className="text-lg font-semibold tracking-tight text-primary">
                  After
                </h3>
              </div>

              <ul className="flex flex-col gap-3">
                {afterItems.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span className="text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </Container>
    </Section>
  );
}
