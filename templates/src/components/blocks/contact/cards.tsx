import type { BlockProps } from "@/lib/block-types";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Section, Container, Split } from "@/components/layout";
import { Phone, Mail, MapPin, Clock } from "@/components/icons";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CardsContact({ content, className }: BlockProps) {
  const { business, cta, service_areas } = content;

  const contactCards = [
    {
      icon: <Phone className="size-5" />,
      label: "Phone",
      value: business.phone,
      href: `tel:${business.phone}`,
    },
    {
      icon: <Mail className="size-5" />,
      label: "Email",
      value: business.email,
      href: `mailto:${business.email}`,
    },
    {
      icon: <MapPin className="size-5" />,
      label: "Address",
      value: `${business.address}, ${business.city}, ${business.state}`,
      href: undefined,
    },
  ];

  return (
    <Section background="white" padding="default" className={className}>
      <Container>
        <Split ratio="50/50" gap={16}>
          <div className="flex flex-col justify-center py-4 lg:py-8">
            <Badge variant="outline" className="mb-6 w-fit rounded-full px-4 py-1.5 text-xs font-medium">
              Contact Us
            </Badge>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {cta.primary_text || "Let's Get Started"}
            </h2>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              {business.tagline || `Reach out to ${business.name} today. We're here to answer your questions and help you move forward.`}
            </p>

            <div className="mt-10 flex flex-col gap-4">
              {contactCards.map((card) => {
                const Wrapper = card.href ? "a" : "div";
                return (
                  <Card
                    key={card.label}
                    className={cn(
                      "group cursor-pointer border transition-all duration-200 hover:border-primary hover:bg-primary hover:text-primary-foreground hover:shadow-lg",
                      !card.href && "cursor-default"
                    )}
                  >
                    <CardContent className="flex items-center gap-5 px-6 py-5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-white/20 group-hover:text-primary-foreground">
                        {card.icon}
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground transition-colors group-hover:text-primary-foreground/70">
                          {card.label}
                        </div>
                        <Wrapper
                          {...(card.href ? { href: card.href } : {})}
                          className="mt-1 block text-sm font-semibold transition-colors group-hover:text-primary-foreground"
                        >
                          {card.value}
                        </Wrapper>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <Card className="overflow-hidden rounded-3xl border-0 bg-gradient-to-br from-primary via-primary/90 to-primary/80 p-0 shadow-2xl ring-1 ring-white/10">
              <CardContent className="relative flex flex-col items-center px-8 py-14 text-center text-primary-foreground">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.15),transparent_60%)]" />
                <div className="absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-white/5 blur-2xl" />
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10 blur-xl" />
                <div className="relative mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
                  <Phone className="size-7 text-primary-foreground" />
                </div>
                <h3 className="relative text-2xl font-bold">Call Us Today</h3>
                <a
                  href={`tel:${business.phone}`}
                  className="relative mt-3 text-3xl font-extrabold tracking-tight transition-opacity hover:opacity-80"
                >
                  {business.phone}
                </a>
                <div className="relative mt-4 flex items-center gap-2 text-primary-foreground/70">
                  <Clock className="size-4" />
                  <span className="text-sm">{business.hours}</span>
                </div>
                <a
                  href={cta.primary_action || `tel:${business.phone}`}
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "relative mt-8 bg-white text-primary shadow-lg hover:bg-white/90"
                  )}
                >
                  {cta.primary_text || "Call Now"}
                </a>
              </CardContent>
            </Card>

            {service_areas.length > 0 && (
              <Card className="rounded-2xl">
                <CardContent className="px-6 py-6">
                  <div className="mb-4 flex items-center gap-2">
                    <MapPin className="size-4 text-primary" />
                    <h4 className="text-sm font-semibold">Service Areas</h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {service_areas.map((area) => (
                      <Badge key={area} variant="secondary" className="rounded-full px-3 py-1 text-xs">
                        {area}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </Split>
      </Container>
    </Section>
  );
}
