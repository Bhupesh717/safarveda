"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";

export function GlobalLoader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(18);

  useEffect(() => {
    let cancelled = false;
    const mountTime = performance.now();
    const minDisplayMs = prefersReduced ? 120 : 520;
    const maxWaitMs = 3200;

    // Gentle animated progress indicator while waiting for fonts & page load
    const tick = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 92) return prev;
        return Math.min(92, prev + Math.max(2, (92 - prev) * 0.22));
      });
    }, 90);

    const finish = () => {
      if (cancelled) return;
      const elapsed = performance.now() - mountTime;
      const remaining = Math.max(0, minDisplayMs - elapsed);

      window.setTimeout(() => {
        if (cancelled) return;
        setProgress(100);
        window.setTimeout(() => {
          if (!cancelled) setVisible(false);
        }, prefersReduced ? 80 : 220);
      }, remaining);
    };

    const windowLoadPromise = new Promise<void>((resolve) => {
      if (document.readyState === "complete") {
        resolve();
        return;
      }
      window.addEventListener("load", () => resolve(), { once: true });
    });

    const fontsPromise =
      "fonts" in document ? document.fonts.ready.then(() => undefined) : Promise.resolve();

    const safetyTimeout = window.setTimeout(finish, maxWaitMs);

    Promise.all([windowLoadPromise, fontsPromise]).then(() => {
      window.clearTimeout(safetyTimeout);
      finish();
    });

    return () => {
      cancelled = true;
      window.clearInterval(tick);
      window.clearTimeout(safetyTimeout);
    };
  }, [prefersReduced]);

  // Prevent background scrolling only while loader curtain is active
  useEffect(() => {
    if (!visible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label={`Loading ${siteConfig.name}`}
          initial={{ opacity: 1 }}
          exit={
            prefersReduced
              ? { opacity: 0, transition: { duration: 0.2 } }
              : {
                  opacity: 0,
                  y: "-4%",
                  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                }
          }
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-ink text-ivory editorial-grain select-none"
        >
          {/* Ambient warm radial glow */}
          <div className="pointer-events-none absolute h-80 w-80 rounded-full bg-peacock/35 blur-3xl" />
          <div className="pointer-events-none absolute h-56 w-56 rounded-full bg-terracotta/20 blur-3xl translate-y-6" />

          <div className="relative z-10 flex flex-col items-center px-6 text-center">
            {/* Brand Logo Card */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.94, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-3xl bg-ivory/95 px-7 py-4 shadow-[0_24px_65px_rgba(0,0,0,0.35)] border border-brass/40"
            >
              <Image
                src="/logo.svg"
                alt={`${siteConfig.name} — Explore • Plan • Travel`}
                width={380}
                height={131}
                priority
                unoptimized
                className="h-20 sm:h-24 w-auto object-contain"
              />
            </motion.div>

            {/* Smooth Progress Rail */}
            <div className="mt-7 w-52 sm:w-64">
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/12">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-brass via-terracotta to-brass"
                  initial={{ width: "18%" }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                />
              </div>
              <p className="mt-3 text-[11px] tracking-[0.16em] uppercase text-ivory/55">
                Preparing your journey…
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
