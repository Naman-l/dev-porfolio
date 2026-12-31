import { hats, projects, site } from "@/content/site";
import type { PostMeta } from "@/lib/types";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

const address = {
  "@type": "PostalAddress",
  addressLocality: site.city,
  addressRegion: site.region,
  addressCountry: site.countryCode,
};

export function homeJsonLd() {
  const knowsAbout = Array.from(
    new Set([
      "AI Product Engineering",
      "AI-Native Software",
      "Agentic Systems",
      "LLM Evaluations",
      "Human-in-the-Loop AI",
      "Product Engineering",
      "Interface Craft",
      "Tandem",
      "Next.js",
      "TypeScript",
      ...hats.flatMap((h) => h.keywords),
    ]),
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${site.url}/#person`,
        name: site.fullName,
        alternateName: site.name,
        url: site.url,
        email: `mailto:${site.email}`,
        jobTitle: "AI Product Engineer & 0→1 Builder",
        description: site.description,
        address,
        sameAs: site.socials.map((s) => s.url),
        knowsAbout,
        worksFor: {
          "@type": "Organization",
          name: "Joveo",
          url: "https://tandem.joveo.com",
        },
        mainEntityOfPage: { "@id": `${site.url}/#profile` },
      },
      {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: `${site.fullName} — AI Product Engineering & 0→1 Software`,
        url: site.url,
        email: site.email,
        description: site.description,
        founder: { "@id": `${site.url}/#person` },
        address,
        sameAs: site.socials.map((s) => s.url),
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "general inquiries",
            email: site.email,
            url: `${site.url}/contact`,
            availableLanguage: ["English"],
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        name: site.title,
        url: site.url,
        description: site.description,
        inLanguage: "en-US",
        author: { "@id": `${site.url}/#person` },
        publisher: { "@id": `${site.url}/#organization` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${site.url}/#profile`,
        url: site.url,
        name: site.title,
        description: site.description,
        isPartOf: { "@id": `${site.url}/#website` },
        mainEntity: { "@id": `${site.url}/#person` },
        about: { "@id": `${site.url}/#person` },
      },
    ],
  };
}

export function projectsJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `Projects | ${site.fullName}`,
    url: `${site.url}/projects`,
    description:
      "AI-native products built from 0→1: Tandem at Joveo, Selective Escalation Framework, AgentShopper, and earlier platform work.",
    author: {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.fullName,
      url: site.url,
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "SoftwareApplication",
          name: project.name,
          description: project.description ?? project.tagline,
          url: project.primaryLink.href.startsWith("http")
            ? project.primaryLink.href
            : `${site.url}${project.primaryLink.href}`,
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Web",
          author: {
            "@type": "Person",
            name: site.fullName,
            url: site.url,
          },
          keywords: project.builtWith?.join(", "),
        },
      })),
    },
  };
}

export function blogIndexJsonLd(posts: PostMeta[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${site.blog.title} | ${site.fullName}`,
    url: `${site.url}/blog`,
    description: site.blog.intro,
    author: {
      "@type": "Person",
      name: site.fullName,
      url: site.url,
    },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.summary,
      datePublished: post.date,
      url: `${site.url}/blog/${post.slug}`,
      author: {
        "@type": "Person",
        name: site.fullName,
        url: site.url,
      },
    })),
  };
}

export function blogPostJsonLd(post: PostMeta) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    url: `${site.url}/blog/${post.slug}`,
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
    author: {
      "@type": "Person",
      name: site.fullName,
      url: site.url,
    },
    publisher: {
      "@type": "Organization",
      name: `${site.fullName} — AI Product Engineering & 0→1 Software`,
      url: site.url,
    },
  };
}
