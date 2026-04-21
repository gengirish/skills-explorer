"use client";

import type { SkillsData } from "@/lib/types";

/**
 * Lightweight squarified-ish treemap. Pure SVG, no deps.
 * Shows distribution of skills across domains.
 */
export default function DomainTreemap({
  data, onPick, selected,
}: {
  data: SkillsData;
  onPick: (domainId: string | null) => void;
  selected: string | null;
}) {
  const items = data.domains
    .map((d) => ({ ...d, value: data.byTag[d.id] ?? 0 }))
    .filter((d) => d.value > 0)
    .sort((a, b) => b.value - a.value);

  const total = items.reduce((acc, i) => acc + i.value, 0);
  const W = 1000;
  const H = 220;

  // Strip layout: fill rows greedily proportional to value
  const rows: { items: typeof items; rowValue: number }[] = [];
  let current: typeof items = [];
  let currentSum = 0;
  const targetPerRow = total / 3; // 3 rows
  for (const it of items) {
    current.push(it);
    currentSum += it.value;
    if (currentSum >= targetPerRow && rows.length < 2) {
      rows.push({ items: current, rowValue: currentSum });
      current = [];
      currentSum = 0;
    }
  }
  if (current.length) rows.push({ items: current, rowValue: currentSum });

  let y = 0;
  const rects: {
    x: number; y: number; w: number; h: number;
    color: string; label: string; count: number; id: string;
  }[] = [];
  for (const row of rows) {
    const rowH = (row.rowValue / total) * H;
    let x = 0;
    for (const it of row.items) {
      const rw = (it.value / row.rowValue) * W;
      rects.push({
        x, y, w: rw, h: rowH,
        color: it.color, label: it.label, count: it.value, id: it.id,
      });
      x += rw;
    }
    y += rowH;
  }

  return (
    <div className="rounded-xl border border-ink-800 bg-ink-900/40 p-3">
      <div className="mb-2 flex items-center justify-between">
        <div className="text-[10px] font-semibold uppercase tracking-wider text-ink-400">
          Skill distribution by domain
        </div>
        {selected && (
          <button
            onClick={() => onPick(null)}
            className="text-[11px] text-indigo-300 hover:text-indigo-200"
          >
            Clear filter
          </button>
        )}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-[220px] w-full"
        preserveAspectRatio="none"
      >
        {rects.map((r) => {
          const isActive = selected === r.id;
          const dim = selected !== null && !isActive;
          return (
            <g
              key={r.id}
              className="cursor-pointer"
              onClick={() => onPick(selected === r.id ? null : r.id)}
              opacity={dim ? 0.35 : 1}
            >
              <rect
                x={r.x + 1.5}
                y={r.y + 1.5}
                width={Math.max(0, r.w - 3)}
                height={Math.max(0, r.h - 3)}
                fill={r.color}
                rx={6}
                fillOpacity={isActive ? 0.95 : 0.78}
                stroke={isActive ? "#fff" : "transparent"}
                strokeWidth={isActive ? 1.5 : 0}
              />
              {r.w > 80 && r.h > 28 && (
                <>
                  <text
                    x={r.x + 10}
                    y={r.y + 20}
                    fill="#0c0e14"
                    fontSize="11"
                    fontWeight="600"
                  >
                    {r.label}
                  </text>
                  <text
                    x={r.x + 10}
                    y={r.y + 34}
                    fill="#0c0e14"
                    fontSize="10"
                    fontWeight="500"
                    opacity="0.75"
                  >
                    {r.count.toLocaleString()} skills
                  </text>
                </>
              )}
              <title>{`${r.label}: ${r.count.toLocaleString()}`}</title>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
