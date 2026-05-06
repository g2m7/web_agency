import type { BlockProps } from "@/lib/block-types";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Section, Container } from "@/components/layout";
import { ChevronRight } from "@/components/icons";
import { cn } from "@/lib/utils";

export function LightBoxCTA({ content, className }: BlockProps) {
  const { business, cta } = content;

  return (
    <Section background="muted" padding="default" className={className}>
      <Container size="sm">
        <Card className="rounded-2xl border border-border/60 bg-card shadow-lg">
          <CardContent className="flex flex-col items-center gap-6 px-8 py-12 text-center sm:px-12 sm:py-16">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-6 w-6"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Ready to Work With {business.name}?
              </h2>
              <p className="mx-auto max-w-md text-muted-foreground leading-relaxed">
                Join hundreds of satisfied customers in {business.city}. We&rsquo;re just one call away
                &mdash; let&rsquo;s discuss your project today.
              </p>
            </div>

            <a
              href={`tel:${business.phone}`}
              className={cn(
                buttonVariants({ size: "lg" }),
                "gap-2 text-base h-12 px-8 mt-2"
              )}
            >
              {cta.primary_text}
              <ChevronRight className="h-4 w-4" />
            </a>

            <p className="text-xs text-muted-foreground/70">
              Free estimates &bull; {business.hours}
            </p>
          </CardContent>
        </Card>
      </Container>
    </Section>
  );
}
