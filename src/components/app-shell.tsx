"use client";

import { useEffect, useState } from "react";
import { useRoute } from "@/lib/router";
import { useProgress, useProgressEngine } from "@/lib/store";
import { DashboardView } from "@/components/views/dashboard";
import { TheoryListView, TheoryTopicView } from "@/components/views/theory";
import { QnAListView, QnATopicView } from "@/components/views/qna";
import { MapsListView, MapsTopicView } from "@/components/views/maps";
import { McqView } from "@/components/views/mcq";
import { SourcesView } from "@/components/views/sources";
import { MindMapView } from "@/components/views/mindmap";
import { SearchDialog } from "@/components/search-dialog";
import { TopicIcon } from "@/components/bits";
import { useContent } from "@/lib/content-context";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Cloud, CloudOff, FileQuestion, LayoutDashboard, ListChecks, Map as MapIcon, Network, Menu, BookOpen, Database, Search } from "lucide-react";

const NAV = [
  { key: "", label: "Dashboard", icon: LayoutDashboard },
  { key: "mindmap", label: "Mind Map", icon: Network },
  { key: "theory", label: "Theory", icon: BookOpen },
  { key: "qna", label: "QnA Bank", icon: FileQuestion },
  { key: "maps", label: "Answer Maps", icon: MapIcon },
  { key: "mcq", label: "MCQ & Viva", icon: ListChecks },
  { key: "sources", label: "Sources & Backup", icon: Database },
];

function SidebarNav({ active }: { active: string }) {
  const { topics } = useContent();
  const chunks = useProgress((s) => s.chunks);
  return (
    <nav className="flex flex-col gap-0.5" aria-label="Main">
      {NAV.map(({ key, label, icon: Icon }) => {
        const isActive = active === key;
        let badge: string | null = null;
        if (key === "theory") badge = `${topics.reduce((n, t) => n + t.theory.filter((s) => chunks[`theory:${s.id}`]).length, 0)} / ${topics.reduce((n, t) => n + t.theory.length, 0)}`;
        if (key === "qna") badge = `${topics.reduce((n, t) => n + t.questions.filter((q) => chunks[`qna:${q.id}`]).length, 0)} / ${topics.reduce((n, t) => n + t.questions.length, 0)}`;
        return (
          <a key={key || "dashboard"} href={`#/${key}`} aria-current={isActive ? "page" : undefined}
            className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors ${isActive ? "bg-teal-600 font-semibold text-white" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}>
            <Icon className="h-4 w-4 shrink-0" aria-hidden />
            <span className="flex-1">{label}</span>
            {badge ? <span className={`rounded-full px-2 py-0.5 text-[10px] tabular-nums ${isActive ? "bg-white/20 text-white" : "bg-muted text-muted-foreground"}`}>{badge}</span> : null}
          </a>
        );
      })}
    </nav>
  );
}

function SyncChip() {
  const status = useProgress((s) => s.status);
  const lastSync = useProgress((s) => s.lastSync);
  const label = status === "synced" ? `Backed up${lastSync ? ` ${new Date(lastSync).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}` : ""}` : status === "syncing" ? "Syncing…" : status === "offline" ? "Offline — local only" : "Starting…";
  return (
    <span className={`inline-flex w-full items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs ${status === "offline" ? "border-rose-300 text-rose-600 dark:border-rose-800 dark:text-rose-400" : "text-muted-foreground"}`}>
      {status === "offline" ? <CloudOff className="h-3.5 w-3.5" aria-hidden /> : <Cloud className="h-3.5 w-3.5" aria-hidden />}
      {label}
    </span>
  );
}

function Brand() {
  return (
    <a href="#/" className="flex items-center gap-2.5 px-2">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 text-white"><ListChecks className="h-5 w-5" aria-hidden /></span>
      <span>
        <span className="block text-sm font-bold leading-tight">PSM Companion</span>
        <span className="block text-[11px] leading-tight text-muted-foreground">Saurashtra University · MBBS</span>
      </span>
    </a>
  );
}

function MobileSidebar({ active }: { active: string }) {
  const [open, setOpen] = useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Open menu"><Menu className="h-5 w-5" /></Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-64 p-4">
        <SheetTitle className="sr-only">Navigation</SheetTitle>
        <div className="mb-4"><Brand /></div>
        <div onClick={() => setOpen(false)}><SidebarNav active={active} /></div>
        <div className="mt-4"><SyncChip /></div>
        <div className="mt-2"><ThemeToggle /></div>
      </SheetContent>
    </Sheet>
  );
}

export function AppShell() {
  useProgressEngine();
  const route = useRoute();
  const [searchOpen, setSearchOpen] = useState(false);
  const active = route.path[0] ?? "";
  const arg = route.path[1];
  const { loading, error, topics } = useContent();

  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, []);

  let view: React.ReactNode;
  if (error) view = <div className="py-24 text-center text-sm text-rose-600">{error}</div>;
  else if (loading) view = <div className="py-24 text-center text-muted-foreground">Loading your companion…</div>;
  else
    switch (active) {
      case "":
        view = <DashboardView />;
        break;
      case "theory":
        view = arg ? <TheoryTopicView topicId={arg} goSection={route.query.go} /> : <TheoryListView />;
        break;
      case "qna":
        view = arg ? <QnATopicView topicId={arg} goId={route.query.go} /> : <QnAListView />;
        break;
      case "maps":
        view = arg ? <MapsTopicView topicId={arg} goId={route.query.go} /> : <MapsListView />;
        break;
      case "mcq":
        view = <McqView />;
        break;
      case "mindmap":
        view = <MindMapView />;
        break;
      case "sources":
        view = <SourcesView />;
        break;
      default:
        view = <DashboardView />;
    }

  const currentTopic = arg ? topics.find((t) => t.id === arg) : undefined;
  const sectionLabel = NAV.find((n) => n.key === active)?.label ?? "Dashboard";

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r bg-card px-3 py-4 lg:flex">
        <Brand />
        <div className="mt-5 flex-1 overflow-y-auto">
          <SidebarNav active={active} />
          {currentTopic ? (
            <div className="mt-4 rounded-lg border bg-muted/30 p-2.5">
              <div className="flex items-center gap-2 px-1 pb-1.5 text-xs font-semibold text-muted-foreground">
                <TopicIcon name={currentTopic.icon} className="h-3.5 w-3.5" />Current: T{currentTopic.num} {currentTopic.short}
              </div>
              <div className="px-1 text-[11px] leading-relaxed text-muted-foreground">
                Theory <a className="underline hover:text-teal-700" href={`#/theory/${currentTopic.id}`}>read</a> · <a className="underline hover:text-teal-700" href={`#/qna/${currentTopic.id}`}>QnA</a> · <a className="underline hover:text-teal-700" href={`#/maps/${currentTopic.id}`}>maps</a>
              </div>
            </div>
          ) : null}
        </div>
        <div className="space-y-2 pt-3">
          <SyncChip />
          <ThemeToggle />
        </div>
      </aside>

      <div className="flex min-h-screen w-full flex-col lg:pl-64">
        {/* Mobile topbar */}
        <header className="sticky top-0 z-20 flex items-center gap-2 border-b bg-background/95 px-3 py-2 backdrop-blur lg:hidden">
          <MobileSidebar active={active} />
          <span className="flex-1 truncate text-sm font-semibold">{sectionLabel}{currentTopic ? ` · T${currentTopic.num} ${currentTopic.short}` : ""}</span>
          <Button variant="ghost" size="icon" aria-label="Search" onClick={() => setSearchOpen(true)}><Search className="h-5 w-5" /></Button>
        </header>

        {/* Desktop header strip */}
        <header className="hidden items-center justify-between border-b bg-background/95 px-6 py-2.5 backdrop-blur lg:flex">
          <div className="text-sm text-muted-foreground">{sectionLabel}{currentTopic ? ` · T${currentTopic.num} ${currentTopic.short}` : ""}</div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="h-8 text-xs text-muted-foreground" onClick={() => setSearchOpen(true)}>
              <Search className="mr-1.5 h-3.5 w-3.5" aria-hidden />Search everything
              <kbd className="ml-2 rounded border bg-muted px-1.5 py-0.5 font-mono text-[10px]">Ctrl K</kbd>
            </Button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6">{view}</main>

        <footer className="border-t bg-muted/20 px-6 py-3 text-center text-xs text-muted-foreground">
          PSM Exam Companion · built for personal revision, local-first — autosaves to this browser and the local SQLite backup · K Park 27e based
        </footer>
      </div>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </div>
  );
}
