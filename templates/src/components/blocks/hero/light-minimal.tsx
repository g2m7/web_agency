import type { BlockProps } from "@/lib/block-types";
import { buttonVariants } from "@/components/ui/button";
import { Section, Container, StatsRow } from "@/components/layout";
import { ChevronRight } from "@/components/icons";
import { cn } from "@/lib/utils";

export function LightMinimalHero({ content, className }: BlockProps) {
  const { hero, cta, about } = content;

  return (
    <Section
      background="white"
      padding="lg"
      className={cn(
        "relative flex items-center overflow-hidden",
        "bg-gradient-to-b from-muted/30 via-background to-background",
        className
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/[0.03] via-transparent to-transparent" />

      <Container className="relative" size="sm">
        <div className="flex flex-col items-center text-center">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border bg-background px-4 py-1.5 text-xs font-medium text-muted-foreground shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            {hero.cta_text}
          </span>

          <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            {hero.headline}
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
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
              {cta.primary_text}
              <ChevronRight className="h-4 w-4" />
            </a>
          </div>

          {about.stats && about.stats.length > 0 && (
            <StatsRow
              stats={about.stats}
              cols={4}
              className="mt-16 w-full max-w-2xl border-t"
            />
          )}
        </div>
      </Container>
    </Section>
  );
}
