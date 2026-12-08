"use client";

import { useEffect, useMemo, useState } from "react";
import { useContent, topicBy } from "@/lib/content-context";
import { useProgress, chunkFlag } from "@/lib/store";
import { go, scrollToId } from "@/lib/router";
import { Md } from "@/components/md";
import { TopicIcon, MarksBadge } from "@/components/bits";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { ChevronLeft, ChevronRight, Map as MapIcon, Lightbulb } from "lucide-react";

export function QnAListView() {
  const { topics, loading } = useContent();
  const chunks = useProgress((s) => s.chunks);
  if (loading) return <div className="py-24 text-center text-muted-foreground">Loading…</div>;
  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-2xl font-bold">Question bank — by marks</h1>
        <p className="mt-1 text-sm text-muted-foreground">Every question that can be asked from each block, grouped as the paper gives marks: 10m LAQ, 6m SN, 4m SN, 2m SAQ. Each question carries its answer map link.</p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {topics.map((t) => {
          const done = t.questions.filter((q) => chunkFlag(chunks, `qna:${q.id}`)).length;
          const c = (m: number) => t.questions.filter((q) => q.marks === m).length;
          return (
            <Card key={t.id} className="cursor-pointer transition-shadow hover:shadow-md" onClick={() => go(`/qna/${t.id}`)}>
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2.5">
                  <div className="rounded-lg bg-teal-50 p-2 text-teal-700 dark:bg-teal-950 dark:text-teal-300"><TopicIcon name={t.icon} className="h-5 w-5" /></div>
                  <div>
                    <CardTitle className="text-sm">T{t.num} · {t.title}</CardTitle>
                    <div className="mt-1 flex flex-wrap gap-1">{([10, 6, 4, 2] as const).map((m) => <MarksBadge key={m} marks={m} />)}</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Progress value={t.questions.length ? (done / t.questions.length) * 100 : 0} className="h-1.5" />
                <div className="mt-1.5 text-xs text-muted-foreground">{done}/{t.questions.length} practised</div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

const MARKS_ORDER: Array<10 | 6 | 4 | 2> = [10, 6, 4, 2];

export function QnATopicView({ topicId, goId }: { topicId: string; goId?: string }) {
  const { topics, loading } = useContent();
  const chunks = useProgress((s) => s.chunks);
  const setChunk = useProgress((s) => s.setChunk);
  const removeChunk = useProgress((s) => s.removeChunk);
  const topic = topicBy(topics, topicId);
  const [filter, setFilter] = useState<"all" | 10 | 6 | 4 | 2>("all");
  // Lazily seed the open set from the deep-link so no setState-in-effect is needed.
  const [open, setOpen] = useState<Set<string>>(() => new Set(goId ? [goId] : []));

  useEffect(() => {
    if (goId) scrollToId(goId);
  }, [goId, topicId, loading]);

  const doneCount = useMemo(() => (topic ? topic.questions.filter((q) => chunkFlag(chunks, `qna:${q.id}`)).length : 0), [topic, chunks]);

  if (loading) return <div className="py-24 text-center text-muted-foreground">Loading…</div>;
  if (!topic) return <div className="py-24 text-center text-muted-foreground">Topic not found.</div>;

  const idx = topics.findIndex((t) => t.id === topic.id);
  const prev = topics[idx - 1];
  const next = topics[idx + 1];
  const questions = filter === "all" ? topic.questions : topic.questions.filter((q) => q.marks === filter);

  return (
    <div className="space-y-5">
      <header className="rounded-2xl border bg-card p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-teal-50 p-3 text-teal-700 dark:bg-teal-950 dark:text-teal-300"><TopicIcon name={topic.icon} className="h-7 w-7" /></div>
          <div>
            <h1 className="text-xl font-bold sm:text-2xl">QnA · T{topic.num} {topic.short}</h1>
            <p className="text-sm text-muted-foreground">{topic.questions.length} questions · {doneCount} practised · every question links to its map</p>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {(["all", ...MARKS_ORDER] as const).map((f) => {
            const count = f === "all" ? topic.questions.length : topic.questions.filter((q) => q.marks === f).length;
            const label = f === "all" ? "All" : `${f}m`;
            const active = filter === f;
            return (
              <button key={String(f)} onClick={() => setFilter(f as "all" | 10 | 6 | 4 | 2)} className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${active ? "bg-teal-600 text-white" : "border bg-muted/40 text-muted-foreground hover:bg-teal-50 dark:hover:bg-teal-950"}`}>
                {label} <span className={active ? "text-teal-100" : "opacity-60"}>({count})</span>
              </button>
            );
          })}
        </div>
      </header>

      <div className="space-y-4">
        {questions.map((q, i) => {
          const done = chunkFlag(chunks, `qna:${q.id}`);
          const isOpen = open.has(q.id);
          return (
            <Card key={q.id} id={q.id} className={done ? "border-teal-200 dark:border-teal-900" : ""}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <MarksBadge marks={q.marks} className="mt-0.5" />
                    <div>
                      <CardTitle className="text-[15px] font-medium leading-snug">{q.text}</CardTitle>
                      {q.tag ? <Badge variant="outline" className="mt-1.5 h-5 text-[10px] font-normal text-amber-700 dark:text-amber-400">{q.tag}</Badge> : null}
                    </div>
                  </div>
                  <label className="flex shrink-0 cursor-pointer items-center gap-2 text-xs text-muted-foreground">
                    <Checkbox
                      checked={done}
                      aria-label={done ? "Mark question not practised" : "Mark question practised"}
                      onCheckedChange={(c) => (c ? setChunk(`qna:${q.id}`, true) : removeChunk(`qna:${q.id}`))}
                    />
                    done
                  </label>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 pt-0">
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" variant="secondary" className="h-8" onClick={() => setOpen((o) => { const n = new Set(o); if (n.has(q.id)) n.delete(q.id); else n.add(q.id); return n; })}>
                    <Lightbulb className="mr-1 h-3.5 w-3.5" aria-hidden />{isOpen ? "Hide model answer" : "Show model answer"}
                  </Button>
                  <Button size="sm" variant="outline" className="h-8" onClick={() => go(`/maps/${topic.id}?go=${q.mapId}`)}>
                    <MapIcon className="mr-1 h-3.5 w-3.5" aria-hidden />Open answer map
                  </Button>
                </div>
                {isOpen ? (
                  <div className="rounded-lg border bg-muted/30 p-4">
                    <Md>{q.answer}</Md>
                  </div>
                ) : null}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="flex justify-between gap-3 pb-6">
        {prev ? <Button variant="outline" onClick={() => go(`/qna/${prev.id}`)}><ChevronLeft className="mr-1 h-4 w-4" aria-hidden />QnA · T{prev.num} {prev.short}</Button> : <span />}
        {next ? <Button variant="outline" onClick={() => go(`/qna/${next.id}`)}>QnA · T{next.num} {next.short}<ChevronRight className="ml-1 h-4 w-4" aria-hidden /></Button> : <span />}
      </div>
    </div>
  );
}
