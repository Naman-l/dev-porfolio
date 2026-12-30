import type { NextRequest } from "next/server";
import { resolveMarkdownForPath } from "@/lib/agent";

export async function GET(request: NextRequest) {
  const requestedPath =
    request.headers.get("x-markdown-path") ??
    request.nextUrl.searchParams.get("path") ??
    "/";
  const { status, markdown } = resolveMarkdownForPath(requestedPath);

  return new Response(markdown, {
    status,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      "Cache-Control":
        status === 200
          ? "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400"
          : "public, max-age=0, must-revalidate",
      "Access-Control-Allow-Origin": "*",
      Link: '</llms.txt>; rel="describedby"; type="text/markdown", </llms-full.txt>; rel="alternate"; type="text/markdown"',
      "X-Content-Type-Options": "nosniff",
    },
  });
}
