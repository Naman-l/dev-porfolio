import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts().map((post) => ({
    url: `${site.url}/blog/${post.slug}`,
    lastModified: new Date(`${post.date}T00:00:00Z`),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [
    { url: site.url, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/projects`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/careers`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${site.url}/blog`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${site.url}/about`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${site.url}/contact`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/privacy`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${site.url}/llms.txt`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${site.url}/llms-full.txt`, changeFrequency: "weekly", priority: 0.8 },
    ...posts,
  ];
}
