import type { SkillsData } from "@/lib/types";

export default function StatCards({ data }: { data: SkillsData }) {
  const tiers = Object.entries(data.byTier)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      <Card label="Total skills" value={data.totals.skills.toLocaleString()} />
      <Card label="Repositories" value={data.totals.repos.toString()} />
      <Card
        label="Top domain"
        value={topEntry(data.byTag, data.domains)}
        sub="by skill count"
      />
      <Card
        label="Top repo"
        value={topRepo(data)}
        sub="by skill count"
      />
      <div className="col-span-2 md:col-span-4">
        <div className="rounded-xl border border-ink-800 bg-ink-900/40 p-3">
          <div className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-ink-400">
            Distribution by tier
          </div>
          <TierBars tiers={tiers} total={data.totals.skills} />
        </div>
      </div>
    </div>
  );
}

function Card({
  label, value, sub,
}: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-xl border border-ink-800 bg-ink-900/40 p-3">
      <div className="text-[10px] font-semibold uppercase tracking-wider text-ink-400">
        {label}
      </div>
      <div className="mt-1 truncate text-lg font-semibold text-ink-50">
        {value}
      </div>
      {sub && <div className="text-[10px] text-ink-500">{sub}</div>}
    </div>
  );
}

function topEntry(
  byTag: Record<string, number>,
  domains: { id: string; label: string }[]
) {
  const entries = Object.entries(byTag).sort((a, b) => b[1] - a[1]);
  if (!entries.length) return "—";
  const [id, n] = entries[0];
  const label = domains.find((d) => d.id === id)?.label ?? id;
  return `${label} (${n.toLocaleString()})`;
}

function topRepo(data: SkillsData) {
  const entries = Object.entries(data.byRepo).sort((a, b) => b[1] - a[1]);
  if (!entries.length) return "—";
  const [k, n] = entries[0];
  const label = data.repos[k]?.label ?? k;
  return `${label} (${n.toLocaleString()})`;
}

function TierBars({
  tiers, total,
}: { tiers: [string, number][]; total: number }) {
  const palette = [
    "#6366f1", "#22c55e", "#06b6d4", "#f59e0b", "#ec4899", "#a855f7",
  ];
  return (
    <>
      <div className="flex h-3 w-full overflow-hidden rounded-md bg-ink-950">
        {tiers.map(([k, n], i) => (
          <div
            key={k}
            title={`${k}: ${n.toLocaleString()}`}
            style={{
              width: `${(n / total) * 100}%`,
              backgroundColor: palette[i % palette.length],
            }}
          />
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-3 text-[11px] text-ink-300">
        {tiers.map(([k, n], i) => (
          <span key={k} className="flex items-center gap-1.5">
            <span
              className="inline-block h-2 w-2 rounded-sm"
              style={{ backgroundColor: palette[i % palette.length] }}
            />
            {k}
            <span className="text-ink-500 tabular-nums">
              {n.toLocaleString()}
            </span>
          </span>
        ))}
      </div>
    </>
  );
}
