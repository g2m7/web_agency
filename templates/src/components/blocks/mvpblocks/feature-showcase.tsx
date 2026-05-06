"use client"

import type { BlockProps } from "@/lib/block-types"
import { cn } from "@/lib/utils"
import { Section, Container } from "@/components/layout"
import { ServiceIcon } from "@/components/icons"
import { motion } from "framer-motion"

const featureVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
}

export function FeatureShowcase({ content, className }: BlockProps) {
  const { services, brand } = content
  const features = services.slice(0, 3)

  return (
    <Section background="white" padding="default" className={cn(className)}>
      <Container>
        <div className="mx-auto max-w-5xl space-y-24">
          {features.map((feature, i) => {
            const isReversed = i % 2 !== 0
            return (
              <motion.div
                key={feature.name}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={featureVariants}
              >
                <div
                  className={cn(
                    "grid items-center gap-12 lg:grid-cols-2",
                    isReversed && "[&>*:first-child]:lg:order-2"
                  )}
                >
                  <div className="space-y-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <ServiceIcon name={feature.icon} className="h-5 w-5" />
                    </div>
                    <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
                      {feature.name}
                    </h3>
                    <p className="text-lg leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>

                  <div className="relative">
                    <div
                      className="aspect-[4/3] rounded-2xl"
                      style={{
                        background: `linear-gradient(135deg, ${brand.primary_color}20, ${brand.accent_color}20)`,
                      }}
                    >
                      <div className="flex h-full items-center justify-center">
                        <div className="space-y-3 text-center">
                          <div
                            className="mx-auto h-16 w-16 rounded-2xl"
                            style={{
                              background: `linear-gradient(135deg, ${brand.primary_color}, ${brand.accent_color})`,
                            }}
                          />
                          <div className="mx-auto h-3 w-24 rounded-full bg-foreground/5" />
                          <div className="mx-auto h-3 w-16 rounded-full bg-foreground/5" />
                        </div>
                      </div>
                    </div>
                    <div
                      className="absolute -inset-px -z-10 rounded-2xl opacity-50 blur-xl"
                      style={{
                        background: `linear-gradient(135deg, ${brand.primary_color}30, ${brand.accent_color}30)`,
                      }}
                    />
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
