import { getParticipationSummary } from "@/lib/content/experience";
import { siteConfig } from "@/lib/content/site-config";
import { Section } from "@/components/ui/section";
import { LinkButton } from "@/components/ui/link-button";
import { RepoLink } from "@/components/ui/repo-link";

export function CallForValidation() {
  const summary = getParticipationSummary();

  return (
    <Section id="participate" title="Call for validation projects" bordered={false}>
      <p className="prose prose-muted">{summary}</p>
      <p className="prose prose-muted mt-4">
        Anchor is not presented as complete. The framework evolves through
        evidence gathered during validation — your observations help answer
        the open questions above.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <LinkButton href={siteConfig.links.validation} external variant="primary">
          Join validation
        </LinkButton>
        <LinkButton href={siteConfig.links.github} external variant="secondary">
          Contribute on GitHub
        </LinkButton>
      </div>
      <p className="mt-6 text-sm">
        <RepoLink docPath="anchor/validation.md">
          Full participation guide
        </RepoLink>
      </p>
    </Section>
  );
}
