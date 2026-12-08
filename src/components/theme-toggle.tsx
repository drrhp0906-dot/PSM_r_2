"use client";

import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

/** CSS-driven so it is hydration-safe: icons swap via dark: variants. */
export function ThemeToggle() {
  function toggle() {
    const el = document.documentElement;
    const next = !el.classList.contains("dark");
    el.classList.toggle("dark", next);
    try {
      localStorage.setItem("psm-theme", next ? "dark" : "light");
    } catch {
      // ignore
    }
  }

  return (
    <Button variant="outline" size="sm" className="w-full justify-start gap-2 text-xs" onClick={toggle} aria-label="Toggle dark mode">
      <Sun className="hidden h-3.5 w-3.5 dark:block" aria-hidden />
      <Moon className="h-3.5 w-3.5 dark:hidden" aria-hidden />
      Theme
    </Button>
  );
}
