"use client"

import type { BlockProps } from "@/lib/block-types"
import { cn } from "@/lib/utils"
import { Section, Container } from "@/components/layout"
import { buttonVariants } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { motion } from "framer-motion"

export function MorphingCTA({ content, className }: BlockProps) {
  const { cta, brand } = content

  return (
    <Section background="white" padding="default" className={className}>
      <Container size="sm">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl border bg-gradient-to-br from-slate-50 to-white p-12 text-center shadow-sm sm:p-16"
        >
          <motion.h2
            className="text-3xl font-bold tracking-tight sm:text-4xl"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Ready to{" "}
            <span
              className="inline-block bg-clip-text text-transparent"
              style={{
                backgroundImage: `linear-gradient(90deg, ${brand.primary_color}, ${brand.accent_color}, ${brand.primary_color})`,
                backgroundSize: "200% 100%",
                animation: "shimmer 3s ease-in-out infinite",
              }}
            >
              get started
            </span>
            ?
          </motion.h2>

          <motion.p
            className="mx-auto mt-4 max-w-lg text-lg text-muted-foreground"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {cta.primary_text}. Let&apos;s make it happen.
          </motion.p>

          <motion.div
            className="mt-10"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <motion.a
              href={cta.primary_action}
              className={cn(
                buttonVariants({ size: "lg" }),
                "inline-flex h-14 items-center gap-2 px-8 text-base font-semibold"
              )}
              style={{ background: brand.primary_color }}
              whileHover={{
                scale: 1.08,
                borderRadius: "12px",
                boxShadow: `0 20px 40px ${brand.primary_color}30`,
                transition: { type: "spring", stiffness: 400, damping: 15 },
              }}
              whileTap={{ scale: 0.97 }}
            >
              {cta.primary_text}
              <ArrowRight className="h-4 w-4" />
            </motion.a>
          </motion.div>

          {cta.secondary_text && (
            <motion.p
              className="mt-4 text-sm text-muted-foreground"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.5 }}
            >
              <a
                href={cta.secondary_action}
                className="underline underline-offset-4 transition-colors hover:text-foreground"
              >
                {cta.secondary_text}
              </a>
            </motion.p>
          )}
        </motion.div>

        <style
          dangerouslySetInnerHTML={{
            __html: `
              @keyframes shimmer {
                0% { background-position: 200% 0; }
                100% { background-position: -200% 0; }
              }
            `,
          }}
        />
      </Container>
    </Section>
  )
}
