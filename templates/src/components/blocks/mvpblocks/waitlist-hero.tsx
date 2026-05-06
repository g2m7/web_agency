"use client"

import { useState } from "react"
import type { BlockProps } from "@/lib/block-types"
import { cn } from "@/lib/utils"
import { Section, Container } from "@/components/layout"
import { buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail } from "@/components/icons"
import { motion } from "framer-motion"

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

export function WaitlistHero({ content, className }: BlockProps) {
  const { hero, business, cta } = content
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  return (
    <Section
      background="dark"
      padding="lg"
      className={cn(
        "relative min-h-[90vh] flex items-center overflow-hidden bg-slate-950",
        className
      )}
    >
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 h-[600px] w-[600px] rounded-full bg-primary/10 blur-[160px]" />
      <div className="absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-violet-500/8 blur-[100px]" />
      <div className="absolute top-1/4 right-1/4 h-56 w-56 rounded-full bg-cyan-500/8 blur-[80px]" />

      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <p className="text-sm font-medium uppercase tracking-widest text-primary/80">
              {business.name}
            </p>
          </motion.div>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            {hero.headline.split(" ").slice(0, -2).join(" ")}{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-primary to-cyan-400">
              {hero.headline.split(" ").slice(-2).join(" ")}
            </span>
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-6 text-lg leading-relaxed text-slate-400 sm:text-xl"
          >
            {hero.subheadline}
          </motion.p>

          <motion.div
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-10"
          >
            {submitted ? (
              <div className="mx-auto flex h-12 max-w-md items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Mail className="mr-2 h-4 w-4" />
                You&apos;re on the list! We&apos;ll be in touch.
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  if (email) setSubmitted(true)
                }}
                className="mx-auto flex max-w-md gap-3"
              >
                <Input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 flex-1 rounded-xl border-white/10 bg-white/5 px-4 text-white placeholder:text-slate-500 focus-visible:border-primary focus-visible:ring-primary/30 backdrop-blur-sm"
                />
                <button
                  type="submit"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "h-12 rounded-xl px-6 bg-gradient-to-r from-violet-600 to-primary hover:from-violet-500 hover:to-primary/90 text-white shadow-lg shadow-primary/25"
                  )}
                >
                  {cta.primary_text}
                </button>
              </form>
            )}
          </motion.div>

          <motion.div
            custom={4}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-8 flex items-center justify-center gap-3"
          >
            <div className="flex -space-x-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="h-8 w-8 rounded-full border-2 border-slate-950 bg-gradient-to-br from-slate-600 to-slate-700"
                />
              ))}
            </div>
            <p className="text-sm text-slate-500">
              Join <span className="font-medium text-slate-300">500+</span>{" "}
              businesses on the waitlist
            </p>
          </motion.div>
        </div>
      </Container>
    </Section>
  )
}
