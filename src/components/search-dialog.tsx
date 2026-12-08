"use client";

import { useState } from "react";
import { useContent } from "@/lib/content-context";
import { go } from "@/lib/router";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from "@/components/ui/command";
import { BookOpen, FileQuestion, Map, ListChecks, GraduationCap } from "lucide-react";
import type { Topic } from "@/content/types";

export function SearchDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const { topics } = useContent();
  const [q, setQ] = useState("");

  const ql = q.trim().toLowerCase();
  const hasQuery = ql.length > 0;

  const theory = hasQuery
    ? topics.flatMap((t) => t.theory.filter((s) => s.title.toLowerCase().includes(ql)).map((s) => ({ t, s }))).slice(0, 8)
    : [];
  const questions = hasQuery
    ? topics.flatMap((t) => t.questions.filter((x) => x.text.toLowerCase().includes(ql)).map((x) => ({ t, x }))).slice(0, 8)
    : [];
  const maps = hasQuery
    ? topics.flatMap((t) => t.maps.filter((m) => m.title.toLowerCase().includes(ql)).map((m) => ({ t, m }))).slice(0, 8)
    : [];
  const mcqs = hasQuery ? topics.flatMap((t) => t.mcqs.filter((c) => c.q.toLowerCase().includes(ql)).map((c) => ({ t, c }))).slice(0, 6) : [];
  const viva = hasQuery ? topics.flatMap((t) => t.viva.filter((v) => v.q.toLowerCase().includes(ql)).map((v) => ({ t, v }))).slice(0, 6) : [];

  const pick = (path: string) => {
    go(path);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="overflow-hidden p-0" aria-describedby={undefined}>
        <DialogTitle className="sr-only">Search the companion</DialogTitle>
        <Command shouldFilter={false}>
          <CommandInput value={q} onValueChange={setQ} placeholder="Search theory, questions, maps, MCQs…" />
          <CommandList>
            {!hasQuery ? (
              <p className="p-6 text-center text-sm text-muted-foreground">Type to search 84 theory sections, 165 questions, 165 maps, 143 MCQs and 88 viva cards.</p>
            ) : null}
            {hasQuery && !theory.length && !questions.length && !maps.length && !mcqs.length && !viva.length ? <CommandEmpty>No matches.</CommandEmpty> : null}

            {theory.length ? (
              <CommandGroup heading="Theory sections">
                {theory.map(({ t, s }) => (
                  <CommandItem key={s.id} onSelect={() => pick(`/theory/${t.id}?go=${s.id}`)} className="gap-2">
                    <BookOpen className="h-4 w-4 shrink-0 text-teal-600" aria-hidden />
                    <span className="truncate">{s.title}</span>
                    <span className="ml-auto shrink-0 text-xs text-muted-foreground">T{t.num}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            ) : null}

            {questions.length ? (
              <CommandGroup heading="Questions">
                {questions.map(({ t, x }) => (
                  <CommandItem key={x.id} onSelect={() => pick(`/qna/${t.id}?go=${x.id}`)} className="gap-2">
                    <FileQuestion className="h-4 w-4 shrink-0 text-teal-600" aria-hidden />
                    <span className="truncate">{x.text}</span>
                    <span className="ml-auto shrink-0 text-xs text-muted-foreground">{x.marks}m</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            ) : null}

            {maps.length ? (
              <CommandGroup heading="Answer maps">
                {maps.map(({ t, m }) => (
                  <CommandItem key={m.id} onSelect={() => pick(`/maps/${t.id}?go=${m.id}`)} className="gap-2">
                    <Map className="h-4 w-4 shrink-0 text-teal-600" aria-hidden />
                    <span className="truncate">{m.title}</span>
                    <span className="ml-auto shrink-0 text-xs text-muted-foreground">{m.marks}m</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            ) : null}

            {mcqs.length || viva.length ? (
              <>
                <CommandSeparator />
                <CommandGroup heading="MCQ &amp; viva">
                  {mcqs.map(({ c }) => (
                    <CommandItem key={c.id} onSelect={() => pick("/mcq")} className="gap-2">
                      <ListChecks className="h-4 w-4 shrink-0 text-teal-600" aria-hidden />
                      <span className="truncate">{c.q}</span>
                    </CommandItem>
                  ))}
                  {viva.map(({ v }) => (
                    <CommandItem key={v.id} onSelect={() => pick("/mcq")} className="gap-2">
                      <GraduationCap className="h-4 w-4 shrink-0 text-teal-600" aria-hidden />
                      <span className="truncate">{v.q}</span>
                      <span className="ml-auto shrink-0 text-xs text-muted-foreground">{v.tag}</span>
                    </CommandItem>
                  ))}
                </CommandGroup>
              </>
            ) : null}
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  );
}

export type { Topic };
