import { ArrowLink, Container, Reveal } from "@/components/ui";
import { ClicksChart } from "@/components/visual/ClicksChart";
import { getCopy } from "@/content";
import { snowySearchDaily } from "@/content/snowy-search-daily";
import type { Locale } from "@/i18n/config";
import { routePath } from "@/i18n/routes";
import { DatoEnVivo } from "./DatoEnVivo";

export function EclipseSection({ locale }: { locale: Locale }) {
  const copy = getCopy(locale);
  const eclipse = copy.eclipse;

  return (
    <section className="eclipse on-dark">
      <Container>
        <Reveal className="eclipse-head">
          <h2 className="eclipse-title">{eclipse.title}</h2>
          <div>
            <p className="eclipse-text">{eclipse.text}</p>
            <ArrowLink href={routePath(locale, "snowySeo")}>
              {eclipse.link}
            </ArrowLink>
          </div>
        </Reveal>
        <ClicksChart
          data={snowySearchDaily}
          copy={copy.pages.services.chart}
          className="eclipse-chart"
        />
        <Reveal>
          <DatoEnVivo locale={locale} />
        </Reveal>
      </Container>
    </section>
  );
}
