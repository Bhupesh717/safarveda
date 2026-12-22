"use client";

import { useState } from "react";
import { JournalCard } from "@/components/cards/journal-card";
import type { JournalArticle } from "@/types/travel";

const CATEGORIES: Array<JournalArticle["category"] | "all"> = [
  "all",
  "Planning Guide",
  "Wildlife",
  "Road Trips",
  "Culture & Festivals",
];

export function JournalBrowser({ articles }: { articles: JournalArticle[] }) {
  const [category, setCategory] = useState<JournalArticle["category"] | "all">("all");
  const filtered =
    category === "all"
      ? articles
      : articles.filter((a) => a.category === category);

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              category === cat
                ? "bg-ink text-ivory"
                : "bg-white border border-line text-ink-soft hover:bg-sand"
            }`}
          >
            {cat === "all" ? "All Stories" : cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((article) => (
          <JournalCard key={article.id} article={article} />
        ))}
      </div>
    </div>
  );
}
