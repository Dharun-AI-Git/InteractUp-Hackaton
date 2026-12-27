import type { AnchorHTMLAttributes, ReactNode } from "react";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href?: string; children?: ReactNode };

/** next/link → plain anchor, with in-page hrefs rewritten for a file:// preview. */
export default function Link({ href = "#", children, ...rest }: Props) {
  const to =
    href === "/" ? "#hero" : href === "/events" ? "#events" : href.startsWith("/#") ? href.slice(1) : href;
  return (
    <a href={to} {...rest}>
      {children}
    </a>
  );
}
