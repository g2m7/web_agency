"use client"

import type { BlockProps } from "@/lib/block-types"
import { cn } from "@/lib/utils"
import { Section, Container } from "@/components/layout"
import { buttonVariants } from "@/components/ui/button"
import { Phone, Mail, MapPin, Clock } from "@/components/icons"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"

const leftSlide = {
  hidden: { opacity: 0, x: -40 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
  }),
}

const rightSlide = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
  },
}

const contactItems = [
  { icon: Phone, label: "Phone", key: "phone" as const },
  { icon: Mail, label: "Email", key: "email" as const },
  { icon: MapPin, label: "Address", key: "address" as const },
  { icon: Clock, label: "Hours", key: "hours" as const },
]

export function AnimatedContact({ content, className }: BlockProps) {
  const { business, cta } = content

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
            Contact Us
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Get In Touch
          </h2>
          <p className="mt-4 text-lg text-slate-400">
            We&apos;d love to hear from you
          </p>
        </motion.div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-4">
            {contactItems.map((item, i) => {
              const Icon = item.icon
              const value = business[item.key]
              if (item.key === "address") {
                return (
                  <motion.div
                    key={item.key}
                    custom={i}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    variants={leftSlide}
                    whileHover={{ x: 4 }}
                    className="group flex items-start gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-5 transition-colors hover:border-white/10 hover:bg-white/[0.06]"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600/20 to-fuchsia-600/20 text-violet-400 transition-colors group-hover:from-violet-600/30 group-hover:to-fuchsia-600/30">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-500">{item.label}</p>
                      <p className="mt-1 text-white">{value}, {business.city}, {business.state}</p>
                    </div>
                  </motion.div>
                )
              }
              return (
                <motion.div
                  key={item.key}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                  variants={leftSlide}
                  whileHover={{ x: 4 }}
                  className="group flex items-start gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-5 transition-colors hover:border-white/10 hover:bg-white/[0.06]"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600/20 to-fuchsia-600/20 text-violet-400 transition-colors group-hover:from-violet-600/30 group-hover:to-fuchsia-600/30">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500">{item.label}</p>
                    <p className="mt-1 text-white">{value}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={rightSlide}
            className="relative"
          >
            <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-violet-500/50 via-fuchsia-500/50 to-violet-500/50 opacity-40 blur-[1px]" />
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 blur-xl" />

            <div className="relative flex flex-col items-center rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 p-8 text-center backdrop-blur-xl sm:p-12">
              <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(ellipse_at_bottom_right,rgba(217,70,239,0.1),transparent_50%)]" />

              <div className="relative z-10">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-600 shadow-lg shadow-violet-500/25">
                  <Phone className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">Call Us Today</h3>
                <p className="mt-2 text-slate-400">
                  Speak directly with our team for a free consultation
                </p>
                <div className="mt-8">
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
                </div>
                <p className="mt-4 text-xs text-slate-500">{business.hours}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  )
}
