/**
 * Central API configuration.
 *
 * Future Backend Integration:
 * Simply set NEXT_PUBLIC_API_BASE_URL (and optionally API_BASE_URL for server-side fetches)
 * to your live backend root (e.g. "https://api.safarveda.com").
 * Every service in `src/lib/api/services.ts` will immediately talk to your backend
 * without touching any page or UI component.
 */

export const PUBLIC_API_BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "").replace(/\/+$/, "");
export const SERVER_API_BASE_URL = (
  process.env.API_BASE_URL ??
  process.env.NEXT_PUBLIC_API_BASE_URL ??
  ""
).replace(/\/+$/, "");

export const DEFAULT_REVALIDATE_SECONDS = Number(
  process.env.NEXT_PUBLIC_REVALIDATE_SECONDS ?? 3600
);

export const MOCK_API_DELAY_MS = Number(process.env.MOCK_API_DELAY_MS ?? 120);

export function hasExternalApi(): boolean {
  return Boolean(SERVER_API_BASE_URL);
}

export function resolveClientEndpoint(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return PUBLIC_API_BASE_URL ? `${PUBLIC_API_BASE_URL}${normalized}` : normalized;
}

export function resolveServerEndpoint(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return SERVER_API_BASE_URL ? `${SERVER_API_BASE_URL}${normalized}` : normalized;
}
