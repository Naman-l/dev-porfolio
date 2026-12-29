import { site } from "@/content/site";
import { OG_CONTENT_TYPE, OG_SIZE, renderBlogIndexOg } from "@/lib/og";

export const alt = `${site.blog.title} · ${site.fullName}`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderBlogIndexOg();
}
