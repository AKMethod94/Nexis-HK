"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetTitle,
} from "@/components/ui/sheet";

const navItems = [
  { label: "SERVICES", href: "#services" },
  { label: "HOW WE WORK", href: "#how-we-work" },
  { label: "PROJECTS", href: "#projects" },
  { label: "CONTACT", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setOpen(false);
    setTimeout(() => {
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }, 300);
  };

  return (
    <header className="sticky top-0 z-[100] flex h-[72px] items-center justify-between bg-white px-[clamp(16px,4vw,80px)]">
      <a
        href="#"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className="font-[family-name:var(--font-heading)] text-2xl font-bold uppercase tracking-tight text-black"
      >
        NEX
        <span className="text-nexis-green">[</span>IS
        <span className="text-nexis-green">]</span>
        <span className="ml-1.5 inline-block align-top text-[0.55em] font-bold tracking-wider text-nexis-green">
          HK
        </span>
      </a>

      {/* Desktop nav */}
      <nav
        className="hidden md:flex items-center gap-8"
        aria-label="Main navigation"
      >
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={(e) => {
              e.preventDefault();
              handleNavClick(item.href);
            }}
            className="font-[family-name:var(--font-body)] text-sm font-medium uppercase tracking-wide text-black transition-colors duration-200 hover:text-nexis-green"
          >
            [{item.label}]
          </a>
        ))}
      </nav>

      {/* Mobile nav */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild className="md:hidden">
          <button aria-label="Open menu" className="p-2">
            <Menu size={24} className="text-black" />
          </button>
        </SheetTrigger>
        <SheetContent
          side="right"
          showCloseButton={false}
          className="w-full sm:max-w-full bg-black border-0 flex flex-col items-start justify-center px-12 gap-8"
        >
          <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
          <SheetClose asChild>
            <button
              className="absolute top-6 right-6 text-white hover:text-nexis-green transition-colors"
              aria-label="Close menu"
            >
              <X size={28} />
            </button>
          </SheetClose>
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="font-[family-name:var(--font-heading)] text-3xl font-bold uppercase text-white transition-colors duration-200 hover:text-nexis-green"
            >
              [{item.label}]
            </a>
          ))}
        </SheetContent>
      </Sheet>
    </header>
  );
}
