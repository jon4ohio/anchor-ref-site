import fs from "fs";

import { parseFrontmatter, excerptAfterHeading } from "./parse-frontmatter";
import { resolveAnchorPath } from "./paths";

function readAnchor(...segments: string[]): string {
  return fs.readFileSync(resolveAnchorPath(...segments), "utf-8");
}

export function getSiteExcerpt(marker: string): string {
  const raw = readAnchor("context.md");
  const { content } = parseFrontmatter(raw);
  const pattern = new RegExp(
    `<!--\\s*site:${marker}\\s*-->([\\s\\S]*?)<!--\\s*/site:${marker}\\s*-->`,
    "i",
  );
  const match = content.match(pattern);
  return match ? match[1].trim() : "";
}

export function getWhyProblems(): string[] {
  const raw = readAnchor("context.md");
  const { content } = parseFrontmatter(raw);
  const whySection = content.match(
    /<!--\s*site:why\s*-->([\s\S]*?)<!--\s*\/site:why\s*-->/i,
  );

  if (!whySection) {
    return [];
  }

  const bullets = whySection[1].match(/- \*\*([^*]+)\*\*/g);
  return bullets
    ? bullets.map((item) => item.replace(/- \*\*([^*]+)\*\*.*/, "$1"))
    : [];
}

export function getWhySummary(): string {
  const raw = readAnchor("context.md");
  const { content } = parseFrontmatter(raw);
  const whySection = content.match(
    /<!--\s*site:why\s*-->([\s\S]*?)<!--\s*\/site:why\s*-->/i,
  );

  if (!whySection) {
    return "";
  }

  const paragraphs = whySection[1]
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter((p) => p && !p.startsWith("-"));

  return paragraphs[paragraphs.length - 1] ?? "";
}

export function getPrinciples() {
  const raw = readAnchor("context.md");
  const { content } = parseFrontmatter(raw);
  const principlesBlock = content.match(
    /<!--\s*site:principles\s*-->([\s\S]*?)<!--\s*\/site:principles\s*-->/i,
  );

  if (!principlesBlock) {
    return [];
  }

  const sections = principlesBlock[1].split(/\n### /).slice(1);
  return sections.map((section) => {
    const [titleLine, ...rest] = section.split("\n");
    return {
      title: titleLine.trim(),
      description: rest.join("\n").trim(),
    };
  });
}

export function getValidationSummary(): string {
  const raw = readAnchor("validation.md");
  const { content } = parseFrontmatter(raw);
  return excerptAfterHeading(content, "Validation Status", 2);
}

export function getEvidenceWindowSummary(): string {
  const raw = readAnchor("validation.md");
  const { content } = parseFrontmatter(raw);
  return excerptAfterHeading(content, "Evidence Window", 2);
}

export function getParticipationSummary(): string {
  const raw = readAnchor("validation.md");
  const { content } = parseFrontmatter(raw);
  return excerptAfterHeading(content, "How to Participate", 2);
}
