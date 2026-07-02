import { getValidationStatus } from "@/lib/content/validation";
import { Section } from "@/components/ui/section";
import { RepoLink } from "@/components/ui/repo-link";

export function CurrentQuestions() {
  const validation = getValidationStatus();

  return (
    <Section id="questions" title="Current questions" eyebrow="Open, not settled">
      <p className="prose prose-muted mb-6">
        These questions guide the current validation phase. Findings from
        independent projects help answer them with evidence.
      </p>
      <ol className="list-decimal space-y-3 pl-5 text-muted">
        {validation.questions.map((question) => (
          <li key={question}>{question}</li>
        ))}
      </ol>
      <p className="mt-6 text-sm">
        <RepoLink docPath={validation.docPath}>
          Questions maintained in validation.md
        </RepoLink>
      </p>
    </Section>
  );
}
