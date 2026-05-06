import type { BlockProps } from "@/lib/block-types";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MapPin, Clock } from "@/components/icons";
import { cn } from "@/lib/utils";

export function MultiColumnFooter({ content, className }: BlockProps) {
  const { business, cta, service_areas } = content;
  const year = new Date().getFullYear();

  return (
    <footer className={cn("bg-slate-900 text-slate-300", className)}>
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div className="space-y-5">
            <div>
              <span className="text-xl font-bold text-white">{business.name}</span>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {business.tagline}
              </p>
            </div>
            <a
              href={cta.primary_action || `tel:${business.phone}`}
              className={cn(
                buttonVariants({ size: "lg" }),
                "mt-2 w-full text-center"
              )}
            >
              {cta.primary_text}
            </a>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`tel:${business.phone}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Phone className="size-4 shrink-0 text-primary" />
                  {business.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${business.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Mail className="size-4 shrink-0 text-primary" />
                  {business.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>
                  {business.address}
                  <br />
                  {business.city}, {business.state}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="size-4 shrink-0 text-primary" />
                <span>{business.hours}</span>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Service Areas
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm">
              {service_areas.map((area) => (
                <li key={area} className="flex items-center gap-1.5">
                  <span className="size-1 shrink-0 rounded-full bg-primary" />
                  {area}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Business Hours
            </h3>
            <p className="text-sm text-slate-400">{business.hours}</p>
            <Card className="border-slate-700 bg-slate-800 text-slate-300">
              <CardContent className="flex flex-col gap-3 px-4 py-4">
                <p className="text-sm font-medium text-white">
                  Need emergency service?
                </p>
                <a
                  href={`tel:${business.phone}`}
                  className={cn(
                    buttonVariants({ variant: "secondary", size: "sm" }),
                    "w-full text-center"
                  )}
                >
                  <Phone className="size-3.5" />
                  Call Now
                </a>
              </CardContent>
            </Card>
          </div>
        </div>

        <Separator className="my-8 bg-slate-700" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-slate-500 sm:flex-row">
          <p>&copy; {year} {business.name}. All rights reserved.</p>
          <nav className="flex gap-6">
            <a href="#" className="transition-colors hover:text-slate-300">
              Privacy Policy
            </a>
            <a href="#" className="transition-colors hover:text-slate-300">
              Terms of Service
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
