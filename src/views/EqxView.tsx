import Image from "next/image";
import { CaseCta, CaseHero, CaseShot } from "@/components/case";
import { Plates } from "@/components/projects/Plates";
import { ButtonLink, Section, SectionHeader } from "@/components/ui";
import { getCopy, site } from "@/content";
import type { Locale } from "@/i18n/config";

type ToolKey = "rankings" | "pvq";

const SHOTS: Record<ToolKey, { src: string; width: number; height: number }> = {
  rankings: {
    src: "/images/eqx26/eqx-rankings.webp",
    width: 2000,
    height: 1385,
  },
  pvq: {
    src: "/images/eqx26/eqx-pvq.webp",
    width: 1400,
    height: 1400,
  },
};

const TOOL_COLUMNS: ToolKey[][] = [["rankings"], ["pvq"]];

const TINT = "#19b3a6";

export function EqxView({ locale }: { locale: Locale }) {
  const copy = getCopy(locale).pages.eqx;
  const [map, , comparison] = copy.tools.items;
  const toolPlates = TOOL_COLUMNS.map((keys) =>
    keys.flatMap((key) =>
      copy.tools.items
        .filter((item) => item.key === key)
        .map((item) => ({ ...item, ...SHOTS[key] })),
    ),
  );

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
            <ButtonLink href={site.eqx}>{copy.ctaPrimary}</ButtonLink>
            <ButtonLink href={site.eqxReports} variant="secondary">
              {copy.ctaSecondary}
            </ButtonLink>
          </>
        }
      />

      <CaseShot tint={TINT} caption={copy.shotCaption}>
        <Image
          src="/images/casos/eqx-mapa.webp"
          alt={map.alt}
          width={2000}
          height={1192}
          sizes="(min-width: 1280px) 80rem, 100vw"
          priority
        />
      </CaseShot>

      <Section>
        <SectionHeader title={copy.tools.title} text={copy.tools.text} />
        <Plates columns={toolPlates} />
        <figure className="plate-wide">
          <Image
            src="/images/casos/eqx-comparador.webp"
            alt={comparison.alt}
            width={1500}
            height={650}
            sizes="(min-width: 1120px) 66rem, 100vw"
            className="plate-img"
          />
          <figcaption>
            <h3 className="plate-name">{comparison.name}</h3>
            <p className="plate-text">{comparison.text}</p>
          </figcaption>
        </figure>
      </Section>

      <Section>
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
