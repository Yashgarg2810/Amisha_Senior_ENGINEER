"use client";

import React, { useState, useRef, useEffect } from "react";
import { Terminal, CornerDownLeft, RotateCcw } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { evaluateCliQuery, type CliResponse } from "@/lib/cliEngine";

interface TerminalEntry {
  id: number;
  response: CliResponse;
}

const INITIAL_ENTRIES: TerminalEntry[] = [
  {
    id: 1,
    response: evaluateCliQuery("query --scope metro-rail"),
  },
];

export function ScadaCliTerminal() {
  const [entries, setEntries] = useState<TerminalEntry[]>(INITIAL_ENTRIES);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(2);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [entries]);

  const executeCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    if (trimmed.toLowerCase() === "clear") {
      setEntries([]);
      setInput("");
      return;
    }

    const response = evaluateCliQuery(trimmed);
    setEntries((prev) => [...prev, { id: nextId.current++, response }]);
    setInput("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(input);
  };

  return (
    <section
      id="ai-assistant"
      className="border-b border-hairline bg-[#EFEFED] py-14 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Intro & Preset Prompts */}
          <div className="lg:col-span-5">
            <div className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
              02 / ASK MY AI ASSISTANT
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-[0.95] tracking-tight text-ink sm:text-5xl">
              AMISHA-SCADA-CLI
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:mt-4 sm:text-base">
              Query Amisha&apos;s verified engineering background directly from the
              local portfolio knowledge base — Metro Rail station scale, AVEVA &amp;
              Modicon M580 architecture, certifications, or I2ST tenure.
            </p>

            {/* Clickable Preset Prompt Buttons */}
            <div className="mt-6 sm:mt-8">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-subtle">
                QUICK QUERIES
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {PORTFOLIO_DATA.cliPresets.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => executeCommand(preset.command)}
                    className="rounded-full border border-hairlineDark bg-white px-3.5 py-2 font-mono text-[11px] text-ink transition-colors hover:border-ink hover:bg-ink hover:text-surface sm:px-4"
                  >
                    {preset.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => executeCommand("help")}
                  className="rounded-full border border-hairlineDark bg-transparent px-3.5 py-2 font-mono text-[11px] text-muted transition-colors hover:border-ink hover:text-ink sm:px-4"
                >
                  help
                </button>
              </div>
            </div>

            <div className="mt-6 border-t border-hairlineDark/60 pt-4 font-mono text-[10.5px] text-muted sm:mt-8 sm:text-[11px]">
              LOCAL PORTFOLIO ENGINE · ZERO EXTERNAL API CALLS
            </div>
          </div>

          {/* Right Interactive Terminal Panel */}
          <div className="lg:col-span-7">
            <div className="flex h-[400px] flex-col overflow-hidden rounded-2xl border border-ink bg-[#111111] text-[#FAFAFA] shadow-[0_20px_50px_rgba(17,17,17,0.16)] sm:h-[460px]">
              {/* Terminal Chrome Header */}
              <div className="flex items-center justify-between border-b border-white/15 bg-[#181818] px-4 py-3 sm:px-5">
                <div className="flex items-center gap-2">
                  <Terminal className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="font-mono text-[10.5px] font-medium tracking-[0.06em] text-neutral-200 sm:text-[11px] sm:tracking-[0.08em]">
                    amisha-scada-cli — zsh
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setEntries(INITIAL_ENTRIES)}
                    className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] text-neutral-400 transition-colors hover:text-white"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>RESET</span>
                  </button>
                  <div className="hidden items-center gap-1.5 sm:flex">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                </div>
              </div>

              {/* Output Buffer */}
              <div
                ref={scrollRef}
                className="flex-1 space-y-5 overflow-y-auto p-4 font-mono text-[11.5px] leading-relaxed sm:p-5 sm:text-xs"
              >
                {entries.length === 0 ? (
                  <div className="text-neutral-500">
                    Terminal cleared. Type <span className="text-white">help</span> or
                    click a quick query button.
                  </div>
                ) : (
                  entries.map((entry) => (
                    <div key={entry.id} className="space-y-2">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-emerald-400">
                        <span className="select-none text-neutral-500">
                          amisha@i2st:~$
                        </span>
                        <span className="break-all text-white">{entry.response.command}</span>
                      </div>

                      <div className="border-l border-white/20 pl-3 sm:pl-3.5">
                        <div className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-neutral-300 sm:text-[11px] sm:tracking-[0.12em]">
                          {entry.response.heading}
                        </div>
                        <div className="mt-1.5 space-y-1 text-neutral-300">
                          {entry.response.lines.map((line, i) => (
                            <p key={i} className="whitespace-pre-wrap break-words">
                              {line}
                            </p>
                          ))}
                        </div>
                        {entry.response.tags && entry.response.tags.length > 0 && (
                          <div className="mt-2.5 flex flex-wrap gap-1.5">
                            {entry.response.tags.map((tag) => (
                              <span
                                key={tag}
                                className="border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] text-neutral-300"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Command Input Bar (16px on mobile to prevent iOS auto-zoom) */}
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2 border-t border-white/15 bg-[#161616] px-4 py-3 sm:px-5 sm:py-3.5"
              >
                <span className="select-none font-mono text-xs text-emerald-400">
                  &gt;
                </span>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about Metro Rail, M580, certs..."
                  aria-label="Ask Amisha SCADA CLI"
                  className="w-full bg-transparent font-mono text-base text-white placeholder:text-xs placeholder:text-neutral-500 focus:outline-none sm:text-xs"
                />
                <button
                  type="submit"
                  aria-label="Run command"
                  className="inline-flex shrink-0 items-center gap-1 rounded bg-white/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-white transition-colors hover:bg-white hover:text-ink"
                >
                  <span>RUN</span>
                  <CornerDownLeft className="h-3 w-3" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
