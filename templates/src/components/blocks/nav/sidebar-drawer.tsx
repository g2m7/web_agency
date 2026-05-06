"use client";

import { useState, useEffect } from "react";
import type { BlockProps } from "@/lib/block-types";
import { buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Phone, Mail, MapPin, Clock, Menu } from "@/components/icons";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#reviews", label: "Reviews" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export function SidebarDrawerNav({ content, className }: BlockProps) {
  const { business, cta } = content;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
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
          <div className="flex h-16 items-center justify-between lg:h-[72px]">
            <a href="/" className="flex items-center gap-2.5 group">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-base transition-transform group-hover:scale-105">
                {business.name.charAt(0)}
              </div>
              <span className="font-semibold text-base hidden sm:block text-foreground">
                {business.name}
              </span>
            </a>

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                className={cn(
                  buttonVariants({ variant: "ghost", size: "icon" }),
                )}
              >
                <Menu className="h-5 w-5" />
              </SheetTrigger>

              <SheetContent side="left" className="w-80 p-0">
                <SheetTitle className="sr-only">Navigation</SheetTitle>
                <div className="flex flex-col h-full">
                  <div className="p-6 border-b border-border">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-lg">
                        {business.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-semibold text-base text-foreground">
                          {business.name}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {business.tagline}
                        </div>
                      </div>
                    </div>
                  </div>

                  <nav className="flex flex-col gap-0.5 p-4 flex-1">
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
                  </nav>

                  <div className="p-6 border-t border-border space-y-4">
                    <div className="space-y-3 text-sm text-muted-foreground">
                      {business.phone && (
                        <a
                          href={`tel:${business.phone}`}
                          className="flex items-center gap-3 hover:text-foreground transition-colors"
                        >
                          <Phone className="h-4 w-4 shrink-0" />
                          <span>{business.phone}</span>
                        </a>
                      )}
                      {business.email && (
                        <a
                          href={`mailto:${business.email}`}
                          className="flex items-center gap-3 hover:text-foreground transition-colors"
                        >
                          <Mail className="h-4 w-4 shrink-0" />
                          <span>{business.email}</span>
                        </a>
                      )}
                      {business.address && (
                        <div className="flex items-start gap-3">
                          <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
                          <span>
                            {business.address}
                            {business.city && `, ${business.city}`}
                            {business.state && `, ${business.state}`}
                          </span>
                        </div>
                      )}
                      {business.hours && (
                        <div className="flex items-center gap-3">
                          <Clock className="h-4 w-4 shrink-0" />
                          <span>{business.hours}</span>
                        </div>
                      )}
                    </div>

                    <a
                      href={cta.primary_action}
                      className={cn(
                        buttonVariants(),
                        "w-full gap-2 shadow-md"
                      )}
                    >
                      <Phone className="h-4 w-4" />
                      {cta.primary_text}
                    </a>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  );
}
