export type Domain = {
  id: string;
  label: string;
  icon: string;
  color: string;
};

export type RepoMeta = {
  key: string;
  label: string;
  upstream: string;
  tier: string;
};

export type Skill = {
  id: string;
  slug: string;
  name: string;
  description: string;
  tags: string[];
  primaryTag: string;
  repo: string;
  repoLabel: string;
  tier: string;
  upstream: string;
  path: string;
  pathSegments: string[];
};

export type SkillsData = {
  generatedAt: string;
  totals: { skills: number; repos: number; domains: number };
  byRepo: Record<string, number>;
  byTag: Record<string, number>;
  byTier: Record<string, number>;
  domains: Domain[];
  repos: Record<string, RepoMeta>;
  skills: Skill[];
};
