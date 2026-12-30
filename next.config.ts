import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  outputFileTracingIncludes: {
    "/api/markdown": ["./content/blog/**/*"],
    "/llms.txt": ["./content/blog/**/*"],
    "/llms-full.txt": ["./content/blog/**/*"],
    "/api/profile.json": ["./content/blog/**/*"],
  },
  async headers() {
    return [
      {
        source: "/((?!_next/static|_next/image|favicon\\.ico|icon\\.svg|work/|social/).*)",
        headers: [{ key: "Vary", value: "Accept" }],
      },
    ];
  },
  devIndicators: {
    position: "bottom-right",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
