import type { APIRoute } from "astro";

import { getContributions } from "@/lib/github-contributions";

export const GET: APIRoute = async ({ locals }) => {
  const contributions = await getContributions(locals.cfContext);
  return Response.json(contributions, {
    headers: {
      "Cache-Control": "public, max-age=300, stale-while-revalidate=86400",
      "Content-Type": "application/json",
    },
  });
};
