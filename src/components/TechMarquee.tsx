import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function TechMarquee() {
  const items = PORTFOLIO_DATA.marqueeStack;

  return (
    <section
      aria-label="Industrial Automation & SCADA Tech Stack"
      className="border-b border-ink bg-ink text-surface"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="marquee-wrapper relative overflow-hidden py-4 sm:py-5">
          {/* Subtle edge fade masks */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-ink to-transparent sm:w-20" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-ink to-transparent sm:w-20" />

          <div className="animate-marquee flex items-center">
            {[0, 1].map((dupIndex) => (
              <div
                key={dupIndex}
                aria-hidden={dupIndex === 1}
                className="flex shrink-0 items-center"
              >
                {items.map((tech, idx) => (
                  <div key={`${dupIndex}-${idx}`} className="flex items-center">
                    <span className="whitespace-nowrap px-5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-surface/90 sm:px-7 sm:text-[13px]">
                      {tech}
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-block h-1.5 w-1.5 rotate-45 border border-surface/40"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
