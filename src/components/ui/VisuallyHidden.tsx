import type { ComponentPropsWithoutRef } from "react";

type VisuallyHiddenProps = ComponentPropsWithoutRef<"span">;

export function VisuallyHidden({
  className,
  children,
  ...rest
}: VisuallyHiddenProps) {
  const mergedClassName = ["visually-hidden", className]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={mergedClassName} {...rest}>
      {children}
    </span>
  );
}
