import { Separator } from "@/components/ui/separator";
import { buttonVariants } from "@/components/ui/button";
import { Phone, Mail, MapPin, Clock } from "@/components/icons";
import { getContent } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Footer() {
  const { business, cta, service_areas } = getContent();

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
                {business.name.charAt(0)}
              </div>
              <span className="font-semibold text-white">{business.name}</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-6">{business.tagline}</p>
            <a
              href={cta.primary_action}
              className={cn(buttonVariants({ size: "sm" }), "gap-2")}
            >
              <Phone className="h-3.5 w-3.5" />
              {cta.primary_text}
            </a>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                <a href={`tel:${business.phone.replace(/[^+\d]/g, "")}`} className="hover:text-white transition-colors">{business.phone}</a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                <a href={`mailto:${business.email}`} className="hover:text-white transition-colors">{business.email}</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                <span>{business.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                <span>{business.hours}</span>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">Service Areas</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-slate-400">
              {service_areas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>

          {/* Emergency CTA */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">Hours</h3>
            <p className="text-sm text-slate-400 leading-relaxed">{business.hours}</p>
            <div className="mt-6 rounded-xl bg-slate-800 p-4">
              <p className="text-xs uppercase tracking-wider text-primary font-semibold mb-1">Need help now?</p>
              <a href={cta.primary_action} className="text-lg font-bold text-white hover:text-primary transition-colors">
                {business.phone}
              </a>
            </div>
          </div>
        </div>
      </div>

      <Separator className="bg-slate-800" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-slate-500">&copy; {new Date().getFullYear()} {business.name}. All rights reserved.</p>
        <div className="flex gap-6 text-xs text-slate-500">
          <a href="/privacy" className="hover:text-slate-300 transition-colors">Privacy</a>
          <a href="/terms" className="hover:text-slate-300 transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  );
}
