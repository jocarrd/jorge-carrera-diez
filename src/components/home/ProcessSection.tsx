import { Container, Reveal, RevealGroup } from "@/components/ui";
import { StarField } from "@/components/visual/CaseSky";
import { getCopy } from "@/content";
import type { Locale } from "@/i18n/config";

export function ProcessSection({ locale }: { locale: Locale }) {
  const process = getCopy(locale).process;

  return (
    <section id="como-trabajo" className="process-ed on-dark scroll-mt-20">
      <StarField className="star-field" />
      <Container>
        <Reveal className="process-ed-head">
          <h2 className="process-ed-title">{process.title}</h2>
          <p className="process-ed-text">{process.text}</p>
        </Reveal>

        <RevealGroup delay={90} className="process-ed-steps">
          {process.steps.map((step) => (
            <div key={step.title} className="process-ed-step">
              <span aria-hidden className="process-ed-node" />
              <h3 className="process-ed-step-title">{step.title}</h3>
              <p className="process-ed-step-text">{step.text}</p>
            </div>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
