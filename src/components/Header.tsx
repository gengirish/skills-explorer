import { Sparkles, Github } from "lucide-react";

export default function Header({
  totalSkills,
  totalRepos,
  totalDomains,
}: {
  totalSkills: number;
  totalRepos: number;
  totalDomains: number;
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-ink-800 glass">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-6 py-3">
        <div className="flex items-center gap-3">
          <div className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-indigo-500 to-emerald-500 text-white shadow-lg">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold text-ink-50">
              Skills Explorer
            </span>
            <span className="text-[11px] text-ink-400">
              Open-source agent skills · categorized & searchable
            </span>
          </div>
        </div>

        <nav className="hidden items-center gap-5 text-xs text-ink-300 md:flex">
          <Stat label="Skills" value={totalSkills.toLocaleString()} />
          <Stat label="Repos" value={totalRepos.toString()} />
          <Stat label="Domains" value={totalDomains.toString()} />
        </nav>

        <a
          href="https://github.com/anthropics/skills"
          target="_blank"
          rel="noreferrer"
          className="hidden items-center gap-1.5 rounded-md border border-ink-700 px-2.5 py-1.5 text-xs text-ink-200 hover:bg-ink-800 sm:inline-flex"
        >
          <Github className="h-3.5 w-3.5" />
          Spec
        </a>
      </div>
    </header>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col items-end">
      <span className="text-sm font-semibold text-ink-100 tabular-nums">
        {value}
      </span>
      <span className="text-[10px] uppercase tracking-wider text-ink-400">
        {label}
      </span>
    </div>
  );
}
