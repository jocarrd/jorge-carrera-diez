import { ArrowLink, Reveal, Section, SectionHeader } from "@/components/ui";
import { getCopy } from "@/content";
import type { Locale } from "@/i18n/config";
import { routePath } from "@/i18n/routes";

export function SituationsSection({
  locale,
  className,
}: {
  locale: Locale;
  className?: string;
}) {
  const copy = getCopy(locale).situations;

  return (
    <Section id="en-que-ayudo" className={className}>
      <Reveal>
        <SectionHeader title={copy.title} text={copy.lead} />
      </Reveal>
      <ul className="situations">
        {copy.items.map((item) => (
          <li key={item.title}>
            <Reveal className="situation">
              <h3 className="situation-title">{item.title}</h3>
              <div>
                <p className="situation-text">{item.text}</p>
                <ArrowLink
                  href={`${routePath(locale, item.route)}${item.hash ?? ""}`}
                  className="situation-link"
                >
                  {item.example}
                </ArrowLink>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
