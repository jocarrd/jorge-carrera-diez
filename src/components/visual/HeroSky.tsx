import { StarField } from "./CaseSky";

export function HeroSky({ horizon = true }: { horizon?: boolean }) {
  return (
    <div className="hero-sky" aria-hidden>
      <StarField className="hero-sky-stars" />
      {horizon ? <div className="hero-sky-horizon" /> : null}
    </div>
  );
}
