"use client"

import type { BlockProps } from "@/lib/block-types"
import { cn } from "@/lib/utils"
import { Section, Container, SectionHeader } from "@/components/layout"
import { BlurFade } from "@/components/ui/blur-fade"
import { ServiceIcon } from "@/components/icons"

export function BentoServices({ content, className }: BlockProps) {
  const { services } = content

  const spanMap = [true, false, false, false, true, false]

  return (
    <Section background="muted" className={className}>
      <Container>
        <BlurFade delay={0.1} duration={0.5} inView>
          <SectionHeader
            badge="Services"
            title="What We Offer"
            description="Comprehensive solutions to meet your needs"
          />
        </BlurFade>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((service, i) => {
            const wide = spanMap[i] ?? false
            return (
              <BlurFade
                key={service.name}
                delay={0.15 + i * 0.08}
                duration={0.5}
                inView
              >
                <div
                  className={cn(
                    "group relative flex flex-col justify-between rounded-2xl border bg-card p-6 transition-all hover:shadow-lg hover:border-primary/30",
                    wide && "sm:col-span-2 lg:col-span-2"
                  )}
                >
                  <div>
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <ServiceIcon name={service.icon} className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-semibold tracking-tight">
                      {service.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                  </div>
                  <div className="mt-4 h-1 w-12 rounded-full bg-primary/20 transition-all group-hover:w-20 group-hover:bg-primary" />
                </div>
              </BlurFade>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
