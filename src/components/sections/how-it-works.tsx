import { Section } from "@/components/ui/section";
import { Diagram } from "@/components/ui/diagram";
import { RepoLink } from "@/components/ui/repo-link";

const howItWorksDiagram = `Humans
    │
    ▼
 Anchor
(shared understanding)
    ▲
    │
AI Assistants`;

export function HowItWorks() {
  return (
    <Section id="how" title="How Anchor works" wide>
      <div className="max-w-[var(--prose-width)]">
        <p className="prose prose-muted mb-8">
          Anchor sits between human contributors and AI assistants as a shared
          layer of project understanding. It complements documentation and
          workflows rather than replacing them.
        </p>
        <Diagram label="Humans and AI assistants share understanding through Anchor">
          {howItWorksDiagram}
        </Diagram>
        <p className="mt-6 text-sm text-muted">
          <RepoLink docPath="anchor/context.md">
            Collaboration model in repository
          </RepoLink>
        </p>
      </div>
    </Section>
  );
}
