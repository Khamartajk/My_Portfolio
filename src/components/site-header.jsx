"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Code2 } from "lucide-react";
import ThemeToggle from "./theme-toggle";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "YouTube", href: "#youtube" },
  { label: "Contact", href: "#contact" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 text-foreground shadow-sm backdrop-blur-xl transition-colors duration-200">
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        {/* Brand */}
        <Link
          href="#home"
          className="group flex items-center gap-2.5"
          aria-label="TechWithQamartaj home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#00C6A7]/15 text-[#00C6A7] transition group-hover:bg-[#00C6A7]/25">
            <Code2 size={21} />
          </span>

          <span className="text-lg font-bold tracking-tight sm:text-xl">
            TechWith
            <span className="text-[#00C6A7]">Qamartaj</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition hover:text-[#00C6A7]"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Header Actions */}
        <div className="flex items-center gap-2">
          {/* Reusable Dark / Light Theme Toggle */}
          <ThemeToggle />

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((previous) => !previous)}
            aria-label={
              isMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isMenuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-foreground transition hover:border-[#00C6A7]/50 hover:bg-surface-secondary hover:text-[#00C6A7] md:hidden"
          >
            {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="border-t border-border bg-background px-4 py-3 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-muted-foreground transition hover:bg-surface-secondary hover:text-[#00C6A7]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
