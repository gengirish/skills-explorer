import type { Domain, Skill } from "@/lib/types";
import clsx from "@/lib/clsx";

export default function SkillCard({
  skill, domains, onClick,
}: {
  skill: Skill;
  domains: Domain[];
  onClick: () => void;
}) {
  const primary = domains.find((d) => d.id === skill.primaryTag);
  return (
    <button
      onClick={onClick}
      className={clsx(
        "group relative flex h-full flex-col rounded-lg border border-ink-800 bg-ink-900/40 p-3 text-left transition",
        "hover:border-ink-600 hover:bg-ink-900/70 animate-fade-in"
      )}
    >
      <div
        className="absolute left-0 top-0 h-full w-1 rounded-l-lg"
        style={{ background: primary?.color ?? "#475569" }}
      />
      <div className="flex items-start justify-between gap-2 pl-1.5">
        <h3 className="line-clamp-1 text-sm font-semibold text-ink-50 group-hover:text-white">
          {skill.name}
        </h3>
        <span className="shrink-0 rounded-full border border-ink-700 px-1.5 py-0.5 text-[9px] uppercase tracking-wider text-ink-400">
          {skill.tier}
        </span>
      </div>
      <p className="mt-1 line-clamp-3 pl-1.5 text-[11px] leading-snug text-ink-300">
        {skill.description || "—"}
      </p>
      <div className="mt-auto flex flex-wrap items-center gap-1 pt-2 pl-1.5">
        {skill.tags.slice(0, 4).map((t) => {
          const d = domains.find((x) => x.id === t);
          return (
            <span
              key={t}
              className="rounded-md px-1.5 py-0.5 text-[10px] font-medium"
              style={{
                background: `${d?.color ?? "#475569"}1f`,
                color: d?.color ?? "#94a3b8",
              }}
            >
              {d?.label ?? t}
            </span>
          );
        })}
        <span className="ml-auto truncate text-[10px] text-ink-500" title={skill.repoLabel}>
          {skill.repoLabel}
        </span>
      </div>
    </button>
  );
}
