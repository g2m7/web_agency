"use client";

import { useState } from "react";
import type { BlockProps } from "@/lib/block-types";
import { Section, Container, Split } from "@/components/layout";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock } from "@/components/icons";

const serviceOptions = [
  "Website Design",
  "SEO & Marketing",
  "Google Ads",
  "Social Media",
  "Branding",
  "Other",
];

export function ContactFormAdvanced({ content, className }: BlockProps) {
  const [selectedService, setSelectedService] = useState<string>("");
  const {
    business: { address, city, state, phone, email, hours },
  } = content;

  return (
    <Section background="white" className={className}>
      <Container>
        <Split ratio="40/60" gap={16}>
          <div className="flex flex-col gap-8">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">Get in touch</h2>
              <p className="mt-2 text-muted-foreground">
                We typically respond within 2 business hours.
              </p>
            </div>

            <div className="flex flex-col gap-5">
              <div className="flex items-start gap-3">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <MapPin className="size-4" />
                </div>
                <div>
                  <p className="text-sm font-medium">Office</p>
                  <p className="text-sm text-muted-foreground">
                    {address}
                    <br />
                    {city}, {state}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Phone className="size-4" />
                </div>
                <div>
                  <p className="text-sm font-medium">Phone</p>
                  <p className="text-sm text-muted-foreground">{phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Mail className="size-4" />
                </div>
                <div>
                  <p className="text-sm font-medium">Email</p>
                  <p className="text-sm text-muted-foreground">{email}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Clock className="size-4" />
                </div>
                <div>
                  <p className="text-sm font-medium">Hours</p>
                  <p className="text-sm text-muted-foreground">{hours}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border bg-background p-6 sm:p-8">
            <form
              className="flex flex-col gap-5"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium">Full name</label>
                  <Input placeholder="John Smith" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium">Email</label>
                  <Input type="email" placeholder="john@example.com" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium">Phone</label>
                <Input type="tel" placeholder="(555) 000-0000" />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium">Service needed</label>
                <div className="flex flex-wrap gap-2">
                  {serviceOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSelectedService(opt)}
                      className={cn(
                        "rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors",
                        selectedService === opt
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                      )}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium">Message</label>
                <Textarea
                  placeholder="Tell us about your project..."
                  className="min-h-[120px]"
                />
              </div>

              <a
                href="#"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "mt-1 self-start px-8"
                )}
              >
                Send Message
              </a>
            </form>
          </div>
        </Split>
      </Container>
    </Section>
  );
}
