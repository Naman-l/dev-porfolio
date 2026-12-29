"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, type CSSProperties } from "react";
import { lastPointer, useStore } from "@/lib/store";

const REVEAL = 950;
const BARS = 6;

/**
 * The change of scene between the signpost, the projects and the blog.
 * A disc in the sign's colour grows from where you clicked until it fills the screen,
 * the view changes underneath, then the colour lifts away in strips.
 * Everything here moves with CSS transforms and opacity only, so it stays smooth
 * even while the page underneath is busy being built.
 */
export default function Transition() {
  const trans = useStore((s) => s.trans);
  const router = useRouter();
  const pathname = usePathname();
  const key = trans?.key;
  const stage = trans?.stage;

  useEffect(() => {
    const track = (e: PointerEvent) => {
      lastPointer.x = e.clientX;
      lastPointer.y = e.clientY;
    };
    window.addEventListener("pointerdown", track, true);
    window.addEventListener("pointermove", track, true);
    return () => {
      window.removeEventListener("pointerdown", track, true);
      window.removeEventListener("pointermove", track, true);
    };
  }, []);

  // Reduced motion: change the view at once, with no cover.
  useEffect(() => {
    const now = useStore.getState().trans;
    if (!now || now.stage !== "cover") return;
    const route = now.target?.startsWith("/") ? now.target : null;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      useStore.getState().set({ trans: null });
      if (route) router.push(route);
      else {
        window.history.pushState(null, "", now.target ? "/projects" : "/");
        useStore.getState().open(now.target);
      }
      return;
    }
    if (route) router.prefetch(route);
    // If the animation never reports back, change the view anyway.
    const timer = setTimeout(() => covered(now.key), 1500);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, stage, router]);

  // The disc has filled the screen: change the view underneath it.
  const done = useRef(0);
  const covered = (which: number) => {
    const now = useStore.getState().trans;
    if (!now || now.key !== which || now.stage !== "cover" || done.current === which) return;
    done.current = which;
    const reveal = () => {
      const t = useStore.getState().trans;
      if (t?.key === which && t.stage === "cover") useStore.getState().set({ trans: { ...t, stage: "reveal" } });
    };
    if (now.target?.startsWith("/")) {
      router.push(now.target);
      setTimeout(reveal, 4000); // never leave the screen covered
    } else {
      // The projects have their own address, so the browser's back button and shared links work.
      window.history.pushState(null, "", now.target ? "/projects" : "/");
      useStore.getState().open(now.target);
      window.scrollTo(0, 0);
      setTimeout(reveal, 300);
    }
  };

  // A new page has arrived: give it a moment to draw, then lift the cover.
  useEffect(() => {
    const now = useStore.getState().trans;
    if (!now || now.stage !== "cover" || now.target !== pathname) return;
    window.scrollTo(0, 0);
    const timer = setTimeout(() => useStore.getState().set({ trans: { ...now, stage: "reveal" } }), 160);
    return () => clearTimeout(timer);
  }, [pathname, key, stage]);

  useEffect(() => {
    if (stage !== "reveal") return;
    const timer = setTimeout(() => useStore.getState().set({ trans: null }), REVEAL + 1500);
    return () => clearTimeout(timer);
  }, [key, stage]);

  if (!trans) return null;
  const r = Math.hypot(Math.max(trans.x, window.innerWidth - trans.x), Math.max(trans.y, window.innerHeight - trans.y)) + 2;
  return (
    <div key={trans.key} className={`tr ${trans.back ? "tr-back" : ""} tr-${trans.stage}`} style={{ "--c": trans.color } as CSSProperties} aria-hidden>
      {trans.stage === "cover" ? (
        <span className="tr-disc" onAnimationEnd={() => covered(trans.key)} style={{ left: trans.x - r, top: trans.y - r, width: r * 2, height: r * 2 }} />
      ) : (
        <span className="tr-bars">
          {Array.from({ length: BARS }, (_, i) => (
            <span key={i} style={{ "--i": i } as CSSProperties} onAnimationEnd={i === (trans.back ? 0 : BARS - 1) ? () => useStore.getState().set({ trans: null }) : undefined} />
          ))}
        </span>
      )}
      <span className="tr-chev">
        <svg viewBox="0 0 300 100" fill="none" stroke="#fff" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round">
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${70 + i * 80} 15l-40 35 40 35`} style={{ "--i": i } as CSSProperties} />
          ))}
        </svg>
      </span>
    </div>
  );
}
