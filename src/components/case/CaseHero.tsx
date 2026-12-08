import type { ReactNode } from "react";
import { PageHero, Reveal } from "@/components/ui";
import { CaseSky } from "@/components/visual/CaseSky";
import type { CaseFact } from "@/types/content";

type CaseHeroProps = {
  eyebrow: string;
  heading: string;
  lead: string;
  detail?: string;
  facts: CaseFact[];
  actions?: ReactNode;
  tint?: string;
};

export function CaseHero({
  eyebrow,
  heading,
  lead,
  detail,
  facts,
  actions,
  tint,
}: CaseHeroProps) {
  return (
    <PageHero
      label={eyebrow}
      title={heading}
      lead={lead}
      detail={detail}
      actions={actions}
      visual={tint ? <CaseSky tint={tint} /> : undefined}
    >
      {facts.length > 0 ? (
        <Reveal>
          <dl className="page-hero-facts">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      ) : null}
    </PageHero>
  );
}
