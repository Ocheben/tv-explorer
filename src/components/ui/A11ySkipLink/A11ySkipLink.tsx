import type { AnchorHTMLAttributes } from "react";
import styles from "./A11ySkipLink.module.scss";

type A11ySkipLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href?: string;
};

export function A11ySkipLink({
  href = "#main-content",
  children = "Skip to main content",
  className,
  ...rest
}: A11ySkipLinkProps) {
  const mergedClassName = [styles.skipLink, className]
    .filter(Boolean)
    .join(" ");

  return (
    <a href={href} className={mergedClassName} {...rest}>
      {children}
    </a>
  );
}
