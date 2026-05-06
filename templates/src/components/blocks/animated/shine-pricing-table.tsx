"use client"

import type { BlockProps } from "@/lib/block-types"
import { cn } from "@/lib/utils"
import { Section, Container, SectionHeader, Grid } from "@/components/layout"
import { BlurFade } from "@/components/ui/blur-fade"
import { ShineBorder } from "@/components/ui/shine-border"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { buttonVariants } from "@/components/ui/button"
import { Check } from "lucide-react"

const tiers = [
  {
    name: "Starter",
    price: "$499",
    period: "/month",
    description: "Essential services for small businesses getting started.",
    features: [
      "Professional website design",
      "Mobile-responsive layout",
      "Basic SEO optimization",
      "Contact form integration",
      "1 revision round",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Growth",
    price: "$999",
    period: "/month",
    description: "Complete solution for growing businesses that need more.",
    features: [
      "Everything in Starter",
      "Advanced SEO & analytics",
      "Lead generation tools",
      "Google Business optimization",
      "3 revision rounds",
      "Priority support",
    ],
    cta: "Get Started",
    popular: true,
  },
  {
    name: "Pro",
    price: "$1,999",
    period: "/month",
    description: "Full-service package for established businesses.",
    features: [
      "Everything in Growth",
      "Custom integrations",
      "Performance monitoring",
      "Dedicated account manager",
      "Unlimited revisions",
      "24/7 priority support",
    ],
    cta: "Get Started",
    popular: false,
  },
]

export function ShinePricingTable({ content, className }: BlockProps) {
  const { cta } = content

  return (
    <Section background="white" className={className}>
      <Container>
        <BlurFade delay={0.1} duration={0.5} inView>
          <SectionHeader
            badge="Pricing"
            title="Simple, Transparent Pricing"
            description="Choose the plan that fits your business"
          />
        </BlurFade>

        <Grid cols={3} gap={6}>
          {tiers.map((tier, i) => (
            <BlurFade key={tier.name} delay={0.15 + i * 0.1} duration={0.5} inView>
              <Card
                className={cn(
                  "relative h-full overflow-hidden py-6 transition-shadow hover:shadow-lg",
                  tier.popular && "border-primary shadow-md"
                )}
              >
                {tier.popular && (
                  <ShineBorder
                    shineColor={["#7c3aed", "#a78bfa", "#6d28d9"]}
                    borderWidth={2}
                    duration={10}
                    className="rounded-2xl"
                  />
                )}
                {tier.popular && (
                  <div className="absolute top-0 right-4 rounded-b-lg bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    Most Popular
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-xl">{tier.name}</CardTitle>
                  <CardDescription>{tier.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-6">
                    <span className="text-4xl font-bold">{tier.price}</span>
                    <span className="text-muted-foreground">{tier.period}</span>
                  </div>
                  <ul className="space-y-3">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{f}</span>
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
                    {tier.cta}
                  </a>
                </CardFooter>
              </Card>
            </BlurFade>
          ))}
        </Grid>
      </Container>
    </Section>
  )
}
