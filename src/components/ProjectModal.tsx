"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ShieldAlert, Layers, Cpu, CheckCircle2, ArrowRight } from "lucide-react";
import type { Project } from "@/data/portfolio";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-end sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/50 backdrop-blur-[2px]"
          />

          {/* Responsive Bottom Sheet (Mobile) / Slide-over Drawer (Desktop) */}
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: "spring", damping: 32, stiffness: 320 }}
            className="relative z-10 flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-y-auto rounded-t-2xl border-t border-hairlineDark bg-surface shadow-2xl sm:h-full sm:max-h-none sm:rounded-none sm:border-l sm:border-t-0"
          >
            {/* Top Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-hairline bg-surface/95 px-5 py-3.5 backdrop-blur-md sm:px-8 sm:py-4">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                  {project.code}
                </span>
                <span className="text-hairlineDark">/</span>
                <span className="rounded-full border border-hairlineDark bg-canvas px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  {project.sector}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairlineDark bg-canvas text-ink transition-colors hover:bg-ink hover:text-surface"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 divide-y divide-hairline pb-4">
              {/* Header Info */}
              <div className="px-5 py-6 sm:px-8 sm:py-7">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                  <span>{project.period}</span>
                  <span className="rounded-full bg-ink px-3 py-0.5 text-[10px] text-surface">
                    {project.scaleBadge}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-3 font-display text-2xl font-bold uppercase leading-[1.05] tracking-tight text-ink sm:text-4xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1.5 font-mono text-[11px] text-muted sm:text-xs">
                  CLIENT: {project.client} · STATUS: {project.status}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ink/85 sm:text-base">
                  {project.summary}
                </p>
              </div>

              {/* System Architecture Pipeline */}
              <div className="bg-canvas px-5 py-5 sm:px-8 sm:py-6">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                  <Cpu className="h-3.5 w-3.5" />
                  <span>SYSTEM ARCHITECTURE FLOW</span>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[11px]">
                  <span className="border border-hairlineDark bg-surface px-3 py-1.5 text-ink">
                    Field I/O &amp; P&amp;IDs
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-muted" />
                  <span className="border border-hairlineDark bg-surface px-3 py-1.5 text-ink">
                    {project.platforms.find((p) => p.includes("PLC")) ?? "PLC / Telemetry"}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-muted" />
                  <span className="border border-hairlineDark bg-surface px-3 py-1.5 text-ink">
                    {project.protocols[0] ?? "OPC DA / OFS"}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-muted" />
                  <span className="border border-ink bg-ink px-3 py-1.5 text-surface">
                    {project.platforms[0]}
                  </span>
                </div>
                <p className="mt-3.5 text-xs leading-relaxed text-muted sm:text-sm">
                  {project.architectureNotes}
                </p>
              </div>

              {/* Engineering Deliverables */}
              <div className="px-6 py-6 sm:px-8">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                  <Layers className="h-3.5 w-3.5" />
                  <span>SCADA DELIVERABLES &amp; PLATFORMS</span>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {project.deliverables.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 border border-hairline bg-canvas px-3.5 py-2.5"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink" />
                      <span className="text-xs font-medium text-ink">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {[...project.platforms, ...project.protocols].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-hairlineDark bg-surface px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Execution Scope */}
              <div className="px-6 py-6 sm:px-8">
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                  ENGINEERING EXECUTION SCOPE
                </h4>
                <ul className="mt-3.5 space-y-3">
                  {project.engineeringHighlights.map((highlight, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm leading-relaxed text-ink/90"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-ink" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Confidentiality Notice (instead of fake live URL) */}
              <div className="bg-canvas px-6 py-5 sm:px-8">
                <div className="flex items-start gap-3 border border-hairlineDark bg-surface p-4">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
                  <div>
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink">
                      CRITICAL INFRASTRUCTURE CONFIDENTIALITY
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {project.confidentialityNotice}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
