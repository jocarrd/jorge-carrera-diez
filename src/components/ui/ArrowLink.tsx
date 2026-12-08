import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function ArrowLink({
  children,
  className = "",
  ...props
}: ComponentProps<typeof Link> & { children: ReactNode }) {
  return (
    <Link className={`link-arrow ${className}`} {...props}>
      <span>{children}</span>
      <span aria-hidden className="link-arrow-dot">
        <svg viewBox="0 0 16 10">
          <path
            d="M10.5 1 15 5l-4.5 4M15 5H1"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="square"
          />
        </svg>
      </span>
    </Link>
  );
}
