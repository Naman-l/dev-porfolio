import BackLink from "./BackLink";
import type { ReactNode } from "react";

/** Shared frame for the blog pages: a way back, and a calm column of text. */
export default function BlogShell({ back, backLabel, children }: { back: string; backLabel: string; children: ReactNode }) {
  return (
    <div className="mx-auto min-h-svh w-full max-w-[47.5rem] px-6 pb-28 pt-8 sm:px-10 min-[900px]:px-12 min-[900px]:pt-12">
      <nav className="rise flex items-center justify-between text-[0.9375rem]">
        <BackLink
          href={back}
          className="flex h-11 items-center gap-2 rounded-full bg-white pl-3 pr-4 font-medium shadow-[0_1px_0_rgba(20,32,74,0.08),0_0_0_1px_rgba(20,32,74,0.06)] transition-transform hover:-translate-x-0.5"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M14.5 6l-6 6 6 6" />
          </svg>
          {backLabel}
        </BackLink>
        <a href="/blog/rss.xml" className="text-muted underline decoration-line decoration-2 underline-offset-4 hover:decoration-tomato">
          RSS
        </a>
      </nav>
      {children}
    </div>
  );
}
