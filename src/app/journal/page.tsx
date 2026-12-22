import { JournalBrowser } from "@/components/journal/journal-browser";
import { CtaBanner } from "@/components/sections/cta-banner";
import { PageBanner } from "@/components/sections/page-banner";
import { Container } from "@/components/ui/container";
import { getJournalArticles } from "@/lib/api/services";
import { buildMetadata } from "@/lib/seo";

export const revalidate = 3600;

export const metadata = buildMetadata({
  title: "Travel Journal — India Guides, Seasons, Wildlife & Road Trips",
  description:
    "Editorial travel guides written by SafarVeda route designers, wildlife naturalists, and fleet experts covering India's seasons, safaris, heritage cities, and private road touring.",
  path: "/journal",
});

export default async function JournalPage() {
  const articles = await getJournalArticles();

  return (
    <>
      <PageBanner
        eyebrow="Editorial Journal"
        title="Notes From the Road Across India"
        description="Honest seasonal advice, slow-travel planning principles, wildlife etiquette, and vehicle guides curated from twenty years of private touring."
        image="/images/banners/banner-journal.jpg"
        imageAlt="Sunset view through carved sandstone jharokha archway in Rajasthan"
        imagePosition="object-center"
      />

      <section className="py-12 sm:py-16 bg-ivory">
        <Container size="wide">
          <JournalBrowser articles={articles} />
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
