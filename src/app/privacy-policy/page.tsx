import { LegalPageLayout } from "@/components/layout/legal-page-layout";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, protects, and uses inquiry details shared while planning private India journeys or chauffeur car rentals.`,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      eyebrow="Legal Documentation"
      title="Privacy Policy"
      activePath="/privacy-policy"
      lastUpdated="December 2026"
      intro={`${siteConfig.legalName} respects your privacy and handles all personal inquiry details with strict confidentiality across our website and private trip desk.`}
      sections={[
        {
          title: "Information We Collect",
          body: [
            `When you explore ${siteConfig.name}, request a custom India itinerary, or inquire about chauffeur-driven vehicles, we collect only the details needed to craft and deliver your travel experience.`,
          ],
          bullets: [
            "Contact details such as your full name, email address, phone/WhatsApp number, state, and city.",
            "Journey preferences including selected destinations, tour packages, vehicle category, travel dates, and group size.",
            "Messages, special occasion requests, and accessibility notes voluntarily shared in inquiry forms.",
            "Basic technical usage information such as browser type, device category, and pages visited to improve site reliability.",
          ],
        },
        {
          title: "How We Use Your Information",
          body: [
            "We process your personal information solely for legitimate travel planning, guest care, and operational purposes.",
          ],
          bullets: [
            "To prepare tailored private itinerary proposals and chauffeur vehicle availability updates.",
            "To respond promptly to tour questions, route adjustments, and WhatsApp or email inquiries.",
            "To coordinate confirmed hotel stays, licensed local guides, wildlife permits, and assigned chauffeurs.",
            "To improve website performance, route discovery, and mobile usability.",
          ],
        },
        {
          title: "Information Sharing & Disclosure",
          body: [
            "We never sell, rent, or trade your personal contact details to third-party advertisers or data brokers.",
          ],
          bullets: [
            "Confirmed service partners (hotels, heritage havelis, guides, safari operators, and chauffeurs) receive only essential booking details.",
            "Government authorities may receive required identification details for national park permits or protected-area passes (e.g., Ladakh, Northeast).",
            "Information may be disclosed only when legally required under applicable Indian law.",
          ],
        },
        {
          title: "Data Security & Retention",
          body: [
            "We maintain reasonable administrative, technical, and organizational safeguards to protect submitted inquiry data from unauthorized access or misuse.",
          ],
          bullets: [
            "This website does not collect or store credit/debit card numbers — all payments are handled privately after confirmation.",
            "Inquiry records are retained only as long as reasonably necessary to serve your request and fulfill legal record-keeping requirements.",
          ],
        },
        {
          title: "Your Privacy Rights",
          body: [
            "You remain in full control of the information you share with our Jaipur travel desk.",
          ],
          bullets: [
            "Request a copy of the personal details associated with your inquiry.",
            "Ask us to update or correct inaccurate contact or travel details.",
            "Request deletion of your inquiry data at any time via email.",
          ],
        },
        {
          title: "Updates to This Policy",
          body: [
            "We may periodically update this Privacy Policy to reflect operational enhancements or regulatory requirements. Any revisions will appear on this page alongside the updated effective date.",
          ],
        },
      ]}
    />
  );
}
