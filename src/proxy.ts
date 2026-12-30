import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const BYPASS_PATHS = new Set([
  "/robots.txt",
  "/sitemap.xml",
  "/llms.txt",
  "/llms-full.txt",
  "/blog/rss.xml",
  "/opengraph-image",
  "/twitter-image",
  "/projects/opengraph-image",
  "/projects/twitter-image",
  "/blog/opengraph-image",
  "/blog/twitter-image",
]);

function wantsMarkdown(accept: string | null): boolean {
  if (!accept) return false;
  const lower = accept.toLowerCase();
  if (!lower.includes("text/markdown") && !lower.includes("text/x-markdown")) {
    return false;
  }

  let mdQ = 0;
  let htmlQ = 0;

  for (const part of lower.split(",")) {
    const [rawType, ...params] = part.trim().split(";");
    const type = rawType.trim();
    let q = 1;
    for (const p of params) {
      const [k, v] = p.trim().split("=");
      if (k === "q" && v !== undefined) {
        const parsed = Number.parseFloat(v);
        if (!Number.isNaN(parsed)) q = parsed;
      }
    }
    if (type === "text/markdown" || type === "text/x-markdown") {
      mdQ = Math.max(mdQ, q);
    } else if (type === "text/html" || type === "application/xhtml+xml") {
      htmlQ = Math.max(htmlQ, q);
    }
  }

  return mdQ > 0 && mdQ >= htmlQ;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    BYPASS_PATHS.has(pathname) ||
    pathname.startsWith("/.well-known/") ||
    pathname.endsWith("/opengraph-image") ||
    pathname.endsWith("/twitter-image")
  ) {
    return NextResponse.next();
  }

  // Only negotiate GET/HEAD requests
  if (request.method === "GET" || request.method === "HEAD") {
    const isMdSuffix = pathname.endsWith(".md");
    const accept = request.headers.get("accept");

    if (isMdSuffix || wantsMarkdown(accept)) {
      const url = request.nextUrl.clone();
      url.pathname = "/api/markdown";
      url.searchParams.set("path", pathname);
      const requestHeaders = new Headers(request.headers);
      requestHeaders.set("x-markdown-path", pathname);
      return NextResponse.rewrite(url, {
        request: {
          headers: requestHeaders,
        },
      });
    }
  }

  const response = NextResponse.next();
  response.headers.append("Vary", "Accept");
  response.headers.set(
    "Link",
    '</llms.txt>; rel="describedby"; type="text/markdown", </llms-full.txt>; rel="alternate"; type="text/markdown"',
  );
  response.headers.set("X-Robots-Tag", "index, follow, max-snippet:-1, max-image-preview:large");
  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon\\.ico|icon\\.svg|work/|social/|api/).*)",
  ],
};
