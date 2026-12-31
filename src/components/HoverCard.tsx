"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { careers, projects, site } from "@/content/site";
import { lofi, sfx } from "@/lib/sound";
import { travel, useStore } from "@/lib/store";
import { formatDate } from "@/lib/types";
import { marks } from "./scene/parts";
import Typing from "./Typing";

const WIDTH = 332;
const SKILL_WIDTH = 264;

function Avatar({ size = 44 }: { size?: number }) {
  return (
    <span
      className="grid shrink-0 place-items-center rounded-full border-[3px] border-tomato bg-white font-bold text-ink"
      style={{ width: size, height: size, fontSize: size * 0.42 }}
    >
      {site.name[0]}
    </span>
  );
}

/** A live clock face for the display's card. */
function Clock() {
  const now = useNow();
  const parts = new Intl.DateTimeFormat("en-GB", { hour: "numeric", minute: "numeric", second: "numeric", hour12: false, timeZone: site.timezone })
    .formatToParts(now)
    .reduce<Record<string, number>>((acc, p) => ({ ...acc, [p.type]: Number(p.value) }), {});
  const hand = (turn: number, length: number, width: number, color = "#fff") => (
    <line x1="50" y1="50" x2={50 + Math.sin(turn * Math.PI * 2) * length} y2={50 - Math.cos(turn * Math.PI * 2) * length} stroke={color} strokeWidth={width} strokeLinecap="round" />
  );
  return (
    <svg viewBox="0 0 100 100" className="h-[5.75rem] w-[5.75rem] shrink-0 rounded-[1.375rem] bg-white/8">
      {Array.from({ length: 12 }, (_, i) => (
        <line key={i} x1="50" y1="10" x2="50" y2={i % 3 ? 14 : 18} stroke="#fff" strokeOpacity={i % 3 ? 0.35 : 0.9} strokeWidth="2" strokeLinecap="round" transform={`rotate(${i * 30} 50 50)`} />
      ))}
      {hand((parts.hour % 12) / 12 + parts.minute / 720, 22, 4)}
      {hand(parts.minute / 60, 32, 3)}
      {hand(parts.second / 60, 34, 1.5, "#5CF2C8")}
      <circle cx="50" cy="50" r="3" fill="#5CF2C8" />
    </svg>
  );
}

function Kicker({ children }: { children: ReactNode }) {
  return <p className="font-dot text-[0.84375rem] font-black text-[#5CF2C8]">{children}</p>;
}

const pop = (i: number) => ({
  initial: { opacity: 0, y: 10, scale: 0.85 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { delay: 0.06 + i * 0.05, type: "spring" as const, stiffness: 520, damping: 26 },
});

function useNow() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  return now;
}

/** Miniature peeking cards & foreground app-window widgets for X, LinkedIn, and Email. */
function XCard({ interactive = true }: { interactive?: boolean }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-t-[1.125rem] border border-white/12 bg-black text-white shadow-[0_14px_34px_-6px_rgba(0,0,0,0.8)]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/social/x-banner.jpg" alt="" className="h-[4.625rem] w-full shrink-0 object-cover object-center" />
      <div className="flex flex-1 flex-col px-3.5 pb-3">
        <div className="flex items-end justify-between">
          <motion.div
            className="-mt-7"
            initial={interactive ? { scale: 0.5, rotate: -14 } : false}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.08, type: "spring", stiffness: 420, damping: 18 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/social/x-avatar.jpg"
              alt={site.fullName}
              className="h-14 w-14 rounded-full border-[0.1875rem] border-black bg-zinc-900 object-cover"
            />
          </motion.div>
          <div className="mb-1 flex items-center gap-1.5">
            <span className="grid h-6 w-6 place-items-center rounded-full border border-white/20 text-white/80">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
            </span>
            <span className="grid h-6 w-6 place-items-center rounded-full border border-white/20 text-white/80">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7" />
                <path d="M16 6l-4-4-4 4M12 2v13" />
              </svg>
            </span>
          </div>
        </div>
        <div className="mt-1.5 flex items-center gap-1">
          <p className="text-[0.875rem] font-bold leading-tight">{site.fullName}</p>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#1D9BF0" aria-hidden>
            <path d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.33 2.19c-1.4-.46-2.91-.2-3.92.81s-1.26 2.52-.8 3.91c-1.31.67-2.2 1.91-2.2 3.34s.89 2.67 2.2 3.34c-.46 1.39-.21 2.9.8 3.91s2.52 1.26 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.68-.88 3.34-2.19c1.39.45 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34zm-11.71 4.2L6.8 12.46l1.41-1.42 2.26 2.26 4.8-5.23 1.47 1.36-6.2 6.77z" />
          </svg>
        </div>
        <p className="text-[0.71875rem] leading-tight text-white/50">@the_growing_up</p>
        <p className="mt-1.5 line-clamp-2 text-[0.71875rem] leading-snug text-white/85">
          I don&apos;t need SLEEP! I need answers · Building Tandem at <span className="text-[#1D9BF0]">@joveoinc</span>
        </p>
        <p className="mt-auto pt-1.5 text-[0.6875rem] text-white/50">
          <span className="font-semibold text-white">1,993</span> Following · <span className="font-semibold text-white">624</span> Followers
        </p>
      </div>
    </div>
  );
}

function LinkedInCard({ interactive = true }: { interactive?: boolean }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-t-[1.125rem] border border-white/15 bg-white text-[#191919] shadow-[0_14px_34px_-6px_rgba(0,0,0,0.65)]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/social/linkedin-banner.jpg" alt="" className="h-[4.625rem] w-full shrink-0 object-cover object-center" />
      <div className="flex flex-1 flex-col px-3.5 pb-3">
        <div className="flex items-end justify-between">
          <motion.div
            className="-mt-7"
            initial={interactive ? { scale: 0.5, rotate: -14 } : false}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.08, type: "spring", stiffness: 420, damping: 18 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/social/linkedin-avatar.jpg"
              alt={site.fullName}
              className="h-14 w-14 rounded-full border-[0.1875rem] border-white bg-slate-100 object-cover shadow-sm"
            />
          </motion.div>
          <span className="mb-1 rounded-full bg-[#0A66C2] px-2.5 py-0.5 text-[0.6875rem] font-semibold text-white">
            Connect
          </span>
        </div>
        <div className="mt-1.5 flex items-center gap-1">
          <p className="text-[0.875rem] font-bold leading-tight text-[#191919]">{site.fullName}</p>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#5E6D7A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="M9 12l2 2 4-4" />
          </svg>
        </div>
        <p className="mt-0.5 line-clamp-2 text-[0.71875rem] leading-snug text-[#4B5563]">
          AI Product Engineer at Joveo · Building Tandem
        </p>
        <p className="mt-auto pt-1.5 text-[0.6875rem] text-[#6B7280]">
          Bengaluru, India · <span className="font-semibold text-[#0A66C2]">500+ connections</span>
        </p>
      </div>
    </div>
  );
}

function MailCard({ interactive = true }: { interactive?: boolean }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-t-[1.125rem] border border-white/12 bg-[#18191D] text-white shadow-[0_14px_34px_-6px_rgba(0,0,0,0.8)]">
      <div className="flex items-center justify-between px-3.5 pt-3">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-white/10 text-white/75">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </span>
        <motion.span
          className="grid h-6 w-6 place-items-center rounded-full bg-[#2F7BFF] text-white shadow-[0_4px_12px_rgba(47,123,255,0.55)]"
          animate={interactive ? { y: [0, -2, 0] } : undefined}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M12 19V5M6 11l6-6 6 6" />
          </svg>
        </motion.span>
      </div>

      <p className="mt-2.5 px-3.5 text-[1.125rem] font-bold leading-tight tracking-[-0.02em]">
        {interactive ? <Typing text="Hey Naman! 👀" loop={false} speed={55} /> : "Hey Naman! 👀"}
      </p>

      <div className="mt-2.5 flex-1 divide-y divide-white/10 border-t border-white/10 px-3.5 text-[0.71875rem]">
        <p className="truncate py-1.5">
          <span className="text-white/45">To: </span>
          <span className="font-medium text-[#4DA3FF]">{site.email}</span>
        </p>
        <p className="truncate py-1.5 text-white/45">
          Cc/Bcc, From: <span className="text-white/65">you@team.com</span>
        </p>
        <div className="flex items-center justify-between gap-2 py-1.5">
          <p className="truncate">
            <span className="text-white/45">Subject: </span>
            <span className="text-white/90">Hey Naman! 👀</span>
          </p>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#4DA3FF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className="shrink-0" aria-hidden>
            <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
        </div>
      </div>
    </div>
  );
}

/** Teki-style stacked app-window showcase for X, LinkedIn, and Email. */
function SocialDeck({ active }: { active: "x" | "linkedin" | "hi" }) {
  const [copied, setCopied] = useState(false);

  const meta =
    active === "x"
      ? {
          icon: (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          ),
          prefix: "x.com",
          main: "/the_growing_up",
          href: site.socials.find((s) => s.key === "x")?.url ?? "https://x.com/the_growing_up",
          external: true,
          leftTarget: "hi",
          rightTarget: "social:linkedin",
          leftLabel: "Preview Email",
          rightLabel: "Preview LinkedIn",
        }
      : active === "linkedin"
        ? {
            icon: <span className="font-bold leading-none">in</span>,
            prefix: "linkedin.com",
            main: "/in/naman-sharma-dev98",
            href: site.socials.find((s) => s.key === "linkedin")?.url ?? "https://www.linkedin.com/in/naman-sharma-dev98/",
            external: true,
            leftTarget: "social:x",
            rightTarget: "hi",
            leftLabel: "Preview X",
            rightLabel: "Preview Email",
          }
        : {
            icon: (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <rect x="2" y="4" width="20" height="16" rx="3" />
                <path d="M3 6l9 7 9-7" />
              </svg>
            ),
            prefix: "mailto:",
            main: site.email,
            href: `mailto:${site.email}`,
            external: false,
            leftTarget: "social:x",
            rightTarget: "social:linkedin",
            leftLabel: "Preview X",
            rightLabel: "Preview LinkedIn",
          };

  const leftCard = active === "x" ? <MailCard interactive={false} /> : <XCard interactive={false} />;
  const rightCard = active === "linkedin" ? <MailCard interactive={false} /> : <LinkedInCard interactive={false} />;
  const centerCard = active === "x" ? <XCard /> : active === "linkedin" ? <LinkedInCard /> : <MailCard />;

  const switchTo = (target: string) => {
    sfx.pop();
    useStore.getState().setFocus(target);
  };

  return (
    <div className="-m-4 flex flex-col bg-[#111215] pt-3.5">
      <div className="mx-auto flex max-w-[92%] items-center gap-1.5">
        <motion.a
          href={meta.href}
          target={meta.external ? "_blank" : undefined}
          rel={meta.external ? "noreferrer" : undefined}
          onClick={() => sfx.click()}
          className="flex min-w-0 items-center gap-1.5 rounded-full border border-white/10 bg-white/8 px-3 py-1.5 text-[0.75rem] text-white/60 transition-colors hover:border-white/25 hover:bg-white/14"
          {...pop(0)}
        >
          <span className="shrink-0 text-white/85">{meta.icon}</span>
          <span className="truncate">
            {meta.prefix}
            <span className="text-white">{meta.main}</span>
          </span>
        </motion.a>
        {active === "hi" && (
          <motion.button
            type="button"
            onClick={() => {
              sfx.click();
              navigator.clipboard?.writeText(site.email).catch(() => {});
              setCopied(true);
              setTimeout(() => setCopied(false), 1600);
            }}
            className="shrink-0 cursor-pointer rounded-full border border-white/10 bg-white/8 px-2.5 py-1.5 text-[0.6875rem] font-medium text-white/80 transition-colors hover:border-white/25 hover:bg-white/15 hover:text-white"
            {...pop(1)}
          >
            {copied ? "Copied!" : "Copy"}
          </motion.button>
        )}
      </div>

      <div className="relative mt-3.5 h-[13.5rem] overflow-hidden">
        {/* Left peeking sibling card — click to switch */}
        <motion.button
          type="button"
          aria-label={meta.leftLabel}
          onClick={() => switchTo(meta.leftTarget)}
          className="absolute -left-[12.75rem] top-3.5 h-[12.5rem] w-[14.5rem] cursor-pointer text-left opacity-55 brightness-75 transition-[opacity,filter,transform] hover:-translate-y-0.5 hover:opacity-85 hover:brightness-95"
          initial={{ x: 18, opacity: 0 }}
          animate={{ x: 0, opacity: 0.55 }}
          transition={{ delay: 0.08, type: "spring", stiffness: 360, damping: 28 }}
        >
          {leftCard}
        </motion.button>

        {/* Right peeking sibling card — click to switch */}
        <motion.button
          type="button"
          aria-label={meta.rightLabel}
          onClick={() => switchTo(meta.rightTarget)}
          className="absolute -right-[12.75rem] top-3.5 h-[12.5rem] w-[14.5rem] cursor-pointer text-left opacity-55 brightness-75 transition-[opacity,filter,transform] hover:-translate-y-0.5 hover:opacity-85 hover:brightness-95"
          initial={{ x: -18, opacity: 0 }}
          animate={{ x: 0, opacity: 0.55 }}
          transition={{ delay: 0.08, type: "spring", stiffness: 360, damping: 28 }}
        >
          {rightCard}
        </motion.button>

        {/* Foreground active mini app window — clickable to open profile / compose mail */}
        <motion.a
          href={meta.href}
          target={meta.external ? "_blank" : undefined}
          rel={meta.external ? "noreferrer" : undefined}
          onClick={() => sfx.click()}
          className="relative z-10 mx-6 block h-full transition-transform duration-200 hover:-translate-y-1"
          initial={{ y: 20, scale: 0.92, opacity: 0 }}
          animate={{ y: 0, scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 420, damping: 26 }}
        >
          {centerCard}
        </motion.a>
      </div>
    </div>
  );
}

/** A small moving picture for each skill. */
function SkillDemo({ name }: { name: string }) {
  if (name === "design") {
    return (
      <svg viewBox="0 0 268 76" className="mt-3 w-full rounded-2xl bg-white/6" fill="none">
        <motion.path d="M22 58C70 58 80 14 134 14s64 44 112 44" stroke="#8E6BFF" strokeWidth="3.5" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, delay: 0.15, ease: "easeInOut" }} />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
          <path d="M84 14h100" stroke="#fff" strokeOpacity="0.5" strokeWidth="1.5" />
          <motion.g animate={{ x: [0, 14, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}>
            <circle cx="184" cy="14" r="4.5" fill="#fff" />
          </motion.g>
          <circle cx="84" cy="14" r="4.5" fill="#fff" />
          <rect x="128" y="8" width="12" height="12" rx="2" fill="#141518" stroke="#fff" strokeWidth="2" />
        </motion.g>
      </svg>
    );
  }
  if (name === "code") {
    return (
      <div className="mt-3 space-y-0.5 rounded-2xl bg-white/6 px-3.5 py-3 font-dot text-[0.84375rem] font-black leading-[1.5]">
        {["const you = visit(site);", "you.hover(sign);", "you.smile();"].map((line, i) => (
          <motion.p key={line} className="overflow-hidden whitespace-nowrap" style={{ color: ["#5CF2C8", "#fff", "#FFD23F"][i] }} initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ delay: 0.2 + i * 0.45, duration: 0.45, ease: "linear" }}>
            {line}
          </motion.p>
        ))}
      </div>
    );
  }
  return (
    <svg viewBox="0 0 268 76" className="mt-3 w-full rounded-2xl bg-white/6" fill="none">
      {[
        { x: 34, h: 16, fill: "#FFFFFF", op: 0.28 },
        { x: 88, h: 28, fill: "#FFFFFF", op: 0.45 },
        { x: 142, h: 40, fill: "#5CF2C8", op: 0.85 },
        { x: 196, h: 52, fill: "#FF7AB6", op: 1 },
      ].map((bar, i) => (
        <motion.rect
          key={bar.x}
          x={bar.x}
          y={64 - bar.h}
          width="36"
          height={bar.h}
          rx="8"
          fill={bar.fill}
          fillOpacity={bar.op}
          style={{ transformOrigin: `${bar.x + 18}px 64px` }}
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ delay: 0.1 + i * 0.08, type: "spring", stiffness: 360, damping: 20 }}
        />
      ))}
    </svg>
  );
}

function LocalTime() {
  const now = useNow();
  return <>{new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: site.timezone }).format(now)}</>;
}

/** Clock, weather, and live lo-fi music card. Plays a warm lo-fi beat on hover or click. */
function DisplayCard() {
  const weather = useStore((s) => s.weather);
  const [status, setStatus] = useState<"idle" | "playing" | "blocked">("idle");
  const mutedByUser = useRef(false);

  const play = () => {
    mutedByUser.current = false;
    void lofi.start().then((res) => setStatus(res));
  };

  const stop = () => {
    lofi.stop();
    setStatus("idle");
  };

  // Auto-play as soon as the display/music card opens (and fade out cleanly when it closes).
  useEffect(() => {
    let active = true;
    void lofi.start().then((res) => {
      if (active) setStatus(res);
    });
    return () => {
      active = false;
      lofi.stop();
    };
  }, []);

  return (
    <>
      <div className="flex items-center gap-4">
        <motion.div initial={{ rotate: -90, scale: 0.5 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: "spring", stiffness: 300, damping: 16 }}>
          <Clock />
        </motion.div>
        <motion.div className="min-w-0" {...pop(1)}>
          <p className="font-dot text-[1.375rem] font-black leading-none text-[#5CF2C8]">
            <LocalTime />
          </p>
          <p className="mt-1.5 text-[0.9375rem] font-semibold leading-tight">
            {weather ? `${Math.round(weather.temp)}°C ` : ""}
            <span className="text-white/55">now in </span>
            {site.city}
          </p>
          {weather && <p className="text-[0.8125rem] capitalize text-white/55">{weather.label}</p>}
        </motion.div>
      </div>
      <motion.button
        type="button"
        onMouseEnter={() => {
          if (!mutedByUser.current) play();
        }}
        onClick={() => {
          if (status === "playing") {
            mutedByUser.current = true;
            stop();
          } else {
            play();
          }
        }}
        className="mt-3.5 block w-full cursor-pointer rounded-2xl bg-white/8 p-3 text-left transition-colors hover:bg-white/14"
        {...pop(2)}
      >
        <div className="flex items-center gap-3">
          <span className="eq flex h-6 items-end gap-[0.1875rem]">
            {[0, 0.3, 0.15, 0.45, 0.1].map((d) => (
              <span
                key={d}
                className="h-full"
                style={{
                  animationDelay: `${-d}s`,
                  animationPlayState: status === "playing" ? "running" : "paused",
                }}
              />
            ))}
          </span>
          <p className="min-w-0 flex-1 text-[0.84375rem] leading-tight">
            <span className="block truncate font-semibold">{site.song.title}</span>
            <span className="block truncate text-white/55">{site.song.artist}</span>
          </p>
          <span className="shrink-0 rounded-full bg-white/10 px-2 py-0.5 font-mono text-[0.625rem] font-medium text-[#5CF2C8]">
            {status === "playing" ? "Playing" : status === "blocked" ? "Click ♪" : "Play ♪"}
          </span>
        </div>
        <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-white/12">
          <motion.span
            className="block h-full origin-left rounded-full bg-[#5CF2C8]/80"
            initial={{ scaleX: 0.1 }}
            animate={status === "playing" ? { scaleX: [0.1, 1] } : { scaleX: 0.1 }}
            transition={status === "playing" ? { duration: 12.3, ease: "linear", repeat: Infinity } : { duration: 0.2 }}
          />
        </div>
      </motion.button>
    </>
  );
}

function content(id: string): ReactNode {
  const [kind, key] = id.split(":");
  const { posts, active } = useStore.getState();

  if (kind === "social") {
    if (key === "x") return <SocialDeck active="x" />;
    if (key === "linkedin") return <SocialDeck active="linkedin" />;
    return null;
  }
  if (kind === "display") {
    return <DisplayCard />;
  }
  if (kind === "skill") {
    const skill = site.skills.find((s) => s.key === key);
    if (!skill) return null;
    return (
      <>
        <Kicker>{skill.label.toLowerCase()}</Kicker>
        <p className="mt-0.5 text-[1.1875rem] font-semibold">{skill.pillar}</p>
        <SkillDemo name={skill.key} />
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {skill.items.map((x, i) => (
            <motion.li key={x} className="rounded-full bg-white/10 px-2.5 py-1 text-[0.8125rem]" {...pop(i + 1)}>
              {x}
            </motion.li>
          ))}
        </ul>
      </>
    );
  }
  if (kind === "work") {
    const shown = projects.slice(0, 5);
    return (
      <button
        type="button"
        onClick={() => {
          sfx.click();
          travel(active ? null : "work");
        }}
        className="block w-full cursor-pointer text-left"
      >
        <Kicker>{projects.length} projects</Kicker>
        <p className="mt-0.5 text-[1.1875rem] font-semibold">Projects</p>
        <div className="relative mt-4 h-[4.625rem]">
          {shown.map((p, i) => {
            const picture = p.images?.find((src) => !/\.(mp4|webm|mov)$/i.test(src));
            return (
              <motion.span
                key={p.name}
                className="absolute left-1/2 top-0 -ml-[2.625rem] flex h-[3.875rem] w-[5.25rem] items-end rounded-xl border-2 border-[#141518] p-1.5 text-[0.625rem] font-bold leading-none text-white shadow-md"
                style={{ backgroundColor: p.color, backgroundImage: picture ? `url(${picture})` : undefined, backgroundSize: "cover" }}
                initial={{ x: 0, rotate: 0, y: 10 }}
                animate={{ x: (i - (shown.length - 1) / 2) * 46, rotate: (i - (shown.length - 1) / 2) * 7, y: Math.abs(i - (shown.length - 1) / 2) * 4 }}
                whileHover={{ y: -6, scale: 1.08 }}
                transition={{ delay: 0.08 + i * 0.04, type: "spring", stiffness: 300, damping: 15 }}
              >
                {!picture && p.name}
              </motion.span>
            );
          })}
        </div>
        <p className="mt-3 text-[0.78125rem] text-white/55 transition-colors hover:text-white">{active ? "Click to go back to the signpost" : "Click to open Projects →"}</p>
      </button>
    );
  }
  if (kind === "blog") {
    return (
      <>
        <button
          type="button"
          onClick={() => {
            sfx.click();
            travel("/blog");
          }}
          className="block w-full cursor-pointer text-left"
        >
          <Kicker>blog</Kicker>
          <p className="mt-0.5 text-[1.1875rem] font-semibold">{site.blog.title}</p>
        </button>
        <svg viewBox="0 0 120 8" className="mt-0.5 w-24" fill="none">
          <motion.path d="M2 5c18-6 30 4 48 0s32-4 68 0" stroke="#5CF2C8" strokeWidth="2.5" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.15, duration: 0.5 }} />
        </svg>
        <ul className="mt-2.5 space-y-2">
          {(posts.length ? posts : [{ slug: "", title: "First post coming soon", date: "", minutes: 0 }]).map((p, i) => (
            <motion.li key={p.slug} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.12 + i * 0.07, type: "spring", stiffness: 380, damping: 26 }}>
              {p.slug ? (
                <button
                  type="button"
                  onClick={() => {
                    sfx.click();
                    travel(`/blog/${p.slug}`);
                  }}
                  className="block w-full cursor-pointer rounded-xl bg-white/8 px-3 py-2 text-left text-[0.84375rem] leading-snug transition-colors hover:bg-white/16"
                >
                  {p.title}
                  {p.date && (
                    <span className="block text-xs text-white/45">
                      {formatDate(p.date)}, {p.minutes} min read
                    </span>
                  )}
                </button>
              ) : (
                <div className="rounded-xl bg-white/8 px-3 py-2 text-[0.84375rem] leading-snug">{p.title}</div>
              )}
            </motion.li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => {
            sfx.click();
            travel("/blog");
          }}
          className="mt-3 block cursor-pointer text-[0.78125rem] text-white/55 transition-colors hover:text-white"
        >
          Click to read all notes →
        </button>
      </>
    );
  }
  if (kind === "careers") {
    return (
      <button
        type="button"
        onClick={() => {
          sfx.click();
          travel("/careers");
        }}
        className="block w-full cursor-pointer text-left"
      >
        <Kicker>career journey</Kicker>
        <p className="mt-0.5 text-[1.1875rem] font-semibold">Careers</p>
        <ol className="relative mt-3.5 space-y-2.5 pl-4">
          <span
            aria-hidden
            className="absolute bottom-2.5 left-[0.3125rem] top-2.5 w-[2px] rounded-full bg-white/15"
          />
          {careers.map((stop, i) => (
            <motion.li
              key={stop.id}
              className="relative rounded-xl bg-white/8 px-3 py-2"
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.08 + i * 0.07, type: "spring", stiffness: 400, damping: 26 }}
            >
              <span
                aria-hidden
                className="absolute -left-[0.95rem] top-3 h-2.5 w-2.5 rounded-full ring-2 ring-[#141518]"
                style={{ backgroundColor: stop.color }}
              />
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[0.875rem] font-semibold leading-tight text-white">
                  {stop.company}
                </span>
                <span className="font-dot text-[0.6875rem] font-black text-[#5CF2C8]">
                  {stop.current ? "NOW" : stop.period}
                </span>
              </div>
              <p className="mt-0.5 text-[0.75rem] leading-snug text-white/65">{stop.role}</p>
            </motion.li>
          ))}
        </ol>
        <p className="mt-3 text-[0.78125rem] text-white/55 transition-colors hover:text-white">
          Click to explore full journey →
        </p>
      </button>
    );
  }
  if (kind === "me") {
    return (
      <>
        <div className="flex items-center gap-3.5">
          <span className="relative grid h-16 w-16 shrink-0 place-items-center">
            <motion.span className="absolute inset-0 rounded-full border-2 border-dashed border-[#5CF2C8]" animate={{ rotate: 360 }} transition={{ duration: 9, ease: "linear", repeat: Infinity }} />
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 420, damping: 15 }}>
              <Avatar size={50} />
            </motion.span>
          </span>
          <motion.div className="min-w-0" {...pop(1)}>
            <p className="text-[1.0625rem] font-semibold leading-tight">{site.fullName}</p>
            <p className="mt-1 text-[0.8125rem] leading-snug text-white/70">{site.headline.replace(/^I'm [^.]+\.\s*/, "")}</p>
          </motion.div>
        </div>
        <motion.dl className="mt-3.5 grid grid-cols-2 gap-2 text-[0.8125rem]" {...pop(2)}>
          <div className="rounded-xl bg-white/8 px-3 py-2">
            <dt className="text-white/45">Based in</dt>
            <dd className="font-medium">{site.city}</dd>
          </div>
          <div className="rounded-xl bg-white/8 px-3 py-2">
            <dt className="text-white/45">My time</dt>
            <dd className="font-dot text-[0.9375rem] font-black text-[#5CF2C8]">
              <LocalTime />
            </dd>
          </div>
        </motion.dl>
      </>
    );
  }
  if (kind === "hi") {
    return <SocialDeck active="hi" />;
  }
  return null;
}

/** A card that springs out beside the sign under the pointer. */
export default function HoverCard() {
  const focus = useStore((s) => s.focus);
  const [mouse, setMouse] = useState(false);
  const [side, setSide] = useState<"left" | "right" | "below">("left");
  const card = useRef<HTMLDivElement>(null);
  const cardHovered = useRef(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 380, damping: 30, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 380, damping: 30, mass: 0.6 });
  const preferRight = Boolean(focus?.startsWith("skill:"));
  const cardWidth = preferRight ? SKILL_WIDTH : WIDTH;

  useEffect(() => {
    const onMove = (e: PointerEvent) => setMouse(e.pointerType === "mouse" && window.innerWidth >= 900);
    const unlock = () => lofi.unlock();
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerdown", unlock, { passive: true });
    window.addEventListener("keydown", unlock, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, []);

  // Follow the sign as the scene moves, but lock steady while the pointer is on the card itself.
  useEffect(() => {
    if (focus !== "display") lofi.stop();
    if (!focus) {
      cardHovered.current = false;
      return;
    }
    let frame = 0;
    let first = true;
    const tick = () => {
      const mark = marks[focus];
      if (mark && (first || !cardHovered.current)) {
        const height = card.current?.offsetHeight ?? 160;
        let nextSide: "left" | "right" | "below";
        let nx: number;
        let ny: number;

        if (preferRight) {
          nextSide = "right";
          nx = Math.min(window.innerWidth - cardWidth - 12, mark.x + mark.w + 18);
          ny = Math.max(12, Math.min(window.innerHeight - height - 12, mark.y + mark.h / 2 - height / 2));
        } else {
          const fitsLeft = mark.x - cardWidth - 22 > 12;
          nextSide = fitsLeft ? "left" : "below";
          nx = fitsLeft
            ? mark.x - cardWidth - 22
            : Math.max(12, Math.min(window.innerWidth - cardWidth - 12, mark.x + mark.w / 2 - cardWidth / 2));
          ny = fitsLeft
            ? Math.max(12, Math.min(window.innerHeight - height - 12, mark.y + mark.h / 2 - height / 2))
            : Math.min(window.innerHeight - height - 12, mark.y + mark.h + 16);
        }

        x.set(nx);
        y.set(ny);
        if (first) {
          sx.jump(nx);
          sy.jump(ny);
          first = false;
        }
        setSide(nextSide);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [focus, preferRight, cardWidth, x, y, sx, sy]);

  const body = mouse && focus ? content(focus) : null;

  return (
    <motion.div className="pointer-events-none fixed left-0 top-0 z-40" style={{ x: sx, y: sy, width: cardWidth }}>
      <AnimatePresence>
        {body && focus && (
          <motion.div
            key={focus}
            ref={card}
            onPointerEnter={() => {
              cardHovered.current = true;
              useStore.getState().enterCard(focus);
            }}
            onPointerLeave={() => {
              cardHovered.current = false;
              useStore.getState().leaveCard(focus);
            }}
            initial={{ opacity: 0, scale: 0.7, rotate: side === "left" ? 4 : side === "right" ? -4 : 0 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.12 } }}
            transition={{ type: "spring", stiffness: 460, damping: 24 }}
            className={`pointer-events-auto absolute left-0 top-0 w-full rounded-[1.625rem] bg-[#141518] text-white ring-1 ring-white/10 shadow-[0_24px_50px_-14px_rgba(0,0,0,0.55)] ${
              side === "left" ? "origin-right" : side === "right" ? "origin-left" : "origin-top"
            }`}
          >
            {/* Invisible hover bridge across the gap between sign and card */}
            <span
              aria-hidden
              className={`absolute ${
                side === "left" ? "inset-y-0 -right-7 w-7" : side === "right" ? "inset-y-0 -left-7 w-7" : "inset-x-0 -top-6 h-6"
              }`}
            />
            <span
              className={`pointer-events-none absolute h-4 w-4 rotate-45 rounded-[0.1875rem] bg-[#141518] ${
                side === "left" ? "-right-1.5 top-1/2 -mt-2" : side === "right" ? "-left-1.5 top-1/2 -mt-2" : "-top-1.5 left-1/2 -ml-2"
              }`}
            />
            <div className="relative overflow-hidden rounded-[1.625rem] p-4">{body}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
