"use client";

import { useEffect } from "react";
import { useContent, topicBy } from "@/lib/content-context";
import { go, scrollToId } from "@/lib/router";
import { TopicIcon, MarksBadge } from "@/components/bits";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, FileQuestion } from "lucide-react";

export function MapsListView() {
  const { topics, loading } = useContent();
  if (loading) return <div className="py-24 text-center text-muted-foreground">Loading…</div>;
  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-2xl font-bold">Answer maps</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Folder-tree blueprints for <strong>every</strong> question in the bank — the exact skeleton to reproduce in the hall.
          Each map links back to its question; each question links here.
        </p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {topics.map((t) => (
          <Card key={t.id} className="cursor-pointer transition-shadow hover:shadow-md" onClick={() => go(`/maps/${t.id}`)}>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2.5">
                <div className="rounded-lg bg-teal-50 p-2 text-teal-700 dark:bg-teal-950 dark:text-teal-300"><TopicIcon name={t.icon} className="h-5 w-5" /></div>
                <div>
                  <CardTitle className="text-sm">T{t.num} · {t.title}</CardTitle>
                  <div className="mt-1 text-xs text-muted-foreground">{t.maps.length} maps · {t.questions.filter((q) => q.marks === 10).length} LAQ · {t.questions.filter((q) => q.marks === 6).length} SN-6m</div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="font-mono text-[11px] leading-5 text-muted-foreground">
              <div>├── {t.maps[0]?.title ?? ""}</div>
              <div>└── … {t.maps.length - 1} more</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function MapsTopicView({ topicId, goId }: { topicId: string; goId?: string }) {
  const { topics, loading } = useContent();
  const topic = topicBy(topics, topicId);

  useEffect(() => {
    if (goId) scrollToId(goId);
  }, [goId, topicId, loading]);

  if (loading) return <div className="py-24 text-center text-muted-foreground">Loading…</div>;
  if (!topic) return <div className="py-24 text-center text-muted-foreground">Topic not found.</div>;

  const qById = new Map(topic.questions.map((q) => [q.id, q]));
  const idx = topics.findIndex((t) => t.id === topic.id);
  const prev = topics[idx - 1];
  const next = topics[idx + 1];

  return (
    <div className="space-y-5">
      <header className="rounded-2xl border bg-card p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-teal-50 p-3 text-teal-700 dark:bg-teal-950 dark:text-teal-300"><TopicIcon name={topic.icon} className="h-7 w-7" /></div>
          <div>
            <h1 className="text-xl font-bold sm:text-2xl">Maps · T{topic.num} {topic.short}</h1>
            <p className="text-sm text-muted-foreground">{topic.maps.length} attempt blueprints — read each tree top-to-bottom, that is the order of your answer.</p>
          </div>
        </div>
      </header>

      <div className="space-y-4">
        {topic.maps.map((m) => {
          const q = qById.get(m.qId);
          return (
            <Card key={m.id} id={m.id}>
              <CardHeader className="flex-row items-start justify-between gap-3 pb-2">
                <div>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <MarksBadge marks={m.marks} />
                    {m.title}
                  </CardTitle>
                  {q ? <div className="mt-1 text-xs text-muted-foreground">Answers: {q.text}</div> : null}
                </div>
                <Button size="sm" variant="outline" className="h-8 shrink-0" onClick={() => go(`/qna/${topic.id}?go=${m.qId}`)}>
                  <FileQuestion className="mr-1 h-3.5 w-3.5" aria-hidden />Back to QnA
                </Button>
              </CardHeader>
              <CardContent>
                <pre className="overflow-x-auto rounded-lg bg-stone-950 p-4 font-mono text-[12.5px] leading-6 text-stone-100">{m.tree}</pre>
                {m.strategy ? (
                  <p className="mt-2.5 text-xs text-muted-foreground"><span className="font-semibold text-teal-600 dark:text-teal-400">Attempt strategy:</span> {m.strategy}</p>
                ) : null}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="flex justify-between gap-3 pb-6">
        {prev ? <Button variant="outline" onClick={() => go(`/maps/${prev.id}`)}><ChevronLeft className="mr-1 h-4 w-4" aria-hidden />Maps · T{prev.num} {prev.short}</Button> : <span />}
        {next ? <Button variant="outline" onClick={() => go(`/maps/${next.id}`)}>Maps · T{next.num} {next.short}<ChevronRight className="ml-1 h-4 w-4" aria-hidden /></Button> : <span />}
      </div>
    </div>
  );
}
