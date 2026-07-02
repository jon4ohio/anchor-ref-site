import { getCurrentRelease } from "@/lib/content/release";
import { Section } from "@/components/ui/section";
import { StatusBadge } from "@/components/ui/status-badge";
import { RepoLink } from "@/components/ui/repo-link";

export function CurrentRelease() {
  const release = getCurrentRelease();

  return (
    <Section id="release" title="Current release" eyebrow="Governance">
      <div className="flex flex-wrap items-center gap-3">
        <p className="font-serif text-2xl">v{release.version}</p>
        <StatusBadge label={release.status} status={release.status} />
        <StatusBadge
          label={`Architecture ${release.architectureStability}`}
          status={release.architectureStability}
        />
      </div>
      <p className="prose prose-muted mt-4 text-sm text-muted">
        Released {release.date}
      </p>
      <p className="prose prose-muted mt-4">{release.summary}</p>
      <p className="mt-6 text-sm">
        <RepoLink docPath={release.docPath}>
          Full release notes in repository
        </RepoLink>
      </p>
    </Section>
  );
}
