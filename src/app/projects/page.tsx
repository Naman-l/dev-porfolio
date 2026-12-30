import type { Metadata } from "next";
import Experience from "@/components/Experience";
import { JsonLd, projectsJsonLd } from "@/components/JsonLd";
import { site } from "@/content/site";
import { getPosts } from "@/lib/blog";

const description =
  "AI-native products built from 0→1: Tandem at Joveo, Selective Escalation Framework, AgentShopper, and earlier platform work.";

export const metadata: Metadata = {
  title: "Projects",
  description,
  alternates: { canonical: "/projects" },
  openGraph: {
    title: `Projects | ${site.fullName}`,
    description,
    url: "/projects",
    siteName: site.fullName,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Projects | ${site.fullName}`,
    description,
    site: "@the_growing_up",
    creator: "@the_growing_up",
  },
};

/** The same scene as the home page, opened on the projects. */
export default function Projects() {
  return (
    <>
      <JsonLd data={projectsJsonLd()} />
      <Experience posts={getPosts().slice(0, 3)} initialActive="work" />
    </>
  );
}
