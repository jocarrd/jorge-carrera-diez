import { ArrowLink, Container, CopyEmail, Reveal } from "@/components/ui";
import { BookingLink } from "@/components/contact/BookingLink";
import { site } from "@/content";
import type { BookingSource } from "@/types/booking";

export function HorizonCta({
  id,
  title,
  text,
  primary,
  secondary,
  emailLabel,
  showLinks = false,
  tint,
}: {
  id?: string;
  title: string;
  text: string;
  primary: { source: BookingSource; label: string; newTabLabel: string };
  secondary?: { href: string; label: string };
  emailLabel: string;
  showLinks?: boolean;
  tint?: string;
}) {
  const links = [
    { label: "LinkedIn", href: site.linkedin },
    { label: "GitHub", href: site.github },
    { label: "X", href: site.x },
  ];

  return (
    <section id={id} className="cta-hz on-dark">
      <svg
        viewBox="0 0 1200 420"
        preserveAspectRatio="xMidYMax slice"
        aria-hidden
        className="cta-hz-horizon"
        fill="none"
      >
        <defs>
          <filter id="hz-glow" x="-10%" y="-50%" width="120%" height="200%">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="hz-flare">
            <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
            <stop offset="0.2" stopColor="#fff" stopOpacity="0.25" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hz-beam" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="1" stopColor="#fff" stopOpacity="0.35" />
          </linearGradient>
          <radialGradient id="hz-tint" cx="0.5" cy="1" r="0.6">
            <stop offset="0" stopColor={tint ?? "#fff"} stopOpacity="0.32" />
            <stop offset="1" stopColor={tint ?? "#fff"} stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hz-ground" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#0d0d0d" />
            <stop offset="1" stopColor="#000" />
          </linearGradient>
        </defs>
        {tint ? (
          <ellipse cx="600" cy="270" rx="720" ry="150" fill="url(#hz-tint)" />
        ) : null}
        <path d="M-120 420Q600 120 1320 420Z" fill="url(#hz-ground)" />
        <path
          d="M-120 420Q600 120 1320 420"
          stroke={tint ?? "#fff"}
          strokeOpacity={tint ? 0.16 : 0.08}
          strokeWidth="28"
        />
        <path
          d="M-120 420Q600 120 1320 420"
          stroke="#fff"
          strokeOpacity="0.8"
          strokeWidth="1.4"
          filter="url(#hz-glow)"
        />
        <rect
          x="597"
          y="170"
          width="6"
          height="100"
          fill="url(#hz-beam)"
          filter="url(#hz-glow)"
        />
        <circle cx="600" cy="270" r="90" fill="url(#hz-flare)" />
      </svg>

      <Container className="cta-hz-inner">
        <Reveal>
          <h2 className="cta-hz-title">{title}</h2>
          <p className="cta-hz-text">{text}</p>
          <div className="cta-hz-actions">
            <BookingLink {...primary} />
            {secondary ? (
              <ArrowLink href={secondary.href}>{secondary.label}</ArrowLink>
            ) : (
              <CopyEmail email={site.email} label={emailLabel} />
            )}
          </div>
          {showLinks ? (
            <ul className="cta-hz-links">
              {links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noreferrer">
                    {link.label}
                    <span aria-hidden>↗</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </Reveal>
      </Container>
    </section>
  );
}
