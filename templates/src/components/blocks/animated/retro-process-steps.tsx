"use client"

import type { BlockProps } from "@/lib/block-types"
import { cn } from "@/lib/utils"
import { Section, Container, SectionHeader } from "@/components/layout"
import { BlurFade } from "@/components/ui/blur-fade"
import { RetroGrid } from "@/components/ui/retro-grid"
import { Phone, FileText, Rocket } from "lucide-react"

const steps = [
  {
    icon: Phone,
    title: "Contact Us",
    description: "Reach out and tell us about your project. We'll listen to your needs and understand your goals.",
  },
  {
    icon: FileText,
    title: "Get a Quote",
    description: "We'll provide a detailed proposal with transparent pricing and a clear timeline for delivery.",
  },
  {
    icon: Rocket,
    title: "We Deliver",
    description: "Our team gets to work building your solution with regular updates until launch day.",
  },
]

export function RetroProcessSteps({ content, className }: BlockProps) {
  const { cta } = content

  return (
    <Section
      background="white"
      className={cn("relative overflow-hidden", className)}
    >
      <RetroGrid
        angle={65}
        cellSize={60}
        opacity={0.3}
        lightLineColor="gray"
        darkLineColor="gray"
      />

      <Container className="relative">
        <BlurFade delay={0.1} duration={0.5} inView>
          <SectionHeader
            badge="How It Works"
            title="Simple 3-Step Process"
            description="From first contact to final delivery"
          />
        </BlurFade>

        <div className="relative mx-auto grid max-w-4xl grid-cols-1 gap-8 sm:grid-cols-3">
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <BlurFade
                key={step.title}
                delay={0.2 + i * 0.15}
                duration={0.5}
                inView
              >
                <div className="relative flex flex-col items-center text-center">
                  <div className="relative z-10 mb-5">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/25">
                      <Icon className="h-7 w-7" />
                    </div>
                    <div className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-background text-xs font-bold ring-2 ring-primary">
                      {i + 1}
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </BlurFade>
            )
          })}

          <div className="pointer-events-none absolute top-8 left-0 hidden h-0.5 w-full bg-gradient-to-r from-transparent via-primary/30 to-transparent sm:block" />
        </div>
      </Container>
    </Section>
  )
}
