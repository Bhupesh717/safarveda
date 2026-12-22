import { State } from "country-state-city";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const countryCode = request.nextUrl.searchParams.get("country")?.trim().toUpperCase();
  if (!countryCode) {
    return NextResponse.json({ data: [] }, { status: 200 });
  }

  const states = State.getStatesOfCountry(countryCode)
    .map((s) => ({
      code: s.isoCode,
      name: s.name,
      countryCode: s.countryCode,
    }))
    .sort((a, b) => a.name.localeCompare(b.name));

  return NextResponse.json(
    { data: states },
    {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
      },
    }
  );
}
