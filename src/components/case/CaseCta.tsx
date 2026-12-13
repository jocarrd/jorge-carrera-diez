import { ClosingCta } from "@/components/home/ClosingCta";
import { getCopy } from "@/content";
import type { Locale } from "@/i18n/config";
import { routePath } from "@/i18n/routes";

export function CaseCta({ locale }: { locale: Locale }) {
  const content = getCopy(locale);
  const copy = content.caseCta;

  return (
    <ClosingCta
      title={copy.title}
      text={copy.text}
      primary={{
        source: "case",
        label: copy.cta,
        newTabLabel: content.booking.newTab,
      }}
      secondary={{
        href: routePath(locale, "projects"),
        label: copy.ctaSecondary,
      }}
      emailLabel={content.footer.contact}
    />
  );
}
