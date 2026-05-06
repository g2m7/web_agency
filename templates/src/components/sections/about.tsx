import { Badge } from "@/components/ui/badge";
import { getContent } from "@/lib/content";

export function About() {
  const { about } = getContent();

  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          {/* Text */}
          <div>
            <Badge variant="outline" className="mb-4">About Us</Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{about.headline}</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{about.body}</p>

            {about.stats && (
              <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
                {about.stats.map((stat) => (
                  <div key={stat.label} className="text-center sm:text-left">
                    <div className="text-2xl font-bold text-primary">{stat.value}</div>
                    <div className="mt-1 text-xs text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="rounded-2xl bg-gradient-to-br from-primary to-primary/80 p-12 text-center text-primary-foreground shadow-2xl">
              <div className="text-6xl font-bold">{about.stats?.[0]?.value || "★"}</div>
              <p className="mt-2 text-lg opacity-90">{about.stats?.[0]?.label || "Excellence"}</p>
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -left-6 rounded-xl border bg-card p-4 text-center shadow-xl">
              <div className="text-2xl font-bold">{about.stats?.[2]?.value || "5.0★"}</div>
              <p className="text-xs text-muted-foreground">{about.stats?.[2]?.label || "Rating"}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
