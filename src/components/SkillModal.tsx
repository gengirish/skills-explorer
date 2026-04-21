"use client";

import { X, ExternalLink, Folder, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import type { Domain, Skill } from "@/lib/types";

export default function SkillModal({
  skill, domains, onClose,
}: {
  skill: Skill | null;
  domains: Domain[];
  onClose: () => void;
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!skill) return null;

  const installCmd = `Copy-Item -Recurse "..\\${skill.path
    .split("/")
    .slice(0, -1)
    .join("\\")}" "$env:USERPROFILE\\.cursor\\skills\\${skill.slug}"`;

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-xl border border-ink-700 bg-ink-950 shadow-2xl animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-ink-800 p-4">
          <div className="min-w-0">
            <h2 className="truncate text-lg font-semibold text-ink-50">
              {skill.name}
            </h2>
            <p className="mt-0.5 truncate text-xs text-ink-400">
              {skill.repoLabel} · <span className="text-ink-500">{skill.tier}</span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-md p-1 text-ink-400 hover:bg-ink-800 hover:text-ink-100"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 p-4">
          <p className="text-sm leading-relaxed text-ink-200">
            {skill.description || "No description provided."}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {skill.tags.map((t) => {
              const d = domains.find((x) => x.id === t);
              return (
                <span
                  key={t}
                  className="rounded-md px-2 py-0.5 text-[11px] font-medium"
                  style={{
                    background: `${d?.color ?? "#475569"}26`,
                    color: d?.color ?? "#94a3b8",
                  }}
                >
                  {d?.label ?? t}
                </span>
              );
            })}
          </div>

          <div className="rounded-lg border border-ink-800 bg-ink-900/60 p-3">
            <div className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-ink-400">
              <Folder className="h-3 w-3" />
              Path
            </div>
            <code className="block break-all font-mono text-[11px] text-ink-200">
              {skill.path}
            </code>
          </div>

          <div className="rounded-lg border border-ink-800 bg-ink-900/60 p-3">
            <div className="mb-1 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-ink-400">
                Install into Cursor (PowerShell)
              </div>
              <button
                onClick={async () => {
                  await navigator.clipboard.writeText(installCmd);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1200);
                }}
                className="flex items-center gap-1 rounded-md border border-ink-700 px-1.5 py-0.5 text-[10px] text-ink-200 hover:bg-ink-800"
              >
                <Copy className="h-3 w-3" />
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <code className="block break-all font-mono text-[11px] text-ink-200">
              {installCmd}
            </code>
          </div>

          {skill.upstream && (
            <a
              href={skill.upstream}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-indigo-300 hover:text-indigo-200"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View upstream repo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
