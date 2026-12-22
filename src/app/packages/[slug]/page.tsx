import {
  ArrowLeft,
  Calendar,
  Car,
  Check,
  Clock,
  Map,
  Minus,
  Sparkles,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PackageCard } from "@/components/cards/package-card";
import { InquiryForm } from "@/components/forms/inquiry-form";
import { JsonLd } from "@/components/seo/json-ld";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import {
  getPackageBySlug,
  getPackages,
  getVehicleBySlug,
} from "@/lib/api/services";
import { buildMetadata } from "@/lib/seo";
import { buildInquiryHref } from "@/lib/utils";

export const revalidate = 3600;

export async function generateStaticParams() {
  const packages = await getPackages();
  return packages.map((pkg) => ({ slug: pkg.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = await getPackageBySlug(slug);
  if (!pkg) {
    return buildMetadata({
      title: "Package Not Found",
      description: "Requested tour itinerary could not be found.",
      noIndex: true,
    });
  }
  return buildMetadata({
    title: `${pkg.title} (${pkg.durationLabel})`,
    description: pkg.subtitle,
    path: `/packages/${pkg.slug}`,
    image: pkg.image,
    keywords: [pkg.title, pkg.regionLabel, ...pkg.route],
  });
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = await getPackageBySlug(slug);
  if (!pkg) notFound();

  const [allPackages, recommendedVehicle] = await Promise.all([
    getPackages(),
    getVehicleBySlug(pkg.recommendedVehicleSlug),
  ]);

  const related = allPackages.filter((p) => p.slug !== pkg.slug).slice(0, 3);

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "TouristTrip",
      name: pkg.title,
      description: pkg.overview,
      touristType: pkg.themes,
      image: `${siteConfig.url}${pkg.image}`,
      itinerary: {
        "@type": "ItemList",
        itemListElement: pkg.itinerary.map((day) => ({
          "@type": "ListItem",
          position: day.day,
          name: `Day ${day.day}: ${day.title} (${day.location})`,
          description: day.summary,
        })),
      },
      provider: {
        "@type": "TravelAgency",
        name: siteConfig.name,
        url: siteConfig.url,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Packages", item: `${siteConfig.url}/packages` },
        {
          "@type": "ListItem",
          position: 3,
          name: pkg.title,
          item: `${siteConfig.url}/packages/${pkg.slug}`,
        },
      ],
    },
  ];

  return (
    <>
      <JsonLd data={schema} />

      {/* Hero */}
      <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-20 bg-ink text-ivory overflow-hidden min-h-[56vh] flex items-end">
        <Image
          src={pkg.image}
          alt={pkg.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/45 to-ink/35" />

        <Container size="wide" className="relative z-10">
          <Link
            href="/packages"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-ivory/80 hover:text-ivory mb-5"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Tour Packages
          </Link>

          <div className="flex flex-wrap items-center gap-2 mb-3">
            <Badge variant="glass">{pkg.regionLabel}</Badge>
            <Badge variant="dark">{pkg.durationLabel}</Badge>
            <Badge variant="glass">{pkg.pace} Pace</Badge>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl font-medium leading-[1.03] max-w-4xl">
            {pkg.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-ivory/85 leading-relaxed">
            {pkg.subtitle}
          </p>
        </Container>
      </section>

      {/* Key Specs Bar */}
      <section className="bg-white border-b border-line">
        <Container size="wide" className="py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: Clock, label: "Duration", value: pkg.durationLabel },
              { icon: Map, label: "Start → Finish", value: pkg.startEndCity },
              { icon: Calendar, label: "Best Season", value: pkg.bestSeason },
              {
                icon: Car,
                label: "Recommended Fleet",
                value: recommendedVehicle?.name ?? "Toyota Innova Crysta",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-sand text-peacock">
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                      {item.label}
                    </p>
                    <p className="text-sm font-medium text-ink mt-0.5">{item.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Body + Sticky Inquiry Sidebar (ZERO PRICING) */}
      <section className="py-14 sm:py-20 bg-ivory">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-12">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta mb-2">
                  Journey Overview
                </p>
                <p className="text-base leading-relaxed text-ink-soft">{pkg.overview}</p>
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {pkg.route.map((stop, idx) => (
                    <span
                      key={stop}
                      className="inline-flex items-center gap-2 text-xs font-medium text-ink-soft"
                    >
                      <span className="rounded-full bg-sand px-3 py-1.5 border border-line">
                        {stop}
                      </span>
                      {idx < pkg.route.length - 1 && (
                        <span className="text-terracotta">→</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-serif text-3xl font-medium text-ink mb-5">
                  Journey Highlights
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {pkg.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-2xl bg-white border border-line/80 p-4 text-sm text-ink-soft"
                    >
                      <Sparkles className="h-4 w-4 text-terracotta shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Day-by-Day Timeline */}
              <div>
                <h2 className="font-serif text-3xl font-medium text-ink mb-6">
                  Suggested Day-by-Day Itinerary
                </h2>
                <ol className="relative border-l border-line ml-4 space-y-6">
                  {pkg.itinerary.map((day) => (
                    <li key={day.day} className="pl-7 relative">
                      <span className="absolute -left-[15px] top-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-peacock text-[11px] font-semibold text-ivory ring-4 ring-ivory">
                        {day.day}
                      </span>
                      <div className="rounded-3xl bg-white border border-line/80 p-5 sm:p-6">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                          <h3 className="font-serif text-2xl font-medium text-ink">
                            {day.title}
                          </h3>
                          <span className="rounded-full bg-sand px-3 py-1 text-[11px] font-medium text-ink-soft">
                            {day.location}
                          </span>
                        </div>
                        <p className="text-sm text-muted leading-relaxed">{day.summary}</p>
                        <p className="mt-3 text-xs font-medium text-peacock">
                          Stay: {day.stayNote}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Inclusions & Exclusions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="rounded-3xl bg-white border border-line/80 p-6">
                  <h3 className="font-serif text-2xl font-medium text-ink mb-4">
                    Thoughtfully Included
                  </h3>
                  <ul className="space-y-2.5 text-sm text-ink-soft">
                    {pkg.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5">
                        <Check className="h-4 w-4 text-peacock shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-3xl bg-sand/60 border border-line/80 p-6">
                  <h3 className="font-serif text-2xl font-medium text-ink mb-4">
                    Not Included
                  </h3>
                  <ul className="space-y-2.5 text-sm text-muted">
                    {pkg.exclusions.map((exc) => (
                      <li key={exc} className="flex items-start gap-2.5">
                        <Minus className="h-4 w-4 text-terracotta shrink-0 mt-0.5" />
                        <span>{exc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Sticky Inquiry Card */}
            <aside className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="rounded-[2rem] bg-white border border-line p-6 sm:p-8 shadow-[0_16px_50px_rgba(23,20,18,0.07)]">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-terracotta/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-terracotta-dark mb-3">
                  <Sparkles className="h-3.5 w-3.5" />
                  Custom Inquiry Only · No Fixed Price
                </div>
                <h2 className="font-serif text-3xl font-medium text-ink leading-tight">
                  Interested in This Journey?
                </h2>
                <p className="text-sm text-muted mt-2 mb-6 leading-relaxed">
                  {pkg.inquiryNote}
                </p>

                <InquiryForm
                  defaultType="package"
                  defaultItemSlug={pkg.slug}
                  defaultItemName={pkg.title}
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
      <section className="py-16 bg-sand/70 border-t border-line/70">
        <Container size="wide">
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink mb-8">
            More Inspiring Routes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <PackageCard key={item.id} pkg={item} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
