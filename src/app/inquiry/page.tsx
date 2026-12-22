import { CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import { InquiryForm } from "@/components/forms/inquiry-form";
import { PageBanner } from "@/components/sections/page-banner";
import { Container } from "@/components/ui/container";
import { buildMetadata } from "@/lib/seo";
import type { InquiryType } from "@/types/travel";

// SSR so searchParams (?type=package&item=...&name=...) always pre-fill cleanly
export const dynamic = "force-dynamic";

export const metadata = buildMetadata({
  title: "Plan Your Journey — Send a Custom India Travel Inquiry",
  description:
    "Tell us which Indian destinations, tour packages, or chauffeur-driven vehicles interest you. Receive a bespoke itinerary proposal with zero upfront commitment.",
  path: "/inquiry",
});

const VALID_TYPES: InquiryType[] = ["package", "destination", "car-rental", "custom"];

export default async function InquiryPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; item?: string; name?: string }>;
}) {
  const sp = await searchParams;
  const defaultType: InquiryType = VALID_TYPES.includes(sp.type as InquiryType)
    ? (sp.type as InquiryType)
    : "custom";

  return (
    <>
      <PageBanner
        eyebrow="Tailored Proposal"
        title="Let's Shape Your India Journey"
        description="No fixed online prices, no automated bookings. Share what excites you and our Jaipur specialists will reply personally with a custom plan."
        image="/images/banners/banner-inquiry.jpg"
        imageAlt="Serene Kerala backwaters houseboat gliding through lush palms at sunrise"
        imagePosition="object-center"
      />

      <section className="py-12 sm:py-16 bg-sand/55">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
              <div className="rounded-3xl bg-white border border-line p-6 space-y-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-peacock">
                How It Works
              </p>
              <ol className="space-y-3.5 text-sm text-ink-soft">
                {[
                  "Share your preferred regions, travel month, and group size.",
                  "Receive a custom itinerary & private vehicle recommendation within 4–12 hours.",
                  "Refine stays, pacing, and experiences freely until every detail feels right.",
                ].map((step, idx) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sand text-xs font-semibold text-terracotta">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="space-y-2.5 text-xs text-muted">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-peacock shrink-0" />
                Zero obligation &amp; no payment details asked here
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-peacock shrink-0" />
                Private inquiry handled directly by our Jaipur team
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 rounded-[2.2rem] bg-white border border-line p-6 sm:p-10 shadow-[0_18px_55px_rgba(23,20,18,0.06)]">
            {sp.name && (
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-terracotta/10 px-4 py-2 text-xs font-semibold text-terracotta-dark">
                <Sparkles className="h-3.5 w-3.5" />
                Pre-selected interest: {sp.name}
              </div>
            )}
            <InquiryForm
              defaultType={defaultType}
              defaultItemSlug={sp.item}
              defaultItemName={sp.name}
            />
          </div>
          </div>
        </Container>
      </section>
    </>
  );
}
