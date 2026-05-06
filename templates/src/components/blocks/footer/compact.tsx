import type { BlockProps } from "@/lib/block-types";
import { Phone, Mail } from "@/components/icons";
import { cn } from "@/lib/utils";

export function CompactFooter({ content, className }: BlockProps) {
  const { business } = content;
  const year = new Date().getFullYear();
  const initial = business.name.charAt(0).toUpperCase();

  return (
    <footer className={cn("bg-slate-900 text-slate-400", className)}>
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary text-xs font-bold text-primary-foreground">
            {initial}
          </span>
          <span className="text-sm text-slate-300">
            &copy; {year} {business.name}
          </span>
        </div>

        <div className="flex items-center gap-5 text-sm">
          <a
            href={`tel:${business.phone}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <Phone className="size-3.5" />
            <span className="hidden sm:inline">{business.phone}</span>
          </a>
          <a
            href={`mailto:${business.email}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <Mail className="size-3.5" />
            <span className="hidden sm:inline">{business.email}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
