import Link from "next/link";

import { navItems, siteConfig } from "@/lib/content/site-config";
import { Container } from "@/components/ui/container";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <Container wide>
        <div className="flex flex-col gap-4 py-4 md:flex-row md:items-center md:justify-between">
          <Link
            href="/"
            className="font-serif text-xl font-normal tracking-tight text-foreground no-underline hover:text-accent"
          >
            {siteConfig.name}
          </Link>
          <nav aria-label="Primary">
            <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-muted no-underline hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </header>
  );
}
