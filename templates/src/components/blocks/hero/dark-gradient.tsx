import type { BlockProps } from "@/lib/block-types";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Section, Container, StatsRow } from "@/components/layout";
import { Phone, ChevronRight } from "@/components/icons";
import { cn } from "@/lib/utils";

export function DarkGradientHero({ content, className }: BlockProps) {
  const { hero, business, cta, about } = content;

  return (
    <Section
      background="dark"
      padding="lg"
      className={cn(
        "relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900",
        className
      )}
    >
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />
      <div className="absolute top-1/4 -right-32 h-96 w-96 rounded-full bg-primary/20 blur-[128px]" />
      <div className="absolute bottom-1/4 -left-32 h-64 w-64 rounded-full bg-primary/10 blur-[96px]" />

      <Container className="relative">
        <div className="max-w-3xl">
          <Badge
            variant="secondary"
            className="mb-6 gap-2 rounded-full px-4 py-1.5 text-xs font-medium bg-white/10 text-white/90 border-white/20 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
            </span>
            Serving {business.city} &amp; Surrounding Areas
          </Badge>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.1]">
            {hero.headline}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">
            {hero.subheadline}
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href={cta.primary_action}
              className={cn(
                buttonVariants({ size: "lg" }),
                "gap-2 text-base shadow-xl shadow-primary/25 h-12 px-8"
              )}
            >
              <Phone className="h-4 w-4" />
              {cta.primary_text}
            </a>
            <a
              href={cta.secondary_action}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "gap-2 text-base border-white/20 text-white hover:bg-white/10 hover:text-white h-12 px-8"
              )}
            >
              {cta.secondary_text}
              <ChevronRight className="h-4 w-4" />
            </a>
          </div>

          {about.stats && about.stats.length > 0 && (
            <StatsRow
              stats={about.stats}
              className="mt-16 border-t border-white/10"
            />
          )}
        </div>
      </Container>
    </Section>
  );
}
