import type { BlockProps } from "@/lib/block-types";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Section, Container, Split, StatsRow } from "@/components/layout";
import { Phone, ChevronRight, MapPin } from "@/components/icons";
import { cn } from "@/lib/utils";

export function SplitImageHero({ content, className }: BlockProps) {
  const { hero, business, cta, about } = content;

  return (
    <Section
      background="white"
      padding="lg"
      className={cn("relative overflow-hidden", className)}
    >
      <Container>
        <Split ratio="50/50" gap={16}>
          <div className="flex flex-col justify-center py-8 lg:py-16">
            <Badge
              variant="outline"
              className="mb-6 w-fit gap-2 rounded-full px-4 py-1.5 text-xs font-medium"
            >
              <MapPin className="h-3 w-3 text-primary" />
              {business.city}, {business.state}
            </Badge>

            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:leading-[1.1]">
              {hero.headline}
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              {hero.subheadline}
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href={cta.primary_action}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "gap-2 text-base h-12 px-8 shadow-md shadow-primary/10"
                )}
              >
                <Phone className="h-4 w-4" />
                {cta.primary_text}
              </a>
              <a
                href={cta.secondary_action}
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "gap-2 text-base h-12 px-8"
                )}
              >
                {cta.secondary_text}
                <ChevronRight className="h-4 w-4" />
              </a>
            </div>

            {about.stats && about.stats.length > 0 && (
              <StatsRow stats={about.stats} cols={2} className="mt-12 border-t" />
            )}
          </div>

          <div className="relative flex items-center justify-center">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 shadow-2xl ring-1 ring-black/5">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-primary/10" />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-slate-400">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/80 shadow-sm ring-1 ring-black/5">
                  <Phone className="h-7 w-7 text-primary" />
                </div>
                <span className="text-sm font-medium">{business.name}</span>
                <span className="text-xs text-slate-300">
                  {business.city}, {business.state}
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-200/80 to-transparent" />
            </div>
            <div className="absolute -z-10 -bottom-6 -right-6 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
            <div className="absolute -z-10 -top-6 -left-6 h-48 w-48 rounded-full bg-primary/10 blur-2xl" />
          </div>
        </Split>
      </Container>
    </Section>
  );
}
