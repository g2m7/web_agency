"use client"

import type { BlockProps } from "@/lib/block-types"
import { cn } from "@/lib/utils"
import { Section, Container, Grid } from "@/components/layout"
import { ServiceIcon } from "@/components/icons"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  }),
}

export function GlowServiceCards({ content, className }: BlockProps) {
  const { services, brand } = content

  return (
    <Section background="dark" padding="default" className={cn("bg-slate-950", className)}>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <Badge
            variant="outline"
            className="mb-4 border-white/20 bg-white/5 text-white/80 backdrop-blur-sm"
          >
            Our Services
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            What We Offer
          </h2>
          <p className="mt-4 text-lg text-slate-400">
            Professional solutions tailored to your needs
          </p>
        </motion.div>

        <Grid cols={3} gap={6}>
          {services.slice(0, 6).map((service, i) => (
            <motion.div
              key={service.name}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={cardVariants}
              whileHover={{
                scale: 1.02,
                boxShadow: `0 0 40px ${brand.primary_color}25, 0 0 80px ${brand.primary_color}10`,
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group relative rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-6 backdrop-blur-xl"
            >
              <div
                className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background: `radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${brand.primary_color}15, transparent 40%)`,
                }}
              />
              <div className="relative z-10">
                <div
                  className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl"
                  style={{
                    background: `linear-gradient(135deg, ${brand.primary_color}20, ${brand.accent_color}20)`,
                  }}
                >
                  <ServiceIcon name={service.icon} className="h-6 w-6 text-white" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-white">
                  {service.name}
                </h3>
                <p className="text-sm leading-relaxed text-slate-400">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </Grid>
      </Container>
    </Section>
  )
}
