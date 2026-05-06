"use client"

import type { BlockProps } from "@/lib/block-types"
import { cn } from "@/lib/utils"
import { Section, Container } from "@/components/layout"
import { BlurFade } from "@/components/ui/blur-fade"
import { NumberTicker } from "@/components/ui/number-ticker"

export function AnimatedStatsBar({ content, className }: BlockProps) {
  const { about } = content

  const parseNumeric = (val: string) => {
    const num = parseFloat(val.replace(/[^0-9.]/g, ""))
    return isNaN(num) ? 0 : num
  }

  const stats = (about.stats ?? []).slice(0, 4)

  return (
    <Section background="dark" padding="sm" className={cn("bg-slate-900", className)}>
      <Container>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {stats.map((stat, i) => (
            <BlurFade key={stat.label} delay={i * 0.12} duration={0.5} inView>
              <div className="text-center">
                <div className="text-3xl font-bold text-white sm:text-4xl">
                  <NumberTicker
                    value={parseNumeric(stat.value)}
                    className="text-white"
                  />
                  <span className="text-primary">
                    {stat.value.replace(/[0-9.,]/g, "")}
                  </span>
                </div>
                <div className="mt-2 text-sm text-slate-400">{stat.label}</div>
              </div>
            </BlurFade>
          ))}
        </div>
      </Container>
    </Section>
  )
}
