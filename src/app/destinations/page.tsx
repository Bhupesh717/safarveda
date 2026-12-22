import { DestinationsBrowser } from "@/components/destinations/destinations-browser";
import { CtaBanner } from "@/components/sections/cta-banner";
import { PageBanner } from "@/components/sections/page-banner";
import { Container } from "@/components/ui/container";
import { getDestinations, getHomeContent } from "@/lib/api/services";
import { buildMetadata } from "@/lib/seo";

export const revalidate = 3600;

export const metadata = buildMetadata({
  title: "India Destinations Guide — North, South, Rajasthan, Ladakh & More",
  description:
    "Browse curated travel destinations across all regions of India including Rajasthan, Golden Triangle, Kerala backwaters, Ladakh, Gujarat, Central India tiger reserves, and the Northeast.",
  path: "/destinations",
  keywords: ["places to visit in India", "India destination guide", "best regions in India"],
});

export default async function DestinationsPage({
  searchParams,
}: {
  searchParams: Promise<{ region?: string }>;
}) {
  const sp = await searchParams;
  const [destinations, homeContent] = await Promise.all([
    getDestinations(),
    getHomeContent(),
  ]);

  return (
    <>
      <PageBanner
        eyebrow="All-India Atlas"
        title="Discover Destinations Across India"
        description="Filter by region or search any city, park, or landscape — from Jaipur's rose palaces and Varanasi's sacred ghats to Kerala's lagoons and Ladakh's sapphire lakes."
        image="/images/banners/banner-destinations.jpg"
        imageAlt="Udaipur palace overlooking serene Lake Pichola at dusk"
        imagePosition="object-center"
      />

      <section className="py-12 sm:py-16 bg-ivory">
        <Container size="wide">
          <DestinationsBrowser
            initialDestinations={destinations}
            regions={homeContent.regions}
            initialRegion={sp.region ?? "all"}
          />
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
