import type { ReactNode } from "react";
import { HeroSky } from "@/components/visual/HeroSky";
import { Container } from "./Container";

type PageHeroProps = {
  label?: string;
  title: string;
  lead?: string;
  detail?: string;
  actions?: ReactNode;
  visual?: ReactNode;
  children?: ReactNode;
};

export function PageHero({
  title,
  lead,
  detail,
  actions,
  visual,
  children,
}: PageHeroProps) {
  return (
    <section
      className={
        visual ? "page-hero page-hero--sky on-dark" : "page-hero on-dark"
      }
    >
      {visual ? (
        <div className="page-hero-sky" aria-hidden>
          {visual}
        </div>
      ) : (
        <HeroSky />
      )}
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
