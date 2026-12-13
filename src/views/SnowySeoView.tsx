import { CaseCta, CaseHero } from "@/components/case";
import { ClicksChart } from "@/components/visual/ClicksChart";
import {
  ButtonLink,
  DeviceFrame,
  RevealChildren,
  Section,
  SectionHeader,
} from "@/components/ui";
import { getCopy } from "@/content";
import { snowySearchDaily } from "@/content/snowy-search-daily";
import type { Locale } from "@/i18n/config";
import { routePath } from "@/i18n/routes";

function shareWidth(value: string) {
  return `${parseFloat(value.replace(",", "."))}%`;
}

export function SnowySeoView({ locale }: { locale: Locale }) {
  const copy = getCopy(locale).pages.snowySeo;

  return (
    <main>
      <CaseHero
        tint="#3b7bff"
        heading={copy.heading}
        lead={copy.lead}
        detail={copy.detail}
        facts={copy.facts}
        actions={
          <ButtonLink href={routePath(locale, "snowy")}>
            {copy.ctaPrimary}
          </ButtonLink>
        }
        visualFit="devices"
        visual={
          <>
            <DeviceFrame
              src="/images/snowy-playa-movil.webp"
              alt={copy.phoneAlt}
              priority
            />
            <DeviceFrame
              src="/images/snowy-tiempo-movil.webp"
              alt={getCopy(locale).snowyShowcase.gallery[5].alt}
              priority
            />
          </>
        }
      />

      <Section>
        <SectionHeader title={copy.resultTitle} text={copy.resultText} />
        <ClicksChart
          data={snowySearchDaily}
          copy={copy.chart}
          className="mt-10 sm:mt-14"
        />
        <RevealChildren as="ul" className="mt-10 flex flex-col gap-8 sm:mt-14">
          {copy.shares.map((share) => (
            <li key={share.label}>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="t-item">{share.label}</h3>
                <span className="text-[1.375rem] font-semibold tracking-[-0.02em]">
                  {share.value}
                </span>
              </div>
              <div
                aria-hidden
                className="mt-2 h-2 overflow-hidden rounded-full bg-[var(--panel)]"
              >
                <div
                  className="h-full rounded-full bg-[var(--accent)]"
                  style={{ width: shareWidth(share.value) }}
                />
              </div>
              <p className="mt-2 text-base leading-[1.6] text-[var(--muted)]">
                {share.detail}
              </p>
            </li>
          ))}
        </RevealChildren>
        <p className="mt-14 max-w-3xl text-[1.5rem] font-medium leading-[1.35] tracking-[-0.02em] text-[var(--foreground)] sm:text-[2rem]">
          {copy.resultNote}
        </p>
      </Section>

      <Section className="section-band">
        <SectionHeader title={copy.workTitle} text={copy.workText} />
        <RevealChildren as="dl" className="faq mt-10 sm:mt-14">
          {copy.work.map((item) => (
            <div key={item.title} className="faq-item">
              <dt className="faq-question">{item.title}</dt>
              <dd className="faq-answer">{item.text}</dd>
            </div>
          ))}
        </RevealChildren>
      </Section>

      <Section>
        <SectionHeader title={copy.lessonsTitle} text={copy.lessonsText} />
        <RevealChildren className="mt-10 grid gap-x-12 gap-y-10 sm:mt-14 sm:grid-cols-2">
          {copy.lessons.map((item) => (
            <div key={item.title} className="area">
              <h3 className="area-title">{item.title}</h3>
              <p className="area-text">{item.text}</p>
            </div>
          ))}
        </RevealChildren>
        <p className="mt-12 text-[14px] leading-[1.5] text-[var(--muted)]">
          {copy.source}
        </p>
      </Section>

      <CaseCta locale={locale} />
    </main>
  );
}
