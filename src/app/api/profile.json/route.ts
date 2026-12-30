import { buildProfileJson } from "@/lib/agent";

export async function GET() {
  return Response.json(buildProfileJson(), {
    headers: {
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
      "Access-Control-Allow-Origin": "*",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
