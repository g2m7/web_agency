import type { BlockProps } from "@/lib/block-types";
import { buttonVariants } from "@/components/ui/button";
import { Section, Container, Split } from "@/components/layout";
import { Phone, ChevronRight, Clock } from "@/components/icons";
import { cn } from "@/lib/utils";

export function SplitCTA({ content, className }: BlockProps) {
  const { business, cta } = content;

  return (
    <Section background="white" padding="default" className={className}>
      <Container>
        <Split ratio="60/40" gap={16}>
          <div className="flex flex-col justify-center">
            <p className="mb-2 text-sm font-medium uppercase tracking-widest text-primary">
              Get Started Today
            </p>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Let&rsquo;s Bring Your Project to Life
            </h2>

            <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Whether it&rsquo;s a small repair or a major installation, {business.name} has
              the expertise to get it done right. Serving {business.city} and the
              greater {business.state} area.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={`tel:${business.phone}`}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "gap-2 text-base h-12 px-8"
                )}
              >
                <Phone className="h-4 w-4" />
                {cta.primary_text}
              </a>
              <a
                href={cta.secondary_action}
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "gap-2 text-base h-12 px-8"
                )}
              >
                {cta.secondary_text}
                <ChevronRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div className="relative w-full max-w-sm">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary/20 via-primary/5 to-transparent blur-2xl" />
              <div className="relative rounded-2xl bg-gradient-to-br from-primary to-primary/85 p-8 text-primary-foreground shadow-2xl">
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-primary-foreground/70">
                        Call Us Directly
                      </p>
                      <p className="text-lg font-semibold">{business.phone}</p>
                    </div>
                  </div>

                  <div className="h-px bg-primary-foreground/15" />

                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-primary-foreground/70">
                        Availability
                      </p>
                      <p className="text-sm font-medium">{business.hours}</p>
                    </div>
                  </div>

                  <div className="h-px bg-primary-foreground/15" />

                  <div className="rounded-xl bg-white/10 px-4 py-3 backdrop-blur-sm">
                    <p className="text-center text-sm font-medium">
                      Serving {business.city}, {business.state}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Split>
      </Container>
    </Section>
  );
}
