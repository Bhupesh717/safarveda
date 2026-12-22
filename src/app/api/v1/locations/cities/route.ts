import { City } from "country-state-city";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const countryCode = request.nextUrl.searchParams.get("country")?.trim().toUpperCase();
  const stateCode = request.nextUrl.searchParams.get("state")?.trim().toUpperCase();

  if (!countryCode) {
    return NextResponse.json({ data: [] }, { status: 200 });
  }

  const rawCities = stateCode
    ? City.getCitiesOfState(countryCode, stateCode)
    : City.getCitiesOfCountry(countryCode) ?? [];

  const cities = rawCities
    .map((c) => ({
      name: c.name,
      stateCode: c.stateCode,
      countryCode: c.countryCode,
    }))
    .sort((a, b) => a.name.localeCompare(b.name));

  return NextResponse.json(
    { data: cities },
    {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
      },
    }
  );
}
