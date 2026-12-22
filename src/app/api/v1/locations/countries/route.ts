import { Country } from "country-state-city";
import { NextResponse } from "next/server";

export async function GET() {
  const countries = Country.getAllCountries()
    .map((c) => ({
      code: c.isoCode,
      name: c.name,
      flag: c.flag,
      phoneCode: c.phonecode,
    }))
    .sort((a, b) => a.name.localeCompare(b.name));

  return NextResponse.json(
    { data: countries },
    {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
      },
    }
  );
}
