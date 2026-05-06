"use client";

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

function CompactCard({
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
    <div className="w-80 shrink-0 rounded-xl border bg-card p-4 text-card-foreground ring-1 ring-foreground/5">
      <StarRating rating={testimonial.rating} />
      <p className="mt-2.5 text-sm leading-relaxed text-foreground/85 line-clamp-3">
        &ldquo;{testimonial.text}&rdquo;
      </p>
      <div className="mt-3 flex items-center gap-2.5">
        <Avatar size="sm">
          <AvatarFallback className="bg-primary/10 text-primary text-[10px] font-semibold">
            {initial}
          </AvatarFallback>
        </Avatar>
        <span className="text-xs font-medium">{testimonial.author}</span>
      </div>
    </div>
  );
}

function MarqueeRow({
  testimonials,
  reverse,
  className,
}: {
  testimonials: Array<{ text: string; author: string; rating: number }>;
  reverse?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("flex overflow-hidden", className)}>
      <div
        className={cn(
          "flex shrink-0 items-center gap-4",
          reverse ? "animate-[marquee-reverse_40s_linear_infinite]" : "animate-[marquee_40s_linear_infinite]"
        )}
      >
        {testimonials.map((t, i) => (
          <CompactCard key={`a-${i}`} testimonial={t} />
        ))}
        {testimonials.map((t, i) => (
          <CompactCard key={`b-${i}`} testimonial={t} />
        ))}
      </div>
    </div>
  );
}

export function MarqueeScrollTestimonials({ content, className }: BlockProps) {
  const all = content.testimonials ?? [];
  const mid = Math.ceil(all.length / 2);
  const row1 = all.slice(0, mid);
  const row2 = all.length > 1 ? all.slice(mid) : all;

  return (
    <Section className={cn("overflow-hidden", className)}>
      <SectionHeader
        badge="Testimonials"
        title="Trusted by Hundreds of Happy Customers"
        description="Real feedback from real people who chose us."
      />
      <div className="mt-12 flex flex-col gap-4">
        <MarqueeRow testimonials={row1} />
        <MarqueeRow testimonials={row2} reverse />
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes marquee-reverse {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </Section>
  );
}
