"use client";

import Link from "next/link";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { earlierWork, projects, type Project, type ProjectLink } from "@/content/site";
import { travel, useStore } from "@/lib/store";
import { sfx } from "@/lib/sound";
import { item, list } from "./HomeText";
import Typing from "./Typing";

const tile = "relative h-[9.375rem] min-[900px]:h-[clamp(10.625rem,26vh,15.625rem)] shrink-0 origin-left overflow-hidden rounded-[1.375rem] shadow-[0_0_0_1px_rgba(20,32,74,0.06),0_24px_40px_-28px_rgba(20,32,74,0.4)] will-change-transform";

const isVideo = (src: string) => /\.(mp4|webm|mov)$/i.test(src);

/** A video tile. It plays, silent and looping, only while its row is on screen. */
function Clip({ src, label, playing }: { src: string; label: string; playing: boolean }) {
  const ref = useRef<HTMLVideoElement>(null!);
  useEffect(() => {
    if (playing) ref.current.play().catch(() => {});
    else ref.current.pause();
  }, [playing]);
  return (
    <div className={`${tile} aspect-video bg-ink`}>
      <video ref={ref} src={src} aria-label={label} muted loop playsInline preload="metadata" className="h-full w-full object-cover" />
      <span className="absolute bottom-3 right-3 grid h-6 w-6 place-items-center rounded-full bg-ink/70 text-white backdrop-blur">
        <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" aria-hidden>
          {playing ? <path d="M2 1h2v8H2zM6 1h2v8H6z" /> : <path d="M2.5 1v8l6.5-4z" />}
        </svg>
      </span>
    </div>
  );
}

/** Counts up to the year when its row comes on screen. */
function Year({ value, playing }: { value: string; playing: boolean }) {
  const target = Number(value) || 0;
  const [shown, setShown] = useState(target);
  useEffect(() => {
    if (!playing || !target) return;
    let n = target - 24;
    setShown(n);
    const timer = setInterval(() => {
      n += 1;
      setShown(n);
      if (n >= target) clearInterval(timer);
    }, 40);
    return () => clearInterval(timer);
  }, [playing, target]);
  return <>{target ? shown : value}</>;
}

/** What a project shows until it has pictures or videos of its own. The tiles move while on screen. */
function Placeholders({ project, playing }: { project: Project; playing: boolean }) {
  return (
    <>
      <div className={`${tile} flex aspect-[16/10] items-end p-6 text-white`} style={{ backgroundColor: project.color }}>
        <motion.span
          className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/15"
          animate={playing ? { scale: [1, 1.25, 1], x: [0, -14, 0] } : {}}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
        <span className="relative text-[clamp(1.625rem,3vw,2.5rem)] font-bold leading-none tracking-[-0.03em]">{project.name}</span>
      </div>
      <div className={`${tile} grid aspect-square place-items-center bg-white bg-[radial-gradient(#dfe3ee_1.5px,transparent_1.5px)] [background-size:1rem_1rem]`}>
        <motion.span
          className="h-[46%] w-[46%]"
          style={{ backgroundColor: project.color, borderRadius: "50%" }}
          animate={playing ? { borderRadius: ["50%", "24%", "50%"], rotate: [0, 90, 180], scale: [1, 0.82, 1] } : {}}
          transition={{ duration: 3.2, repeat: Infinity, ease: [0.7, 0, 0.3, 1] }}
        />
      </div>
      <div className={`${tile} flex aspect-[16/10] items-center bg-white p-7 font-dot text-[0.96875rem] font-black leading-snug text-ink`}>
        <p>
          <Typing text={project.tagline} playing={playing} />
        </p>
      </div>
      <div className={`${tile} grid aspect-[4/3] place-items-center bg-ink font-dot text-[clamp(2.5rem,5vw,4rem)] font-black`} style={{ color: project.color }}>
        <Year value={project.year ?? ""} playing={playing} />
      </div>
      <div className={`${tile} march aspect-[16/10]`} style={{ backgroundColor: project.color, animationPlayState: playing ? "running" : "paused" }} />
    </>
  );
}

/** A strip of pictures you drag or scroll sideways. Cards swing towards you as they reach the right edge. */
function Row({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null!);
  const inView = useInView(ref, { amount: 0.3 });
  const reduced = useStore((s) => s.reduced);
  const playing = inView && !reduced;

  useEffect(() => {
    const row = ref.current;
    const reduced = useStore.getState().reduced;
    const bend = () => {
      if (reduced) return;
      const width = row.clientWidth;
      for (const card of row.children as HTMLCollectionOf<HTMLElement>) {
        const left = card.offsetLeft - row.scrollLeft;
        const t = Math.min(1, Math.max(0, (left + card.offsetWidth * 0.5 - width * 0.55) / (width * 0.5)));
        card.style.transform = t ? `perspective(900px) rotateY(${-46 * t * t}deg)` : "";
      }
    };
    bend();

    // Drag with the mouse, and keep gliding after letting go.
    let dragging = false;
    let last = 0;
    let velocity = 0;
    let frame = 0;
    const glide = () => {
      velocity *= 0.94;
      row.scrollLeft -= velocity;
      if (Math.abs(velocity) > 0.3) frame = requestAnimationFrame(glide);
    };
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      dragging = true;
      last = e.clientX;
      velocity = 0;
      cancelAnimationFrame(frame);
      row.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      velocity = e.clientX - last;
      last = e.clientX;
      row.scrollLeft -= velocity;
    };
    const up = () => {
      if (!dragging) return;
      dragging = false;
      frame = requestAnimationFrame(glide);
    };
    row.addEventListener("scroll", bend, { passive: true });
    row.addEventListener("pointerdown", down);
    row.addEventListener("pointermove", move);
    row.addEventListener("pointerup", up);
    row.addEventListener("pointercancel", up);
    window.addEventListener("resize", bend);
    return () => {
      cancelAnimationFrame(frame);
      row.removeEventListener("scroll", bend);
      row.removeEventListener("pointerdown", down);
      row.removeEventListener("pointermove", move);
      row.removeEventListener("pointerup", up);
      row.removeEventListener("pointercancel", up);
      window.removeEventListener("resize", bend);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="no-scrollbar relative -mx-6 -my-8 flex cursor-grab select-none gap-4 overflow-x-auto px-6 py-8 active:cursor-grabbing min-[900px]:-mx-14 min-[900px]:px-14"
    >
      {project.images?.length ? (
        project.images.map((src, i) =>
          isVideo(src) ? (
            <Clip key={src} src={src} label={`${project.name}, video ${i + 1}`} playing={playing} />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={src} src={src} alt={`${project.name}, picture ${i + 1}`} draggable={false} className={`${tile} w-auto bg-white object-cover`} />
          ),
        )
      ) : (
        <Placeholders project={project} playing={playing} />
      )}
      <div className="w-[30%] shrink-0" aria-hidden />
    </div>
  );
}

function ActionLink({ link, primary }: { link: ProjectLink; primary?: boolean }) {
  const internal = link.href.startsWith("/");
  const style = primary
    ? "inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-1.5 text-sm font-medium text-white transition-transform hover:-translate-y-0.5 active:scale-95"
    : "inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-sm font-medium text-ink shadow-[0_1px_0_rgba(20,32,74,0.08),0_0_0_1px_rgba(20,32,74,0.08)] transition-transform hover:-translate-y-0.5 active:scale-95";

  const icon = internal ? (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  ) : (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );

  if (internal) {
    return (
      <Link
        href={link.href}
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
          e.preventDefault();
          sfx.click();
          travel(link.href, { x: e.clientX, y: e.clientY });
        }}
        className={style}
      >
        {link.label}
        {icon}
      </Link>
    );
  }

  return (
    <a href={link.href} target="_blank" rel="noreferrer" className={style}>
      {link.label}
      {icon}
    </a>
  );
}

/** The projects view: one row of pictures per project. */
export default function WorkPanel() {
  const ref = useRef<HTMLDivElement>(null!);

  // Tell the scene how far the list is scrolled, and the index which project is on screen.
  // On a phone the whole page scrolls; on a wide screen only this column does.
  useEffect(() => {
    const el = ref.current;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const page = window.innerWidth < 900;
      const range = page ? document.documentElement.scrollHeight - window.innerHeight : el.scrollHeight - el.clientHeight;
      const top = page ? window.scrollY : el.scrollTop;
      const mark = page ? window.innerHeight * 0.4 : el.getBoundingClientRect().top + el.clientHeight * 0.4;
      const nodes = el.querySelectorAll("[data-section]");
      let section = 0;
      nodes.forEach((node, i) => {
        if (node.getBoundingClientRect().top < mark) section = i;
      });
      if (range > 0 && top >= range - 24) section = Math.max(0, nodes.length - 1);
      useStore.getState().set({ scroll: range > 0 ? top / range : 0, section });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <motion.div
      ref={ref}
      data-panel
      variants={{ ...list, show: { opacity: 1, transition: { duration: 0.3, staggerChildren: 0.09, delayChildren: 0.3 } } }}
      initial="hide"
      animate="show"
      exit="exit"
      className="no-scrollbar pointer-events-auto flex min-h-svh flex-col scroll-pt-14 [perspective:56.25rem] min-[900px]:h-svh min-[900px]:min-h-0 min-[900px]:gap-16 min-[900px]:overflow-y-auto min-[900px]:overflow-x-clip min-[900px]:border-r min-[900px]:border-line min-[900px]:px-14 min-[900px]:py-14"
    >
      {/* On a phone the title sits over the scene, beside the small signpost. */}
      <motion.div
        variants={item}
        className="pointer-events-none flex h-[23svh] min-h-[10.625rem] shrink-0 origin-top flex-col justify-between px-6 pb-5 pt-5 min-[900px]:pointer-events-auto min-[900px]:h-auto min-[900px]:min-h-0 min-[900px]:flex-row min-[900px]:items-center min-[900px]:justify-start min-[900px]:gap-4 min-[900px]:p-0"
      >
        <Link
          href="/"
          aria-label="Back to the signpost"
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            e.preventDefault();
            sfx.click();
            travel(null, { x: e.clientX, y: e.clientY });
          }}
          className="pointer-events-auto grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white shadow-[0_1px_0_rgba(20,32,74,0.08),0_0_0_1px_rgba(20,32,74,0.06)] transition-transform hover:-translate-x-1 active:scale-90"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M14.5 6l-6 6 6 6" />
          </svg>
        </Link>
        <h1 className="hidden text-[clamp(2.125rem,3.6vw,3.125rem)] font-semibold leading-none tracking-[-0.045em] min-[900px]:block">Projects</h1>
      </motion.div>

      <div className="flex grow flex-col gap-11 overflow-x-clip rounded-t-[1.75rem] bg-paper px-6 pb-10 pt-9 shadow-[0_-12px_40px_rgba(20,32,74,0.08)] min-[900px]:contents">
        <motion.div variants={item} className="origin-top min-[900px]:hidden">
          <h1 className="text-[2.75rem] font-semibold leading-none tracking-[-0.045em]">Projects</h1>
          <p className="mt-2 text-[0.96875rem] text-muted">{projects.length} AI-native builds. Swipe a row to see more.</p>
        </motion.div>
      {projects.map((project, i) => (
        <motion.article key={project.name} id={`project-${i}`} data-section variants={item} className="shrink-0 origin-top">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h2 className="text-xl font-semibold tracking-[-0.025em]">{project.name}</h2>
            <p className="text-[0.96875rem] text-muted">{project.tagline}</p>
          </div>
          <div className="mt-6">
            <Row project={project} />
          </div>
          {project.description && <p className="mt-6 max-w-[38em] text-[0.96875rem] leading-[1.6] text-[#27325c]">{project.description}</p>}
          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[0.90625rem] text-muted">
            {project.role && <span>{project.role}</span>}
            {project.builtWith && <span>{project.builtWith.join(", ")}</span>}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <ActionLink link={project.primaryLink} primary />
            {project.secondaryLink && <ActionLink link={project.secondaryLink} />}
          </div>
        </motion.article>
      ))}

        <motion.section id="earlier-work" data-section variants={item} className="shrink-0 origin-top border-t border-line pt-12">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-base font-semibold tracking-[-0.015em] text-ink">Selected Earlier Work</h2>
            <span className="font-dot text-[0.8125rem] font-black text-muted">2021 — 2025</span>
          </div>
          <ul className="mt-4 divide-y divide-line">
            {earlierWork.map((entry) => (
              <li key={entry.title} className="flex items-baseline justify-between gap-4 py-3.5 text-[0.90625rem] leading-snug">
                <p className="min-w-0">
                  <span className="font-medium text-ink">{entry.title}</span>
                  <span className="text-muted"> · {entry.company} — {entry.outcome}</span>
                </p>
                <span className="shrink-0 font-dot text-[0.8125rem] font-black text-faint">{entry.period}</span>
              </li>
            ))}
          </ul>
        </motion.section>

        <div className="h-[12vh] shrink-0 min-[900px]:h-[20vh]" aria-hidden />
      </div>
    </motion.div>
  );
}
