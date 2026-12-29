"use client";

import { useEffect, useRef } from "react";
import { site } from "@/content/site";
import { ORDER, speed, useStore } from "@/lib/store";
import { DRAG, STEP, marks, signs } from "./scene/parts";

const CURSORS = [
  { color: "#FF5236", name: site.skills[0]?.label.toLowerCase() ?? "design" },
  { color: "#8E6BFF", name: site.skills[1]?.label.toLowerCase() ?? "code" },
];
const MAX = 16;
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * The intro's painting pass: two cursors drag selection boxes over the
 * line art, one sign at a time, and each sign turns to colour as its box closes.
 */
export default function PaintOverlay() {
  const phase = useStore((s) => s.phase);
  const root = useRef<HTMLDivElement>(null);
  const active = phase === "fill";

  useEffect(() => {
    if (!active || !root.current) return;
    const boxes = Array.from(root.current.querySelectorAll<HTMLElement>("[data-box]"));
    const cursors = Array.from(root.current.querySelectorAll<HTMLElement>("[data-cursor]"));
    let frame = 0;

    const tick = () => {
      const store = useStore.getState();
      const t = ORDER.indexOf(store.phase) === 3 ? (performance.now() - store.phaseAt) / 1000 / speed() : 99;
      boxes.forEach((el) => (el.style.opacity = "0"));

      for (const id in signs) {
        const order = signs[id].order;
        const mark = marks[id];
        const el = boxes[order];
        if (!mark || !el) continue;
        const local = t - order * STEP;
        if (local < 0 || local > DRAG + 0.3) continue;
        const p = ease(Math.min(1, local / DRAG));
        const w = mark.w * p;
        const h = mark.h * p;
        el.style.opacity = String(local > DRAG ? 1 - (local - DRAG) / 0.3 : 1);
        el.style.transform = `translate(${mark.x}px, ${mark.y}px)`;
        el.style.width = `${w}px`;
        el.style.height = `${h}px`;
        (el.lastElementChild as HTMLElement).textContent = `${Math.round(w)} × ${Math.round(h)}`;
        if (local <= DRAG) {
          const cursor = cursors[order % 2];
          cursor.style.opacity = "1";
          cursor.style.transform = `translate(${mark.x + w}px, ${mark.y + h}px)`;
        }
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active]);

  if (!active) return null;

  return (
    <div ref={root} className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden>
      {Array.from({ length: MAX }, (_, i) => (
        <div key={i} data-box className="absolute left-0 top-0 border-[1.5px] border-[#2F8BFF] opacity-0">
          {["-left-1 -top-1", "-right-1 -top-1", "-left-1 -bottom-1", "-right-1 -bottom-1"].map((corner) => (
            <span key={corner} className={`absolute h-[0.4375rem] w-[0.4375rem] border-[1.5px] border-[#2F8BFF] bg-white ${corner}`} />
          ))}
          <span className="absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap rounded bg-[#2F8BFF] px-1.5 py-px text-[0.6875rem] font-medium tabular-nums text-white" />
        </div>
      ))}
      {CURSORS.map((cursor) => (
        <div key={cursor.name} data-cursor className="absolute left-0 top-0 opacity-0 transition-transform duration-100 ease-out">
          <svg width="22" height="22" viewBox="0 0 22 22" className="-ml-[0.1875rem] -mt-[0.125rem]">
            <path d="M3 2l15 6.5-6.3 2.2L9.5 17z" fill={cursor.color} stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
          <span className="ml-3.5 block rounded-full px-2 py-0.5 text-[0.6875rem] font-semibold text-white" style={{ backgroundColor: cursor.color }}>
            {cursor.name}
          </span>
        </div>
      ))}
    </div>
  );
}
