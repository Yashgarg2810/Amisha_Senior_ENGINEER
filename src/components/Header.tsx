"use client";

import React from "react";

const NAV_ITEMS = [
  { label: "WORK", href: "#work" },
  { label: "ABOUT", href: "#about" },
  { label: "AI", href: "#ai-assistant" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-3 py-2.5 sm:px-8 sm:py-3.5">
        {/* Left-aligned stacked brand/name */}
        <a
          href="#top"
          className="group flex shrink-0 flex-col font-mono text-[10px] font-semibold uppercase leading-[1.15] tracking-[0.1em] text-ink sm:text-[11px] sm:tracking-[0.14em]"
          aria-label="Amisha Gupta Home"
        >
          <span className="transition-opacity group-hover:opacity-70">AMISHA</span>
          <span className="transition-opacity group-hover:opacity-70">GUPTA</span>
        </a>

        {/* Centered pill navigation */}
        <nav
          aria-label="Primary Navigation"
          className="flex items-center gap-0.5 rounded-full border border-hairlineDark bg-surface px-1 py-0.5 shadow-[0_1px_0_rgba(17,17,17,0.03)] sm:gap-1 sm:px-1.5 sm:py-1"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="rounded-full px-2.5 py-1.5 font-mono text-[10px] font-medium tracking-[0.08em] text-muted transition-colors hover:bg-ink hover:text-surface active:bg-ink active:text-surface sm:px-4 sm:text-[11px] sm:tracking-[0.12em]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right-aligned solid black CONTACT button */}
        <a
          href="#contact"
          className="shrink-0 rounded-full bg-ink px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-surface transition-transform duration-150 hover:scale-[1.02] hover:bg-neutral-800 sm:px-5 sm:py-2 sm:text-[11px] sm:tracking-[0.12em]"
        >
          CONTACT
        </a>
      </div>
    </header>
  );
}
