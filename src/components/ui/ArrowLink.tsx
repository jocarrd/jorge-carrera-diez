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
      <span aria-hidden className="link-arrow-line" />
    </Link>
  );
}
