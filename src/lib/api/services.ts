import { apiFetch } from "@/lib/api/client";
import {
  DEFAULT_REVALIDATE_SECONDS,
  hasExternalApi,
  resolveClientEndpoint,
  resolveServerEndpoint,
} from "@/lib/api/config";
import { API_ENDPOINTS } from "@/lib/api/endpoints";
import {
  findDestinationBySlug,
  findJournalBySlug,
  findPackageBySlug,
  findVehicleBySlug,
  getHomeContentMock,
  queryDestinations,
  queryJournal,
  queryPackages,
  queryVehicles,
  type DestinationFilters,
  type PackageFilters,
  type VehicleFilters,
} from "@/lib/api/mock-adapter";
import type {
  ApiResponse,
  Destination,
  FleetVehicle,
  HomeContentPayload,
  InquiryPayload,
  InquiryResponse,
  JournalArticle,
  TourPackage,
} from "@/types/travel";

function toQueryString(params: Record<string, string | number | boolean | undefined>): string {
  const sp = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== "" && value !== "all") {
      sp.set(key, String(value));
    }
  });
  const s = sp.toString();
  return s ? `?${s}` : "";
}

/* -------------------------------------------------------------------------- */
/* Server-side Data Access (SSG / ISR / SSR)                                  */
/* When NEXT_PUBLIC_API_BASE_URL or API_BASE_URL is set, calls external API.  */
/* Otherwise reads directly from mock-adapter so `next build` never fails.    */
/* -------------------------------------------------------------------------- */

export async function getDestinations(filters: DestinationFilters = {}): Promise<Destination[]> {
  if (hasExternalApi()) {
    const qs = toQueryString({
      region: filters.region,
      theme: filters.theme,
      q: filters.q,
      featured: filters.featured,
    });
    const res = await apiFetch<ApiResponse<Destination[]>>(
      resolveServerEndpoint(`${API_ENDPOINTS.destinations}${qs}`),
      { revalidate: DEFAULT_REVALIDATE_SECONDS }
    );
    return res.data;
  }
  return queryDestinations(filters);
}

export async function getDestinationBySlug(slug: string): Promise<Destination | null> {
  if (hasExternalApi()) {
    try {
      const res = await apiFetch<ApiResponse<Destination>>(
        resolveServerEndpoint(API_ENDPOINTS.destinationBySlug(slug)),
        { revalidate: DEFAULT_REVALIDATE_SECONDS }
      );
      return res.data;
    } catch {
      return null;
    }
  }
  return findDestinationBySlug(slug) ?? null;
}

export async function getPackages(filters: PackageFilters = {}): Promise<TourPackage[]> {
  if (hasExternalApi()) {
    const qs = toQueryString({
      region: filters.region,
      theme: filters.theme,
      maxDays: filters.maxDays,
      pace: filters.pace,
      q: filters.q,
      featured: filters.featured,
    });
    const res = await apiFetch<ApiResponse<TourPackage[]>>(
      resolveServerEndpoint(`${API_ENDPOINTS.packages}${qs}`),
      { revalidate: DEFAULT_REVALIDATE_SECONDS }
    );
    return res.data;
  }
  return queryPackages(filters);
}

export async function getPackageBySlug(slug: string): Promise<TourPackage | null> {
  if (hasExternalApi()) {
    try {
      const res = await apiFetch<ApiResponse<TourPackage>>(
        resolveServerEndpoint(API_ENDPOINTS.packageBySlug(slug)),
        { revalidate: DEFAULT_REVALIDATE_SECONDS }
      );
      return res.data;
    } catch {
      return null;
    }
  }
  return findPackageBySlug(slug) ?? null;
}

export async function getVehicles(filters: VehicleFilters = {}): Promise<FleetVehicle[]> {
  if (hasExternalApi()) {
    const qs = toQueryString({
      category: filters.category,
      minSeats: filters.minSeats,
      featured: filters.featured,
    });
    const res = await apiFetch<ApiResponse<FleetVehicle[]>>(
      resolveServerEndpoint(`${API_ENDPOINTS.vehicles}${qs}`),
      { revalidate: DEFAULT_REVALIDATE_SECONDS }
    );
    return res.data;
  }
  return queryVehicles(filters);
}

export async function getVehicleBySlug(slug: string): Promise<FleetVehicle | null> {
  if (hasExternalApi()) {
    try {
      const res = await apiFetch<ApiResponse<FleetVehicle>>(
        resolveServerEndpoint(API_ENDPOINTS.vehicleBySlug(slug)),
        { revalidate: DEFAULT_REVALIDATE_SECONDS }
      );
      return res.data;
    } catch {
      return null;
    }
  }
  return findVehicleBySlug(slug) ?? null;
}

export async function getJournalArticles(
  category?: JournalArticle["category"] | "all"
): Promise<JournalArticle[]> {
  if (hasExternalApi()) {
    const qs = toQueryString({ category });
    const res = await apiFetch<ApiResponse<JournalArticle[]>>(
      resolveServerEndpoint(`${API_ENDPOINTS.journal}${qs}`),
      { revalidate: DEFAULT_REVALIDATE_SECONDS }
    );
    return res.data;
  }
  return queryJournal(category);
}

export async function getJournalArticleBySlug(slug: string): Promise<JournalArticle | null> {
  if (hasExternalApi()) {
    try {
      const res = await apiFetch<ApiResponse<JournalArticle>>(
        resolveServerEndpoint(API_ENDPOINTS.journalBySlug(slug)),
        { revalidate: DEFAULT_REVALIDATE_SECONDS }
      );
      return res.data;
    } catch {
      return null;
    }
  }
  return findJournalBySlug(slug) ?? null;
}

export async function getHomeContent(): Promise<HomeContentPayload> {
  if (hasExternalApi()) {
    const res = await apiFetch<ApiResponse<HomeContentPayload>>(
      resolveServerEndpoint(API_ENDPOINTS.homeContent),
      { revalidate: DEFAULT_REVALIDATE_SECONDS }
    );
    return res.data;
  }
  return getHomeContentMock();
}

/* -------------------------------------------------------------------------- */
/* Client-side HTTP API calls (always hit /api/v1/* or NEXT_PUBLIC_API_BASE)  */
/* -------------------------------------------------------------------------- */

export async function fetchDestinationsClient(
  filters: DestinationFilters = {}
): Promise<ApiResponse<Destination[]>> {
  const qs = toQueryString({
    region: filters.region,
    theme: filters.theme,
    q: filters.q,
    featured: filters.featured,
  });
  return apiFetch<ApiResponse<Destination[]>>(
    resolveClientEndpoint(`${API_ENDPOINTS.destinations}${qs}`)
  );
}

export async function fetchPackagesClient(
  filters: PackageFilters = {}
): Promise<ApiResponse<TourPackage[]>> {
  const qs = toQueryString({
    region: filters.region,
    theme: filters.theme,
    maxDays: filters.maxDays,
    pace: filters.pace,
    q: filters.q,
    featured: filters.featured,
  });
  return apiFetch<ApiResponse<TourPackage[]>>(
    resolveClientEndpoint(`${API_ENDPOINTS.packages}${qs}`)
  );
}

export async function fetchVehiclesClient(
  filters: VehicleFilters = {}
): Promise<ApiResponse<FleetVehicle[]>> {
  const qs = toQueryString({
    category: filters.category,
    minSeats: filters.minSeats,
    featured: filters.featured,
  });
  return apiFetch<ApiResponse<FleetVehicle[]>>(
    resolveClientEndpoint(`${API_ENDPOINTS.vehicles}${qs}`)
  );
}

export async function submitInquiryClient(payload: InquiryPayload): Promise<InquiryResponse> {
  return apiFetch<InquiryResponse>(resolveClientEndpoint(API_ENDPOINTS.inquiries), {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export interface CountryOption {
  code: string;
  name: string;
  flag: string;
  phoneCode: string;
}

export interface StateOption {
  code: string;
  name: string;
  countryCode: string;
}

export interface CityOption {
  name: string;
  stateCode: string;
  countryCode: string;
}

export async function fetchCountriesClient(): Promise<CountryOption[]> {
  const res = await apiFetch<ApiResponse<CountryOption[]>>(
    resolveClientEndpoint(API_ENDPOINTS.countries)
  );
  return res.data;
}

export async function fetchStatesClient(countryCode: string): Promise<StateOption[]> {
  const res = await apiFetch<ApiResponse<StateOption[]>>(
    resolveClientEndpoint(API_ENDPOINTS.states(countryCode))
  );
  return res.data;
}

export async function fetchCitiesClient(
  countryCode: string,
  stateCode?: string
): Promise<CityOption[]> {
  const res = await apiFetch<ApiResponse<CityOption[]>>(
    resolveClientEndpoint(API_ENDPOINTS.cities(countryCode, stateCode))
  );
  return res.data;
}
