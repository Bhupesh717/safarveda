import { jsonNotFound, jsonOk, maybeDelay } from "@/lib/api/http";
import { findPackageBySlug } from "@/lib/api/mock-adapter";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  await maybeDelay();
  const { slug } = await context.params;
  const pkg = findPackageBySlug(slug);
  if (!pkg) return jsonNotFound(`Package '${slug}' not found`);
  return jsonOk(pkg);
}
