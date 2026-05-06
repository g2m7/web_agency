import type { BlockProps } from "@/lib/block-types";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Section, Container, Split } from "@/components/layout";
import { cn } from "@/lib/utils";

export function SplitStatsAbout({ content, className }: BlockProps) {
  const { about } = content;
  const stats = about.stats ?? [];
  const primaryStat = stats[0];
  const floatingStat = stats[2];

  return (
    <Section background="white" padding="default" className={className}>
      <Container>
        <Split ratio="50/50" gap={16}>
          <div className="flex flex-col justify-center py-4 lg:py-8">
            <Badge variant="outline" className="mb-6 w-fit rounded-full px-4 py-1.5 text-xs font-medium">
              About Us
            </Badge>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {about.headline}
            </h2>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              {about.body}
            </p>

            {stats.length > 0 && (
              <div className="mt-10 grid grid-cols-2 gap-6 border-t pt-8">
                {stats.map((s) => (
                  <div key={s.label}>
                    <div className="text-2xl font-bold sm:text-3xl">{s.value}</div>
                    <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="relative flex items-center justify-center">
            {primaryStat && (
              <Card className="relative w-full overflow-hidden rounded-3xl border-0 bg-gradient-to-br from-primary via-primary/90 to-primary/80 p-0 shadow-2xl ring-1 ring-white/10">
                <CardContent className="flex flex-col items-center justify-center px-8 py-16 text-center text-primary-foreground">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.15),transparent_60%)]" />
                  <div className="absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-white/5 blur-2xl" />
                  <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10 blur-xl" />
                  <span className="relative text-6xl font-extrabold tracking-tight sm:text-7xl lg:text-8xl">
                    {primaryStat.value}
                  </span>
                  <span className="relative mt-3 text-lg font-medium text-primary-foreground/80">
                    {primaryStat.label}
                  </span>
                </CardContent>
              </Card>
            )}

            {floatingStat && (
              <Card className="absolute bottom-6 left-6 z-10 w-56 shadow-xl ring-1 ring-black/5 backdrop-blur-sm">
                <CardContent className="flex items-center gap-4 px-5 py-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <span className="text-lg font-bold">{floatingStat.value}</span>
                  </div>
                  <div>
                    <div className="text-sm font-semibold leading-tight">{floatingStat.label}</div>
                    <div className="mt-0.5 text-xs text-muted-foreground">Verified</div>
                  </div>
                </CardContent>
              </Card>
            )}

            <div className="absolute -z-10 -bottom-8 -right-8 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
            <div className="absolute -z-10 -top-8 -left-8 h-40 w-40 rounded-full bg-primary/10 blur-2xl" />
          </div>
        </Split>
      </Container>
    </Section>
  );
}
