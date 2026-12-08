"use client";

import { useEffect, useMemo, useState } from "react";
import { useContent, topicBy } from "@/lib/content-context";
import { useProgress, chunkFlag } from "@/lib/store";
import { go, scrollToId } from "@/lib/router";
import { Md } from "@/components/md";
import { TopicIcon } from "@/components/bits";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

export function TheoryListView() {
  const { topics, loading } = useContent();
  const chunks = useProgress((s) => s.chunks);
  if (loading) return <div className="py-24 text-center text-muted-foreground">Loading…</div>;
  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-2xl font-bold">Theory reading room</h1>
        <p className="mt-1 text-sm text-muted-foreground">Compressed, first-reader-friendly notes for the whole syllabus — read block by block, tick each section when done.</p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {topics.map((t) => {
          const read = t.theory.filter((s) => chunkFlag(chunks, `theory:${s.id}`)).length;
          return (
            <Card key={t.id} className="cursor-pointer transition-shadow hover:shadow-md" onClick={() => go(`/theory/${t.id}`)}>
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2.5">
                  <div className="rounded-lg bg-teal-50 p-2 text-teal-700 dark:bg-teal-950 dark:text-teal-300"><TopicIcon name={t.icon} className="h-5 w-5" /></div>
                  <div>
                    <CardTitle className="text-sm">T{t.num} · {t.title}</CardTitle>
                    <div className="mt-1 text-xs text-muted-foreground">{t.theory.length} sections · {t.refs[0]}</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Progress value={t.theory.length ? (read / t.theory.length) * 100 : 0} className="h-1.5" />
                <div className="mt-1.5 text-xs text-muted-foreground">{read}/{t.theory.length} read</div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export function TheoryTopicView({ topicId, goSection }: { topicId: string; goSection?: string }) {
  const { topics, loading } = useContent();
  const chunks = useProgress((s) => s.chunks);
  const setChunk = useProgress((s) => s.setChunk);
  const removeChunk = useProgress((s) => s.removeChunk);
  const topic = topicBy(topics, topicId);
  const [readFilter, setReadFilter] = useState<"all" | "unread">("all");

  useEffect(() => {
    if (goSection) scrollToId(goSection);
  }, [goSection, topicId, loading]);

  const readCount = useMemo(
    () => (topic ? topic.theory.filter((s) => chunkFlag(chunks, `theory:${s.id}`)).length : 0),
    [topic, chunks],
  );

  if (loading) return <div className="py-24 text-center text-muted-foreground">Loading…</div>;
  if (!topic) return <div className="py-24 text-center text-muted-foreground">Topic not found.</div>;

  const idx = topics.findIndex((t) => t.id === topic.id);
  const prev = topics[idx - 1];
  const next = topics[idx + 1];
  const sections = readFilter === "unread" ? topic.theory.filter((s) => !chunkFlag(chunks, `theory:${s.id}`)) : topic.theory;

  return (
    <div className="space-y-5">
      <header className="rounded-2xl border bg-card p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-teal-50 p-3 text-teal-700 dark:bg-teal-950 dark:text-teal-300"><TopicIcon name={topic.icon} className="h-7 w-7" /></div>
          <div className="min-w-0 flex-1">
            <h1 className="text-xl font-bold sm:text-2xl">T{topic.num} · {topic.title}</h1>
            <p className="mt-1.5 text-sm text-muted-foreground">{topic.intro}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {topic.refs.map((r) => (
                <span key={r} className="inline-flex items-center gap-1 rounded-full border bg-muted/50 px-2.5 py-0.5 text-xs text-muted-foreground"><Star className="h-3 w-3 text-amber-500" aria-hidden />{r}</span>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <div className="min-w-[180px] flex-1">
            <Progress value={topic.theory.length ? (readCount / topic.theory.length) * 100 : 0} className="h-2" />
          </div>
          <span className="text-xs text-muted-foreground">{readCount}/{topic.theory.length} sections read</span>
          <label className="flex cursor-pointer items-center gap-1.5 text-xs">
            <input type="radio" checked={readFilter === "all"} onChange={() => setReadFilter("all")} className="accent-teal-600" /> all
            <input type="radio" checked={readFilter === "unread"} onChange={() => setReadFilter("unread")} className="accent-teal-600 ml-2" /> unread only
          </label>
        </div>
        <nav aria-label="Sections" className="mt-4 flex flex-wrap gap-1.5">
          {topic.theory.map((s) => (
            <a key={s.id} href={`#/theory/${topic.id}?go=${s.id}`} className="rounded-full border bg-muted/40 px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:bg-teal-50 hover:text-teal-800 dark:hover:bg-teal-950 dark:hover:text-teal-300">
              {s.title}
            </a>
          ))}
        </nav>
      </header>

      <div className="space-y-4">
        {sections.map((s, i) => {
          const done = chunkFlag(chunks, `theory:${s.id}`);
          return (
            <Card key={s.id} id={s.id} className={done ? "border-teal-200 dark:border-teal-900" : ""}>
              <CardHeader className="flex-row items-start justify-between gap-3 pb-2">
                <CardTitle className="flex items-baseline gap-2 text-base">
                  <span className="text-sm font-semibold text-teal-600 dark:text-teal-400">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </CardTitle>
                <label className="flex shrink-0 cursor-pointer items-center gap-2 text-xs text-muted-foreground">
                  <Checkbox
                    checked={done}
                    aria-label={done ? "Mark section unread" : "Mark section read"}
                    onCheckedChange={(c) => (c ? setChunk(`theory:${s.id}`, true) : removeChunk(`theory:${s.id}`))}
                  />
                  {done ? "read" : "mark read"}
                </label>
              </CardHeader>
              <CardContent><Md>{s.body}</Md></CardContent>
            </Card>
          );
        })}
      </div>

      <div className="flex justify-between gap-3 pb-6">
        {prev ? (
          <Button variant="outline" onClick={() => go(`/theory/${prev.id}`)}><ChevronLeft className="mr-1 h-4 w-4" aria-hidden />T{prev.num} · {prev.short}</Button>
        ) : <span />}
        {next ? (
          <Button variant="outline" onClick={() => go(`/theory/${next.id}`)}>T{next.num} · {next.short}<ChevronRight className="ml-1 h-4 w-4" aria-hidden /></Button>
        ) : <span />}
      </div>
    </div>
  );
}
