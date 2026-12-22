import { jsonOk, maybeDelay } from "@/lib/api/http";
import { getHomeContentMock } from "@/lib/api/mock-adapter";

export async function GET() {
  await maybeDelay();
  return jsonOk(getHomeContentMock());
}
