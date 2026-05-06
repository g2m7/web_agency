"use client"

import type { BlockProps } from "@/lib/block-types"
import { cn } from "@/lib/utils"
import { Section, Container, SectionHeader, Grid } from "@/components/layout"
import { BlurFade } from "@/components/ui/blur-fade"
import { BorderBeam } from "@/components/ui/border-beam"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { ServiceIcon } from "@/components/icons"

export function BeamCardServices({ content, className }: BlockProps) {
  const { services, brand } = content

  return (
    <Section background="white" className={className}>
      <Container>
        <BlurFade delay={0.1} duration={0.5} inView>
          <SectionHeader
            badge="What We Do"
            title="Our Services"
            description="Professional solutions tailored to your needs"
          />
        </BlurFade>

        <Grid cols={3} gap={6}>
          {services.slice(0, 6).map((service, i) => (
            <BlurFade key={service.name} delay={0.15 + i * 0.1} duration={0.5} inView>
              <Card className="group relative overflow-hidden border bg-background py-6 transition-shadow hover:shadow-lg">
                <BorderBeam
                  size={80}
                  duration={8}
                  delay={i * 1.5}
                  colorFrom={brand.primary_color}
                  colorTo={brand.accent_color}
                  borderWidth={1.5}
                />
                <CardHeader>
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <ServiceIcon name={service.icon} className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-lg">{service.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </BlurFade>
          ))}
        </Grid>
      </Container>
    </Section>
  )
}
