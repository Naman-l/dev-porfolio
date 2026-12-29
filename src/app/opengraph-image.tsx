import { site } from "@/content/site";
import { OG_CONTENT_TYPE, OG_SIZE, renderHomeOg } from "@/lib/og";

export const alt = `${site.fullName} · ${site.headline}`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderHomeOg();
}
