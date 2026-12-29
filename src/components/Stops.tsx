"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";
import { STOPS } from "@/lib/stops";
import { useStore } from "@/lib/store";
import { sfx } from "@/lib/sound";

const step = (by: number) => {
  const store = useStore.getState();
  const next = Math.min(STOPS.length - 1, Math.max(0, store.stop + by));
  if (next === store.stop) return;
  sfx.click();
  store.set({ stop: next });
};

/**
 * Phones only. The camera sits close on one sign at a time;
 * swipe sideways across the scene, or use the arrows, to move to the next sign.
 */
export default function Stops() {
  const stop = useStore((s) => s.stop);
  const ready = useStore((s) => s.phase === "ready");
  const active = useStore((s) => s.active);

  useEffect(() => {
    let start: { x: number; y: number; id: number } | null = null;
    const down = (e: PointerEvent) => {
      const store = useStore.getState();
      start = window.innerWidth < 900 && !store.active && store.phase === "ready" && (e.target as HTMLElement).tagName === "CANVAS" ? { x: e.clientX, y: e.clientY, id: e.pointerId } : null;
    };
    const up = (e: PointerEvent) => {
      if (!start || start.id !== e.pointerId) return;
      const dx = e.clientX - start.x;
      const dy = e.clientY - start.y;
      start = null;
      if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.2) step(dx < 0 ? 1 : -1);
    };
    const cancel = () => {
      start = null;
    };
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", cancel);
    return () => {
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", cancel);
    };
  }, []);

  if (!ready || active) return null;
  const now = STOPS[stop];
  const arrow = "pointer-events-auto grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white shadow-[0_1px_0_rgba(20,32,74,0.08),0_0_0_1px_rgba(20,32,74,0.06)] transition-[transform,opacity] active:scale-90 disabled:opacity-30";
  return (
    <motion.div
      className="pointer-events-none absolute inset-x-0 bottom-full bg-gradient-to-t from-paper via-paper/85 to-transparent px-4 pb-4 pt-10 min-[900px]:hidden"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.4 }}
    >
      <div className="flex items-center gap-3">
        <button type="button" aria-label="Previous sign" disabled={stop === 0} onClick={() => step(-1)} className={arrow}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M14.5 6l-6 6 6 6" />
          </svg>
        </button>
        <div className="relative h-[2.875rem] min-w-0 flex-1 text-center" aria-live="polite">
          <AnimatePresence initial={false}>
            <motion.div
              key={now.id}
              className="absolute inset-0"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ type: "spring", stiffness: 420, damping: 30 }}
            >
              <p className="truncate text-[1.1875rem] font-bold leading-tight tracking-[-0.02em]">{now.label}</p>
              <p className="truncate text-[0.84375rem] text-muted">{now.hint}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <button type="button" aria-label="Next sign" disabled={stop === STOPS.length - 1} onClick={() => step(1)} className={arrow}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M9.5 6l6 6-6 6" />
          </svg>
        </button>
      </div>
      <div className="mt-3 flex justify-center gap-1.5" aria-hidden>
        {STOPS.map((s, i) => (
          <span key={s.id} className={`h-1.5 rounded-full transition-all duration-300 ${i === stop ? "w-5 bg-ink" : "w-1.5 bg-faint/60"}`} />
        ))}
      </div>
    </motion.div>
  );
}
