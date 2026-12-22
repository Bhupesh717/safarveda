import type { NextRequest } from "next/server";
import { jsonOk, maybeDelay } from "@/lib/api/http";
import { queryVehicles } from "@/lib/api/mock-adapter";
import type { VehicleCategory } from "@/types/travel";

export async function GET(request: NextRequest) {
  await maybeDelay();
  const { searchParams } = request.nextUrl;
  const category = (searchParams.get("category") ?? "all") as VehicleCategory | "all";
  const minSeatsParam = searchParams.get("minSeats");
  const minSeats = minSeatsParam ? Number(minSeatsParam) : undefined;
  const featured = searchParams.get("featured") === "true";

  const results = queryVehicles({ category, minSeats, featured });
  return jsonOk(results, results.length);
}
