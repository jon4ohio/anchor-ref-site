import { getSiteExcerpt } from "@/lib/content/experience";
import { Section } from "@/components/ui/section";
import { RepoLink } from "@/components/ui/repo-link";

function renderParagraphs(content: string) {
  return content
    .split(/\n\n+/)
    .filter(Boolean)
    .map((paragraph) => (
      <p key={paragraph.slice(0, 40)} className="prose-muted">
        {paragraph.replace(/\*\*([^*]+)\*\*/g, "$1").replace(/\n/g, " ")}
      </p>
    ));
}

export function WhatIsAnchor() {
  const content = getSiteExcerpt("what");

  return (
    <Section id="what" title="What is Anchor?">
      <div className="prose space-y-4">{renderParagraphs(content)}</div>
      <p className="mt-6 text-sm">
        <RepoLink docPath="anchor/context.md">
          Read full context in the repository
        </RepoLink>
      </p>
    </Section>
  );
}
