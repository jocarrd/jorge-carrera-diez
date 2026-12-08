import type { ReactNode } from "react";
import { Reveal, Section, SectionHeader } from "@/components/ui";
import { OrbitLines } from "@/components/visual/OrbitLines";
import { getCopy } from "@/content";
import type { Locale } from "@/i18n/config";

export function SituationsSection({
  locale,
  className,
  footer,
}: {
  locale: Locale;
  className?: string;
  footer?: ReactNode;
}) {
  const copy = getCopy(locale).situations;

  return (
    <Section
      id="en-que-ayudo"
      className={className}
      backdrop={<OrbitLines side="right" />}
    >
      <Reveal>
        <SectionHeader title={copy.title} text={copy.lead} />
      </Reveal>

      <ul className="situations">
        {copy.items.map((item, index) => (
          <Reveal
            key={item.title}
            as="li"
            delay={index * 80}
            className="situation"
          >
            <h3 className="situation-title">{item.title}</h3>
            <p className="situation-text">{item.text}</p>
            <p className="situation-example">{item.example}</p>
          </Reveal>
        ))}
      </ul>
      {footer}
    </Section>
  );
}
