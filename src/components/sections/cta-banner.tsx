import { ArrowRight, Car, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getWhatsAppInquiryUrl } from "@/lib/utils";

export function CtaBanner() {
  return (
    <section className="py-20 sm:py-24 bg-ivory">
      <Container size="wide">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-ink text-ivory p-8 sm:p-14 lg:p-16 editorial-grain">
            <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-terracotta/25 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-peacock/40 blur-3xl" />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
              <div className="max-w-2xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brass mb-3">
                  Begin With A Conversation
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.06]">
                  Ready to Design Your Private Journey Across India?
                </h2>
                <p className="mt-4 text-sm sm:text-base text-ivory/78 leading-relaxed max-w-xl">
                  Whether you are dreaming of Rajasthan palaces, Kerala backwaters, Himalayan
                  lakes, or simply a dependable chauffeur-driven vehicle — send us an inquiry
                  and receive a personalized proposal within hours.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <ButtonLink href="/inquiry" size="lg" variant="light">
                  Plan Your Trip
                  <ArrowRight className="h-4 w-4" />
                </ButtonLink>
                <ButtonLink href="/car-rental" size="lg" variant="outline" className="border-white/30 text-ivory hover:bg-white/10 hover:border-white">
                  <Car className="h-4 w-4" />
                  Rent a Chauffeur Car
                </ButtonLink>
                <a
                  href={getWhatsAppInquiryUrl(
                    "Hello SafarVeda, I'd love to inquire about a private India itinerary."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-brass/50 px-5 py-3.5 text-sm font-medium text-brass hover:bg-brass hover:text-ink transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Desk
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
