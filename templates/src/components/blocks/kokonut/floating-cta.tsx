"use client"

import type { BlockProps } from "@/lib/block-types"
import { cn } from "@/lib/utils"
import { Section, Container } from "@/components/layout"
import { buttonVariants } from "@/components/ui/button"
import { Phone } from "@/components/icons"
import { motion } from "framer-motion"

export function FloatingCTA({ content, className }: BlockProps) {
  const { business, cta } = content

  return (
    <Section background="dark" padding="default" className={cn("bg-slate-950", className)}>
      <Container size="sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
          animate={{ y: [0, -8, 0] }}
          className="relative"
        >
          <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-violet-500 opacity-60 blur-[1px]" />
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-violet-500/20 via-fuchsia-500/20 to-violet-500/20 blur-xl" />

          <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 p-8 text-center backdrop-blur-xl sm:p-12">
            <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.1),transparent_50%)]" />

            <div className="relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.4 }}
              >
                <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {cta.primary_text}
                </h2>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.4 }}
                className="mx-auto mt-4 max-w-md text-slate-400"
              >
                Ready to get started? Give us a call and we&apos;ll take care of the rest.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.4 }}
                className="mt-8"
              >
                <a
                  href={`tel:${business.phone}`}
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "h-14 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-10 text-base font-semibold text-white shadow-lg shadow-violet-500/25 transition-all hover:shadow-xl hover:shadow-violet-500/30 hover:brightness-110"
                  )}
                >
                  <Phone className="mr-2 h-5 w-5" />
                  {business.phone}
                </a>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.4 }}
                className="mt-4 text-xs text-slate-500"
              >
                {business.hours}
              </motion.p>
            </div>
          </div>
        </motion.div>
      </Container>
    </Section>
  )
}
