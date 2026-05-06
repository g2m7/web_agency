"use client";

import { useState, useEffect } from "react";
import type { BlockProps } from "@/lib/block-types";
import { buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Phone, Menu } from "@/components/icons";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#reviews", label: "Reviews" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export function TransparentOverlayNav({ content, className }: BlockProps) {
  const { business, cta } = content;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-sm border-b border-border/50"
          : "bg-transparent",
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-18 items-center justify-between lg:h-20">
          <a href="/" className="flex items-center gap-2.5 group shrink-0">
            <div
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-lg font-bold text-base transition-all duration-300 group-hover:scale-105",
                scrolled
                  ? "bg-primary text-primary-foreground"
                  : "bg-white/15 backdrop-blur-sm text-white border border-white/20"
              )}
            >
              {business.name.charAt(0)}
            </div>
            <span
              className={cn(
                "font-semibold text-base hidden sm:block transition-colors duration-300",
                scrolled ? "text-foreground" : "text-white"
              )}
            >
              {business.name}
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3.5 py-2 text-sm font-medium rounded-md transition-colors duration-300",
                  scrolled
                    ? "text-muted-foreground hover:text-foreground hover:bg-accent"
                    : "text-white/75 hover:text-white hover:bg-white/10"
                )}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={cta.primary_action}
              className={cn(
                "hidden sm:inline-flex gap-2 shadow-md transition-all duration-300 text-sm font-medium rounded-lg h-7 px-2.5 items-center justify-center",
                scrolled
                  ? "bg-primary text-primary-foreground hover:bg-primary/80"
                  : "bg-white text-slate-900 hover:bg-white/90"
              )}
            >
              <Phone className="h-3.5 w-3.5" />
              {cta.primary_text}
            </a>

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                className={cn(
                  "lg:hidden inline-flex items-center justify-center rounded-md h-8 w-8 transition-colors",
                  scrolled
                    ? "hover:bg-accent text-foreground"
                    : "hover:bg-white/10 text-white"
                )}
              >
                <Menu className="h-5 w-5" />
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <SheetTitle className="sr-only">Navigation</SheetTitle>
                <div className="flex items-center gap-2.5 mt-6 mb-6 px-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-base">
                    {business.name.charAt(0)}
                  </div>
                  <span className="font-semibold text-base text-foreground">
                    {business.name}
                  </span>
                </div>
                <nav className="flex flex-col gap-1">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="px-4 py-3 text-sm font-medium rounded-lg text-foreground hover:bg-accent transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                  <div className="mt-4 px-4">
                    <a
                      href={cta.primary_action}
                      className={cn(buttonVariants(), "w-full gap-2")}
                    >
                      <Phone className="h-4 w-4" />
                      {cta.primary_text}
                    </a>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
