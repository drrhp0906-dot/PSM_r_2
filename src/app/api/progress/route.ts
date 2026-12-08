import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

interface IncomingChunk {
  v: unknown;
  at: number;
  deviceId?: string;
}

interface ChunkRow {
  key: string;
  value: string;
}

function parseRow(row: ChunkRow): { key: string; v: unknown; at: number; deviceId?: string } | null {
  try {
    const parsed = JSON.parse(row.value) as IncomingChunk;
    return { key: row.key, v: parsed.v, at: parsed.at, deviceId: parsed.deviceId };
  } catch {
    return null;
  }
}

export async function GET() {
  try {
    const rows = await db.progressChunk.findMany();
    const chunks = rows
      .map(parseRow)
      .filter((c): c is NonNullable<ReturnType<typeof parseRow>> => c !== null)
      .reduce<Record<string, { v: unknown; at: number; deviceId?: string }>>((acc, c) => {
        acc[c.key] = { v: c.v, at: c.at, deviceId: c.deviceId };
        return acc;
      }, {});
    return NextResponse.json({ chunks });
  } catch (e) {
    console.error("progress GET error", e);
    return NextResponse.json({ error: "progress_get_failed" }, { status: 500 });
  }
}

/**
 * Merge push: last-write-wins per key, resolved by the client timestamp `at`.
 * Returns the full merged chunk set so the client can converge immediately.
 */
export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { deviceId?: string; chunks?: Record<string, IncomingChunk> };
    const deviceId = body.deviceId ?? "unknown";
    const incoming = body.chunks ?? {};

    for (const [key, chunk] of Object.entries(incoming)) {
      if (!chunk || typeof chunk.at !== "number") continue;
      const existing = await db.progressChunk.findUnique({ where: { key } });
      if (existing) {
        const parsed = parseRow(existing);
        if (parsed && parsed.at >= chunk.at) continue; // cloud copy is newer or equal
        await db.progressChunk.update({
          where: { key },
          data: { value: JSON.stringify({ v: chunk.v, at: chunk.at, deviceId }) },
        });
      } else {
        await db.progressChunk.create({
          data: { key, value: JSON.stringify({ v: chunk.v, at: chunk.at, deviceId }) },
        });
      }
    }

    const rows = await db.progressChunk.findMany();
    const chunks = rows
      .map(parseRow)
      .filter((c): c is NonNullable<ReturnType<typeof parseRow>> => c !== null)
      .reduce<Record<string, { v: unknown; at: number; deviceId?: string }>>((acc, c) => {
        acc[c.key] = { v: c.v, at: c.at, deviceId: c.deviceId };
        return acc;
      }, {});
    return NextResponse.json({ chunks });
  } catch (e) {
    console.error("progress POST error", e);
    return NextResponse.json({ error: "progress_post_failed" }, { status: 500 });
  }
}

/** Clears the cloud backup (device-local data is untouched). */
export async function DELETE() {
  try {
    await db.progressChunk.deleteMany();
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("progress DELETE error", e);
    return NextResponse.json({ error: "progress_delete_failed" }, { status: 500 });
  }
}
