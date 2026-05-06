"use client"

import { useState } from "react"
import type { BlockProps } from "@/lib/block-types"
import { cn } from "@/lib/utils"
import { Section, Container } from "@/components/layout"
import { ServiceIcon } from "@/components/icons"
import { motion, AnimatePresence } from "framer-motion"

export function StackedCards({ content, className }: BlockProps) {
  const { services, brand } = content
  const cards = services.slice(0, 5)
  const [order, setOrder] = useState(cards.map((_, i) => i))

  const cycle = () => {
    setOrder((prev) => {
      const next = [...prev]
      next.push(next.shift()!)
      return next
    })
  }

  return (
    <Section background="muted" padding="default" className={className}>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Our Services
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Click the top card to explore what we offer
          </p>
        </motion.div>

        <div className="relative mx-auto flex h-[420px] w-full max-w-sm items-center justify-center [perspective:1200px]">
          <AnimatePresence mode="popLayout">
            {order.map((cardIdx, stackPos) => {
              const isTop = stackPos === 0
              const card = cards[cardIdx]
              if (!card) return null

              return (
                <motion.div
                  key={cardIdx}
                  layout
                  initial={false}
                  animate={{
                    y: stackPos * -14,
                    scale: 1 - stackPos * 0.04,
                    rotateX: stackPos * 2,
                    zIndex: cards.length - stackPos,
                    opacity: stackPos > 3 ? 0 : 1,
                  }}
                  exit={{
                    y: -40,
                    scale: 0.9,
                    opacity: 0,
                    transition: { duration: 0.2 },
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 350,
                    damping: 30,
                    mass: 0.8,
                  }}
                  onClick={isTop ? cycle : undefined}
                  className={cn(
                    "absolute w-full rounded-2xl border bg-white p-8 shadow-lg",
                    isTop
                      ? "cursor-pointer shadow-xl ring-2 hover:shadow-2xl"
                      : "pointer-events-none"
                  )}
                  style={{
                    ...(isTop ? { ringColor: brand.primary_color } : {}),
                    transformOrigin: "bottom center",
                  }}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl"
                      style={{
                        background: `linear-gradient(135deg, ${brand.primary_color}20, ${brand.accent_color}20)`,
                      }}
                    >
                      <ServiceIcon
                        name={card.icon}
                        className="h-6 w-6"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-lg font-semibold">{card.name}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {card.description}
                      </p>
                    </div>
                  </div>

                  {isTop && (
                    <motion.div
                      className="mt-4 flex justify-end"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      <span className="text-xs text-muted-foreground">
                        Click to explore next
                      </span>
                    </motion.div>
                  )}
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      </Container>
    </Section>
  )
}
