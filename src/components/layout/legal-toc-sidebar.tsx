"use client";

import { ArrowRight, Calendar, FileText, Mail, Phone } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface TocItem {
  id: string;
  title: string;
}

interface LegalTocSidebarProps {
  items: TocItem[];
  lastUpdated: string;
}

export function LegalTocSidebar({ items, lastUpdated }: LegalTocSidebarProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-110px 0px -55% 0px",
        threshold: [0.1, 0.4],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  return (
    <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
      {/* On This Page / Sticky Table of Contents Card */}
      <div className="rounded-3xl bg-white border border-line/90 p-6 shadow-[0_8px_30px_rgba(23,20,18,0.04)]">
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-peacock mb-4">
          <FileText className="h-3.5 w-3.5" />
          On This Page
        </div>

        <nav aria-label="Table of contents">
          <ol className="space-y-1">
            {items.map((item, idx) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setActiveId(item.id)}
                    className={cn(
                      "flex items-start gap-2.5 rounded-xl px-3 py-2 text-sm transition-all duration-200",
                      isActive
                        ? "bg-terracotta/8 text-terracotta-dark font-semibold"
                        : "text-ink-soft hover:bg-sand/75 hover:text-ink"
                    )}
                  >
                    <span
                      className={cn(
                        "shrink-0 tabular-nums font-semibold",
                        isActive ? "text-terracotta" : "text-peacock"
                      )}
                    >
                      {idx + 1}.
                    </span>
                    <span className="leading-snug">{item.title}</span>
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="mt-5 pt-4 border-t border-line/80 flex items-center gap-2 text-xs text-muted">
          <Calendar className="h-3.5 w-3.5 text-terracotta shrink-0" />
          <span>Last updated: {lastUpdated}</span>
        </div>
      </div>

      {/* Contact / Support Card */}
      <div className="rounded-3xl bg-white border border-line/90 p-6 shadow-[0_8px_30px_rgba(23,20,18,0.04)] space-y-3">
        <h2 className="font-serif text-2xl font-medium text-ink">
          Questions about this policy?
        </h2>
        <p className="text-xs sm:text-sm text-muted leading-relaxed">
          If you have any questions regarding our legal terms, inquiries, or data practices,
          reach out directly to our Jaipur desk.
        </p>

        <div className="space-y-2 pt-1 text-xs sm:text-sm">
          <a
            href={`mailto:${siteConfig.email}`}
            className="flex items-center gap-2 font-medium text-peacock hover:text-terracotta transition-colors break-all"
          >
            <Mail className="h-4 w-4 shrink-0" />
            {siteConfig.email}
          </a>
          <a
            href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
            className="flex items-center gap-2 font-medium text-ink-soft hover:text-terracotta transition-colors"
          >
            <Phone className="h-4 w-4 shrink-0 text-terracotta" />
            {siteConfig.phone}
          </a>
        </div>

        <Link
          href="/contact"
          className="inline-flex items-center gap-1.5 pt-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink hover:text-terracotta transition-colors"
        >
          Contact Support
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </aside>
  );
}
