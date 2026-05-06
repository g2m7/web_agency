"use client"

import type { BlockProps } from "@/lib/block-types"
import { cn } from "@/lib/utils"
import { Section, Container } from "@/components/layout"
import { Marquee } from "@/components/ui/marquee"
import { Star } from "@/components/icons"
import { motion } from "framer-motion"

function TestimonialCard({
  text,
  author,
  rating,
}: {
  text: string
  author: string
  rating: number
}) {
  return (
    <div className="relative w-80 shrink-0 rounded-2xl border border-border/50 bg-card p-5 shadow-sm">
      <div className="mb-3 flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={cn(
              "h-4 w-4",
              i < rating
                ? "fill-amber-400 text-amber-400"
                : "fill-muted text-muted"
            )}
          />
        ))}
      </div>
      <p className="text-sm leading-relaxed text-foreground/90 line-clamp-3">
        &ldquo;{text}&rdquo;
      </p>
      <p className="mt-3 text-xs font-medium text-muted-foreground">
        {author}
      </p>
    </div>
  )
}

export function TrustTestimonials({ content, className }: BlockProps) {
  const { testimonials } = content
  const half = Math.ceil(testimonials.length / 2)
  const row1 = testimonials.slice(0, half)
  const row2 = testimonials.slice(half)

  return (
    <Section background="muted" padding="default" className={cn(className)}>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Testimonials
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Trusted by Businesses Like Yours
          </h2>
        </motion.div>

        <div className="relative space-y-6">
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-8 bg-gradient-to-b from-muted/50 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-8 bg-gradient-to-t from-muted/50 to-transparent" />

          <Marquee pauseOnHover className="[--duration:45s]">
            {row1.map((t) => (
              <TestimonialCard key={t.author} {...t} />
            ))}
          </Marquee>

          <Marquee pauseOnHover reverse className="[--duration:45s]">
            {row2.map((t) => (
              <TestimonialCard key={t.author} {...t} />
            ))}
          </Marquee>
        </div>
      </Container>
    </Section>
  )
}
