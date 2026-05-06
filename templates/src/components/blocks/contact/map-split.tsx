import type { BlockProps } from "@/lib/block-types";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Section, Container, Split } from "@/components/layout";
import { Phone, Mail, MapPin, Clock } from "@/components/icons";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function MapSplitContact({ content, className }: BlockProps) {
  const { business, cta } = content;

  const details = [
    { icon: <Phone className="size-4" />, label: "Phone", value: business.phone, href: `tel:${business.phone}` },
    { icon: <Mail className="size-4" />, label: "Email", value: business.email, href: `mailto:${business.email}` },
    { icon: <MapPin className="size-4" />, label: "Address", value: `${business.address}, ${business.city}, ${business.state}` },
    { icon: <Clock className="size-4" />, label: "Hours", value: business.hours },
  ];

  return (
    <Section background="white" padding="default" className={className}>
      <Container>
        <Split ratio="50/50" gap={16}>
          <div className="flex flex-col justify-center py-4 lg:py-8">
            <Badge variant="outline" className="mb-6 w-fit rounded-full px-4 py-1.5 text-xs font-medium">
              Find Us
            </Badge>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Visit Our Location
            </h2>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              {business.tagline || `Come see us in person at our ${business.city} office. We'd love to discuss your project face to face.`}
            </p>

            <div className="mt-10 overflow-hidden rounded-2xl border bg-muted/40">
              <div className="relative flex flex-col items-center justify-center px-8 py-20">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <MapPin className="size-7" />
                </div>
                <span className="text-sm font-medium text-muted-foreground">
                  Map placeholder
                </span>
                <span className="mt-1 text-xs text-muted-foreground/70">
                  {business.address}, {business.city}, {business.state}
                </span>
                <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {details.map((item) => {
              const Wrapper = item.href ? "a" : "div";
              return (
                <Card key={item.label} className="transition-shadow hover:shadow-md">
                  <CardContent className="flex items-center gap-4 px-6 py-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      {item.icon}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {item.label}
                      </div>
                      <Wrapper
                        {...(item.href ? { href: item.href } : {})}
                        className="mt-0.5 block text-sm font-semibold"
                      >
                        {item.value}
                      </Wrapper>
                    </div>
                  </CardContent>
                </Card>
              );
            })}

            <div className="mt-4">
              <a
                href={cta.primary_action || `tel:${business.phone}`}
                className={cn(buttonVariants({ size: "lg" }), "w-full text-center")}
              >
                {cta.primary_text || "Get in Touch"}
              </a>
            </div>
          </div>
        </Split>
      </Container>
    </Section>
  );
}
