import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Lightbulb,
  Quote,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DestinationCard } from "@/components/cards/destination-card";
import { ArticleReadingBar } from "@/components/journal/article-reading-bar";
import { ArticleSidebar } from "@/components/journal/article-sidebar";
import { CtaBanner } from "@/components/sections/cta-banner";
import { JsonLd } from "@/components/seo/json-ld";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import {
  getDestinations,
  getJournalArticleBySlug,
  getJournalArticles,
} from "@/lib/api/services";
import { buildMetadata } from "@/lib/seo";
import { formatDateReadable } from "@/lib/utils";
import type { JournalArticle } from "@/types/travel";

export const revalidate = 3600;

export async function generateStaticParams() {
  const articles = await getJournalArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getJournalArticleBySlug(slug);
  if (!article) {
    return buildMetadata({
      title: "Article Not Found",
      description: "Requested journal story could not be found.",
      noIndex: true,
    });
  }
  return buildMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/journal/${article.slug}`,
    image: article.image,
    type: "article",
    publishedTime: article.publishedAt,
    keywords: article.tags ?? [article.category, "India travel guide"],
  });
}

function estimateWordCount(article: JournalArticle): number {
  const chunks: string[] = [article.title, article.excerpt, ...article.content];
  if (article.keyTakeaways) chunks.push(...article.keyTakeaways);
  if (article.sections) {
    for (const s of article.sections) {
      chunks.push(s.heading, ...s.paragraphs);
      if (s.bullets) chunks.push(...s.bullets);
      if (s.quote) chunks.push(s.quote);
      if (s.tip) chunks.push(s.tip);
    }
  }
  return chunks
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [article, allArticles, allDestinations] = await Promise.all([
    getJournalArticleBySlug(slug),
    getJournalArticles(),
    getDestinations(),
  ]);

  if (!article) notFound();

  const currentIdx = allArticles.findIndex((a) => a.slug === article.slug);
  const prevArticle = currentIdx > 0 ? allArticles[currentIdx - 1] : null;
  const nextArticle =
    currentIdx >= 0 && currentIdx < allArticles.length - 1
      ? allArticles[currentIdx + 1]
      : null;

  const relatedDestinations = allDestinations.filter((d) =>
    article.relatedDestinationSlugs.includes(d.slug)
  );

  const toc = (article.sections ?? []).map((s) => ({
    id: s.id,
    heading: s.heading,
  }));

  const wordCount = estimateWordCount(article);

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description: article.excerpt,
      image: `${siteConfig.url}${article.image}`,
      datePublished: article.publishedAt,
      wordCount,
      articleSection: article.category,
      keywords: article.tags?.join(", "),
      author: { "@type": "Person", name: article.author.name },
      publisher: { "@type": "Organization", name: siteConfig.name },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Journal", item: `${siteConfig.url}/journal` },
        {
          "@type": "ListItem",
          position: 3,
          name: article.title,
          item: `${siteConfig.url}/journal/${article.slug}`,
        },
      ],
    },
  ];

  return (
    <>
      <JsonLd data={schema} />
      <ArticleReadingBar />

      {/* Magazine Editorial Hero Banner */}
      <section className="relative overflow-hidden bg-ink text-ivory pt-32 pb-14 sm:pt-36 sm:pb-16 min-h-[420px] sm:min-h-[480px] flex items-end">
        <Image
          src={article.image}
          alt={article.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/94 via-ink/58 to-ink/42" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/75 via-ink/25 to-transparent" />
        <div className="pointer-events-none absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-brass/65 via-brass/25 to-transparent" />

        <Container size="wide" className="relative z-10">
          <Link
            href="/journal"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-ivory/80 hover:text-ivory mb-5"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Journal
          </Link>

          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <Badge variant="glass">{article.category}</Badge>
            <span className="inline-flex items-center gap-1.5 text-xs text-ivory/82">
              <Calendar className="h-3.5 w-3.5 text-brass" />
              {formatDateReadable(article.publishedAt)}
            </span>
            <span className="text-white/30">•</span>
            <span className="inline-flex items-center gap-1.5 text-xs text-ivory/82">
              <Clock className="h-3.5 w-3.5 text-brass" />
              {article.readingTime}
            </span>
            <span className="text-white/30">•</span>
            <span className="text-xs text-ivory/75">
              ~{wordCount.toLocaleString()} words
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.85rem] font-medium leading-[1.04] max-w-4xl text-ivory">
            {article.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-ivory/84 max-w-2xl leading-relaxed">
            {article.excerpt}
          </p>

          <div className="mt-7 flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-peacock border border-brass/50 text-ivory font-serif text-xl font-semibold">
              {article.author.name.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-semibold text-ivory">{article.author.name}</p>
              <p className="text-xs text-ivory/75">{article.author.role}</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Main 2-Column Editorial Article Layout */}
      <article className="py-12 sm:py-16 bg-ivory">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <ArticleSidebar
              toc={toc}
              title={article.title}
              readingTime={article.readingTime}
              wordCount={wordCount}
              category={article.category}
            />

            <div className="lg:col-span-8 space-y-10">
              {/* Key Takeaways Box */}
              {article.keyTakeaways && article.keyTakeaways.length > 0 && (
                <div className="rounded-3xl bg-sand/75 border border-line p-6 sm:p-8">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta mb-4">
                    Key Takeaways
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {article.keyTakeaways.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-ink-soft leading-relaxed"
                      >
                        <Check className="h-4 w-4 text-peacock shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Lead Introduction Paragraphs */}
              <div className="rounded-3xl bg-white border border-line/85 p-6 sm:p-9 shadow-[0_8px_28px_rgba(23,20,18,0.03)] space-y-5">
                {article.content.map((para, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? "text-base sm:text-[1.12rem] leading-[1.9] text-ink font-normal first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:text-terracotta first-letter:float-left first-letter:mr-2.5 first-letter:leading-[0.9]"
                        : "text-base sm:text-[1.05rem] leading-[1.88] text-ink-soft"
                    }
                  >
                    {para}
                  </p>
                ))}
              </div>

              {/* Structured Long-Form Sections */}
              {article.sections && article.sections.length > 0 && (
                <div className="space-y-8">
                  {article.sections.map((sec, idx) => (
                    <section
                      key={sec.id}
                      id={sec.id}
                      className="scroll-mt-28 rounded-3xl bg-white border border-line/85 p-6 sm:p-9 shadow-[0_8px_28px_rgba(23,20,18,0.03)] space-y-5"
                    >
                      <h2 className="font-serif text-3xl sm:text-[2.15rem] font-medium text-ink leading-[1.12] flex items-baseline gap-3">
                        <span className="font-sans text-base font-semibold text-terracotta tabular-nums shrink-0">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span>{sec.heading}</span>
                      </h2>

                      <div className="space-y-4">
                        {sec.paragraphs.map((para, pIdx) => (
                          <p
                            key={pIdx}
                            className="text-base sm:text-[1.03rem] leading-[1.88] text-ink-soft"
                          >
                            {para}
                          </p>
                        ))}
                      </div>

                      {sec.bullets && sec.bullets.length > 0 && (
                        <ul className="space-y-2.5 pt-1">
                          {sec.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-3 text-sm sm:text-[0.98rem] text-ink-soft leading-relaxed"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2.5 h-1.5 w-1.5 rounded-full bg-terracotta shrink-0"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {sec.quote && (
                        <blockquote className="my-2 rounded-2xl bg-sand/65 border-l-4 border-brass px-6 py-5 flex gap-3.5">
                          <Quote className="h-6 w-6 text-terracotta/50 shrink-0 mt-0.5" />
                          <p className="font-serif italic text-xl sm:text-2xl text-ink leading-snug">
                            {sec.quote}
                          </p>
                        </blockquote>
                      )}

                      {sec.tip && (
                        <div className="rounded-2xl bg-peacock/6 border border-peacock/20 px-5 py-4 flex items-start gap-3">
                          <Lightbulb className="h-5 w-5 text-peacock shrink-0 mt-0.5" />
                          <div>
                            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-peacock mb-1">
                              Field Note
                            </p>
                            <p className="text-sm text-ink-soft leading-relaxed">{sec.tip}</p>
                          </div>
                        </div>
                      )}
                    </section>
                  ))}
                </div>
              )}

              {/* Topic Tags */}
              {article.tags && article.tags.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted mr-1">
                    Topics:
                  </span>
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-medium text-ink-soft"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Author Card */}
              <div className="rounded-3xl bg-sand/70 border border-line p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-peacock text-ivory font-serif text-3xl font-semibold border border-brass/50">
                  {article.author.name.charAt(0)}
                </div>
                <div className="space-y-1.5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-terracotta">
                    Written By
                  </p>
                  <h3 className="font-serif text-2xl font-medium text-ink">
                    {article.author.name}
                  </h3>
                  <p className="text-xs font-medium text-peacock">{article.author.role}</p>
                  {article.author.bio && (
                    <p className="text-sm text-muted leading-relaxed pt-1">
                      {article.author.bio}
                    </p>
                  )}
                </div>
              </div>

              {/* Previous / Next Article Navigation */}
              {(prevArticle || nextArticle) && (
                <nav
                  aria-label="More journal articles"
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2"
                >
                  {prevArticle ? (
                    <Link
                      href={`/journal/${prevArticle.slug}`}
                      className="group rounded-3xl bg-white border border-line p-5 transition-all hover:border-terracotta/50 hover:shadow-md"
                    >
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted group-hover:text-terracotta">
                        <ArrowLeft className="h-3 w-3" />
                        Previous Story
                      </span>
                      <p className="mt-2 font-serif text-xl font-medium text-ink leading-snug line-clamp-2 group-hover:text-terracotta transition-colors">
                        {prevArticle.title}
                      </p>
                    </Link>
                  ) : (
                    <div />
                  )}

                  {nextArticle && (
                    <Link
                      href={`/journal/${nextArticle.slug}`}
                      className="group rounded-3xl bg-white border border-line p-5 text-left sm:text-right transition-all hover:border-terracotta/50 hover:shadow-md"
                    >
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted group-hover:text-terracotta">
                        Next Story
                        <ArrowRight className="h-3 w-3" />
                      </span>
                      <p className="mt-2 font-serif text-xl font-medium text-ink leading-snug line-clamp-2 group-hover:text-terracotta transition-colors">
                        {nextArticle.title}
                      </p>
                    </Link>
                  )}
                </nav>
              )}
            </div>
          </div>
        </Container>
      </article>

      {relatedDestinations.length > 0 && (
        <section className="py-16 bg-sand/70 border-t border-line/70">
          <Container size="wide">
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink mb-8">
              Explore Mentioned Destinations
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedDestinations.map((dest) => (
                <DestinationCard key={dest.id} destination={dest} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <CtaBanner />
    </>
  );
}
