import { site } from "@/content/site";
import { getPosts } from "@/lib/blog";

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function GET() {
  const items = getPosts()
    .map(
      (post) => `<item>
  <title>${escape(post.title)}</title>
  <link>${site.url}/blog/${post.slug}</link>
  <guid>${site.url}/blog/${post.slug}</guid>
  <pubDate>${new Date(`${post.date}T00:00:00Z`).toUTCString()}</pubDate>
  <description>${escape(post.summary)}</description>
</item>`,
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>${escape(`${site.fullName}: ${site.blog.title}`)}</title>
<link>${site.url}/blog</link>
<description>${escape(site.blog.intro)}</description>
${items}
</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
