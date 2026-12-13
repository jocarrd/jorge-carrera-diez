import Image from "next/image";
import { CaseCta, CaseHero, CaseShot } from "@/components/case";
import {
  ButtonLink,
  DeviceFrame,
  Section,
  SectionHeader,
} from "@/components/ui";
import { BookToWeb } from "@/components/projects/BookToWeb";
import { getCopy, site } from "@/content";
import type { Locale } from "@/i18n/config";

const TINT = "#3c63c9";

export function VcrView({ locale }: { locale: Locale }) {
  const copy = getCopy(locale).pages.vcr;
  const [scorecard, comparison, matrix] = copy.tools.items;

  return (
    <main>
      <CaseHero
        tint={TINT}
        eyebrow={copy.eyebrow}
        heading={copy.heading}
        lead={copy.lead}
        detail={copy.detail}
        facts={copy.facts}
        actions={
          <>
            <ButtonLink href={site.vcr}>{copy.ctaPrimary}</ButtonLink>
            <ButtonLink href={site.vcrReports} variant="secondary">
              {copy.ctaSecondary}
            </ButtonLink>
          </>
        }
      />

      <CaseShot tint={TINT} layout="duo" caption={copy.shotCaption}>
        <Image
          src="/images/casos/vcr-matriz.webp"
          alt={matrix.alt}
          width={1230}
          height={1393}
          sizes="(min-width: 1024px) 45rem, 100vw"
          priority
        />
        <DeviceFrame
          src="/images/vcr/vcr-scorecard-movil.webp"
          alt={scorecard.alt}
        />
      </CaseShot>

      <Section>
        <SectionHeader title={copy.tools.title} text={copy.tools.text} />
        <div className="mt-10">
          <BookToWeb
            width={2000}
            height={1408}
            handleLabel={copy.compare.handle}
            book={{
              src: "/images/vcr/vcr-libro-rtx.webp",
              alt: copy.compare.bookAlt,
              label: copy.compare.book,
            }}
            web={{
              src: "/images/vcr/vcr-scorecard.webp",
              alt: copy.compare.webAlt,
              label: copy.compare.web,
            }}
          />
        </div>
        <h3 className="plate-name">{scorecard.name}</h3>
        <p className="plate-text">{scorecard.text}</p>
        <figure className="plate-wide">
          <Image
            src="/images/vcr/vcr-comparison.webp"
            alt={comparison.alt}
            width={2000}
            height={637}
            sizes="(min-width: 1280px) 76rem, 100vw"
            className="plate-img"
          />
          <figcaption>
            <h3 className="plate-name">{comparison.name}</h3>
            <p className="plate-text">{comparison.text}</p>
          </figcaption>
        </figure>
      </Section>

      <Section className="section-band">
        <SectionHeader title={copy.credits.title} />
        <ul className="vcr-credits">
          {copy.credits.items.map((credit) => (
            <li key={credit.role} className="vcr-credit">
              <p className="vcr-credit-who">
                {credit.href ? (
                  <a
                    href={credit.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {credit.who}
                  </a>
                ) : (
                  credit.who
                )}
              </p>
              <p className="vcr-credit-role">{credit.role}</p>
              <p className="vcr-credit-note">{credit.note}</p>
            </li>
          ))}
        </ul>
        <h3 className="vcr-sources-title">{copy.sources.title}</h3>
        <ul className="vcr-sources">
          {copy.sources.items.map((item) => (
            <li key={item.href}>
              <a href={item.href} target="_blank" rel="noopener noreferrer">
                <span>{item.label}</span>
                <span aria-hidden className="vcr-sources-arrow">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <CaseCta locale={locale} />
    </main>
  );
}
