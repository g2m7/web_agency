"use client";

import type { BlockProps } from "@/lib/block-types";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Section, Container, Split } from "@/components/layout";
import { Phone, Mail, MapPin } from "@/components/icons";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export function FormEmbeddedContact({ content, className }: BlockProps) {
  const { business, cta } = content;

  const contactItems = [
    { icon: <Phone className="size-4" />, label: "Phone", value: business.phone, href: `tel:${business.phone}` },
    { icon: <Mail className="size-4" />, label: "Email", value: business.email, href: `mailto:${business.email}` },
    { icon: <MapPin className="size-4" />, label: "Address", value: `${business.address}, ${business.city}, ${business.state}` },
  ];

  return (
    <Section background="muted" padding="default" className={className}>
      <Container>
        <Split ratio="50/50" gap={16}>
          <div className="flex flex-col justify-center py-4 lg:py-8">
            <Badge variant="outline" className="mb-6 w-fit rounded-full px-4 py-1.5 text-xs font-medium">
              Contact Us
            </Badge>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {cta.primary_text || "Get in Touch"}
            </h2>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Have a question or ready to get started? Reach out and we'll get back to you as soon as possible.
            </p>

            <div className="mt-10 flex flex-col gap-4">
              {contactItems.map((item) => {
                const Wrapper = item.href ? "a" : "div";
                return (
                  <Card key={item.label} className="transition-shadow hover:shadow-md">
                    <CardContent className="flex items-center gap-4 px-5 py-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        {item.icon}
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                          {item.label}
                        </div>
                        <Wrapper
                          {...(item.href ? { href: item.href } : {})}
                          className="mt-0.5 text-sm font-semibold"
                        >
                          {item.value}
                        </Wrapper>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          <Card className="rounded-2xl shadow-lg">
            <CardContent className="px-8 py-10">
              <h3 className="text-xl font-bold">Send Us a Message</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Fill out the form below and we'll be in touch shortly.
              </p>

              <form className="mt-8 flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="contact-name" className="text-sm font-medium">
                      Name
                    </label>
                    <Input
                      id="contact-name"
                      placeholder="Your full name"
                      autoComplete="name"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="contact-email" className="text-sm font-medium">
                      Email
                    </label>
                    <Input
                      id="contact-email"
                      type="email"
                      placeholder="you@example.com"
                      autoComplete="email"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-phone" className="text-sm font-medium">
                    Phone
                  </label>
                  <Input
                    id="contact-phone"
                    type="tel"
                    placeholder="(555) 123-4567"
                    autoComplete="tel"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-message" className="text-sm font-medium">
                    Message
                  </label>
                  <Textarea
                    id="contact-message"
                    placeholder="Tell us about your project..."
                    rows={5}
                  />
                </div>

                <button
                  type="submit"
                  className={cn(buttonVariants({ size: "lg" }), "w-full")}
                >
                  {cta.primary_text || "Send Message"}
                </button>
              </form>
            </CardContent>
          </Card>
        </Split>
      </Container>
    </Section>
  );
}
