import { projects, site } from "@/content/site";

/** The signs you swipe through on a phone, in order. */
export const STOPS: { id: string; label: string; hint: string }[] = [
  { id: "work", label: "Projects", hint: `${projects.length} projects. Tap the sign to open` },
  { id: "blog", label: site.blog.title, hint: "Tap the sign to read" },
  { id: "careers", label: "Careers", hint: "Joveo · OfBusiness · Zostel. Tap to explore" },
  { id: "me", label: site.fullName, hint: site.headline.replace(/^I'm [^.]+\.\s*/, "") },
  ...site.skills.map((s) => ({ id: `skill:${s.key}`, label: s.label, hint: s.items.join(", ") })),
  ...site.socials.map((s) => ({ id: `social:${s.key}`, label: s.label, hint: `${s.handle}. Tap the sign to open` })),
  { id: "display", label: site.city, hint: `Listening to ${site.song.title}` },
  { id: "hi", label: "Say hi", hint: "Tap the button to write to me" },
];
