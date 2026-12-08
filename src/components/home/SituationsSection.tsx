import { ServiceCards } from "@/components/home/ServiceCards";
import { Reveal, Section, SectionHeader } from "@/components/ui";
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
  const items = copy.items.map((item) => ({
    title: item.title,
    text: item.text,
    example: item.example,
    sky: item.sky,
    href: `${routePath(locale, item.route)}${item.hash ?? ""}`,
  }));

  return (
    <Section id="en-que-ayudo" className={className}>
      <Reveal>
        <SectionHeader title={copy.title} text={copy.lead} />
      </Reveal>
      <ServiceCards items={items} />
    </Section>
  );
}
