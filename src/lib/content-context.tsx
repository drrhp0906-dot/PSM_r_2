"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Topic } from "@/content/types";

interface ContentState {
  topics: Topic[];
  totals: { theorySections: number; questions: number; maps: number; mcqs: number; viva: number } | null;
  loading: boolean;
  error: string | null;
}

const ContentCtx = createContext<ContentState>({
  topics: [],
  totals: null,
  loading: true,
  error: null,
});

export function ContentProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ContentState>({ topics: [], totals: null, loading: true, error: null });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/content");
        if (!res.ok) throw new Error("failed");
        const data = (await res.json()) as ContentState & { version: string };
        if (!cancelled) {
          setState({ topics: data.topics, totals: data.totals, loading: false, error: null });
        }
      } catch {
        if (!cancelled) setState({ topics: [], totals: null, loading: false, error: "Could not load content. Make sure the local server is running, then refresh." });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return <ContentCtx.Provider value={state}>{children}</ContentCtx.Provider>;
}

export function useContent() {
  return useContext(ContentCtx);
}

export function topicBy(topics: Topic[], id?: string): Topic | undefined {
  return topics.find((t) => t.id === id);
}
