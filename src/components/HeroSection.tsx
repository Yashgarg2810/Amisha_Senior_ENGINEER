"use client";

import React, { useState } from "react";
import { ArrowDown } from "lucide-react";
import { motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-hairline bg-canvas arch-grid-bg"
    >
      {/* Subtle low-opacity industrial SLD / P&ID blueprint vector accents */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]"
        viewBox="0 0 1440 760"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Main Busbar & SLD Feeder Lines */}
        <line x1="120" y1="130" x2="1320" y2="130" stroke="#111111" strokeWidth="1.2" />
        <line x1="120" y1="620" x2="1320" y2="620" stroke="#111111" strokeWidth="1" />
        <line x1="780" y1="40" x2="780" y2="720" stroke="#111111" strokeWidth="1" />
        <line x1="880" y1="130" x2="880" y2="540" stroke="#111111" strokeWidth="1" />
        <line x1="970" y1="130" x2="970" y2="480" stroke="#111111" strokeWidth="1" />

        {/* Breaker & Transformer SLD Symbols */}
        <rect x="866" y="180" width="28" height="28" stroke="#111111" strokeWidth="1.2" />
        <line x1="866" y1="180" x2="894" y2="208" stroke="#111111" strokeWidth="1" />
        <rect x="956" y="180" width="28" height="28" stroke="#111111" strokeWidth="1.2" />
        <circle cx="880" cy="290" r="22" stroke="#111111" strokeWidth="1.2" />
        <circle cx="880" cy="322" r="22" stroke="#111111" strokeWidth="1.2" />

        {/* Damper / Valve P&ID Symbol */}
        <polygon points="750,380 780,398 750,416" stroke="#111111" strokeWidth="1.1" />
        <polygon points="810,380 780,398 810,416" stroke="#111111" strokeWidth="1.1" />

        {/* Architectural Label Marks */}
        <text x="742" y="255" fill="#111111" fontSize="14" fontFamily="monospace">
          SLD // M580-BUS
        </text>
        <text x="735" y="455" fill="#111111" fontSize="12" fontFamily="monospace">
          TVS-DAMPER-01
        </text>
        <text x="898" y="120" fill="#111111" fontSize="12" fontFamily="monospace">
          OPC-DA / OFS TELEMETRY
        </text>
      </svg>

      {/* Architectural container with vertical hairline rails */}
      <div className="relative mx-auto max-w-[1440px] border-x border-hairline">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column: Typography, Status & Value Prop */}
          <div className="relative z-10 flex flex-col justify-between px-4 py-10 sm:px-10 sm:py-16 lg:col-span-7 lg:border-r lg:border-hairline lg:py-20">
            <div>
              {/* Status Badge */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-hairlineDark bg-surface px-3 py-1.5 sm:mb-8 sm:gap-2.5 sm:px-3.5"
              >
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
                </span>
                <span className="font-mono text-[9.5px] font-medium uppercase leading-snug tracking-[0.1em] text-ink sm:text-[11px] sm:tracking-[0.14em]">
                  {PORTFOLIO_DATA.profile.statusBadge}
                </span>
              </motion.div>

              {/* Stacked Display Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.05 }}
                className="font-display text-[clamp(3.4rem,13vw,8.75rem)] font-bold uppercase leading-[0.86] tracking-[-0.02em] text-ink"
              >
                <span className="block">{PORTFOLIO_DATA.profile.firstName}</span>
                <span className="block">{PORTFOLIO_DATA.profile.lastName}</span>
              </motion.h1>

              {/* Role & Concise Value Proposition */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12 }}
                className="mt-6 max-w-xl border-l-2 border-ink pl-3.5 sm:mt-10 sm:pl-5"
              >
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-muted sm:text-[11px] sm:tracking-[0.14em]">
                  {PORTFOLIO_DATA.profile.title}
                </p>
                <p className="mt-2 text-[15px] font-normal leading-relaxed text-ink sm:mt-2.5 sm:text-lg">
                  {PORTFOLIO_DATA.profile.heroHeadline}
                </p>
              </motion.div>
            </div>

            {/* CTA & Key Metrics Strip */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="mt-8 flex flex-col gap-6 pt-2 sm:mt-12 sm:flex-row sm:items-end sm:justify-between sm:gap-8 sm:pt-4"
            >
              <div className="flex items-center gap-3">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-surface transition-all hover:bg-neutral-800"
                >
                  VIEW WORK
                </a>
                <a
                  href="#work"
                  aria-label="Scroll to Selected Work"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairlineDark bg-surface text-ink transition-colors hover:border-ink hover:bg-ink hover:text-surface"
                >
                  <ArrowDown className="h-4 w-4" />
                </a>
              </div>

              <div className="grid grid-cols-3 gap-3 border-t border-hairline pt-4 sm:gap-5 sm:border-t-0 sm:pt-0">
                <div>
                  <div className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                    {PORTFOLIO_DATA.profile.experienceYears}
                  </div>
                  <div className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-muted sm:text-[10px] sm:tracking-[0.12em]">
                    Experience
                  </div>
                </div>
                <div>
                  <div className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                    70+
                  </div>
                  <div className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-muted sm:text-[10px] sm:tracking-[0.12em]">
                    Metro Stations
                  </div>
                </div>
                <div>
                  <div className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                    05
                  </div>
                  <div className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-muted sm:text-[10px] sm:tracking-[0.12em]">
                    AVEVA Certs
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Organic Offset-Masked Monochrome Portrait */}
          <div className="relative flex items-center justify-center border-t border-hairline px-4 py-10 sm:px-10 sm:py-12 lg:col-span-5 lg:border-t-0 lg:py-16">
            {/* Architectural crosshair frame lines */}
            <div className="pointer-events-none absolute inset-4 border border-hairline/70 sm:inset-6" />
            <div className="pointer-events-none absolute left-4 top-4 -translate-x-1/2 -translate-y-1/2 font-mono text-[10px] text-subtle sm:left-6 sm:top-6">
              +
            </div>
            <div className="pointer-events-none absolute right-4 top-4 -translate-y-1/2 translate-x-1/2 font-mono text-[10px] text-subtle sm:right-6 sm:top-6">
              +
            </div>
            <div className="pointer-events-none absolute bottom-4 left-4 -translate-x-1/2 translate-y-1/2 font-mono text-[10px] text-subtle sm:bottom-6 sm:left-6">
              +
            </div>
            <div className="pointer-events-none absolute bottom-4 right-4 translate-x-1/2 translate-y-1/2 font-mono text-[10px] text-subtle sm:bottom-6 sm:right-6">
              +
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="relative w-full max-w-[290px] sm:max-w-[340px] lg:-ml-16 lg:max-w-[390px] xl:-ml-20"
            >
              {/* Offset organic mask container */}
              <div className="portrait-organic-mask relative aspect-[4/4.6] w-full overflow-hidden border border-hairlineDark bg-neutral-200 shadow-[0_18px_40px_rgba(17,17,17,0.08)]">
                {!imgError ? (
                  <img
                    src={PORTFOLIO_DATA.profile.portraitPath}
                    alt="Amisha Gupta — Senior Project Engineer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top grayscale contrast-[1.08] brightness-[1.02] transition-transform duration-700 hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-neutral-200 p-8 text-center">
                    <span className="font-display text-5xl font-bold text-ink/80">AG</span>
                    <span className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                      public/images/amisha-hero.jpg
                    </span>
                  </div>
                )}

                {/* Subtle architectural overlay corner tag */}
                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full border border-white/30 bg-ink/85 px-3.5 py-1 backdrop-blur-sm">
                  <span className="whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.14em] text-surface">
                    BENGALURU · I2ST PVT. LTD.
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
