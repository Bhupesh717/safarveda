"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const solidHeader = scrolled || !isHome || mobileOpen;

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-300",
          solidHeader
            ? "bg-ivory/92 backdrop-blur-md border-b border-line/80 shadow-[0_6px_30px_rgba(23,20,18,0.05)] py-3"
            : "bg-gradient-to-b from-ink/60 via-ink/25 to-transparent py-5"
        )}
      >
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-10">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center group shrink-0"
            aria-label={`${siteConfig.name} Home`}
          >
            <span
              className={cn(
                "inline-flex items-center rounded-2xl transition-all duration-300",
                solidHeader
                  ? "px-0 py-0 bg-transparent"
                  : "px-3.5 py-1.5 bg-ivory/96 backdrop-blur-md shadow-md border border-white/70"
              )}
            >
              <Image
                src="/logo.svg"
                alt={`${siteConfig.name} — Explore • Plan • Travel`}
                width={320}
                height={110}
                priority
                unoptimized
                className="h-11 sm:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {siteConfig.navigation.map((item) => {
              const active =
                pathname === item.href ||
                pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative text-[13px] font-medium tracking-wide transition-colors py-1",
                    solidHeader
                      ? active
                        ? "text-terracotta"
                        : "text-ink-soft hover:text-ink"
                      : active
                      ? "text-brass"
                      : "text-ivory/90 hover:text-ivory"
                  )}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className={cn(
                        "absolute -bottom-0.5 left-0 right-0 h-[1.5px]",
                        solidHeader ? "bg-terracotta" : "bg-brass"
                      )}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
              className={cn(
                "inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-full transition-colors",
                solidHeader
                  ? "text-ink-soft hover:bg-sand"
                  : "text-ivory/90 hover:bg-white/10"
              )}
            >
              <Phone className="h-3.5 w-3.5" />
              {siteConfig.phone}
            </a>
            <ButtonLink
              href="/inquiry"
              variant={solidHeader ? "primary" : "light"}
              size="sm"
            >
              Plan Your Trip
            </ButtonLink>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className={cn(
              "inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border transition-colors",
              solidHeader
                ? "border-line text-ink hover:bg-sand"
                : "border-white/30 text-ivory bg-ink/20 backdrop-blur-md"
            )}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-ivory pt-24 pb-8 px-6 flex flex-col justify-between lg:hidden overflow-y-auto"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {siteConfig.navigation.map((item, idx) => {
                const active =
                  pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-center justify-between py-4 border-b border-line/70 font-serif text-3xl font-medium",
                        active ? "text-terracotta" : "text-ink"
                      )}
                    >
                      <span>{item.label}</span>
                      <span className="font-sans text-xs uppercase tracking-[0.2em] text-muted">
                        0{idx + 1}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="pt-8 space-y-4">
              <div onClick={() => setMobileOpen(false)}>
                <ButtonLink href="/inquiry" size="lg" className="w-full">
                  Send Custom Trip Inquiry
                </ButtonLink>
              </div>
              <div className="flex flex-col gap-1 text-sm text-muted text-center">
                <a
                  href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                  className="font-medium text-ink"
                >
                  {siteConfig.phone}
                </a>
                <span>{siteConfig.email}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
