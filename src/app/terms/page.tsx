import { LegalPageLayout } from "@/components/layout/legal-page-layout";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms & Conditions",
  description: `General terms governing inquiry requests, bespoke itineraries, and chauffeur-driven car rentals arranged with ${siteConfig.name}.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPageLayout
      eyebrow="Legal Documentation"
      title="Terms & Conditions"
      activePath="/terms"
      lastUpdated="December 2026"
      intro={`Please read these terms carefully before submitting an inquiry or confirming a private journey or vehicle reservation with ${siteConfig.legalName}`}
      sections={[
        {
          title: "Inquiry-First Platform",
          body: [
            "All itineraries, destinations, and vehicle profiles displayed on this website serve as curated travel inspirations.",
          ],
          bullets: [
            "No fixed public prices or instant online checkout are displayed on this website.",
            "Submitting an inquiry does not establish a confirmed reservation or financial obligation.",
            "All inclusions, final proposals, and stay categories are confirmed directly in writing by our specialists.",
          ],
        },
        {
          title: "Itinerary Adjustments & Pacing",
          body: [
            "Travel across India involves dynamic regional weather, monument hours, festival calendars, and wildlife permit availability.",
          ],
          bullets: [
            "Equivalent stay categories, route ordering, or timings may be recommended when operational conditions require adjustment.",
            "Taj Mahal remains closed on Fridays, and certain national parks close seasonally during monsoon months.",
            "All major route recommendations are discussed with you before confirmation.",
          ],
        },
        {
          title: "Guest Responsibilities",
          body: [
            "To ensure a smooth, worry-free journey across all states and union territories, guests agree to verify personal documentation prior to departure.",
          ],
          bullets: [
            "Carry valid government-issued photo ID (Passport / Aadhaar / Driving License) required for hotels and permits.",
            "Foreign nationals are responsible for valid Indian visas and entry formalities.",
            "We strongly recommend comprehensive personal travel and medical insurance covering high-altitude or safari routes.",
          ],
        },
        {
          title: "Chauffeur-Driven Fleet Standards",
          body: [
            "Our vehicle rental fleet operates strictly with assigned, vetted company chauffeurs on commercial tourist permits.",
          ],
          bullets: [
            "Self-drive rentals are not offered; only authorized chauffeurs may operate fleet vehicles.",
            "Passengers are encouraged to follow highway seatbelt norms and respectful cabin care.",
            "Interstate permits, toll logistics, and chauffeur rest hours are coordinated in advance for safe touring.",
          ],
        },
        {
          title: "Limitation of Liability",
          body: [
            `${siteConfig.legalName} acts in good faith as a private travel organizer and transport provider. We are not liable for delays, closures, or losses caused by force majeure events including extreme weather, airline schedule changes, strikes, or government directives.`,
          ],
        },
        {
          title: "Governing Law & Jurisdiction",
          body: [
            `All services confirmed with ${siteConfig.legalName} are governed by the laws of India, with exclusive jurisdiction in the courts of Jaipur, Rajasthan.`,
          ],
        },
      ]}
    />
  );
}
