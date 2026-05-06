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

export function CenteredNav({ content, className }: BlockProps) {
  const { business, cta } = content;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-sm border-b border-border/50"
          : "bg-background",
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center pt-3 lg:pt-4">
          <div className="flex items-center justify-between w-full">
            <a
              href="/"
              className="lg:hidden flex items-center gap-2.5 group shrink-0"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-base transition-transform group-hover:scale-105">
                {business.name.charAt(0)}
              </div>
              <span className="font-semibold text-base text-foreground hidden sm:block">
                {business.name}
              </span>
            </a>

            <a
              href="/"
              className="hidden lg:flex items-center gap-2.5 group shrink-0"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-base transition-transform group-hover:scale-105">
                {business.name.charAt(0)}
              </div>
              <span className="font-semibold text-lg text-foreground">
                {business.name}
              </span>
            </a>

            <div className="flex items-center gap-3">
              <a
                href={cta.primary_action}
                className={cn(
                  buttonVariants({ size: "sm" }),
                  "hidden sm:inline-flex gap-2 shadow-md"
                )}
              >
                <Phone className="h-3.5 w-3.5" />
                {cta.primary_text}
              </a>

              <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "icon" }),
                    "lg:hidden"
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

          <nav className="hidden lg:flex items-center gap-1 pb-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-1.5 text-sm font-medium rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
