import { site } from "@/content/site";
import { getPosts } from "@/lib/blog";
import { OG_CONTENT_TYPE, OG_SIZE, renderBlogPostOg } from "@/lib/og";

export const alt = `${site.blog.title} · ${site.fullName}`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return renderBlogPostOg(slug);
}
