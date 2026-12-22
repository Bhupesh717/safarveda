import { jsonNotFound, jsonOk, maybeDelay } from "@/lib/api/http";
import { findJournalBySlug } from "@/lib/api/mock-adapter";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  await maybeDelay();
  const { slug } = await context.params;
  const article = findJournalBySlug(slug);
  if (!article) return jsonNotFound(`Article '${slug}' not found`);
  return jsonOk(article);
}
