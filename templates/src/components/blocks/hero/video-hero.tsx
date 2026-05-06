import type { BlockProps } from "@/lib/block-types";
import { buttonVariants } from "@/components/ui/button";
import { Section, Container, StatsRow } from "@/components/layout";
import { Phone, ChevronRight, Star } from "@/components/icons";
import { cn } from "@/lib/utils";

export function VideoHero({ content, className }: BlockProps) {
  const { hero, business, cta, about, testimonials } = content;
  const topTestimonial = testimonials[0];

  return (
    <Section
      background="dark"
      padding="lg"
      className={cn("relative min-h-[90vh] flex items-center overflow-hidden", className)}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:48px_48px]" />

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-primary/5" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[600px] w-[900px] rounded-full bg-primary/6 blur-[160px]" />
      </div>

      <div className="absolute inset-0 flex items-center justify-center opacity-[0.04]">
        <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-white">
          <div className="ml-1 h-0 w-0 border-y-[10px] border-l-[16px] border-y-transparent border-l-white" />
        </div>
      </div>

      <Container className="relative">
        <div className="flex flex-col items-center text-center">
          {topTestimonial && (
            <div className="mb-8 inline-flex items-center gap-3 rounded-full bg-white/5 px-5 py-2 backdrop-blur-sm ring-1 ring-white/10">
              <div className="flex gap-0.5">
                {Array.from({ length: topTestimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <span className="text-sm font-medium text-white/80">
                &ldquo;{topTestimonial.text.slice(0, 60)}
                {topTestimonial.text.length > 60 ? "..." : ""}&rdquo;
              </span>
            </div>
          )}

          <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.1]">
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
              className="mt-16 w-full max-w-2xl border-t border-white/10"
            />
          )}
        </div>
      </Container>
    </Section>
  );
}
