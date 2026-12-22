import { NextResponse } from "next/server";
import { createMockInquiryResponse } from "@/lib/api/mock-adapter";
import { maybeDelay } from "@/lib/api/http";
import { inquirySchema } from "@/lib/validation/inquiry";

export async function POST(request: Request) {
  await maybeDelay();

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid JSON payload" },
      { status: 400 }
    );
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: "Validation failed. Please review your inquiry fields.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 422 }
    );
  }

  // Mock persistence hook: swap NEXT_PUBLIC_API_BASE_URL to connect real CRM/email backend.
  const response = createMockInquiryResponse(parsed.data);
  return NextResponse.json(response, { status: 201 });
}
