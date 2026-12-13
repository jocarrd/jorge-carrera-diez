import { HorizonCta } from "@/components/home/HorizonCta";
import { getCopy } from "@/content";
import type { Locale } from "@/i18n/config";

export function ContactCta({ locale }: { locale: Locale }) {
  const copy = getCopy(locale);
  const cta = copy.contactCta;

  return (
    <HorizonCta
      id="contacto"
      title={cta.title}
      text={cta.text}
      primary={{
        source: "home-close",
        label: cta.cta,
        newTabLabel: copy.booking.newTab,
      }}
      emailLabel={copy.footer.contact}
      showLinks
    />
  );
}
