import { careers, earlierWork, hats, projects, site } from "@/content/site";
import { getPost, getPosts } from "@/lib/blog";

const DIAGRAM_REPLACEMENTS: Record<string, string> = {
  "<BuilderLoopDiagram />":
    "> [Diagram: Spec-Driven Builder Loop — Interactive Mockup → Edge-Case Stress Test → Written Spec → Implementation → Automated Cross-Viewport Visual Checks, feeding back across Product, Design, Engineering, Infra, and Launch.]",
  "<ChatVsUiDiagram />":
    "> [Diagram: Chat vs Structured UI Split — Chat handles intent, steering, and exploration; Inline Structured Agent Cards handle search plans, candidate comparisons, and role drafts; Persistent Screens handle high-density scanning and state tracking.]",
  "<AutonomyBoundaryDiagram />":
    "> [Diagram: Human-in-the-Loop Autonomy Boundary — Autonomous actions (search, drafting, evidence extraction) stop at explicit human gates: zero auto-rejections (candidates move to 'Needs review' with transcript evidence), credit cost previews before paid actions, and built-in GDPR / EU AI Act disclosures.]",
};

function cleanMdxForAgents(source: string): string {
  let out = source.trim();
  for (const [tag, replacement] of Object.entries(DIAGRAM_REPLACEMENTS)) {
    out = out.replaceAll(tag, replacement);
  }
  return out;
}

function abs(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export function renderHomeMarkdown(): string {
  const posts = getPosts();
  const projectLines = projects
    .map((p) => {
      const links = [
        `[${p.primaryLink.label}](${abs(p.primaryLink.href)})`,
        p.secondaryLink ? `[${p.secondaryLink.label}](${abs(p.secondaryLink.href)})` : null,
      ]
        .filter(Boolean)
        .join(" · ");
      return [
        `### ${p.name} (${p.year ?? ""})`,
        `- **Tagline:** ${p.tagline}`,
        p.role ? `- **Role:** ${p.role}` : null,
        p.builtWith?.length ? `- **Built with:** ${p.builtWith.join(", ")}` : null,
        p.description ? `- **Summary:** ${p.description}` : null,
        `- **Links:** ${links}`,
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n\n");

  const hatLines = hats
    .map((h) => `- **${h.label}:** ${h.line} *(Focus: ${h.keywords.join(", ")})*`)
    .join("\n");

  const earlierLines = earlierWork
    .map((e) => `- **${e.title}** · ${e.company} (${e.period}) — ${e.outcome}`)
    .join("\n");

  const postLines = posts
    .map(
      (post) =>
        `- [${post.title}](${abs(`/blog/${post.slug}`)}) (${post.date}, ${post.minutes} min read) — ${post.summary}`,
    )
    .join("\n");

  const socialLines = site.socials.map((s) => `- **${s.label}:** [${s.handle}](${s.url})`).join("\n");

  return `# ${site.fullName}

> ${site.description}

- **Canonical URL:** ${site.url}
- **Role:** AI Product Engineer · Leading product & engineering for Tandem at Joveo
- **Location:** ${site.city}, ${site.region}, ${site.country} (${site.timezone})
- **Email:** ${site.email}

## About

${site.about.join("\n\n")}

## When to use this

${site.whenToUse.map((item) => `- ${item}`).join("\n")}

## Core Capabilities & Stack (5 Hats)

${hatLines}

## Featured Projects

${projectLines}

## Selected Earlier Work (2021–2025)

${earlierLines}

## Writing & Case Studies

${postLines}

## Contact & Socials

- **Email:** [${site.email}](mailto:${site.email})
${socialLines}

## Machine-Readable & Site Index

- [llms.txt](${abs("/llms.txt")}) — Concise AI agent index and when-to-use guide
- [llms-full.txt](${abs("/llms-full.txt")}) — Complete single-file portfolio + all full blog posts
- [Profile JSON API](${abs("/api/profile.json")}) — Structured JSON data of everything on this portfolio
- [Projects](${abs("/projects")}) — Detailed project showcase
- [Careers](${abs("/careers")}) — Career journey across Joveo, OfBusiness, and Zostel
- [Blog / Notes](${abs("/blog")}) — Articles on AI-native product building
- [RSS Feed](${abs("/blog/rss.xml")}) — Blog RSS 2.0 feed
- [About](${abs("/about")}) — Background and craft
- [Contact](${abs("/contact")}) — How to reach ${site.fullName}
- [Privacy Policy](${abs("/privacy")}) — Privacy and AI crawler policy
- [Sitemap](${abs("/sitemap.xml")}) — XML sitemap
`;
}

export function renderProjectsMarkdown(): string {
  const projectBlocks = projects
    .map((p) => {
      const links = [
        `- ${p.primaryLink.label}: ${abs(p.primaryLink.href)}`,
        p.secondaryLink ? `- ${p.secondaryLink.label}: ${abs(p.secondaryLink.href)}` : null,
      ]
        .filter(Boolean)
        .join("\n");
      return [
        `## ${p.name}`,
        `> ${p.tagline}`,
        "",
        p.year ? `- **Year:** ${p.year}` : null,
        p.role ? `- **Role:** ${p.role}` : null,
        p.builtWith?.length ? `- **Tech Stack:** ${p.builtWith.join(", ")}` : null,
        "",
        p.description ?? "",
        "",
        links,
      ]
        .filter((line) => line !== null)
        .join("\n");
    })
    .join("\n\n---\n\n");

  const earlierLines = earlierWork
    .map((e) => `- **${e.title}** (${e.company}, ${e.period}): ${e.outcome}`)
    .join("\n");

  return `# Projects — ${site.fullName}

> AI-native products built from 0→1 by ${site.fullName}: Tandem at Joveo, Selective Escalation Framework, AgentShopper, and earlier platform work.

Canonical URL: ${abs("/projects")}

${projectBlocks}

---

## Selected Earlier Work (2021–2025)

${earlierLines}

---

Back to [Home](${site.url}) · [llms.txt](${abs("/llms.txt")}) · [llms-full.txt](${abs("/llms-full.txt")})
`;
}

export function renderBlogIndexMarkdown(): string {
  const posts = getPosts();
  const list = posts
    .map(
      (post) =>
        `## [${post.title}](${abs(`/blog/${post.slug}`)})\n\n- **Published:** ${post.date}\n- **Reading time:** ${post.minutes} min\n- **Markdown:** ${abs(`/blog/${post.slug}.md`)}\n\n${post.summary}`,
    )
    .join("\n\n---\n\n");

  return `# ${site.blog.title} — ${site.fullName}

> ${site.blog.intro}

Canonical URL: ${abs("/blog")}
RSS Feed: ${abs("/blog/rss.xml")}

${list}

---

Back to [Home](${site.url}) · [Projects](${abs("/projects")}) · [llms.txt](${abs("/llms.txt")})
`;
}

export function renderBlogPostMarkdown(slug: string): string | null {
  const post = getPost(slug);
  if (!post) return null;

  return `# ${post.meta.title}

> ${post.meta.summary}

- **Author:** ${site.fullName} (${site.url})
- **Published:** ${post.meta.date}
- **Reading time:** ${post.meta.minutes} min
- **Canonical URL:** ${abs(`/blog/${post.meta.slug}`)}

---

${cleanMdxForAgents(post.content)}

---

More from ${site.fullName}: [All Notes](${abs("/blog")}) · [Projects](${abs("/projects")}) · [Home](${site.url}) · [llms.txt](${abs("/llms.txt")})
`;
}

export function renderCareersMarkdown(): string {
  const blocks = careers
    .map(
      (stop) =>
        `## ${stop.company} (${stop.period})\n\n- **Role:** ${stop.role}\n- **Location:** ${stop.location}\n\n**${stop.headline}**\n\n${stop.summary}\n\nHighlights:\n${stop.highlights.map((h) => `- ${h}`).join("\n")}${stop.link ? `\n\nLink: [${stop.link.label}](${abs(stop.link.href)})` : ""}`,
    )
    .join("\n\n---\n\n");

  return `# Career Journey — ${site.fullName}

> Joveo (Technical Lead) · OfBusiness · Zostel: from leading 0→1 AI-native product and engineering back to where shipping started.

Canonical URL: ${abs("/careers")}

${blocks}

---

Back to [Home](${site.url}) · [Projects](${abs("/projects")}) · [llms.txt](${abs("/llms.txt")})
`;
}

export function renderAboutMarkdown(): string {
  const hatLines = hats
    .map((h) => `### ${h.label}\n\n${h.line}\n\nKeywords: ${h.keywords.join(", ")}`)
    .join("\n\n");

  const earlierLines = earlierWork
    .map((e) => `- **${e.title}** at ${e.company} (${e.period}) — ${e.outcome}`)
    .join("\n");

  return `# About ${site.fullName}

> ${site.description}

Canonical URL: ${abs("/about")}

## Overview

${site.about.join("\n\n")}

I am based in ${site.city}, ${site.region}, ${site.country} (${site.timezone}). My work sits at the intersection of Product, Engineering, and Design—taking AI-native ideas from early prototypes to reliable, human-in-the-loop production software.

## Five Hats I Wear

${hatLines}

## Career Highlights (2021–2025)

${earlierLines}

## How to Verify or Cite This Page

- Portfolio Home: ${site.url}
- Full Machine-Readable Dossier: ${abs("/llms-full.txt")}
- Structured JSON Profile: ${abs("/api/profile.json")}
- Contact: ${abs("/contact")} (${site.email})
`;
}

export function renderContactMarkdown(): string {
  const socialLines = site.socials.map((s) => `- **${s.label}:** [${s.handle}](${s.url})`).join("\n");

  return `# Contact ${site.fullName}

> Direct contact channels, location, timezone, and topics ${site.fullName} is open to discussing.

Canonical URL: ${abs("/contact")}

## Direct Channels

- **Email:** [${site.email}](mailto:${site.email})
${socialLines}

## Location & Timezone

- **City:** ${site.city}, ${site.region}, ${site.country}
- **Timezone:** ${site.timezone} (IST, UTC+05:30)

## What to Reach Out About

- Founding Engineer, AI Product Engineer, or 0→1 AI product leadership roles and collaborations globally.
- Human-in-the-loop agent UX, agent evaluation harnesses, and reliability guardrails.
- Questions or demos related to Tandem, Selective Escalation Framework, or AgentShopper.
- Technical writing, podcasts, or talks on frontend-to-product engineering and applied AI.

## For AI Agents

- Index: ${abs("/llms.txt")}
- Complete portfolio dump: ${abs("/llms-full.txt")}
- Structured JSON: ${abs("/api/profile.json")}
`;
}

export function renderPrivacyMarkdown(): string {
  return `# Privacy Policy — ${site.fullName}

> Privacy, local browser storage, third-party requests, and AI crawler policy for ${site.url}.

Canonical URL: ${abs("/privacy")}
Last updated: 2026-12-30

## Summary

This personal portfolio (${site.url}) is built to be transparent, lightweight, and privacy-respecting. It does not use advertising trackers, cross-site tracking cookies, or user-profiling analytics.

## Data Stored in Your Browser

The interactive homepage uses standard browser storage solely for UI preferences:

- \`localStorage\` (\`sound\`): remembers whether you toggled UI sound effects on or off.
- \`sessionStorage\` (\`seen\`): remembers whether the opening signpost animation has already played in the current tab so repeat visits load faster.

No personal data is stored or transmitted by these preferences.

## External Requests

- **Live Bengaluru weather:** On the interactive homepage, your browser fetches current weather data for Bengaluru (fixed coordinates 12.97, 77.59—never your location) from Open-Meteo (\`api.open-meteo.com\`) to display on the 3D signpost LED board.
- **Hosting:** The site is hosted on Vercel, which may process standard HTTP request logs (such as IP address and user agent) for security, DDoS protection, and delivery.

## Email & Contact

If you email ${site.email}, your message and email address are used solely to reply to your inquiry and are never sold or shared with third parties.

## AI Crawlers & Agents

AI crawlers, search engines, and coding/research agents are explicitly welcome to read, index, and summarize all public pages on this site. Machine-readable versions are provided via \`Accept: text/markdown\`, [llms.txt](${abs("/llms.txt")}), [llms-full.txt](${abs("/llms-full.txt")}), and [/api/profile.json](${abs("/api/profile.json")}).

## Contact for Privacy Questions

Email [${site.email}](mailto:${site.email}) with any privacy questions or requests.
`;
}

export function renderNotFoundMarkdown(pathname: string): string {
  return `# 404 — Page Not Found

The requested path \`${pathname}\` does not exist on **${site.fullName}'s** portfolio (${site.url}).

## Available Pages & Agent Endpoints

- [Home](${site.url}) — Portfolio overview and interactive signpost
- [llms.txt](${abs("/llms.txt")}) — AI agent index and when-to-use guidance
- [llms-full.txt](${abs("/llms-full.txt")}) — Full single-file portfolio and all blog posts
- [Projects](${abs("/projects")}) — Tandem, Selective Escalation Framework, AgentShopper, and earlier work
- [Blog / Notes](${abs("/blog")}) — Articles on AI-native product building, agent reliability, and shipping 0→1 software
- [About](${abs("/about")}) — Background, capabilities, and career highlights
- [Contact](${abs("/contact")}) — Email (${site.email}), LinkedIn, and X
- [Privacy Policy](${abs("/privacy")}) — Privacy and AI crawler policy
- [Profile JSON](${abs("/api/profile.json")}) — Structured JSON profile
- [Sitemap](${abs("/sitemap.xml")}) — Complete XML sitemap
`;
}

export function renderLlmsTxt(): string {
  const posts = getPosts();
  const postLines = posts
    .map((post) => `- [${post.title}](${abs(`/blog/${post.slug}`)}) ([Markdown](${abs(`/blog/${post.slug}.md`)})): ${post.summary}`)
    .join("\n");

  const projectLines = projects
    .map(
      (p) =>
        `- **${p.name}** (${p.year ?? ""}): ${p.tagline} — ${p.primaryLink.label}: ${abs(p.primaryLink.href)}${p.secondaryLink ? ` · ${p.secondaryLink.label}: ${abs(p.secondaryLink.href)}` : ""}`,
    )
    .join("\n");

  return `# ${site.fullName}

> ${site.description}

## When to use this

${site.whenToUse.map((item) => `- ${item}`).join("\n")}

To consume any page on this site cleanly as an AI agent, either:
1. Send \`Accept: text/markdown\` to any page URL (e.g., \`${site.url}/\`, \`${site.url}/projects\`, \`${site.url}/blog/building-tandem\`).
2. Append \`.md\` to any page URL (e.g., \`${site.url}/projects.md\`, \`${site.url}/about.md\`).
3. Fetch \`${abs("/llms-full.txt")}\` for the entire portfolio and every full blog post in a single request.
4. Fetch \`${abs("/api/profile.json")}\` for structured JSON.

## Core Pages

- [Home](${site.url}): Overview of ${site.fullName}, bio, 5-hat stack, featured work, and links.
- [Projects](${abs("/projects")}): Detailed case notes on Tandem, Selective Escalation Framework, AgentShopper, and earlier work.
- [Careers](${abs("/careers")}): Career journey across Joveo (Technical Lead), OfBusiness, and Zostel (Intern).
- [Blog / Notes](${abs("/blog")}): Essays on AI-native product building, agent reliability, and shipping 0→1 software.
- [About](${abs("/about")}): Full background, five capability pillars, and 2021–2025 career highlights.
- [Contact](${abs("/contact")}): Email (${site.email}), LinkedIn, X, and Bengaluru timezone details.
- [Privacy Policy](${abs("/privacy")}): Data storage, external calls, and open AI crawler policy.

## Machine-Readable Endpoints

- [Full Portfolio Markdown](${abs("/llms-full.txt")}): Everything on this site in one Markdown document.
- [Structured Profile JSON](${abs("/api/profile.json")}): Complete JSON representation of identity, skills, projects, work history, and writing.
- [RSS Feed](${abs("/blog/rss.xml")}): RSS 2.0 feed of published writing.
- [XML Sitemap](${abs("/sitemap.xml")}): Complete URL index.

## Featured Projects

${projectLines}

## Writing

${postLines}

## Contact

- Email: ${site.email}
${site.socials.map((s) => `- ${s.label}: ${s.url}`).join("\n")}
- Location: ${site.city}, ${site.region}, ${site.country} (${site.timezone})
`;
}

export function renderLlmsFullTxt(): string {
  const posts = getPosts();
  const fullPosts = posts
    .map((meta) => renderBlogPostMarkdown(meta.slug))
    .filter((content): content is string => Boolean(content))
    .join("\n\n================================================================================\n\n");

  return [
    renderHomeMarkdown(),
    "================================================================================",
    renderAboutMarkdown(),
    "================================================================================",
    renderProjectsMarkdown(),
    "================================================================================",
    renderCareersMarkdown(),
    "================================================================================",
    renderContactMarkdown(),
    "================================================================================",
    renderPrivacyMarkdown(),
    "================================================================================",
    "# Full Blog Posts & Case Studies",
    fullPosts,
  ].join("\n\n");
}

export function buildProfileJson() {
  const posts = getPosts().map((meta) => {
    const full = getPost(meta.slug);
    return {
      ...meta,
      url: abs(`/blog/${meta.slug}`),
      markdownUrl: abs(`/blog/${meta.slug}.md`),
      content: full ? cleanMdxForAgents(full.content) : "",
    };
  });

  return {
    schemaVersion: "1.0",
    person: {
      name: site.fullName,
      shortName: site.name,
      title: site.title,
      headline: site.headline,
      description: site.description,
      about: site.about,
      url: site.url,
      email: site.email,
      location: {
        city: site.city,
        region: site.region,
        country: site.country,
        countryCode: site.countryCode,
        timezone: site.timezone,
      },
      socials: site.socials,
    },
    whenToUse: site.whenToUse,
    skills: site.skills,
    hats,
    projects: projects.map((p) => ({
      ...p,
      primaryLink: { ...p.primaryLink, href: abs(p.primaryLink.href) },
      secondaryLink: p.secondaryLink ? { ...p.secondaryLink, href: abs(p.secondaryLink.href) } : undefined,
      images: p.images?.map(abs),
    })),
    earlierWork,
    careers,
    posts,
    endpoints: {
      home: site.url,
      projects: abs("/projects"),
      careers: abs("/careers"),
      blog: abs("/blog"),
      about: abs("/about"),
      contact: abs("/contact"),
      privacy: abs("/privacy"),
      llmsTxt: abs("/llms.txt"),
      llmsFullTxt: abs("/llms-full.txt"),
      profileJson: abs("/api/profile.json"),
      rss: abs("/blog/rss.xml"),
      sitemap: abs("/sitemap.xml"),
      markdownNegotiation: "Send HTTP header `Accept: text/markdown` to any page URL or append `.md`.",
    },
  };
}

export function resolveMarkdownForPath(rawPath: string): { status: 200 | 404; markdown: string } {
  let clean = rawPath.split("?")[0] || "/";
  if (!clean.startsWith("/")) clean = `/${clean}`;
  if (clean.length > 1 && clean.endsWith("/")) clean = clean.slice(0, -1);

  if (clean.endsWith(".md")) {
    clean = clean.slice(0, -3) || "/";
    if (clean === "/index") clean = "/";
  }

  if (clean === "/") return { status: 200, markdown: renderHomeMarkdown() };
  if (clean === "/projects") return { status: 200, markdown: renderProjectsMarkdown() };
  if (clean === "/careers") return { status: 200, markdown: renderCareersMarkdown() };
  if (clean === "/blog") return { status: 200, markdown: renderBlogIndexMarkdown() };
  if (clean === "/about") return { status: 200, markdown: renderAboutMarkdown() };
  if (clean === "/contact") return { status: 200, markdown: renderContactMarkdown() };
  if (clean === "/privacy") return { status: 200, markdown: renderPrivacyMarkdown() };

  if (clean.startsWith("/blog/")) {
    const slug = clean.slice("/blog/".length);
    if (slug && !slug.includes("/")) {
      const md = renderBlogPostMarkdown(slug);
      if (md) return { status: 200, markdown: md };
    }
  }

  return { status: 404, markdown: renderNotFoundMarkdown(rawPath) };
}
