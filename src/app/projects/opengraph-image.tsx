import { site } from "@/content/site";
import { OG_CONTENT_TYPE, OG_SIZE, renderProjectsOg } from "@/lib/og";

export const alt = `Projects · ${site.fullName}`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderProjectsOg();
}
