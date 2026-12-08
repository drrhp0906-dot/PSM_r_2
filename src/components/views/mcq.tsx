"use client";

import { useMemo, useState } from "react";
import { useContent } from "@/lib/content-context";
import { useProgress, chunkFlag, mcqStat, recordMcq, getAttempts, shuffle, type McqStat } from "@/lib/store";
import { go } from "@/lib/router";
import { TopicIcon, ProgressRing, MARKS_STYLES } from "@/components/bits";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowLeft, CheckCircle2, ChevronRight, RotateCcw, Sparkles, XCircle } from "lucide-react";
import type { Topic, MCQ } from "@/content/types";

type Mode = "practice" | "mixed" | "numerical" | "wrong";
type Tab = Mode | "viva";

interface PoolItem { m: MCQ; topic: Topic }
interface Session { mode: Mode; items: PoolItem[]; idx: number; answered: Record<string, { picked: number; ok: boolean }>; }

export function McqView() {
  const { topics, loading } = useContent();
  const chunks = useProgress((s) => s.chunks);
  const setChunk = useProgress((s) => s.setChunk);
  const [tab, setTab] = useState<Tab>("practice");
  const [session, setSession] = useState<Session | null>(null);
  const [finished, setFinished] = useState(false);

  const pool = useMemo<PoolItem[]>(() => topics.flatMap((t) => t.mcqs.map((m) => ({ m, topic: t }))), [topics]);
  const wrongPool = useMemo(
    () => pool.filter(({ m }) => { const s = mcqStat(chunks, m.id); return s && !s.lastOk; }),
    [pool, chunks],
  );
  const attempts = useMemo(() => getAttempts(chunks).slice(0, 8), [chunks]);

  if (loading) return <div className="py-24 text-center text-muted-foreground">Loading…</div>;

  function start(mode: Mode, items: PoolItem[]) {
    setSession({ mode, items: shuffle(items), idx: 0, answered: {} });
    setFinished(false);
  }

  function finish(s: Session) {
    const at = Date.now();
    let correct = 0;
    const wrongIds: string[] = [];
    for (const { m } of s.items) {
      const a = s.answered[m.id];
      if (!a) continue;
      const stat = recordMcq(chunks, m.id, a.ok);
      setChunk(`mcq:q:${m.id}`, { c: stat.c, w: stat.w, last: stat.last, lastOk: a.ok });
      if (a.ok) correct++; else wrongIds.push(m.id);
    }
    setChunk(`attempt:${at}`, { id: String(at), mode: s.mode, topicId: s.items[0]?.topic.id, total: s.items.length, correct, at, wrongIds });
    setFinished(true);
  }

  // ── Session runner ──
  if (session) {
    if (finished) {
      const total = session.items.length;
      const correct = session.items.filter(({ m }) => session.answered[m.id]?.ok).length;
      const pct = total ? (correct / total) * 100 : 0;
      const wrongItems = session.items.filter(({ m }) => session.answered[m.id] && !session.answered[m.id].ok);
      const retryWrong: PoolItem[] = wrongItems;
      return (
        <div className="mx-auto max-w-2xl space-y-5">
          <Card>
            <CardContent className="flex flex-col items-center gap-4 p-8">
              <ProgressRing value={pct} label="Score" sub={`${correct} / ${total}`} size={120} />
              <p className="text-sm text-muted-foreground">Saved to your backup automatically.</p>
              <div className="flex flex-wrap justify-center gap-2">
                {retryWrong.length > 0 ? <Button onClick={() => start("wrong", retryWrong)}><RotateCcw className="mr-1 h-4 w-4" aria-hidden />Retry wrong ({retryWrong.length})</Button> : null}
                <Button variant="outline" onClick={() => start(session.mode, session.items)}>Retry all</Button>
                <Button variant="outline" onClick={() => { setSession(null); setFinished(false); }}><ArrowLeft className="mr-1 h-4 w-4" aria-hidden />Menu</Button>
              </div>
            </CardContent>
          </Card>
          {wrongItems.length > 0 ? (
            <Card>
              <CardHeader className="pb-2"><CardTitle className="text-base">Review the misses</CardTitle></CardHeader>
              <CardContent>
                <Accordion type="single" collapsible>
                  {wrongItems.map(({ m, topic }, i) => (
                    <AccordionItem key={m.id} value={m.id}>
                      <AccordionTrigger className="text-left text-sm"><span className="mr-2 text-muted-foreground">{i + 1}.</span>{m.q}</AccordionTrigger>
                      <AccordionContent>
                        <p className="mb-2 text-sm font-medium text-emerald-700 dark:text-emerald-400">{m.options[m.answer]}</p>
                        <p className="text-sm text-muted-foreground">{m.expl}</p>
                        <p className="mt-1 text-xs text-muted-foreground">— {topic.title}</p>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          ) : null}
        </div>
      );
    }

    const item = session.items[session.idx];
    const a = session.answered[item.m.id];
    return (
      <div className="mx-auto max-w-2xl space-y-4">
        <div className="flex items-center justify-between">
          <Button variant="ghost" size="sm" className="h-8" onClick={() => { setSession(null); setFinished(false); }}><ArrowLeft className="mr-1 h-4 w-4" aria-hidden />Quit</Button>
          <div className="text-sm text-muted-foreground">Question {session.idx + 1} / {session.items.length}</div>
        </div>
        <Card>
          <CardHeader className="pb-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <Badge variant="outline" className="h-5 gap-1 px-1.5"><TopicIcon name={item.topic.icon} className="h-3 w-3" />T{item.topic.num} {item.topic.short}</Badge>
              <Badge variant="outline" className="h-5 px-1.5">{item.m.kind === "numerical" ? "numerical" : "theory"}</Badge>
            </div>
            <CardTitle className="pt-2 text-[15px] font-medium leading-snug">{item.m.q}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {item.m.options.map((opt, i) => {
              const isAnswer = i === item.m.answer;
              const isPicked = a?.picked === i;
              let cls = "border bg-card hover:border-teal-500 hover:bg-teal-50 dark:hover:bg-teal-950/50";
              if (a) {
                if (isAnswer) cls = "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60";
                else if (isPicked) cls = "border-rose-500 bg-rose-50 dark:bg-rose-950/60";
                else cls = "border bg-card opacity-60";
              }
              return (
                <button key={i} disabled={!!a} onClick={() => setSession((s) => s ? { ...s, answered: { ...s.answered, [item.m.id]: { picked: i, ok: i === item.m.answer } } } : s)} className={`flex w-full items-start gap-3 rounded-lg p-3 text-left text-sm transition-colors ${cls}`}>
                  <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${MARKS_STYLES[2]}`}>{String.fromCharCode(65 + i)}</span>
                  <span className="flex-1">{opt}</span>
                  {a && isAnswer ? <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden /> : null}
                  {a && isPicked && !isAnswer ? <XCircle className="h-4 w-4 shrink-0 text-rose-600" aria-hidden /> : null}
                </button>
              );
            })}
            {a ? (
              <div className="space-y-3 pt-2">
                <div className={`rounded-lg border p-3 text-sm ${a.ok ? "border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200" : "border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-200"}`}>
                  {a.ok ? "Correct." : `Correct answer: ${item.m.options[item.m.answer]}`}
                </div>
                <p className="text-sm text-muted-foreground">{item.m.expl}</p>
                <div className="flex justify-end">
                  <Button size="sm" onClick={() => {
                    if (session.idx + 1 >= session.items.length) finish(session);
                    else setSession((s) => s ? { ...s, idx: s.idx + 1 } : s);
                  }}>
                    {session.idx + 1 >= session.items.length ? "Finish" : "Next"}<ChevronRight className="ml-1 h-4 w-4" aria-hidden />
                  </Button>
                </div>
              </div>
            ) : null}
          </CardContent>
        </Card>
      </div>
    );
  }

  // ── Viva tab ──
  if (tab === "viva") {
    return <VivaPractice topics={topics} chunks={chunks} setChunk={setChunk} />;
  }

  // ── Menu screens ──
  const numericalPool = pool.filter(({ m }) => m.kind === "numerical");
  const vivaCount = topics.reduce((n, t) => n + t.viva.length, 0);
  const spottingCount = topics.reduce((n, t) => n + t.viva.filter((v) => v.tag === "spotting").length, 0);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold">MCQ &amp; Viva practice</h1>
        <p className="mt-1 text-sm text-muted-foreground">Sharpen recall and viva answers. Every attempt and score is stored in your backup.</p>
      </header>

      <Tabs value={tab} onValueChange={(v) => setTab(v as Tab)}>
        <TabsList className="flex-wrap">
          <TabsTrigger value="practice">By topic</TabsTrigger>
          <TabsTrigger value="mixed">Mixed test</TabsTrigger>
          <TabsTrigger value="numerical">Numericals ({numericalPool.length})</TabsTrigger>
          <TabsTrigger value="viva">Viva &amp; spotting ({vivaCount})</TabsTrigger>
        </TabsList>
      </Tabs>

      {tab === "practice" ? (
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {topics.map((t) => (
              <Card key={t.id} className="cursor-pointer transition-shadow hover:shadow-md" onClick={() => start("practice", pool.filter(({ topic }) => topic.id === t.id))}>
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2.5">
                    <div className="rounded-lg bg-teal-50 p-2 text-teal-700 dark:bg-teal-950 dark:text-teal-300"><TopicIcon name={t.icon} className="h-5 w-5" /></div>
                    <div>
                      <CardTitle className="text-sm">T{t.num} · {t.short}</CardTitle>
                      <div className="mt-1 text-xs text-muted-foreground">{t.mcqs.length} MCQs</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="text-xs text-muted-foreground">
                  {t.mcqs.filter((m) => mcqStat(chunks, m.id)?.lastOk).length} answered correctly at least once
                </CardContent>
              </Card>
            ))}
          </div>
          {attempts.length > 0 ? (
            <Card>
              <CardHeader className="pb-2"><CardTitle className="text-base">Recent sessions</CardTitle></CardHeader>
              <CardContent>
                <ul className="divide-y text-sm">
                  {attempts.map((a) => (
                    <li key={a.id} className="flex items-center justify-between py-2">
                      <span className="capitalize text-muted-foreground">{a.mode === "wrong" ? "retry-wrong" : a.mode}{a.topicId ? ` · ${a.topicId}` : ""}</span>
                      <span className="tabular-nums">{a.correct}/{a.total} <span className="ml-2 text-xs text-muted-foreground">{new Date(a.at).toLocaleDateString()}</span></span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ) : null}
        </div>
      ) : null}

      {tab === "mixed" ? (
        <Card>
          <CardContent className="p-6">
            <h2 className="text-base font-semibold">Mixed rapid test</h2>
            <p className="mt-1 text-sm text-muted-foreground">30 questions sampled across all six blocks — simulates the interleave of a real paper&apos;s MCQ round.</p>
            <Button className="mt-4" onClick={() => start("mixed", shuffle(pool).slice(0, 30))}><Sparkles className="mr-1 h-4 w-4" aria-hidden />Start mixed test</Button>
          </CardContent>
        </Card>
      ) : null}

      {tab === "numerical" ? (
        <Card>
          <CardContent className="p-6">
            <h2 className="text-base font-semibold">Numericals &amp; calculations</h2>
            <p className="mt-1 text-sm text-muted-foreground">Odds ratios, attack rates, vaccine efficacy, dropout rate, wastage factor, screening 2x2 — the practical-exercise favourites.</p>
            <Button className="mt-4" onClick={() => start("numerical", numericalPool)}>Start numericals ({numericalPool.length})</Button>
          </CardContent>
        </Card>
      ) : null}

      {wrongPool.length > 0 && tab === "practice" ? (
        <Card className="border-amber-300 dark:border-amber-800">
          <CardContent className="flex flex-wrap items-center justify-between gap-3 p-5">
            <div>
              <h2 className="text-sm font-semibold">Your miss list</h2>
              <p className="text-xs text-muted-foreground">{wrongPool.length} questions you got wrong on the last attempt.</p>
            </div>
            <Button variant="outline" onClick={() => start("wrong", wrongPool)}>Retry the misses</Button>
          </CardContent>
        </Card>
      ) : null}

      {tab !== "practice" ? (
        <p className="text-xs text-muted-foreground">Tip: spotting cards ({spottingCount}) live in the Viva tab — built for the practical spotting stations.</p>
      ) : null}
    </div>
  );
}

function VivaPractice({ topics, chunks, setChunk }: { topics: Topic[]; chunks: Record<string, { v: unknown; at: number }>; setChunk: (k: string, v: unknown) => void }) {
  const [tagFilter, setTagFilter] = useState<"all" | "viva" | "spotting" | "case-study" | "exercise">("all");
  const all = useMemo(() => topics.flatMap((t) => t.viva.map((v) => ({ v, topic: t }))), [topics]);
  const cards = tagFilter === "all" ? all : all.filter(({ v }) => v.tag === tagFilter);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(["all", "viva", "spotting", "case-study", "exercise"] as const).map((f) => {
          const count = f === "all" ? all.length : all.filter(({ v }) => v.tag === f).length;
          const label = f === "all" ? "All" : f === "case-study" ? "Case studies" : f[0].toUpperCase() + f.slice(1);
          return (
            <button key={f} onClick={() => setTagFilter(f)} className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${tagFilter === f ? "bg-teal-600 text-white" : "border bg-muted/40 text-muted-foreground hover:bg-teal-50 dark:hover:bg-teal-950"}`}>
              {label} ({count})
            </button>
          );
        })}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {cards.map(({ v, topic }) => {
          const mastered = chunkFlag(chunks, `viva:${v.id}`);
          return (
            <Card key={v.id} id={v.id} className={mastered ? "border-teal-200 dark:border-teal-900" : ""}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="outline" className="h-5 gap-1 px-1.5 text-[10px]"><TopicIcon name={topic.icon} className="h-3 w-3" />T{topic.num} · {v.tag === "case-study" ? "case study" : v.tag}</Badge>
                  <label className="flex cursor-pointer items-center gap-1.5 text-xs text-muted-foreground">
                    <Checkbox checked={mastered} onCheckedChange={(c) => { if (c) setChunk(`viva:${v.id}`, true); else useProgress.getState().removeChunk(`viva:${v.id}`); }} />
                    mastered
                  </label>
                </div>
                <CardTitle className="pt-1.5 text-sm font-medium leading-snug">{v.q}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                  {v.points.map((p, i) => <li key={i}>{p}</li>)}
                </ul>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
