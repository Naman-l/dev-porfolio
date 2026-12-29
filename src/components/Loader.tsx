"use client";

import { AnimatePresence, motion } from "motion/react";
import { useStore } from "@/lib/store";

const LIGHTS = ["#FF5236", "#FFB81F", "#12B886"];

/** A small signal waits on red while the page loads, then turns green to start the intro. */
export default function Loader() {
  const phase = useStore((s) => s.phase);
  const go = phase === "go";

  return (
    <AnimatePresence>
      {(phase === "loading" || go) && (
        <motion.div
          className="pointer-events-none fixed inset-0 z-50 grid place-items-center"
          exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.25 } }}
          role="status"
          aria-label="Loading"
        >
          <div className="flex flex-col items-center gap-5">
            <div className="flex flex-col gap-2 rounded-[1.375rem] bg-ink p-2.5">
              {LIGHTS.map((color, i) => {
                // Red while loading, then amber, then green.
                const lit = go ? i > 0 : i === 0;
                return (
                  <motion.span
                    key={color}
                    className="block h-7 w-7 rounded-full"
                    style={{ backgroundColor: color }}
                    initial={{ opacity: 0.16 }}
                    animate={
                      go
                        ? { opacity: i === 0 ? 0.16 : i === 1 ? [0.16, 1, 1, 0.16] : [0.16, 0.16, 1, 1], scale: i === 2 ? [1, 1, 1.25, 1] : 1 }
                        : { opacity: lit ? [1, 0.45, 1] : 0.16 }
                    }
                    transition={go ? { duration: 0.8, times: [0, 0.15, 0.5, 0.7] } : { duration: 1.1, repeat: Infinity }}
                  />
                );
              })}
            </div>
            <p className="font-dot text-[0.9375rem] font-black tracking-wide">{go ? "go" : "wait"}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
