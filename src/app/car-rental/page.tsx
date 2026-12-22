import { ArrowRight, CheckCircle2, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { FleetBrowser } from "@/components/car-rental/fleet-browser";
import { InquiryForm } from "@/components/forms/inquiry-form";
import { PageBanner } from "@/components/sections/page-banner";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/config/site";
import { getHomeContent, getVehicles } from "@/lib/api/services";
import { buildMetadata } from "@/lib/seo";

export const revalidate = 3600;

export const metadata = buildMetadata({
  title: "Chauffeur-Driven Car Rental India — Innova Crysta, Urbania & Coaches",
  description:
    "Hire our privately owned, chauffeur-driven Sedans, Toyota Innova Crysta, Force Urbania luxury vans, and Volvo coaches for Golden Triangle, Rajasthan, Kerala, Ladakh & pan-India tours.",
  path: "/car-rental",
  keywords: [
    "car rental with driver India",
    "Toyota Innova Crysta rental Jaipur",
    "Force Urbania hire India",
    "private chauffeur India",
  ],
});

export default async function CarRentalPage() {
  const [vehicles, homeContent] = await Promise.all([
    getVehicles(),
    getHomeContent(),
  ]);

  const schema = {
    "@context": "https://schema.org",
    "@type": "AutoRental",
    name: `${siteConfig.name} Chauffeur Fleet`,
    url: `${siteConfig.url}/car-rental`,
    telephone: siteConfig.phone,
    areaServed: "India",
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.state,
      addressCountry: "IN",
    },
  };

  return (
    <>
      <JsonLd data={schema} />

      {/* Panoramic Fleet Hero Banner */}
      <PageBanner
        eyebrow="Private Chauffeur Fleet"
        title="Car Rental Across India, Driven With Grace"
        description="No self-drive stress, no sub-contracted surprises. Every sedan, SUV, Force Urbania, and touring coach is owned, maintained in-house, and piloted by seasoned chauffeurs across every region of India."
        image="/images/banners/banner-car-rental.jpg"
        imageAlt="Chauffeur-driven luxury SUV traveling through Aravalli hills of Rajasthan"
        imagePosition="object-center"
      >
        <div className="flex flex-wrap gap-2.5 text-xs">
          {[
            "All-India Commercial Permits",
            "Uniformed Verified Chauffeurs",
            "GPS Monitored & Spotless Cabins",
            "Custom Quote via Inquiry",
          ].map((pill) => (
            <span
              key={pill}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-ink/40 backdrop-blur-sm px-3.5 py-1.5 text-ivory/92"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-brass" />
              {pill}
            </span>
          ))}
        </div>
      </PageBanner>

      {/* Interactive Fleet Showcase */}
      <section className="py-14 sm:py-20 bg-ivory">
        <Container size="wide">
          <FleetBrowser vehicles={vehicles} />
        </Container>
      </section>

      {/* Popular Outstation Circuits */}
      <section className="py-16 sm:py-20 bg-sand/70 border-y border-line/70">
        <Container size="wide">
          <SectionHeading
            eyebrow="Scenic Highways"
            title="Popular Chauffeur Touring Routes"
            description="Indicative multi-city loops guests love booking purely with our private vehicle & driver — customize pickup, drop-off, and pace freely."
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {homeContent.outstationRoutes.map((route) => (
              <div
                key={`${route.from}-${route.to}`}
                className="rounded-3xl bg-white border border-line p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                    <MapPin className="h-4 w-4 text-terracotta shrink-0" />
                    <span>{route.from}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-muted shrink-0" />
                    <span className="truncate">{route.to}</span>
                  </div>
                  <p className="mt-3 text-xs text-muted leading-relaxed">{route.note}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-line/70 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-peacock">{route.recommendedVehicle}</span>
                  <span className="text-muted">{route.approxTime}</span>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Inline Car Rental Inquiry */}
      <section className="py-16 sm:py-24 bg-ivory">
        <Container size="narrow">
          <div className="rounded-[2.2rem] bg-white border border-line p-6 sm:p-10 shadow-[0_14px_45px_rgba(23,20,18,0.06)]">
            <div className="text-center max-w-xl mx-auto mb-8">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-peacock/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-peacock mb-3">
                <Sparkles className="h-3.5 w-3.5" />
                Fleet Inquiry
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink">
                Reserve a Private Car &amp; Driver
              </h2>
              <p className="text-sm text-muted mt-2">
                Whether it&rsquo;s a single airport transfer, a Golden Triangle loop, or a
                wedding coach — share your route below for a tailored response.
              </p>
            </div>

            <InquiryForm
              defaultType="car-rental"
              defaultItemName="Private Chauffeur-Driven Vehicle"
            />

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-line pt-6 text-xs text-muted">
              {[
                "Transparent all-inclusive quote sent privately",
                "Zero surprise driver allowances or hidden fees",
                "24/7 roadside backup across India",
              ].map((line) => (
                <div key={line} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-peacock shrink-0" />
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
