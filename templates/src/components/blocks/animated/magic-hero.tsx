"use client"

import type { BlockProps } from "@/lib/block-types"
import { cn } from "@/lib/utils"
import { Section, Container } from "@/components/layout"
import { BlurFade } from "@/components/ui/blur-fade"
import { ShimmerButton } from "@/components/ui/shimmer-button"
import { SparklesText } from "@/components/ui/sparkles-text"
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern"
import { Badge } from "@/components/ui/badge"
import { Phone, ChevronRight } from "@/components/icons"

export function MagicHero({ content, className }: BlockProps) {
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
      <AnimatedGridPattern
        numSquares={40}
        maxOpacity={0.15}
        duration={3}
        className="absolute inset-0 fill-white/10 stroke-white/10 [mask-image:radial-gradient(500px_circle_at_center,white,transparent)]"
      />

      <div className="absolute top-1/4 -right-32 h-96 w-96 rounded-full bg-primary/20 blur-[128px]" />
      <div className="absolute bottom-1/4 -left-32 h-64 w-64 rounded-full bg-purple-500/10 blur-[96px]" />

      <Container className="relative">
        <div className="mx-auto max-w-4xl text-center">
          <BlurFade delay={0.1} duration={0.6} inView>
            <Badge
              variant="secondary"
              className="mb-8 gap-2 rounded-full px-4 py-1.5 text-xs font-medium bg-white/10 text-white/90 border-white/20 backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              Serving {business.city} &amp; Surrounding Areas
            </Badge>
          </BlurFade>

          <BlurFade delay={0.25} duration={0.6} inView>
            <SparklesText
              className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.1] justify-center"
              sparklesCount={12}
              colors={{ first: "#a78bfa", second: "#818cf8" }}
            >
              {hero.headline}
            </SparklesText>
          </BlurFade>

          <BlurFade delay={0.4} duration={0.6} inView>
            <p className="mt-6 max-w-2xl mx-auto text-lg leading-relaxed text-slate-300 sm:text-xl">
              {hero.subheadline}
            </p>
          </BlurFade>

          <BlurFade delay={0.55} duration={0.6} inView>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <a href={cta.primary_action}>
                <ShimmerButton
                  shimmerColor="#a78bfa"
                  background="linear-gradient(135deg, #7c3aed, #6d28d9)"
                  borderRadius="12px"
                  className="h-12 px-8 gap-2 text-base"
                >
                  <Phone className="h-4 w-4" />
                  {cta.primary_text}
                </ShimmerButton>
              </a>
              <a
                href={cta.secondary_action}
                className="inline-flex items-center gap-2 text-base text-white/80 hover:text-white transition-colors"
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
