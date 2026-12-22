import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { InquiryForm } from "@/components/forms/inquiry-form";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { PageBanner } from "@/components/sections/page-banner";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { getHomeContent } from "@/lib/api/services";
import { buildMetadata } from "@/lib/seo";
import { getWhatsAppInquiryUrl } from "@/lib/utils";

export const revalidate = 3600;

export const metadata = buildMetadata({
  title: "Contact SafarVeda — Jaipur Travel Desk & Support",
  description:
    "Connect with our Jaipur-based India travel specialists by phone, WhatsApp, email, or inquiry form to start planning your private tour or chauffeur car rental.",
  path: "/contact",
});

export default async function ContactPage() {
  const homeContent = await getHomeContent();

  return (
    <>
      <PageBanner
        eyebrow="Get In Touch"
        title="Speak With Our Jaipur Journey Desk"
        description="Have a question about routes, best seasons, private cars, or custom group logistics? Reach out directly or send us a brief note below."
        image="/images/banners/banner-contact.jpg"
        imageAlt="Evening lamps glowing along sacred sandstone ghats of Varanasi"
        imagePosition="object-center"
      />

      <section className="py-14 sm:py-20 bg-ivory">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              {[
                {
                  icon: MapPin,
                  title: "Head Office (Jaipur)",
                  detail: `${siteConfig.address.street}, ${siteConfig.address.city}, ${siteConfig.address.state} ${siteConfig.address.postalCode}, ${siteConfig.address.country}`,
                },
                {
                  icon: Phone,
                  title: "Phone Desk",
                  detail: siteConfig.phone,
                  href: `tel:${siteConfig.phone.replace(/\s+/g, "")}`,
                },
                {
                  icon: Mail,
                  title: "Email Inquiries",
                  detail: siteConfig.email,
                  href: `mailto:${siteConfig.email}`,
                },
                {
                  icon: Clock,
                  title: "Response Hours",
                  detail: "Monday – Sunday · 9:00 AM to 8:00 PM IST (24/7 support for active guests)",
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-3xl bg-white border border-line p-5 flex items-start gap-4"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sand text-terracotta">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                        {card.title}
                      </p>
                      {card.href ? (
                        <a
                          href={card.href}
                          className="block mt-1 text-base font-medium text-ink hover:text-terracotta transition-colors break-all"
                        >
                          {card.detail}
                        </a>
                      ) : (
                        <p className="mt-1 text-sm text-ink-soft leading-relaxed">
                          {card.detail}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}

              <a
                href={getWhatsAppInquiryUrl(
                  "Hello SafarVeda, I'd like to discuss a custom trip across India."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-3xl bg-peacock text-ivory px-6 py-4 text-sm font-semibold hover:bg-peacock-dark transition-colors shadow-sm"
              >
                <MessageCircle className="h-4.5 w-4.5" />
                Start a WhatsApp Conversation
              </a>
            </div>

            <div className="lg:col-span-7 rounded-[2.2rem] bg-white border border-line p-6 sm:p-10 shadow-[0_14px_45px_rgba(23,20,18,0.05)]">
              <h2 className="font-serif text-3xl font-medium text-ink mb-2">
                Send Us a Message
              </h2>
              <p className="text-sm text-muted mb-6">
                Share your ideas and our specialists will reply with practical guidance and a
                tailored itinerary outline.
              </p>
              <InquiryForm defaultType="custom" />
            </div>
          </div>
        </Container>
      </section>

      <FaqAccordion faqs={homeContent.faqs} />
    </>
  );
}
