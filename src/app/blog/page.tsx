import type { Metadata } from "next";
import Link from "next/link";
import BlogShell from "@/components/BlogShell";
import { JsonLd, blogIndexJsonLd } from "@/components/JsonLd";
import { site } from "@/content/site";
import { getPosts } from "@/lib/blog";
import { formatDate } from "@/lib/types";

export const metadata: Metadata = {
  title: site.blog.title,
  description: site.blog.intro,
  alternates: { canonical: "/blog" },
  openGraph: {
    title: `${site.blog.title} | ${site.fullName}`,
    description: site.blog.intro,
    url: "/blog",
    siteName: site.fullName,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.blog.title} | ${site.fullName}`,
    description: site.blog.intro,
    site: "@the_growing_up",
    creator: "@the_growing_up",
  },
};

export default function BlogIndex() {
  const posts = getPosts();
  return (
    <BlogShell back="/" backLabel="Back to the signpost">
      <JsonLd data={blogIndexJsonLd(posts)} />
      <header className="mt-16 min-[900px]:mt-24">
        <h1 className="text-[clamp(4.5rem,13vw,9.25rem)] font-bold leading-[0.86] tracking-[-0.065em]">
          <span className="unmask">
            <span>{site.blog.title}</span>
          </span>
        </h1>
        <p className="rise mt-6 max-w-[30em] text-[1.1875rem] leading-snug text-muted" style={{ "--i": 3 } as React.CSSProperties}>{site.blog.intro}</p>
      </header>

      {posts.length === 0 ? (
        <p className="mt-16 text-[1.0625rem] text-muted">No posts yet. Add a file to content/blog to publish the first one.</p>
      ) : (
        <ul className="mt-16 space-y-3">
          {posts.map((post, i) => (
            <li key={post.slug} className="rise" style={{ "--i": 5 + i } as React.CSSProperties}>
              <Link href={`/blog/${post.slug}`} className="group -mx-5 block rounded-3xl px-5 py-5 transition-colors hover:bg-white">
                <p className="font-dot text-sm font-black text-muted">
                  {formatDate(post.date)}, {post.minutes} min read
                </p>
                <h2 className="mt-1.5 text-[1.75rem] font-bold leading-[1.12] tracking-[-0.025em] decoration-tomato decoration-[0.1875rem] underline-offset-[0.3125rem] group-hover:underline">
                  {post.title}
                </h2>
                <p className="mt-2 max-w-[36em] text-[1.03125rem] leading-[1.5] text-muted">{post.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </BlogShell>
  );
}
