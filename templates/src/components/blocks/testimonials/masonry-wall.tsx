import { type BlockProps } from "@/lib/block-types";
import { cn } from "@/lib/utils";
import { Section, SectionHeader } from "@/components/layout";
import { Star } from "@/components/icons";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            "size-3.5",
            i < rating
              ? "fill-amber-400 text-amber-400"
              : "fill-transparent text-muted-foreground/30"
          )}
        />
      ))}
    </div>
  );
}

function MasonryCard({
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
    <div className="mb-4 break-inside-avoid rounded-xl border bg-card p-5 text-card-foreground ring-1 ring-foreground/5 transition-all duration-300 hover:ring-foreground/15 hover:-rotate-[0.5deg] hover:shadow-md">
      <StarRating rating={testimonial.rating} />
      <p className="mt-3 text-sm leading-relaxed text-foreground/85 italic">
        &ldquo;{testimonial.text}&rdquo;
      </p>
      <div className="mt-4 flex items-center gap-2.5">
        <Avatar size="sm">
          <AvatarFallback className="bg-primary/10 text-primary text-[10px] font-semibold">
            {initial}
          </AvatarFallback>
        </Avatar>
        <div className="flex flex-col">
          <span className="text-xs font-medium leading-none">
            {testimonial.author}
          </span>
          <span className="mt-0.5 text-[11px] text-muted-foreground">
            Verified Customer
          </span>
        </div>
      </div>
    </div>
  );
}

export function MasonryWallTestimonials({ content, className }: BlockProps) {
  const testimonials = content.testimonials ?? [];

  return (
    <Section background="muted" className={className}>
      <SectionHeader
        badge="Testimonials"
        title="Wall of Love"
        description="See what our community has to say about their experience."
      />
      <div className="columns-1 gap-4 md:columns-2 lg:columns-3">
        {testimonials.map((t, i) => (
          <MasonryCard key={i} testimonial={t} />
        ))}
      </div>
    </Section>
  );
}
