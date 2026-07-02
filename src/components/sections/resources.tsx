import { siteConfig } from "@/lib/content/site-config";
import { Section } from "@/components/ui/section";
import { RepoLink } from "@/components/ui/repo-link";

type ResourceItem = {
  label: string;
  href: string;
  optional?: boolean;
};

const requiredResources: ResourceItem[] = [
  { label: "GitHub repository", href: siteConfig.links.github },
  { label: "Documentation", href: siteConfig.links.docs },
  { label: "Getting started", href: siteConfig.links.gettingStarted },
  { label: "Validation invitation", href: siteConfig.links.validation },
];

function getOptionalResources(): ResourceItem[] {
  const optional: ResourceItem[] = [];

  if (siteConfig.links.examples) {
    optional.push({ label: "Example projects", href: siteConfig.links.examples, optional: true });
  }
  if (siteConfig.links.adrTemplates) {
    optional.push({ label: "ADR templates", href: siteConfig.links.adrTemplates, optional: true });
  }
  if (siteConfig.links.aiSkills) {
    optional.push({ label: "AI Skills", href: siteConfig.links.aiSkills, optional: true });
  }

  optional.push({
    label: "ADR index (this repository)",
    href: `${siteConfig.links.github}/tree/${siteConfig.repoBranch}/anchor/decisions`,
    optional: true,
  });

  return optional;
}

export function Resources() {
  const optionalResources = getOptionalResources();

  return (
    <Section id="resources" title="Resources">
      <div className="space-y-8">
        <div>
          <h3 className="text-sm font-medium uppercase tracking-wider text-muted">
            Required adoption materials
          </h3>
          <ul className="mt-4 space-y-2">
            {requiredResources.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="text-accent no-underline hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.label}
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-medium uppercase tracking-wider text-muted">
            Optional resources
          </h3>
          <ul className="mt-4 space-y-2">
            {optionalResources.map((item) => (
              <li key={item.label} className="text-muted">
                <a
                  href={item.href}
                  className="text-accent no-underline hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.label}
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
                {item.optional ? (
                  <span className="ml-2 text-xs text-muted">(optional)</span>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-6 text-sm">
        <RepoLink docPath="CONTRIBUTING.md">Contribution guide</RepoLink>
      </p>
    </Section>
  );
}
