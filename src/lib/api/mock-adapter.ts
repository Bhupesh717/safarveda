import { DESTINATIONS } from "@/data/destinations";
import { JOURNAL_ARTICLES } from "@/data/journal";
import { PACKAGES } from "@/data/packages";
import { REGIONS } from "@/data/regions";
import { FAQS, OUTSTATION_ROUTES, TESTIMONIALS, TRUST_STATS } from "@/data/site-content";
import { VEHICLES } from "@/data/vehicles";
import type {
  Destination,
  FleetVehicle,
  HomeContentPayload,
  InquiryPayload,
  InquiryResponse,
  JournalArticle,
  RegionSlug,
  TourPackage,
  TravelTheme,
  VehicleCategory,
} from "@/types/travel";

export interface DestinationFilters {
  region?: RegionSlug | "all";
  theme?: TravelTheme | "all";
  q?: string;
  featured?: boolean;
}

export interface PackageFilters {
  region?: RegionSlug | "all";
  theme?: TravelTheme | "all";
  maxDays?: number;
  pace?: TourPackage["pace"] | "all";
  q?: string;
  featured?: boolean;
}

export interface VehicleFilters {
  category?: VehicleCategory | "all";
  minSeats?: number;
  featured?: boolean;
}

export function queryDestinations(filters: DestinationFilters = {}): Destination[] {
  const query = filters.q?.trim().toLowerCase();
  return DESTINATIONS.filter((item) => {
    if (filters.featured && !item.featured) return false;
    if (filters.region && filters.region !== "all" && item.region !== filters.region) return false;
    if (
      filters.theme &&
      filters.theme !== "all" &&
      !item.themes.includes(filters.theme)
    ) {
      return false;
    }
    if (query) {
      const hay = `${item.name} ${item.state} ${item.regionLabel} ${item.tagline} ${item.summary}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });
}

export function findDestinationBySlug(slug: string): Destination | undefined {
  return DESTINATIONS.find((item) => item.slug === slug);
}

export function queryPackages(filters: PackageFilters = {}): TourPackage[] {
  const query = filters.q?.trim().toLowerCase();
  return PACKAGES.filter((item) => {
    if (filters.featured && !item.featured) return false;
    if (filters.region && filters.region !== "all" && item.region !== filters.region) return false;
    if (filters.theme && filters.theme !== "all" && !item.themes.includes(filters.theme)) {
      return false;
    }
    if (filters.maxDays && item.days > filters.maxDays) return false;
    if (filters.pace && filters.pace !== "all" && item.pace !== filters.pace) return false;
    if (query) {
      const hay = `${item.title} ${item.subtitle} ${item.regionLabel} ${item.route.join(" ")}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });
}

export function findPackageBySlug(slug: string): TourPackage | undefined {
  return PACKAGES.find((item) => item.slug === slug);
}

export function queryVehicles(filters: VehicleFilters = {}): FleetVehicle[] {
  return VEHICLES.filter((item) => {
    if (filters.featured && !item.featured) return false;
    if (filters.category && filters.category !== "all" && item.category !== filters.category) {
      return false;
    }
    if (filters.minSeats && item.maxPassengers < filters.minSeats) return false;
    return true;
  });
}

export function findVehicleBySlug(slug: string): FleetVehicle | undefined {
  return VEHICLES.find((item) => item.slug === slug);
}

export function queryJournal(category?: JournalArticle["category"] | "all"): JournalArticle[] {
  if (!category || category === "all") return JOURNAL_ARTICLES;
  return JOURNAL_ARTICLES.filter((item) => item.category === category);
}

export function findJournalBySlug(slug: string): JournalArticle | undefined {
  return JOURNAL_ARTICLES.find((item) => item.slug === slug);
}

export function getHomeContentMock(): HomeContentPayload {
  return {
    regions: REGIONS,
    testimonials: TESTIMONIALS,
    faqs: FAQS,
    stats: TRUST_STATS,
    outstationRoutes: OUTSTATION_ROUTES,
  };
}

export function createMockInquiryResponse(payload: InquiryPayload): InquiryResponse {
  const year = new Date().getFullYear();
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return {
    success: true,
    referenceId: `SV-${year}-${suffix}`,
    receivedAt: new Date().toISOString(),
    message:
      "Thank you for sharing your journey vision. A dedicated SafarVeda specialist will prepare a custom itinerary proposal with tailored stay & chauffeur recommendations.",
    estimatedResponseWindow: "Within 4–12 business hours",
    data: {
      inquiryType: payload.inquiryType,
      itemName: payload.itemName,
      fullName: payload.fullName,
    },
  };
}
