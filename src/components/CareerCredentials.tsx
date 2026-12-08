import React from "react";
import { Award, Briefcase, GraduationCap, Check } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function CareerCredentials() {
  return (
    <section id="about" className="bg-white py-14 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-10">
        {/* Section Heading */}
        <div className="border-b border-hairline pb-8 sm:pb-10">
          <div className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
            03 / ABOUT &amp; CREDENTIALS
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-[0.95] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            CAREER TIMELINE &amp; CREDENTIALS
          </h2>
        </div>

        {/* Two-Column Editorial Layout with Clear Breathing Room */}
        <div className="mt-8 grid grid-cols-1 gap-10 sm:mt-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Summary, Education, Core Competencies */}
          <div className="space-y-10 lg:col-span-5">
            {/* Professional Summary */}
            <div>
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                EXECUTIVE SUMMARY
              </div>
              <p className="mt-4 text-base leading-relaxed text-ink">
                {PORTFOLIO_DATA.profile.summary}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {PORTFOLIO_DATA.profile.sectors.map((sector) => (
                  <span
                    key={sector}
                    className="rounded-full border border-hairlineDark bg-canvas px-3.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-ink"
                  >
                    {sector}
                  </span>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="border-t border-hairline pt-8">
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                <GraduationCap className="h-3.5 w-3.5 text-ink" />
                <span>EDUCATION</span>
              </div>

              <div className="mt-5 space-y-5">
                {PORTFOLIO_DATA.education.map((edu) => (
                  <div
                    key={edu.id}
                    className="border-l-2 border-hairlineDark pl-4 transition-colors hover:border-ink"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-sm font-bold uppercase tracking-wide text-ink">
                        {edu.institution}
                      </h3>
                      <span className="font-mono text-[11px] text-muted">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-ink/85">
                      {edu.credential}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-subtle">
                      {edu.location}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Competencies */}
            <div className="border-t border-hairline pt-8">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                CORE COMPETENCIES
              </div>
              <ul className="mt-4 space-y-2.5">
                {PORTFOLIO_DATA.coreCompetencies.map((comp) => (
                  <li
                    key={comp}
                    className="flex items-start gap-2.5 text-sm text-ink/90"
                  >
                    <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-ink" />
                    <span>{comp}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Languages */}
            <div className="rounded-xl border border-hairline bg-canvas p-5">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                LANGUAGES
              </div>
              <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-sm font-medium text-ink">
                {PORTFOLIO_DATA.profile.languages.map((lang) => (
                  <span key={lang}>{lang}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Experience, Certifications, Technical Skills */}
          <div className="space-y-12 lg:col-span-7">
            {/* Professional Experience */}
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                <Briefcase className="h-3.5 w-3.5 text-ink" />
                <span>PROFESSIONAL EXPERIENCE</span>
              </div>

              <div className="mt-5 space-y-6">
                {PORTFOLIO_DATA.experience.map((exp) => (
                  <div
                    key={exp.id}
                    className="rounded-2xl border border-hairlineDark bg-canvas p-5 sm:p-8"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-hairline pb-5">
                      <div>
                        <span className="inline-block rounded-full bg-ink px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-surface">
                          {exp.period}
                        </span>
                        <h3 className="mt-3 font-display text-2xl font-bold uppercase tracking-tight text-ink sm:text-3xl">
                          {exp.role}
                        </h3>
                        <p className="mt-1 text-sm font-semibold text-muted">
                          {exp.company}
                        </p>
                      </div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-subtle">
                        {exp.location}
                      </span>
                    </div>

                    <ul className="mt-5 space-y-3">
                      {exp.highlights.map((bullet, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-sm leading-relaxed text-ink/90"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* AVEVA Professional Certifications */}
            <div className="border-t border-hairline pt-8">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                  <Award className="h-3.5 w-3.5 text-ink" />
                  <span>PROFESSIONAL CERTIFICATIONS</span>
                </div>
                <span className="font-mono text-[11px] text-ink">
                  05 / AVEVA CERTIFIED
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {PORTFOLIO_DATA.certifications.map((cert, idx) => (
                  <div
                    key={cert.id}
                    className={`flex flex-col justify-between rounded-xl border border-hairline bg-canvas p-4 transition-colors hover:border-ink ${
                      idx === PORTFOLIO_DATA.certifications.length - 1
                        ? "sm:col-span-2"
                        : ""
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle">
                        {cert.issuer}
                      </span>
                      <span className="font-mono text-[10px] text-muted">
                        CERT-0{idx + 1}
                      </span>
                    </div>
                    <h4 className="mt-2 text-sm font-semibold leading-snug text-ink">
                      {cert.title}
                    </h4>
                    <p className="mt-1.5 font-mono text-[10px] text-muted">
                      {cert.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Categorized Technical Skills Matrix */}
            <div className="border-t border-hairline pt-8">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                TECHNICAL SKILLS MATRIX
              </div>
              <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {PORTFOLIO_DATA.skillGroups.map((group) => (
                  <div key={group.category} className="space-y-2.5">
                    <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink">
                      {group.category}
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-hairline bg-canvas px-2.5 py-1 font-mono text-[11px] text-muted"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
