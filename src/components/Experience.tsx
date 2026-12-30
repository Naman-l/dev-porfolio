"use client";

import dynamic from "next/dynamic";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig } from "motion/react";
import { site } from "@/content/site";
import { DUR, ORDER, travel, useStore } from "@/lib/store";
import { sfx } from "@/lib/sound";
import type { PostMeta } from "@/lib/types";
import Burst from "./Burst";
import CursorPill from "./CursorPill";
import WorkIndex from "./WorkIndex";
import HomeText from "./HomeText";
import HoverCard from "./HoverCard";
import Loader from "./Loader";
import PaintOverlay from "./PaintOverlay";
import Stops from "./Stops";
import WorkPanel from "./WorkPanel";

const Scene = dynamic(() => import("./scene/Scene"), { ssr: false });

const css = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

const WEATHER: [number, string][] = [
  [0, "clear"],
  [3, "cloudy"],
  [48, "fog"],
  [67, "rain"],
  [77, "snow"],
  [82, "showers"],
  [99, "storm"],
];

export default function Experience({
  posts,
  initialActive = null,
}: {
  posts: PostMeta[];
  initialActive?: string | null;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const phase = useStore((s) => s.phase);
  const storeActive = useStore((s) => s.active);
  const sceneReady = useStore((s) => s.sceneReady);
  const [mounted, setMounted] = useState(false);
  const active = mounted ? storeActive : initialActive;
  const [fonts, setFonts] = useState(false);
  // Counts each time this page is shown, including coming back from the blog, so the text animates in afresh.
  const [visit, setVisit] = useState(0);
  const pointer = useRef({ x: 0, y: 0 });

  // Start-up: read preferences and wait for the fonts the scene draws with.
  useEffect(() => {
    setMounted(true);
    useStore.getState().set({
      posts,
      reduced: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      quick: sessionStorage.getItem("seen") === "1",
      sound: localStorage.getItem("sound") === "1",
    });
    router.prefetch("/blog");
    setVisit((v) => v + 1);
    Promise.all([
      document.fonts.load(`800 32px ${css("--font-display")}`),
      document.fonts.load(`900 32px ${css("--font-dot")}`),
    ])
      .catch(() => {})
      .then(() => setFonts(true));

    if (site.weather) {
      const { lat, lon } = site.weather;
      fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code`)
        .then((r) => r.json())
        .then((d) => {
          const code = Number(d.current.weather_code);
          const label = WEATHER.find(([max]) => code <= max)?.[1] ?? "";
          useStore.getState().set({ weather: { temp: d.current.temperature_2m, label } });
        })
        .catch(() => {});
    }
  }, [posts, router]);

  // The address decides the view: /projects shows the projects, anything else the signpost.
  useEffect(() => {
    useStore.getState().open(pathname === "/projects" ? "work" : null);
    document.title = pathname === "/projects" ? `Projects | ${site.fullName}` : site.title;
  }, [pathname]);

  // The intro: each phase hands over to the next after its time is up.
  useEffect(() => {
    const store = useStore.getState();
    if (phase === "ready") {
      sessionStorage.setItem("seen", "1");
      return;
    }
    if (phase === "loading" && !(fonts && sceneReady)) return;
    // Skip the intro for reduced motion, and when the page opens straight on the projects.
    if (store.reduced || store.active) {
      store.setPhase("ready");
      return;
    }
    const next = ORDER[ORDER.indexOf(phase) + 1];
    const timer = setTimeout(() => store.setPhase(next), DUR[phase] * 1000 * (store.quick ? 0.4 : 1));
    return () => clearTimeout(timer);
  }, [phase, fonts, sceneReady]);

  // Keyboard and pointer shortcuts.
  useEffect(() => {
    const skip = () => {
      const store = useStore.getState();
      if (store.phase !== "ready" && store.phase !== "loading") store.setPhase("ready");
    };
    const onKey = (e: KeyboardEvent) => {
      const store = useStore.getState();
      if (store.phase !== "ready") {
        if (e.key === "Escape" || e.key === "Enter") skip();
      } else if (e.key === "Escape" && store.active) {
        sfx.click();
        travel(null);
      }
    };
    const onMove = (e: PointerEvent) => {
      pointer.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", skip);
    window.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <main className="relative min-h-svh overflow-x-clip">
      <div className="fixed inset-0" aria-hidden>
        {fonts && <Scene />}
      </div>

      <Loader />
      <PaintOverlay />

      <div className={`pointer-events-none relative z-10 min-[900px]:mt-0 min-[900px]:h-svh ${active ? "min-[900px]:w-[calc(100vw-18.75rem)]" : "mt-[58svh] min-[900px]:w-[49vw] min-[900px]:max-w-[45rem]"}`}>
        <Stops />
        <AnimatePresence mode="wait" initial={false}>
          {active ? <WorkPanel key={`work-${visit}`} /> : <HomeText key={`home-${visit}`} posts={posts} />}
        </AnimatePresence>
      </div>

      <AnimatePresence>{active && <WorkIndex key="index" />}</AnimatePresence>
      <MotionConfig reducedMotion="user">
        <HoverCard />
      </MotionConfig>
      <CursorPill />
      <Burst />

      <noscript>
        <style>{`[data-reveal]{opacity:1!important;transform:none!important;filter:none!important}`}</style>
      </noscript>
    </main>
  );
}
