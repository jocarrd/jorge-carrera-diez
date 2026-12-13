import { Container, Reveal } from "@/components/ui";
import { getCopy } from "@/content";
import type { Locale } from "@/i18n/config";

export function ProcessSection({ locale }: { locale: Locale }) {
  const process = getCopy(locale).process;

  return (
    <section id="como-trabajo" className="process-ed on-dark scroll-mt-20">
      <Container>
        <h2 className="t-section">{process.title}</h2>
        <div className="process-ed-story">
          {process.steps.map((step) => (
            <Reveal key={step.title}>
              <p>
                <strong>{step.title}</strong> {step.text}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
