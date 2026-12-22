import { Compass, Eye, HeartHandshake, Leaf, ShieldCheck, Sparkles, Target } from "lucide-react";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const CORE_VALUES = [
  {
    icon: Compass,
    title: "Unhurried Craftsmanship",
    description:
      "Every route honors light, distance, and rest — replacing rushed checklists with meaningful stays.",
  },
  {
    icon: HeartHandshake,
    title: "Warm Human Hospitality",
    description:
      "Real local specialists in Jaipur who listen first and tailor every stay, guide, and transfer around you.",
  },
  {
    icon: ShieldCheck,
    title: "Safety & Fleet Integrity",
    description:
      "Privately maintained vehicles, vetted veteran chauffeurs, and 24/7 concierge care across India.",
  },
  {
    icon: Leaf,
    title: "Responsible India Travel",
    description:
      "Championing family-run heritage havelis, ethical wildlife tracking, and direct artisan livelihoods.",
  },
];

export function MissionVisionSection({
  surface = "ivory",
}: {
  surface?: "ivory" | "sand";
}) {
  return (
    <section
      id="mission-vision"
      className={
        surface === "sand"
          ? "py-20 sm:py-28 bg-sand/70 border-y border-line/70"
          : "py-20 sm:py-28 bg-ivory border-t border-line/60"
      }
    >
      <Container size="wide">
        <Reveal className="mb-12">
          <SectionHeading
            eyebrow="Purpose & Direction"
            title="Our Mission & Vision"
            description="Everything we design — from quiet backwater mornings to multi-week royal circuits — is anchored in how we believe India deserves to be experienced."
            align="center"
          />
        </Reveal>

        {/* Mission & Vision Twin Feature Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          <Reveal>
            <article className="relative h-full overflow-hidden rounded-[2.2rem] bg-peacock text-ivory p-8 sm:p-10 editorial-grain shadow-[0_18px_48px_rgba(22,78,84,0.16)] flex flex-col justify-between">
              <div className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-brass/18 blur-3xl" />

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-brass mb-6">
                  <Target className="h-3.5 w-3.5" />
                  Our Mission
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl font-medium leading-[1.12]">
                  Make private travel across India effortless, deeply personal, and genuinely respectful.
                </h3>

                <p className="mt-5 text-sm sm:text-[0.98rem] leading-relaxed text-ivory/82">
                  We bridge two worlds seamlessly: the warmth of local Indian hosts, artisans,
                  and heritage storytellers — and the calm reliability of an owned
                  chauffeur-driven fleet, transparent inquiry-first guidance, and thoughtful
                  day-to-day coordination.
                </p>
              </div>

              <div className="relative z-10 mt-8 pt-6 border-t border-white/15 flex items-center gap-2 text-xs text-brass">
                <Sparkles className="h-4 w-4 shrink-0" />
                <span>Every itinerary begins with a conversation, never a rigid price tag.</span>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.1}>
            <article className="relative h-full overflow-hidden rounded-[2.2rem] bg-white border border-line p-8 sm:p-10 shadow-[0_14px_42px_rgba(23,20,18,0.05)] flex flex-col justify-between">
              <div className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-terracotta/10 blur-3xl" />

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-terracotta/25 bg-terracotta/8 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta mb-6">
                  <Eye className="h-3.5 w-3.5" />
                  Our Vision
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl font-medium leading-[1.12] text-ink">
                  To be India&rsquo;s most trusted name for slow, soulful, and enduring private journeys.
                </h3>

                <p className="mt-5 text-sm sm:text-[0.98rem] leading-relaxed text-muted">
                  From the snow passes of Ladakh and royal sandstone forts of Rajasthan to
                  quiet emerald lagoons in Kerala and unexplored hills of the Northeast, we
                  envision travel that leaves travelers enriched — and local communities,
                  crafts, and wildlife thriving for generations.
                </p>
              </div>

              <div className="relative z-10 mt-8 pt-6 border-t border-line flex items-center gap-2 text-xs text-peacock font-medium">
                <Compass className="h-4 w-4 shrink-0" />
                <span>All 28 states &amp; union regions — curated with care since 2005.</span>
              </div>
            </article>
          </Reveal>
        </div>

        {/* Core Values Row */}
        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CORE_VALUES.map((val) => {
            const Icon = val.icon;
            return (
              <StaggerItem key={val.title}>
                <div className="h-full rounded-3xl bg-white/90 border border-line/85 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sand text-terracotta mb-4">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h4 className="font-serif text-2xl font-medium text-ink leading-snug">
                    {val.title}
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-muted leading-relaxed">
                    {val.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </Container>
    </section>
  );
}
