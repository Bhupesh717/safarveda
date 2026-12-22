import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { getWhatsAppInquiryUrl } from "@/lib/utils";

const SOCIAL_LINKS = [
  {
    name: "Instagram",
    href: siteConfig.social.instagram,
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: siteConfig.social.facebook,
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M13.5 21v-8.1h2.7l.4-3.2h-3.1V7.7c0-.9.3-1.6 1.6-1.6h1.7V3.2c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.4v3.2h2.7V21h3.4z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: siteConfig.social.youtube,
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7.2C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.1V8.9l5.2 3.1-5.2 3.1z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: siteConfig.social.linkedin,
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M6.5 8.5a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6zM5 10h3v9.5H5V10zm5 0h2.9v1.3h.1c.4-.8 1.4-1.6 2.9-1.6 3.1 0 3.6 2 3.6 4.7v5.1h-3v-4.5c0-1.1 0-2.5-1.5-2.5s-1.8 1.2-1.8 2.4v4.6H10V10z" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    href: getWhatsAppInquiryUrl(
      "Hello SafarVeda, I'd love to plan a private journey across India."
    ),
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M12 2.2a9.6 9.6 0 0 0-8.3 14.4L2.4 21.6l5.2-1.3A9.6 9.6 0 1 0 12 2.2zm0 17.4a7.8 7.8 0 0 1-4-1.1l-.3-.2-3 .8.8-2.9-.2-.3A7.8 7.8 0 1 1 12 19.6zm4.3-5.8c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.1-.3.2-.5.1a6.4 6.4 0 0 1-3.1-2.7c-.2-.3 0-.4.1-.6l.4-.5c.1-.2.2-.3.2-.4 0-.2 0-.3-.1-.5l-.7-1.7c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.2-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.8 2.8 4.4 3.9.6.3 1.1.4 1.5.5.6.2 1.2.2 1.6.1.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1-.1-.1-.2-.2-.5-.3z" />
      </svg>
    ),
  },
];

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-ink text-ivory editorial-grain relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brass/50 to-transparent" />

      <Container size="wide" className="pt-16 pb-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center" aria-label={`${siteConfig.name} Home`}>
              <span className="inline-flex items-center rounded-2xl bg-ivory px-5 py-3 shadow-md">
                <Image
                  src="/logo.svg"
                  alt={`${siteConfig.name} — Explore • Plan • Travel`}
                  width={340}
                  height={117}
                  unoptimized
                  className="h-11 sm:h-14 w-auto object-contain"
                />
              </span>
            </Link>
            <p className="text-[11px] uppercase tracking-[0.24em] text-brass">
              Est. {siteConfig.foundedYear} · Jaipur, India
            </p>
            <p className="text-sm leading-relaxed text-ivory/72 max-w-sm">
              Private, inquiry-led journeys across every region of India — combining curated
              heritage stays, licensed storytellers, and our own chauffeur-driven fleet with
              zero hidden markups.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-brass/30 bg-white/5 px-3.5 py-1.5 text-xs text-ivory/85">
              <ShieldCheck className="h-4 w-4 text-brass shrink-0" />
              Ministry of Tourism Inspired Standards · Private Fleet
            </div>

          </div>

          {/* Explore Regions */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-brass">
              Regions
            </h3>
            <ul className="space-y-2.5 text-sm text-ivory/75">
              {[
                { label: "Rajasthan", href: "/destinations?region=rajasthan" },
                { label: "North India", href: "/destinations?region=north-india" },
                { label: "South India", href: "/destinations?region=south-india" },
                { label: "Himalayas & Ladakh", href: "/destinations?region=himalayas" },
                { label: "West & Gujarat", href: "/destinations?region=west-india" },
                { label: "Northeast India", href: "/destinations?region=northeast-india" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-ivory transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore Site */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-brass">
              Journeys & Fleet
            </h3>
            <ul className="space-y-2.5 text-sm text-ivory/75">
              {[
                { label: "All Tour Packages", href: "/packages" },
                { label: "Golden Triangle Tour", href: "/packages/classic-golden-triangle-private-tour" },
                { label: "Chauffeur Car Rental", href: "/car-rental" },
                { label: "Travel Journal", href: "/journal" },
                { label: "About SafarVeda", href: "/about" },
                { label: "Plan Custom Trip (Inquiry)", href: "/inquiry" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-ivory transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-brass">
              Jaipur Desk
            </h3>
            <ul className="space-y-3 text-sm text-ivory/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-brass mt-0.5 shrink-0" />
                <span>
                  {siteConfig.address.street}, {siteConfig.address.city},{" "}
                  {siteConfig.address.state} {siteConfig.address.postalCode}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-brass shrink-0" />
                <a
                  href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                  className="hover:text-ivory transition-colors"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-brass shrink-0" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-ivory transition-colors break-all"
                >
                  {siteConfig.email}
                </a>
              </li>
            </ul>

            {/* Social Media Icons */}
            <div className="flex items-center gap-2.5 pt-1">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow ${siteConfig.name} on ${item.name}`}
                  title={item.name}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-ivory/80 transition-all duration-300 hover:border-brass hover:bg-brass hover:text-ink hover:-translate-y-0.5"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/55">
          <p>
            © {currentYear} {siteConfig.legalName}. All rights reserved.
          </p>
          <nav
            aria-label="Legal links"
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2"
          >
            <Link href="/privacy-policy" className="hover:text-ivory transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-ivory transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/cancellation-policy" className="hover:text-ivory transition-colors">
              Cancellation Policy
            </Link>
            <Link href="/disclaimer" className="hover:text-ivory transition-colors">
              Disclaimer
            </Link>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
