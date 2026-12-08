"use client";

import React, { useState } from "react";
import { ArrowUpRight, Lock } from "lucide-react";
import { PORTFOLIO_DATA, type Project } from "@/data/portfolio";
import { ProjectModal } from "./ProjectModal";

type SectorFilter = "ALL" | "METRO RAIL" | "OIL & GAS" | "DEFENCE & IBMS";

export function SelectedWork() {
  const [filter, setFilter] = useState<SectorFilter>("ALL");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filteredProjects =
    filter === "ALL"
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((p) => p.sector === filter);

  return (
    <section id="work" className="border-b border-hairline bg-white py-14 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-10">
        {/* Section Header Row */}
        <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 sm:pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted sm:gap-3 sm:text-[11px] sm:tracking-[0.16em]">
              <span>01 / SELECTED WORK</span>
              <span className="text-hairlineDark">•</span>
              <span className="inline-flex items-center gap-1.5 text-subtle">
                <Lock className="h-3 w-3 shrink-0" />
                <span>70+ METRO STATIONS · OIL &amp; GAS · DEFENCE IBMS</span>
              </span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-[0.95] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              INDUSTRIAL CASE STUDIES
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              Click any project below to inspect system architecture, deliverables,
              and PLC–SCADA engineering scope.
            </p>
          </div>

          {/* Sector Filter Pills */}
          <div className="flex flex-wrap items-center gap-1 self-start rounded-full border border-hairlineDark bg-canvas p-1 sm:gap-1.5 sm:p-1.5 lg:self-auto">
            {(["ALL", "METRO RAIL", "OIL & GAS", "DEFENCE & IBMS"] as SectorFilter[]).map((tab) => {
              const isActive = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`rounded-full px-3.5 py-2 font-mono text-[10.5px] font-medium uppercase tracking-[0.1em] transition-colors sm:px-4 sm:py-1.5 sm:text-[11px] sm:tracking-[0.12em] ${
                    isActive
                      ? "bg-ink text-surface"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean, Breathable Case Study Cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-6 md:grid-cols-2">
          {filteredProjects.map((project, index) => {
            const isLastOdd =
              filteredProjects.length % 2 === 1 &&
              index === filteredProjects.length - 1;

            return (
              <article
                key={project.id}
                onClick={() => setActiveProject(project)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveProject(project);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Inspect ${project.title} architecture and deliverables`}
                className={`group flex cursor-pointer flex-col justify-between rounded-2xl border border-hairline bg-canvas/70 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:bg-surface hover:shadow-[0_12px_30px_rgba(17,17,17,0.06)] focus:outline-none focus-visible:ring-2 focus-visible:ring-ink sm:p-8 ${
                  isLastOdd ? "md:col-span-2" : ""
                }`}
              >
                <div>
                  {/* Minimal Top Line: Number, Sector, Timeline */}
                  <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-ink">
                        {project.code}
                      </span>
                      <span className="text-hairlineDark">/</span>
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted sm:text-[11px]">
                        {project.sector}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-muted sm:text-xs">
                      {project.period}
                    </span>
                  </div>

                  {/* Scale Highlight + Title */}
                  <div className="mt-5 sm:mt-6">
                    <span className="inline-block rounded-full border border-hairlineDark bg-white px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-ink sm:text-[11px]">
                      {project.scaleBadge}
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-bold uppercase leading-[1.1] tracking-tight text-ink sm:mt-3.5 sm:text-3xl">
                      {project.title}
                    </h3>
                  </div>

                  {/* Readable Summary */}
                  <p className="mt-3 line-clamp-3 max-w-2xl text-sm leading-relaxed text-muted sm:mt-3.5 sm:text-[15px]">
                    {project.summary}
                  </p>
                </div>

                {/* Clean Bottom Row */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4 sm:mt-8 sm:gap-4 sm:pt-5">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[10.5px] text-subtle sm:text-[11px]">
                    {project.platforms.slice(0, 2).map((platform, idx) => (
                      <React.Fragment key={platform}>
                        {idx > 0 && <span>·</span>}
                        <span>{platform}</span>
                      </React.Fragment>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink transition-transform group-hover:translate-x-1 sm:text-xs">
                    <span>VIEW DETAILS</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Interactive Case Study Drawer */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
