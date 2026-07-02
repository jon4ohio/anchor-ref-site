import { siteConfig } from "@/lib/content/site-config";
import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/link-button";

export function Hero() {
  return (
    <section className="border-b border-border py-20 md:py-28">
      <Container>
        <p className="mb-4 text-sm font-medium uppercase tracking-wider text-muted">
          Validation environment
        </p>
        <h1 className="font-serif text-4xl font-normal leading-tight tracking-tight md:text-5xl">
          {siteConfig.tagline}
        </h1>
        <p className="prose prose-muted mt-6 text-lg">
          Anchor is a lightweight coordination framework for shared project
          understanding. This repository demonstrates Anchor in practice —
          governance, releases, and evidence are observable, not just described.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <LinkButton href={siteConfig.links.github} external variant="primary">
            View on GitHub
          </LinkButton>
          <LinkButton href={siteConfig.links.docs} external variant="secondary">
            Read the documentation
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
