import type { CSSProperties, ReactNode } from "react";
import { Container } from "./Container";

type PageHeroProps = {
  label?: string;
  title: string;
  lead?: string;
  detail?: string;
  actions?: ReactNode;
  tint?: string;
  children?: ReactNode;
};

export function PageHero({
  title,
  lead,
  detail,
  actions,
  tint,
  children,
}: PageHeroProps) {
  return (
    <section
      className={
        tint ? "page-hero page-hero--case on-dark" : "page-hero on-dark"
      }
      style={tint ? ({ "--case-tint": tint } as CSSProperties) : undefined}
    >
      <Container className="page-hero-inner">
        <h1 className="page-hero-title rise rise-2">{title}</h1>
        {lead || detail ? (
          <div className="page-hero-copy rise rise-3">
            {lead ? <p className="page-hero-lead">{lead}</p> : null}
            {detail ? <p className="page-hero-detail">{detail}</p> : null}
          </div>
        ) : null}
        {actions ? (
          <div className="page-hero-actions rise rise-4">{actions}</div>
        ) : null}
        {children}
      </Container>
    </section>
  );
}
