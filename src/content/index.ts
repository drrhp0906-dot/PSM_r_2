import type { Topic } from "./types";
import { health } from "./health";
import { environment } from "./environment";
import { epidemiology } from "./epidemiology";
import { immunization } from "./immunization";
import { screening } from "./screening";
import { nutrition } from "./nutrition";

/** Master registry — order follows the university syllabus. */
export const topics: Topic[] = [health, environment, epidemiology, immunization, screening, nutrition];

export type { Topic } from "./types";

/** Version bump forces re-seed of SQLite content on next /api/content call. */
export const CONTENT_VERSION = "2026-12-01.1";

export const aggregates = {
  theorySections: topics.reduce((n, t) => n + t.theory.length, 0),
  questions: topics.reduce((n, t) => n + t.questions.length, 0),
  maps: topics.reduce((n, t) => n + t.maps.length, 0),
  mcqs: topics.reduce((n, t) => n + t.mcqs.length, 0),
  viva: topics.reduce((n, t) => n + t.viva.length, 0),
};
