import fs from "fs";

import {
  parseFrontmatter,
  extractSection,
  extractBulletList,
} from "./parse-frontmatter";
import { resolveAnchorPath } from "./paths";
import type { ValidationStatus } from "./types";

export function getValidationStatus(): ValidationStatus {
  const docPath = "anchor/validation.md";
  const raw = fs.readFileSync(resolveAnchorPath("validation.md"), "utf-8");
  const { data, content } = parseFrontmatter(raw);

  const questionsSection = extractSection(content, "Current Questions");
  const questions = questionsSection ? extractBulletList(questionsSection) : [];

  return {
    status: data.status ?? "open",
    evidenceWindow: data.evidenceWindow ?? "open",
    phase: data.phase ?? "validation",
    body: content,
    questions,
    docPath,
  };
}
