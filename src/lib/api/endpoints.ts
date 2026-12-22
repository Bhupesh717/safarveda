export const API_ENDPOINTS = {
  destinations: "/api/v1/destinations",
  destinationBySlug: (slug: string) => `/api/v1/destinations/${encodeURIComponent(slug)}`,
  packages: "/api/v1/packages",
  packageBySlug: (slug: string) => `/api/v1/packages/${encodeURIComponent(slug)}`,
  vehicles: "/api/v1/vehicles",
  vehicleBySlug: (slug: string) => `/api/v1/vehicles/${encodeURIComponent(slug)}`,
  journal: "/api/v1/journal",
  journalBySlug: (slug: string) => `/api/v1/journal/${encodeURIComponent(slug)}`,
  homeContent: "/api/v1/content/home",
  inquiries: "/api/v1/inquiries",
  countries: "/api/v1/locations/countries",
  states: (countryCode: string) =>
    `/api/v1/locations/states?country=${encodeURIComponent(countryCode)}`,
  cities: (countryCode: string, stateCode?: string) =>
    `/api/v1/locations/cities?country=${encodeURIComponent(countryCode)}${
      stateCode ? `&state=${encodeURIComponent(stateCode)}` : ""
    }`,
} as const;
