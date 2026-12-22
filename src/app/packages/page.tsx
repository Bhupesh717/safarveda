import { Sparkles } from "lucide-react";
import { PackagesBrowser } from "@/components/packages/packages-browser";
import { CtaBanner } from "@/components/sections/cta-banner";
import { PageBanner } from "@/components/sections/page-banner";
import { Container } from "@/components/ui/container";
import { getHomeContent, getPackages } from "@/lib/api/services";
import { buildMetadata } from "@/lib/seo";

export const revalidate = 3600;

export const metadata = buildMetadata({
  title: "Bespoke India Tour Packages — Custom Private Itineraries",
  description:
    "Explore private India tour packages across Rajasthan, the Golden Triangle, Kerala, Ladakh, Gujarat, and Central India wildlife parks. No fixed online pricing — inquire for a tailored proposal.",
  path: "/packages",
  keywords: ["India tour packages", "private Rajasthan itinerary", "Golden Triangle tour"],
});

export default async function PackagesPage({
  searchParams,
}: {
  searchParams: Promise<{ region?: string }>;
}) {
  const sp = await searchParams;
  const [packages, homeContent] = await Promise.all([
    getPackages(),
    getHomeContent(),
  ]);

  return (
    <>
      <PageBanner
        eyebrow="Signature Itineraries"
        title="Curated India Tour Packages"
        description="Every journey below is a starting blueprint designed for private, unhurried discovery. We intentionally display no fixed prices — share your interest and receive a bespoke proposal shaped around your preferred stays and dates."
        image="/images/banners/banner-packages.jpg"
        imageAlt="Jaipur Hawa Mahal terracotta sandstone facade in golden morning light"
        imagePosition="object-center"
        aside={
          <div className="inline-flex items-center gap-2 rounded-full bg-ivory/95 px-4 py-2.5 text-xs font-semibold text-ink shadow-md">
            <Sparkles className="h-4 w-4 text-terracotta shrink-0" />
            100% Customizable · Inquiry-Only
          </div>
        }
      />

      <section className="py-12 sm:py-16 bg-ivory">
        <Container size="wide">
          <PackagesBrowser
            initialPackages={packages}
            regions={homeContent.regions}
            initialRegion={sp.region ?? "all"}
          />
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
