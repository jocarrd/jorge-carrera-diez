import { ArrowLink, Container, Reveal } from "@/components/ui";
import { getCopy, site } from "@/content";
import type { Locale } from "@/i18n/config";

export function TestimonialSection({ locale }: { locale: Locale }) {
  const copy = getCopy(locale).testimonial;

  return (
    <section className="testimonial">
      <Container>
        <Reveal>
          <figure className="testimonial-figure">
            <blockquote className="testimonial-quote" cite={site.malt}>
              <p>{copy.quote}</p>
            </blockquote>
            <figcaption className="testimonial-author">
              <div>
                <p className="testimonial-name">{copy.name}</p>
                <p className="testimonial-role">{copy.role}</p>
              </div>
              <ArrowLink href={site.malt} target="_blank" rel="noreferrer">
                {copy.source}
              </ArrowLink>
            </figcaption>
          </figure>
        </Reveal>
      </Container>
    </section>
  );
}
