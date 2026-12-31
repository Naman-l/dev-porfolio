"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import BackLink from "@/components/BackLink";
import { sfx } from "@/lib/sound";

type StepId = "zostel" | "ofbusiness" | "joveo-swe" | "joveo-senior" | "joveo-lead";

type StairStep = {
  id: StepId;
  company: string;
  roleShort: string;
  scopeTag: string;
  period: string;
  heightPct: number;
  color: string;
  shade: string;
  current?: boolean;
};

/**
 * Deliberately exponential jump from Sr. SWE (66%) -> Tech Lead (100%)
 * to visualize the 0->1 AI Product & Engineering Lead inflection point.
 */
const STEPS: StairStep[] = [
  {
    id: "zostel",
    company: "Zostel",
    roleShort: "Intern",
    scopeTag: "First prod code",
    period: "Start",
    heightPct: 28,
    color: "#F59E0B",
    shade: "#C27204",
  },
  {
    id: "ofbusiness",
    company: "OfBusiness",
    roleShort: "SWE",
    scopeTag: "B2B scale",
    period: "2021–22",
    heightPct: 40,
    color: "#12B886",
    shade: "#0A8761",
  },
  {
    id: "joveo-swe",
    company: "Joveo",
    roleShort: "SWE",
    scopeTag: "12% rev app",
    period: "2022–24",
    heightPct: 52,
    color: "#5C98FF",
    shade: "#2C63D1",
  },
  {
    id: "joveo-senior",
    company: "Joveo",
    roleShort: "Sr. SWE",
    scopeTag: "AI platform",
    period: "2024–25",
    heightPct: 65,
    color: "#3F84FF",
    shade: "#1F58C9",
  },
  {
    id: "joveo-lead",
    company: "Joveo",
    roleShort: "Tech Lead",
    scopeTag: "0→1 AI Lead",
    period: "2025–Now",
    heightPct: 100,
    color: "#2F7BFF",
    shade: "#184FC4",
    current: true,
  },
];

type JoveoTierId = "joveo-lead" | "joveo-senior" | "joveo-swe";

const JOVEO_TIERS: {
  id: JoveoTierId;
  title: string;
  short: string;
  period: string;
  headline: string;
  summary: string;
  tags: string[];
  metricValue: string;
  metricLabel: string;
  metricSub: string;
  metricStyle: "led" | "mint" | "coin";
  link?: { label: string; href: string };
}[] = [
  {
    id: "joveo-lead",
    title: "Technical Lead",
    short: "Tech Lead",
    period: "2025 — Present",
    headline: "Leading Tandem 0→1 — from early prototype to public launch and mobile web.",
    summary:
      "Leading product and engineering for Tandem in a lean two-person core team—architecting the chat-first workspace, structured agent cards, WhatsApp recruiter agent, Stripe credit-wallet billing, and GDPR / EU AI Act human-in-the-loop guardrails with zero auto-rejections.",
    tags: ["Tandem 0→1", "WhatsApp Agent", "Stripe Credit Wallet", "EU AI Act HITL"],
    metricValue: "0→1",
    metricLabel: "Tandem Public Launch",
    metricSub: "2-person core team · zero auto-rejections",
    metricStyle: "led",
    link: { label: "Read Tandem Case Study", href: "/blog/building-tandem" },
  },
  {
    id: "joveo-senior",
    title: "Senior Software Engineer",
    short: "Senior SWE",
    period: "2024 — 2025",
    headline: "Built Joveo's internal AI Developer Platform & Design System.",
    summary:
      "Owned platform architecture and adoption across engineering teams—accelerating prototyping 10× for 100+ internal users and lifting platform NPS from 32 to 67 while scaling core frontend infrastructure.",
    tags: ["100+ Internal Users", "10× Faster Prototyping", "Design System", "AI Dev Platform"],
    metricValue: "32→67",
    metricLabel: "Platform NPS Jump",
    metricSub: "100+ internal builders · 10× faster prototyping",
    metricStyle: "mint",
  },
  {
    id: "joveo-swe",
    title: "Software Engineer",
    short: "SWE",
    period: "2022 — 2024",
    headline: "Architected and scaled Joveo's flagship revenue product.",
    summary:
      "Joined as a Software Engineer and helped architect and lead the frontend for a core flagship product driving 12% of company revenue—building the ownership and product velocity behind two consecutive promotions.",
    tags: ["Flagship Frontend", "Revenue Product", "Web Performance"],
    metricValue: "12%",
    metricLabel: "Company Revenue",
    metricSub: "Architected & led flagship product frontend",
    metricStyle: "coin",
  },
];

export default function CareersView() {
  const [selectedStep, setSelectedStep] = useState<StepId>("joveo-lead");
  const [joveoTier, setJoveoTier] = useState<JoveoTierId>("joveo-lead");

  const activeStep = STEPS.find((s) => s.id === selectedStep) ?? STEPS[4];
  const activeTier = JOVEO_TIERS.find((t) => t.id === joveoTier) ?? JOVEO_TIERS[0];

  const handleStepSelect = (id: StepId) => {
    setSelectedStep(id);
    if (id === "joveo-lead" || id === "joveo-senior" || id === "joveo-swe") {
      setJoveoTier(id);
    }
    sfx.pop();
  };

  const handleTierSelect = (id: JoveoTierId) => {
    setJoveoTier(id);
    setSelectedStep(id);
    sfx.pop();
  };

  return (
    <div className="mx-auto min-h-svh w-full max-w-[62rem] px-6 pb-28 pt-8 sm:px-10 min-[900px]:pt-12">
      {/* Top nav */}
      <nav className="rise flex flex-wrap items-center justify-between gap-3 text-[0.9375rem]">
        <BackLink
          href="/"
          className="flex h-11 items-center gap-2 rounded-full bg-white pl-3 pr-4 font-medium shadow-[0_1px_0_rgba(20,32,74,0.08),0_0_0_1px_rgba(20,32,74,0.06)] transition-transform hover:-translate-x-0.5"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M14.5 6l-6 6 6 6" />
          </svg>
          Back to the signpost
        </BackLink>

        <div className="flex items-center gap-4 text-sm">
          <Link
            href="/projects"
            className="text-muted underline decoration-line decoration-2 underline-offset-4 transition-colors hover:text-ink hover:decoration-tomato"
          >
            Projects
          </Link>
          <Link
            href="/blog"
            className="text-muted underline decoration-line decoration-2 underline-offset-4 transition-colors hover:text-ink hover:decoration-tomato"
          >
            Notes
          </Link>
          <Link
            href="/contact"
            className="text-muted underline decoration-line decoration-2 underline-offset-4 transition-colors hover:text-ink hover:decoration-tomato"
          >
            Say hi
          </Link>
        </div>
      </nav>

      {/* Header + Polished Ascending 3D Trajectory Chart */}
      <section
        className="rise mt-10 grid items-end gap-8 min-[900px]:mt-14 min-[900px]:grid-cols-12"
        style={{ "--i": 1 } as React.CSSProperties}
      >
        <div className="min-[900px]:col-span-5">
          <p className="font-dot text-sm font-black uppercase text-muted">
            JOVEO · OFBUSINESS · ZOSTEL
          </p>
          <h1 className="mt-2.5 text-balance text-[clamp(2.35rem,5vw,3.65rem)] font-bold leading-[1.02] tracking-[-0.04em]">
            Career Journey
          </h1>
          <p className="mt-4 text-[1.03125rem] leading-[1.58] text-muted">
            Currently Technical Lead at Joveo taking AI-native products from 0 to 1—after two promotions at Joveo,
            high-speed fintech &amp; logistics engineering at OfBusiness, and starting out as an intern at Zostel.
          </p>
        </div>

        {/* Polished Interactive 5-Step Ascending 3D Trajectory Instrument */}
        <div
          className="overflow-hidden rounded-[1.375rem] border-2 border-ink bg-white min-[900px]:col-span-7"
          style={{
            boxShadow: "0 5px 0 #14204A, 0 20px 36px -20px rgba(20, 32, 74, 0.28)",
          }}
        >
          {/* Compact studio header strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink bg-[#141518] px-4 py-2.5 text-[#5CF2C8]">
            <div className="flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: activeStep.color }}
                aria-hidden
              />
              <span className="font-dot text-[0.71875rem] font-black uppercase tracking-wide">
                SCOPE &amp; OWNERSHIP
              </span>
            </div>
            <span className="font-dot text-[0.71875rem] font-black text-white/90">
              {activeStep.company} · <span className="text-[#FFD23F]">{activeStep.scopeTag}</span>
            </span>
          </div>

          <div
            className="px-4 pb-3.5 pt-5 sm:px-5"
            style={{
              backgroundImage: "radial-gradient(rgba(20, 32, 74, 0.08) 1px, transparent 1px)",
              backgroundSize: "0.85rem 0.85rem",
            }}
          >
            {/* Chart canvas with subtle reference hairlines + exponential trend arc */}
            <div className="relative h-[12.25rem] pt-4">
              {/* Horizontal reference guidelines */}
              {[25, 50, 75].map((pct) => (
                <div
                  key={pct}
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 border-t border-dashed border-ink/10"
                  style={{ bottom: `${pct}%` }}
                />
              ))}

              {/* Subtle upward exponential curve behind bars */}
              <svg
                aria-hidden
                viewBox="0 0 500 180"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <path
                  d="M 48 134 C 150 116, 260 96, 345 64 C 392 46, 424 22, 452 10"
                  fill="none"
                  stroke="#2F7BFF"
                  strokeOpacity="0.22"
                  strokeWidth="2.5"
                  strokeDasharray="5 6"
                  strokeLinecap="round"
                />
              </svg>

              {/* 5 Ascending 3D Molded Steps */}
              <div className="relative grid h-full grid-cols-5 items-end gap-2 sm:gap-2.5">
                {STEPS.map((step) => {
                  const isSelected = selectedStep === step.id;
                  const isLead = step.id === "joveo-lead";

                  return (
                    <div key={step.id} className="flex h-full flex-col justify-end">
                      <motion.button
                        type="button"
                        onClick={() => handleStepSelect(step.id)}
                        onPointerEnter={() => handleStepSelect(step.id)}
                        whileHover={{ y: isSelected ? -2 : -3 }}
                        whileTap={{ y: 2 }}
                        animate={{ y: isSelected ? -2 : 0 }}
                        transition={{ type: "spring", stiffness: 460, damping: 24 }}
                        style={{
                          height: `${step.heightPct}%`,
                          background: isSelected
                            ? `linear-gradient(180deg, ${step.color} 0%, ${step.color} 72%, ${step.shade} 160%)`
                            : "linear-gradient(180deg, #FFFFFF 0%, #F4F6FB 100%)",
                          borderColor: isSelected ? "#14204A" : "#C9D2E6",
                          boxShadow: isSelected
                            ? `inset 0 2px 0 rgba(255,255,255,0.36), 0 4px 0 #14204A, 0 12px 22px -10px ${step.color}`
                            : "inset 0 2px 0 #FFFFFF, 0 3px 0 #C5CEE3",
                        }}
                        className="group relative flex w-full cursor-pointer flex-col items-center justify-between overflow-visible rounded-t-xl rounded-b-lg border-2 px-1 py-2 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                      >
                        {/* Colored top cap accent on resting bars so each stage keeps its identity */}
                        {!isSelected && (
                          <span
                            aria-hidden
                            className="absolute inset-x-2 top-0 h-[0.2rem] rounded-b-full"
                            style={{ backgroundColor: step.color }}
                          />
                        )}

                        {/* Crown badge floating cleanly above Tech Lead */}
                        {step.current && (
                          <span className="absolute -top-3.5 inline-flex items-center gap-1 rounded-md border-[1.5px] border-ink bg-coin px-1.5 py-0.5 font-dot text-[0.5625rem] font-black uppercase leading-none text-ink shadow-[0_2px_0_#14204A]">
                            ★ NOW
                          </span>
                        )}

                        <span
                          className={`mt-0.5 font-extrabold leading-tight tracking-[-0.015em] ${
                            isLead ? "text-[0.75rem]" : "text-[0.6875rem]"
                          } ${isSelected ? "text-white" : "text-ink"}`}
                        >
                          {step.roleShort}
                        </span>

                        {isLead && (
                          <span
                            className={`hidden rounded-md px-1.5 py-0.5 font-dot text-[0.5625rem] font-black uppercase sm:inline-block ${
                              isSelected ? "bg-ink/25 text-[#FFD23F]" : "bg-[#2F7BFF]/10 text-[#184FC4]"
                            }`}
                          >
                            0→1 Lead
                          </span>
                        )}

                        <span
                          className={`font-dot text-[0.625rem] font-black ${
                            isSelected ? "text-white/90" : "text-muted"
                          }`}
                        >
                          {step.period}
                        </span>
                      </motion.button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Solid floor baseline + architectural company brackets */}
            <div className="mt-0.5 border-t-2 border-ink pt-2.5">
              <div className="grid grid-cols-5 items-center gap-2 text-center sm:gap-2.5">
                <span
                  className={`truncate text-[0.71875rem] font-extrabold tracking-[-0.01em] transition-colors ${
                    selectedStep === "zostel" ? "text-ink" : "text-muted"
                  }`}
                >
                  Zostel
                </span>
                <span
                  className={`truncate text-[0.71875rem] font-extrabold tracking-[-0.01em] transition-colors ${
                    selectedStep === "ofbusiness" ? "text-ink" : "text-muted"
                  }`}
                >
                  OfBusiness
                </span>
                <div className="col-span-3 flex items-center gap-1.5">
                  <span
                    aria-hidden
                    className={`h-2 w-[1.5px] shrink-0 rounded-full transition-colors ${
                      selectedStep.startsWith("joveo") ? "bg-ink" : "bg-ink/30"
                    }`}
                  />
                  <span
                    aria-hidden
                    className={`h-[1.5px] flex-1 transition-colors ${
                      selectedStep.startsWith("joveo") ? "bg-ink/50" : "bg-ink/20"
                    }`}
                  />
                  <span
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-md border-[1.5px] px-2 py-0.5 text-[0.6875rem] font-extrabold leading-none tracking-[-0.01em] transition-all ${
                      selectedStep.startsWith("joveo")
                        ? "border-ink bg-white text-ink shadow-[0_2px_0_#14204A]"
                        : "border-ink/25 bg-white text-muted shadow-[0_1.5px_0_rgba(20,32,74,0.12)]"
                    }`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#2F7BFF]" aria-hidden />
                    <span>Joveo</span>
                    <span className="font-dot text-[0.625rem] font-black text-muted">3 ROLES</span>
                  </span>
                  <span
                    aria-hidden
                    className={`h-[1.5px] flex-1 transition-colors ${
                      selectedStep.startsWith("joveo") ? "bg-ink/50" : "bg-ink/20"
                    }`}
                  />
                  <span
                    aria-hidden
                    className={`h-2 w-[1.5px] shrink-0 rounded-full transition-colors ${
                      selectedStep.startsWith("joveo") ? "bg-ink" : "bg-ink/30"
                    }`}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Row 1: Joveo Hero Spread (3 Promotions + Synced Oversized Stat Tiles) */}
      <section
        className="rise mt-8 overflow-hidden rounded-[1.5rem] border-2 border-ink bg-white transition-shadow"
        style={{
          "--i": 2,
          boxShadow: selectedStep.startsWith("joveo")
            ? "0 6px 0 #14204A, 0 22px 42px -18px rgba(47, 123, 255, 0.35)"
            : "0 5px 0 #14204A",
        } as React.CSSProperties}
      >
        {/* Joveo Blue Enamel Header */}
        <div
          className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink bg-[#2F7BFF] px-5 py-3.5 text-white sm:px-6"
          style={{ boxShadow: "inset 0 2px 0 rgba(255,255,255,0.3), inset 0 -2px 0 #184FC455" }}
        >
          <div className="flex items-center gap-2.5">
            <h2 className="text-[1.25rem] font-extrabold tracking-[-0.025em]">Joveo</h2>
            <span className="rounded-md border-[1.5px] border-ink bg-coin px-2 py-0.5 font-dot text-[0.6875rem] font-black uppercase leading-none text-ink shadow-[0_2px_0_#14204A]">
              Current · 2 Promotions
            </span>
          </div>
          <span className="font-dot text-sm font-black text-white/95">
            2022 — Present · Bengaluru
          </span>
        </div>

        <div
          className="grid gap-6 p-5 sm:p-6 min-[880px]:grid-cols-12"
          style={{
            backgroundImage: "radial-gradient(rgba(20, 32, 74, 0.07) 1px, transparent 1px)",
            backgroundSize: "0.875rem 0.875rem",
          }}
        >
          {/* Left 7 cols: 3-Tier Promotion Switcher + Active Role Story */}
          <div className="flex flex-col justify-between gap-5 min-[880px]:col-span-7">
            {/* Molded 3D Promotion Pills */}
            <div role="tablist" aria-label="Joveo roles" className="grid grid-cols-3 gap-2">
              {JOVEO_TIERS.map((tier) => {
                const isActive = tier.id === joveoTier;
                return (
                  <motion.button
                    key={tier.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleTierSelect(tier.id)}
                    whileHover={{ y: isActive ? 1 : -1.5 }}
                    whileTap={{ y: 3 }}
                    animate={{ y: isActive ? 1.5 : 0 }}
                    className="flex cursor-pointer flex-col items-start rounded-xl border-2 px-3 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                    style={
                      isActive
                        ? {
                            backgroundColor: "#141518",
                            borderColor: "#141518",
                            boxShadow: "inset 0 2px 0 rgba(255,255,255,0.14), 0 3px 0 #090A0C",
                          }
                        : {
                            backgroundColor: "#FFFFFF",
                            borderColor: "#CBD3E6",
                            boxShadow: "inset 0 2px 0 #FFFFFF, 0 4px 0 #C5CEE3",
                          }
                    }
                  >
                    <span className={`text-[0.8125rem] font-extrabold leading-tight ${isActive ? "text-white" : "text-ink"}`}>
                      {tier.short}
                    </span>
                    <span className={`mt-1 font-dot text-[0.6875rem] font-black ${isActive ? "text-[#5CF2C8]" : "text-muted"}`}>
                      {tier.period}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Active Promotion Narrative */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeTier.id}
                role="tabpanel"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.15 }}
                className="space-y-3.5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[1.1875rem] font-extrabold tracking-[-0.02em] text-ink">
                    {activeTier.title}
                  </h3>
                  <span className="font-dot text-xs font-black text-[#2F7BFF]">
                    {activeTier.period}
                  </span>
                </div>

                <p className="text-[1rem] font-bold leading-snug text-ink">{activeTier.headline}</p>

                <p className="text-[0.9375rem] leading-[1.65] text-[#27325c]">{activeTier.summary}</p>

                <ul className="flex flex-wrap gap-1.5 pt-0.5">
                  {activeTier.tags.map((tag) => (
                    <li
                      key={tag}
                      className="inline-flex items-center gap-1.5 rounded-lg border-[1.5px] border-ink/20 bg-white px-2.5 py-1 text-xs font-semibold text-ink shadow-[0_2px_0_rgba(20,32,74,0.12)]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#2F7BFF]" />
                      {tag}
                    </li>
                  ))}
                </ul>

                {activeTier.link && (
                  <div className="pt-1">
                    <Link
                      href={activeTier.link.href}
                      className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#141518] bg-[#141518] px-4 py-1.5 text-sm font-semibold text-white shadow-[0_3px_0_rgba(0,0,0,0.28)] transition-transform hover:-translate-y-0.5 active:translate-y-0.5"
                    >
                      {activeTier.link.label}
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </Link>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right 5 cols: 3 Interactive Oversized Proof Tiles (Clicking syncs the role) */}
          <div className="flex flex-col justify-between gap-3 min-[880px]:col-span-5">
            {JOVEO_TIERS.map((tier) => {
              const isSelected = tier.id === joveoTier;
              const isLed = tier.metricStyle === "led";
              const isMint = tier.metricStyle === "mint";

              const activeBg = isLed ? "#141518" : isMint ? "#12B886" : "#FFD23F";
              const activeText = isLed ? "#5CF2C8" : isMint ? "#FFFFFF" : "#14204A";
              const activeSub = isLed ? "text-white/75" : isMint ? "text-white/90" : "text-ink/80";

              return (
                <motion.button
                  key={tier.id}
                  type="button"
                  onClick={() => handleTierSelect(tier.id)}
                  animate={{ scale: isSelected ? 1.015 : 0.99, opacity: isSelected ? 1 : 0.72 }}
                  whileHover={{ scale: 1.02, opacity: 1 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ type: "spring", stiffness: 420, damping: 26 }}
                  className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl border-2 px-4 py-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                  style={
                    isSelected
                      ? {
                          backgroundColor: activeBg,
                          borderColor: "#14204A",
                          color: activeText,
                          boxShadow: "0 5px 0 #14204A",
                        }
                      : {
                          backgroundColor: "#FFFFFF",
                          borderColor: "#CBD3E6",
                          color: "#14204A",
                          boxShadow: "0 3px 0 #CBD3E6",
                        }
                  }
                >
                  <div className="min-w-0">
                    <p
                      className={`font-dot text-[0.6875rem] font-black uppercase ${
                        isSelected ? activeSub : "text-muted"
                      }`}
                    >
                      {tier.short} · {tier.period}
                    </p>
                    <p className="mt-0.5 text-[0.9375rem] font-extrabold leading-tight">
                      {tier.metricLabel}
                    </p>
                    <p className={`mt-1 text-xs font-medium ${isSelected ? activeSub : "text-muted"}`}>
                      {tier.metricSub}
                    </p>
                  </div>
                  <span className="shrink-0 font-dot text-[1.75rem] font-black leading-none">
                    {tier.metricValue}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bento Row 2: OfBusiness (7 cols) + Zostel Origin Postcard (5 cols) */}
      <section className="rise mt-6 grid gap-6 min-[880px]:grid-cols-12" style={{ "--i": 3 } as React.CSSProperties}>
        {/* OfBusiness Bento Card */}
        <article
          onClick={() => handleStepSelect("ofbusiness")}
          className="flex cursor-pointer flex-col overflow-hidden rounded-[1.5rem] border-2 border-ink bg-white transition-transform hover:-translate-y-0.5 min-[880px]:col-span-7"
          style={{
            boxShadow:
              selectedStep === "ofbusiness"
                ? "0 6px 0 #14204A, 0 20px 36px -16px rgba(18, 184, 134, 0.35)"
                : "0 5px 0 #14204A",
          }}
        >
          <header
            className="flex items-center justify-between gap-2 border-b-2 border-ink bg-[#12B886] px-5 py-3 text-white"
            style={{ boxShadow: "inset 0 2px 0 rgba(255,255,255,0.28), inset 0 -2px 0 #0A876155" }}
          >
            <h2 className="text-[1.125rem] font-extrabold tracking-[-0.02em]">OfBusiness</h2>
            <span className="font-dot text-xs font-black text-white/95">2021 — 2022 · Gurugram</span>
          </header>

          <div
            className="flex flex-1 flex-col justify-between gap-4 p-5"
            style={{
              backgroundImage: "radial-gradient(rgba(20, 32, 74, 0.07) 1px, transparent 1px)",
              backgroundSize: "0.875rem 0.875rem",
            }}
          >
            <div>
              <p className="font-dot text-xs font-black uppercase text-muted">Software Engineer</p>
              <p className="mt-1 text-[1.0625rem] font-bold leading-snug text-ink">
                High-speed B2B logistics and fintech workflows at scale.
              </p>
              <p className="mt-2 text-[0.90625rem] leading-[1.6] text-[#27325c]">
                Built core logistics and fintech dashboards powering high-volume B2B commerce and credit
                operations—turning dense operational portals into fast, reliable tools teams could fly through.
              </p>
            </div>

            {/* 3 Bold Speed Metric Tiles */}
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { val: "40%", label: "Faster portals" },
                { val: "60%", label: "Faster onboarding" },
                { val: "+35%", label: "Approvals" },
              ].map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border-2 border-ink bg-[#F3FCF8] px-3 py-2.5 shadow-[0_3px_0_#14204A]"
                >
                  <p className="font-dot text-[1.375rem] font-black leading-none text-[#0A8761]">
                    {m.val}
                  </p>
                  <p className="mt-1 text-[0.71875rem] font-bold leading-tight text-ink">{m.label}</p>
                </div>
              ))}
            </div>
          </div>
        </article>

        {/* Zostel Origin Postcard */}
        <article
          onClick={() => handleStepSelect("zostel")}
          className="flex cursor-pointer flex-col overflow-hidden rounded-[1.5rem] border-2 border-ink bg-[#FFFDF4] transition-transform hover:-translate-y-0.5 min-[880px]:col-span-5"
          style={{
            boxShadow:
              selectedStep === "zostel"
                ? "0 6px 0 #14204A, 0 20px 36px -16px rgba(245, 158, 11, 0.38)"
                : "0 5px 0 #14204A",
          }}
        >
          <header
            className="flex items-center justify-between gap-2 border-b-2 border-ink bg-[#F59E0B] px-5 py-3 text-white"
            style={{ boxShadow: "inset 0 2px 0 rgba(255,255,255,0.28), inset 0 -2px 0 #C2720455" }}
          >
            <h2 className="text-[1.125rem] font-extrabold tracking-[-0.02em]">Zostel</h2>
            <span className="rounded-md border-[1.5px] border-ink bg-white px-2 py-0.5 font-dot text-[0.6875rem] font-black uppercase leading-none text-ink shadow-[0_2px_0_#14204A]">
              Origin · Intern
            </span>
          </header>

          <div
            className="flex flex-1 flex-col justify-between gap-4 p-5"
            style={{
              backgroundImage: "radial-gradient(rgba(20, 32, 74, 0.06) 1px, transparent 1px)",
              backgroundSize: "0.875rem 0.875rem",
            }}
          >
            <div>
              <p className="font-dot text-xs font-black uppercase text-[#B46904]">
                Software Engineering Intern
              </p>
              <p className="mt-1 text-[1.0625rem] font-bold leading-snug text-ink">
                Where shipping real user-facing software started.
              </p>
              <p className="mt-2 text-[0.90625rem] leading-[1.6] text-[#27325c]">
                First taste of production engineering at India&apos;s iconic backpacker hostel and travel
                network—shipping customer-facing web flows fast in a lean startup environment.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {["First prod features", "Travel UX", "Startup velocity"].map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 rounded-lg border-[1.5px] border-ink/20 bg-white px-2.5 py-1 text-xs font-semibold text-ink shadow-[0_2px_0_rgba(20,32,74,0.12)]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </article>
      </section>

      {/* Clean Next-Step Footer */}
      <footer className="rise mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-sm text-muted" style={{ "--i": 4 } as React.CSSProperties}>
        <p>
          Want to see what I&apos;ve built? Browse{" "}
          <Link href="/projects" className="font-medium text-ink underline decoration-tomato decoration-2 underline-offset-4">
            Projects
          </Link>{" "}
          or read{" "}
          <Link href="/blog" className="font-medium text-ink underline decoration-tomato decoration-2 underline-offset-4">
            Notes
          </Link>
          .
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-coin px-4 py-1.5 text-xs font-extrabold uppercase text-ink shadow-[0_3px_0_#14204A] transition-transform hover:-translate-y-0.5 active:translate-y-0.5"
        >
          Say hi →
        </Link>
      </footer>
    </div>
  );
}
