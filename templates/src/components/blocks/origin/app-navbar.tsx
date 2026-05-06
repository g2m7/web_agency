"use client";

import { useState } from "react";
import type { BlockProps } from "@/lib/block-types";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Menu, Phone, Search } from "lucide-react";

const navLinks = [
  { label: "Dashboard", active: true },
  { label: "Projects", active: false },
  { label: "Team", active: false },
  { label: "Reports", active: false },
  { label: "Settings", active: false },
];

function DesktopNav() {
  return (
    <nav className="hidden items-center gap-1 md:flex">
      {navLinks.map((link) => (
        <span
          key={link.label}
          className={cn(
            "cursor-pointer rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
            link.active
              ? "bg-primary/10 text-primary"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          )}
        >
          {link.label}
        </span>
      ))}
    </nav>
  );
}

function MobileNav() {
  return (
    <div className="md:hidden">
      <Sheet>
        <SheetTrigger
          className={cn(
            buttonVariants({ variant: "ghost", size: "icon" }),
            "-mr-2"
          )}
        >
          <Menu className="size-5" />
          <span className="sr-only">Menu</span>
        </SheetTrigger>
        <SheetContent side="left">
          <SheetHeader>
            <SheetTitle>Navigation</SheetTitle>
          </SheetHeader>
          <div className="flex flex-col gap-1 px-4">
            {navLinks.map((link) => (
              <span
                key={link.label}
                className={cn(
                  "cursor-pointer rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  link.active
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {link.label}
              </span>
            ))}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

export function AppNavbar({ content, className }: BlockProps) {
  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-sm supports-backdrop-filter:bg-background/80",
        className
      )}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <MobileNav />

        <div className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary">
            <span className="text-sm font-bold text-primary-foreground">
              {content.business.name.charAt(0)}
            </span>
          </div>
          <span className="hidden text-base font-semibold sm:inline-block">
            {content.business.name}
          </span>
        </div>

        <DesktopNav />

        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            className={cn(
              buttonVariants({ variant: "ghost", size: "icon" }),
              "text-muted-foreground"
            )}
          >
            <Search className="size-4" />
            <span className="sr-only">Search</span>
          </button>

          <button
            type="button"
            className={cn(
              buttonVariants({ variant: "ghost", size: "icon" }),
              "text-muted-foreground"
            )}
          >
            <Phone className="size-4" />
            <span className="sr-only">Call</span>
          </button>

          <div className="ml-1 flex size-8 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/70 text-xs font-semibold text-primary-foreground">
            {content.business.name.slice(0, 2).toUpperCase()}
          </div>
        </div>
      </div>
    </header>
  );
}
