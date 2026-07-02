import { getPrinciples } from "@/lib/content/experience";
import { Section } from "@/components/ui/section";
import { RepoLink } from "@/components/ui/repo-link";

export function Principles() {
  const principles = getPrinciples();

  return (
    <Section id="principles" title="Core principles" wide>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {principles.map((principle) => (
          <article
            key={principle.title}
            className="rounded border border-border bg-surface p-6"
          >
            <h3 className="font-serif text-lg font-normal">{principle.title}</h3>
            <p className="mt-2 text-sm text-muted">{principle.description}</p>
          </article>
        ))}
      </div>
      <p className="mt-8 text-sm">
        <RepoLink docPath="anchor/context.md">
          Principles defined in context.md
        </RepoLink>
      </p>
    </Section>
  );
}
