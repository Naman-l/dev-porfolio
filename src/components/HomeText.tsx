"use client";

import Link from "next/link";
import { motion, type Variants } from "motion/react";
import { earlierWork, hats, projects, site } from "@/content/site";
import { isShown, travel, useStore } from "@/lib/store";
import { sfx } from "@/lib/sound";
import type { PostMeta } from "@/lib/types";
import CrayonDock from "./CrayonDock";
import HatRack from "./HatRack";

export const list: Variants = {
  hide: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.3, staggerChildren: 0.08, delayChildren: 0.15 } },
  exit: { opacity: 0, x: -20, transition: { duration: 0.22 } },
};

/** Each block swings up into place, as if hinged at its top edge. */
export const item: Variants = {
  hide: { opacity: 0, y: 26, rotateX: -55 },
  show: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { type: "spring", stiffness: 120, damping: 17 },
  },
};

export const column =
  "no-scrollbar pointer-events-auto flex min-h-[68svh] flex-col rounded-t-[1.75rem] bg-paper px-6 pb-14 pt-9 shadow-[0_-12px_40px_rgba(20,32,74,0.08)] [perspective:56.25rem] min-[900px]:h-svh min-[900px]:min-h-0 min-[900px]:overflow-y-auto min-[900px]:rounded-none min-[900px]:bg-transparent min-[900px]:px-10 min-[900px]:py-12 min-[900px]:shadow-none min-[1280px]:px-14";

export const link = "underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-tomato";

function SoundToggle() {
  const sound = useStore((s) => s.sound);
  return (
    <button
      type="button"
      aria-pressed={sound}
      onClick={() => {
        const next = !sound;
        localStorage.setItem("sound", next ? "1" : "0");
        useStore.getState().set({ sound: next });
        if (next) sfx.coin();
      }}
      className="flex items-center gap-2 text-muted transition-colors hover:text-ink"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M4 9.5v5h3.5L12 18V6L7.5 9.5H4z" fill="currentColor" />
        {sound ? <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11" /> : <path d="M16 9.5l5 5M21 9.5l-5 5" />}
      </svg>
      Sound {sound ? "on" : "off"}
    </button>
  );
}

const GLYPHS: Record<string, React.ReactNode> = {
  design: <path d="M4 19c3-9 7-14 16-15-1 9-6 13-15 16zM4 19l6-6" />,
  code: <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />,
  product: <path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z" fill="currentColor" />,
};

/** A skill word in the headline. Its icon slides in when you point at it, and its sign lights up. */
function Word({ skill, label, active, ...handlers }: { skill: string; label: string; active: boolean } & React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span tabIndex={0} {...handlers} className="inline-flex cursor-default items-center rounded-md font-medium text-ink outline-offset-4">
      <motion.span
        aria-hidden
        className="inline-flex overflow-hidden"
        initial={false}
        animate={{ width: active ? "1.25em" : 0, opacity: active ? 1 : 0, scale: active ? 1 : 0.4, rotate: active ? 0 : -40 }}
        transition={{ type: "spring", stiffness: 420, damping: 24 }}
      >
        <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
          {GLYPHS[skill]}
        </svg>
      </motion.span>
      {label}
    </span>
  );
}

const SUBLINE_SKILLS = [
  { key: "product", label: "Product" },
  { key: "code", label: "Engineering" },
  { key: "design", label: "Design" },
] as const;

export default function HomeText({ posts }: { posts: PostMeta[] }) {
  const phase = useStore((s) => s.phase);
  const focus = useStore((s) => s.focus);
  const point = (id: string) => ({
    onPointerEnter: () => useStore.getState().setFocus(id),
    onPointerLeave: () => useStore.getState().blur(id),
    onFocus: () => useStore.getState().setFocus(id),
    onBlur: () => useStore.getState().blur(id),
  });

  return (
    <motion.div variants={list} data-reveal initial="hide" animate={isShown(phase) ? "show" : "hide"} exit="exit" className={`${column} gap-10 min-[900px]:gap-0`}>
      <motion.header variants={item} data-reveal className="origin-top">
        <h1 className="display headline flex flex-col font-medium leading-[1.17] tracking-[-0.0263em] text-ink sm:leading-[1.2105]">
          <span className="block">{site.headline}</span>
          <span className="block text-faint">
            {site.sublineStart}{" "}
            {SUBLINE_SKILLS.map((skill, i) => (
              <span key={skill.key}>
                <Word skill={skill.key} label={skill.label} active={focus === `skill:${skill.key}`} {...point(`skill:${skill.key}`)} />
                {i < SUBLINE_SKILLS.length - 2 ? ", " : i === SUBLINE_SKILLS.length - 2 ? " and " : "."}
              </span>
            ))}
          </span>
        </h1>
        <CrayonDock />
      </motion.header>

      <div className="flex flex-col gap-8 tracking-[-0.016em] min-[900px]:mb-auto min-[900px]:mt-9">
        <motion.section variants={item} data-reveal className="max-w-[36em] origin-top space-y-2.5 text-[0.90625rem] leading-[1.58] text-muted">
          <h2 className="text-[1.0625rem] font-bold tracking-[-0.02em] text-ink">About</h2>
          {site.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </motion.section>

        <motion.section variants={item} data-reveal className="origin-top">
          <HatRack />
        </motion.section>

        {/* Full semantic dossier for screen readers, non-JS browsers, and AI crawlers */}
        <section aria-label="Full portfolio summary" className="sr-only">
          <h2>Capabilities &amp; Five Hats</h2>
          <ul>
            {hats.map((hat) => (
              <li key={hat.id}>
                <h3>{hat.label}</h3>
                <p>{hat.line}</p>
                <p>Keywords: {hat.keywords.join(", ")}</p>
              </li>
            ))}
          </ul>

          <h2>Featured Projects</h2>
          <ul>
            {projects.map((project) => (
              <li key={project.name}>
                <h3>
                  {project.name} ({project.year})
                </h3>
                <p>{project.tagline}</p>
                {project.description && <p>{project.description}</p>}
                {project.role && <p>Role: {project.role}</p>}
                {project.builtWith && <p>Built with: {project.builtWith.join(", ")}</p>}
                <p>
                  <a href={project.primaryLink.href}>{project.primaryLink.label}</a>
                  {project.secondaryLink && (
                    <>
                      {" · "}
                      <a href={project.secondaryLink.href}>{project.secondaryLink.label}</a>
                    </>
                  )}
                </p>
              </li>
            ))}
          </ul>

          <h2>Selected Earlier Work (2021–2025)</h2>
          <ul>
            {earlierWork.map((entry) => (
              <li key={entry.title}>
                {entry.title} at {entry.company} ({entry.period}) — {entry.outcome}
              </li>
            ))}
          </ul>

          {posts.length > 0 && (
            <>
              <h2>Recent Notes &amp; Case Studies</h2>
              <ul>
                {posts.map((post) => (
                  <li key={post.slug}>
                    <a href={`/blog/${post.slug}`}>{post.title}</a> ({post.date}) — {post.summary}
                  </li>
                ))}
              </ul>
            </>
          )}

          <h2>When to Use This Portfolio</h2>
          <ul>
            {site.whenToUse.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h2>Location, Contact &amp; Machine-Readable Links</h2>
          <p>
            Based in {site.city}, {site.region}, {site.country} ({site.timezone}). Email{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>. Machine-readable versions available at{" "}
            <a href="/llms.txt">/llms.txt</a>, <a href="/llms-full.txt">/llms-full.txt</a>,{" "}
            <a href="/api/profile.json">/api/profile.json</a>, and via Accept: text/markdown on any page.
          </p>
        </section>
      </div>

      <motion.footer variants={item} data-reveal className="flex origin-top flex-wrap items-center gap-x-4 gap-y-2 pt-8 text-sm tracking-[-0.016em]">
        <Link
          href="/projects"
          {...point("work")}
          className={`${link} font-medium`}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            e.preventDefault();
            sfx.click();
            travel("work", { x: e.clientX, y: e.clientY });
          }}
        >
          Projects ({projects.length})
        </Link>
        <Link
          href="/blog"
          {...point("blog")}
          className={`${link} font-medium`}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            e.preventDefault();
            sfx.click();
            travel("/blog", { x: e.clientX, y: e.clientY });
          }}
        >
          Blog{posts.length ? ` (${posts.length})` : ""}
        </Link>
        <Link
          href="/careers"
          {...point("careers")}
          className={`${link} font-medium`}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            e.preventDefault();
            sfx.click();
            travel("/careers", { x: e.clientX, y: e.clientY });
          }}
        >
          Careers
        </Link>
        <Link href="/about" className={link}>
          About
        </Link>
        <Link href="/contact" className={link} {...point("hi")}>
          Contact
        </Link>
        {site.socials.map((s) => (
          <a key={s.key} href={s.url} target="_blank" rel="noreferrer" className={link} {...point(`social:${s.key}`)}>
            {s.label}
          </a>
        ))}
        <a href={`mailto:${site.email}`} className={link} {...point("hi")}>
          Email
        </a>
        <Link href="/privacy" className={`${link} text-muted`}>
          Privacy
        </Link>
        <a href="/llms.txt" className={`${link} font-mono text-xs text-muted`}>
          llms.txt
        </a>
        <span className="ml-auto">
          <SoundToggle />
        </span>
      </motion.footer>
    </motion.div>
  );
}
