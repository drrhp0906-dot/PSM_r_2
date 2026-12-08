/**
 * PSM Exam Companion — content contract.
 *
 * Every topic data file exports exactly one `Topic`. These rules are enforced
 * by scripts/validate-content.ts — read them before writing a topic file:
 *
 *  - Topic ids: health | environment | epidemiology | immunization | screening | nutrition
 *  - Theory section ids:   "<topic>-t01", "-t02", ... (sequential)
 *  - Question ids:         "<topic>-q01", "-q02", ... (sequential)
 *  - Map ids:              "<topic>-m01", "-m02", ... (sequential)
 *  - MCQ ids:              "<topic>-c01", "-c02", ... (sequential)
 *  - Viva ids:             "<topic>-v01", "-v02", ... (sequential)
 *  - EVERY question must have a mapId pointing to an AnswerMap, and every
 *    AnswerMap.qId must point back to a Question (1:1 pairing).
 *  - MCQ.answer is the 0-based index of the correct option in options[].
 *  - No emoji anywhere. No placeholder text (TODO/XXX/【】). Real facts only.
 */

export type Marks = 10 | 6 | 4 | 2;
export type McqKind = "theory" | "numerical";
export type VivaTag = "viva" | "spotting" | "case-study" | "exercise";

export interface TheorySection {
  /** "<topic>-t01" style */
  id: string;
  /** Section heading shown to the reader */
  title: string;
  /** Teaching-grade markdown (GFM tables allowed). Compressed but complete. */
  body: string;
}

export interface Question {
  /** "<topic>-q01" style */
  id: string;
  marks: Marks;
  /** The question as it would appear in the university paper */
  text: string;
  /** Model answer outline in markdown, scaled to the marks */
  answer: string;
  /** Id of the AnswerMap for this question (required) */
  mapId: string;
  /** Optional highlight e.g. "classic LAQ", "repeated in university exams" */
  tag?: string;
}

export interface AnswerMap {
  /** "<topic>-m01" style */
  id: string;
  /** Id of the question this map answers */
  qId: string;
  /** Short title, e.g. "Natural History of Disease" */
  title: string;
  marks: Marks;
  /**
   * Folder-tree style attempt blueprint rendered in a monospace block.
   * Use ├── └── │ characters and a root line. Keep 2m maps ~5-8 lines,
   * 4m ~7-10, 6m ~10-16, 10m ~16-26.
   */
  tree: string;
  /** One-line attempt strategy: time budget, diagrams, presentation tips */
  strategy?: string;
}

export interface MCQ {
  /** "<topic>-c01" style */
  id: string;
  q: string;
  /** exactly 4 options */
  options: string[];
  /** 0-based index of correct option */
  answer: number;
  /** Why the answer is right + why the tempting distractor is wrong */
  expl: string;
  kind: McqKind;
}

export interface VivaCard {
  /** "<topic>-v01" style */
  id: string;
  q: string;
  /** Key points the examiner expects (3-7 short bullets) */
  points: string[];
  tag: VivaTag;
}

export interface Topic {
  id: string;
  /** 1-based position in the syllabus list */
  num: number;
  title: string;
  /** Short sidebar label */
  short: string;
  /** Paper section this topic usually belongs to */
  section: "A" | "B";
  /** lucide-react icon name, e.g. "HeartPulse" */
  icon: string;
  /** 2-3 sentence orientation for a first-time reader */
  intro: string;
  /** Reference list with priority stars, e.g. "K Park 27e, Ch. 2 ****" */
  refs: string[];
  theory: TheorySection[];
  questions: Question[];
  maps: AnswerMap[];
  mcqs: MCQ[];
  viva: VivaCard[];
}
