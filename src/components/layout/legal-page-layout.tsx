import Link from "next/link";
import { LegalTocSidebar } from "@/components/layout/legal-toc-sidebar";
import { PageBanner } from "@/components/sections/page-banner";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

export interface LegalSection {
  id?: string;
  title: string;
  body: string[];
  bullets?: string[];
}

interface LegalPageLayoutProps {
  eyebrow: string;
  title: string;
  lastUpdated: string;
  intro: string;
  sections: LegalSection[];
  activePath: "/privacy-policy" | "/terms" | "/cancellation-policy" | "/disclaimer";
}

const LEGAL_NAV = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Cancellation Policy", href: "/cancellation-policy" },
  { label: "Disclaimer", href: "/disclaimer" },
] as const;

function slugifyTitle(title: string, idx: number): string {
  const cleaned = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return cleaned || `section-${idx + 1}`;
}

export function LegalPageLayout({
  eyebrow,
  title,
  lastUpdated,
  intro,
  sections,
  activePath,
}: LegalPageLayoutProps) {
  const normalized = sections.map((sec, idx) => ({
    ...sec,
    anchorId: sec.id ?? slugifyTitle(sec.title, idx),
  }));

  const tocItems = normalized.map((sec) => ({
    id: sec.anchorId,
    title: sec.title,
  }));

  return (
    <>
      {/* Editorial Panoramic Page Banner */}
      <PageBanner
        eyebrow={eyebrow}
        title={title}
        description={intro}
        image="/images/banners/banner-legal.jpg"
        imageAlt={`${title} — ${eyebrow}`}
        imagePosition="object-center"
      >
        <nav aria-label="Legal pages" className="flex flex-wrap items-center gap-2">
          {LEGAL_NAV.map((item) => {
            const isActive = item.href === activePath;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-semibold transition-colors border backdrop-blur-sm",
                  isActive
                    ? "bg-ivory text-ink border-ivory shadow-sm"
                    : "bg-white/10 text-ivory border-white/25 hover:bg-white/20"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </PageBanner>

      {/* Two-Column Body: Sticky TOC + Structured Cards */}
      <section className="py-12 sm:py-16 bg-ivory">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <LegalTocSidebar items={tocItems} lastUpdated={lastUpdated} />

            <div className="lg:col-span-8 space-y-6">
              {normalized.map((section, idx) => (
                <article
                  key={section.anchorId}
                  id={section.anchorId}
                  className="scroll-mt-28 rounded-3xl bg-white border border-line/90 p-6 sm:p-9 shadow-[0_8px_30px_rgba(23,20,18,0.03)]"
                >
                  <h2 className="font-serif text-2xl sm:text-[1.95rem] font-medium text-ink flex items-baseline gap-2.5 leading-snug">
                    <span className="font-sans text-lg sm:text-xl font-semibold text-peacock tabular-nums shrink-0">
                      {idx + 1}.
                    </span>
                    <span>{section.title}</span>
                  </h2>

                  <div className="mt-4 space-y-3">
                    {section.body.map((para, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-sm sm:text-[0.98rem] text-ink-soft leading-relaxed"
                      >
                        {para}
                      </p>
                    ))}
                  </div>

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-4 space-y-2.5">
                      {section.bullets.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm sm:text-[0.96rem] text-ink-soft leading-relaxed"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 rounded-full bg-terracotta shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
