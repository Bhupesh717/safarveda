import type { NextRequest } from "next/server";
import { jsonOk, maybeDelay } from "@/lib/api/http";
import { queryJournal } from "@/lib/api/mock-adapter";
import type { JournalArticle } from "@/types/travel";

export async function GET(request: NextRequest) {
  await maybeDelay();
  const category = (request.nextUrl.searchParams.get("category") ?? "all") as
    | JournalArticle["category"]
    | "all";
  const results = queryJournal(category);
  return jsonOk(results, results.length);
}
