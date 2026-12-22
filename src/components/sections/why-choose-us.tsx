import { Award, Compass, HeartHandshake, MapPin } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { TrustStat } from "@/types/travel";

const PILLARS = [
  {
    icon: Compass,
    title: "Built Around Your Rhythm",
    description:
      "Sunrise monuments, unhurried lunches, and boutique heritage stays — never rushed coach checklists.",
  },
  {
    icon: MapPin,
    title: "Deep Local Roots Across India",
    description:
      "Headquartered in Jaipur with trusted historians, naturalists, and ground partners spanning all 28 states.",
  },
  {
    icon: Award,
    title: "Private Owned Fleet Standards",
    description:
      "In-house maintenance, spotless cabins, and courteous chauffeurs who elevate every highway hour.",
  },
  {
    icon: HeartHandshake,
    title: "Inquiry-First Transparency",
    description:
      "Zero automated upsells or rigid online pricing. Every itinerary starts with a thoughtful human conversation.",
  },
];

export function WhyChooseUs({ stats }: { stats: TrustStat[] }) {
  return (
    <section className="py-20 sm:py-28 bg-ivory overflow-hidden">
      <Container size="wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Photo Collage */}
          <Reveal className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2.2rem] bg-sand shadow-[0_24px_60px_rgba(23,20,18,0.1)]">
              <Image
                src="/images/about-hospitality.jpg"
                alt="Warm lantern-lit sandstone heritage palace courtyard in Rajasthan"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-6 -right-4 sm:right-6 rounded-3xl bg-white p-5 shadow-xl border border-line max-w-[240px]">
              <p className="font-serif text-4xl font-semibold text-terracotta leading-none">
                20+ Years
              </p>
              <p className="mt-1.5 text-xs text-muted leading-snug">
                Designing calm, privately chauffeured journeys for families, couples &amp; explorers.
              </p>
            </div>
          </Reveal>

          {/* Content Column */}
          <div className="lg:col-span-7 space-y-8 pt-6 lg:pt-0">
            <Reveal>
              <SectionHeading
                eyebrow="Why Choose Us"
                title="Why Discerning Travelers Choose SafarVeda"
                description="Great Indian travel isn't about seeing everything at breakneck speed — it's about arriving smoothly, meeting genuine artisans, and having a caring local team behind every mile."
              />
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <Reveal key={pillar.title} delay={0.05 * idx}>
                    <div className="h-full rounded-3xl bg-sand/65 border border-line/80 p-6 transition-colors hover:bg-white">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-peacock/10 text-peacock mb-4">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-serif text-2xl font-medium text-ink">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm text-muted leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={0.2}>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 pt-6 border-t border-line">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-serif text-3xl sm:text-4xl font-semibold text-ink">
                      {stat.value}
                    </p>
                    <p className="text-xs font-medium text-muted mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
              <div className="mt-7">
                <ButtonLink href="/about" variant="outline">
                  Read Our Story
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
