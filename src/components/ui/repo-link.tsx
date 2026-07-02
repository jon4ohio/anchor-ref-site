import { siteConfig } from "@/lib/content/site-config";
import { toRepoBlobUrl } from "@/lib/content/paths";

type RepoLinkProps = {
  docPath: string;
  children: React.ReactNode;
  className?: string;
};

export function RepoLink({ docPath, children, className = "" }: RepoLinkProps) {
  const href = toRepoBlobUrl(
    siteConfig.links.github,
    docPath,
    siteConfig.repoBranch,
  );

  return (
    <a
      href={href}
      className={`text-accent underline decoration-accent underline-offset-2 hover:decoration-accent ${className}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <span className="sr-only"> (opens in new tab)</span>
    </a>
  );
}
