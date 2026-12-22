import { ArrowRight } from "lucide-react";
import { JournalCard } from "@/components/cards/journal-card";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { JournalArticle } from "@/types/travel";

export function JournalPreview({ articles }: { articles: JournalArticle[] }) {
  return (
    <section className="py-20 sm:py-28 bg-sand/65 border-t border-line/70">
      <Container size="wide">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <Reveal>
            <SectionHeading
              eyebrow="From Our Journal"
              title="Field Notes & Seasonal Guidance"
              description="Practical essays written by our local route designers, naturalists, and fleet directors to help you travel thoughtfully across India."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <ButtonLink href="/journal" variant="outline">
              Read All Articles
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </Reveal>
        </div>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.slice(0, 3).map((article) => (
            <StaggerItem key={article.id}>
              <JournalCard article={article} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Container>
    </section>
  );
}
