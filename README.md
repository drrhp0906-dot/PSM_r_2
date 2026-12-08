# PSM Exam Companion

A local-first exam preparation app for **MBBS Preventive & Social Medicine (Community Medicine), Saurashtra University** — built for reading topics for the first time and scoring in the university pattern.

## What is inside

| Section | What it gives you |
|---|---|
| **Theory** | 84 compressed, first-reader-friendly sections across all 6 syllabus blocks — every term defined inline, tables for comparisons, Indian programme details, source-priority tags (K Park 27e first) |
| **QnA Bank** | 165 questions grouped exactly like the paper: 10m LAQ / 6m SN / 4m SN / 2m SAQ, each with a model-answer outline scaled to its marks |
| **Answer Maps** | A folder-tree blueprint for **every** question (165 maps) — the exact skeleton to reproduce in the hall. Each map links back to its question and vice-versa |
| **MCQ & Viva** | 143 MCQs (topic practice, 30-question mixed test, 35 numericals) + 88 viva / spotting / case-study / exercise cards. Scores, miss lists and attempt history are tracked |
| **Mind Map** | Radial map of the six syllabus blocks around PSM. Tap a block to fan out its theory sections (each deep-links to the text); dashed lines show how blocks depend on each other (e.g. Epidemiology feeds Screening and Immunization) |
| **Sources & Backup** | Reference list with priorities, university pattern, and the backup manager |

Coverage map (per syllabus):
1. **T1 Concepts of Health & Disease** — definition, positive health, dimensions, spectrum, determinants, indicators (with SRS/NFHS values), disease-illness-sickness, causation theories (triad → web → causal pies), natural history, iceberg, control/elimination/eradication, prevention levels, modes of intervention
2. **T2 Environment** — water (Bradley classification, IS 10500, slow vs rapid sand, chlorination), air & AQI, noise, radiation (units, ALARA), solid + biomedical waste (BMW Rules 2016 colour coding), sewage & excreta
3. **T3 Epidemiology** — measures of frequency, descriptive/analytical/experimental methods, case-control vs cohort, OR/RR/AR, RCT & blinding, Hill's viewpoints, bias & confounding, epidemic investigation, worked numericals
4. **T4 Immunization** — active/passive, herd immunity, vaccine classification, full National Immunization Schedule, UIP + Mission Indradhanush, cold chain (shake test, VVM, open vial policy), AEFI, and the practical corner: coverage, dropout rate, wastage factor, vaccine efficacy with worked examples
5. **T5 Screening** — Wilson-Jungner, sensitivity/specificity/PPV/NPV with 2x2 maths, lead-time & length bias, parallel vs sequential testing, NPCDCS/RBSK
6. **T6 Nutrition** — macronutrients & protein quality, micronutrients, PEM (Gomez/Waterlow/MUAC, F-75/F-100/RUTF), deficiency disorders, national programmes (ICDS, PM POSHAN, Anemia Mukt Bharat, NIDDCP, fortification), food-borne diseases & toxicants, adulteration

## Run it locally (Node + npm)

```bash
npm install        # also runs prisma generate via postinstall
npm run db:push    # creates the SQLite database (db/custom.db)
npm run dev        # http://localhost:3000
```

Production (optional):

```bash
npm run build
npm start
```

Requirements: Node 18+ (Node 20+ recommended). The SQLite file lives at `db/custom.db` (set in `.env`).

## How saving / backup works

- Every tick, MCQ answer and viva mastery is stored as a small **chunk**.
- Chunks are written **instantly to browser localStorage** (autoload on next visit) and pushed (debounced) to the **SQLite database on the local server** — your private "cloud".
- On startup the app **autoloads local chunks, then merges the cloud copy by timestamp** (latest wins per item), so two browsers stay in sync.
- Extra safety: **Export / Import JSON** buttons on the *Sources & Backup* page, plus explicit reset buttons for device and cloud.

## Editing / extending content

All content lives in typed data files:

```
src/content/
├── types.ts          # the contract (read the rules at the top)
├── health.ts         # T1
├── environment.ts    # T2
├── epidemiology.ts   # T3
├── immunization.ts   # T4
├── screening.ts      # T5
├── nutrition.ts      # T6
└── index.ts          # registry + CONTENT_VERSION
```

After editing: bump `CONTENT_VERSION` in `src/content/index.ts`, restart — the app re-seeds SQLite automatically on the next `/api/content` call. Validate integrity any time:

```bash
npm run validate:content   # checks id conventions, 1:1 question-map pairing, MCQ bounds
```

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · shadcn/ui · Prisma + SQLite · Zustand · react-markdown (GFM) · lucide-react.

## A note on accuracy

Content is compressed for reading and revision, not a textbook replacement. Figures that change with editions or circulars (RDAs, immunization schedule details, programme targets) carry a "verify" note — check them against the latest K Park edition or MoHFW guideline before quoting in the final exam.
