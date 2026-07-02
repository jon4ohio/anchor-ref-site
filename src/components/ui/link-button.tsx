import type { ReactNode } from "react";

type LinkButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
  className?: string;
};

export function LinkButton({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
}: LinkButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded px-5 py-2.5 text-sm font-medium transition-colors";
  const variants = {
    primary: "bg-accent text-white hover:bg-accent-hover",
    secondary:
      "border border-border bg-surface text-foreground hover:border-accent hover:text-accent",
  };

  return (
    <a
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
    >
      {children}
      {external ? (
        <span className="sr-only"> (opens in new tab)</span>
      ) : null}
    </a>
  );
}
