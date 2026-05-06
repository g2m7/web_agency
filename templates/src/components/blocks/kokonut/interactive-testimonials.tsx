"use client"

import { useState, useRef } from "react"
import type { BlockProps } from "@/lib/block-types"
import { cn } from "@/lib/utils"
import { Section, Container } from "@/components/layout"
import { Star } from "@/components/icons"
import { Badge } from "@/components/ui/badge"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"

function TiltCard({
  text,
  author,
  rating,
  index,
}: {
  text: string
  author: string
  rating: number
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 })
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 })

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["8deg", "-8deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-8deg", "8deg"])

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    x.set(xPct)
    y.set(yPct)
  }

  function handleMouseLeave() {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.12, duration: 0.5, ease: "easeOut" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="group relative rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-6 backdrop-blur-xl"
    >
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-violet-500/20 via-transparent to-fuchsia-500/20 opacity-0 blur-sm transition-opacity duration-500 group-hover:opacity-100" />
      <div className="relative z-10">
        <div className="mb-4 flex gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={cn(
                "h-4 w-4",
                i < rating
                  ? "fill-yellow-400 text-yellow-400"
                  : "fill-white/10 text-white/10"
              )}
            />
          ))}
        </div>
        <p className="mb-4 text-sm leading-relaxed text-slate-300">
          &ldquo;{text}&rdquo;
        </p>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-sm font-bold text-white">
            {author.charAt(0)}
          </div>
          <span className="text-sm font-medium text-white">{author}</span>
        </div>
      </div>
    </motion.div>
  )
}

export function InteractiveTestimonials({ content, className }: BlockProps) {
  const { testimonials } = content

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
            Testimonials
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            What Our Clients Say
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3" style={{ perspective: "1000px" }}>
          {testimonials.slice(0, 6).map((t, i) => (
            <TiltCard
              key={t.author}
              text={t.text}
              author={t.author}
              rating={t.rating}
              index={i}
            />
          ))}
        </div>
      </Container>
    </Section>
  )
}
