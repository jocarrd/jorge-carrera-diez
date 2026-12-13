"use client";

import { pageview } from "@vercel/analytics";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { site } from "@/content/site";
import type { BookingSource } from "@/types/booking";

type BookingLinkProps = {
  source: BookingSource;
  label: string;
  newTabLabel: string;
  variant?: "primary" | "secondary";
  tone?: "light" | "dark";
};

export function BookingLink({
  source,
  label,
  newTabLabel,
  variant,
  tone,
}: BookingLinkProps) {
  return (
    <ButtonLink
      href={site.booking}
      target="_blank"
      rel="noopener noreferrer"
      variant={variant}
      tone={tone}
      onClick={() => pageview({ path: `/reservar/${source}` })}
    >
      {label}
      <span className="sr-only"> ({newTabLabel})</span>
    </ButtonLink>
  );
}
