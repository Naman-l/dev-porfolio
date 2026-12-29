import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { PostMeta } from "./types";

const DIR = path.join(process.cwd(), "content", "blog");

function toIso(value: unknown) {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value ?? "1970-01-01").slice(0, 10);
}

function read(file: string) {
  const { data, content } = matter(fs.readFileSync(path.join(DIR, file), "utf8"));
  const plain = content.replace(/<[^>]+>/g, " ").trim();
  const words = plain ? plain.split(/\s+/).length : 0;
  const meta: PostMeta = {
    slug: file.replace(/\.mdx?$/, ""),
    title: String(data.title ?? "Untitled"),
    date: toIso(data.date),
    summary: String(data.summary ?? ""),
    minutes: Math.max(1, Math.ceil(words / 185)),
  };
  return { meta, content, draft: Boolean(data.draft) };
}

function all() {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => /\.mdx?$/.test(f))
    .map(read)
    .filter((p) => !p.draft || process.env.NODE_ENV !== "production")
    .sort((a, b) => (a.meta.date < b.meta.date ? 1 : -1));
}

/** Newest first. Posts with `draft: true` only show while developing. */
export function getPosts(): PostMeta[] {
  return all().map((p) => p.meta);
}

export function getPost(slug: string) {
  return all().find((p) => p.meta.slug === slug) ?? null;
}
