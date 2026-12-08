"use client";

import { useMemo } from "react";
import { useContent } from "@/lib/content-context";
import { useProgress, chunkFlag } from "@/lib/store";
import { go } from "@/lib/router";
import { TopicIcon, ProgressRing, MarksBadge } from "@/components/bits";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { ChevronRight, GraduationCap, Library, FileQuestion, Map, ListChecks, Stethoscope, Microscope, Calculator, BookOpenCheck } from "lucide-react";

export function DashboardView() {
  const { topics, totals, loading } = useContent();
  const chunks = useProgress((s) => s.chunks);

  const agg = useMemo(() => {
    let theoryTotal = 0, theoryRead = 0, qnaTotal = 0, qnaDone = 0;
    let mcqCorrect = 0, mcqWrong = 0, vivaTotal = 0, vivaDone = 0;
    for (const t of topics) {
      for (const s of t.theory) { theoryTotal++; if (chunkFlag(chunks, `theory:${s.id}`)) theoryRead++; }
      for (const q of t.questions) { qnaTotal++; if (chunkFlag(chunks, `qna:${q.id}`)) qnaDone++; }
      for (const v of t.viva) { vivaTotal++; if (chunkFlag(chunks, `viva:${v.id}`)) vivaDone++; }
      for (const c of t.mcqs) {
        const st = chunks[`mcq:q:${c.id}`];
        if (st && typeof st.v === "object" && st.v !== null) {
          const v = st.v as { c: number; w: number };
          mcqCorrect += v.c; mcqWrong += v.w;
        }
      }
    }
    return { theoryTotal, theoryRead, qnaTotal, qnaDone, mcqCorrect, mcqWrong, vivaTotal, vivaDone };
  }, [topics, chunks]);

  const mcqAcc = agg.mcqCorrect + agg.mcqWrong > 0 ? (agg.mcqCorrect / (agg.mcqCorrect + agg.mcqWrong)) * 100 : 0;

  if (loading) {
    return <div className="py-24 text-center text-muted-foreground">Loading your companion…</div>;
  }

  return (
    <div className="space-y-8">
      {/* Hero */}
      <div className="rounded-2xl border bg-gradient-to-br from-teal-600 via-teal-700 to-emerald-800 p-6 text-white shadow-sm sm:p-8">
        <div className="flex items-center gap-2 text-sm font-medium text-teal-100">
          <GraduationCap className="h-5 w-5" aria-hidden />
          MBBS · Preventive &amp; Social Medicine · Saurashtra University
        </div>
        <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">PSM Exam Companion</h1>
        <p className="mt-2 max-w-3xl text-sm text-teal-50/90 sm:text-base">
          First-read theory, mark-wise question bank, answer maps for every question, and MCQ/viva practice —
          compressed from K Park 27e and national guidelines, in the university exam pattern.
        </p>
        <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium">
          {[
            `${totals?.theorySections ?? 0} theory sections`,
            `${totals?.questions ?? 0} questions with maps`,
            `${totals?.mcqs ?? 0} MCQs`,
            `${totals?.viva ?? 0} viva / spotting cards`,
          ].map((s) => (
            <span key={s} className="rounded-full bg-white/15 px-3 py-1">{s}</span>
          ))}
        </div>
      </div>

      {/* Progress rings */}
      <Card>
        <CardContent className="flex flex-wrap items-center justify-around gap-6 p-6">
          <ProgressRing value={agg.theoryTotal ? (agg.theoryRead / agg.theoryTotal) * 100 : 0} label="Theory read" sub={`${agg.theoryRead} / ${agg.theoryTotal} sections`} />
          <ProgressRing value={agg.qnaTotal ? (agg.qnaDone / agg.qnaTotal) * 100 : 0} label="QnA practised" sub={`${agg.qnaDone} / ${agg.qnaTotal} questions`} />
          <ProgressRing value={mcqAcc} label="MCQ accuracy" sub={`${agg.mcqCorrect} correct / ${agg.mcqCorrect + agg.mcqWrong} attempted`} />
          <ProgressRing value={agg.vivaTotal ? (agg.vivaDone / agg.vivaTotal) * 100 : 0} label="Viva mastered" sub={`${agg.vivaDone} / ${agg.vivaTotal} cards`} />
        </CardContent>
      </Card>

      {/* Topics */}
      <section>
        <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold"><Library className="h-5 w-5 text-teal-600" aria-hidden /> Syllabus blocks</h2>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {topics.map((t) => {
            const tRead = t.theory.filter((s) => chunkFlag(chunks, `theory:${s.id}`)).length;
            const qDone = t.questions.filter((q) => chunkFlag(chunks, `qna:${q.id}`)).length;
            return (
              <Card key={t.id} className="flex flex-col">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="rounded-lg bg-teal-50 p-2 text-teal-700 dark:bg-teal-950 dark:text-teal-300">
                        <TopicIcon name={t.icon} className="h-5 w-5" />
                      </div>
                      <div>
                        <CardTitle className="text-sm leading-snug">T{t.num} · {t.title}</CardTitle>
                        <div className="mt-1 flex gap-1.5 text-xs text-muted-foreground">
                          <Badge variant="outline" className="h-5 px-1.5 text-[10px]">Section {t.section}</Badge>
                          <span>{t.mcqs.length} MCQs · {t.viva.length} viva</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="mt-auto space-y-3">
                  <div>
                    <div className="mb-1 flex justify-between text-xs text-muted-foreground"><span>Theory</span><span>{tRead}/{t.theory.length}</span></div>
                    <Progress value={t.theory.length ? (tRead / t.theory.length) * 100 : 0} className="h-1.5" />
                  </div>
                  <div>
                    <div className="mb-1 flex justify-between text-xs text-muted-foreground"><span>QnA</span><span>{qDone}/{t.questions.length}</span></div>
                    <Progress value={t.questions.length ? (qDone / t.questions.length) * 100 : 0} className="h-1.5" />
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="secondary" className="h-8 flex-1" onClick={() => go(`/theory/${t.id}`)}><BookOpenCheck className="mr-1 h-3.5 w-3.5" aria-hidden />Read</Button>
                    <Button size="sm" variant="secondary" className="h-8 flex-1" onClick={() => go(`/qna/${t.id}`)}><FileQuestion className="mr-1 h-3.5 w-3.5" aria-hidden />QnA</Button>
                    <Button size="sm" variant="secondary" className="h-8 flex-1" onClick={() => go(`/maps/${t.id}`)}><Map className="mr-1 h-3.5 w-3.5" aria-hidden />Maps</Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Practical corner */}
      <section>
        <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold"><Stethoscope className="h-5 w-5 text-teal-600" aria-hidden /> Practicals corner</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <Card className="cursor-pointer transition-shadow hover:shadow-md" onClick={() => go("/mcq")}>
            <CardHeader className="pb-2"><CardTitle className="flex items-center gap-2 text-sm"><Microscope className="h-4 w-4 text-teal-600" aria-hidden />Spotting practice</CardTitle></CardHeader>
            <CardContent className="text-xs text-muted-foreground">Viva cards tagged &ldquo;spotting&rdquo; for Immunization, Nutrition and Environment spotting stations.</CardContent>
          </Card>
          <Card className="cursor-pointer transition-shadow hover:shadow-md" onClick={() => go("/mcq")}>
            <CardHeader className="pb-2"><CardTitle className="flex items-center gap-2 text-sm"><Calculator className="h-4 w-4 text-teal-600" aria-hidden />Epidemiological exercises</CardTitle></CardHeader>
            <CardContent className="text-xs text-muted-foreground">Numerical MCQs and worked cards: vaccine efficacy, dropout rate, wastage factor, screening 2x2.</CardContent>
          </Card>
          <Card className="cursor-pointer transition-shadow hover:shadow-md" onClick={() => go("/mcq")}>
            <CardHeader className="pb-2"><CardTitle className="flex items-center gap-2 text-sm"><ListChecks className="h-4 w-4 text-teal-600" aria-hidden />Case studies</CardTitle></CardHeader>
            <CardContent className="text-xs text-muted-foreground">Nutrition deficiency and immunization case cards with the expected answers.</CardContent>
          </Card>
        </div>
      </section>

      {/* Exam pattern */}
      <section>
        <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold"><FileQuestion className="h-5 w-5 text-teal-600" aria-hidden /> University theory pattern</h2>
        <Card>
          <CardContent className="p-0">
            <div className="grid sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x">
              {(["A", "B"] as const).map((sec) => (
                <div key={sec} className="p-5">
                  <div className="mb-2 flex items-center gap-2 text-sm font-semibold">Section {sec} <span className="text-xs font-normal text-muted-foreground">(50 marks)</span></div>
                  <ul className="space-y-1.5 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2"><MarksBadge marks={10} /> LAQ — attempt 1 of 2</li>
                    <li className="flex items-center gap-2"><MarksBadge marks={6} /> Short notes — 3 of 4</li>
                    <li className="flex items-center gap-2"><MarksBadge marks={4} /> Short notes — 3 of 4</li>
                    <li className="flex items-center gap-2"><MarksBadge marks={2} /> SAQ — 5 of 6</li>
                  </ul>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* How to use */}
      <Card>
        <CardHeader><CardTitle className="text-base">Suggested workflow (first read + exam mode)</CardTitle></CardHeader>
        <CardContent>
          <ol className="space-y-2 text-sm text-muted-foreground">
            {[
              "Read a theory block here once — slowly; every term is defined inline (K Park 27e based).",
              "Open the matching QnA bank and read the model answers with their marks; tick questions you can now reproduce.",
              "Before the next block, walk the Answer Maps for that topic — they are the skeletons you must reproduce in the hall.",
              "Close the week with the topic MCQs + viva cards; numericals from immunization and screening are guaranteed practical material.",
              "Your ticks, scores and viva mastery autosave to this browser and to the local SQLite backup — nothing to manage.",
            ].map((s, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-100 text-xs font-bold text-teal-800 dark:bg-teal-950 dark:text-teal-300">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
          <Button className="mt-4" onClick={() => go("/theory/health")}>Start with T1 · Concepts of Health <ChevronRight className="ml-1 h-4 w-4" aria-hidden /></Button>
        </CardContent>
      </Card>
    </div>
  );
}
