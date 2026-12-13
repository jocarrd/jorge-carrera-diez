import Image from "next/image";
import { CaseCta, CaseHero, CaseShot } from "@/components/case";
import {
  ButtonLink,
  Rail,
  Section,
  DeviceFrame,
  SectionHeader,
} from "@/components/ui";
import { getCopy, site } from "@/content";
import type { Locale } from "@/i18n/config";

type Shot = { image: string; title: string; alt: string };

function ShotRail({ label, shots }: { label: string; shots: Shot[] }) {
  return (
    <Rail label={label}>
      {shots.map((shot) => (
        <figure key={shot.image} className="rail-item w-[62vw] max-w-[16rem]">
          <DeviceFrame src={shot.image} alt={shot.alt} />
          <figcaption className="mt-5 text-base font-semibold leading-[1.4] text-[var(--muted)]">
            {shot.title}
          </figcaption>
        </figure>
      ))}
    </Rail>
  );
}

const TINT = "#10a8e0";

export function LariojaMeteoView({ locale }: { locale: Locale }) {
  const copy = getCopy(locale).pages.lariojameteo;

  return (
    <main className="case-lariojameteo">
      <CaseHero
        tint={TINT}
        eyebrow={copy.eyebrow}
        heading={copy.heading}
        lead={copy.lead}
        facts={copy.facts}
        actions={
          <>
            <ButtonLink href={site.lariojameteo}>{copy.cta}</ButtonLink>
            <ButtonLink href={site.lariojameteoPlay} variant="secondary">
              {copy.appCta}
            </ButtonLink>
          </>
        }
      />

      <CaseShot tint={TINT} layout="duo" caption={copy.shot.caption}>
        <Image
          src="/images/casos/lrm-lluvia-2026.webp"
          alt={copy.shot.alt}
          width={1600}
          height={1200}
          sizes="(min-width: 1024px) 52rem, 100vw"
          priority
        />
        <DeviceFrame
          src="/images/lrm/app/valdezcaray.webp"
          alt={copy.shot.phoneAlt}
        />
      </CaseShot>

      <Section>
        <SectionHeader title={copy.timeline.title} text={copy.timeline.text} />
      </Section>

      <Section className="section-band">
        <SectionHeader title={copy.product.title} text={copy.product.text} />

        <div className="mt-12 grid gap-x-10 gap-y-9 md:grid-cols-3">
          {copy.product.items.map((item) => (
            <div key={item.title} className="area">
              <h2 className="area-title">{item.title}</h2>
              <p className="area-text">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <ShotRail label={copy.product.title} shots={copy.product.shots} />
        </div>
      </Section>

      <Section>
        <SectionHeader title={copy.app.title} text={copy.app.text} />

        <div className="mt-12 grid gap-x-10 gap-y-9 md:grid-cols-3">
          {copy.app.items.map((item) => (
            <div key={item.title} className="area">
              <h3 className="area-title">{item.title}</h3>
              <p className="area-text">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <ShotRail label={copy.app.title} shots={copy.app.shots} />
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a
            href={site.lariojameteoPlay}
            className="inline-block transition-transform hover:-translate-y-0.5"
          >
            <Image
              src="/images/lrm/app/google-play-badge.png"
              alt={copy.app.badgeAlt}
              width={646}
              height={250}
              className="h-auto w-[180px]"
            />
          </a>
          <ButtonLink href={site.lariojameteoApp} variant="quiet">
            {copy.app.pageCta}
          </ButtonLink>
        </div>
      </Section>

      <CaseCta locale={locale} />
    </main>
  );
}
