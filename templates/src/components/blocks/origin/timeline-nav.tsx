import type { BlockProps } from "@/lib/block-types";
import { Section, Container, SectionHeader } from "@/components/layout";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

const milestones = [
  {
    year: "2019",
    title: "Company Founded",
    description: "Started operations with a 3-person team serving local businesses.",
  },
  {
    year: "2020",
    title: "First Major Contract",
    description: "Secured partnership with regional property management firm.",
  },
  {
    year: "2022",
    title: "Expanded Service Area",
    description: "Opened second office and doubled team size to serve 3 metro areas.",
  },
  {
    year: "2023",
    title: "Digital Transformation",
    description: "Launched proprietary scheduling platform and client portal.",
  },
  {
    year: "2025",
    title: "Industry Recognition",
    description: "Named top-rated service provider by regional business association.",
  },
];

export function TimelineNav({ content, className }: BlockProps) {
  return (
    <Section background="white" className={className}>
      <Container size="sm">
        <SectionHeader
          badge="Our Journey"
          title="Milestones that shaped us"
          description="A timeline of growth, innovation, and the commitments that define our work."
        />

        <div className="relative">
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-border" />

          <div className="flex flex-col gap-8">
            {milestones.map((milestone, i) => (
              <div key={milestone.year} className="group relative flex gap-5">
                <div className="relative z-10 flex shrink-0">
                  <div
                    className={cn(
                      "mt-1.5 flex size-[10px] items-center justify-center rounded-full ring-4 ring-background transition-colors",
                      i === milestones.length - 1
                        ? "bg-primary"
                        : "bg-muted-foreground/30"
                    )}
                  >
                    {i === milestones.length - 1 && (
                      <div className="size-2 rounded-full bg-primary" />
                    )}
                  </div>
                </div>

                <div className="flex-1 pb-2">
                  <div className="flex items-center gap-2.5 mb-1">
                    <Badge variant="outline" className="rounded-md px-2 py-0 text-xs font-semibold tabular-nums">
                      {milestone.year}
                    </Badge>
                  </div>
                  <h3 className="text-sm font-semibold">{milestone.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
