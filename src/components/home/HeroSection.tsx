import Image from "next/image";
import { ArrowLink, ButtonLink, Container } from "@/components/ui";
import { HeroLight } from "@/components/home/HeroLight";
import { HeroShowcase } from "@/components/home/HeroShowcase";
import { getCopy, site } from "@/content";
import type { Locale } from "@/i18n/config";
import { routePath } from "@/i18n/routes";
import { HeroSky } from "@/components/visual/HeroSky";

const PROOF_LOGOS = [
  {
    src: "/images/logos/elite-quality-index.svg",
    alt: "Elite Quality Index",
    w: 762,
    h: 219,
    size: "is-tall",
  },
  {
    src: "/images/logos/value-creation-rating.svg",
    alt: "Value Creation Rating",
    w: 970,
    h: 249,
    size: "is-tall",
  },
  {
    src: "/images/logos/university-of-st-gallen.svg",
    alt: "Universidad de St. Gallen",
    w: 496,
    h: 103,
    size: "is-mid",
  },
  {
    src: "/images/logos/inditex.png",
    alt: "Inditex",
    w: 579,
    h: 120,
    size: "is-short",
  },
  {
    src: "/images/logos/openbank.png",
    alt: "Openbank",
    w: 539,
    h: 120,
    size: "is-mid",
  },
  {
    src: "/images/logos/vidacaixa.png",
    alt: "VidaCaixa",
    w: 140,
    h: 120,
    size: "is-tall",
  },
];

export function HeroSection({ locale }: { locale: Locale }) {
  const copy = getCopy(locale);

  return (
    <>
      <section className="hero-ed on-dark">
        <HeroSky horizon={false} />
        <Container className="hero-ed-inner">
          <div className="hero-ed-grid">
            <div className="hero-ed-copy rise rise-1">
              <h1 className="hero-ed-title">
                <span className="sr-only">{site.name}. </span>
                {copy.profile.tagline.join(" ")}
              </h1>
              <p className="hero-ed-sub">{copy.profile.taglineSub}</p>
              <div className="hero-ed-actions">
                <ButtonLink href={`${routePath(locale, "services")}#llamada`}>
                  {copy.hero.ctaPrimary}
                </ButtonLink>
                <ArrowLink href="#proyectos">
                  {copy.hero.ctaSecondary}
                </ArrowLink>
              </div>
            </div>

            <div className="hero-ed-stage rise rise-2" aria-hidden>
              <HeroLight />
              <Image
                src="/images/jorge-recorte.webp"
                alt=""
                width={1032}
                height={1248}
                priority
                sizes="(max-width: 1023px) 70vw, 440px"
                className="hero-ed-photo"
              />
            </div>
          </div>

          <div className="hero-proof rise rise-4">
            <p className="hero-proof-text">{copy.hero.proof}</p>
            <ul className="hero-proof-logos">
              {PROOF_LOGOS.map((logo) => (
                <li key={logo.src}>
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={logo.w}
                    height={logo.h}
                    className={`hero-proof-logo ${logo.size}`}
                  />
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <HeroShowcase />
    </>
  );
}
