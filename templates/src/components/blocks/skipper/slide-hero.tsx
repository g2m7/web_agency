"use client"

import type { BlockProps } from "@/lib/block-types"
import { cn } from "@/lib/utils"
import { Section, Container } from "@/components/layout"
import { buttonVariants } from "@/components/ui/button"
import { ChevronRight, Phone } from "@/components/icons"
import { motion } from "framer-motion"

export function SlideHero({ content, className }: BlockProps) {
  const { hero, cta, brand } = content

  return (
    <Section
      background="dark"
      padding="lg"
      className={cn("relative overflow-hidden bg-slate-950", className)}
    >
      <motion.div
        initial={{ x: "-100%" }}
        animate={{ x: 0 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
        className="pointer-events-none absolute inset-0"
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: `linear-gradient(135deg, ${brand.primary_color}40 0%, ${brand.dark_color}60 50%, transparent 100%)`,
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </motion.div>

      <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2">
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
          className="absolute -right-20 -top-20 h-96 w-96 rounded-full blur-3xl"
          style={{ background: `${brand.primary_color}15` }}
        />
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
          className="absolute -right-10 bottom-0 h-64 w-64 rounded-full blur-3xl"
          style={{ background: `${brand.accent_color}10` }}
        />
      </div>

      <Container className="relative z-10">
        <div className="mx-auto max-w-3xl py-8 text-center sm:py-16">
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.5 }}
              className="mb-6 inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-white/70 backdrop-blur-sm"
            >
              {content.business.name}
            </motion.div>

            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {hero.headline}
            </h1>

            <motion.p
              className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-slate-300 sm:text-xl"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              {hero.subheadline}
            </motion.p>

            <motion.div
              className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.9 }}
            >
              <a
                href={
                  hero.cta_action === "phone"
                    ? `tel:${content.business.phone}`
                    : hero.cta_action === "email"
                      ? `mailto:${content.business.email}`
                      : cta.primary_action
                }
                className={cn(
                  buttonVariants({ variant: "default", size: "lg" }),
                  "h-12 gap-2 rounded-full px-8 text-base font-semibold"
                )}
                style={{ background: brand.primary_color }}
              >
                {hero.cta_text}
                <ChevronRight className="h-4 w-4" />
              </a>

              <a
                href={
                  hero.cta_action === "phone"
                    ? `tel:${content.business.phone}`
                    : cta.secondary_action
                }
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-12 gap-2 rounded-full border-white/20 bg-white/5 px-8 text-base text-white backdrop-blur-sm hover:bg-white/10 hover:text-white"
                )}
              >
                <Phone className="h-4 w-4" />
                {cta.secondary_text || "Call Us"}
              </a>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </Section>
  )
}
