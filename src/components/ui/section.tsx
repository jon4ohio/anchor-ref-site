import type { ReactNode } from "react";

import { Container } from "./container";

type SectionProps = {
  id?: string;
  title?: string;
  eyebrow?: string;
  children: ReactNode;
  wide?: boolean;
  bordered?: boolean;
  className?: string;
};

export function Section({
  id,
  title,
  eyebrow,
  children,
  wide = false,
  bordered = true,
  className = "",
}: SectionProps) {
  return (
    <section
      id={id}
      className={`py-16 md:py-20 ${bordered ? "border-b border-border" : ""} ${className}`}
      aria-labelledby={title ? `${id}-heading` : undefined}
    >
      <Container wide={wide}>
        {eyebrow ? (
          <p className="mb-2 text-sm font-medium uppercase tracking-wider text-muted">
            {eyebrow}
          </p>
        ) : null}
        {title ? (
          <h2
            id={id ? `${id}-heading` : undefined}
            className="mb-8 font-serif text-3xl font-normal tracking-tight md:text-4xl"
          >
            {title}
          </h2>
        ) : null}
        {children}
      </Container>
    </section>
  );
}
