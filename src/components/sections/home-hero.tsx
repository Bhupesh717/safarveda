"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Car, Compass, MapPin, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { CalendarPicker } from "@/components/ui/calendar-picker";
import { CustomSelect, type SelectOption } from "@/components/ui/custom-select";

const REGION_OPTIONS: SelectOption[] = [
  { value: "rajasthan", label: "Rajasthan", description: "Jaipur, Udaipur, Jodhpur, Jaisalmer" },
  { value: "north-india", label: "North India", description: "Delhi, Agra, Varanasi" },
  { value: "south-india", label: "South India", description: "Kerala Backwaters, Munnar, Kochi" },
  { value: "himalayas", label: "Himalayas & Ladakh", description: "Leh, Pangong, Nubra" },
  { value: "west-india", label: "Gujarat & Goa", description: "Rann of Kutch, Gir, South Goa" },
  { value: "central-india", label: "Central India", description: "Kanha, Bandhavgarh, Ranthambore" },
  { value: "northeast-india", label: "Northeast India", description: "Meghalaya, Kaziranga" },
  { value: "east-india", label: "East India", description: "Odisha, Konark, Chilika" },
];

const TYPE_OPTIONS: SelectOption[] = [
  { value: "package", label: "Places & Packages" },
  { value: "car-rental", label: "Chauffeur Car Rental" },
];

export function HomeHero() {
  const heroRef = useRef<HTMLElement>(null);
  const router = useRouter();
  const [region, setRegion] = useState("rajasthan");
  const [travelType, setTravelType] = useState("package");
  const [travelDate, setTravelDate] = useState("");

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  const handleQuickPlan = (e: React.FormEvent) => {
    e.preventDefault();
    if (travelType === "car-rental") {
      router.push(
        `/inquiry?type=car-rental&name=${encodeURIComponent(
          `Private Chauffeur Car — ${region}`
        )}`
      );
      return;
    }
    router.push(`/destinations?region=${encodeURIComponent(region)}`);
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100svh] w-full flex flex-col justify-end overflow-hidden bg-ink pt-28 pb-10 sm:pb-14"
    >
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <Image
          src="/images/hero-india.jpg"
          alt="Taj Mahal at serene golden sunrise reflected over calm Yamuna waters"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/88 via-ink/38 to-ink/42" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/68 via-ink/20 to-transparent" />
      </motion.div>

      <motion.div
        style={{ y: textY }}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10 flex flex-col gap-10"
      >
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-ink/35 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-ivory backdrop-blur-md"
          >
            <Compass className="h-3.5 w-3.5 text-brass" />
            Private Journeys Across Incredible India · Since 2005
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-[2.95rem] sm:text-6xl lg:text-[4.85rem] font-medium leading-[1.01] text-ivory tracking-tight"
          >
            India, Unfolded{" "}
            <span className="italic font-normal text-brass">Quietly</span>{" "}
            &amp; Entirely Yours.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-base sm:text-lg text-ivory/84 max-w-xl leading-relaxed"
          >
            From Rajasthan palaces and dawn boat rides in Varanasi to Kerala backwaters
            and Ladakh passes — handcrafted private itineraries and chauffeur-driven cars,
            tailored personally through inquiry.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28 }}
            className="mt-7 flex flex-wrap items-center gap-4 text-xs text-ivory/80"
          >
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-brass" />
              No Fixed Pricing — 100% Custom Proposals
            </span>
            <span className="hidden sm:inline text-white/30">•</span>
            <span className="inline-flex items-center gap-1.5">
              <Car className="h-4 w-4 text-brass" />
              Owned Sedan, Innova &amp; Force Urbania Fleet
            </span>
          </motion.div>
        </div>

        {/* Floating Quick Explorer with Custom Select & Luxury Calendar */}
        <motion.form
          onSubmit={handleQuickPlan}
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 w-full max-w-4xl rounded-[2rem] bg-ivory/95 backdrop-blur-xl border border-white/60 p-3 sm:p-3.5 shadow-[0_24px_70px_rgba(0,0,0,0.28)]"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-stretch">
            <div className="md:col-span-4">
              <CustomSelect
                value={region}
                onChange={setRegion}
                options={REGION_OPTIONS}
                ariaLabel="Explore Region"
                leadingIcon={<MapPin className="h-4 w-4" />}
                triggerClassName="bg-white border-line/70 h-full py-3.5"
                menuClassName="md:w-[300px]"
              />
            </div>

            <div className="md:col-span-3">
              <CustomSelect
                value={travelType}
                onChange={setTravelType}
                options={TYPE_OPTIONS}
                ariaLabel="Looking For"
                leadingIcon={<Compass className="h-4 w-4 text-peacock" />}
                triggerClassName="bg-white border-line/70 h-full py-3.5"
              />
            </div>

            <div className="md:col-span-3">
              <CalendarPicker
                value={travelDate}
                onChange={setTravelDate}
                placeholder="Travel date"
                defaultMode="month"
                allowModeSwitch
                align="right"
                triggerClassName="bg-white border-line/70 h-full py-3.5"
              />
            </div>

            <div className="md:col-span-2 flex">
              <Button type="submit" size="lg" className="w-full rounded-2xl py-3.5">
                Explore
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </motion.form>
      </motion.div>
    </section>
  );
}
