import type { BlockProps } from "@/lib/block-types";
import { Badge } from "@/components/ui/badge";
import { Section, Container } from "@/components/layout";
import { cn } from "@/lib/utils";

export function TimelineAbout({ content, className }: BlockProps) {
  const { about } = content;
  const stats = about.stats ?? [];

  return (
    <Section background="muted" padding="default" className={className}>
      <Container size="sm">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="outline" className="mb-4 w-fit rounded-full px-4 py-1.5 text-xs font-medium">
            About Us
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {about.headline}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {about.body}
          </p>
        </div>

        {stats.length > 0 && (
          <div className="relative mx-auto mt-16 max-w-xl">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-border" />

            <div className="flex flex-col gap-10">
              {stats.map((stat, i) => (
                <div key={stat.label} className="relative flex items-start gap-6">
                  <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-background shadow-sm">
                    <span className="text-sm font-bold text-primary">{i + 1}</span>
                  </div>

                  <div className="flex-1 rounded-xl bg-background p-5 shadow-sm ring-1 ring-foreground/5">
                    <div className="text-2xl font-bold tracking-tight">{stat.value}</div>
                    <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </Container>
    </Section>
  );
}
