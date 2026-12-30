import type { Metadata } from "next";
import Link from "next/link";
import BlogShell from "@/components/BlogShell";
import { earlierWork, hats, projects, site } from "@/content/site";

const description =
  "About Naman Sharma — AI-native builder and Design Engineer leading product, design, and engineering for Tandem at Joveo in Bengaluru, India.";

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About | ${site.fullName}`,
    description,
    url: "/about",
    siteName: site.fullName,
    locale: "en_US",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: `About | ${site.fullName}`,
    description,
    site: "@the_growing_up",
    creator: "@the_growing_up",
  },
};

export default function AboutPage() {
  return (
    <BlogShell back="/" backLabel="Back to the signpost">
      <article className="rise mt-14 min-[900px]:mt-20" style={{ "--i": 1 } as React.CSSProperties}>
        <p className="font-dot text-sm font-black text-muted">
          {site.city}, {site.country} · {site.timezone}
        </p>
        <h1 className="mt-3 text-balance text-[clamp(2.5rem,6vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.04em]">
          About {site.fullName}
        </h1>
        <p className="mt-5 max-w-[38em] text-[1.1875rem] leading-snug text-muted">{site.description}</p>

        <div className="notes mt-12 max-w-[62ch]">
          <h2>Background</h2>
          {site.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>
            My work sits at the intersection of <strong>Product</strong>, <strong>Engineering</strong>, and{" "}
            <strong>Design</strong>. Rather than treating product discovery, interface craft, agent architecture,
            and production infrastructure as separate handoffs, I operate in one tight loop—from interactive mockups
            and written specs to shipped code, billing guardrails, and public launch docs.
          </p>

          <h2>Five Hats I Wear</h2>
          <ul>
            {hats.map((hat) => (
              <li key={hat.id}>
                <strong>
                  {hat.label}
                  {hat.lead ? " (Primary craft)" : ""}:
                </strong>{" "}
                {hat.line} <em>({hat.keywords.join(", ")})</em>
              </li>
            ))}
          </ul>

          <h2>Featured Builds</h2>
          <ul>
            {projects.map((project) => (
              <li key={project.name}>
                <strong>{project.name}</strong> ({project.year}) — {project.tagline}{" "}
                <a href={project.primaryLink.href} target="_blank" rel="noreferrer">
                  {project.primaryLink.label}
                </a>
                {project.secondaryLink && (
                  <>
                    {" · "}
                    <Link href={project.secondaryLink.href}>{project.secondaryLink.label}</Link>
                  </>
                )}
              </li>
            ))}
          </ul>

          <h2>Selected Earlier Work (2021–2025)</h2>
          <ul>
            {earlierWork.map((entry) => (
              <li key={entry.title}>
                <strong>{entry.title}</strong> at {entry.company} ({entry.period}) — {entry.outcome}
              </li>
            ))}
          </ul>

          <h2>Explore More</h2>
          <p>
            Browse <Link href="/projects">all projects</Link>, read <Link href="/blog">my notes</Link>, or{" "}
            <Link href="/contact">get in touch</Link>. AI agents can also read{" "}
            <a href="/llms.txt">/llms.txt</a>, <a href="/llms-full.txt">/llms-full.txt</a>, or{" "}
            <a href="/api/profile.json">/api/profile.json</a>.
          </p>
        </div>
      </article>
    </BlogShell>
  );
}
