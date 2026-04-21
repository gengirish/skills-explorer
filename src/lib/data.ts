import fs from "node:fs";
import path from "node:path";
import type { SkillsData } from "./types";

let cache: SkillsData | null = null;

export function loadSkills(): SkillsData {
  if (cache) return cache;
  const file = path.join(process.cwd(), "public", "skills.json");
  if (!fs.existsSync(file)) {
    return {
      generatedAt: new Date().toISOString(),
      totals: { skills: 0, repos: 0, domains: 0 },
      byRepo: {},
      byTag: {},
      byTier: {},
      domains: [],
      repos: {},
      skills: [],
    };
  }
  const raw = fs.readFileSync(file, "utf8");
  cache = JSON.parse(raw) as SkillsData;
  return cache;
}
