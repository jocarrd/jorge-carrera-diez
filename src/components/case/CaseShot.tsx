import type { CSSProperties, ReactNode } from "react";

type CaseShotProps = {
  tint: string;
  layout?: "bleed" | "wide" | "duo";
  caption: string;
  children: ReactNode;
};

export function CaseShot({
  tint,
  layout = "wide",
  caption,
  children,
}: CaseShotProps) {
  return (
    <figure
      className={`case-shot case-shot--${layout} on-dark`}
      style={{ "--case-tint": tint } as CSSProperties}
    >
      <div className="case-shot-media">{children}</div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
