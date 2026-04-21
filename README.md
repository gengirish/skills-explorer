# Skills Explorer

A Next.js app that renders a fast, searchable, filterable explorer for the open-source agent-skills catalog, with sidebar facets, treemap, stat cards, and per-skill install instructions.

## What it does

- **Adapter** (`scripts/scan-skills.mjs`) reshapes `../skills-mcp/data/catalog.json` (built directly from upstream GitHub by `skills-mcp/scripts/build-catalog.mjs` — no local clones required) into `public/skills.json`. Aggregates per-repo, per-tag, and per-tier counts for the sidebar.
- **UI** (`src/`) is an App-Router Next.js + Tailwind dashboard:
  - **Sidebar** — domain & repository facets with live counts
  - **Treemap** — distribution of skills across domains (clickable to filter)
  - **Stat cards** — totals, top domain, top repo, tier breakdown bar
  - **Searchable grid** — fuzzy search across name/description/tags/repo via Fuse.js, with pagination
  - **Skill modal** — full description, all tags, install path, and a copy-paste PowerShell command to drop the skill into `~/.cursor/skills/`

## Stats from your workspace

| Metric | Value |
|---|---|
| Skills indexed | **6,998** |
| Repositories | **11 active** (of 17 cloned; 6 are README-only marketplaces/lists) |
| Domains | **20** + "Other" |
| Skipped by default | `claude-skill-registry` (227k files) |

## Run

```powershell
cd ../skills-mcp
$env:GITHUB_TOKEN = "ghp_xxx"
npm install
npm run build:catalog        # builds skills-mcp/data/catalog.json from GitHub

cd ../skills-explorer
npm install
npm run scan                 # reshapes catalog -> public/skills.json
npm run dev                  # http://localhost:3000
```

A fine-grained PAT with public-repo read access is enough; without it, GitHub limits unauthenticated requests to 60 req/hr.

## Re-scan

After refreshing the catalog (e.g. via `cd ../skills-mcp && npm run build:catalog`):

```powershell
npm run scan
```

To include the giant aggregator (will produce a ~150 MB JSON):

```powershell
cd ../skills-mcp && npm run build:catalog -- --include-registry
cd ../skills-explorer && npm run scan
```

## Domains

| ID | Label |
|---|---|
| `testing` | Testing & QA |
| `debugging` | Debugging |
| `security` | Security |
| `devops` | DevOps & Infra |
| `data` | Data & Databases |
| `ai-ml` | AI / ML / LLM |
| `frontend` | Frontend & UI |
| `mobile` | Mobile |
| `backend` | Backend & APIs |
| `documents` | Documents |
| `git-collab` | Git & Collaboration |
| `performance` | Performance |
| `design` | Design & Creative |
| `marketing-content` | Marketing & Content |
| `business-pm` | Business & PM |
| `automation` | Automation & Integrations |
| `meta-skills` | Meta (Skills & Cursor) |
| `documentation` | Documentation |
| `blockchain` | Blockchain & Web3 |
| `other` | Fallback |

Edit `../skills-mcp/scripts/classify.mjs` → `DOMAINS` to tweak rules (shared with the MCP catalog builder). Then `cd ../skills-mcp && npm run build:catalog -- --force && cd ../skills-explorer && npm run scan`.

## Architecture

```
skills-explorer/
├── scripts/scan-skills.mjs    # ⟵ adapter: catalog.json -> skills.json
├── public/skills.json         # ⟵ generated artifact (committed)
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   └── page.tsx           # loads skills.json server-side
│   ├── components/
│   │   ├── Explorer.tsx       # client root
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx        # domain + repo facets
│   │   ├── StatCards.tsx      # KPI cards + tier bars
│   │   ├── DomainTreemap.tsx  # SVG treemap (no chart deps)
│   │   ├── SkillCard.tsx
│   │   └── SkillModal.tsx
│   └── lib/
│       ├── data.ts            # server-side JSON loader
│       ├── types.ts
│       └── clsx.ts
└── package.json
```

No external chart library — the treemap is hand-rolled SVG (~70 lines).
