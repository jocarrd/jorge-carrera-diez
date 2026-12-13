import type { ReactNode } from "react";
import { Container } from "./Container";

type PageHeroProps = {
  label?: string;
  title: string;
  lead?: string;
  detail?: string;
  actions?: ReactNode;
  aligned?: boolean;
  children?: ReactNode;
};

export function PageHero({
  title,
  lead,
  detail,
  actions,
  aligned = false,
  children,
}: PageHeroProps) {
  return (
    <section className="page-hero on-dark">
      <Container
        className={
          aligned
            ? "page-hero-inner page-hero-inner--aligned"
            : "page-hero-inner"
        }
      >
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
