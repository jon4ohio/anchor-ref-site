function resolveSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return configured;
  return "http://localhost:3000";
}

export const siteConfig = {
  name: "Anchor",
  tagline: "Shared project understanding for humans and AI.",
  license: "MIT",
  links: {
    github:
      process.env.NEXT_PUBLIC_GITHUB_URL ??
      "https://github.com/jon4ohio/anchor-ref-site",
    docs:
      process.env.NEXT_PUBLIC_DOCS_URL ??
      "https://github.com/jon4ohio/anchor-ref-site/tree/main/docs",
    gettingStarted:
      process.env.NEXT_PUBLIC_GETTING_STARTED_URL ??
      "https://github.com/jon4ohio/anchor-ref-site/blob/main/README.md",
    validation:
      process.env.NEXT_PUBLIC_VALIDATION_URL ??
      "https://github.com/jon4ohio/anchor-ref-site/blob/main/anchor/validation.md",
    framework: "https://github.com/jon4ohio/anchor",
    community: process.env.NEXT_PUBLIC_COMMUNITY_URL ?? "",
    examples: process.env.NEXT_PUBLIC_EXAMPLES_URL ?? "",
    adrTemplates: process.env.NEXT_PUBLIC_ADR_TEMPLATES_URL ?? "",
    aiSkills: process.env.NEXT_PUBLIC_AI_SKILLS_URL ?? "",
  },
  siteUrl: resolveSiteUrl(),
  repoBranch: "main",
} as const;

export const navItems = [
  { label: "What", href: "#what" },
  { label: "Why", href: "#why" },
  { label: "How", href: "#how" },
  { label: "Principles", href: "#principles" },
  { label: "Release", href: "#release" },
  { label: "Validation", href: "#validation" },
  { label: "Evidence", href: "#evidence-window" },
  { label: "Questions", href: "#questions" },
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "Resources", href: "#resources" },
  { label: "Participate", href: "#participate" },
] as const;
