import type { BlockProps } from "@/lib/block-types";
import { Section, Container } from "@/components/layout";
import { cn } from "@/lib/utils";

export function StatsBar({ content, className }: BlockProps) {
  const stats = content.about?.stats ?? [];

  if (stats.length === 0) return null;

  return (
    <Section background="muted" padding="sm" className={className}>
      <Container>
        <div className="flex flex-col items-center justify-center divide-y sm:flex-row sm:divide-x sm:divide-y-0 sm:gap-0">
          {stats.slice(0, 4).map((stat, i) => (
            <div
              key={stat.label}
              className={cn(
                "flex flex-col items-center gap-1 py-6 sm:gap-2",
                i > 0 && "sm:border-l sm:border-border/60 sm:pl-12 sm:pr-12",
                i === 0 && "sm:pr-12",
                i === Math.min(stats.length, 4) - 1 && "sm:pl-12"
              )}
            >
              <span className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                {stat.value}
              </span>
              <span className="text-sm text-muted-foreground">{stat.label}</span>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
