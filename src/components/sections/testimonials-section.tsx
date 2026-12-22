"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { useState } from "react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Testimonial } from "@/types/travel";

export function TestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];

  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setIndex((i) => (i + 1) % testimonials.length);

  return (
    <section className="py-20 sm:py-28 bg-ivory border-t border-line/60">
      <Container size="narrow">
        <SectionHeading
          eyebrow="Guest Reflections"
          title="Stories Shared After the Journey"
          align="center"
        />

        <div className="mt-12 relative rounded-[2.5rem] bg-white border border-line/80 p-8 sm:p-12 shadow-[0_14px_45px_rgba(23,20,18,0.05)]">
          <Quote className="h-10 w-10 text-terracotta/25 mx-auto mb-6" />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="text-center"
            >
              <div className="flex items-center justify-center gap-1 mb-5">
                {Array.from({ length: current.rating }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="h-4 w-4 fill-brass text-brass"
                    aria-hidden="true"
                  />
                ))}
              </div>

              <blockquote className="font-serif text-2xl sm:text-3xl italic font-normal leading-relaxed text-ink">
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              <div className="mt-7">
                <p className="font-semibold text-sm text-ink">{current.travelerName}</p>
                <p className="text-xs text-muted mt-0.5">
                  {current.country} · {current.journey} · {current.season}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink hover:bg-sand transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-1.5 px-2">
              {testimonials.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  aria-label={`Show testimonial from ${item.travelerName}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === index ? "w-7 bg-terracotta" : "w-2 bg-line hover:bg-sand-deep"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink hover:bg-sand transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
