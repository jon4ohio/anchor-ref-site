export type Release = {
  version: string;
  date: string;
  status: string;
  architectureStability: string;
  summary: string;
  docPath: string;
};

export type ValidationStatus = {
  status: string;
  evidenceWindow: string;
  phase: string;
  body: string;
  questions: string[];
  docPath: string;
};

export type CompanionCapability = {
  capability: string;
  companionProject: string;
  purpose: string;
};

export type Principle = {
  title: string;
  description: string;
};

export type SiteSection = {
  title: string;
  content: string;
};
