"use client";

import {
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  Link2,
  MessageCircle,
  Share2,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { buildInquiryHref, cn, getWhatsAppInquiryUrl } from "@/lib/utils";

interface TocItem {
  id: string;
  heading: string;
}

interface ArticleSidebarProps {
  toc: TocItem[];
  title: string;
  readingTime: string;
  wordCount: number;
  category: string;
}

export function ArticleSidebar({
  toc,
  title,
  readingTime,
  wordCount,
  category,
}: ArticleSidebarProps) {
  const [activeId, setActiveId] = useState<string>(toc[0]?.id ?? "");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const els = toc
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-110px 0px -55% 0px", threshold: [0.1, 0.4] }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [toc]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked silently
    }
  };

  return (
    <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
      {/* Sticky Table of Contents */}
      {toc.length > 0 && (
        <div className="rounded-3xl bg-white border border-line/90 p-6 shadow-[0_8px_30px_rgba(23,20,18,0.04)]">
          <div className="flex items-center justify-between gap-2 mb-4">
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-peacock">
              <BookOpen className="h-3.5 w-3.5" />
              In This Story
            </span>
            <span className="text-[11px] text-muted">{readingTime}</span>
          </div>

          <nav aria-label="Article table of contents">
            <ol className="space-y-1">
              {toc.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setActiveId(item.id)}
                      className={cn(
                        "flex items-start gap-2.5 rounded-xl px-3 py-2 text-[13px] transition-all duration-200",
                        isActive
                          ? "bg-terracotta/10 text-terracotta-dark font-semibold"
                          : "text-ink-soft hover:bg-sand/75 hover:text-ink"
                      )}
                    >
                      <span
                        className={cn(
                          "shrink-0 tabular-nums font-semibold",
                          isActive ? "text-terracotta" : "text-peacock"
                        )}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="leading-snug">{item.heading}</span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>

          <div className="mt-5 pt-4 border-t border-line/80 flex items-center justify-between text-xs text-muted">
            <span>{category}</span>
            <span className="tabular-nums font-medium text-ink-soft">
              ~{wordCount.toLocaleString()} words
            </span>
          </div>
        </div>
      )}

      {/* Share Story Card */}
      <div className="rounded-3xl bg-white border border-line/90 p-5 shadow-[0_8px_30px_rgba(23,20,18,0.03)]">
        <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted mb-3">
          <Share2 className="h-3.5 w-3.5 text-terracotta" />
          Share This Guide
        </p>
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-line bg-ivory px-3 py-2.5 text-xs font-semibold text-ink hover:bg-sand transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-peacock" />
                Copied!
              </>
            ) : (
              <>
                <Link2 className="h-3.5 w-3.5" />
                Copy Link
              </>
            )}
          </button>

          <a
            href={getWhatsAppInquiryUrl(`Thought you'd enjoy this India travel guide: "${title}"`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-peacock px-3 py-2.5 text-xs font-semibold text-ivory hover:bg-peacock-dark transition-colors"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            WhatsApp
          </a>
        </div>
      </div>

      {/* Tailored Inquiry Prompt */}
      <div className="relative overflow-hidden rounded-3xl bg-peacock text-ivory p-6 editorial-grain shadow-[0_14px_38px_rgba(22,78,84,0.16)]">
        <div className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-brass/20 blur-2xl" />
        <div className="relative z-10 space-y-3">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-brass">
            <Compass className="h-3.5 w-3.5" />
            Inspired To Travel?
          </span>
          <h3 className="font-serif text-2xl font-medium leading-snug">
            Turn this guide into your private India route
          </h3>
          <p className="text-xs text-ivory/78 leading-relaxed">
            Share your dates and interests — our Jaipur specialists respond with a bespoke
            itinerary and chauffeur plan (no fixed online pricing).
          </p>
          <Link
            href={buildInquiryHref({ type: "custom", name: title })}
            className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-ivory px-4 py-2 text-xs font-semibold text-ink hover:bg-sand transition-colors"
          >
            Plan This Journey
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </aside>
  );
}
