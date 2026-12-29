"use client";

import { motion } from "motion/react";
import { useStore } from "@/lib/store";

const COLORS = ["#FF5236", "#FFB81F", "#12B886", "#2F7BFF", "#8E6BFF", "#FF5FA2"];

/** Confetti that flies out from wherever a sign was clicked. */
export default function Burst() {
  const burst = useStore((s) => s.burst);
  const reduced = useStore((s) => s.reduced);
  if (!burst || reduced) return null;
  return (
    <div key={burst.key} className="pointer-events-none fixed left-0 top-0 z-50" style={{ transform: `translate(${burst.x}px, ${burst.y}px)` }} aria-hidden>
      <motion.span
        className="absolute -left-6 -top-6 h-12 w-12 rounded-full border-[3px] border-ink"
        initial={{ scale: 0.2, opacity: 0.9 }}
        animate={{ scale: 2.4, opacity: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      />
      {Array.from({ length: 14 }, (_, i) => {
        // Spread evenly, with a little variation so it does not look mechanical.
        const angle = (i / 14) * Math.PI * 2 + ((i * 37) % 10) / 14;
        const reach = 70 + ((i * 53) % 60);
        return (
          <motion.span
            key={i}
            className={`absolute -left-1.5 -top-1.5 h-3 w-3 ${i % 3 ? "rounded-full" : "rounded-[0.1875rem]"}`}
            style={{ backgroundColor: COLORS[i % COLORS.length] }}
            initial={{ x: 0, y: 0, scale: 0.4, rotate: 0, opacity: 1 }}
            animate={{ x: Math.cos(angle) * reach, y: Math.sin(angle) * reach + 50, scale: [0.4, 1.2, 0.6], rotate: 220 * (i % 2 ? 1 : -1), opacity: [1, 1, 0] }}
            transition={{ duration: 0.75, ease: [0.1, 0.7, 0.3, 1] }}
          />
        );
      })}
    </div>
  );
}
