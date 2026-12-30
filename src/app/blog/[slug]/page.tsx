import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { MDXRemote } from "next-mdx-remote/rsc";
import BlogShell from "@/components/BlogShell";
import { JsonLd, blogPostJsonLd } from "@/components/JsonLd";
import { BlogLink } from "@/components/blog/BlogLink";
import { AutonomyBoundaryDiagram, BuilderLoopDiagram, ChatVsUiDiagram } from "@/components/blog/TandemDiagrams";
import { site } from "@/content/site";
import { getPost, getPosts } from "@/lib/blog";
import { formatDate } from "@/lib/types";

const mdxComponents = {
  a: BlogLink,
  BuilderLoopDiagram,
  ChatVsUiDiagram,
  AutonomyBoundaryDiagram,
};

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const url = `/blog/${post.meta.slug}`;
  return {
    title: post.meta.title,
    description: post.meta.summary,
    authors: [{ name: site.fullName, url: site.url }],
    alternates: { canonical: url },
    openGraph: {
      title: post.meta.title,
      description: post.meta.summary,
      url,
      siteName: site.fullName,
      locale: "en_US",
      type: "article",
      publishedTime: post.meta.date,
      authors: [site.fullName],
    },
    twitter: {
      card: "summary_large_image",
      title: post.meta.title,
      description: post.meta.summary,
      site: "@the_growing_up",
      creator: "@the_growing_up",
    },
  };
}

async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  return (
    <article className="rise mt-14 min-[900px]:mt-20" style={{ "--i": 1 } as React.CSSProperties}>
      <JsonLd data={blogPostJsonLd(post.meta)} />
      <p className="font-dot text-sm font-black text-muted">
        {formatDate(post.meta.date)}, {post.meta.minutes} min read
      </p>
      <h1 className="mt-3 text-balance text-[clamp(2.25rem,5.6vw,3.625rem)] font-bold leading-[1.06] tracking-[-0.035em]">{post.meta.title}</h1>
      <p className="mt-5 max-w-[38em] text-[1.1875rem] leading-snug text-muted">{post.meta.summary}</p>
      <div className="notes mt-12 max-w-[62ch]">
        <MDXRemote source={post.content} components={mdxComponents} />
      </div>
    </article>
  );
}

export default function PostPage({ params }: PageProps<"/blog/[slug]">) {
  return (
    <BlogShell back="/blog" backLabel="All posts">
      <Suspense>
        <Post params={params} />
      </Suspense>
    </BlogShell>
  );
}
