#!/usr/bin/env node
/**
 * Re-shapes ../skills-mcp/data/catalog.json into the SkillsData layout the
 * Next.js UI consumes (public/skills.json).
 *
 * Previously this script walked locally cloned repos. Now everything is
 * GitHub-driven via skills-mcp/scripts/build-catalog.mjs; this is just a thin
 * adapter that aggregates totals and rewrites field names.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CATALOG = path.resolve(__dirname, "../../skills-mcp/data/catalog.json");
const OUT = path.resolve(__dirname, "../public/skills.json");

if (!fs.existsSync(CATALOG)) {
  console.error(`ERROR: ${CATALOG} not found.`);
  console.error(
    `Run \`cd ../skills-mcp && npm run build:catalog\` first ` +
      `(set GITHUB_TOKEN to avoid rate limits).`
  );
  process.exit(1);
}

const catalog = JSON.parse(fs.readFileSync(CATALOG, "utf8"));

// Re-shape skills: catalog uses repoPath; UI uses path (full repo-prefixed).
const skills = catalog.skills.map((s) => ({
  id: s.id,
  slug: s.slug,
  name: s.name,
  description: s.description,
  tags: s.tags,
  primaryTag: s.primaryTag,
  repo: s.repo,
  repoLabel: s.repoLabel,
  tier: s.tier,
  upstream: s.upstream,
  path: s.id,
  pathSegments: s.pathSegments ?? s.id.split("/").slice(0, -1),
}));

// Aggregates the UI uses for filters and stat cards.
const byRepo = {};
const byTag = {};
const byTier = {};
const repos = {};
for (const s of skills) {
  byRepo[s.repo] = (byRepo[s.repo] ?? 0) + 1;
  byTier[s.tier] = (byTier[s.tier] ?? 0) + 1;
  for (const t of s.tags) byTag[t] = (byTag[t] ?? 0) + 1;
  if (!repos[s.repo]) {
    repos[s.repo] = {
      key: s.repo,
      label: s.repoLabel,
      upstream: s.upstream,
      tier: s.tier,
    };
  }
}

const out = {
  generatedAt: catalog.generatedAt,
  totals: {
    skills: skills.length,
    repos: Object.keys(byRepo).length,
    domains: catalog.domains?.length ?? 0,
  },
  byRepo,
  byTag,
  byTier,
  domains: catalog.domains ?? [],
  repos,
  skills,
};

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(out));
const sizeMb = (fs.statSync(OUT).size / 1024 / 1024).toFixed(2);
console.log(
  `Wrote ${skills.length} skills across ${Object.keys(byRepo).length} repos -> ${path.relative(process.cwd(), OUT)}`
);
console.log(`File size: ${sizeMb} MB`);
