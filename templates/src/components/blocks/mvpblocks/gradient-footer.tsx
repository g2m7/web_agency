import type { BlockProps } from "@/lib/block-types"
import { cn } from "@/lib/utils"
import { Container } from "@/components/layout"
import { Mail, MapPin, Phone } from "@/components/icons"

const serviceLinks = [
  "Web Design",
  "SEO Optimization",
  "Digital Marketing",
  "E-Commerce",
  "Branding",
]

const companyLinks = [
  "About Us",
  "Our Work",
  "Careers",
  "Blog",
  "Contact",
]

export function GradientFooter({ content, className }: BlockProps) {
  const { business } = content
  const year = new Date().getFullYear()

  return (
    <footer className={cn("relative bg-slate-950 text-white", className)}>
      <div className="h-1 bg-gradient-to-r from-violet-500 via-primary to-cyan-500" />

      <Container className="py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <h3 className="text-xl font-bold tracking-tight">
              {business.name}
            </h3>
            <p className="text-sm leading-relaxed text-slate-400">
              {business.tagline}
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-300">
              Services
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-300">
              Company
            </h4>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-300">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm text-slate-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                <span>
                  {business.address}, {business.city}, {business.state}
                </span>
              </li>
              <li>
                <a
                  href={`tel:${business.phone}`}
                  className="flex items-center gap-2.5 text-sm text-slate-400 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-slate-500" />
                  {business.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${business.email}`}
                  className="flex items-center gap-2.5 text-sm text-slate-400 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-slate-500" />
                  {business.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container>
          <div className="flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
            <p className="text-xs text-slate-500">
              &copy; {year} {business.name}. All rights reserved.
            </p>
            <div className="flex gap-4">
              {["X", "Li", "Gh", "Yt"].map((label) => (
                <span
                  key={label}
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-xs font-medium text-slate-500 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        </Container>
      </div>
    </footer>
  )
}
