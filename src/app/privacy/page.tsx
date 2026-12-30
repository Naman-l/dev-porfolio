import type { Metadata } from "next";
import Link from "next/link";
import BlogShell from "@/components/BlogShell";
import { site } from "@/content/site";

const description =
  "Privacy policy for Naman Sharma's portfolio: zero tracking cookies, local UI preferences, live Bengaluru weather request, and open AI crawler policy.";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description,
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: `Privacy Policy | ${site.fullName}`,
    description,
    url: "/privacy",
    siteName: site.fullName,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Privacy Policy | ${site.fullName}`,
    description,
    site: "@the_growing_up",
    creator: "@the_growing_up",
  },
};

export default function PrivacyPage() {
  return (
    <BlogShell back="/" backLabel="Back to the signpost">
      <article className="rise mt-14 min-[900px]:mt-20" style={{ "--i": 1 } as React.CSSProperties}>
        <p className="font-dot text-sm font-black text-muted">Last updated December 30, 2026</p>
        <h1 className="mt-3 text-balance text-[clamp(2.5rem,6vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.04em]">
          Privacy Policy
        </h1>
        <p className="mt-5 max-w-[38em] text-[1.1875rem] leading-snug text-muted">
          This site is a personal portfolio for {site.fullName}. It is designed to stay minimal, transparent, and
          free of ad tracking.
        </p>

        <div className="notes mt-12 max-w-[62ch]">
          <h2>No Tracking Cookies or Ad Trackers</h2>
          <p>
            This portfolio does not set advertising cookies, cross-site tracking pixels, or behavioral profiling
            scripts. You can browse every page without creating an account or sharing personal information.
          </p>

          <h2>Local Browser Preferences</h2>
          <p>
            The interactive 3D signpost homepage stores two tiny UI preferences locally in your browser so the
            experience stays comfortable:
          </p>
          <ul>
            <li>
              <code>localStorage</code> (<code>sound</code>): remembers whether you turned interactive sound effects
              on or off.
            </li>
            <li>
              <code>sessionStorage</code> (<code>seen</code>): remembers whether the opening signpost animation
              already played in the current browser tab so repeat visits animate faster.
            </li>
          </ul>
          <p>These values stay on your device and are never transmitted to a backend server.</p>

          <h2>External Requests &amp; Hosting</h2>
          <ul>
            <li>
              <strong>Open-Meteo Weather API:</strong> On the interactive homepage, your browser requests current
              weather for fixed Bengaluru coordinates (12.97, 77.59) to display on the signpost LED board. Your
              personal location is never requested or sent.
            </li>
            <li>
              <strong>Vercel Hosting:</strong> This site is hosted on Vercel, which processes standard HTTP access
              metadata (such as IP address and request headers) to serve pages securely and prevent abuse.
            </li>
          </ul>

          <h2>Email Communication</h2>
          <p>
            If you email <a href={`mailto:${site.email}`}>{site.email}</a>, your message and address are used only
            to respond to you and are never sold or shared with third parties.
          </p>

          <h2>AI Crawlers &amp; Public Indexing</h2>
          <p>
            Search engines and AI agents are welcome to crawl, index, and summarize all public pages on this site.
            Machine-readable endpoints are published at <a href="/llms.txt">/llms.txt</a>,{" "}
            <a href="/llms-full.txt">/llms-full.txt</a>, and <a href="/api/profile.json">/api/profile.json</a>.
          </p>

          <h2>Questions</h2>
          <p>
            If you have any questions about this policy, reach out via the <Link href="/contact">Contact page</Link>{" "}
            or email <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </div>
      </article>
    </BlogShell>
  );
}
