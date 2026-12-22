import { Award, Car, Compass, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { CtaBanner } from "@/components/sections/cta-banner";
import { MissionVisionSection } from "@/components/sections/mission-vision";
import { PageBanner } from "@/components/sections/page-banner";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/config/site";
import { getHomeContent } from "@/lib/api/services";
import { buildMetadata } from "@/lib/seo";

export const revalidate = 3600;

export const metadata = buildMetadata({
  title: "About SafarVeda — Private India Travel Specialists Since 2005",
  description:
    "Learn how SafarVeda crafts serene, private journeys across India from our Jaipur headquarters — backed by an owned chauffeur fleet and inquiry-first hospitality.",
  path: "/about",
});

export default async function AboutPage() {
  const homeContent = await getHomeContent();

  return (
    <>
      <PageBanner
        eyebrow={`Our Story · Est. ${siteConfig.foundedYear}`}
        title="About SafarVeda"
        description="Two decades of calm, privately chauffeured India travel — rooted in Jaipur hospitality, local storytellers, and an owned fleet across all 28 states."
        image="/images/banners/banner-about.jpg"
        imageAlt="Lantern-lit sandstone heritage palace courtyard in Rajasthan"
        imagePosition="object-center"
      />

      <section className="py-16 sm:py-20 bg-sand/65 border-b border-line/70">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <SectionHeading
                eyebrow="Jaipur Heritage Roots"
                title="Hospitality Shaped by Two Decades on Indian Roads"
                description="Born in Jaipur, SafarVeda began with one simple belief: travelers deserve to experience India's depth without rushed tour buses, opaque commissions, or impersonal scripts."
              />
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                Over twenty years, we have built direct relationships with heritage havelis,
                boutique eco-lodges, conservation naturalists, and multi-generational artisan
                families spanning Rajasthan, the Golden Triangle, Kerala, Ladakh, Gujarat,
                Central India, Odisha, and the Northeast.
              </p>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                Just as importantly, we operate our own chauffeur-driven vehicle fleet so
                every highway hour feels safe, spotless, and deeply restorative.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2.2rem] bg-sand shadow-xl">
                <Image
                  src="/images/about-hospitality.jpg"
                  alt="Lantern-lit sandstone courtyard hospitality in Rajasthan"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20 bg-ivory">
        <Container size="wide">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {homeContent.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-3xl bg-white border border-line p-6 text-center"
              >
                <p className="font-serif text-5xl font-semibold text-terracotta">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-semibold text-ink">{stat.label}</p>
                <p className="mt-1 text-xs text-muted">{stat.detail}</p>
              </div>
            ))}
          </div>

          <SectionHeading
            eyebrow="Our Commitments"
            title="Built For Calm, Trustworthy Travel"
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Compass,
                title: "Human-First Planning",
                text: "Every inquiry is read personally by a specialist — no copy-paste templates or instant algorithmic upsells.",
              },
              {
                icon: Car,
                title: "Maintained Fleet",
                text: "Dedicated inspection logs, clean cabins, and respectful chauffeurs who understand highway safety.",
              },
              {
                icon: ShieldCheck,
                title: "Recognized Standards",
                text: "Guided by Ministry of Tourism inspired hospitality benchmarks and transparent inquiry proposals.",
              },
              {
                icon: Award,
                title: "Supporting Artisans",
                text: "Direct visits to weavers, miniature painters, and rural conservation stewards across every state.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl bg-sand/65 border border-line p-6 space-y-3"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-peacock text-ivory">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-serif text-2xl font-medium text-ink">{item.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{item.text}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <MissionVisionSection surface="ivory" />

      <WhyChooseUs stats={homeContent.stats} />

      <CtaBanner />
    </>
  );
}
