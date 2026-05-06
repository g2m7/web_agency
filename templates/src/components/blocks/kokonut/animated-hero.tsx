"use client"

import type { BlockProps } from "@/lib/block-types"
import { cn } from "@/lib/utils"
import { Section, Container, StatsRow } from "@/components/layout"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Phone, ChevronRight } from "@/components/icons"
import { motion } from "framer-motion"

export function AnimatedHero({ content, className }: BlockProps) {
  const { hero, business, about, cta } = content

  return (
    <Section
      background="dark"
      padding="lg"
      className={cn(
        "relative min-h-[90vh] flex items-center overflow-hidden bg-slate-950",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-gradient-to-br from-violet-600/20 via-fuchsia-600/10 to-transparent blur-3xl" />
        <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-violet-500/10 blur-[120px]" />
        <div className="absolute left-0 top-1/3 h-64 w-64 rounded-full bg-fuchsia-500/10 blur-[100px]" />
      </div>

      <Container className="relative">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0 }}
          >
            <Badge
              variant="secondary"
              className="mb-8 gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/90 backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {business.name} &mdash; {business.city}
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-gradient-to-b from-white via-white to-white/60 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl lg:text-6xl lg:leading-[1.1]"
          >
            {hero.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-400 sm:text-xl"
          >
            {hero.subheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
          >
            <a
              href={cta.primary_action}
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-8 text-base font-semibold text-white shadow-lg shadow-violet-500/25 transition-all hover:shadow-xl hover:shadow-violet-500/30 hover:brightness-110"
              )}
            >
              <Phone className="mr-2 h-4 w-4" />
              {cta.primary_text}
            </a>
            <a
              href={cta.secondary_action}
              className="inline-flex items-center gap-2 text-base text-white/70 transition-colors hover:text-white"
            >
              {cta.secondary_text}
              <ChevronRight className="h-4 w-4" />
            </a>
          </motion.div>

          {about.stats.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-16 border-t border-white/10 pt-8"
            >
              <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
                {about.stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="text-2xl font-bold text-white sm:text-3xl">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-sm text-slate-500">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </Container>
    </Section>
  )
}
