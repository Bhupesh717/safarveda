import {
  ArrowLeft,
  Calendar,
  Car,
  Check,
  Clock,
  Compass,
  Lightbulb,
  MapPin,
  Plane,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PackageCard } from "@/components/cards/package-card";
import { InquiryForm } from "@/components/forms/inquiry-form";
import { JsonLd } from "@/components/seo/json-ld";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import {
  getDestinationBySlug,
  getDestinations,
  getPackages,
  getVehicleBySlug,
} from "@/lib/api/services";
import { buildMetadata } from "@/lib/seo";
import { buildInquiryHref } from "@/lib/utils";

export const revalidate = 3600;

export async function generateStaticParams() {
  const destinations = await getDestinations();
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dest = await getDestinationBySlug(slug);
  if (!dest) {
    return buildMetadata({
      title: "Destination Not Found",
      description: "Requested India destination could not be found.",
      noIndex: true,
    });
  }
  return buildMetadata({
    title: `${dest.name}, ${dest.state} — Private Travel Guide`,
    description: dest.summary,
    path: `/destinations/${dest.slug}`,
    image: dest.image,
    keywords: [dest.name, dest.state, `${dest.name} private tour`],
  });
}

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const destination = await getDestinationBySlug(slug);
  if (!destination) notFound();

  const [allPackages, recommendedVehicle] = await Promise.all([
    getPackages(),
    getVehicleBySlug(destination.recommendedVehicleSlug),
  ]);

  const relatedPackages = allPackages.filter(
    (p) =>
      p.destinationSlugs.includes(destination.slug) ||
      p.region === destination.region
  );

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "TouristDestination",
      name: `${destination.name}, ${destination.state}`,
      description: destination.description,
      image: `${siteConfig.url}${destination.image}`,
      touristType: destination.themes,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        {
          "@type": "ListItem",
          position: 2,
          name: "Destinations",
          item: `${siteConfig.url}/destinations`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: destination.name,
          item: `${siteConfig.url}/destinations/${destination.slug}`,
        },
      ],
    },
  ];

  return (
    <>
      <JsonLd data={schema} />

      {/* Editorial Hero */}
      <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-20 bg-ink text-ivory overflow-hidden min-h-[58vh] flex items-end">
        <Image
          src={destination.image}
          alt={`${destination.name}, ${destination.state}`}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/45 to-ink/35" />

        <Container size="wide" className="relative z-10">
          <Link
            href="/destinations"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-ivory/80 hover:text-ivory mb-5"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Destinations
          </Link>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <Badge variant="glass">{destination.regionLabel}</Badge>
            <span className="inline-flex items-center gap-1 text-xs text-ivory/85">
              <MapPin className="h-3.5 w-3.5 text-brass" />
              {destination.state}, India
            </span>
          </div>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-medium leading-[1.02]">
            {destination.name}
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-ivory/85 leading-relaxed">
            {destination.tagline}
          </p>
        </Container>
      </section>

      {/* Quick Facts Ribbon */}
      <section className="bg-white border-b border-line">
        <Container size="wide" className="py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: Calendar, label: "Best Season", value: destination.bestTime },
              { icon: Clock, label: "Ideal Stay", value: destination.idealDuration },
              { icon: Plane, label: "Nearest Hub", value: destination.nearestHub },
              {
                icon: Car,
                label: "Recommended Car",
                value: recommendedVehicle?.name ?? "Toyota Innova Crysta",
              },
            ].map((fact) => {
              const Icon = fact.icon;
              return (
                <div key={fact.label} className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-sand text-terracotta">
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                      {fact.label}
                    </p>
                    <p className="text-sm font-medium text-ink mt-0.5">{fact.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Main Content + Sticky Inquiry */}
      <section className="py-16 sm:py-20 bg-ivory">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-12">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta mb-2">
                  Overview
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink mb-4">
                  Why Visit {destination.name}
                </h2>
                <p className="text-base leading-relaxed text-ink-soft">
                  {destination.description}
                </p>
              </div>

              <div>
                <h3 className="font-serif text-3xl font-medium text-ink mb-5">
                  Signature Highlights
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {destination.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-2xl bg-white border border-line/80 p-4 text-sm text-ink-soft"
                    >
                      <Check className="h-4.5 w-4.5 text-peacock shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-serif text-3xl font-medium text-ink mb-5">
                  Curated Local Experiences
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {destination.experiences.map((exp) => (
                    <div
                      key={exp.title}
                      className="rounded-3xl bg-sand/70 border border-line p-6 space-y-2"
                    >
                      <Compass className="h-5 w-5 text-terracotta" />
                      <h4 className="font-serif text-2xl font-medium text-ink">
                        {exp.title}
                      </h4>
                      <p className="text-sm text-muted leading-relaxed">{exp.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-3xl bg-peacock text-ivory p-6">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-brass">
                  <Lightbulb className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brass">
                    Local Specialist Tip
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-ivory/90">
                    {destination.travelTip}
                  </p>
                </div>
              </div>
            </div>

            {/* Sticky Inquiry Card */}
            <aside className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="rounded-[2rem] bg-white border border-line p-6 sm:p-8 shadow-[0_14px_45px_rgba(23,20,18,0.06)]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta">
                  Interested in {destination.name}?
                </p>
                <h3 className="font-serif text-3xl font-medium text-ink mt-1">
                  Request a Custom Itinerary
                </h3>
                <p className="text-sm text-muted mt-2 mb-6">
                  Tell us your travel month and style — we&rsquo;ll design a private proposal
                  including stays, guides, and chauffeur transfers.
                </p>
                <InquiryForm
                  defaultType="destination"
                  defaultItemSlug={destination.slug}
                  defaultItemName={destination.name}
                  compact
                />
                {recommendedVehicle && (
                  <div className="mt-6 pt-5 border-t border-line flex items-center justify-between text-xs">
                    <span className="text-muted">Suggested fleet:</span>
                    <Link
                      href={buildInquiryHref({
                        type: "car-rental",
                        item: recommendedVehicle.slug,
                        name: recommendedVehicle.name,
                      })}
                      className="font-semibold text-peacock hover:underline"
                    >
                      {recommendedVehicle.name} →
                    </Link>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* Related Packages */}
      {relatedPackages.length > 0 && (
        <section className="py-16 sm:py-20 bg-sand/70 border-t border-line/70">
          <Container size="wide">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta">
                  Pair With An Itinerary
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink mt-1">
                  Journeys Featuring {destination.name}
                </h2>
              </div>
              <ButtonLink href="/packages" variant="outline" size="sm">
                View All Packages
              </ButtonLink>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPackages.slice(0, 3).map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
