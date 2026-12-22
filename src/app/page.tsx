import { CtaBanner } from "@/components/sections/cta-banner";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { FleetPreview } from "@/components/sections/fleet-preview";
import { HomeHero } from "@/components/sections/home-hero";
import { JournalPreview } from "@/components/sections/journal-preview";
import { MissionVisionSection } from "@/components/sections/mission-vision";
import { RegionExplorer } from "@/components/sections/region-explorer";
import { SignaturePackages } from "@/components/sections/signature-packages";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { JsonLd } from "@/components/seo/json-ld";
import {
  getHomeContent,
  getJournalArticles,
  getPackages,
  getVehicles,
} from "@/lib/api/services";
import { buildMetadata } from "@/lib/seo";

// Incremental Static Regeneration (ISR): rebuild silently every hour
export const revalidate = 3600;

export const metadata = buildMetadata({
  title: "Bespoke Private India Tours & Chauffeur Car Rental",
  description:
    "Explore destinations across all of India with custom private itineraries, inquiry-first planning (no rigid online pricing), and our owned chauffeur-driven fleet.",
  path: "/",
});

export default async function HomePage() {
  const [homeContent, featuredPackages, featuredVehicles, articles] =
    await Promise.all([
      getHomeContent(),
      getPackages({ featured: true }),
      getVehicles({ featured: true }),
      getJournalArticles(),
    ]);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeContent.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd data={faqSchema} />
      <HomeHero />
      <RegionExplorer regions={homeContent.regions} />
      <SignaturePackages packages={featuredPackages} />
      <FleetPreview vehicles={featuredVehicles} />
      <WhyChooseUs stats={homeContent.stats} />
      <TestimonialsSection testimonials={homeContent.testimonials} />
      <JournalPreview articles={articles} />
      <FaqAccordion faqs={homeContent.faqs} />
      <CtaBanner />
    </>
  );
}
