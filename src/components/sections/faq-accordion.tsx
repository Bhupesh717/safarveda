"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { FaqItem } from "@/types/travel";

export function FaqAccordion({
  faqs,
  title = "Frequently Asked Questions",
  eyebrow = "Good To Know",
}: {
  faqs: FaqItem[];
  title?: string;
  eyebrow?: string;
}) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <section className="py-20 sm:py-24 bg-sand/50 border-t border-line/70">
      <Container size="narrow">
        <SectionHeading eyebrow={eyebrow} title={title} align="center" />

        <div className="mt-10 space-y-3">
          {faqs.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-line/90 bg-white overflow-hidden transition-shadow hover:shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                >
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-terracotta mb-1">
                      {item.category}
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-medium text-ink leading-snug">
                      {item.question}
                    </span>
                  </div>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-transform duration-300 ${
                      isOpen ? "rotate-45 bg-ink text-ivory border-ink" : "bg-ivory"
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="px-6 pb-6 text-sm leading-relaxed text-muted border-t border-line/50 pt-4">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
