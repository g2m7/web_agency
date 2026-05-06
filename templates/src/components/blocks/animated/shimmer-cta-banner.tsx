"use client"

import type { BlockProps } from "@/lib/block-types"
import { cn } from "@/lib/utils"
import { Section, Container } from "@/components/layout"
import { BlurFade } from "@/components/ui/blur-fade"
import { ShimmerButton } from "@/components/ui/shimmer-button"
import { Phone } from "@/components/icons"

export function ShimmerCTABanner({ content, className }: BlockProps) {
  const { cta, business } = content

  return (
    <Section
      background="dark"
      padding="default"
      className={cn(
        "relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900",
        className
      )}
    >
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-64 w-[600px] rounded-full bg-primary/15 blur-[128px]" />

      <Container className="relative">
        <div className="mx-auto max-w-2xl text-center">
          <BlurFade delay={0.1} duration={0.6} inView>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to Get Started?
            </h2>
          </BlurFade>

          <BlurFade delay={0.25} duration={0.6} inView>
            <p className="mt-4 text-lg text-slate-300">
              Contact {business.name} today for a free consultation. We serve {business.city} and surrounding areas with top-quality professional service.
            </p>
          </BlurFade>

          <BlurFade delay={0.4} duration={0.6} inView>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <a href={cta.primary_action}>
                <ShimmerButton
                  shimmerColor="#ffffff"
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
                className="inline-flex items-center gap-2 text-base text-white/70 hover:text-white transition-colors underline underline-offset-4"
              >
                {cta.secondary_text}
              </a>
            </div>
          </BlurFade>
        </div>
      </Container>
    </Section>
  )
}
