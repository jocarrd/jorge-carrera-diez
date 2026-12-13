import Image from "next/image";
import { CaseCta, CaseHero } from "@/components/case";
import { Plates } from "@/components/projects/Plates";
import { ButtonLink, Section, Rail, SectionHeader } from "@/components/ui";
import { RadarScrub } from "@/components/home/RadarScrub";
import { SourceGrid } from "@/components/visual/SourceGrid";
import { getCopy, site } from "@/content";
import type { Locale } from "@/i18n/config";
import { routePath } from "@/i18n/routes";

const TINT = "#3b7bff";

type ModelKey = "maps" | "satellite" | "airMasses" | "storms";

const MODEL_SHOTS: Record<
  ModelKey,
  { src: string; width: number; height: number }
> = {
  maps: {
    src: "/images/casos/snowy-temperatura.webp",
    width: 1278,
    height: 991,
  },
  satellite: {
    src: "/images/casos/snowy-satelite.webp",
    width: 1348,
    height: 1050,
  },
  airMasses: {
    src: "/images/casos/snowy-masas.webp",
    width: 1345,
    height: 906,
  },
  storms: {
    src: "/images/casos/snowy-borrascas.webp",
    width: 1252,
    height: 909,
  },
};

const MODEL_COLUMNS: ModelKey[][] = [
  ["maps", "storms"],
  ["satellite", "airMasses"],
];

export function SnowyView({ locale }: { locale: Locale }) {
  const copy = getCopy(locale).pages.snowy;
  const modelPlates = MODEL_COLUMNS.map((keys) =>
    copy.models.items
      .filter((item) => keys.includes(item.key))
      .map((item) => ({ ...item, ...MODEL_SHOTS[item.key] })),
  );

  return (
    <main>
      <CaseHero
        tint={TINT}
        heading={copy.heading}
        lead={copy.lead}
        detail={copy.detail}
        facts={copy.facts}
        actions={
          <>
            <ButtonLink href={site.snowy}>{copy.ctaPrimary}</ButtonLink>
            <ButtonLink
              href={routePath(locale, "snowySeo")}
              variant="secondary"
            >
              {copy.ctaSecondary}
            </ButtonLink>
          </>
        }
        caption={copy.shot.caption}
        visual={
          <Image
            src="/images/casos/snowy-pistas.webp"
            alt={copy.shot.alt}
            width={1160}
            height={1240}
            sizes="(min-width: 1024px) 50vw, 100vw"
            priority
          />
        }
      />

      <Section>
        <SectionHeader title={copy.models.title} text={copy.models.text} />
        <Plates columns={modelPlates} />
      </Section>

      <RadarScrub locale={locale} />

      <Section>
        <SectionHeader title={copy.climate.title} text={copy.climate.text} />
        <div className="climate-ridges">
          <picture>
            <source
              media="(max-width: 639px)"
              srcSet="/images/casos/snowy-crestas-movil.webp"
              width={780}
              height={1655}
            />
            <img
              src="/images/snowy-clima-crestas.webp"
              alt={copy.climate.ridgesAlt}
              width={2280}
              height={1580}
              loading="lazy"
            />
          </picture>
        </div>
      </Section>

      <Section>
        <SectionHeader title={copy.seo.title} text={copy.seo.text} />
        <div className="mt-10">
          <h3 className="t-card">{copy.seo.sourcesTitle}</h3>
          <SourceGrid sources={copy.seo.sources} className="mt-6" />
        </div>
      </Section>

      <Section className="section-band">
        <SectionHeader title={copy.press.title} text={copy.press.text} />
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {copy.press.proof.map((item) => {
            const contenido = (
              <>
                <Image
                  src={item.image}
                  alt={item.alt}
                  width={900}
                  height={600}
                  className="press-photo"
                />
                <div className="press-body">
                  <p className="press-source">{item.source}</p>
                  <h2 className="press-title">{item.title}</h2>
                  <p className="press-text">{item.text}</p>
                </div>
              </>
            );

            if (item.url) {
              return (
                <a
                  key={item.title}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="press-card is-link"
                >
                  {contenido}
                </a>
              );
            }

            return (
              <article key={item.title} className="press-card">
                {contenido}
              </article>
            );
          })}
        </div>
        <a
          href={site.openData}
          target="_blank"
          rel="noreferrer"
          className="opendata mt-5"
        >
          <Image
            src="/images/casos/datos-gob.webp"
            alt={copy.press.openDataTitle}
            width={1130}
            height={655}
            className="opendata-shot"
            sizes="(min-width: 1024px) 32rem, 100vw"
          />
          <div className="opendata-body">
            <p className="clip-outlet">{copy.press.openDataLabel}</p>
            <p className="clip-date">{copy.press.openDataTag}</p>
            <h2 className="opendata-title">{copy.press.openDataTitle}</h2>
          </div>
        </a>

        <div className="mt-12">
          <Rail label={copy.press.title}>
            {copy.mediaMentions.map((mention) => (
              <a
                key={`${mention.outlet}-${mention.date}-${mention.title}`}
                href={mention.url}
                target="_blank"
                rel="noreferrer"
                className="clip rail-item w-[78vw] max-w-[22rem]"
              >
                {mention.cover ? (
                  <Image
                    src={mention.cover}
                    alt={`${mention.title} — ${mention.outlet}`}
                    width={900}
                    height={600}
                    className="clip-cover"
                    sizes="(min-width: 1024px) 22rem, 78vw"
                  />
                ) : null}
                <p className="clip-outlet">{mention.outlet}</p>
                <p className="clip-date">{mention.date}</p>
                <h2 className="clip-title">{mention.title}</h2>
              </a>
            ))}
          </Rail>
        </div>
      </Section>

      <CaseCta locale={locale} />
    </main>
  );
}
