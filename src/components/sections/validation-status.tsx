import { getValidationStatus } from "@/lib/content/validation";
import { getValidationSummary } from "@/lib/content/experience";
import { Section } from "@/components/ui/section";
import { StatusBadge } from "@/components/ui/status-badge";
import { RepoLink } from "@/components/ui/repo-link";

export function ValidationStatus() {
  const validation = getValidationStatus();
  const summary = getValidationSummary();

  return (
    <Section id="validation" title="Validation status" eyebrow="Ongoing process">
      <div className="flex flex-wrap items-center gap-3">
        <StatusBadge label={`Phase: ${validation.phase}`} status="open" />
        <StatusBadge label={`Status: ${validation.status}`} status={validation.status} />
      </div>
      <p className="prose prose-muted mt-6">{summary}</p>
      <p className="mt-6 text-sm">
        <RepoLink docPath={validation.docPath}>
          Validation process in repository
        </RepoLink>
      </p>
    </Section>
  );
}
