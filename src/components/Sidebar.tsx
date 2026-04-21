"use client";

import {
  Bug, Shield, Server, Database, Sparkles as Spark, Layout, Smartphone,
  Code, FileText, GitBranch, Zap, Palette, Megaphone, Briefcase,
  Workflow, Settings, BookOpen, Coins, Box, FlaskConical,
  type LucideIcon,
} from "lucide-react";
import type { Domain, SkillsData } from "@/lib/types";
import clsx from "@/lib/clsx";

const ICONS: Record<string, LucideIcon> = {
  Bug, Shield, Server, Database, Sparkles: Spark, Layout, Smartphone,
  Code, FileText, GitBranch, Zap, Palette, Megaphone, Briefcase,
  Workflow, Settings, BookOpen, Coins, Box, FlaskConical,
};

type Props = {
  data: SkillsData;
  selectedDomain: string | null;
  selectedRepo: string | null;
  onSelectDomain: (id: string | null) => void;
  onSelectRepo: (id: string | null) => void;
};

export default function Sidebar({
  data, selectedDomain, selectedRepo, onSelectDomain, onSelectRepo,
}: Props) {
  const domains = data.domains
    .map((d) => ({ ...d, count: data.byTag[d.id] ?? 0 }))
    .sort((a, b) => b.count - a.count);

  const repos = Object.entries(data.byRepo)
    .map(([key, count]) => ({
      key,
      count,
      meta: data.repos[key] ?? { key, label: key, upstream: "", tier: "Other" },
    }))
    .sort((a, b) => b.count - a.count);

  return (
    <aside className="flex h-[calc(100vh-57px)] w-72 shrink-0 flex-col gap-4 overflow-y-auto border-r border-ink-800 bg-ink-950/60 p-4">
      <Section title="Domain">
        <button
          onClick={() => onSelectDomain(null)}
          className={chip(selectedDomain === null)}
        >
          <span>All domains</span>
          <span className="text-ink-400 tabular-nums">
            {data.totals.skills.toLocaleString()}
          </span>
        </button>
        {domains.map((d) => (
          <DomainRow
            key={d.id}
            domain={d}
            count={d.count}
            active={selectedDomain === d.id}
            onClick={() => onSelectDomain(selectedDomain === d.id ? null : d.id)}
          />
        ))}
      </Section>

      <Section title="Repository">
        <button
          onClick={() => onSelectRepo(null)}
          className={chip(selectedRepo === null)}
        >
          <span>All repos</span>
          <span className="text-ink-400 tabular-nums">
            {repos.length}
          </span>
        </button>
        {repos.map((r) => (
          <button
            key={r.key}
            onClick={() => onSelectRepo(selectedRepo === r.key ? null : r.key)}
            className={chip(selectedRepo === r.key)}
            title={r.meta.label}
          >
            <span className="truncate">{r.meta.label}</span>
            <span className="text-ink-400 tabular-nums">
              {r.count.toLocaleString()}
            </span>
          </button>
        ))}
      </Section>
    </aside>
  );
}

function Section({
  title, children,
}: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <h3 className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-wider text-ink-400">
        {title}
      </h3>
      {children}
    </div>
  );
}

function chip(active: boolean) {
  return clsx(
    "flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-xs transition",
    active
      ? "bg-indigo-500/15 text-indigo-200 ring-1 ring-inset ring-indigo-500/40"
      : "text-ink-200 hover:bg-ink-800/60"
  );
}

function DomainRow({
  domain, count, active, onClick,
}: {
  domain: Domain;
  count: number;
  active: boolean;
  onClick: () => void;
}) {
  const Icon = ICONS[domain.icon] ?? Box;
  return (
    <button
      onClick={onClick}
      className={clsx(
        "flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-xs transition",
        active
          ? "bg-ink-800 text-ink-50 ring-1 ring-inset ring-ink-700"
          : "text-ink-200 hover:bg-ink-800/60"
      )}
    >
      <span className="flex items-center gap-2 truncate">
        <Icon className="h-3.5 w-3.5 shrink-0" style={{ color: domain.color }} />
        <span className="truncate">{domain.label}</span>
      </span>
      <span className="text-ink-400 tabular-nums">
        {count.toLocaleString()}
      </span>
    </button>
  );
}
