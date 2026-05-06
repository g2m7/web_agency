"use client"

import { useCallback, useEffect, useState } from "react"
import type { BlockProps } from "@/lib/block-types"
import { cn } from "@/lib/utils"
import { Section, Container } from "@/components/layout"
import { Star, ChevronRight } from "@/components/icons"
import { ChevronLeft } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0, scale: 0.95 }),
  center: { x: 0, opacity: 1, scale: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -300 : 300, opacity: 0, scale: 0.95 }),
}

export function CarouselTestimonials({ content, className }: BlockProps) {
  const { testimonials, brand } = content
  const items = testimonials.slice(0, 8)
  const [idx, setIdx] = useState(0)
  const [dir, setDir] = useState(1)
  const [paused, setPaused] = useState(false)

  const go = useCallback(
    (d: number) => {
      setDir(d)
      setIdx((prev) => (prev + d + items.length) % items.length)
    },
    [items.length]
  )

  useEffect(() => {
    if (paused || items.length <= 1) return
    const id = setInterval(() => go(1), 5000)
    return () => clearInterval(id)
  }, [paused, go, items.length])

  if (items.length === 0) return null

  const t = items[idx]

  return (
    <Section background="dark" padding="default" className={cn("bg-slate-950", className)}>
      <Container size="sm">
        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] px-8 py-12 sm:px-12 sm:py-16 backdrop-blur-xl">
            <AnimatePresence initial={false} custom={dir} mode="wait">
              <motion.div
                key={idx}
                custom={dir}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.25 },
                  scale: { duration: 0.3 },
                }}
                className="flex flex-col items-center text-center"
              >
                <div className="mb-6 flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        "h-5 w-5",
                        i < t.rating
                          ? "fill-amber-400 text-amber-400"
                          : "text-white/20"
                      )}
                    />
                  ))}
                </div>

                <blockquote className="mb-8 text-xl font-medium leading-relaxed text-white sm:text-2xl">
                  &ldquo;{t.text}&rdquo;
                </blockquote>

                <div className="flex items-center gap-3">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white"
                    style={{ background: brand.primary_color }}
                  >
                    {t.author.charAt(0).toUpperCase()}
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-white">{t.author}</div>
                    <div className="text-sm text-slate-400">
                      {content.business.name} Customer
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              onClick={() => go(-1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-all hover:bg-white/10 hover:text-white"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex gap-1.5">
              {items.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDir(i > idx ? 1 : -1)
                    setIdx(i)
                  }}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    i === idx
                      ? "w-6"
                      : "w-1.5 bg-white/20 hover:bg-white/40"
                  )}
                  style={i === idx ? { background: brand.primary_color } : undefined}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => go(1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-all hover:bg-white/10 hover:text-white"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </Container>
    </Section>
  )
}
