import { LegalPageLayout } from "@/components/layout/legal-page-layout";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Disclaimer",
  description: `Important notices regarding indicative itineraries, visual photography, wildlife sightings, and travel guidance published by ${siteConfig.name}.`,
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <LegalPageLayout
      eyebrow="Legal Documentation"
      title="Disclaimer"
      activePath="/disclaimer"
      lastUpdated="December 2026"
      intro={`Information published on ${siteConfig.name} is intended for travel inspiration and general planning guidance only.`}
      sections={[
        {
          title: "Indicative Routes & Drive Times",
          body: [
            "Suggested itineraries, stop sequences, best-season windows, and approximate drive durations serve as planning references.",
          ],
          bullets: [
            "Actual travel times may vary due to highway construction, monsoon conditions, traffic, or local advisories.",
            "Final day-by-day pacing is refined individually with our specialists prior to departure.",
          ],
        },
        {
          title: "Photography & Visual Representation",
          body: [
            "Images across this site showcase the character, heritage settings, landscapes, and vehicle tiers associated with private India touring.",
          ],
          bullets: [
            "Seasonal foliage, lighting, water levels, and monument restoration work vary across the year.",
            "Exact room categories, hotel names, and confirmed vehicle models are documented in your personalized proposal.",
          ],
        },
        {
          title: "Wildlife Sightings",
          body: [
            "National parks and reserves — including Ranthambore, Kanha, Bandhavgarh, Gir, and Kaziranga — are wild, natural ecosystems.",
          ],
          bullets: [
            "Sightings of Bengal tigers, Asiatic lions, leopards, rhinos, or specific migratory birds can never be guaranteed.",
            "Safari zones and timings follow strict forest department rules designed for ethical conservation.",
          ],
        },
        {
          title: "External Links & Third Parties",
          body: [
            "Our website may link to third-party services such as WhatsApp or official social platforms. We do not control the privacy practices or availability of external websites.",
          ],
        },
        {
          title: "Accuracy & Content Updates",
          body: [
            "While we strive to keep every destination guide, travel article, and fleet profile accurate and current, information may be updated or revised without prior notice.",
          ],
        },
        {
          title: "No Professional Legal or Medical Advice",
          body: [
            "Acclimatisation notes (such as Ladakh high-altitude tips) are general traveler advice only. Please consult a qualified physician regarding personal health, vaccinations, or fitness for altitude travel.",
          ],
        },
      ]}
    />
  );
}
