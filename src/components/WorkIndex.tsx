"use client";

import { motion } from "motion/react";
import { projects } from "@/content/site";
import { useStore } from "@/lib/store";
import { sfx } from "@/lib/sound";

/** The list of projects beside the signpost. It follows the scroll, and a click jumps to a project. */
export default function WorkIndex() {
  const section = useStore((s) => s.section);
  const items = [
    ...projects.map((project, i) => ({ id: `project-${i}`, label: project.name, meta: project.year ?? "" })),
    { id: "earlier-work", label: "Earlier work", meta: "2021–25" },
  ];

  return (
    <motion.nav
      aria-label="Projects"
      className="fixed bottom-10 right-0 z-20 hidden w-[18.75rem] px-9 min-[900px]:block"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0, transition: { delay: 0.75, type: "spring", stiffness: 160, damping: 20 } }}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
    >
      <ol className="relative border-l border-line">
        {items.map((entry, i) => (
          <li key={entry.id} className={`relative ${entry.id === "earlier-work" ? "mt-2 border-t border-line/60 pt-2" : ""}`}>
            {i === section && <motion.span layoutId="index-mark" className="absolute -left-px top-1 h-[calc(100%-0.5rem)] w-0.5 rounded-full bg-ink" transition={{ type: "spring", stiffness: 500, damping: 34 }} />}
            <button
              type="button"
              aria-current={i === section}
              onClick={() => {
                sfx.click();
                const target = document.getElementById(entry.id);
                const panel = target?.closest<HTMLElement>("[data-panel]");
                if (!target || !panel) return;
                const top = panel.scrollTop + target.getBoundingClientRect().top - panel.getBoundingClientRect().top - 40;
                panel.scrollTo({ top, behavior: useStore.getState().reduced ? "auto" : "smooth" });
              }}
              className={`flex w-full items-baseline justify-between gap-3 py-[0.3125rem] pl-4 text-left text-[0.90625rem] transition-[color,padding] duration-200 hover:pl-5 hover:text-ink ${i === section ? "font-medium text-ink" : "text-faint"}`}
            >
              <span>{entry.label}</span>
              <span className="font-dot text-[0.8125rem] font-black">{entry.meta}</span>
            </button>
          </li>
        ))}
      </ol>
    </motion.nav>
  );
}
