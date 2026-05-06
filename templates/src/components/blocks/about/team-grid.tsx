import type { BlockProps } from "@/lib/block-types";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Section, Container, Split } from "@/components/layout";
import { cn } from "@/lib/utils";

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

const avatarColors = [
  "bg-primary/15 text-primary",
  "bg-blue-500/15 text-blue-600 dark:text-blue-400",
  "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  "bg-amber-500/15 text-amber-600 dark:text-amber-400",
];

export function TeamGridAbout({ content, className }: BlockProps) {
  const { about, testimonials } = content;
  const team = (testimonials ?? []).slice(0, 4);

  return (
    <Section background="white" padding="default" className={className}>
      <Container>
        <Split ratio="50/50" gap={16}>
          <div className="flex flex-col justify-center py-4 lg:py-8">
            <Badge variant="outline" className="mb-6 w-fit rounded-full px-4 py-1.5 text-xs font-medium">
              About Us
            </Badge>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {about.headline}
            </h2>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              {about.body}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {team.map((member, i) => (
              <Card
                key={member.author}
                className="items-center overflow-hidden rounded-2xl border-0 bg-muted/40 shadow-sm ring-1 ring-foreground/5"
              >
                <CardContent className="flex flex-col items-center gap-3 px-5 py-6 text-center">
                  <div
                    className={cn(
                      "flex h-14 w-14 items-center justify-center rounded-full text-lg font-bold",
                      avatarColors[i % avatarColors.length]
                    )}
                  >
                    {getInitials(member.author)}
                  </div>
                  <div>
                    <div className="text-sm font-semibold leading-tight">
                      {member.author}
                    </div>
                    <div className="mt-0.5 text-xs text-muted-foreground">
                      Team Member
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {team.length === 0 && (
              <>
                {Array.from({ length: 4 }).map((_, i) => (
                  <Card
                    key={i}
                    className="items-center overflow-hidden rounded-2xl border-0 bg-muted/40 shadow-sm ring-1 ring-foreground/5"
                  >
                    <CardContent className="flex flex-col items-center gap-3 px-5 py-6 text-center">
                      <div
                        className={cn(
                          "flex h-14 w-14 items-center justify-center rounded-full text-lg font-bold",
                          avatarColors[i % avatarColors.length]
                        )}
                      >
                        {String.fromCharCode(65 + i)}
                      </div>
                      <div>
                        <div className="text-sm font-semibold leading-tight">
                          Team Member
                        </div>
                        <div className="mt-0.5 text-xs text-muted-foreground">
                          Role
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </>
            )}
          </div>
        </Split>
      </Container>
    </Section>
  );
}
