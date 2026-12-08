import { StarField } from "./CaseSky";
import { HeroRadar } from "./HeroRadar";
import { HeroTelemetry } from "./HeroTelemetry";

export function HeroSky({
  art = "telemetry",
}: {
  art?: "telemetry" | "radar" | "none";
}) {
  return (
    <div className="hero-sky" aria-hidden>
      <StarField className="hero-sky-stars" />
      {art === "radar" ? <HeroRadar /> : null}
      {art === "telemetry" ? <HeroTelemetry /> : null}
      {art !== "none" ? <div className="hero-sky-horizon" /> : null}
    </div>
  );
}
