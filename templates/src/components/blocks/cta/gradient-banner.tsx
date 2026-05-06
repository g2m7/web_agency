import type { BlockProps } from "@/lib/block-types";
import { buttonVariants } from "@/components/ui/button";
import { Section, Container } from "@/components/layout";
import { Phone, ChevronRight } from "@/components/icons";
import { cn } from "@/lib/utils";

export function GradientBannerCTA({ content, className }: BlockProps) {
  const { business, cta } = content;

  return (
    <Section
      background="gradient"
      padding="lg"
      className={cn(
        "relative overflow-hidden",
        className
      )}
    >
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:48px_48px]" />
      <div className="absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-white/10 blur-[100px]" />
      <div className="absolute -bottom-24 left-1/4 h-56 w-56 rounded-full bg-white/5 blur-[80px]" />

      <Container size="sm" className="relative text-center">
        <div className="mx-auto max-w-2xl">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary-foreground/70">
            {business.tagline}
          </p>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {business.city}&rsquo;s Trusted Choice
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-lg leading-relaxed text-primary-foreground/80">
            From quick fixes to full projects, {business.name} delivers quality you can count on.
            Get in touch today for a free consultation.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={`tel:${business.phone}`}
              className={cn(
                buttonVariants({ variant: "secondary", size: "lg" }),
                "gap-2 text-base h-12 px-8 shadow-lg"
              )}
            >
              <Phone className="h-4 w-4" />
              {cta.primary_text}
            </a>
            <a
              href={cta.secondary_action}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "gap-2 text-base border-primary-foreground/25 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground h-12 px-8"
              )}
            >
              {cta.secondary_text}
              <ChevronRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </Container>
    </Section>
  );
}
