"use client";

import { ContentProvider } from "@/lib/content-context";
import { AppShell } from "@/components/app-shell";

export default function Page() {
  return (
    <ContentProvider>
      <AppShell />
    </ContentProvider>
  );
}
