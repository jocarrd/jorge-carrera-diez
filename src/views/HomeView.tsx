import { JsonLd } from "@/components/JsonLd";
import { BigStat } from "@/components/home/BigStat";
import { ContactCta } from "@/components/home/ContactCta";
import { CurrentRoleSection } from "@/components/home/CurrentRoleSection";
import { FounderSection } from "@/components/home/FounderSection";
import { HeroSection } from "@/components/home/HeroSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { ProjectsPreview } from "@/components/home/ProjectsPreview";
import { SituationsSection } from "@/components/home/SituationsSection";
import { TestimonialSection } from "@/components/home/TestimonialSection";
import type { Locale } from "@/i18n/config";
import { personJsonLd, websiteJsonLd } from "@/lib/seo";

export function HomeView({ locale }: { locale: Locale }) {
  return (
    <main>
      <JsonLd data={personJsonLd(locale)} />
      <JsonLd data={websiteJsonLd(locale)} />
      <HeroSection locale={locale} />
      <ProjectsPreview locale={locale} />
      <TestimonialSection locale={locale} />
      <SituationsSection locale={locale} />
      <ProcessSection locale={locale} />
      <BigStat locale={locale} />
      <FounderSection locale={locale} />
      <CurrentRoleSection locale={locale} />
      <ContactCta locale={locale} />
    </main>
  );
}
