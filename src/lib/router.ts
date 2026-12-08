"use client";

import { useMemo, useSyncExternalStore } from "react";

export interface Route {
  /** e.g. ["theory", "health"] */
  path: string[];
  query: Record<string, string>;
  raw: string;
}

function parse(hash: string): Route {
  const h = hash.replace(/^#/, "");
  const [p, q] = h.split("?");
  const query: Record<string, string> = {};
  if (q) {
    new URLSearchParams(q).forEach((v, k) => {
      query[k] = v;
    });
  }
  const path = p
    .split("/")
    .filter(Boolean)
    .map((seg) => {
      try {
        return decodeURIComponent(seg);
      } catch {
        return seg;
      }
    });
  return { path, query, raw: h };
}

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

/**
 * Hydration-safe hash router:
 * the server snapshot is always "" (dashboard), so SSR HTML always matches the
 * hydration render; after mount the client snapshot switches to the real hash.
 */
export function useRoute(): Route {
  const hash = useSyncExternalStore(
    subscribe,
    () => window.location.hash,
    () => "",
  );
  return useMemo(() => parse(hash), [hash]);
}

export function go(path: string) {
  if (path.startsWith("#")) path = path.slice(1);
  window.location.hash = path;
}

/** Scroll to an element after render and give it a brief highlight. */
export function scrollToId(id: string) {
  requestAnimationFrame(() => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      el.classList.add("flash-highlight");
      setTimeout(() => el.classList.remove("flash-highlight"), 1800);
    }
  });
}
