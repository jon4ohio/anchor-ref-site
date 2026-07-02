import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  wide?: boolean;
  className?: string;
};

export function Container({ children, wide = false, className = "" }: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full px-6 ${wide ? "max-w-[var(--wide-width)]" : "max-w-[var(--prose-width)]"} ${className}`}
    >
      {children}
    </div>
  );
}
