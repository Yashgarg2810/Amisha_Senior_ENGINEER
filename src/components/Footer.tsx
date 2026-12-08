"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Copy,
  Check,
  MapPin,
  Mail,
  Phone,
  X,
  ExternalLink,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function Footer() {
  const [copied, setCopied] = useState(false);
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [subject, setSubject] = useState("SCADA & Automation Opportunity");
  const [message, setMessage] = useState("");
  const [modalCopied, setModalCopied] = useState(false);

  useEffect(() => {
    if (!emailModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setEmailModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [emailModalOpen]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setEmailModalOpen(true);
    }
  };

  const buildBody = () => {
    const greeting = senderName.trim()
      ? `Hi Amisha,\n\nMy name is ${senderName.trim()}.\n\n`
      : "Hi Amisha,\n\n";
    return `${greeting}${message.trim() || "I would like to connect regarding a SCADA & Industrial Automation opportunity."}`;
  };

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PORTFOLIO_DATA.contact.email
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildBody())}`;

  const mailtoUrl = `mailto:${PORTFOLIO_DATA.contact.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(buildBody())}`;

  const handleCopyFullEmail = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${PORTFOLIO_DATA.contact.email}\nSubject: ${subject}\n\n${buildBody()}`
      );
      setModalCopied(true);
      setTimeout(() => setModalCopied(false), 2500);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <footer id="contact" className="bg-[#111111] text-[#FAFAFA]">
      <div className="mx-auto max-w-[1440px]">
        {/* Top Availability & Heading */}
        <div className="border-b border-white/15 px-4 py-14 sm:px-10 sm:py-24">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1.5 sm:gap-2.5 sm:px-3.5">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-[9.5px] font-medium uppercase tracking-[0.1em] text-neutral-200 sm:text-[10px] sm:tracking-[0.14em]">
              {PORTFOLIO_DATA.contact.availability}
            </span>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-8 sm:mt-7 lg:flex-row lg:items-end">
            <h2 className="font-display text-[clamp(2.75rem,11vw,6.75rem)] font-bold uppercase leading-[0.88] tracking-[-0.02em] text-white">
              LET&apos;S WORK
              <br />
              TOGETHER
            </h2>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={() => setEmailModalOpen(true)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-transform hover:scale-[1.02] hover:bg-neutral-200 sm:w-auto"
              >
                <span>SEND EMAIL</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-transparent px-5 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-white transition-colors hover:border-white hover:bg-white/10 sm:w-auto"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>COPIED EMAIL</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>COPY EMAIL</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 divide-y divide-white/15 border-b border-white/15 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          <button
            type="button"
            onClick={() => setEmailModalOpen(true)}
            className="group flex flex-col justify-between p-6 text-left transition-colors hover:bg-white/[0.04] sm:border-b sm:border-r sm:border-white/15 lg:border-b-0"
          >
            <div className="flex w-full items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400">
              <span>EMAIL</span>
              <Mail className="h-3.5 w-3.5" />
            </div>
            <div className="mt-4 break-all text-sm font-semibold text-white group-hover:underline">
              {PORTFOLIO_DATA.contact.email}
            </div>
          </button>

          <a
            href={PORTFOLIO_DATA.contact.phoneHref}
            className="group flex flex-col justify-between p-6 transition-colors hover:bg-white/[0.04] sm:border-b sm:border-white/15 lg:border-b-0 lg:border-r"
          >
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400">
              <span>PHONE</span>
              <Phone className="h-3.5 w-3.5" />
            </div>
            <div className="mt-4 text-sm font-semibold text-white group-hover:underline">
              {PORTFOLIO_DATA.contact.phone}
            </div>
          </a>

          <a
            href={PORTFOLIO_DATA.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between p-6 transition-colors hover:bg-white/[0.04] sm:border-r sm:border-white/15"
          >
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400">
              <span>LINKEDIN</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>
            <div className="mt-4 text-sm font-semibold text-white group-hover:underline">
              Amisha Gupta — Profile
            </div>
          </a>

          <div className="flex flex-col justify-between p-6">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400">
              <span>LOCATION</span>
              <MapPin className="h-3.5 w-3.5" />
            </div>
            <div className="mt-4 text-sm font-semibold text-white">
              {PORTFOLIO_DATA.contact.location}
            </div>
          </div>
        </div>

        {/* Core Stack Summary & Copyright */}
        <div className="flex flex-col justify-between gap-4 px-6 py-6 sm:flex-row sm:items-center sm:px-10">
          <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-neutral-400">
            CORE STACK: AVEVA SYSTEM PLATFORM · PLANT SCADA · MODICON M580/M340 · OPC UA/DA/OFS · SQL/SSRS
          </div>
          <div className="flex items-center gap-6 font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-400">
            <span>© {new Date().getFullYear()} AMISHA GUPTA</span>
            <a href="#top" className="text-white hover:underline">
              TOP ↑
            </a>
          </div>
        </div>
      </div>

      {/* Interactive Send Email Modal (Works with Gmail Web, Default Mail App, or Copy) */}
      <AnimatePresence>
        {emailModalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="send-email-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setEmailModalOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.18 }}
              className="relative z-10 max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-2xl border border-hairlineDark bg-surface p-5 text-ink shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    DIRECT CONTACT
                  </div>
                  <h3
                    id="send-email-modal-title"
                    className="mt-1 font-display text-2xl font-bold uppercase tracking-tight text-ink"
                  >
                    EMAIL AMISHA GUPTA
                  </h3>
                  <p className="mt-0.5 break-all font-mono text-xs text-muted">
                    To: {PORTFOLIO_DATA.contact.email}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setEmailModalOpen(false)}
                  aria-label="Close email modal"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-hairlineDark bg-canvas text-ink transition-colors hover:bg-ink hover:text-surface"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted"
                  >
                    YOUR NAME
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Rajesh Sharma"
                    className="mt-1.5 w-full rounded-lg border border-hairlineDark bg-white px-3.5 py-2.5 text-base text-ink placeholder:text-subtle focus:border-ink focus:outline-none sm:text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted"
                  >
                    SUBJECT
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-hairlineDark bg-white px-3.5 py-2.5 text-base text-ink focus:border-ink focus:outline-none sm:text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted"
                  >
                    MESSAGE
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message or role details..."
                    className="mt-1.5 w-full resize-none rounded-lg border border-hairlineDark bg-white px-3.5 py-2.5 text-base text-ink placeholder:text-subtle focus:border-ink focus:outline-none sm:text-sm"
                  />
                </div>
              </div>

              {/* Action Buttons that actually work across browsers/OS */}
              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={gmailComposeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.12em] text-surface transition-colors hover:bg-neutral-800"
                >
                  <span>OPEN IN GMAIL</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <a
                  href={mailtoUrl}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-hairlineDark bg-white px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>MAIL APP</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyFullEmail}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-hairlineDark bg-canvas px-4 py-3 font-mono text-xs font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink"
                >
                  {modalCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span>COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>COPY</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </footer>
  );
}
