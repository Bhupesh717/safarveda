import { jsonNotFound, jsonOk, maybeDelay } from "@/lib/api/http";
import { findDestinationBySlug } from "@/lib/api/mock-adapter";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  await maybeDelay();
  const { slug } = await context.params;
  const destination = findDestinationBySlug(slug);
  if (!destination) return jsonNotFound(`Destination '${slug}' not found`);
  return jsonOk(destination);
}
