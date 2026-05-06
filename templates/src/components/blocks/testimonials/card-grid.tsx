import { type BlockProps } from "@/lib/block-types";
import { cn } from "@/lib/utils";
import { Section, SectionHeader, Grid } from "@/components/layout";
import { Star } from "@/components/icons";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            "size-4",
            i < rating
              ? "fill-amber-400 text-amber-400"
              : "fill-transparent text-muted-foreground/30"
          )}
        />
      ))}
    </div>
  );
}

function TestimonialCard({
  testimonial,
}: {
  testimonial: { text: string; author: string; rating: number };
}) {
  const initial = testimonial.author
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <Card className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:ring-foreground/15">
      <CardContent className="flex flex-col gap-4 pt-0">
        <StarRating rating={testimonial.rating} />
        <p className="text-foreground/90 leading-relaxed italic">
          &ldquo;{testimonial.text}&rdquo;
        </p>
        <div className="flex items-center gap-3 pt-1">
          <Avatar size="default">
            <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">
              {initial}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="text-sm font-medium leading-none">
              {testimonial.author}
            </span>
            <span className="text-xs text-muted-foreground mt-0.5">
              Verified Customer
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function CardGridTestimonials({ content, className }: BlockProps) {
  const testimonials = content.testimonials ?? [];

  return (
    <Section background="muted" className={className}>
      <SectionHeader
        badge="Testimonials"
        title="What Our Customers Say"
        description="Don't just take our word for it — hear from the people who trust us."
      />
      <Grid cols={3} gap={6}>
        {testimonials.map((t, i) => (
          <TestimonialCard key={i} testimonial={t} />
        ))}
      </Grid>
    </Section>
  );
}
