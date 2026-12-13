import { BookingCard } from "@/components/contact/BookingCard";
import { BookingLink } from "@/components/contact/BookingLink";
import { JsonLd } from "@/components/JsonLd";
import { ProductionStrip } from "@/components/services/ProductionStrip";
import { SituationsSection } from "@/components/home/SituationsSection";
import { ServiceStats } from "@/components/services/ServiceStats";
import {
  ButtonLink,
  Container,
  PageHero,
  RevealChildren,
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
              href={routePath(locale, "snowySeo")}
              variant="secondary"
              tone="dark"
            >
              {page.ctaCase}
            </ButtonLink>
          </>
        }
      >
        <ServiceStats locale={locale} />
      </PageHero>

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
        <SectionHeader title={contact.stepsTitle} text={contact.stepsText} />
        <RevealChildren as="ol" className="svc-steps">
          {contact.steps.map((step) => (
            <li key={step.title} className="svc-step">
              <span aria-hidden className="svc-step-dot" />
              <h3 className="svc-step-title">{step.title}</h3>
              <p className="svc-step-text">{step.text}</p>
            </li>
          ))}
        </RevealChildren>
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

      <section id="llamada" className="svc-contact on-dark scroll-mt-20">
        <Container>
          <div className="svc-contact-grid">
            <div>
              <SectionHeader title={page.formTitle} text={page.formText} />
            </div>
            <div className="svc-contact-card">
              <BookingCard locale={locale} />
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
