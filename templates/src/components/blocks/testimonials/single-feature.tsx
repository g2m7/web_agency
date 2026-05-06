import { type BlockProps } from "@/lib/block-types";
import { cn } from "@/lib/utils";
import { Section, SectionHeader, Split } from "@/components/layout";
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

function SmallReviewCard({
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
    <Card className="transition-shadow duration-300 hover:shadow-md">
      <CardContent className="flex flex-col gap-2.5 pt-0">
        <StarRating rating={testimonial.rating} />
        <p className="text-sm leading-relaxed text-foreground/85 line-clamp-3 italic">
          &ldquo;{testimonial.text}&rdquo;
        </p>
        <div className="flex items-center gap-2.5 pt-0.5">
          <Avatar size="sm">
            <AvatarFallback className="bg-primary/10 text-primary text-[10px] font-semibold">
              {initial}
            </AvatarFallback>
          </Avatar>
          <span className="text-xs font-medium">{testimonial.author}</span>
        </div>
      </CardContent>
    </Card>
  );
}

export function SingleFeatureTestimonials({ content, className }: BlockProps) {
  const testimonials = content.testimonials ?? [];
  const featured = testimonials[0];
  const supporting = testimonials.slice(1, 4);

  if (!featured) return null;

  const initial = featured.author
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <Section background="white" className={className}>
      <SectionHeader
        badge="Testimonials"
        title="Voices of Trust"
        description="Hear directly from the people we've served."
      />
      <Split ratio="60/40" gap={12}>
        <div className="flex flex-col justify-center">
          <div className="relative">
            <span
              className="absolute -top-6 -left-2 text-8xl font-serif leading-none text-primary/15 select-none"
              aria-hidden="true"
            >
              &ldquo;
            </span>
            <StarRating rating={featured.rating} />
            <blockquote className="mt-5 text-xl font-medium leading-relaxed text-foreground sm:text-2xl">
              {featured.text}
            </blockquote>
            <div className="mt-6 flex items-center gap-4">
              <Avatar size="lg">
                <AvatarFallback className="bg-primary/10 text-primary text-sm font-semibold">
                  {initial}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="font-semibold leading-none">
                  {featured.author}
                </span>
                <span className="mt-1 text-sm text-muted-foreground">
                  Verified Customer
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          {supporting.map((t, i) => (
            <SmallReviewCard key={i} testimonial={t} />
          ))}
        </div>
      </Split>
    </Section>
  );
}
