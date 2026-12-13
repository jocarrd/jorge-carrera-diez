import { BookingLink } from "@/components/contact/BookingLink";
import { ArrowLink, Container, CopyEmail, Reveal } from "@/components/ui";
import { site } from "@/content";
import type { BookingSource } from "@/types/booking";

type ClosingCtaProps = {
  id?: string;
  title: string;
  text: string;
  primary: { source: BookingSource; label: string; newTabLabel: string };
  secondary?: { href: string; label: string };
  emailLabel: string;
};

export function ClosingCta({
  id,
  title,
  text,
  primary,
  secondary,
  emailLabel,
}: ClosingCtaProps) {
  return (
    <section id={id} className="closing">
      <Container>
        <Reveal className="closing-grid">
          <h2 className="closing-title">{title}</h2>
          <div>
            <p className="closing-text">{text}</p>
            <div className="closing-actions">
              <BookingLink {...primary} />
              {secondary ? (
                <ArrowLink href={secondary.href}>{secondary.label}</ArrowLink>
              ) : (
                <CopyEmail email={site.email} label={emailLabel} />
              )}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
