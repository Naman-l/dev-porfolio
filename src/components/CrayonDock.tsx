"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { site } from "@/content/site";
import { sfx } from "@/lib/sound";
import { travel, useStore } from "@/lib/store";

type DockItem = {
  id: string;
  label: string;
  pillColor: string;
  bg: string;
  shade: string;
  tilt: number;
  focusId: string;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  art: ReactNode;
};

/** Subtle deterministic flecks so each tile feels painted with wax crayon on toothy paper. */
const FLECKS: [number, number, number, number][] = [
  [13, 14, 1.3, 0.22],
  [48, 12, 1.1, 0.18],
  [52, 27, 1.4, 0.16],
  [12, 46, 1.2, 0.2],
  [49, 50, 1.5, 0.18],
  [25, 11, 1.0, 0.16],
  [36, 53, 1.2, 0.16],
  [16, 31, 1.0, 0.14],
];

function CrayonTile({ bg, shade, children }: { bg: string; shade: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 64 64" className="h-full w-full overflow-visible drop-shadow-[0_3px_6px_rgba(20,32,74,0.12)]" aria-hidden>
      {/* Rough oil-pastel squircle base */}
      <g filter="url(#crayon-tile)">
        <rect x="6" y="6" width="52" height="52" rx="14" fill={bg} />
        <path d="M12 46c12 5 28 5 40 0v5c0 4-3 7-7 7H19c-4 0-7-3-7-7z" fill={shade} opacity="0.35" />
        <path d="M14 13c11-3 25-3 36 0" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.22" fill="none" />
      </g>
      {/* Subtle paper-tooth speckles */}
      {FLECKS.map(([cx, cy, r, op], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 === 0 ? "#FFFFFF" : shade} opacity={op} />
      ))}
      {/* Hand-drawn foreground artwork */}
      <g filter="url(#crayon-ink)">{children}</g>
    </svg>
  );
}

const ITEMS: DockItem[] = [
  {
    id: "projects",
    label: "Projects",
    pillColor: "#F06429",
    bg: "#F06429",
    shade: "#B83D12",
    tilt: -4,
    focusId: "work",
    onClick: () => {
      sfx.click();
      travel("work");
    },
    art: (
      // Chunky builder's hammer
      <g>
        <path d="M21 46L37 30" stroke="#FFF6E8" strokeWidth="7.5" strokeLinecap="round" />
        <path d="M21 46L37 30" stroke="#F8D9B0" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M27 20l11-4c3-1 6 1 8 4l3 4-9 8-13-12z" fill="#FFFFFF" />
        <path d="M27 20l6 6-4 4-5-5c-1-2 0-4 3-5z" fill="#FFE2C8" />
        <circle cx="47" cy="43" r="2.2" fill="#FFD23F" />
      </g>
    ),
  },
  {
    id: "agentic",
    label: "Agents & Code",
    pillColor: "#2F7BFF",
    bg: "#2F7BFF",
    shade: "#184FC4",
    tilt: 4,
    focusId: "skill:code",
    art: (
      // Code frame + agent sparkle
      <g>
        <rect x="15" y="18" width="34" height="28" rx="6" fill="#FFFDF8" />
        <rect x="19" y="22" width="26" height="20" rx="3" fill="#14204A" />
        <path d="M27 28l-4 4 4 4M37 28l4 4-4 4" stroke="#5CF2C8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M33.5 26.5l-3 11" stroke="#FFD23F" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M48 13l1.4 3.6L53 18l-3.6 1.4L48 23l-1.4-3.6L43 18l3.6-1.4z" fill="#FFD23F" />
      </g>
    ),
  },
  {
    id: "product",
    label: "0→1 Product",
    pillColor: "#F46EB0",
    bg: "#F46EB0",
    shade: "#C43B82",
    tilt: -3,
    focusId: "skill:product",
    art: (
      // Retro launch rocket
      <g>
        <path d="M27 42l-5 5 1-8 4 3zM37 42l5 5-1-8-4 3z" fill="#FF5236" />
        <path d="M32 14c-6 5-9 13-9 22l4 5h10l4-5c0-9-3-17-9-22z" fill="#FFFDF8" />
        <path d="M28.5 19c1.2-1.8 2.4-3.5 3.5-5 1.1 1.5 2.3 3.2 3.5 5h-7z" fill="#FF5236" />
        <circle cx="32" cy="29" r="4.2" fill="#2F7BFF" stroke="#FFD23F" strokeWidth="2" />
        <path d="M29 42c1 4 2 6.5 3 8.5 1-2 2-4.5 3-8.5z" fill="#FFD23F" />
      </g>
    ),
  },
  {
    id: "design",
    label: "Design",
    pillColor: "#8E6BFF",
    bg: "#8E6BFF",
    shade: "#5E3DD1",
    tilt: 4,
    focusId: "skill:design",
    art: (
      // Artist's pastel palette
      <g>
        <path
          d="M32 15c-10 0-18 7.5-18 16.5S21.5 48 31 48c3.5 0 5.5-2 5.5-4.3 0-1.5-.8-2.6-.8-3.8 0-1.8 1.5-3 3.4-3H43c4.2 0 7.2-3 7.2-7.2C50.2 21.3 42.2 15 32 15z"
          fill="#FFF8EC"
        />
        <circle cx="24" cy="27" r="3.4" fill="#FF5236" />
        <circle cx="33" cy="22.5" r="3.3" fill="#FFD23F" />
        <circle cx="42" cy="27.5" r="3.2" fill="#2ED3A6" />
        <circle cx="24.5" cy="36.5" r="3.2" fill="#2F7BFF" />
        <circle cx="34.5" cy="40.5" r="3" fill="#8E6BFF" />
      </g>
    ),
  },
  {
    id: "notes",
    label: "Notes",
    pillColor: "#2CB65D",
    bg: "#2CB65D",
    shade: "#1C8240",
    tilt: -4,
    focusId: "blog",
    onClick: () => {
      sfx.click();
      travel("/blog");
    },
    art: (
      // Open sketchbook with squiggles & pencil
      <g>
        <path d="M14 21c6-3 12-3 18 1 6-4 12-4 18-1v24c-6-3-12-3-18 1-6-4-12-4-18-1z" fill="#FFFDF7" />
        <path d="M32 22v24" stroke="#CBD5E1" strokeWidth="2" />
        <path d="M19 28h8M19 34h7M19 39h6" stroke="#94A3B8" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M36 31c2-3 4 3 6 0s3-2 4 0" stroke="#14204A" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        <path d="M40 39l9-11" stroke="#FF5236" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="39.5" cy="39.5" r="1.5" fill="#14204A" />
      </g>
    ),
  },
  {
    id: "hi",
    label: "Say hi",
    pillColor: "#E6A100",
    bg: "#FFB81F",
    shade: "#D18600",
    tilt: 3,
    focusId: "hi",
    href: `mailto:${site.email}`,
    art: (
      // Warm hand-drawn letter with tomato wax seal
      <g>
        <rect x="14" y="20" width="36" height="25" rx="5" fill="#FFFDF8" />
        <path d="M16 22l16 12 16-12" stroke="#14204A" strokeOpacity="0.28" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="32" cy="34" r="4.5" fill="#FF5236" />
        <circle cx="31" cy="33" r="1.1" fill="#FFD23F" />
      </g>
    ),
  },
];

export default function CrayonDock() {
  const focus = useStore((s) => s.focus);
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="relative mt-5 flex flex-wrap items-center gap-2.5">
      {/* Shared organic crayon/pastel SVG displacement filters */}
      <svg width="0" height="0" className="pointer-events-none absolute" aria-hidden>
        <defs>
          <filter id="crayon-tile" x="-15%" y="-15%" width="130%" height="130%">
            <feTurbulence type="fractalNoise" baseFrequency="0.16" numOctaves="3" seed="7" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="3.4" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter id="crayon-ink" x="-15%" y="-15%" width="130%" height="130%">
            <feTurbulence type="fractalNoise" baseFrequency="0.12" numOctaves="2" seed="13" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.7" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      {ITEMS.map((item) => {
        const active = hovered === item.id || focus === item.focusId;
        const common = {
          onPointerEnter: () => {
            setHovered(item.id);
            useStore.getState().setFocus(item.focusId);
            sfx.pop();
          },
          onPointerLeave: () => {
            setHovered((cur) => (cur === item.id ? null : cur));
            useStore.getState().blur(item.focusId);
          },
          onFocus: () => {
            setHovered(item.id);
            useStore.getState().setFocus(item.focusId);
          },
          onBlur: () => {
            setHovered((cur) => (cur === item.id ? null : cur));
            useStore.getState().blur(item.focusId);
          },
        };

        const tile = (
          <motion.span
            className="block h-11 w-11 min-[1280px]:h-12 min-[1280px]:w-12"
            animate={active ? { y: -4, scale: 1.1, rotate: item.tilt } : { y: 0, scale: 1, rotate: 0 }}
            whileTap={{ scale: 0.92, rotate: 0 }}
            transition={{ type: "spring", stiffness: 460, damping: 18 }}
          >
            <CrayonTile bg={item.bg} shade={item.shade}>
              {item.art}
            </CrayonTile>
          </motion.span>
        );

        const trigger = item.href ? (
          <a href={item.href} aria-label={item.label} {...common} className="relative block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">
            {tile}
          </a>
        ) : (
          <button
            type="button"
            aria-label={item.label}
            {...common}
            onClick={(e) => {
              if (item.onClick) {
                item.onClick(e);
              } else {
                sfx.pop();
                useStore.getState().set({ burst: { x: e.clientX, y: e.clientY, key: performance.now() } });
              }
            }}
            className="relative block cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          >
            {tile}
          </button>
        );

        return (
          <div key={item.id} className="relative">
            {trigger}
            <AnimatePresence>
              {hovered === item.id && (
                <motion.span
                  aria-hidden
                  initial={{ opacity: 0, y: 4, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 2, scale: 0.85 }}
                  transition={{ type: "spring", stiffness: 520, damping: 24 }}
                  style={{ backgroundColor: item.pillColor }}
                  className="pointer-events-none absolute left-1/2 top-full z-30 mt-2 -translate-x-1/2 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[0.71875rem] font-semibold text-white shadow-[0_6px_14px_-4px_rgba(20,32,74,0.35)]"
                >
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
