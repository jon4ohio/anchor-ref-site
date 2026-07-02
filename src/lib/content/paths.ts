import path from "path";

export function getRepoRoot(): string {
  return process.cwd();
}

export function resolveDocPath(...segments: string[]): string {
  return path.join(getRepoRoot(), "docs", ...segments);
}

export function resolveAnchorPath(...segments: string[]): string {
  return path.join(getRepoRoot(), "anchor", ...segments);
}

export function toRepoBlobUrl(
  githubUrl: string,
  docPath: string,
  branch = "main",
): string {
  const base = githubUrl.replace(/\/$/, "");
  const normalizedPath = docPath.replace(/^\//, "");
  return `${base}/blob/${branch}/${normalizedPath}`;
}
