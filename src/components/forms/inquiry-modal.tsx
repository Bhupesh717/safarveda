"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect } from "react";
import { InquiryForm } from "@/components/forms/inquiry-form";
import type { InquiryType } from "@/types/travel";

interface InquiryModalProps {
  open: boolean;
  onClose: () => void;
  type: InquiryType;
  itemSlug?: string;
  itemName?: string;
  title?: string;
  subtitle?: string;
}

export function InquiryModal({
  open,
  onClose,
  type,
  itemSlug,
  itemName,
  title = "Send an Inquiry",
  subtitle = "Share your travel dates and preferences — our specialists will respond with a tailored plan (no fixed pricing online).",
}: InquiryModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-ivory p-6 sm:p-8 shadow-2xl border border-line"
          >
            <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-line">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta">
                  Bespoke Inquiry
                </p>
                <h2
                  id="inquiry-modal-title"
                  className="font-serif text-3xl font-medium text-ink mt-1"
                >
                  {title}
                </h2>
                <p className="text-sm text-muted mt-1">{subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close inquiry modal"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-white text-ink hover:bg-sand transition-colors cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <InquiryForm
              defaultType={type}
              defaultItemSlug={itemSlug}
              defaultItemName={itemName}
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
