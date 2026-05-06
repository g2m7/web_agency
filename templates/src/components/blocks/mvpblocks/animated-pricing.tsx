"use client"

import type { BlockProps } from "@/lib/block-types"
import { cn } from "@/lib/utils"
import { Section, Container } from "@/components/layout"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Check } from "lucide-react"
import { motion } from "framer-motion"

const tiers = [
  {
    name: "Starter",
    price: "$497",
    period: "/project",
    features: [
      "Responsive landing page",
      "Contact form setup",
      "Basic SEO optimization",
      "Mobile-first design",
      "1 revision round",
    ],
  },
  {
    name: "Growth",
    price: "$997",
    period: "/project",
    popular: true,
    features: [
      "Multi-page website",
      "Advanced SEO & analytics",
      "CMS integration",
      "Performance optimization",
      "3 revision rounds",
      "Priority support",
    ],
  },
  {
    name: "Pro",
    price: "$1,997",
    period: "/project",
    features: [
      "Full web application",
      "Custom integrations",
      "E-commerce ready",
      "Ongoing maintenance",
      "Unlimited revisions",
      "Dedicated account manager",
    ],
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

export function AnimatedPricing({ content, className }: BlockProps) {
  const { cta } = content

  return (
    <Section background="muted" padding="default" className={cn(className)}>
      <Container>
        <div className="mb-16 text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Pricing
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            No hidden fees. Pick a plan that fits your needs.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={cardVariants}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <Card
                className={cn(
                  "relative h-full transition-shadow hover:shadow-lg",
                  tier.popular
                    ? "border-primary shadow-xl shadow-primary/10 ring-1 ring-primary/20"
                    : "shadow-sm"
                )}
              >
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="px-3 py-1 text-xs">Popular</Badge>
                  </div>
                )}
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{tier.name}</CardTitle>
                  <CardDescription>
                    <span className="mt-2 block text-4xl font-extrabold tracking-tight text-foreground">
                      {tier.price}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {tier.period}
                    </span>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="mt-4 space-y-3">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <a
                    href={cta.primary_action}
                    className={cn(
                      buttonVariants({
                        variant: tier.popular ? "default" : "outline",
                        size: "lg",
                      }),
                      "w-full"
                    )}
                  >
                    {cta.primary_text}
                  </a>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
