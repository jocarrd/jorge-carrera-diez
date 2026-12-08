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
        <div className="founder-side">
          <h2 className="t-section founder-title">{copy.title}</h2>
          <span className="founder-frame">
            <Image
              src="/images/jorge-carrera-diez.webp"
              alt={copy.photoAlt}
              width={1122}
              height={1402}
              sizes="(min-width: 1024px) 18rem, 14rem"
              className="founder-photo"
            />
          </span>
        </div>
        <div className="founder-body">
          {copy.paragraphs.map((paragraph) => (
            <p key={paragraph.lead} className="founder-text">
              <strong>{paragraph.lead}</strong> {paragraph.text}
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
