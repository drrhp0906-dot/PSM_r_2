import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { topics, CONTENT_VERSION, aggregates } from "@/content";

/** Lazy, idempotent seeding: re-seeds whenever the data files' version changes. */
async function ensureSeeded() {
  const meta = await db.contentMeta.findUnique({ where: { id: "contentVersion" } });
  if (meta?.value === CONTENT_VERSION) return;

  // Wipe old content and re-seed (progress chunks are untouched).
  await db.$transaction([
    db.theoryChunk.deleteMany(),
    db.question.deleteMany(),
    db.answerMap.deleteMany(),
    db.mCQ.deleteMany(),
    db.vivaCard.deleteMany(),
    db.topic.deleteMany(),
  ]);

  for (const t of topics) {
    await db.topic.create({
      data: {
        id: t.id,
        num: t.num,
        title: t.title,
        short: t.short,
        section: t.section,
        icon: t.icon,
        intro: t.intro,
        refs: JSON.stringify(t.refs),
        chunks: {
          create: t.theory.map((s, i) => ({ id: s.id, title: s.title, body: s.body, ord: i })),
        },
        questions: {
          create: t.questions.map((q, i) => ({
            id: q.id,
            marks: q.marks,
            text: q.text,
            answer: q.answer,
            mapId: q.mapId,
            tag: q.tag,
            ord: i,
          })),
        },
        maps: {
          create: t.maps.map((m, i) => ({
            id: m.id,
            qId: m.qId,
            title: m.title,
            marks: m.marks,
            tree: m.tree,
            strategy: m.strategy,
            ord: i,
          })),
        },
        mcqs: {
          create: t.mcqs.map((c, i) => ({
            id: c.id,
            q: c.q,
            options: JSON.stringify(c.options),
            answer: c.answer,
            expl: c.expl,
            kind: c.kind,
            ord: i,
          })),
        },
        viva: {
          create: t.viva.map((v, i) => ({
            id: v.id,
            q: v.q,
            points: JSON.stringify(v.points),
            tag: v.tag,
            ord: i,
          })),
        },
      },
    });
  }

  await db.contentMeta.upsert({
    where: { id: "contentVersion" },
    create: { id: "contentVersion", value: CONTENT_VERSION },
    update: { value: CONTENT_VERSION },
  });
}

export async function GET() {
  try {
    await ensureSeeded();

    const [rows, meta] = await Promise.all([
      db.topic.findMany({
        orderBy: { num: "asc" },
        include: {
          chunks: { orderBy: { ord: "asc" } },
          questions: { orderBy: { ord: "asc" } },
          maps: { orderBy: { ord: "asc" } },
          mcqs: { orderBy: { ord: "asc" } },
          viva: { orderBy: { ord: "asc" } },
        },
      }),
      db.contentMeta.findUnique({ where: { id: "contentVersion" } }),
    ]);

    const payload = rows.map((r) => ({
      id: r.id,
      num: r.num,
      title: r.title,
      short: r.short,
      section: r.section as "A" | "B",
      icon: r.icon,
      intro: r.intro,
      refs: JSON.parse(r.refs) as string[],
      theory: r.chunks.map((c) => ({ id: c.id, title: c.title, body: c.body })),
      questions: r.questions.map((q) => ({
        id: q.id,
        marks: q.marks as 10 | 6 | 4 | 2,
        text: q.text,
        answer: q.answer,
        mapId: q.mapId ?? undefined,
        tag: q.tag ?? undefined,
      })),
      maps: r.maps.map((m) => ({
        id: m.id,
        qId: m.qId,
        title: m.title,
        marks: m.marks as 10 | 6 | 4 | 2,
        tree: m.tree,
        strategy: m.strategy ?? undefined,
      })),
      mcqs: r.mcqs.map((c) => ({
        id: c.id,
        q: c.q,
        options: JSON.parse(c.options) as string[],
        answer: c.answer,
        expl: c.expl,
        kind: c.kind as "theory" | "numerical",
      })),
      viva: r.viva.map((v) => ({
        id: v.id,
        q: v.q,
        points: JSON.parse(v.points) as string[],
        tag: v.tag as "viva" | "spotting" | "case-study" | "exercise",
      })),
    }));

    return NextResponse.json({
      version: meta?.value ?? CONTENT_VERSION,
      seededFrom: "sqlite",
      totals: aggregates,
      topics: payload,
    });
  } catch (e) {
    console.error("content route error", e);
    return NextResponse.json({ error: "content_load_failed" }, { status: 500 });
  }
}
