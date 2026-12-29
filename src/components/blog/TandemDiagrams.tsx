"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const LOOP_STAGES = [
  {
    id: "product",
    label: "Product",
    caption: "Prompt-to-hire framing, edge-state critique, and tight build specs.",
  },
  {
    id: "design",
    label: "Design",
    caption: "Token-based system, light/dark themes, and interaction choreography.",
  },
  {
    id: "frontend",
    label: "Frontend",
    caption: "Chat-first web workspace, structured agent cards, and mobile web flows.",
  },
  {
    id: "backend",
    label: "Backend & Billing",
    caption: "Structured UI-to-agent contracts, usage-based Stripe billing, and credit wallets.",
  },
  {
    id: "devops",
    label: "DevOps",
    caption: "Deployment pipelines, production hardening, and cross-team platform wiring.",
  },
  {
    id: "launch",
    label: "Launch & AEO",
    caption: "Public site, docs, llms.txt, structured metadata, release notes, and demos.",
  },
] as const;

export function BuilderLoopDiagram() {
  const [activeId, setActiveId] = useState<(typeof LOOP_STAGES)[number]["id"]>("design");
  const active = LOOP_STAGES.find((s) => s.id === activeId) ?? LOOP_STAGES[0];

  return (
    <figure className="diagram-block my-10 rounded-2xl border border-line bg-white p-5 shadow-[0_1px_0_rgba(20,32,74,0.04)] sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line/80 pb-3">
        <span className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.08em] text-muted">
          Continuous 0→1 Product Loop
        </span>
        <span className="font-mono text-[0.6875rem] text-faint">Hover or select a stage</span>
      </div>

      <div className="mt-4 rounded-xl border border-line/70 bg-paper bg-[radial-gradient(#dfe3ee_1px,transparent_1px)] p-3.5 [background-size:0.875rem_0.875rem] sm:p-4">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {LOOP_STAGES.map((stage, i) => {
            const selected = stage.id === activeId;
            return (
              <div key={stage.id} className="flex items-center gap-1.5 sm:gap-2">
                <motion.button
                  type="button"
                  onClick={() => setActiveId(stage.id)}
                  onMouseEnter={() => setActiveId(stage.id)}
                  aria-pressed={selected}
                  whileTap={{ scale: 0.97 }}
                  className={`cursor-pointer rounded-lg border px-2.5 py-1.5 text-[0.8125rem] font-medium transition-colors ${
                    selected
                      ? "border-ink bg-ink text-white shadow-[0_4px_12px_-4px_rgba(20,32,74,0.35)]"
                      : "border-line bg-white text-ink hover:border-sky/60 hover:text-ink"
                  }`}
                >
                  {stage.label}
                </motion.button>
                {i < LOOP_STAGES.length - 1 && (
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    className="shrink-0 text-faint"
                    aria-hidden
                  >
                    <path
                      d="M2.5 6h7M6.8 3.2L9.5 6 6.8 8.8"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-3.5 flex min-h-[2.75rem] items-center rounded-lg border border-line/80 bg-white px-3.5 py-2.5">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={active.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="text-[0.84375rem] leading-snug text-muted"
            >
              <span className="font-semibold text-ink">{active.label}:</span> {active.caption}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      <figcaption className="mt-3 flex items-center justify-between gap-2 font-mono text-[0.6875rem] text-faint">
        <span>Spec → Prototype → Implement → Verify → Iterate</span>
        <span>One continuous loop</span>
      </figcaption>
    </figure>
  );
}

const CHAT_POINTS = [
  { title: "Ambiguous intent", detail: "Start from natural-language goals instead of rigid forms." },
  { title: "Sourcing-first prompts", detail: "Explore candidates early before locking down a full setup." },
  { title: "Steering & iteration", detail: "Tighten criteria, redirect search, and refine tone inline." },
];

const UI_POINTS = [
  { title: "Agent cards", detail: "Interactive search plans, role drafts, and next actions." },
  { title: "Side-by-side comparison", detail: "Scan multiple candidates quickly without scrolling chat logs." },
  { title: "Evidence & persistent state", detail: "Inspect transcripts, rubrics, and history at any time." },
];

export function ChatVsUiDiagram() {
  const [focus, setFocus] = useState<"chat" | "ui" | null>(null);

  return (
    <figure className="diagram-block my-10 rounded-2xl border border-line bg-white p-5 shadow-[0_1px_0_rgba(20,32,74,0.04)] sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line/80 pb-3">
        <span className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.08em] text-muted">
          Splitting Conversation &amp; Structure
        </span>
        <span className="font-mono text-[0.6875rem] text-faint">Interaction architecture</span>
      </div>

      <div className="mt-4 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-[1fr_auto_1fr]">
        {/* Conversation Surface */}
        <div
          onMouseEnter={() => setFocus("chat")}
          onMouseLeave={() => setFocus(null)}
          className={`flex flex-col rounded-xl border p-4 transition-colors ${
            focus === "chat"
              ? "border-sky/60 bg-[#F4F8FF]"
              : "border-line bg-paper"
          }`}
        >
          <div className="flex items-center gap-2">
            <span className="grid h-6 w-6 place-items-center rounded-md bg-sky/15 text-[#2F7BFF]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
              </svg>
            </span>
            <div>
              <p className="text-sm font-semibold leading-tight text-ink">Conversation Surface</p>
              <p className="font-mono text-[0.65625rem] text-muted">Starting &amp; steering</p>
            </div>
          </div>

          <div className="mt-3.5 space-y-2.5">
            {CHAT_POINTS.map((pt) => (
              <div key={pt.title} className="rounded-lg border border-line/80 bg-white px-3 py-2">
                <p className="text-[0.8125rem] font-semibold leading-tight text-ink">{pt.title}</p>
                <p className="mt-0.5 text-[0.78125rem] leading-snug text-muted">{pt.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bridge */}
        <div className="flex flex-row items-center justify-center gap-2 py-1 sm:flex-col sm:px-1">
          <span className="h-px w-6 bg-line sm:h-6 sm:w-px" aria-hidden />
          <div className="flex flex-col items-center gap-1 rounded-full border border-sky/40 bg-[#F0F6FF] px-3 py-1.5 text-center shadow-[0_2px_10px_-4px_rgba(47,123,255,0.28)] sm:rounded-xl sm:px-2.5 sm:py-2.5">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#2F7BFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className="rotate-90 sm:rotate-0" aria-hidden>
              <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M3 12h18" />
            </svg>
            <span className="max-w-[9.5ch] font-mono text-[0.625rem] font-semibold leading-tight text-ink">
              Structured Agent Cards
            </span>
          </div>
          <span className="h-px w-6 bg-line sm:h-6 sm:w-px" aria-hidden />
        </div>

        {/* Structured UI Surface */}
        <div
          onMouseEnter={() => setFocus("ui")}
          onMouseLeave={() => setFocus(null)}
          className={`flex flex-col rounded-xl border p-4 transition-colors ${
            focus === "ui"
              ? "border-ink/40 bg-[#F5F6FB]"
              : "border-line bg-paper"
          }`}
        >
          <div className="flex items-center gap-2">
            <span className="grid h-6 w-6 place-items-center rounded-md bg-ink/10 text-ink">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <rect x="3" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="3" width="7" height="7" rx="1.5" />
                <rect x="3" y="14" width="7" height="7" rx="1.5" />
                <rect x="14" y="14" width="7" height="7" rx="1.5" />
              </svg>
            </span>
            <div>
              <p className="text-sm font-semibold leading-tight text-ink">Structured UI Surface</p>
              <p className="font-mono text-[0.65625rem] text-muted">Scanning &amp; inspecting</p>
            </div>
          </div>

          <div className="mt-3.5 space-y-2.5">
            {UI_POINTS.map((pt) => (
              <div key={pt.title} className="rounded-lg border border-line/80 bg-white px-3 py-2">
                <p className="text-[0.8125rem] font-semibold leading-tight text-ink">{pt.title}</p>
                <p className="mt-0.5 text-[0.78125rem] leading-snug text-muted">{pt.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <figcaption className="mt-3 font-mono text-[0.6875rem] text-faint">
        Chat handles intent and iteration; structured views carry evidence, comparisons, and durable state.
      </figcaption>
    </figure>
  );
}

const BRANCH_PREVIEWS = {
  advance: {
    badge: "Auto-Advance Preview",
    badgeClass: "bg-[#E9FAF4] text-[#0E7C5B] border-[#B8ECD9]",
    reason: "Meets configured must-have criteria above the team threshold.",
    evidence: "Linked rubric breakdown, matched qualifications, and source quotes logged for review, and reversible at any time.",
  },
  review: {
    badge: "Needs Review Preview",
    badgeClass: "bg-[#FEF6E7] text-[#9A5B06] border-[#F8DCAC]",
    reason: "Flagged for human check (insufficient evidence, incomplete interview, or manual review required).",
    evidence: "Underlying transcript excerpt and missing criteria surfaced side-by-side so a recruiter makes the call.",
  },
} as const;

export function AutonomyBoundaryDiagram() {
  const [branch, setBranch] = useState<"advance" | "review">("review");
  const preview = BRANCH_PREVIEWS[branch];

  return (
    <figure className="diagram-block my-10 rounded-2xl border border-line bg-white p-5 shadow-[0_1px_0_rgba(20,32,74,0.04)] sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line/80 pb-3">
        <span className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.08em] text-muted">
          Responsible Autonomy State Flow
        </span>
        <span className="font-mono text-[0.6875rem] text-faint">Click a branch to inspect</span>
      </div>

      <div className="mt-4 rounded-xl border border-line/70 bg-paper bg-[radial-gradient(#dfe3ee_1px,transparent_1px)] p-4 [background-size:0.875rem_0.875rem] sm:p-5">
        {/* Input Node */}
        <div className="mx-auto max-w-[18.75rem] rounded-xl border border-ink/20 bg-white px-4 py-2.5 text-center shadow-[0_2px_8px_-4px_rgba(20,32,74,0.12)]">
          <p className="text-[0.84375rem] font-semibold text-ink">AI Screening &amp; Scoring</p>
          <p className="mt-0.5 font-mono text-[0.65625rem] text-muted">Evaluates criteria &amp; collects evidence</p>
        </div>

        {/* Fork connector */}
        <div className="mx-auto flex h-7 max-w-[22.5rem] items-center justify-center" aria-hidden>
          <svg viewBox="0 0 320 28" className="h-full w-full text-faint" fill="none">
            <path d="M160 0v10M75 10h170M75 10v16M245 10v16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M71 22l4 5 4-5M241 22l4 5 4-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        {/* Two selectable branches */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setBranch("advance")}
            aria-pressed={branch === "advance"}
            className={`cursor-pointer rounded-xl border p-3.5 text-left transition-all ${
              branch === "advance"
                ? "border-[#12B886] bg-white shadow-[0_6px_18px_-10px_rgba(18,184,134,0.45)] ring-2 ring-[#12B886]/20"
                : "border-line bg-white/85 hover:border-[#12B886]/60"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <span className="text-[0.84375rem] font-semibold text-ink">Configurable Auto-Advance</span>
              <span className="rounded-full border border-[#B8ECD9] bg-[#E9FAF4] px-2 py-0.5 font-mono text-[0.625rem] font-medium text-[#0E7C5B]">
                Above threshold
              </span>
            </div>
            <p className="mt-1.5 text-[0.78125rem] leading-snug text-muted">
              Moves forward automatically with inspectable reasoning attached.
            </p>
          </button>

          <button
            type="button"
            onClick={() => setBranch("review")}
            aria-pressed={branch === "review"}
            className={`cursor-pointer rounded-xl border p-3.5 text-left transition-all ${
              branch === "review"
                ? "border-[#D97706] bg-white shadow-[0_6px_18px_-10px_rgba(217,119,6,0.4)] ring-2 ring-[#D97706]/20"
                : "border-line bg-white/85 hover:border-[#D97706]/60"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <span className="text-[0.84375rem] font-semibold text-ink">Needs Review</span>
              <span className="rounded-full border border-[#F8DCAC] bg-[#FEF6E7] px-2 py-0.5 font-mono text-[0.625rem] font-semibold text-[#9A5B06]">
                Zero auto-rejections
              </span>
            </div>
            <p className="mt-1.5 text-[0.78125rem] leading-snug text-muted">
              Insufficient evidence · Incomplete interview · Manual check
            </p>
          </button>
        </div>

        {/* Interactive generalized evidence preview */}
        <div className="mt-3 rounded-xl border border-line bg-white p-3.5">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={branch}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="space-y-1.5"
            >
              <span className={`inline-block rounded-full border px-2 py-0.5 font-mono text-[0.625rem] font-semibold ${preview.badgeClass}`}>
                {preview.badge}
              </span>
              <p className="text-[0.8125rem] leading-snug text-ink">
                <span className="font-semibold">Reason:</span> {preview.reason}
              </p>
              <p className="text-[0.78125rem] leading-snug text-muted">
                <span className="font-medium text-ink">Inspectable evidence:</span> {preview.evidence}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Converging connector */}
        <div className="mx-auto flex h-7 max-w-[22.5rem] items-center justify-center" aria-hidden>
          <svg viewBox="0 0 320 28" className="h-full w-full text-faint" fill="none">
            <path d="M75 0v12M245 0v12M75 12h170M160 12v14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M156 22l4 5 4-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        {/* Final Human Gate */}
        <div className="mx-auto max-w-[20rem] rounded-xl border border-ink bg-ink px-4 py-2.5 text-center text-white shadow-[0_6px_16px_-6px_rgba(20,32,74,0.35)]">
          <p className="text-[0.84375rem] font-semibold">Human Decision (Hire / Reject)</p>
          <p className="mt-0.5 font-mono text-[0.65625rem] text-white/70">Final accountability stays with a person</p>
        </div>

        {/* Spend Guardrail Pill */}
        <div className="mt-4 flex justify-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1 font-mono text-[0.6875rem] text-ink shadow-[0_1px_0_rgba(20,32,74,0.04)]">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#2F7BFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="M9 12l2 2 4-4" />
            </svg>
            Explicit user confirmation before any credit spend
          </span>
        </div>
      </div>
    </figure>
  );
}
