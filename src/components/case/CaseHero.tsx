import type { CSSProperties, ReactNode } from "react";
import { Container } from "@/components/ui";
import type { CaseFact } from "@/types/content";

type CaseHeroProps = {
  heading: string;
  lead: string;
  detail?: string;
  facts: CaseFact[];
  actions?: ReactNode;
  tint: string;
  visual: ReactNode;
  visualFit?: "cover" | "float" | "devices";
  caption?: string;
};

export function CaseHero({
  heading,
  lead,
  detail,
  facts,
  actions,
  tint,
  visual,
  visualFit = "cover",
  caption,
}: CaseHeroProps) {
  return (
    <section
      className="case-hero on-dark"
      style={{ "--case-tint": tint } as CSSProperties}
    >
      <Container className="case-hero-inner">
        <div className="case-hero-copy">
          <h1 className="case-hero-title rise rise-2">{heading}</h1>
          <p className="page-hero-lead rise rise-3">{lead}</p>
          {detail ? (
            <p className="page-hero-detail rise rise-3">{detail}</p>
          ) : null}
          {actions ? (
            <div className="page-hero-actions rise rise-4">{actions}</div>
          ) : null}
          {facts.length > 0 ? (
            <dl className="page-hero-facts case-hero-facts">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </Container>
      <figure className={`case-hero-visual case-hero-visual--${visualFit}`}>
        {visual}
        {caption ? <figcaption>{caption}</figcaption> : null}
      </figure>
    </section>
  );
}
