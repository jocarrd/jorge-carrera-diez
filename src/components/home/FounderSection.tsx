import Image from "next/image";
import { ArrowLink, ButtonLink, Reveal, Section } from "@/components/ui";
import { getCopy, site } from "@/content";
import type { Locale } from "@/i18n/config";
import { routePath } from "@/i18n/routes";

export function FounderSection({ locale }: { locale: Locale }) {
  const copy = getCopy(locale).founder;

  return (
    <Section id="quien">
      <Reveal className="founder">
        <Image
          src="/images/jorge-recorte.webp"
          alt={copy.photoAlt}
          width={1032}
          height={1248}
          sizes="(min-width: 1024px) 26rem, 90vw"
          className="founder-photo"
        />
        <div className="founder-body">
          <h2 className="founder-title">{copy.title}</h2>
          {copy.paragraphs.map((paragraph) => (
            <p key={paragraph} className="founder-text">
              {paragraph}
            </p>
          ))}
          <div className="founder-actions">
            <ButtonLink href={routePath(locale, "cv")} variant="secondary">
              {copy.cv}
            </ButtonLink>
            <ArrowLink href={site.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </ArrowLink>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
