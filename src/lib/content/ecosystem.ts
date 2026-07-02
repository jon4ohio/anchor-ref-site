import fs from "fs";

import { parseMarkdownTable } from "./parse-frontmatter";
import { resolveDocPath } from "./paths";
import type { CompanionCapability } from "./types";

export function getEcosystem(): {
  intro: string;
  capabilities: CompanionCapability[];
  docPath: string;
} {
  const docPath = "docs/ecosystem.md";
  const raw = fs.readFileSync(resolveDocPath("ecosystem.md"), "utf-8");

  const introMatch = raw.match(
    /# Ecosystem\s*\n\n([\s\S]*?)(?=\n## |\n\| )/,
  );
  const intro = introMatch ? introMatch[1].trim() : "";

  const rows = parseMarkdownTable(raw, "Companion Capabilities");

  const capabilities: CompanionCapability[] = rows.map((row) => ({
    capability: row.Capability ?? "",
    companionProject: row["Companion Project"] ?? "",
    purpose: row.Purpose ?? "",
  }));

  return { intro, capabilities, docPath };
}
