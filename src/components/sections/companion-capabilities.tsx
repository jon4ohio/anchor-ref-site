import { getEcosystem } from "@/lib/content/ecosystem";
import { Section } from "@/components/ui/section";
import { RepoLink } from "@/components/ui/repo-link";

export function CompanionCapabilities() {
  const ecosystem = getEcosystem();

  return (
    <Section id="ecosystem" title="Companion capabilities" wide>
      <p className="prose prose-muted mb-8 max-w-[var(--prose-width)]">
        {ecosystem.intro}
      </p>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[32rem] border-collapse text-sm">
          <caption className="sr-only">Companion capabilities</caption>
          <thead>
            <tr className="border-b border-border text-left">
              <th scope="col" className="py-3 pr-4 font-medium">
                Capability
              </th>
              <th scope="col" className="py-3 pr-4 font-medium">
                Companion project
              </th>
              <th scope="col" className="py-3 font-medium">
                Purpose
              </th>
            </tr>
          </thead>
          <tbody>
            {ecosystem.capabilities.map((item) => (
              <tr key={item.capability} className="border-b border-border">
                <td className="py-3 pr-4 align-top">{item.capability}</td>
                <td className="py-3 pr-4 align-top font-medium">
                  {item.companionProject}
                </td>
                <td className="py-3 align-top text-muted">{item.purpose}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-6 text-sm text-muted">
        Companion capabilities are optional — Anchor remains understandable
        without them.
      </p>
      <p className="mt-4 text-sm">
        <RepoLink docPath={ecosystem.docPath}>
          Authoritative ecosystem description
        </RepoLink>
      </p>
    </Section>
  );
}
