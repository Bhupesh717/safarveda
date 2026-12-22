import { NextResponse } from "next/server";
import { MOCK_API_DELAY_MS } from "@/lib/api/config";
import type { ApiResponse } from "@/types/travel";

export async function maybeDelay(): Promise<void> {
  if (MOCK_API_DELAY_MS > 0 && process.env.NODE_ENV !== "production") {
    await new Promise((resolve) => setTimeout(resolve, MOCK_API_DELAY_MS));
  }
}

export function jsonOk<T>(data: T, total?: number, maxAgeSeconds = 300) {
  const payload: ApiResponse<T> = {
    data,
    meta: {
      ...(total !== undefined ? { total } : {}),
      source: "mock",
      generatedAt: new Date().toISOString(),
    },
  };

  return NextResponse.json(payload, {
    status: 200,
    headers: {
      "Cache-Control": `public, s-maxage=${maxAgeSeconds}, stale-while-revalidate=${maxAgeSeconds * 2}`,
    },
  });
}

export function jsonNotFound(message = "Resource not found") {
  return NextResponse.json(
    {
      error: message,
      status: 404,
    },
    { status: 404 }
  );
}
