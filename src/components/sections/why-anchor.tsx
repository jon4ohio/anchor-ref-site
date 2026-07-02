import { getWhyProblems, getWhySummary } from "@/lib/content/experience";
import { Section } from "@/components/ui/section";
import { RepoLink } from "@/components/ui/repo-link";

export function WhyAnchor() {
  const problems = getWhyProblems();
  const summary = getWhySummary();

  return (
    <Section id="why" title="Why Anchor exists">
      <p className="prose prose-muted mb-6">
        Software projects increasingly involve multiple AI assistants alongside
        human contributors. Each session starts fresh. Knowledge fragments across
        conversations, tickets, and ad-hoc notes.
      </p>
      <ul className="mb-6 list-disc space-y-2 pl-5 text-muted">
        {problems.map((problem) => (
          <li key={problem}>{problem}</li>
        ))}
      </ul>
      <p className="prose prose-muted">{summary}</p>
      <p className="mt-6 text-sm">
        <RepoLink docPath="anchor/context.md">
          See problems and rationale in context.md
        </RepoLink>
      </p>
    </Section>
  );
}
