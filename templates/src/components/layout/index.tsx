import { cn } from "@/lib/utils";
import type { DemoContent } from "@/lib/types";

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  background?: "white" | "muted" | "dark" | "primary" | "gradient";
  padding?: "sm" | "default" | "lg";
}

const bgMap = {
  white: "",
  muted: "bg-muted/50",
  dark: "bg-slate-900 text-white",
  primary: "bg-primary text-primary-foreground",
  gradient: "bg-gradient-to-br from-primary to-primary/85 text-primary-foreground",
};

const padMap = {
  sm: "py-16 sm:py-20",
  default: "py-24 sm:py-32",
  lg: "py-32 sm:py-40",
};

export function Section({
  children,
  id,
  className,
  background = "white",
  padding = "default",
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(padMap[padding], bgMap[background], className)}
    >
      <Container>{children}</Container>
    </section>
  );
}

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "default" | "lg" | "full";
}

const sizeMap = {
  sm: "max-w-3xl",
  default: "max-w-7xl",
  lg: "max-w-screen-2xl",
  full: "max-w-full",
};

export function Container({
  children,
  className,
  size = "default",
}: ContainerProps) {
  return (
    <div className={cn("mx-auto px-4 sm:px-6 lg:px-8", sizeMap[size], className)}>
      {children}
    </div>
  );
}

interface SectionHeaderProps {
  badge?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  badge,
  title,
  description,
  align = "center",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-16",
        align === "center" && "mx-auto max-w-2xl text-center",
        className
      )}
    >
      {badge && (
        <Badge variant="outline" className="mb-4">
          {badge}
        </Badge>
      )}
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {description && (
        <p className="mt-4 text-lg text-muted-foreground">{description}</p>
      )}
    </div>
  );
}

import { Badge } from "@/components/ui/badge";

interface GridProps {
  children: React.ReactNode;
  cols?: 1 | 2 | 3 | 4;
  gap?: 4 | 6 | 8;
  className?: string;
}

const colsMap = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
};

const gapMap = { 4: "gap-4", 6: "gap-6", 8: "gap-8" };

export function Grid({ children, cols = 3, gap = 6, className }: GridProps) {
  return (
    <div className={cn("grid", colsMap[cols], gapMap[gap], className)}>
      {children}
    </div>
  );
}

interface SplitProps {
  children: React.ReactNode;
  ratio?: "50/50" | "40/60" | "60/40" | "30/70" | "70/30";
  gap?: 8 | 12 | 16;
  className?: string;
  reverse?: boolean;
}

const ratioMap: Record<string, string> = {
  "50/50": "lg:grid-cols-2",
  "40/60": "lg:grid-cols-[2fr_3fr]",
  "60/40": "lg:grid-cols-[3fr_2fr]",
  "30/70": "lg:grid-cols-[3fr_7fr]",
  "70/30": "lg:grid-cols-[7fr_3fr]",
};

const splitGapMap = { 8: "gap-8", 12: "gap-12", 16: "gap-16" };

export function Split({
  children,
  ratio = "50/50",
  gap = 16,
  className,
  reverse = false,
}: SplitProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 items-center",
        ratioMap[ratio],
        splitGapMap[gap],
        reverse && "[&>*:first-child]:lg:order-2",
        className
      )}
    >
      {children}
    </div>
  );
}

interface StatItemProps {
  value: string;
  label: string;
  className?: string;
}

export function StatItem({ value, label, className }: StatItemProps) {
  return (
    <div className={className}>
      <div className="text-2xl font-bold sm:text-3xl">{value}</div>
      <div className="mt-1 text-sm text-muted-foreground">{label}</div>
    </div>
  );
}

interface StatsRowProps {
  stats: Array<{ value: string; label: string }>;
  cols?: 2 | 4;
  className?: string;
}

export function StatsRow({ stats, cols = 4, className }: StatsRowProps) {
  return (
    <div
      className={cn(
        "grid gap-8 pt-8",
        cols === 2 ? "grid-cols-2 sm:grid-cols-2" : "grid-cols-2 sm:grid-cols-4",
        className
      )}
    >
      {stats.map((s) => (
        <StatItem key={s.label} value={s.value} label={s.label} />
      ))}
    </div>
  );
}

interface IconBoxProps {
  children: React.ReactNode;
  className?: string;
}

export function IconBox({ children, className }: IconBoxProps) {
  return (
    <div
      className={cn(
        "flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground",
        className
      )}
    >
      {children}
    </div>
  );
}

export type { SectionHeaderProps, GridProps, SplitProps };
