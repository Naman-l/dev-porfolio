"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { sfx } from "@/lib/sound";
import { useStore } from "@/lib/store";

export type HatTag = {
  id: string;
  short: string;
  label: string;
  focusId: string;
  color: string;
  tint: string;
  lead?: boolean;
  line: string;
  keywords: string[];
  icon: ReactNode;
};

const HATS: HatTag[] = [
  {
    id: "ai",
    short: "AI & Systems",
    label: "AI & Systems",
    focusId: "skill:code",
    color: "#2F7BFF",
    tint: "rgba(47, 123, 255, 0.08)",
    line: "I build AI workflows that know when to act, when to pause for a human, and how to show their reasoning.",
    keywords: ["Agent Loops", "HITL Guardrails", "Eval Harnesses", "MCP & Tool Use", "Trace Diffing"],
    icon: (
      <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M10 2.5l1.6 4.1 4.1 1.6-4.1 1.6L10 14l-1.6-4.2-4.1-1.6 4.1-1.6L10 2.5z" />
        <path d="M15.5 13.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z" />
      </svg>
    ),
  },
  {
    id: "product",
    short: "Product",
    label: "Product",
    focusId: "skill:product",
    color: "#FF5FA2",
    tint: "rgba(255, 95, 162, 0.08)",
    line: "I figure out what is worth building first, define clean user flows, and carry products from zero to launch.",
    keywords: ["0→1 Strategy", "Prompt-to-Outcome UX", "Spec-Driven Velocity", "Rapid Prototyping", "Scoping"],
    icon: (
      <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <circle cx="10" cy="10" r="7" />
        <path d="M13 7l-1.8 4.2L7 13l1.8-4.2L13 7z" />
      </svg>
    ),
  },
  {
    id: "de",
    short: "Design Eng",
    label: "Design Engineer",
    focusId: "skill:design",
    color: "#8E6BFF",
    tint: "rgba(142, 107, 255, 0.09)",
    lead: true,
    line: "I turn rough ideas into interfaces people trust, owning everything from visual craft to production code.",
    keywords: ["Design Systems", "Interaction Craft", "Next.js & React", "3D & Canvas", "Mobile Web"],
    icon: (
      <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M12.5 3.5l4 4-8.5 8.5H4v-4l8.5-8.5z" />
        <path d="M10.5 5.5l4 4" />
      </svg>
    ),
  },
  {
    id: "growth",
    short: "Growth",
    label: "Growth & Launch",
    focusId: "blog",
    color: "#F59E0B",
    tint: "rgba(245, 158, 11, 0.09)",
    line: "I shape the public story around the product, from landing pages and clear docs to search, AI discoverability, and demos.",
    keywords: ["SEO & AEO", "llms.txt", "Launch Writing", "Product Demos", "Docs & Positioning"],
    icon: (
      <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M3.5 14.5l4.5-4.5 3 3 5.5-6" />
        <path d="M12.5 7h4v4" />
      </svg>
    ),
  },
  {
    id: "infra",
    short: "Infra",
    label: "Infrastructure",
    focusId: "work",
    color: "#12B886",
    tint: "rgba(18, 184, 134, 0.08)",
    line: "I wire up the unglamorous plumbing that keeps software alive, from billing and spend limits to smooth releases.",
    keywords: ["Stripe & Credit Ledgers", "Spend Guardrails", "Rate Limiting", "Postgres", "CI/CD & Cloud"],
    icon: (
      <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <rect x="3.5" y="4" width="13" height="4.5" rx="1.5" />
        <rect x="3.5" y="11.5" width="13" height="4.5" rx="1.5" />
        <circle cx="6.5" cy="6.25" r="0.6" fill="currentColor" />
        <circle cx="6.5" cy="13.75" r="0.6" fill="currentColor" />
      </svg>
    ),
  },
];

const EXTERNAL_FOCUS_TO_HAT: Record<string, string> = {
  work: "ai",
  blog: "growth",
  "skill:code": "ai",
  "skill:product": "product",
  "skill:design": "de",
};

export default function HatRack() {
  const focus = useStore((s) => s.focus);
  const [selectedId, setSelectedId] = useState<string>("ai");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Two-way sync: direct hover on a rack badge always wins; otherwise map external signpost/dock focus.
  const syncedId = hoveredId ?? (focus ? EXTERNAL_FOCUS_TO_HAT[focus] ?? null : null);
  const current =
    (syncedId && HATS.find((h) => h.id === syncedId)) ||
    HATS.find((h) => h.id === selectedId) ||
    HATS[0];

  const activate = (hat: HatTag, playSound = false) => {
    setSelectedId(hat.id);
    setHoveredId(hat.id);
    useStore.getState().setFocus(hat.focusId);
    if (playSound) sfx.pop();
  };

  const deactivate = (hat: HatTag) => {
    setHoveredId((cur) => (cur === hat.id ? null : cur));
    useStore.getState().blur(hat.focusId);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h2 className="text-[1.0625rem] font-bold tracking-[-0.02em] text-ink">Stack</h2>
        <span className="font-mono text-[0.6875rem] text-muted">High agency first</span>
      </div>

      {/* Physical studio rail + single-line sculpted 3D hanging badges */}
      <div className="relative pt-1">
        <div className="relative flex items-center">
          <span className="h-2 w-2 shrink-0 rounded-full border border-line bg-white shadow-xs" aria-hidden />
          <div className="h-[0.125rem] flex-1 bg-gradient-to-r from-line via-faint/60 to-line" aria-hidden />
          <span className="h-2 w-2 shrink-0 rounded-full border border-line bg-white shadow-xs" aria-hidden />
        </div>

        <div className="-mt-[0.125rem] flex flex-wrap items-start justify-between gap-1.5 sm:flex-nowrap">
          {HATS.map((hat) => {
            const isActive = current.id === hat.id;
            const dim = Boolean(syncedId) && !isActive;

            return (
              <motion.button
                key={hat.id}
                type="button"
                aria-pressed={isActive}
                onPointerEnter={() => activate(hat, true)}
                onPointerLeave={() => deactivate(hat)}
                onFocus={() => activate(hat, false)}
                onBlur={() => deactivate(hat)}
                onClick={() => activate(hat, true)}
                style={{ transformOrigin: "top center" }}
                animate={
                  isActive
                    ? { rotate: [0, -4, 2.5, -1, 0], y: 1.5 }
                    : { rotate: 0, y: 0 }
                }
                whileTap={{ scale: 0.96, y: 2.5 }}
                transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                className={`group flex flex-1 cursor-pointer flex-col items-center transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky ${
                  dim ? "opacity-45" : "opacity-100"
                }`}
              >
                {/* Hanging cord */}
                <span
                  className="h-2 w-[0.125rem] transition-colors"
                  style={{ backgroundColor: isActive ? hat.color : "var(--color-line)" }}
                  aria-hidden
                />
                {/* Sculpted 3D single-line enamel badge */}
                <span
                  className="inline-flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border-[1.5px] px-2.5 py-2 transition-all duration-200"
                  style={{
                    borderColor: isActive ? hat.color : `${hat.color}42`,
                    background: isActive
                      ? `linear-gradient(180deg, #FFFFFF 0%, ${hat.tint} 100%)`
                      : "linear-gradient(180deg, #FFFFFF 0%, #F9FAFD 100%)",
                    boxShadow: isActive
                      ? `inset 0 1px 0 rgba(255,255,255,0.95), inset 0 -1px 0 ${hat.color}24, 0 0.2rem 0 ${hat.color}3b, 0 0.65rem 1.15rem -0.55rem ${hat.color}70`
                      : `inset 0 1px 0 rgba(255,255,255,0.95), 0 0.14rem 0 ${hat.color}22, 0 0.35rem 0.65rem -0.45rem rgba(20,32,74,0.16)`,
                  }}
                >
                  <span style={{ color: hat.color }} className="transition-transform duration-200 group-hover:scale-110">
                    {hat.icon}
                  </span>
                  <span className="text-[0.75rem] font-semibold leading-none tracking-[-0.01em] text-ink">
                    {hat.short}
                  </span>
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Sculpted 3D studio detail card (full 4-sided colored rim, subtle dot-grid surface) */}
      <div
        className="relative overflow-hidden rounded-2xl border-[1.5px] bg-white px-4 py-3.5 transition-all duration-250"
        style={{
          borderColor: `${current.color}55`,
          backgroundImage: `radial-gradient(rgba(20, 32, 74, 0.045) 1px, transparent 1px), linear-gradient(180deg, #FFFFFF 0%, ${current.tint} 100%)`,
          backgroundSize: "0.75rem 0.75rem, 100% 100%",
          boxShadow: `inset 0 1px 0 rgba(255,255,255,0.95), inset 0 -1px 0 ${current.color}1c, 0 0.22rem 0 ${current.color}24, 0 0.9rem 1.75rem -1rem ${current.color}55`,
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="space-y-2.5"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span style={{ color: current.color }}>{current.icon}</span>
              <span className="text-[0.84375rem] font-semibold tracking-[-0.01em] text-ink">
                {current.label}
              </span>
              {current.lead && (
                <span
                  className="rounded-full border px-2 py-0.5 text-[0.65625rem] font-semibold leading-none"
                  style={{
                    color: current.color,
                    borderColor: `${current.color}38`,
                    backgroundColor: "#FFFFFF",
                  }}
                >
                  Primary craft
                </span>
              )}
            </div>

            <p className="text-[0.875rem] leading-[1.52] text-ink/90">{current.line}</p>

            <ul className="flex flex-wrap gap-1.5 pt-0.5">
              {current.keywords.map((kw, i) => (
                <motion.li
                  key={kw}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.025, duration: 0.16 }}
                  className="rounded-lg border bg-white px-2.5 py-1 text-[0.71875rem] font-medium text-ink/85"
                  style={{
                    borderColor: `${current.color}33`,
                    boxShadow: `0 0.1rem 0 ${current.color}1e`,
                  }}
                >
                  {kw}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
