"use client";

import Link from "next/link";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 md:px-12 gap-4">
        {/* Logo */}
        <Link
          href="#"
          className="text-xl font-bold tracking-tight text-foreground shrink-0"
        >
          MN<span className="text-accent">.</span>
        </Link>

        {/* Horizontal Navigation Links */}
        <nav className="flex items-center gap-4 sm:gap-6 md:gap-8 overflow-x-auto no-scrollbar">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="whitespace-nowrap shrink-0 text-xs sm:text-sm font-medium text-muted hover:text-foreground transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}