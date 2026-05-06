"use client"

import type { BlockProps } from "@/lib/block-types"
import { cn } from "@/lib/utils"
import { Section, Container, SectionHeader, Grid } from "@/components/layout"
import { BlurFade } from "@/components/ui/blur-fade"
import { Card, CardContent } from "@/components/ui/card"
import { Star } from "@/components/icons"

export function FadeTestimonials({ content, className }: BlockProps) {
  const { testimonials } = content

  return (
    <Section background="white" className={className}>
      <Container>
        <BlurFade delay={0.1} duration={0.5} inView>
          <SectionHeader
            badge="Testimonials"
            title="What Our Clients Say"
            description="Don't just take our word for it"
          />
        </BlurFade>

        <Grid cols={3} gap={6}>
          {testimonials.slice(0, 6).map((t, i) => (
            <BlurFade key={t.author} delay={0.15 + i * 0.1} duration={0.5} inView>
              <Card className="h-full border py-6 transition-shadow hover:shadow-md">
                <CardContent className="flex h-full flex-col justify-between gap-4">
                  <div>
                    <div className="mb-3 flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, si) => (
                        <Star
                          key={si}
                          className={cn(
                            "h-4 w-4",
                            si < t.rating
                              ? "fill-yellow-400 text-yellow-400"
                              : "fill-muted text-muted"
                          )}
                        />
                      ))}
                    </div>
                    <p className="text-sm leading-relaxed text-foreground/80">
                      &ldquo;{t.text}&rdquo;
                    </p>
                  </div>
                  <div className="flex items-center gap-3 pt-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                      {t.author.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-sm font-medium">{t.author}</span>
                  </div>
                </CardContent>
              </Card>
            </BlurFade>
          ))}
        </Grid>
      </Container>
    </Section>
  )
}
