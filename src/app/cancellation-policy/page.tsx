import { LegalPageLayout } from "@/components/layout/legal-page-layout";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Cancellation & Refund Policy",
  description:
    "Clear guidelines covering inquiry flexibility, confirmed itinerary cancellations, safari permits, date changes, and refund processing timelines.",
  path: "/cancellation-policy",
});

export default function CancellationPolicyPage() {
  return (
    <LegalPageLayout
      eyebrow="Legal Documentation"
      title="Cancellation & Refund Policy"
      activePath="/cancellation-policy"
      lastUpdated="December 2026"
      intro="Because every journey is custom-built around handpicked hotels, permits, and private vehicles, exact cancellation windows are always shared transparently inside your written proposal before confirmation."
      sections={[
        {
          title: "Zero Charge on Inquiries",
          body: [
            "Exploring routes and talking with our Jaipur specialists is completely flexible and risk-free.",
          ],
          bullets: [
            "No fee applies for submitting, revising, or withdrawing an inquiry before confirmation.",
            "No credit card details are collected during the planning phase.",
          ],
        },
        {
          title: "Confirmed Hotels & Heritage Stays",
          body: [
            "Heritage havelis, boutique retreats, and palace hotels apply seasonal cancellation windows once rooms are held in your name.",
          ],
          bullets: [
            "Peak winter months (October–March) and festival dates typically require longer advance notice.",
            "Exact refundable slabs are disclosed in writing inside your booking confirmation voucher before any advance is transferred.",
          ],
        },
        {
          title: "Chauffeur Fleet Reservations",
          body: [
            "Private car and coach bookings can usually be adjusted smoothly with reasonable advance notice.",
          ],
          bullets: [
            "Date modifications are accommodated subject to vehicle availability across the same category.",
            "Last-minute cancellations during peak travel dates may incur minimal dispatch or blocking charges as agreed in your voucher.",
          ],
        },
        {
          title: "Non-Refundable Government Permits",
          body: [
            "Certain third-party and authority-issued reservations are strictly non-refundable once confirmed.",
          ],
          bullets: [
            "National park tiger/lion safari permits (Kanha, Bandhavgarh, Ranthambore, Gir, Kaziranga).",
            "Protected-area and inner-line permits (e.g., Ladakh, Meghalaya/Arunachal circuits).",
            "Specific domestic flights or railway tickets issued under carrier fare rules.",
          ],
        },
        {
          title: "Date Rescheduling Support",
          body: [
            "Wherever partner hotels and transport permit, our Jaipur desk prioritizes rescheduling over outright cancellation so you can preserve your journey value.",
          ],
        },
        {
          title: "Refund Timeline",
          body: [
            "Approved refunds (after deducting applicable non-refundable partner charges) are initiated back to your original payment source within 7–14 business days.",
          ],
        },
      ]}
    />
  );
}
