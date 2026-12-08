import Image from "next/image";
import { CaseCta, CaseHero } from "@/components/case";
import { ShotGrid } from "@/components/projects/ShotGrid";
import {
  BrowserFrame,
  ButtonLink,
  MetricCard,
  Section,
  Rail,
  SectionHeader,
} from "@/components/ui";
import { RadarScrub } from "@/components/home/RadarScrub";
import { StickyShowcase } from "@/components/home/StickyShowcase";
import { SourceGrid } from "@/components/visual/SourceGrid";
import { SpreadCone } from "@/components/visual/SpreadCone";
import { getCopy, site } from "@/content";
import type { Locale } from "@/i18n/config";
import { routePath } from "@/i18n/routes";

const MODEL_SHOTS: Record<string, string> = {
  maps: "mapas",
  satellite: "satelite",
  point: "punto",
  vortex: "vortice",
  airMasses: "masas",
  teleconnections: "teleconexiones",
};

export function SnowyView({ locale }: { locale: Locale }) {
  const copy = getCopy(locale).pages.snowy;

  return (
    <main>
      <CaseHero
        tint="#3b7bff"
        eyebrow={copy.eyebrow}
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
      />

      <section className="border-y border-[var(--line)] bg-[var(--panel)] py-10 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
          <BrowserFrame label={site.snowyDomain}>
            <Image
              src="/images/snowy-home.webp"
              alt={copy.imageAlts.home}
              width={1365}
              height={1049}
              className="h-auto w-full"
              priority
            />
          </BrowserFrame>
        </div>
      </section>

      <Section>
        <SectionHeader
          title={copy.convergence.title}
          text={copy.convergence.text}
        />
        <div className="mt-12">
          <SpreadCone
            ticks={copy.convergence.ticks}
            spreadLabel={copy.convergence.spreadLabel}
            answerLabel={copy.convergence.answerLabel}
          />
          <p className="mt-6 text-[14px] leading-[1.5] text-[var(--muted)]">
            {copy.convergence.note}
          </p>
        </div>
      </Section>

      <Section className="section-band">
        <SectionHeader title={copy.product.title} text={copy.product.text} />
        <div className="mt-12">
          <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {copy.features.map((item) => (
              <div key={item.title} className="area">
                <h3 className="area-title">{item.title}</h3>
                <p className="area-text">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeader title={copy.models.title} text={copy.models.text} />
        <div className="mt-12">
          <ShotGrid
            label={site.snowyDomain}
            shots={copy.models.items.map((item) => ({
              ...item,
              src: `/images/snowy/modelos/${MODEL_SHOTS[item.key]}.webp`,
              width: 1920,
              height: 1200,
            }))}
          />
        </div>
      </Section>

      <RadarScrub locale={locale} />

      <Section>
        <SectionHeader title={copy.traction.title} text={copy.traction.text} />
        <div className="mt-10 grid gap-x-8 gap-y-9 md:grid-cols-3">
          {copy.tractionMetrics.map((metric) => (
            <MetricCard key={metric.label} metric={metric} />
          ))}
        </div>
        <div className="mt-9 grid grid-cols-2 gap-x-8 gap-y-9 lg:grid-cols-6">
          {copy.metrics.map((metric) => (
            <MetricCard key={metric.label} metric={metric} />
          ))}
        </div>
      </Section>

      <StickyShowcase locale={locale} />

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
            src="/images/prensa/datos-gob.webp"
            alt={copy.press.openDataTitle}
            width={1200}
            height={800}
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

      <CaseCta locale={locale} tint="#3b7bff" />
    </main>
  );
}
