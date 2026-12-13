import { HorizonCta } from "@/components/home/HorizonCta";
import { getCopy } from "@/content";
import type { Locale } from "@/i18n/config";
import { routePath } from "@/i18n/routes";

export function CaseCta({ locale, tint }: { locale: Locale; tint?: string }) {
  const content = getCopy(locale);
  const copy = content.caseCta;

  return (
    <HorizonCta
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
      tint={tint}
    />
  );
}
