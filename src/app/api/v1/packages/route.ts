import type { NextRequest } from "next/server";
import { jsonOk, maybeDelay } from "@/lib/api/http";
import { queryPackages } from "@/lib/api/mock-adapter";
import type { RegionSlug, TourPackage, TravelTheme } from "@/types/travel";

export async function GET(request: NextRequest) {
  await maybeDelay();
  const { searchParams } = request.nextUrl;
  const region = (searchParams.get("region") ?? "all") as RegionSlug | "all";
  const theme = (searchParams.get("theme") ?? "all") as TravelTheme | "all";
  const pace = (searchParams.get("pace") ?? "all") as TourPackage["pace"] | "all";
  const maxDaysParam = searchParams.get("maxDays");
  const maxDays = maxDaysParam ? Number(maxDaysParam) : undefined;
  const q = searchParams.get("q") ?? undefined;
  const featured = searchParams.get("featured") === "true";

  const results = queryPackages({ region, theme, pace, maxDays, q, featured });
  return jsonOk(results, results.length);
}
