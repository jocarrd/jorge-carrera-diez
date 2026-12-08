import { HorizonCta } from "@/components/home/HorizonCta";
import { getCopy } from "@/content";
import type { Locale } from "@/i18n/config";
import { routePath } from "@/i18n/routes";

export function ContactCta({ locale }: { locale: Locale }) {
  const copy = getCopy(locale);
  const cta = copy.contactCta;

  return (
    <HorizonCta
      id="contacto"
      title={cta.title}
      text={cta.text}
      primary={{
        href: `${routePath(locale, "services")}#llamada`,
        label: cta.cta,
      }}
      emailLabel={copy.footer.contact}
      showLinks
    />
  );
}
