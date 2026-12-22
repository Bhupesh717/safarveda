import type { NextRequest } from "next/server";
import { jsonOk, maybeDelay } from "@/lib/api/http";
import { queryDestinations } from "@/lib/api/mock-adapter";
import type { RegionSlug, TravelTheme } from "@/types/travel";

export async function GET(request: NextRequest) {
  await maybeDelay();
  const { searchParams } = request.nextUrl;
  const region = (searchParams.get("region") ?? "all") as RegionSlug | "all";
  const theme = (searchParams.get("theme") ?? "all") as TravelTheme | "all";
  const q = searchParams.get("q") ?? undefined;
  const featured = searchParams.get("featured") === "true";

  const results = queryDestinations({ region, theme, q, featured });
  return jsonOk(results, results.length);
}
