import type { BlockProps } from "@/lib/block-types";
import { cn } from "@/lib/utils";

export function MinimalFooter({ content, className }: BlockProps) {
  const { business } = content;
  const year = new Date().getFullYear();

  const links = [
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
  ];

  return (
    <footer className={cn("border-t bg-white", className)}>
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-10 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-lg font-bold tracking-tight">{business.name}</span>
          <p className="mt-1 text-sm text-muted-foreground">{business.tagline}</p>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <p className="text-xs text-muted-foreground">
          &copy; {year} {business.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
