"use client";

import { HeartPulse, TreePine, Network, Syringe, SearchCheck, Apple, BookOpen, type LucideIcon } from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  HeartPulse,
  TreePine,
  Network,
  Syringe,
  SearchCheck,
  Apple,
};

export function TopicIcon({ name, className }: { name: string; className?: string }) {
  const Icon = ICONS[name] ?? BookOpen;
  return <Icon className={className} aria-hidden />;
}

/** Colour system per marks badge — no blue/indigo per design rules. */
export const MARKS_STYLES: Record<number, string> = {
  10: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
  6: "bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300",
  4: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
  2: "bg-stone-200 text-stone-700 dark:bg-stone-800 dark:text-stone-300",
};

export function MarksBadge({ marks, className = "" }: { marks: number; className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold ${MARKS_STYLES[marks] ?? MARKS_STYLES[2]} ${className}`}>
      {marks}m
    </span>
  );
}

export function ProgressRing({
  value,
  label,
  sub,
  size = 92,
}: {
  value: number; // 0-100
  label: string;
  sub?: string;
  size?: number;
}) {
  const r = (size - 12) / 2;
  const c = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={8} className="stroke-muted" />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            strokeWidth={8}
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={c - (clamped / 100) * c}
            className="stroke-teal-500 transition-all duration-500"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center text-lg font-bold tabular-nums">{Math.round(clamped)}%</div>
      </div>
      <div className="text-center">
        <div className="text-sm font-medium">{label}</div>
        {sub ? <div className="text-xs text-muted-foreground">{sub}</div> : null}
      </div>
    </div>
  );
}
