"use client";

import { useMemo, useState } from "react";
import { useContent } from "@/lib/content-context";
import { go } from "@/lib/router";
import { TopicIcon } from "@/components/bits";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

/** Cross-topic links: how the six syllabus blocks lean on each other. */
const LINKS: { a: string; b: string; why: string }[] = [
  { a: "health", b: "epidemiology", why: "Causation models and the natural history of disease are what epidemiology measures." },
  { a: "environment", b: "epidemiology", why: "Water, air and waste exposures are the classic causes studied in outbreaks." },
  { a: "epidemiology", b: "screening", why: "Sensitivity, specificity and predictive values are 2x2 table epidemiology." },
  { a: "epidemiology", b: "immunization", why: "Vaccine efficacy, coverage and dropout are epidemiological measures." },
  { a: "environment", b: "nutrition", why: "Water and food safety meet in food-borne disease and adulteration." },
  { a: "nutrition", b: "health", why: "Deficiency and malnutrition are determinants and indicators of health." },
];

const CX = 400;
const CY = 330;
const R1 = 175;
const R2 = 290;

function polar(r: number, deg: number) {
  const a = (deg * Math.PI) / 180;
  return { x: CX + r * Math.cos(a), y: CY + r * Math.sin(a) };
}

function clip(s: string, n: number) {
  return s.length > n ? s.slice(0, n - 1).trimEnd() + "\u2026" : s;
}

export function MindMapView() {
  const { topics } = useContent();
  const [sel, setSel] = useState<string | null>(null);

  const nodes = useMemo(
    () => topics.map((t, i) => ({ t, deg: -90 + (360 / Math.max(topics.length, 1)) * i })),
    [topics],
  );
  const pos = useMemo(() => {
    const m: Record<string, { x: number; y: number; deg: number }> = {};
    nodes.forEach(({ t, deg }) => (m[t.id] = { ...polar(R1, deg), deg }));
    return m;
  }, [nodes]);

  const active = topics.find((t) => t.id === sel);
  const related = LINKS.filter((l) => sel && (l.a === sel || l.b === sel));
  const leaves = active ? active.theory.slice(0, 10) : [];
  const spread = 100;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Mind Map</h1>
        <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
          Start at the centre and move outward. Tap a syllabus block to open its theory sections; dashed lines show how the blocks depend on each other.
        </p>
      </div>

      <Card>
        <CardContent className="p-2 sm:p-4">
          <svg viewBox="0 0 800 660" className="h-auto w-full" role="img" aria-label="Mind map of the six PSM syllabus blocks">
            {LINKS.map((l) => {
              const p = pos[l.a], q = pos[l.b];
              if (!p || !q) return null;
              const hot = sel === l.a || sel === l.b;
              return <line key={l.a + l.b} x1={p.x} y1={p.y} x2={q.x} y2={q.y} strokeDasharray="5 5" className={hot ? "stroke-amber-500" : "stroke-muted-foreground/30"} strokeWidth={hot ? 2 : 1} />;
            })}
            {nodes.map(({ t }) => (
              <line key={"s" + t.id} x1={CX} y1={CY} x2={pos[t.id].x} y2={pos[t.id].y} className="stroke-teal-600/50" strokeWidth={sel === t.id ? 4 : 2} />
            ))}
            {active && leaves.map((s, i) => {
              const base = pos[active.id].deg;
              const deg = leaves.length === 1 ? base : base - spread / 2 + (spread / (leaves.length - 1)) * i;
              const p = polar(R2, deg);
              const from = pos[active.id];
              const right = p.x >= CX;
              return (
                <g key={s.id} className="cursor-pointer" onClick={() => go(`/theory/${active.id}?go=${s.id}`)}>
                  <line x1={from.x} y1={from.y} x2={p.x} y2={p.y} className="stroke-teal-600/40" strokeWidth={1.5} />
                  <circle cx={p.x} cy={p.y} r={6} className="fill-amber-500" />
                  <text x={p.x + (right ? 11 : -11)} y={p.y + 4} textAnchor={right ? "start" : "end"} className="fill-foreground text-[11px]">{clip(s.title, 30)}</text>
                </g>
              );
            })}
            {nodes.map(({ t }) => {
              const p = pos[t.id];
              const on = sel === t.id;
              return (
                <g key={t.id} className="cursor-pointer" onClick={() => setSel(on ? null : t.id)} role="button" tabIndex={0} aria-pressed={on}
                  onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setSel(on ? null : t.id); } }}>
                  <circle cx={p.x} cy={p.y} r={on ? 40 : 34} className={on ? "fill-teal-700" : "fill-teal-600"} />
                  <text x={p.x} y={p.y - 2} textAnchor="middle" className="fill-white text-[10px] font-semibold">T{t.num}</text>
                  <text x={p.x} y={p.y + 11} textAnchor="middle" className="fill-white text-[9px]">{clip(t.short, 12)}</text>
                </g>
              );
            })}
            <circle cx={CX} cy={CY} r={52} className="fill-emerald-800" />
            <text x={CX} y={CY - 2} textAnchor="middle" className="fill-white text-[20px] font-bold">PSM</text>
            <text x={CX} y={CY + 16} textAnchor="middle" className="fill-teal-100 text-[9px]">Community Medicine</text>
          </svg>
        </CardContent>
      </Card>

      {active ? (
        <Card>
          <CardContent className="space-y-3 p-5">
            <div className="flex items-center gap-2 text-lg font-semibold">
              <TopicIcon name={active.icon} className="h-5 w-5 text-teal-600" /> {active.title}
            </div>
            <p className="text-sm text-muted-foreground">{active.intro}</p>
            {related.length > 0 ? (
              <ul className="space-y-1 text-sm">
                {related.map((l) => {
                  const other = topics.find((t) => t.id === (l.a === active.id ? l.b : l.a));
                  return (
                    <li key={l.a + l.b}><span className="font-medium">Links to {other?.short}:</span> {l.why}</li>
                  );
                })}
              </ul>
            ) : null}
            <div className="flex flex-wrap gap-2 pt-1">
              <Button size="sm" onClick={() => go(`/theory/${active.id}`)}>Theory</Button>
              <Button size="sm" variant="outline" onClick={() => go(`/qna/${active.id}`)}>QnA</Button>
              <Button size="sm" variant="outline" onClick={() => go(`/maps/${active.id}`)}>Answer maps</Button>
            </div>
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
