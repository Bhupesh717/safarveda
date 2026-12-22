import { jsonNotFound, jsonOk, maybeDelay } from "@/lib/api/http";
import { findVehicleBySlug } from "@/lib/api/mock-adapter";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  await maybeDelay();
  const { slug } = await context.params;
  const vehicle = findVehicleBySlug(slug);
  if (!vehicle) return jsonNotFound(`Vehicle '${slug}' not found`);
  return jsonOk(vehicle);
}
