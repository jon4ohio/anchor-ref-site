export type FrontmatterResult = {
  data: Record<string, string>;
  content: string;
};

export function parseFrontmatter(raw: string): FrontmatterResult {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);

  if (!match) {
    return { data: {}, content: raw.trim() };
  }

  const data: Record<string, string> = {};
  const lines = match[1].split("\n");

  for (const line of lines) {
    const colonIndex = line.indexOf(":");
    if (colonIndex === -1) {
      continue;
    }

    const key = line.slice(0, colonIndex).trim();
    let value = line.slice(colonIndex + 1).trim();

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    data[key] = value;
  }

  return { data, content: match[2].trim() };
}

export function extractSiteMarker(
  content: string,
  marker: string,
): string | null {
  const pattern = new RegExp(
    `<!--\\s*site:${marker}\\s*-->([\\s\\S]*?)<!--\\s*/site:${marker}\\s*-->`,
    "i",
  );
  const match = content.match(pattern);
  return match ? match[1].trim() : null;
}

export function extractSection(content: string, heading: string): string | null {
  const pattern = new RegExp(
    `## ${heading}\\s*\\n([\\s\\S]*?)(?=\\n## |$)`,
    "i",
  );
  const match = content.match(pattern);
  return match ? match[1].trim() : null;
}

export function extractBulletList(section: string): string[] {
  return section
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.startsWith("- "))
    .map((line) => line.replace(/^- /, "").trim());
}

export function markdownToPlainParagraphs(markdown: string): string[] {
  return markdown
    .split(/\n\n+/)
    .map((block) =>
      block
        .replace(/^#+\s+/gm, "")
        .replace(/\*\*([^*]+)\*\*/g, "$1")
        .replace(/\n/g, " ")
        .trim(),
    )
    .filter(Boolean);
}

export function parsePrinciples(markdown: string): Array<{
  title: string;
  description: string;
}> {
  const sections = markdown.split(/\n### /).slice(1);

  return sections.map((section) => {
    const [titleLine, ...rest] = section.split("\n");
    return {
      title: titleLine.trim(),
      description: rest.join("\n").trim(),
    };
  });
}

export function parseMarkdownTable(
  content: string,
  tableHeading?: string,
): Array<Record<string, string>> {
  let searchContent = content;

  if (tableHeading) {
    const section = extractSection(content, tableHeading);
    if (!section) {
      return [];
    }
    searchContent = section;
  }

  const lines = searchContent.split("\n").filter((line) => line.includes("|"));
  if (lines.length < 2) {
    return [];
  }

  const headers = lines[0]
    .split("|")
    .map((cell) => cell.trim())
    .filter(Boolean);

  const rows: Array<Record<string, string>> = [];

  for (const line of lines.slice(2)) {
    const cells = line
      .split("|")
      .map((cell) => cell.trim())
      .filter(Boolean);

    if (cells.length !== headers.length) {
      continue;
    }

    const row: Record<string, string> = {};
    headers.forEach((header, index) => {
      row[header] = cells[index];
    });
    rows.push(row);
  }

  return rows;
}

export function excerptAfterHeading(
  content: string,
  heading: string,
  maxParagraphs = 2,
): string {
  const section = extractSection(content, heading);
  if (!section) {
    return "";
  }

  return markdownToPlainParagraphs(section).slice(0, maxParagraphs).join(" ");
}
