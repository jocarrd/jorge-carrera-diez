import { BookingCard } from "@/components/contact/BookingCard";
import { BookingLink } from "@/components/contact/BookingLink";
import { JsonLd } from "@/components/JsonLd";
import { ProductionStrip } from "@/components/services/ProductionStrip";
import { SituationsSection } from "@/components/home/SituationsSection";
import {
  ButtonLink,
  Container,
  PageHero,
  Section,
  SectionHeader,
} from "@/components/ui";
import { getCopy } from "@/content";
import type { Locale } from "@/i18n/config";
import { routePath } from "@/i18n/routes";
import { servicesPageJsonLd } from "@/lib/seo";

export function ServicesView({ locale }: { locale: Locale }) {
  const page = getCopy(locale).pages.services;
  const contact = getCopy(locale).pages.contact;

  return (
    <main>
      <JsonLd data={servicesPageJsonLd(locale)} />

      <PageHero
        label={page.eyebrow}
        title={page.heading}
        lead={page.lead}
        actions={
          <>
            <BookingLink
              source="services-hero"
              label={page.ctaCall}
              newTabLabel={getCopy(locale).booking.newTab}
            />
            <ButtonLink
              href={routePath(locale, "projects")}
              variant="secondary"
              tone="dark"
            >
              {page.ctaCase}
            </ButtonLink>
          </>
        }
      />

      <SituationsSection locale={locale} className="section-band" />

      <Section>
        <SectionHeader
          title={page.productionTitle}
          text={page.productionText}
        />
        <ProductionStrip
          locale={locale}
          items={page.production}
          linkLabel={page.productionLink}
        />
      </Section>

      <Section className="section-band">
        <div className="svc-review">
          <div>
            <h3 className="svc-review-title">{contact.review.title}</h3>
            <p className="svc-review-text">{contact.review.text}</p>
          </div>
          <BookingLink
            source="services-review"
            label={contact.review.cta}
            newTabLabel={getCopy(locale).booking.newTab}
            variant="secondary"
          />
        </div>
      </Section>

      <section id="llamada" className="closing scroll-mt-20">
        <Container>
          <div className="closing-grid">
            <h2 className="closing-title">{page.formTitle}</h2>
            <BookingCard locale={locale} />
          </div>
        </Container>
      </section>
    </main>
  );
}
