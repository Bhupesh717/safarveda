import { ArrowUpRight, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { formatDateReadable } from "@/lib/utils";
import type { JournalArticle } from "@/types/travel";

export function JournalCard({ article }: { article: JournalArticle }) {
  return (
    <Link
      href={`/journal/${article.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl bg-white border border-line/80 shadow-[0_6px_26px_rgba(23,20,18,0.03)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_16px_42px_rgba(23,20,18,0.08)]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
        <Image
          src={article.image}
          alt={article.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
        />
        <div className="absolute top-4 left-4">
          <Badge variant="glass">{article.category}</Badge>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center gap-3 text-[11px] text-muted mb-2.5">
          <span>{formatDateReadable(article.publishedAt)}</span>
          <span>•</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {article.readingTime}
          </span>
        </div>

        <h3 className="font-serif text-2xl font-medium text-ink leading-snug group-hover:text-terracotta transition-colors">
          {article.title}
        </h3>

        <p className="mt-2.5 text-sm text-muted leading-relaxed line-clamp-2">
          {article.excerpt}
        </p>

        <div className="mt-auto pt-5 flex items-center justify-between text-xs font-semibold text-ink-soft">
          <span>{article.author.name}</span>
          <span className="inline-flex items-center gap-1 text-terracotta">
            Read Story
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
