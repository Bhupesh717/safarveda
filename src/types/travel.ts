export type RegionSlug =
  | "north-india"
  | "rajasthan"
  | "south-india"
  | "west-india"
  | "east-india"
  | "northeast-india"
  | "central-india"
  | "himalayas";

export type TravelTheme =
  | "Heritage & Palaces"
  | "Golden Triangle"
  | "Wildlife & Safaris"
  | "Backwaters & Coastal"
  | "Spiritual & Cultural"
  | "Himalayan Expeditions"
  | "Tribal & Craft Trails"
  | "Wellness & Slow Travel";

export type VehicleCategory =
  | "Sedan"
  | "SUV / MPV"
  | "Luxury Van"
  | "Deluxe Coach";

export interface RegionInfo {
  slug: RegionSlug;
  name: string;
  shortTagline: string;
  description: string;
  image: string;
  signaturePlaces: string[];
  bestMonths: string;
}

export interface Destination {
  id: string;
  slug: string;
  name: string;
  state: string;
  region: RegionSlug;
  regionLabel: string;
  tagline: string;
  summary: string;
  description: string;
  image: string;
  gallery: string[];
  bestTime: string;
  idealDuration: string;
  nearestHub: string;
  themes: TravelTheme[];
  highlights: string[];
  experiences: { title: string; detail: string }[];
  travelTip: string;
  recommendedVehicleSlug: string;
  featured: boolean;
}

export interface ItineraryDay {
  day: number;
  title: string;
  location: string;
  summary: string;
  stayNote: string;
}

export interface TourPackage {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  region: RegionSlug;
  regionLabel: string;
  themes: TravelTheme[];
  durationLabel: string;
  nights: number;
  days: number;
  startEndCity: string;
  route: string[];
  pace: "Relaxed" | "Balanced" | "Active";
  bestSeason: string;
  image: string;
  overview: string;
  highlights: string[];
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  recommendedVehicleSlug: string;
  destinationSlugs: string[];
  featured: boolean;
  inquiryNote: string;
}

export interface FleetVehicle {
  id: string;
  slug: string;
  name: string;
  category: VehicleCategory;
  passengerCapacity: string;
  minPassengers: number;
  maxPassengers: number;
  luggageCapacity: string;
  transmission: string;
  idealFor: string;
  summary: string;
  image: string;
  features: string[];
  safetyHighlights: string[];
  popularRoutes: string[];
  featured: boolean;
  badge?: string;
}

export interface JournalSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  quote?: string;
  tip?: string;
}

export interface JournalArticle {
  id: string;
  slug: string;
  title: string;
  category: "Planning Guide" | "Wildlife" | "Culture & Festivals" | "Road Trips" | "Slow Travel";
  excerpt: string;
  content: string[];
  sections?: JournalSection[];
  keyTakeaways?: string[];
  tags?: string[];
  author: {
    name: string;
    role: string;
    bio?: string;
  };
  publishedAt: string;
  readingTime: string;
  image: string;
  relatedDestinationSlugs: string[];
  featured: boolean;
}

export interface Testimonial {
  id: string;
  travelerName: string;
  country: string;
  journey: string;
  quote: string;
  rating: number;
  season: string;
}

export interface FaqItem {
  id: string;
  category: "Itineraries" | "Car Rental" | "Inquiry & Planning";
  question: string;
  answer: string;
}

export interface TrustStat {
  value: string;
  label: string;
  detail: string;
}

export interface OutstationRoute {
  from: string;
  to: string;
  distance: string;
  approxTime: string;
  recommendedVehicle: string;
  note: string;
}

export interface HomeContentPayload {
  regions: RegionInfo[];
  testimonials: Testimonial[];
  faqs: FaqItem[];
  stats: TrustStat[];
  outstationRoutes: OutstationRoute[];
}

export type InquiryType = "package" | "destination" | "car-rental" | "custom";

export interface InquiryPayload {
  inquiryType: InquiryType;
  itemName?: string;
  itemSlug?: string;
  fullName: string;
  email: string;
  phone: string;
  country: string;
  state?: string;
  city?: string;
  travelDate?: string;
  durationDays?: string;
  travelersCount: string;
  hotelPreference?: "Heritage Boutique" | "Luxury 5-Star" | "Comfortable 4-Star" | "Flexible / Advise Me";
  preferredVehicle?: string;
  message: string;
}

export interface InquiryResponse {
  success: boolean;
  referenceId: string;
  receivedAt: string;
  message: string;
  estimatedResponseWindow: string;
  data: {
    inquiryType: InquiryType;
    itemName?: string;
    fullName: string;
  };
}

export interface ApiResponse<T> {
  data: T;
  meta?: {
    total?: number;
    source: "mock" | "remote";
    generatedAt: string;
  };
}
