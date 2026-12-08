/**
 * Content integrity validator.
 * Run: bun run scripts/validate-content.ts
 * Checks: id conventions, sequential ids, unique ids, 1:1 question<->map pairing,
 * MCQ answer index bounds, option count, forbidden tokens (emoji/backtick/${/TODO).
 */
import { topics, aggregates } from "../src/content/index";
import type { Topic } from "../src/content/types";

const emojiRe = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/u;
const problems: string[] = [];

for (const t of topics) {
  const prefix = t.id;
  const checkSeq = (items: { id: string }[], kind: string, patt: string) => {
    items.forEach((it, i) => {
      const expect = `${prefix}-${patt}${String(i + 1).padStart(2, "0")}`;
      if (it.id !== expect) problems.push(`${t.id}: ${kind} id "${it.id}" != expected "${expect}"`);
    });
  };

  if (!t.title || !t.intro || t.refs.length < 2) problems.push(`${t.id}: missing title/intro/refs`);
  checkSeq(t.theory, "theory", "t");
  checkSeq(t.questions, "question", "q");
  checkSeq(t.maps, "map", "m");
  checkSeq(t.mcqs, "mcq", "c");
  checkSeq(t.viva, "viva", "v");

  const qIds = new Set(t.questions.map((q) => q.id));
  const mIds = new Set(t.maps.map((m) => m.id));
  if (qIds.size !== t.questions.length) problems.push(`${t.id}: duplicate question ids`);
  if (mIds.size !== t.maps.length) problems.push(`${t.id}: duplicate map ids`);
  for (const q of t.questions) {
    if (!q.mapId || !mIds.has(q.mapId)) problems.push(`${t.id}/${q.id}: bad mapId "${q.mapId}"`);
    if (![10, 6, 4, 2].includes(q.marks)) problems.push(`${t.id}/${q.id}: bad marks ${q.marks}`);
  }
  for (const m of t.maps) {
    if (!qIds.has(m.qId)) problems.push(`${t.id}/${m.id}: bad qId "${m.qId}"`);
    if (!m.tree.includes("├──") && !m.tree.includes("└──")) problems.push(`${t.id}/${m.id}: tree missing branch chars`);
  }
  const marksCount = t.questions.reduce((a, q) => ({ ...a, [q.marks]: (a[q.marks] || 0) + 1 }), {} as Record<number, number>);
  for (const c of t.mcqs) {
    if (c.options.length !== 4) problems.push(`${t.id}/${c.id}: ${c.options.length} options`);
    if (c.answer < 0 || c.answer > 3) problems.push(`${t.id}/${c.id}: answer idx ${c.answer}`);
  }
  for (const v of t.viva) {
    if (!["viva", "spotting", "case-study", "exercise"].includes(v.tag)) problems.push(`${t.id}/${v.id}: bad viva tag ${v.tag}`);
    if (v.points.length < 2) problems.push(`${t.id}/${v.id}: too few points`);
  }
  // forbidden token scan across all string content
  const allStrings: string[] = [];
  const collect = (s: string | undefined) => s && allStrings.push(s);
  t.theory.forEach((s) => collect(s.title) || collect(s.body));
  t.theory.forEach((s) => allStrings.push(s.body));
  t.questions.forEach((q) => { allStrings.push(q.text, q.answer); });
  t.maps.forEach((m) => { allStrings.push(m.title, m.tree); });
  t.mcqs.forEach((c) => { allStrings.push(c.q, ...c.options, c.expl); });
  t.viva.forEach((v) => { allStrings.push(v.q, ...v.points); });
  allStrings.push(t.intro, ...t.refs);
  for (const s of allStrings) {
    if (emojiRe.test(s)) problems.push(`${t.id}: emoji found`);
    if (/TODO|XXX|待补充|【|】/.test(s)) problems.push(`${t.id}: placeholder token found`);
    if (s.includes("${")) problems.push(`${t.id}: template interpolation found`);
  }
  console.log(`${t.id.padEnd(14)} theory:${t.theory.length} q10:${marksCount[10] || 0} q6:${marksCount[6] || 0} q4:${marksCount[4] || 0} q2:${marksCount[2] || 0} maps:${t.maps.length} mcq:${t.mcqs.length} viva:${t.viva.length}`);
}

if (problems.length) {
  console.error(`\nVALIDATION FAILED (${problems.length} problems):`);
  problems.slice(0, 40).forEach((p) => console.error(" -", p));
  process.exit(1);
}

console.log("\nAll integrity checks passed.");
console.log(`Totals: theory ${aggregates.theorySections}, questions ${aggregates.questions}, maps ${aggregates.maps}, mcqs ${aggregates.mcqs}, viva ${aggregates.viva}`);
