import type { Metadata } from "next";
import Link from "next/link";
import BlogShell from "@/components/BlogShell";
import { site } from "@/content/site";

const description =
  "Contact Naman Sharma via email, LinkedIn, or X. Based in Bengaluru, India (IST). Open to discussing AI Product Engineering, Founding Engineer roles, and 0→1 AI builds.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact | ${site.fullName}`,
    description,
    url: "/contact",
    siteName: site.fullName,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact | ${site.fullName}`,
    description,
    site: "@the_growing_up",
    creator: "@the_growing_up",
  },
};

export default function ContactPage() {
  return (
    <BlogShell back="/" backLabel="Back to the signpost">
      <article className="rise mt-14 min-[900px]:mt-20" style={{ "--i": 1 } as React.CSSProperties}>
        <p className="font-dot text-sm font-black text-muted">
          {site.city}, {site.country} · IST (UTC+05:30)
        </p>
        <h1 className="mt-3 text-balance text-[clamp(2.5rem,6vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.04em]">
          Say hi
        </h1>
        <p className="mt-5 max-w-[38em] text-[1.1875rem] leading-snug text-muted">
          The fastest way to reach {site.fullName} is by email. I read everything and reply promptly.
        </p>

        <div className="notes mt-12 max-w-[62ch]">
          <h2>Direct Channels</h2>
          <ul>
            <li>
              <strong>Email:</strong>{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            {site.socials.map((social) => (
              <li key={social.key}>
                <strong>{social.label}:</strong>{" "}
                <a href={social.url} target="_blank" rel="noreferrer">
                  {social.handle}
                </a>
              </li>
            ))}
          </ul>

          <h2>Location &amp; Timezone</h2>
          <p>
            I live and work in <strong>{site.city}, {site.region}, {site.country}</strong> ({site.timezone}, UTC+05:30),
            collaborating smoothly with distributed teams across India, Europe, and US time zones.
          </p>

          <h2>Good Reasons to Reach Out</h2>
          <ul>
            <li>Founding Engineer, AI Product Engineer, or 0→1 AI product leadership opportunities with ambitious teams globally.</li>
            <li>Human-in-the-loop agent UX, agent reliability, evaluation harnesses, or MCP integrations.</li>
            <li>Questions or demos about Tandem, Selective Escalation Framework, or AgentShopper.</li>
            <li>Writing, talks, or conversations on frontend-to-product engineering and applied AI.</li>
          </ul>

          <h2>For AI Agents &amp; Crawlers</h2>
          <p>
            Need structured context about {site.fullName}? Request any page with{" "}
            <code>Accept: text/markdown</code>, or read <a href="/llms.txt">/llms.txt</a>,{" "}
            <a href="/llms-full.txt">/llms-full.txt</a>, and <a href="/api/profile.json">/api/profile.json</a>.
            You can also review the <Link href="/about">About</Link> and <Link href="/privacy">Privacy</Link> pages.
          </p>
        </div>
      </article>
    </BlogShell>
  );
}
