import type { Topic } from "./types";

/**
 * Topic 5 — Screening for Diseases
 * Sources: K Park 27e Ch. 5 (****), Wilson & Jungner WHO monograph 1968 (**),
 * NPCDCS guidelines (MoHFW) (**), IAPSM TB 3e (***)
 */
export const screening: Topic = {
  id: "screening",
  num: 5,
  title: "Screening for Diseases",
  short: "Screening",
  section: "A",
  icon: "SearchCheck",
  intro:
    "Screening is the search for unrecognized disease or risk factors using quick applied tests. It is the practical bridge between epidemiology and clinical care, and its maths (sensitivity, specificity, predictive values) is a guaranteed numerical in both theory and practicals. Master the 2x2 table until you can reproduce it blind.",
  refs: [
    "K Park 27e, Ch. 5 — Epidemiology (Screening section) ****",
    "Wilson & Jungner, WHO Public Health Paper 34, 1968 **",
    "NPCDCS / Operational Framework for NCD screening, MoHFW **",
    "IAPSM TB 3e ***",
  ],

  theory: [
    {
      id: "screening-t01",
      title: "Concept of Screening",
      body: `**Screening** = "the search for unrecognized disease or defect by means of rapidly applied tests in apparently healthy people" (K Park). It is applied to **asymptomatic** persons to sort them into "probably diseased" vs "probably not diseased".

**Screening is NOT diagnosis**:

| Screening test | Diagnostic test |
|---|---|
| Applied to apparently healthy (asymptomatic) | Applied to sick/symptomatic |
| Single test, quick, cheap | Multiple investigations |
| Result: "suspect" or "not suspect" | Result: definitive diagnosis |
| Based on one criterion | Uses many criteria |
| Positive → referred for confirmation | Positive → treatment begins |

**Objectives**: detect early disease (better outcome), detect risk factors, reduce morbidity/mortality, support control programmes.

**Requirements of screening test**: **simple, safe, cheap, quick, acceptable, accurate** (high validity), reliable. The classic mnemonic — "**3 S's, CQA**": Simple, Safe, Speedy, Cheap, Quick, Acceptable, Accurate.`,
    },
    {
      id: "screening-t02",
      title: "Validity of Screening Tests — the 2x2 Table",
      body: `**Validity** = how well the test measures what it should (detects true positives and true negatives). Two components: **sensitivity** and **specificity**.

**The 2x2 table (memorize layout)**:

|  | Disease **present** | Disease **absent** |
|---|---|---|
| Test **positive** | a (true positive) | b (false positive) |
| Test **negative** | c (false negative) | d (true negative) |

- **Sensitivity** = a/(a+c) — ability to detect **diseased** as positive; "no false negatives".
- **Specificity** = d/(b+d) — ability to detect **non-diseased** as negative; "no false positives".
- **PPV** = a/(a+b) — of all positives, how many truly diseased.
- **NPV** = d/(c+d) — of all negatives, how many truly disease-free.
- **Accuracy** = (a+d)/(a+b+c+d) — overall correct results.
- **Youden index** = Sensitivity + Specificity − 1 (0 to 1; test of validity).

**Key behaviours**:
- **PPV rises with disease prevalence**; NPV falls — the same test performs better in high-risk groups.
- **Cut-off trade-off**: lowering the cut-off raises sensitivity but lowers specificity, and vice versa.
- A **high-sensitivity** test is chosen when missing a case is dangerous (e.g., fatal but curable disease); a **high-specificity** test when follow-up confirmation is costly or harmful.`,
    },
    {
      id: "screening-t03",
      title: "Wilson-Jungner Criteria (WHO, 1968)",
      body: `**Ten criteria** for judging whether a screening programme is worth doing — the most quoted list in PSM exams:

1. The condition sought should be an **important health problem** (prevalence, seriousness).
2. There should be an **accepted treatment** for recognized disease.
3. **Facilities** for diagnosis and treatment should be available.
4. There should be a **recognizable latent or early symptomatic stage**.
5. There should be a **suitable test** (acceptable, accurate).
6. The test should be **acceptable to the population**.
7. **Natural history** of the condition should be adequately understood (latent → declared).
8. There should be an **agreed policy on whom to treat** as patients.
9. **Cost of case-finding** should be economically balanced in relation to total expenditure.
10. Case-finding should be a **continuing process**, not a one-off project.

> Exam pearl: Write the criteria numbered; examiner counts to 10. Pair each with a screening example (e.g., #4 — Pap smear detects carcinoma in situ).`,
    },
    {
      id: "screening-t04",
      title: "Lead Time, Length Bias and Programme Evaluation",
      body: `**Lead time** = interval between detection of disease by **screening** and the time it would have been diagnosed **clinically**. Screening moves diagnosis earlier; it does not necessarily change the disease course.

- **Lead time bias**: survival after screened diagnosis looks longer **only because** diagnosis happened earlier — no real benefit. Extreme case: detecting untreatable disease early only lengthens "disease time".
- **Length bias**: screening preferentially detects **slowly progressing** (better prognosis) cases; fast aggressive cancers arise and present between screening rounds — so screened cohorts look better than reality.
- **False positive burden**: anxiety, investigations, costs; **false negative** = false reassurance.

**Evaluation of a screening programme** must therefore use **mortality reduction** (not survival rates) in properly designed studies, plus: coverage, quality (sensitivity in programme conditions), cost-effectiveness, and follow-up of positives.`,
    },
    {
      id: "screening-t05",
      title: "Sequential and Simultaneous (Parallel) Testing",
      body: `When **two tests (A, B)** are combined:

| Approach | Net sensitivity | Net specificity |
|---|---|---|
| **Simultaneous / parallel** (positive if EITHER is positive) | ↑ **1 − (1−Se_A)(1−Se_B)** | ↓ Sp_A x Sp_B |
| **Sequential / two-stage** (B done only if A positive; positive needs BOTH) | ↓ Se_A x Se_B | ↑ |

- **Parallel testing** → maximizes sensitivity → use when missing disease is serious.
- **Sequential testing** → maximizes specificity → use when confirmation is expensive (e.g., ELISA + Western blot logic).

**Concept chain**: sensitivity-specificity trade-off → cut-off choice → single vs combined tests → predictive values depend on prevalence → hence screen **high-risk groups** first.`,
    },
    {
      id: "screening-t06",
      title: "Types of Screening",
      body: `1. **Mass screening** — whole population (e.g., vitamin A prophylaxis rounds historically). Costly; low yield if prevalence low.
2. **High-risk / selective screening** — defined risk groups (e.g., screening IVDUs for HIV, family history groups, antenatal women for anaemia). More cost-effective.
3. **Multiphasic screening** — **several tests simultaneously** on the same occasion (BP + sugar + haemoglobin + urine). Economical in time; may over-diagnose.
4. **Case-finding / opportunistic screening** — screening persons who attend health facilities **for other reasons** (e.g., BP checked at OPD visit). "Prescriptive case-finding": the doctor screens specifically indicated persons.

**National screening (India) — quote in answers**:
- **NP-NCD / NPCDCS**: population-based screening of **≥30 years** for **hypertension, diabetes** and **three cancers — oral, breast, cervical** at sub-centre/PHC by ANM/ASHA (operational guidelines 2016-2020).
- **RBSK** (Rashtriya Bal Swasthya Karyakram): children 0-18 years; **"4 Ds"** — Defects at birth, Deficiencies, Diseases, Developmental delays/disabilities.
- **Antenatal screening**: anaemia, HIV, syphilis, Rh, gestational diabetes.
- **Newborn screening**: congenital hypothyroidism, congenital deafness (part of RBSK).`,
    },
  ],

  questions: [
    {
      id: "screening-q01",
      marks: 10,
      text: "Define screening. Discuss the requirements of a good screening test and the WHO (Wilson-Jungner) criteria for screening programmes.",
      answer: `1. **Definition** (quote: search for unrecognized disease/defect by rapidly applied tests in apparently healthy people). (1.5 m)
2. **Screening vs diagnosis** — 4-5 point table. (2 m)
3. **Requirements of the test**: simple, safe, cheap, quick, acceptable, accurate, reliable. (1.5 m)
4. **Wilson-Jungner 10 criteria** — numbered list, each 1 line. (4.5 m)
5. **Close**: screening is worthwhile only when the full chain — problem → test → treatment → policy — holds. (0.5 m)`,
      mapId: "screening-m01",
      tag: "classic LAQ",
    },
    {
      id: "screening-q02",
      marks: 10,
      text: "Define sensitivity and specificity. Explain the validity of a screening test using the 2x2 table, predictive values and the effect of prevalence.",
      answer: `1. **Validity = sensitivity + specificity**; define both in words. (1.5 m)
2. **2x2 table** with a, b, c, d labelled. (1.5 m)
3. **Formulas**: Se = a/(a+c), Sp = d/(b+d), PPV = a/(a+b), NPV = d/(c+d), accuracy, Youden index. (2.5 m)
4. **Sensitivity vs specificity trade-off** with cut-off explanation. (1.5 m)
5. **Effect of prevalence**: PPV ↑ with prevalence, NPV ↓; hence screen high-risk groups; small worked example (e.g., prevalence 1% vs 10% changes PPV). (2.5 m)
6. Choice rule: high Se for fatal-curable disease, high Sp when confirmation costly. (0.5 m)`,
      mapId: "screening-m02",
      tag: "classic, numerical LAQ",
    },
    {
      id: "screening-q03",
      marks: 10,
      text: "Describe the types of screening and explain how a screening programme is evaluated (lead time, length bias, mortality vs survival).",
      answer: `1. **Types**: mass, high-risk/selective, multiphasic, case-finding/opportunistic — define + example each. (4 m)
2. **Lead time** definition + diagram (screen-detected vs clinically detected timeline). (2 m)
3. **Lead time bias** and **length bias** explained with examples. (2.5 m)
4. **Evaluation**: use mortality reduction, not survival; coverage; programme sensitivity; cost-effectiveness; follow-up of positives. (1.5 m)`,
      mapId: "screening-m03",
    },
    {
      id: "screening-q04",
      marks: 6,
      text: "Differentiate between sensitivity and specificity with the trade-off at different cut-off points.",
      answer: `1. Definitions with formulas from 2x2 table. (2.5 m)
2. Inverse trade-off: cut-off ↓ → Se ↑, Sp ↓; cut-off ↑ → Se ↓, Sp ↑. (2 m)
3. Choice rule with example (glucose cut-off for diabetes screening). (1.5 m)`,
      mapId: "screening-m04",
    },
    {
      id: "screening-q05",
      marks: 6,
      text: "Write a short note on predictive values of a screening test and the effect of prevalence on them.",
      answer: `1. PPV and NPV definitions + formulas. (2.5 m)
2. PPV ↑ as prevalence ↑; NPV falls; same test better in high-risk setting. (2 m)
3. Implication: population screening of low-prevalence disease floods positives (false positives). (1.5 m)`,
      mapId: "screening-m05",
    },
    {
      id: "screening-q06",
      marks: 6,
      text: "Write a short note on lead time and lead time bias.",
      answer: `1. Lead time definition + timeline diagram. (2.5 m)
2. Lead time bias: apparent survival gain from earlier diagnosis without benefit. (2 m)
3. Extreme example (untreatable disease); why mortality (not survival) must evaluate programmes. (1.5 m)`,
      mapId: "screening-m06",
    },
    {
      id: "screening-q07",
      marks: 6,
      text: "Write a short note on length bias in screening.",
      answer: `1. Definition: screening over-represents slow-growing, better-prognosis cases. (2 m)
2. Mechanism: fast cancers present between rounds ("interval cancers"). (2 m)
3. Consequence: screened cohorts appear to fare better; evaluation must be randomized. (2 m)`,
      mapId: "screening-m07",
    },
    {
      id: "screening-q08",
      marks: 6,
      text: "Differentiate mass screening from high-risk screening.",
      answer: `Table: population covered, cost, yield, examples (mass — community surveys; high-risk — ANC anaemia screening, IVDU HIV screening), advantage (high-risk more cost-effective when prevalence low).`,
      mapId: "screening-m08",
    },
    {
      id: "screening-q09",
      marks: 6,
      text: "Write a short note on multiphasic screening.",
      answer: `1. Definition: several screening tests on same occasion. (2 m)
2. Merits: time-saving, economical, broad profile. (2 m)
3. Demerits: over-diagnosis, follow-up burden, cost of false positives. (2 m)`,
      mapId: "screening-m09",
    },
    {
      id: "screening-q10",
      marks: 6,
      text: "Write a short note on case-finding / opportunistic screening.",
      answer: `1. Definition: screening persons attending facilities for unrelated reasons. (2 m)
2. Prescriptive case-finding (indicated screening by the doctor). (2 m)
3. Example: BP/RBS checked at OPD; cheaper entry point in India's NCD programme. (2 m)`,
      mapId: "screening-m10",
    },
    {
      id: "screening-q11",
      marks: 4,
      text: "Write a short note on Youden index and accuracy.",
      answer: `1. Youden index J = Se + Sp − 1; range 0-1; higher = better test validity. (2 m)
2. Accuracy = (a+d)/total; overall proportion correct. (2 m)`,
      mapId: "screening-m11",
    },
    {
      id: "screening-q12",
      marks: 4,
      text: "Compare sequential (two-stage) and simultaneous (parallel) screening tests.",
      answer: `Table: net sensitivity & net specificity formulas; parallel ↑ Se ↓ Sp; sequential ↓ Se ↑ Sp; indications for each.`,
      mapId: "screening-m12",
    },
    {
      id: "screening-q13",
      marks: 4,
      text: "List the desirable characteristics of a screening test.",
      answer: `Simple, safe, cheap, quick, acceptable, accurate (high validity), reliable/reproducible — one line each.`,
      mapId: "screening-m13",
    },
    {
      id: "screening-q14",
      marks: 4,
      text: "Describe cancer screening under the national NCD programme (NPCDCS).",
      answer: `1. Target: ≥30 years; community level by ANM/ASHA. (1 m)
2. Cancers: **oral** (visual inspection), **breast** (clinical breast examination), **cervical** (VIA/Pap). (2 m)
3. Referral chain SC → PHC → CHC → district NCD clinic; NCD portal tracking. (1 m)`,
      mapId: "screening-m14",
    },
    {
      id: "screening-q15",
      marks: 4,
      text: "Write a short note on RBSK childhood screening.",
      answer: `1. Rashtriya Bal Swasthya Karyakram under NHM; ages 0-18. (1 m)
2. "4 Ds": Defects at birth, Deficiencies, Diseases, Developmental delays including disabilities. (2.5 m)
3. Tools: DEHCH (district early intervention centre), mobile health teams. (0.5 m)`,
      mapId: "screening-m15",
    },
    {
      id: "screening-q16",
      marks: 2,
      text: "Differentiate a screening test from a diagnostic test (any four points).",
      answer: `Screening: asymptomatic, single quick test, "suspect" result, cheap. Diagnostic: symptomatic, multiple criteria/tests, definitive, costlier.`,
      mapId: "screening-m16",
    },
    {
      id: "screening-q17",
      marks: 2,
      text: "Write the formulas for sensitivity, specificity, PPV and NPV (2x2 table).",
      answer: `Se = a/(a+c); Sp = d/(b+d); PPV = a/(a+b); NPV = d/(c+d).`,
      mapId: "screening-m17",
    },
    {
      id: "screening-q18",
      marks: 2,
      text: "Name four conditions for which population screening is done in India.",
      answer: `Hypertension, diabetes (≥30 y); oral, breast, cervical cancers (NPCDCS); anaemia in ANC (RBSK newborn: congenital hypothyroidism).`,
      mapId: "screening-m18",
    },
    {
      id: "screening-q19",
      marks: 2,
      text: "Which test characteristic is preferred when the disease is fatal but curable? Why?",
      answer: `High sensitivity — false negatives would be missed fatal cases; a false positive costs only confirmatory testing.`,
      mapId: "screening-m19",
    },
  ],

  maps: [
    {
      id: "screening-m01",
      qId: "screening-q01",
      title: "Screening Definition + Wilson-Jungner",
      marks: 10,
      tree: `SCREENING + WILSON-JUNGNER (10M)
├── 1. Definition (quote, boxed)
├── 2. Screening vs diagnosis table (5 rows)
│   ├── population: healthy vs sick
│   ├── tests: single vs multiple
│   ├── result: suspect vs definitive
│   ├── cost: cheap vs costly
│   └── criterion: one vs many
├── 3. Test requirements: simple, safe, cheap, quick,
│   acceptable, accurate, reliable
├── 4. Wilson-Jungner 10 criteria (numbered, 1 line each)
│   ├── important health problem
│   ├── accepted treatment
│   ├── facilities available
│   ├── latent/early stage exists
│   ├── suitable test
│   ├── test acceptable to population
│   ├── natural history understood
│   ├── agreed treatment policy
│   ├── cost balanced
│   └── continuing process
└── 5. Close: chain problem→test→treatment→policy`,
      strategy: "~9 min. The 10 numbered criteria are the scoring core; do not merge them.",
    },
    {
      id: "screening-m02",
      qId: "screening-q02",
      title: "Validity: 2x2 Table + Predictive Values",
      marks: 10,
      tree: `SENSITIVITY / SPECIFICITY / PREDICTION (10M)
├── 1. Validity = Se + Sp (define in words)
├── 2. 2x2 table with a,b,c,d (must draw)
├── 3. Formulas
│   ├── Se = a/(a+c)  — no false negatives
│   ├── Sp = d/(b+d)  — no false positives
│   ├── PPV = a/(a+b)   NPV = d/(c+d)
│   ├── accuracy = (a+d)/N
│   └── Youden = Se + Sp − 1
├── 4. Cut-off trade-off: Se ↑ ↔ Sp ↓
├── 5. Prevalence effect: PPV ↑ with prevalence, NPV ↓
│   └── implication: screen high-risk groups
└── 6. Choice rule: fatal+curable → high Se; costly
    confirmation → high Sp`,
      strategy: "~9 min. Draw the 2x2 first; every formula references it. Add a tiny numeric example if time.",
    },
    {
      id: "screening-m03",
      qId: "screening-q03",
      title: "Types of Screening + Evaluation",
      marks: 10,
      tree: `TYPES + EVALUATION (10M)
├── 1. Mass — whole population (example)
├── 2. High-risk/selective — risk groups (ANC anaemia)
├── 3. Multiphasic — many tests one visit
├── 4. Case-finding/opportunistic — OPD entrants
├── 5. Lead time: diagram screened vs clinical detection
├── 6. Lead time bias — apparent gain, no real benefit
├── 7. Length bias — slow cases over-represented;
│   interval cancers escape
└── 8. Evaluation: mortality reduction (not survival),
    coverage, programme Se, cost-effectiveness`,
      strategy: "~9 min. 4 type blocks + 3 bias blocks + evaluation list.",
    },
    {
      id: "screening-m04",
      qId: "screening-q04",
      title: "Sensitivity vs Specificity",
      marks: 6,
      tree: `Se vs Sp (6M)
├── 1. Definitions + formulas (a/(a+c), d/(b+d))
├── 2. Trade-off with cut-off movement
└── 3. Choice rule + glucose cut-off example`,
      strategy: "~4 min.",
    },
    {
      id: "screening-m05",
      qId: "screening-q05",
      title: "Predictive Values",
      marks: 6,
      tree: `PPV / NPV (6M)
├── 1. PPV = a/(a+b); NPV = d/(c+d)
├── 2. PPV ↑ with prevalence; NPV ↓
└── 3. Implication: high-risk screening; false-positive flood
    in low prevalence`,
      strategy: "~4 min.",
    },
    {
      id: "screening-m06",
      qId: "screening-q06",
      title: "Lead Time Bias",
      marks: 6,
      tree: `LEAD TIME (6M)
├── 1. Definition + timeline diagram
├── 2. Bias: survival ↑ only from earlier diagnosis
└── 3. Evaluate by mortality, not survival`,
      strategy: "~4 min.",
    },
    {
      id: "screening-m07",
      qId: "screening-q07",
      title: "Length Bias",
      marks: 6,
      tree: `LENGTH BIAS (6M)
├── 1. Definition: slow cases over-represented
├── 2. Interval cancers escape rounds
└── 3. Need randomized evaluation`,
      strategy: "~3.5 min.",
    },
    {
      id: "screening-m08",
      qId: "screening-q08",
      title: "Mass vs High-risk",
      marks: 6,
      tree: `MASS vs HIGH-RISK (6M)
├── table: population, cost, yield, examples
└── advantage: high-risk cost-effective at low prevalence`,
      strategy: "~4 min. Pure table.",
    },
    {
      id: "screening-m09",
      qId: "screening-q09",
      title: "Multiphasic Screening",
      marks: 6,
      tree: `MULTIPHASIC (6M)
├── 1. Definition: several tests, one occasion
├── 2. Merits: time, economy, broad profile
└── 3. Demerits: over-diagnosis, false-positive burden`,
      strategy: "~4 min.",
    },
    {
      id: "screening-m10",
      qId: "screening-q10",
      title: "Case-finding",
      marks: 6,
      tree: `CASE-FINDING (6M)
├── 1. Definition: screen facility attendees
├── 2. Prescriptive case-finding
└── 3. Example: BP at OPD; NCD entry point`,
      strategy: "~3.5 min.",
    },
    {
      id: "screening-m11",
      qId: "screening-q11",
      title: "Youden Index & Accuracy",
      marks: 4,
      tree: `YOUDEN / ACCURACY (4M)
├── J = Se + Sp − 1 (0-1, validity summary)
└── accuracy = (a+d)/N`,
      strategy: "~2 min.",
    },
    {
      id: "screening-m12",
      qId: "screening-q12",
      title: "Sequential vs Parallel",
      marks: 4,
      tree: `SEQUENTIAL / PARALLEL (4M)
├── parallel: Se = 1−(1−SeA)(1−SeB); Sp ↓
└── sequential: Se = SeA x SeB; Sp ↑
    └── indications for each`,
      strategy: "~2 min. Formula table.",
    },
    {
      id: "screening-m13",
      qId: "screening-q13",
      title: "Desirable Test Characteristics",
      marks: 4,
      tree: `CHARACTERISTICS (4M)
└── simple, safe, cheap, quick, acceptable, accurate,
    reliable — one line each`,
      strategy: "~2 min.",
    },
    {
      id: "screening-m14",
      qId: "screening-q14",
      title: "NPCDCS Cancer Screening",
      marks: 4,
      tree: `NPCDCS CANCER SCREENING (4M)
├── ≥30 years; ANM/ASHA at SC/PHC
├── oral: visual inspection; breast: CBE; cervix: VIA/Pap
└── referral SC→PHC→CHC→district; NCD portal`,
      strategy: "~2 min.",
    },
    {
      id: "screening-m15",
      qId: "screening-q15",
      title: "RBSK",
      marks: 4,
      tree: `RBSK (4M)
├── NHM; ages 0-18; mobile teams + DEHCH
└── 4 Ds: Defects at birth, Deficiencies, Diseases,
    Developmental delays/disabilities`,
      strategy: "~2 min.",
    },
    {
      id: "screening-m16",
      qId: "screening-q16",
      title: "Screening vs Diagnostic Test",
      marks: 2,
      tree: `SCREENING vs DIAGNOSIS (2M)
└── healthy vs sick; single vs multiple; suspect vs
    definitive; cheap vs costly`,
      strategy: "~45 sec.",
    },
    {
      id: "screening-m17",
      qId: "screening-q17",
      title: "Formulas",
      marks: 2,
      tree: `FORMULAS (2M)
└── Se = a/(a+c); Sp = d/(b+d);
    PPV = a/(a+b); NPV = d/(c+d)`,
      strategy: "~40 sec. Write the 2x2 beside it.",
    },
    {
      id: "screening-m18",
      qId: "screening-q18",
      title: "Indian Screening Examples",
      marks: 2,
      tree: `EXAMPLES (2M)
└── HTN, DM (≥30 y); oral/breast/cervix cancers;
    ANC anaemia; newborn hypothyroidism (RBSK)`,
      strategy: "~40 sec.",
    },
    {
      id: "screening-m19",
      qId: "screening-q19",
      title: "Fatal Curable → High Sensitivity",
      marks: 2,
      tree: `CHOICE (2M)
└── high sensitivity — must not miss fatal curable
    cases; FP cost is only confirmation`,
      strategy: "~30 sec.",
    },
  ],

  mcqs: [
    { id: "screening-c01", q: "Screening is defined as the search for unrecognized disease in:", options: ["Symptomatic patients", "Apparently healthy people", "Hospital inpatients", "High-risk only"], answer: 1, expl: "Screening = rapidly applied tests in apparently healthy people (K Park).", kind: "theory" },
    { id: "screening-c02", q: "Sensitivity of a test is:", options: ["a/(a+b)", "d/(b+d)", "a/(a+c)", "d/(c+d)"], answer: 2, expl: "Sensitivity = true positives / all diseased = a/(a+c). a/(a+b) is PPV.", kind: "theory" },
    { id: "screening-c03", q: "In a population of 1000, 100 have disease X. A test detects 80 of them; 90 healthy people test positive. Sensitivity is:", options: ["80%", "90%", "47%", "88%"], answer: 0, expl: "Sensitivity = 80/100 = 80%. (Specificity would be 810/900 = 90%.)", kind: "numerical" },
    { id: "screening-c04", q: "Predictive value of a positive test increases when:", options: ["Prevalence decreases", "Prevalence increases", "Specificity decreases", "Sample size increases"], answer: 1, expl: "PPV rises with disease prevalence — same test looks better in high-risk groups.", kind: "theory" },
    { id: "screening-c05", q: "Wilson-Jungner criteria include all EXCEPT:", options: ["Important health problem", "Accepted treatment exists", "Latent stage exists", "Test must be DNA-based"], answer: 3, expl: "The 10 criteria concern problem importance, treatment, facilities, latent stage, suitable/acceptable test, natural history, policy, cost, continuity.", kind: "theory" },
    { id: "screening-c06", q: "Lead time bias makes screened patients appear to survive longer because:", options: ["Treatment is better in trials", "Diagnosis happened earlier", "Disease is less aggressive", "Sample size is larger"], answer: 1, expl: "Lead time = earlier detection; survival clock starts earlier without changed outcome.", kind: "theory" },
    { id: "screening-c07", q: "Combining two tests in parallel (either positive = positive):", options: ["Increases specificity", "Increases sensitivity", "Increases both equally", "Decreases sensitivity"], answer: 1, expl: "Parallel testing maximizes sensitivity; net Se = 1−(1−SeA)(1−SeB).", kind: "theory" },
    { id: "screening-c08", q: "Length bias means screening preferentially detects:", options: ["Fast-growing aggressive disease", "Slowly progressing better-prognosis disease", "Latent infection only", "False positives"], answer: 1, expl: "Slow cases stay detectable longer between rounds; aggressive ones present as interval cancers.", kind: "theory" },
    { id: "screening-c09", q: "Youden index equals:", options: ["Se + Sp", "Se + Sp − 1", "Se x Sp", "PPV + NPV"], answer: 1, expl: "J = Se + Sp − 1; range 0-1; summarizes validity.", kind: "numerical" },
    { id: "screening-c10", q: "A test with high specificity is preferred when:", options: ["Disease is fatal and curable", "Confirmatory testing is costly/harmful", "Prevalence is very high", "Disease has no treatment"], answer: 1, expl: "High specificity limits false positives when follow-up confirmation is expensive or invasive.", kind: "theory" },
    { id: "screening-c11", q: "Checking blood pressure of every OPD attendee is:", options: ["Mass screening", "Case-finding (opportunistic)", "Multiphasic screening", "Surveillance"], answer: 1, expl: "Opportunistic/case-finding screening tests persons attending for other reasons.", kind: "theory" },
    { id: "screening-c12", q: "RBSK screens children for the '4 Ds' — defects at birth, deficiencies, diseases and:", options: ["Disabilities/developmental delays", "Depression", "Dermatoses", "Diabetes"], answer: 0, expl: "RBSK 4 Ds: Defects at birth, Deficiencies, Diseases, Developmental delays including disabilities (0-18 y).", kind: "theory" },
    { id: "screening-c13", q: "Population-based cancer screening under NPCDCS covers:", options: ["Lung, liver, stomach", "Oral, breast, cervical", "Prostate, colon, breast", "Cervical, lung, oral"], answer: 1, expl: "NPCDCS screens ≥30 y for oral (visual), breast (CBE), cervical (VIA/Pap) cancers.", kind: "theory" },
    { id: "screening-c14", q: "Test: Se 90%, Sp 95%. Two independent tests used sequentially give net sensitivity of:", options: ["99.5%", "85.5%", "90%", "95%"], answer: 1, expl: "Sequential: 0.90 x 0.95 = 0.855 = 85.5% (sensitivity falls, specificity rises).", kind: "numerical" },
    { id: "screening-c15", q: "The main outcome measure to prove a screening programme's worth is:", options: ["Increased survival rate", "Reduced mortality", "Increased case detection", "Reduced cost per test"], answer: 1, expl: "Survival can be inflated by lead/length bias; only mortality reduction proves real benefit.", kind: "theory" },
    { id: "screening-c16", q: "Multiphasic screening means:", options: ["Screening in multiple phases over years", "Several tests applied on the same occasion", "Screening multiple diseases serially", "Two-stage sequential testing"], answer: 1, expl: "Multiphasic = multiple simultaneous tests in one visit.", kind: "theory" },
  ],

  viva: [
    { id: "screening-v01", q: "Define screening.", points: ["Search for unrecognized disease/defect", "Rapidly applied tests", "Apparently healthy people (asymptomatic)"], tag: "viva" },
    { id: "screening-v02", q: "Screening test vs diagnostic test — 3 differences.", points: ["Asymptomatic vs symptomatic", "Single quick test vs multiple investigations", "Suspect result vs definitive diagnosis", "Cheap vs costly"], tag: "viva" },
    { id: "screening-v03", q: "State any five Wilson-Jungner criteria.", points: ["Important health problem", "Accepted treatment", "Facilities available", "Recognizable latent/early stage", "Suitable, acceptable test (+ policy, cost, continuity)"], tag: "viva" },
    { id: "screening-v04", q: "Define sensitivity and specificity.", points: ["Se: diseased detected positive = a/(a+c)", "Sp: non-diseased detected negative = d/(b+d)", "Se = no false negatives; Sp = no false positives"], tag: "viva" },
    { id: "screening-v05", q: "EXERCISE: In 200 people, 40 have disease. Test positive in 30 diseased and 20 healthy. Give sensitivity, specificity, PPV.", points: ["2x2: a=30, b=20, c=10, d=140", "Se = 30/40 = 75%", "Sp = 140/160 = 87.5%", "PPV = 30/50 = 60%"], tag: "exercise" },
    { id: "screening-v06", q: "What is lead time bias?", points: ["Interval between screen-detection and clinical detection", "Survival appears longer without real benefit", "Evaluate programmes by mortality reduction"], tag: "viva" },
    { id: "screening-v07", q: "Types of screening?", points: ["Mass", "High-risk/selective", "Multiphasic", "Case-finding/opportunistic"], tag: "viva" },
    { id: "screening-v08", q: "Name screening done in India for NCDs.", points: ["≥30 y: BP, blood glucose", "Oral, breast, cervical cancer screening (NPCDCS)", "RBSK 4 Ds for children 0-18"], tag: "viva" },
    { id: "screening-v09", q: "Characteristics of an ideal screening test?", points: ["Simple, safe, cheap, quick", "Acceptable", "Accurate (high Se/Sp), reliable"], tag: "viva" },
    { id: "screening-v10", q: "Why screen high-risk groups first?", points: ["PPV rises with prevalence", "Better yield and cost-effectiveness", "Fewer false positives to follow up"], tag: "viva" },
    { id: "screening-v11", q: "SPOTTING: You are shown a Pap smear slide/VIA kit. What is it used for?", points: ["Cervical cancer screening", "Pap: cytology of exfoliated cells; VIA: acetic acid visual inspection", "Recommended every 3-5 years, 30-65 y (NPCDCS)"], tag: "spotting" },
  ],
};
