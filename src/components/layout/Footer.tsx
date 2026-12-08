import Link from "next/link";
import { getCopy, site } from "@/content";
import type { Locale } from "@/i18n/config";
import { routePath } from "@/i18n/routes";
import type { RouteKey } from "@/i18n/routes";

const caseRoutes: { route: RouteKey; label: string }[] = [
  { route: "snowy", label: "Snowy" },
  { route: "eqx", label: "EQx" },
  { route: "vcr", label: "VCr" },
  { route: "lariojameteo", label: "LaRiojaMeteo" },
];

export function Footer({ locale }: { locale: Locale }) {
  const copy = getCopy(locale);
  const year = new Date().getFullYear();

  const columns = [
    {
      title: copy.footer.pagesLabel,
      links: copy.nav.items.map((item) => ({
        label: item.label,
        href: routePath(locale, item.key),
        external: false,
      })),
    },
    {
      title: copy.footer.casesLabel,
      links: caseRoutes.map((item) => ({
        label: item.label,
        href: routePath(locale, item.route),
        external: false,
      })),
    },
    {
      title: copy.footer.profilesLabel,
      links: [
        { label: "LinkedIn", href: site.linkedin, external: true },
        { label: "GitHub", href: site.github, external: true },
        { label: "X", href: site.x, external: true },
        { label: "Malt", href: site.malt, external: true },
      ],
    },
  ];

  return (
    <footer className="site-footer on-dark">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <p className="footer-name">{site.name}</p>
            <p className="footer-tagline">{copy.footer.tagline}</p>
            <a className="footer-mail" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </div>
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="footer-col-title">{column.title}</p>
              <ul className="footer-list">
                {column.links.map((link) => (
                  <li key={link.href}>
                    {link.external ? (
                      <a
                        className="footer-link"
                        href={link.href}
                        rel="noreferrer"
                        target="_blank"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link className="footer-link" href={link.href}>
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="footer-legal">
          © {year} {site.name}. {copy.footer.rights}
        </p>
      </div>
    </footer>
  );
}
