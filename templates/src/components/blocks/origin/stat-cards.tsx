import type { BlockProps } from "@/lib/block-types";
import { Section, Container, Grid } from "@/components/layout";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, TrendingDown } from "lucide-react";

const stats = [
  {
    label: "Total Revenue",
    value: "$45,231",
    change: "+20.1%",
    trend: "up" as const,
    bars: [40, 65, 45, 70, 55, 80, 60, 75, 85, 70, 90, 95],
  },
  {
    label: "Active Clients",
    value: "2,350",
    change: "+12.5%",
    trend: "up" as const,
    bars: [30, 45, 50, 40, 60, 55, 65, 70, 60, 75, 80, 85],
  },
  {
    label: "Completed Jobs",
    value: "12,234",
    change: "+8.2%",
    trend: "up" as const,
    bars: [50, 55, 60, 45, 70, 65, 75, 80, 70, 85, 90, 88],
  },
  {
    label: "Avg. Response",
    value: "1.2h",
    change: "-3.1%",
    trend: "down" as const,
    bars: [80, 75, 70, 72, 65, 60, 62, 55, 50, 48, 45, 42],
  },
];

function MiniChart({ bars, trend }: { bars: number[]; trend: "up" | "down" }) {
  const max = Math.max(...bars);
  return (
    <div className="flex items-end gap-[3px] h-8">
      {bars.map((bar, i) => (
        <div
          key={i}
          className={cn(
            "w-1.5 rounded-sm transition-all",
            trend === "up"
              ? "bg-emerald-500/60"
              : "bg-blue-500/60"
          )}
          style={{ height: `${(bar / max) * 100}%` }}
        />
      ))}
    </div>
  );
}

export function StatCards({ content, className }: BlockProps) {
  return (
    <Section background="white" padding="sm" className={className}>
      <Container>
        <Grid cols={4} gap={4}>
          {stats.map((stat) => (
            <Card key={stat.label} className="py-0">
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-2xl font-bold tracking-tight">
                      {stat.value}
                    </p>
                  </div>
                  <MiniChart bars={stat.bars} trend={stat.trend} />
                </div>
                <div className="mt-3 flex items-center gap-1.5">
                  <Badge
                    variant="secondary"
                    className={cn(
                      "gap-0.5 rounded-md px-1.5 py-0 text-xs font-medium",
                      stat.trend === "up"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-blue-50 text-blue-700"
                    )}
                  >
                    {stat.trend === "up" ? (
                      <TrendingUp className="size-3" />
                    ) : (
                      <TrendingDown className="size-3" />
                    )}
                    {stat.change}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    vs last month
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </Grid>
      </Container>
    </Section>
  );
}
