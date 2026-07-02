import { getCurrentRelease } from "@/lib/content/release";
import { siteConfig } from "@/lib/content/site-config";
import { Container } from "@/components/ui/container";
import { RepoLink } from "@/components/ui/repo-link";

export function SiteFooter() {
  const release = getCurrentRelease();

  return (
    <footer className="border-t border-border py-12">
      <Container wide>
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="font-serif text-lg">{siteConfig.name}</p>
            <p className="mt-2 text-sm text-muted">
              Shared project understanding for humans and AI.
            </p>
          </div>
          <div>
            <h2 className="text-sm font-medium">Links</h2>
            <ul className="mt-2 space-y-1 text-sm">
              <li>
                <a
                  href={siteConfig.links.github}
                  className="text-accent no-underline hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.links.docs}
                  className="text-accent no-underline hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Documentation
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              </li>
              <li>
                <RepoLink docPath="LICENSE">License ({siteConfig.license})</RepoLink>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-medium">Release</h2>
            <p className="mt-2 text-sm text-muted">
              Current: v{release.version} ({release.date})
            </p>
            <p className="mt-1 text-sm">
              <RepoLink docPath={release.docPath}>View release notes</RepoLink>
            </p>
          </div>
        </div>
        <p className="mt-10 border-t border-border pt-6 text-center text-xs text-muted">
          Anchor validation environment — repository is the source of truth.
        </p>
      </Container>
    </footer>
  );
}
