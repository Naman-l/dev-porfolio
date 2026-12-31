"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useEffect } from "react";
import { site } from "@/content/site";
import { useStore } from "@/lib/store";

function labelFor(id: string | null, active: string | null) {
  if (!id) return null;
  if (id === "work") return active ? "Back to the signpost" : "See projects";
  if (id === "blog") return "Read the blog";
  if (id === "hi") return "Write to me";
  if (id.startsWith("social:")) return `Open ${site.socials.find((s) => `social:${s.key}` === id)?.label ?? "profile"}`;
  return null;
}

/** A small label that trails the mouse while it is on a sign you can click, saying what the click does. */
export default function CursorPill() {
  const hot = useStore((s) => s.hot);
  const active = useStore((s) => s.active);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 32, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 500, damping: 32, mass: 0.6 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [x, y]);

  const label = labelFor(hot, active);
  return (
    <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-40" style={{ x: sx, y: sy }}>
      <AnimatePresence>
        {label && (
          <motion.span
            key={label}
            className="absolute left-4 top-5 whitespace-nowrap rounded-full bg-[#141518] px-3 py-1.5 text-[0.8125rem] font-medium text-white shadow-[0_8px_20px_-8px_rgba(0,0,0,0.55)]"
            style={{ originX: 0, originY: 0 }}
            initial={{ scale: 0.3, opacity: 0, rotate: -12 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0.3, opacity: 0, transition: { duration: 0.12 } }}
            transition={{ type: "spring", stiffness: 520, damping: 26 }}
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
