import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Phone, Mail, MapPin } from "@/components/icons";
import { getContent } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Contact() {
  const { business, cta, service_areas } = getContent();

  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          {/* Info side */}
          <div>
            <Badge variant="outline" className="mb-4">Get In Touch</Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Ready to Get Started?</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Reach out today for a free estimate. We respond fast — usually within the hour.
            </p>

            <div className="mt-10 space-y-4">
              <a href={`tel:${business.phone.replace(/[^+\d]/g, "")}`}>
                <Card className="group cursor-pointer transition-all hover:bg-primary hover:text-primary-foreground hover:shadow-lg">
                  <CardContent className="flex items-center gap-4 p-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary-foreground/20 group-hover:text-primary-foreground transition-colors">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground group-hover:text-primary-foreground/70">Call Us</p>
                      <p className="text-lg font-semibold">{business.phone}</p>
                    </div>
                  </CardContent>
                </Card>
              </a>

              <a href={`mailto:${business.email}`}>
                <Card className="group cursor-pointer transition-all hover:bg-primary hover:text-primary-foreground hover:shadow-lg mt-4">
                  <CardContent className="flex items-center gap-4 p-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary-foreground/20 group-hover:text-primary-foreground transition-colors">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground group-hover:text-primary-foreground/70">Email Us</p>
                      <p className="text-lg font-semibold">{business.email}</p>
                    </div>
                  </CardContent>
                </Card>
              </a>

              <Card>
                <CardContent className="flex items-center gap-4 p-5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Visit Us</p>
                    <p className="font-semibold">{business.address}</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* CTA side */}
          <div>
            <div className="rounded-2xl bg-gradient-to-br from-primary to-primary/80 p-10 text-center text-primary-foreground shadow-2xl">
              <h3 className="text-2xl font-bold">{cta.primary_text}</h3>
              <p className="mt-2 opacity-80">No obligation. Fast response. Free estimates.</p>
              <a
                href={cta.primary_action}
                className={cn(
                  buttonVariants({ size: "lg", variant: "secondary" }),
                  "mt-8 gap-2 text-base h-12 px-8 shadow-lg"
                )}
              >
                <Phone className="h-4 w-4" />
                {business.phone}
              </a>
            </div>

            <Card className="mt-8">
              <CardContent className="p-6">
                <h3 className="font-semibold flex items-center gap-2 mb-4">
                  <MapPin className="h-4 w-4 text-primary" />
                  Areas We Serve
                </h3>
                <div className="flex flex-wrap gap-2">
                  {service_areas.map((area) => (
                    <Badge key={area} variant="secondary">{area}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
