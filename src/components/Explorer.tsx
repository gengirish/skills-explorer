"use client";

import { useMemo, useState } from "react";
import Fuse from "fuse.js";
import { Search, X } from "lucide-react";
import Header from "./Header";
import Sidebar from "./Sidebar";
import StatCards from "./StatCards";
import DomainTreemap from "./DomainTreemap";
import SkillCard from "./SkillCard";
import SkillModal from "./SkillModal";
import type { Skill, SkillsData } from "@/lib/types";

const PAGE_SIZE = 60;

export default function Explorer({ data }: { data: SkillsData }) {
  const [query, setQuery] = useState("");
  const [selectedDomain, setSelectedDomain] = useState<string | null>(null);
  const [selectedRepo, setSelectedRepo] = useState<string | null>(null);
  const [open, setOpen] = useState<Skill | null>(null);
  const [page, setPage] = useState(1);

  const fuse = useMemo(
    () =>
      new Fuse(data.skills, {
        keys: ["name", "description", "tags", "repoLabel"],
        threshold: 0.32,
        ignoreLocation: true,
        includeScore: false,
      }),
    [data.skills]
  );

  const filtered = useMemo(() => {
    let list: Skill[] = data.skills;
    if (query.trim()) {
      list = fuse.search(query.trim()).map((r) => r.item);
    }
    if (selectedDomain) {
      list = list.filter((s) => s.tags.includes(selectedDomain));
    }
    if (selectedRepo) {
      list = list.filter((s) => s.repo === selectedRepo);
    }
    return list;
  }, [data.skills, fuse, query, selectedDomain, selectedRepo]);

  const visible = filtered.slice(0, page * PAGE_SIZE);
  const hasMore = filtered.length > visible.length;

  function resetPage<T>(setter: (v: T) => void): (v: T) => void {
    return (v) => {
      setter(v);
      setPage(1);
    };
  }

  return (
    <div className="min-h-screen text-ink-100">
      <Header
        totalSkills={data.totals.skills}
        totalRepos={data.totals.repos}
        totalDomains={data.totals.domains}
      />

      <div className="mx-auto flex max-w-[1600px]">
        <Sidebar
          data={data}
          selectedDomain={selectedDomain}
          selectedRepo={selectedRepo}
          onSelectDomain={resetPage(setSelectedDomain)}
          onSelectRepo={resetPage(setSelectedRepo)}
        />

        <main className="flex min-w-0 flex-1 flex-col gap-4 p-6">
          <StatCards data={data} />

          <DomainTreemap
            data={data}
            selected={selectedDomain}
            onPick={resetPage(setSelectedDomain)}
          />

          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500" />
              <input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Search skills by name, description, repo, tag..."
                className="w-full rounded-lg border border-ink-800 bg-ink-900/60 py-2 pl-9 pr-9 text-sm text-ink-100 placeholder:text-ink-500 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-ink-500 hover:bg-ink-800 hover:text-ink-200"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <div className="text-xs text-ink-400">
              <span className="font-semibold text-ink-100 tabular-nums">
                {filtered.length.toLocaleString()}
              </span>{" "}
              {filtered.length === 1 ? "skill" : "skills"}
            </div>
          </div>

          <ActiveFilters
            query={query}
            selectedDomain={selectedDomain}
            selectedRepo={selectedRepo}
            data={data}
            onClearQuery={() => setQuery("")}
            onClearDomain={() => setSelectedDomain(null)}
            onClearRepo={() => setSelectedRepo(null)}
          />

          {visible.length === 0 ? (
            <div className="grid place-items-center rounded-xl border border-dashed border-ink-800 p-16 text-sm text-ink-400">
              No skills match these filters.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {visible.map((s) => (
                <SkillCard
                  key={s.id}
                  skill={s}
                  domains={data.domains}
                  onClick={() => setOpen(s)}
                />
              ))}
            </div>
          )}

          {hasMore && (
            <button
              onClick={() => setPage((p) => p + 1)}
              className="mx-auto mt-2 rounded-md border border-ink-700 px-4 py-2 text-xs text-ink-200 hover:bg-ink-800"
            >
              Load more ({(filtered.length - visible.length).toLocaleString()} remaining)
            </button>
          )}

          <footer className="pt-6 text-center text-[11px] text-ink-500">
            Generated {new Date(data.generatedAt).toLocaleString()} ·{" "}
            <a
              href="https://github.com/anthropics/skills/tree/main/spec"
              target="_blank"
              rel="noreferrer"
              className="text-ink-400 hover:text-ink-200"
            >
              Agent Skills spec
            </a>
          </footer>
        </main>
      </div>

      <SkillModal
        skill={open}
        domains={data.domains}
        onClose={() => setOpen(null)}
      />
    </div>
  );
}

function ActiveFilters({
  query, selectedDomain, selectedRepo, data,
  onClearQuery, onClearDomain, onClearRepo,
}: {
  query: string;
  selectedDomain: string | null;
  selectedRepo: string | null;
  data: SkillsData;
  onClearQuery: () => void;
  onClearDomain: () => void;
  onClearRepo: () => void;
}) {
  if (!query && !selectedDomain && !selectedRepo) return null;
  const dom = selectedDomain
    ? data.domains.find((d) => d.id === selectedDomain)
    : null;
  const repo = selectedRepo
    ? data.repos[selectedRepo]?.label ?? selectedRepo
    : null;
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="text-[10px] uppercase tracking-wider text-ink-500">
        Active:
      </span>
      {query && (
        <Pill onClear={onClearQuery}>search: &quot;{query}&quot;</Pill>
      )}
      {dom && (
        <Pill onClear={onClearDomain} color={dom.color}>
          {dom.label}
        </Pill>
      )}
      {repo && <Pill onClear={onClearRepo}>{repo}</Pill>}
    </div>
  );
}

function Pill({
  children, onClear, color,
}: {
  children: React.ReactNode;
  onClear: () => void;
  color?: string;
}) {
  return (
    <span
      className="inline-flex items-center gap-1 rounded-md border border-ink-700 px-2 py-0.5 text-[11px] text-ink-200"
      style={color ? { borderColor: `${color}55`, color } : undefined}
    >
      {children}
      <button
        onClick={onClear}
        className="rounded p-0.5 text-ink-400 hover:bg-ink-800 hover:text-ink-100"
        aria-label="Clear"
      >
        <X className="h-3 w-3" />
      </button>
    </span>
  );
}
