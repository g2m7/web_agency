import type { BlockProps } from "@/lib/block-types";
import { Section, SectionHeader } from "@/components/layout";
import { cn } from "@/lib/utils";
import { Camera } from "lucide-react";

const gradients = [
  "from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900",
  "from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900",
  "from-amber-50 to-amber-100 dark:from-amber-950 dark:to-amber-900",
  "from-emerald-50 to-emerald-100 dark:from-emerald-950 dark:to-emerald-900",
  "from-violet-50 to-violet-100 dark:from-violet-950 dark:to-violet-900",
  "from-rose-50 to-rose-100 dark:from-rose-950 dark:to-rose-900",
];

export function Gallery({ content, className }: BlockProps) {
  return (
    <Section background="white" className={className}>
      <SectionHeader
        badge="Gallery"
        title="Our Work"
        description="See the quality and care we bring to every project."
        align="center"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {gradients.map((gradient, i) => (
          <div
            key={i}
            className={cn(
              "group relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl",
              "bg-gradient-to-br transition-transform duration-300 hover:scale-[1.02]",
              gradient
            )}
          >
            <div className="flex flex-col items-center gap-2 text-muted-foreground/50">
              <Camera className="size-10" />
              <span className="text-xs font-medium">Project {i + 1}</span>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
