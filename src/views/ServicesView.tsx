import Link from "next/link";
import { ContactForm } from "@/components/contact/ContactForm";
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
import { getCopy, site } from "@/content";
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
            <ButtonLink href="#llamada">{page.ctaCall}</ButtonLink>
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

      <SituationsSection
        locale={locale}
        className="section-band"
        footer={
          <p className="svc-note">
            {contact.seoNote}{" "}
            <Link href={routePath(locale, "seoService")} className="area-link">
              {page.caseLink}
              <span aria-hidden className="ml-1">
                &rsaquo;
              </span>
            </Link>
          </p>
        }
      />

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
          <ButtonLink href="#llamada" variant="secondary">
            {contact.review.cta}
          </ButtonLink>
        </div>
      </Section>

      <section id="llamada" className="svc-contact on-dark scroll-mt-20">
        <Container>
          <div className="svc-contact-grid">
            <div>
              <SectionHeader title={page.formTitle} text={page.formText} />
              <p className="field-note mt-6">
                {page.form.emailAlt}{" "}
                <a className="area-link mt-0" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </p>
            </div>
            <div className="svc-contact-card">
              <ContactForm locale={locale} />
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
