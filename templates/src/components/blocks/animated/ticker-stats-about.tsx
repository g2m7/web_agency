"use client"

import type { BlockProps } from "@/lib/block-types"
import { cn } from "@/lib/utils"
import { Section, Container, Split } from "@/components/layout"
import { BlurFade } from "@/components/ui/blur-fade"
import { NumberTicker } from "@/components/ui/number-ticker"

export function TickerStatsAbout({ content, className }: BlockProps) {
  const { about, business } = content

  const parseNumeric = (val: string) => {
    const num = parseFloat(val.replace(/[^0-9.]/g, ""))
    return isNaN(num) ? 0 : num
  }

  const suffix = (val: string) => val.replace(/[0-9.,]/g, "")

  return (
    <Section background="white" className={className}>
      <Container>
        <Split ratio="50/50" gap={16}>
          <BlurFade delay={0.1} duration={0.6} inView>
            <div>
              <span className="text-sm font-medium text-primary">About Us</span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                {about.headline}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                {about.body}
              </p>
              <p className="mt-4 text-muted-foreground">
                Proudly serving <strong className="text-foreground">{business.city}</strong> and surrounding communities.
              </p>
            </div>
          </BlurFade>

          <BlurFade delay={0.25} duration={0.6} inView>
            <div className="grid grid-cols-2 gap-8">
              {(about.stats ?? []).slice(0, 4).map((stat, i) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border bg-muted/30 p-6 text-center"
                >
                  <div className="text-3xl font-bold sm:text-4xl">
                    <NumberTicker value={parseNumeric(stat.value)} className="text-foreground" />
                    <span className="text-primary">{suffix(stat.value)}</span>
                  </div>
                  <div className="mt-2 text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </BlurFade>
        </Split>
      </Container>
    </Section>
  )
}
