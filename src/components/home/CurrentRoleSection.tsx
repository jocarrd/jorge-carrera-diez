import Image from "next/image";
import { Reveal, Section } from "@/components/ui";
import { getCopy } from "@/content";
import type { Locale } from "@/i18n/config";

export function CurrentRoleSection({ locale }: { locale: Locale }) {
  const role = getCopy(locale).currentRole;

  return (
    <Section id="rol-actual" className="section-band">
      <Reveal className="role-now">
        <span aria-hidden className="role-now-mark">
          <Image
            src="/images/logos/lumyna-mark.svg"
            alt=""
            width={64}
            height={64}
          />
        </span>
        <div>
          <h2 className="t-section">{role.homeTitle}</h2>
          <p className="role-now-text">{role.homeText}</p>
        </div>
      </Reveal>
    </Section>
  );
}
