"use client";

import { useMemo, useRef, useState } from "react";
import { useContent } from "@/lib/content-context";
import { useProgress } from "@/lib/store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Cloud, CloudDownload, Download, RotateCcw, Star, Upload } from "lucide-react";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

const THEORY_SOURCES = [
  { ref: "K Park — Preventive and Social Medicine, 27th edition", stars: 4, note: "Primary textbook; every answer here is built on it" },
  { ref: "IAPSM Textbook of Community Medicine, 3rd edition", stars: 3, note: "Indian context, programmes, definitions" },
  { ref: "Major national guidelines (MoHFW/IPA/ICMR-NIN)", stars: 2, note: "NIS, AEFI guidelines, Anemia Mukt Bharat, NPCDCS, BMW Rules 2016, IS 10500" },
  { ref: "Other articles / sources", stars: 1, note: "WHO definitions, SRS/NFHS-5 data, FSSAI standards — cited inline where used" },
];

const PRACTICAL_SOURCES = [
  { ref: "Golden Pages of PSM — Parimal Patel", stars: 4, note: "Spotting, charts, practical answer formats" },
  { ref: "Mahajan's Biostatistics", stars: 3, note: "Numericals: OR/RR, screening indices, rates" },
  { ref: "Rajkumar Patil — Practical Mania for Community Medicine", stars: 3, note: "Epidemiological exercises, case discussions" },
  { ref: "DK Mahabalaraju — Essentials of Community Medicine Practicals", stars: 3, note: "Spotting lists and practical formats" },
];

function SourceRow({ s }: { s: { ref: string; stars: number; note: string } }) {
  return (
    <li className="flex items-start gap-3 py-2.5">
      <span className="mt-0.5 flex shrink-0" aria-label={`${s.stars} star priority`}>
        {Array.from({ length: s.stars }).map((_, i) => (
          <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden />
        ))}
      </span>
      <div>
        <div className="text-sm font-medium">{s.ref}</div>
        <div className="text-xs text-muted-foreground">{s.note}</div>
      </div>
    </li>
  );
}

export function SourcesView() {
  const chunks = useProgress((s) => s.chunks);
  const status = useProgress((s) => s.status);
  const lastSync = useProgress((s) => s.lastSync);
  const deviceId = useProgress((s) => s.deviceId);
  const pushNow = useProgress((s) => s.pushNow);
  const resetLocal = useProgress((s) => s.resetLocal);
  const resetCloud = useProgress((s) => s.resetCloud);
  const importChunks = useProgress((s) => s.importChunks);
  const exportChunks = useProgress((s) => s.exportChunks);
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  const chunkCount = useMemo(() => Object.keys(chunks).length, [chunks]);

  function handleExport() {
    const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), deviceId, chunks: exportChunks() }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `psm-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleImport(file: File) {
    try {
      const data = JSON.parse(await file.text()) as { chunks?: Record<string, { v: unknown; at: number }> };
      if (data.chunks) importChunks(data.chunks);
    } catch {
      // ignore malformed files
    }
  }

  const statusLabel = status === "synced" ? `Cloud synced${lastSync ? ` · ${new Date(lastSync).toLocaleTimeString()}` : ""}` : status === "syncing" ? "Syncing…" : status === "offline" ? "Offline — saved locally, will retry" : "Starting…";

  return (
    <div className="space-y-6 pb-6">
      <header>
        <h1 className="text-2xl font-bold">Sources, pattern &amp; backup</h1>
        <p className="mt-1 text-sm text-muted-foreground">Where every answer comes from, the university pattern, and how your progress is saved.</p>
      </header>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-1"><CardTitle className="text-base">Theory sources (priority order)</CardTitle></CardHeader>
          <CardContent><ul className="divide-y">{THEORY_SOURCES.map((s) => <SourceRow key={s.ref} s={s} />)}</ul></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-1"><CardTitle className="text-base">Practical sources</CardTitle></CardHeader>
          <CardContent><ul className="divide-y">{PRACTICAL_SOURCES.map((s) => <SourceRow key={s.ref} s={s} />)}</ul></CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-1"><CardTitle className="text-base">Saurashtra University theory pattern (per section)</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-sm">
              <thead className="bg-muted/60">
                <tr><th className="p-2.5 text-left font-semibold">Question type</th><th className="p-2.5 text-left font-semibold">Choice</th><th className="p-2.5 text-left font-semibold">Marks each</th><th className="p-2.5 text-left font-semibold">Subtotal</th></tr>
              </thead>
              <tbody className="divide-y">
                <tr><td className="p-2.5">Long Answer Question</td><td className="p-2.5">1 of 2</td><td className="p-2.5">10</td><td className="p-2.5">10</td></tr>
                <tr><td className="p-2.5">Short notes (big)</td><td className="p-2.5">3 of 4</td><td className="p-2.5">6</td><td className="p-2.5">18</td></tr>
                <tr><td className="p-2.5">Short notes (small)</td><td className="p-2.5">3 of 4</td><td className="p-2.5">4</td><td className="p-2.5">12</td></tr>
                <tr><td className="p-2.5">Short answer questions</td><td className="p-2.5">5 of 6</td><td className="p-2.5">2</td><td className="p-2.5">10</td></tr>
                <tr className="bg-muted/40"><td className="p-2.5 font-semibold" colSpan={3}>Section A = Section B = 50 marks; paper total</td><td className="p-2.5 font-semibold">100</td></tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">Practicals: viva from theory + practical syllabus, spotting (Immunization, Nutrition, Environment), epidemiological exercises (morbidity/mortality indicators, screening, vaccine calculations/efficacy/dropout), case studies (nutrition deficiency, immunization).</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-1">
          <CardTitle className="flex items-center gap-2 text-base"><Cloud className="h-4 w-4 text-teal-600" aria-hidden />Backup &amp; sync</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg border bg-muted/30 p-4 text-sm text-muted-foreground">
            <strong className="text-foreground">How saving works.</strong> Every tick, MCQ answer and viva mastery is written instantly to this browser&apos;s local storage (autoloads next visit) and pushed to the app&apos;s private SQLite backup on the local server (acts as your personal cloud). On startup the two are merged by timestamp — latest wins per item. Export a JSON file any time for an extra copy.
          </div>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <Badge variant={status === "offline" ? "destructive" : "default"} className="gap-1.5"><CloudDownload className="h-3 w-3" aria-hidden />{statusLabel}</Badge>
            <span className="text-muted-foreground">{chunkCount} saved items · device <code className="rounded bg-muted px-1">{deviceId}</code></span>
          </div>
          <Separator />
          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant="outline" onClick={() => { setBusy(true); void pushNow().finally(() => setBusy(false)); }} disabled={busy}><CloudDownload className="mr-1 h-4 w-4" aria-hidden />Sync now</Button>
            <Button size="sm" variant="outline" onClick={handleExport}><Download className="mr-1 h-4 w-4" aria-hidden />Export JSON</Button>
            <Button size="sm" variant="outline" onClick={() => fileRef.current?.click()}><Upload className="mr-1 h-4 w-4" aria-hidden />Import JSON</Button>
            <input ref={fileRef} type="file" accept="application/json" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) void handleImport(f); e.target.value = ""; }} />
            <AlertDialog>
              <AlertDialogTrigger asChild><Button size="sm" variant="outline">Reset this device</Button></AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader><AlertDialogTitle>Clear local progress on this device?</AlertDialogTitle><AlertDialogDescription>Local ticks/scores on this browser will be cleared. The cloud backup keeps its copy; on next load the cloud copy will re-merge back. For a true wipe, also reset the cloud.</AlertDialogDescription></AlertDialogHeader>
                <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={() => resetLocal()}>Reset local</AlertDialogAction></AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
            <AlertDialog>
              <AlertDialogTrigger asChild><Button size="sm" variant="destructive"><RotateCcw className="mr-1 h-4 w-4" aria-hidden />Reset cloud backup</Button></AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader><AlertDialogTitle>Delete the SQLite cloud backup?</AlertDialogTitle><AlertDialogDescription>All synced progress on the local server will be deleted. Local device copies remain. This cannot be undone.</AlertDialogDescription></AlertDialogHeader>
                <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction className="bg-rose-600 hover:bg-rose-700" onClick={() => void resetCloud()}>Delete backup</AlertDialogAction></AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-1"><CardTitle className="text-base">Honesty note</CardTitle></CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Content is compressed for reading and revision, not a replacement for the textbooks. Figures that change with editions or circulars (RDAs, schedules, programme targets) carry a &ldquo;verify&rdquo; note in the text — check them against the latest K Park edition or MoHFW guideline before quoting in your final exam.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
