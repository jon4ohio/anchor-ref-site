import { getValidationStatus } from "@/lib/content/validation";
import { getEvidenceWindowSummary } from "@/lib/content/experience";
import { Section } from "@/components/ui/section";
import { StatusBadge } from "@/components/ui/status-badge";
import { RepoLink } from "@/components/ui/repo-link";

export function EvidenceWindow() {
  const validation = getValidationStatus();
  const summary = getEvidenceWindowSummary();

  return (
    <Section id="evidence-window" title="Evidence Window" eyebrow="Collecting observations">
      <StatusBadge
        label={`Evidence Window: ${validation.evidenceWindow}`}
        status={validation.evidenceWindow}
      />
      <p className="prose prose-muted mt-6">{summary}</p>
      <p className="mt-6 text-sm">
        <RepoLink docPath="anchor/evidence/README.md">
          How to record evidence
        </RepoLink>
        {" · "}
        <RepoLink docPath={validation.docPath}>Validation details</RepoLink>
      </p>
    </Section>
  );
}
