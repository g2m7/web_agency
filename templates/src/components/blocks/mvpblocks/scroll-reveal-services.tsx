"use client"

import type { BlockProps } from "@/lib/block-types"
import { cn } from "@/lib/utils"
import { Section, Container } from "@/components/layout"
import { ServiceIcon } from "@/components/icons"
import { motion } from "framer-motion"

const slideIn = (direction: "left" | "right") => ({
  hidden: {
    opacity: 0,
    x: direction === "left" ? -60 : 60,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
})

export function ScrollRevealServices({ content, className }: BlockProps) {
  const { services } = content

  return (
    <Section background="white" padding="default" className={cn(className)}>
      <Container>
        <div className="mx-auto max-w-3xl">
          <div className="mb-16 text-center">
            <p className="text-sm font-medium uppercase tracking-widest text-primary">
              What We Do
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Services Built for Growth
            </h2>
          </div>

          <div className="flex flex-col gap-6">
            {services.map((service, i) => {
              const direction = i % 2 === 0 ? "left" : "right"
              return (
                <motion.div
                  key={service.name}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-80px" }}
                  variants={slideIn(direction)}
                >
                  <div
                    className={cn(
                      "group relative rounded-2xl border border-border/50 bg-card p-6 shadow-sm transition-shadow hover:shadow-md",
                      direction === "left"
                        ? "border-l-4 border-l-primary"
                        : "border-r-4 border-r-primary"
                    )}
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <ServiceIcon name={service.icon} className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-lg font-semibold">{service.name}</h3>
                        <p className="mt-1 text-muted-foreground leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </Container>
    </Section>
  )
}
