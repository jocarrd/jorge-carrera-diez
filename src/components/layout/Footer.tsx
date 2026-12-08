import { getCopy, site } from "@/content";
import type { Locale } from "@/i18n/config";
import { routePath } from "@/i18n/routes";

export function Footer({ locale }: { locale: Locale }) {
  const copy = getCopy(locale);

  const links = [
    ...copy.nav.items
      .filter((item) => item.key === "services" || item.key === "projects")
      .map((item) => ({
        label: item.label,
        href: routePath(locale, item.key),
        external: false,
      })),
    { label: "LinkedIn", href: site.linkedin, external: true },
    { label: "GitHub", href: site.github, external: true },
    {
      label: copy.footer.contact,
      href: `mailto:${site.email}`,
      external: false,
    },
  ];

  return (
    <footer className="site-footer on-dark">
      <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-4 px-[22px] py-8 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-[14px] font-medium text-[var(--foreground)]">
            {site.domain}
          </p>
          <p className="mt-1.5 text-[14px] leading-[1.6] text-[var(--muted)]">
            {site.name} - {copy.footer.tagline}
          </p>
        </div>
        <nav className="-mx-3 flex flex-wrap items-center gap-x-1">
          {links.map((link) => (
            <a
              key={link.href}
              className="inline-flex min-h-11 items-center rounded-full px-3 text-[14px] text-[var(--muted)] transition-colors hover:text-[var(--accent-text)]"
              href={link.href}
              rel={link.external ? "noreferrer" : undefined}
              target={link.external ? "_blank" : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
