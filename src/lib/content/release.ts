import fs from "fs";

import { parseFrontmatter, excerptAfterHeading } from "./parse-frontmatter";
import { resolveAnchorPath } from "./paths";
import type { Release } from "./types";

export function getCurrentRelease(): Release {
  const docPath = "anchor/releases/v0.2.md";
  const raw = fs.readFileSync(resolveAnchorPath("releases", "v0.2.md"), "utf-8");
  const { data, content } = parseFrontmatter(raw);

  return {
    version: data.version ?? "0.2",
    date: data.date ?? "",
    status: data.status ?? "current",
    architectureStability: data.architectureStability ?? "stable",
    summary: excerptAfterHeading(content, "Summary", 2),
    docPath,
  };
}
