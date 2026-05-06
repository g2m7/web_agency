"use client"

import type { BlockProps } from "@/lib/block-types"
import { cn } from "@/lib/utils"
import { Section, Container } from "@/components/layout"
import { BlurFade } from "@/components/ui/blur-fade"
import { Meteors } from "@/components/ui/meteors"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Phone, ChevronRight } from "@/components/icons"

export function MeteorHero({ content, className }: BlockProps) {
  const { hero, business, cta } = content

  return (
    <Section
      background="dark"
      padding="lg"
      className={cn(
        "relative min-h-[90vh] flex items-center overflow-hidden bg-slate-950",
        className
      )}
    >
      <Meteors number={18} />

      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-primary/10 blur-[128px]" />

      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <BlurFade delay={0.1} duration={0.6} inView>
            <Badge
              variant="secondary"
              className="mb-8 gap-2 rounded-full px-4 py-1.5 text-xs font-medium bg-white/10 text-white/90 border-white/20 backdrop-blur-sm"
            >
              {business.name} &mdash; {business.city}
            </Badge>
          </BlurFade>

          <BlurFade delay={0.3} duration={0.6} inView>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.1]">
              {hero.headline}
            </h1>
          </BlurFade>

          <BlurFade delay={0.45} duration={0.6} inView>
            <p className="mt-6 max-w-2xl mx-auto text-lg leading-relaxed text-slate-300 sm:text-xl">
              {hero.subheadline}
            </p>
          </BlurFade>

          <BlurFade delay={0.6} duration={0.6} inView>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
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
          </BlurFade>
        </div>
      </Container>
    </Section>
  )
}
