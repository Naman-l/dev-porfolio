"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { hats as HAT_DATA, type Hat } from "@/content/site";
import { sfx } from "@/lib/sound";
import { useStore } from "@/lib/store";

export type HatTag = Hat & {
  icon: (active: boolean) => ReactNode;
};

/** Chunky, filled toy-block glyphs matching the 3D signpost & CrayonDock weight. */
const HAT_ICONS: Record<string, (active: boolean) => ReactNode> = {
  ai: (active) => (
    <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 shrink-0" fill="none" aria-hidden>
      <path
        d="M9.2 2.2l1.8 4.4 4.4 1.8-4.4 1.8-1.8 4.4-1.8-4.4-4.4-1.8 4.4-1.8 1.8-4.4z"
        fill="currentColor"
      />
      <circle cx="15.4" cy="14.6" r="2.2" fill={active ? "#FFD23F" : "currentColor"} opacity={active ? 1 : 0.72} />
    </svg>
  ),
  product: (active) => (
    <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 shrink-0" fill="none" aria-hidden>
      <path
        d="M10 2.2c-2.6 2.1-4 5.5-4 9.2l1.8 2.2h4.4l1.8-2.2c0-3.7-1.4-7.1-4-9.2z"
        fill="currentColor"
      />
      <path d="M6 12.2l-2.6 2.5.7-3.8L6 12.2zM14 12.2l2.6 2.5-.7-3.8L14 12.2z" fill="currentColor" opacity="0.82" />
      <circle cx="10" cy="8.7" r="1.55" fill={active ? "#14204A" : "#FFFFFF"} />
      <path d="M8.5 14.3L10 17.8l1.5-3.5h-3z" fill={active ? "#FFD23F" : "currentColor"} opacity={active ? 1 : 0.75} />
    </svg>
  ),
  infra: (active) => (
    <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 shrink-0" fill="none" aria-hidden>
      <rect x="2.5" y="3" width="15" height="6" rx="2.2" fill="currentColor" />
      <rect x="2.5" y="11" width="15" height="6" rx="2.2" fill="currentColor" />
      <circle cx="6.2" cy="6" r="1.2" fill={active ? "#5CF2C8" : "#FFFFFF"} />
      <circle cx="6.2" cy="14" r="1.2" fill={active ? "#FFD23F" : "#FFFFFF"} />
      <rect x="9.5" y="5.1" width="5.2" height="1.8" rx="0.9" fill={active ? "rgba(20,32,74,0.38)" : "#FFFFFF"} opacity={active ? 1 : 0.85} />
      <rect x="9.5" y="13.1" width="5.2" height="1.8" rx="0.9" fill={active ? "rgba(20,32,74,0.38)" : "#FFFFFF"} opacity={active ? 1 : 0.85} />
    </svg>
  ),
  de: (active) => (
    <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 shrink-0" fill="none" aria-hidden>
      <path
        d="M10 2.5C5.6 2.5 2.3 5.7 2.3 9.7c0 3.9 3.3 7.3 7.2 7.3 1.5 0 2.4-.9 2.4-1.9 0-.7-.3-1.1-.3-1.6 0-.8.6-1.3 1.5-1.3h1.6c1.9 0 3.2-1.3 3.2-3.2 0-3.7-3.4-6.5-7.9-6.5z"
        fill="currentColor"
      />
      <circle cx="6.8" cy="8.2" r="1.35" fill={active ? "#FF5236" : "#FFFFFF"} />
      <circle cx="10.4" cy="6.2" r="1.3" fill={active ? "#FFD23F" : "#FFFFFF"} />
      <circle cx="13.9" cy="8.4" r="1.25" fill={active ? "#5CF2C8" : "#FFFFFF"} />
      <circle cx="7.4" cy="12.2" r="1.25" fill={active ? "#14204A" : "#FFFFFF"} opacity={active ? 0.55 : 0.9} />
    </svg>
  ),
  growth: (active) => (
    <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 shrink-0" fill="none" aria-hidden>
      <rect x="2.6" y="11.2" width="3.8" height="6" rx="1.2" fill="currentColor" opacity="0.65" />
      <rect x="8.1" y="7.8" width="3.8" height="9.4" rx="1.2" fill="currentColor" opacity="0.85" />
      <rect x="13.6" y="3.5" width="3.8" height="13.7" rx="1.2" fill={active ? "#14204A" : "currentColor"} opacity={active ? 0.28 : 1} />
      {active && <rect x="13.6" y="3.5" width="3.8" height="13.7" rx="1.2" fill="currentColor" />}
      <circle cx="15.5" cy="5.6" r="1.15" fill={active ? "#14204A" : "#FFFFFF"} opacity={active ? 0.6 : 0.9} />
    </svg>
  ),
};

const HATS: HatTag[] = HAT_DATA.map((hat) => ({
  ...hat,
  icon: HAT_ICONS[hat.id],
}));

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

  // Two-way sync: direct hover on a block always wins; otherwise map external signpost/dock focus.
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
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <h2 className="text-[1.0625rem] font-bold tracking-[-0.02em] text-ink">Stack</h2>
        <span className="inline-flex items-center gap-1.5 rounded-md border-[1.5px] border-ink bg-coin px-2 py-0.5 font-dot text-[0.6875rem] font-black uppercase leading-none text-ink shadow-[0_2px_0_#14204A]">
          High agency first
        </span>
      </div>

      {/* Molded 3D street-sign selector blocks */}
      <div
        role="tablist"
        aria-label="Core engineering and product stack"
        className="flex flex-wrap items-stretch gap-2 sm:flex-nowrap"
      >
        {HATS.map((hat) => {
          const isActive = current.id === hat.id;

          return (
            <motion.button
              key={hat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onPointerEnter={() => activate(hat, true)}
              onPointerLeave={() => deactivate(hat)}
              onFocus={() => activate(hat, false)}
              onBlur={() => deactivate(hat)}
              onClick={() => activate(hat, true)}
              animate={isActive ? { y: 2 } : { y: 0 }}
              whileHover={isActive ? { y: 1.5 } : { y: -1.5 }}
              whileTap={{ y: 4 }}
              transition={{ type: "spring", stiffness: 520, damping: 28 }}
              style={
                isActive
                  ? {
                      background: `linear-gradient(180deg, ${hat.color} 0%, ${hat.color} 78%, ${hat.shade} 165%)`,
                      borderColor: "#14204A",
                      boxShadow: `inset 0 2px 0 rgba(255,255,255,0.34), 0 3px 0 #14204A, 0 10px 18px -8px ${hat.color}99`,
                    }
                  : {
                      background: "linear-gradient(180deg, #FFFFFF 0%, #F4F6FB 100%)",
                      borderColor: "#CBD3E6",
                      boxShadow:
                        "inset 0 2px 0 #FFFFFF, 0 4px 0 #C5CEE3, 0 8px 14px -8px rgba(20,32,74,0.22)",
                    }
              }
              className={`group flex flex-auto cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border-2 px-2.5 py-2 text-[0.75rem] font-bold leading-none tracking-[-0.015em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                isActive ? "text-white" : "text-ink hover:border-ink/45"
              }`}
            >
              <span
                style={{ color: isActive ? "#FFFFFF" : hat.color }}
                className="transition-transform duration-150 group-hover:scale-110"
              >
                {hat.icon(isActive)}
              </span>
              <span>{hat.short}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Stamped 3D enamel plaque matching the signpost & die-cut sticker language */}
      <div
        role="tabpanel"
        className="relative overflow-hidden rounded-[1.25rem] border-2 border-ink bg-white"
        style={{
          boxShadow: "0 5px 0 #14204A, 0 16px 30px -14px rgba(20, 32, 74, 0.28)",
        }}
      >
        {/* Solid street-sign header strip */}
        <div
          className="flex items-center justify-between gap-3 border-b-2 border-ink px-4 py-2.5 transition-colors duration-200"
          style={{
            backgroundColor: current.color,
            boxShadow: `inset 0 2px 0 rgba(255,255,255,0.3), inset 0 -2px 0 ${current.shade}55`,
          }}
        >
          <div className="flex items-center gap-2 text-white">
            <span className="grid h-6 w-6 place-items-center rounded-lg bg-ink/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]">
              {current.icon(true)}
            </span>
            <span className="text-[0.875rem] font-extrabold tracking-[-0.02em]">
              {current.label}
            </span>
          </div>
        </div>

        {/* Crisp studio dot-grid paper face */}
        <div
          className="px-4 py-3.5"
          style={{
            backgroundImage: "radial-gradient(rgba(20, 32, 74, 0.08) 1px, transparent 1px)",
            backgroundSize: "0.875rem 0.875rem",
          }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.14, ease: "easeOut" }}
              className="space-y-3"
            >
              <p className="text-[0.90625rem] font-medium leading-[1.52] text-ink">
                {current.line}
              </p>

              <ul className="flex flex-wrap gap-1.5">
                {current.keywords.map((kw, i) => (
                  <motion.li
                    key={kw}
                    initial={{ opacity: 0, y: 4, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: i * 0.025, type: "spring", stiffness: 460, damping: 26 }}
                    className="inline-flex items-center gap-1.5 rounded-lg border-[1.5px] border-ink/20 bg-white px-2.5 py-1 text-[0.75rem] font-semibold text-ink shadow-[0_2px_0_rgba(20,32,74,0.14)] transition-transform duration-150 hover:-translate-y-0.5 hover:border-ink hover:shadow-[0_3px_0_#14204A]"
                  >
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: current.color }}
                      aria-hidden
                    />
                    {kw}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
