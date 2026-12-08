"use client";

import { create } from "zustand";
import { useEffect } from "react";

/**
 * Progress is stored as small "chunks" keyed by content id.
 *
 * Backup engine (per the user's spec):
 *  1. Autoload: on app start, chunks remaining in browser localStorage are loaded first.
 *  2. Cloud merge: the local server's SQLite database acts as the private "cloud";
 *     on start we pull its chunks and merge (last-write-wins per key by timestamp).
 *  3. Autosave: every change is written to localStorage instantly and pushed to the
 *     cloud (debounced), including on page hide.
 */

export interface Chunk {
  v: unknown;
  at: number;
}

export type SyncStatus = "init" | "syncing" | "synced" | "offline";

interface ProgressStore {
  chunks: Record<string, Chunk>;
  hydrated: boolean;
  status: SyncStatus;
  lastSync: number | null;
  deviceId: string;
  setChunk: (key: string, v: unknown) => void;
  removeChunk: (key: string) => void;
  hydrateLocal: () => void;
  mergeRemote: (remote: Record<string, Chunk>) => void;
  pushNow: () => Promise<boolean>;
  pullCloud: () => Promise<void>;
  resetLocal: () => void;
  resetCloud: () => Promise<void>;
  importChunks: (imported: Record<string, Chunk>) => void;
  exportChunks: () => Record<string, Chunk>;
}

const LS_KEY = "psm-companion-chunks-v1";
const LS_DEVICE = "psm-companion-device-v1";

let pushTimer: ReturnType<typeof setTimeout> | null = null;

function persist(chunks: Record<string, Chunk>) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(chunks));
  } catch {
    // storage full/blocked — cloud copy still has the data
  }
}

function getDeviceId(): string {
  try {
    let d = localStorage.getItem(LS_DEVICE);
    if (!d) {
      d = "device-" + Math.random().toString(36).slice(2, 10);
      localStorage.setItem(LS_DEVICE, d);
    }
    return d;
  } catch {
    return "device-unknown";
  }
}

export const useProgress = create<ProgressStore>((set, get) => {
  function schedulePush() {
    if (pushTimer) clearTimeout(pushTimer);
    pushTimer = setTimeout(() => {
      void get().pushNow();
    }, 1200);
  }

  function applyMerged(remote: Record<string, Chunk>) {
    const local = get().chunks;
    const merged = { ...local };
    let changed = false;
    for (const [k, c] of Object.entries(remote)) {
      if (!c || typeof c.at !== "number") continue;
      if (!merged[k] || merged[k].at < c.at) {
        merged[k] = { v: c.v, at: c.at };
        changed = true;
      }
    }
    if (changed) persist(merged);
    set({ chunks: merged });
  }

  return {
    chunks: {},
    hydrated: false,
    status: "init",
    lastSync: null,
    deviceId: "device-unknown",

    setChunk: (key, v) => {
      const chunks = { ...get().chunks, [key]: { v, at: Date.now() } };
      set({ chunks });
      persist(chunks);
      schedulePush();
    },

    removeChunk: (key) => {
      const chunks = { ...get().chunks };
      delete chunks[key];
      set({ chunks });
      persist(chunks);
      schedulePush();
    },

    hydrateLocal: () => {
      let chunks: Record<string, Chunk> = {};
      try {
        const raw = localStorage.getItem(LS_KEY);
        if (raw) chunks = JSON.parse(raw) as Record<string, Chunk>;
      } catch {
        chunks = {};
      }
      set({ chunks, hydrated: true, deviceId: getDeviceId() });
    },

    mergeRemote: (remote) => applyMerged(remote),

    pushNow: async () => {
      const { chunks, deviceId } = get();
      if (Object.keys(chunks).length === 0) {
        set({ status: "synced", lastSync: Date.now() });
        return true;
      }
      set({ status: "syncing" });
      try {
        const res = await fetch("/api/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ deviceId, chunks }),
        });
        if (!res.ok) throw new Error("push failed");
        const data = (await res.json()) as { chunks: Record<string, Chunk> };
        applyMerged(data.chunks);
        set({ status: "synced", lastSync: Date.now() });
        return true;
      } catch {
        set({ status: "offline" });
        schedulePush(); // retry later
        return false;
      }
    },

    pullCloud: async () => {
      const { pushNow } = get();
      set({ status: "syncing" });
      try {
        const res = await fetch("/api/progress");
        if (!res.ok) throw new Error("pull failed");
        const data = (await res.json()) as { chunks: Record<string, Chunk> };
        applyMerged(data.chunks);
        // push anything local that was newer so both sides converge
        await pushNow();
      } catch {
        set({ status: "offline" });
      }
    },

    resetLocal: () => {
      set({ chunks: {} });
      persist({});
      schedulePush();
    },

    resetCloud: async () => {
      try {
        await fetch("/api/progress", { method: "DELETE" });
        set({ status: "synced", lastSync: Date.now() });
      } catch {
        set({ status: "offline" });
      }
    },

    importChunks: (imported) => {
      applyMerged(imported);
      schedulePush();
    },

    exportChunks: () => get().chunks,
  };
});

/** Boot the engine: autoload localStorage, then merge cloud, then autosave on hide. */
export function useProgressEngine() {
  const hydrateLocal = useProgress((s) => s.hydrateLocal);
  const pullCloud = useProgress((s) => s.pullCloud);
  const pushNow = useProgress((s) => s.pushNow);
  const hydrated = useProgress((s) => s.hydrated);

  useEffect(() => {
    if (!hydrated) hydrateLocal(); // step 1: autoload leftover local chunks
  }, [hydrated, hydrateLocal]);

  useEffect(() => {
    if (hydrated) void pullCloud(); // step 2: merge SQLite "cloud" backup
  }, [hydrated, pullCloud]);

  useEffect(() => {
    const onHide = () => {
      if (document.visibilityState === "hidden") void pushNow(); // step 3: flush on hide
    };
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", onHide);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pagehide", onHide);
    };
  }, [pushNow]);
}

// ── Derived helpers ─────────────────────────────────────────────────────────

export function chunkFlag(chunks: Record<string, Chunk>, key: string): boolean {
  const c = chunks[key];
  return !!(c && c.v);
}

export function chunkValue<T>(chunks: Record<string, Chunk>, key: string): T | undefined {
  const c = chunks[key];
  return c ? (c.v as T) : undefined;
}

export interface McqStat {
  c: number;
  w: number;
  last: number;
  lastOk?: boolean;
}

export function mcqStat(chunks: Record<string, Chunk>, mcqId: string): McqStat | undefined {
  return chunkValue<McqStat>(chunks, `mcq:q:${mcqId}`);
}

export function recordMcq(chunks: Record<string, Chunk>, mcqId: string, correct: boolean): McqStat {
  const prev = mcqStat(chunks, mcqId) ?? { c: 0, w: 0, last: 0, lastOk: undefined };
  return { c: prev.c + (correct ? 1 : 0), w: prev.w + (correct ? 0 : 1), last: Date.now(), lastOk: correct };
}

export interface AttemptRecord {
  id: string;
  mode: "topic" | "mixed" | "numerical" | "wrong";
  topicId?: string;
  total: number;
  correct: number;
  at: number;
  wrongIds: string[];
}

export function getAttempts(chunks: Record<string, Chunk>): AttemptRecord[] {
  const out: AttemptRecord[] = [];
  for (const [k, c] of Object.entries(chunks)) {
    if (k.startsWith("attempt:") && c && typeof c.v === "object" && c.v !== null) {
      const v = c.v as AttemptRecord;
      if (typeof v.total === "number") out.push(v);
    }
  }
  return out.sort((a, b) => b.at - a.at);
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
