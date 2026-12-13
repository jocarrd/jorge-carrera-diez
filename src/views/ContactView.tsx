import Image from "next/image";
import { BookingLink } from "@/components/contact/BookingLink";
import { JsonLd } from "@/components/JsonLd";
import {
  ButtonLink,
  Container,
  CopyEmail,
  Section,
  SectionHeader,
} from "@/components/ui";
import { getCopy, site } from "@/content";
import type { Locale } from "@/i18n/config";
import { routePath } from "@/i18n/routes";
import { contactPageJsonLd } from "@/lib/seo";

export function ContactView({ locale }: { locale: Locale }) {
  const content = getCopy(locale);
  const copy = content.pages.contact;
  const links = [
    { label: "LinkedIn", href: site.linkedin },
    { label: "GitHub", href: site.github },
    { label: "X", href: site.x },
  ];

  return (
    <main>
      <JsonLd data={contactPageJsonLd(locale)} />

      <section className="contact-ed on-dark">
        <Container>
          <h1 className="page-hero-title rise rise-2">{copy.title}</h1>

          <div className="contact-ed-grid rise rise-3">
            <div>
              <p className="contact-ed-lead">{copy.lead}</p>
              <p className="contact-ed-detail">{copy.detail}</p>
              <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                <BookingLink
                  source="contact"
                  label={content.booking.pickTime}
                  newTabLabel={content.booking.newTab}
                />
                <CopyEmail email={site.email} label={copy.emailLabel} />
              </div>
              <ul className="cta-ed-links">
                {links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} target="_blank" rel="noreferrer">
                      {link.label}
                      <span aria-hidden>↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <Image
              src="/images/jorge-recorte.webp"
              alt="Jorge Carrera Diez"
              width={1032}
              height={1248}
              priority
              sizes="(min-width: 1024px) 28rem, 80vw"
              className="contact-ed-photo"
            />
          </div>
        </Container>
      </section>

      <Section>
        <SectionHeader title={copy.stepsTitle} text={copy.stepsText} />
        <dl className="call-facts">
          {content.booking.facts.map((fact) => (
            <div key={fact.title}>
              <dt>{fact.title}</dt>
              <dd>{fact.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section className="section-band">
        <SectionHeader
          label={content.sectionLabels.work}
          title={copy.servicesCtaTitle}
          text={copy.servicesCtaText}
        />
        <div className="mt-8">
          <ButtonLink href={routePath(locale, "services")}>
            {copy.servicesCtaButton}
          </ButtonLink>
        </div>
      </Section>
    </main>
  );
}
