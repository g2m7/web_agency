import type { BlockProps } from "@/lib/block-types";
import { Section, SectionHeader, Grid } from "@/components/layout";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

const roles = ["Lead Technician", "Service Manager", "Field Specialist"];
const bios = [
  "10+ years solving complex field challenges with precision.",
  "Ensuring smooth operations and client satisfaction daily.",
  "On-site expertise delivered with care and reliability.",
];

export function TeamCards({ content, className }: BlockProps) {
  const testimonials = content.testimonials ?? [];
  const members = testimonials.slice(0, 3);

  return (
    <Section background="muted" className={className}>
      <SectionHeader
        badge="Our Team"
        title="Meet the Experts"
        description="Skilled professionals dedicated to getting it right the first time."
        align="center"
      />

      <Grid cols={3} gap={8}>
        {members.map((member, i) => {
          const initials = member.author
            .split(" ")
            .map((w) => w[0])
            .join("")
            .slice(0, 2)
            .toUpperCase();

          return (
            <Card
              key={i}
              className="overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <CardContent className="flex flex-col items-center gap-4 py-10 text-center">
                <Avatar
                  size="lg"
                  className={cn(
                    "flex h-20 w-20 shrink-0 items-center justify-center rounded-full",
                    "ring-4 ring-primary/10"
                  )}
                >
                  <AvatarFallback className="bg-primary/10 text-primary text-xl font-bold">
                    {initials}
                  </AvatarFallback>
                </Avatar>

                <div>
                  <h3 className="text-lg font-semibold tracking-tight">
                    {member.author}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-primary">
                    {roles[i] ?? roles[roles.length - 1]}
                  </p>
                </div>

                <p className="max-w-[260px] text-sm text-muted-foreground leading-relaxed">
                  {bios[i] ?? bios[bios.length - 1]}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </Grid>
    </Section>
  );
}
