import type { Topic } from "./types";

/**
 * Topic 1 — Concepts of Health and Disease
 * Sources: K Park 27e Ch. 2 (****), IAPSM TB 3e (***), WHO/IAMR data (SRS, NFHS-5)
 */
export const health: Topic = {
  id: "health",
  num: 1,
  title: "Concepts of Health and Disease",
  short: "Health & Disease",
  section: "A",
  icon: "HeartPulse",
  intro:
    "The opening block of PSM. It defines what health actually means, how disease arises (causation), how disease behaves if untreated (natural history), and how we intervene at each stage (prevention and modes of intervention). Every later topic — epidemiology, screening, nutrition — leans on these definitions, so master them first.",
  refs: [
    "K Park 27e, Ch. 2 — Concept of Health and Disease ****",
    "IAPSM Textbook 3e, Ch. 1-2 ***",
    "SRS Special Bulletins (IMR/MMR), NFHS-5, WHO definitions **",
  ],

  // ───────────────────────────── THEORY ─────────────────────────────
  theory: [
    {
      id: "health-t01",
      title: "Concept of Health and Well-being",
      body: `The word **health** has been understood differently as medicine evolved — these are the *changing concepts of health*:

| Era | Concept | Core idea |
|---|---|---|
| Ancient | Biomedical / germ concept | Health = absence of disease; "one agent = one disease" |
| Ecological | Ecological concept | Dynamic equilibrium between man and his environment |
| Modern | Holistic / psychosocial | Influence of social, psychological, economic, spiritual factors |

**Two significant transitions** changed modern thinking:
- **Demographic transition** — falling birth and death rates, aging population.
- **Epidemiological transition** — shift from communicable to non-communicable diseases (NCDs) as leading causes of death.

**Well-being** has two components:
1. **Objective components** — measurable: standard of living, income, housing, sanitation, nutrition.
2. **Subjective components** — felt experience: self-rated satisfaction, happiness, quality of life.

> Exam pearl: Health is a *positive* concept emphasizing social and personal resources, not only absence of disease.`,
    },
    {
      id: "health-t02",
      title: "Definition of Health",
      body: `**WHO definition (1948)** — the standard answer for every exam:

> "Health is a state of **complete physical, mental and social well-being** and **not merely the absence of disease or infirmity**."

**Key strengths**: recognizes social dimension; treats health as a positive state; universal.

**Criticisms (often asked)**:
- "Complete well-being" is impossible to attain — everyone is unhealthy at some time.
- Turns health into an unrealistic ideal; not operational/measurable.
- Ignores the *spiritual* dimension and disability.

**Operational definition** (practical, widely quoted): *"Health is the ability to lead a socially and economically productive life."* This shifts focus from an ideal state to **functioning**.

**Newer thinking**: health as a **resource for everyday life** (Ottawa Charter, 1986) — not the objective of living but a means of it.`,
    },
    {
      id: "health-t03",
      title: "Positive Health",
      body: `**Positive health** implies the *motivation to attain the highest possible level* of well-being — a concept related to Halbert Dunn's **"high level wellness"**.

It has **four dimensions**:
1. **Physical positive health** — peak bodily function, adequate nutrition, fitness.
2. **Mental positive health** — sound mind, coping capacity, emotional stability.
3. **Social positive health** — harmonious relationships, contribution to community.
4. **Spiritual positive health** — integrity, purpose, values, inner peace.

**Criticism**: many authors consider the term a *misnomer* — health is already positive; the term suggests an unattainable ideal state.

> Exam pearl: If asked "what is positive health", give the 4 dimensions + Dunn's high-level wellness link + the criticism line. That is a complete 2-6 mark answer.`,
    },
    {
      id: "health-t04",
      title: "Dimensions of Health",
      body: `Health is **multidimensional**. WHO recognizes that each dimension interacts with the others.

| Dimension | Meaning | Example of disturbance |
|---|---|---|
| **Physical** | Normal body structure and function | Illness, disability, deformity |
| **Mental** | Ability to think, feel, cope, realize potential | Depression, anxiety, psychosis |
| **Social** | Ability to maintain satisfying relationships and adapt to social roles | Isolation, stigma, alcoholism |
| **Spiritual** | Integrity, purpose, values, faith | Loss of meaning, existential distress |
| **Emotional** | Ability to feel and express emotions appropriately | Emotional lability, suppressed anger |
| **Vocational** | Satisfaction from work/occupation | Unemployment, burnout |
| **Political** | Participation, rights, freedom in society | Discrimination, lack of agency |

The first four (physical, mental, social, spiritual) are the classical dimensions; emotional, vocational and political are newer additions. In a 10-mark answer, define each in 1-2 lines and connect the dimension to a disease (e.g., social dimension — alcoholism; vocational — burnout).`,
    },
    {
      id: "health-t05",
      title: "Spectrum of Health",
      body: `Health is **not absolute** — it is a **continuum** moving from *positive health* (optimum) through *better health, freedom from sickness, unrecognized sickness* to *mild sickness, severe sickness* and finally **death**.

**Key points**:
- The health-disease relationship is **dynamic** — a person shifts along the spectrum with time and circumstances.
- Health and disease are **two opposite poles** of a single continuum (health dipole).
- Death is the **ultimate negative health state**; positive health is the ultimate positive state.
- This concept justifies **preventive medicine**: interventions move people toward the positive end.

> Exam pearl: Draw a horizontal arrow diagram — positive health at left, death at right — and label the intermediate stages. Diagrams fetch marks in LAQs.`,
    },
    {
      id: "health-t06",
      title: "Determinants of Health",
      body: `Health is the outcome of **multiple interacting factors**:

1. **Heredity / biology** — genetic endowment, sex, age (cannot be changed; influences susceptibility).
2. **Lifestyle** — personal habits: diet, smoking, alcohol, physical activity, stress ("the aggregation of decisions by individuals which affect their health").
3. **Environment**
   - *Internal* — each person's inner world: cellular, tissue, organ systems.
   - *External* — physical (air, water, soil), biological (vectors, microbes), psychosocial (customs, culture, income).
4. **Socioeconomic conditions** — income, education, occupation, housing, water supply and sanitation.
5. **Health care services / health systems** — availability, accessibility, affordability of PHC, drugs, immunization.
6. **Others**: aging population, gender (women's health), urbanization, migration, peace and political stability.

**Ottawa Charter prerequisites** for health: peace, shelter, education, food, income, stable ecosystem, sustainable resources, social justice and equity.

> Exam pearl: Classify determinants under 5-6 headings with one concrete example each — that structure scores full marks.`,
    },
    {
      id: "health-t07",
      title: "Indicators of Health",
      body: `An **indicator** is a variable that *measures* the health status of a community and helps compare and plan.

**Characteristics of an ideal indicator**: valid, reliable, sensitive, specific, objective and measurable, easy to obtain (feasible), comprehensible.

**Classification (K Park)** with must-know examples:

| Group | Indicators |
|---|---|
| **Mortality** | Crude death rate, specific death rates, **IMR** (most sensitive single indicator), NMR, PNMR, U5MR, **MMR**, case fatality rate, proportional mortality rate, life expectancy |
| **Morbidity** | Incidence, prevalence, notification rates, OPD attendance, admission/discharge rates, duration of illness |
| **Disability** | **DALY** (YLL + YLD), **HALE**, days lost from work, disability-free life expectancy |
| **Nutritional status** | Anthropometry (weight, height, BMI, MUAC), prevalence of low birth weight, micronutrient deficiencies |
| **Health care delivery** | Doctor : population ratio, nurse ratio, population per PHC/CHC, bed : population ratio |
| **Utilization** | % fully immunized, ANC coverage, institutional deliveries, bed occupancy rate |
| **Social & mental** | Suicide, homicide, road accident rates; alcohol/drug abuse; family violence |
| **Quality of life** | **PQLI** (literacy + IMR + life expectancy at age 1), **HDI** (life expectancy + education + GNI per capita) |
| **Socioeconomic** | Per-capita income, GDP, income distribution, housing |
| **Health policy** | % GNP on health, mental health policy, tobacco legislation |

**Current Indian reference values** (quote in LAQs): IMR **28**/1000 live births (SRS 2020); U5MR **31.7** (SRS 2020); MMR **93**/100,000 live births (SRS 2019-21); TFR **2.0** (NFHS-5); life expectancy ~**70 years** (SRS 2016-20).`,
    },
    {
      id: "health-t08",
      title: "Concept of Disease; Disease, Illness and Sickness",
      body: `**Disease (Webster)**: "a condition in which body's health is impaired, a departure from a state of health, an alteration of the human body interrupting the performance of vital functions."

- **Disease** — objective, *physiological dysfunction* (what the doctor diagnoses: "the patient has TB").
- **Illness** — *subjective* feeling of not being well (what the patient feels).
- **Sickness** — *social* role/state of a person known to be ill (what society recognizes; the "sick role").

**Other related terms**: disorder, syndrome, malady. Also note concepts of *causation of disease* moved from single-agent (germ theory) to multifactorial thinking (see next section).

> Exam pearl: The disease-illness-sickness triad is a favourite 4-mark question — give the three one-line definitions with a TB example for each.`,
    },
    {
      id: "health-t09",
      title: "Concepts of Disease Causation",
      body: `**Evolution of causation theories** (this sequence is the answer skeleton):

1. **Supernatural / divine** — early ages: disease as punishment.
2. **Germ theory (Pasteur, Koch)** — one agent, one disease. Explains communicable disease; fails for NCDs (CHD, cancer) where multiple factors act.
3. **Epidemiological triad** — **Agent + Host + Environment**. Disease occurs when the balance tips. Agent types: biological (virus), physical (heat), chemical (lead), nutritional (vitamin deficiency), mechanical (trauma), social (stress, alcohol). Host factors: age, sex, immunity, behaviour. Environment: physical, biological, social.
4. **Multifactorial causation (Pettenkofer; extended by modern epidemiology)** — diseases like CHD arise from several factors: smoking, hypertension, hyperlipidaemia, diabetes, obesity, stress, physical inactivity.
5. **Web of causation (MacMahon & Pugh)** — all factors are interlinked like a **web**; intervention can act at *any* point to cut the links.
6. **Causal pies (Rothman)** — a **sufficient cause** is a complete pie made of **component causes**; removing one component prevents disease attributable to that pie. One disease can have several sufficient-cause pies.
7. **Social determinants** — conditions of daily living (income, education, housing) shape exposure and outcome ("causes of the causes").

> Exam pearl: For a 10m LAQ, draw the CHD web-of-causation diagram — branches for smoking, hypertension, diet, stress, obesity converging on CHD.`,
    },
    {
      id: "health-t10",
      title: "Natural History of Disease",
      body: `**Natural history** = the course of disease **in the absence of any intervention**.

**Two phases**:

1. **Pre-pathogenesis phase** — before disease onset; only the **agent, host and environment** interact; the person is healthy but at risk.
2. **Pathogenesis phase** — from the moment of disease initiation (entry of agent / first cellular change) to final outcome (recovery, disability or death). Includes sub-clinical and clinical stages.

**Intervention points** (why natural history matters — it tells us *where* to prevent):

| Phase | Level of prevention | Modes |
|---|---|---|
| Pre-pathogenesis | **Primordial prevention** | Prevent emergence of risk factors (lifestyle education) |
| Pre-pathogenesis | **Primary prevention** | Health promotion + specific protection |
| Early pathogenesis | **Secondary prevention** | Early diagnosis + prompt treatment |
| Late pathogenesis | **Tertiary prevention** | Disability limitation + rehabilitation |

**Example — CHD**: pre-pathogenesis (childhood lifestyle) → atheroma develops silently (sub-clinical) → angina/MI (clinical) → heart failure, disability (outcome).

Also note the **horizontal** (spread in community over time) vs **vertical** (within-host progression) framing of disease dynamics.`,
    },
    {
      id: "health-t11",
      title: "Iceberg Phenomenon of Disease",
      body: `In most diseases, the **clinically apparent cases are only the "tip"**; the large **submerged portion** is made of pre-symptomatic, undiagnosed, latent or unrecognized cases.

**Submerged portion includes**: pre-clinical disease, undiagnosed clinical disease, latent disease, carrier states, mild/unreported illness.

**Classical examples**: hypertension, diabetes, mental illness, anaemia, malnutrition, TB (many undetected cases in community surveys).

**Public health significance** (why examiners love it):
- Community diagnosis is **different** from hospital-based diagnosis.
- Control measures based only on visible cases will **fail** — the hidden mass maintains transmission (e.g., hypertension causing silent strokes).
- Justifies **screening** and population surveys to reveal the submerged part.
- Explains why **incidence/prevalence** from hospital data underestimates true disease burden.`,
    },
    {
      id: "health-t12",
      title: "Concepts of Disease Control",
      body: `**Control** = ongoing operations aimed at reducing the incidence, duration or risk of disease so that it is **no longer a public health problem** (e.g., diarrhoea control).

Three graded concepts:

| Term | Meaning | Example |
|---|---|---|
| **Elimination** | Zero disease in a **defined geographical area**; control measures must continue | Maternal & neonatal tetanus eliminated from India (2015); infective trachoma (2017) |
| **Eradication** | **Permanent global** zero cases; no further control needed | Smallpox (certified 1979, declared 1980); India declared polio-free (2014) |
| **Extinction** | Infectious agent no longer exists even in laboratory or nature | Theoretical concept |

**Related terms**:
- **Monitoring** — ongoing observation of performance/implementation (e.g., cold chain temperature).
- **Surveillance** — ongoing, systematic **collection, analysis and interpretation** of health data for action (e.g., IDSP).`,
    },
    {
      id: "health-t13",
      title: "Concepts of Prevention (Levels)",
      body: `**Prevention** = actions that stop disease from occurring or progressing. Four levels:

| Level | Target | Modes | Examples |
|---|---|---|---|
| **Primordial** | Prevent **emergence of risk factors** in population | Lifestyle education from childhood | Teaching children healthy diet/exercise to prevent CHD & diabetes |
| **Primary** | Prevent disease **onset** | Health promotion + specific protection | Immunization, iodized salt, safe water, helmets |
| **Secondary** | Halt disease **early** | Early diagnosis + prompt treatment | Pap smear, breast self-examination, screening for TB/HTN, RBSK |
| **Tertiary** | Reduce **complications & disability**, restore function | Disability limitation + rehabilitation | Physiotherapy after stroke, leprosy deformity care, glaucoma treatment |

**Memory hook**: "P-P-S-T — Primordial, Primary, Secondary, Tertiary" mapped to "risk → onset → early → late".

> Exam pearl: Pair each level with its modes and one example — examiners award the example, not the name.`,
    },
    {
      id: "health-t14",
      title: "Modes of Intervention",
      body: `**Five classical modes**:

1. **Health promotion** — process of enabling people to increase control over health. Components: *health education, environmental modification, nutritional interventions (supplementation, fortification), lifestyle & behavioural changes*.
2. **Specific protection** — protection against a specific agent/disease: *immunization (measles vaccine), chemoprophylaxis (IFA tablets, INH prophylaxis), nutrient supplementation (vitamin A), protection against occupational hazards (helmets, goggles, PPE)*.
3. **Early diagnosis and treatment** — secondary prevention; provides the *best chance of cure* and stops transmission (sputum smear for TB, screening).
4. **Disability limitation** — prevents progression to complications; concept of *impairment → disability → handicap* (e.g., leprosy deformity care, glaucoma treatment to prevent blindness).
5. **Rehabilitation** — combined and coordinated use of medical, social, educational and vocational measures for training to the highest possible level of functional ability. Types: **medical** (physiotherapy), **psychological** (counselling), **social** (restoring family/community role), **vocational** (re-training, sheltered employment).

> Exam pearl: "Rehabilitation" definition (functional ability) is quoted directly in viva; the four types are a guaranteed 2-4 mark item.`,
    },
  ],

  // ───────────────────────────── QUESTIONS ─────────────────────────────
  questions: [
    {
      id: "health-q01",
      marks: 10,
      text: "Define health. Describe the changing concepts of health and discuss the dimensions of health.",
      answer: `1. **Definition**: WHO 1948 — complete physical, mental and social well-being, not merely absence of disease or infirmity (quote verbatim). Add operational definition: ability to lead a socially and economically productive life. (1.5 m)
2. **Changing concepts** — table: biomedical/germ concept → ecological concept (dynamic equilibrium) → holistic/psychosocial concept. Mention demographic and epidemiological transitions. (3 m)
3. **Dimensions** — define each with one example: physical, mental, social, spiritual, emotional, vocational, political. (4.5 m)
4. **Close**: dimensions interact; health is multidimensional, justifying holistic care. (0.5-1 m)

**Presentation**: definition in a box; concepts as a 3-row table; dimensions as bold-headed short paragraphs.`,
      mapId: "health-m01",
      tag: "classic LAQ",
    },
    {
      id: "health-q02",
      marks: 10,
      text: "Discuss the determinants of health with suitable examples.",
      answer: `1. **Intro line**: health results from interplay of multiple determinants; list Ottawa prerequisites. (1 m)
2. **Body — 6 headings, each with example**:
   - Heredity/biology (haemoglobinopathy susceptibility)
   - Lifestyle (smoking → lung cancer)
   - Environment: internal + external (physical/biological/psychosocial; contaminated water → cholera)
   - Socioeconomic (income, education, housing, sanitation; low income → malnutrition)
   - Health services (PHC access, immunization coverage)
   - Others: aging population, gender, urbanization, migration. (7.5 m)
3. **Close**: determinants act together — basis of "social determinants of health" approach. (0.5 m)

**Presentation**: heading + 2-3 lines + example under each; small flow diagram determinants → health at the end.`,
      mapId: "health-m02",
    },
    {
      id: "health-q03",
      marks: 10,
      text: "Write a detailed note on indicators of health. Classify them with suitable examples and Indian values.",
      answer: `1. **Define indicator** + characteristics of an ideal indicator (valid, reliable, sensitive, specific, objective, feasible). (2 m)
2. **Classification — 8-10 groups as a table**: mortality (IMR, MMR, U5MR, case fatality), morbidity (incidence, prevalence), disability (DALY, HALE), nutritional (anthropometry, LBW), health care delivery (doctor:population), utilization (% immunized, ANC), social/mental (suicide rate), quality of life (PQLI, HDI), socioeconomic (GDP), health policy. (5 m)
3. **Indian values**: IMR 28 (SRS 2020), MMR 93 (SRS 2019-21), TFR 2.0 (NFHS-5), life expectancy ~70 y. (2 m)
4. **Close**: IMR is the most sensitive indicator of community health. (0.5 m)

**Presentation**: the classification table is the heart of this answer — make it neat; bold each indicator.`,
      mapId: "health-m03",
      tag: "classic LAQ",
    },
    {
      id: "health-q04",
      marks: 10,
      text: "Define natural history of disease. Describe its phases and the levels of prevention applicable at each phase, with an example.",
      answer: `1. **Definition**: course of disease in absence of intervention. (1 m)
2. **Diagram**: pre-pathogenesis → pathogenesis (sub-clinical → clinical → outcome) with intervention points marked. (2 m)
3. **Pre-pathogenesis**: agent-host-environment interaction; person healthy but exposed. (1.5 m)
4. **Pathogenesis**: onset → sub-clinical → clinical → recovery/disability/death. (1.5 m)
5. **Levels of prevention table**: primordial (risk factor emergence) → primary (health promotion, specific protection) → secondary (early diagnosis, treatment) → tertiary (disability limitation, rehabilitation) — each with modes. (3 m)
6. **Example**: CHD or TB mapped end-to-end. (1 m)

**Presentation**: draw the arrow diagram first; the table second. This is the highest-yield LAQ of the unit — practice to 8 minutes.`,
      mapId: "health-m04",
      tag: "classic, repeatedly asked",
    },
    {
      id: "health-q05",
      marks: 10,
      text: "Trace the evolution of concepts of disease causation from the germ theory to the theory of causal pies.",
      answer: `1. **Supernatural era** (1 line). (0.5 m)
2. **Germ theory** (Pasteur/Koch): one agent-one disease; success in communicable disease; limitations for NCDs. (2 m)
3. **Epidemiological triad**: agent-host-environment balance; agent classification (biological, physical, chemical, nutritional, mechanical, social); host factors; environment types. (2.5 m)
4. **Multifactorial causation**: CHD with 6-8 factors. (1.5 m)
5. **Web of causation (MacMahon & Pugh)**: interlinked factors; draw CHD web diagram; intervention at any link. (2 m)
6. **Causal pies (Rothman)**: sufficient + component causes; removing one component prevents that pie's disease. (1.5 m)
7. **Social determinants** closing line. (0.5 m)

**Presentation**: sequence as headed paragraphs; the web diagram earns the presentation marks.`,
      mapId: "health-m05",
    },
    {
      id: "health-q06",
      marks: 6,
      text: "Give the WHO definition of health and discuss its limitations.",
      answer: `1. Quote WHO 1948 definition verbatim (in quotes). (2 m)
2. Limitations — any 4-5: "complete well-being" unrealistic; health becomes unattainable ideal; not operational/measurable; ignores spiritual dimension and disability; static, ignores adaptive functioning. (3.5 m)
3. Close with operational definition (ability to lead socially and economically productive life). (0.5 m)`,
      mapId: "health-m06",
    },
    {
      id: "health-q07",
      marks: 6,
      text: "Write a short note on positive health.",
      answer: `1. Definition: motivation toward highest possible attainment — Dunn's "high level wellness". (1.5 m)
2. Four dimensions: physical, mental, social, spiritual positive health — one line each. (3 m)
3. Criticism: term is a misnomer (health already positive); implies unattainable ideal. (1.5 m)`,
      mapId: "health-m07",
    },
    {
      id: "health-q08",
      marks: 6,
      text: "Describe the spectrum of health.",
      answer: `1. Health-disease as a dynamic continuum from positive health to death. (1.5 m)
2. Draw the arrow diagram: positive health → better health → freedom from sickness → unrecognized sickness → mild sickness → severe sickness → death. (2.5 m)
3. Points: dynamic shifting; health and disease are poles (health dipole); basis of prevention moving people leftward. (2 m)`,
      mapId: "health-m08",
    },
    {
      id: "health-q09",
      marks: 6,
      text: "Write a short note on web of causation with an example.",
      answer: `1. Concept (MacMahon & Pugh): multiple interlinked factors, not single cause; change in any link can alter disease occurrence. (2 m)
2. Draw CHD web: smoking, hypertension, hyperlipidaemia, diabetes, obesity, stress, physical inactivity, diet — converging arrows → CHD. (2.5 m)
3. Significance: identifies multiple intervention points; foundation of NCD prevention. (1.5 m)`,
      mapId: "health-m09",
    },
    {
      id: "health-q10",
      marks: 6,
      text: "Describe the iceberg phenomenon of disease and its public health importance.",
      answer: `1. Concept: floating tip = clinically apparent cases; submerged = pre-clinical, undiagnosed, latent, carrier states. (2 m)
2. Diagram: iceberg with 3 labelled zones (tip / waterline / submerged). (1.5 m)
3. Examples: hypertension, diabetes, anaemia, mental illness, TB. (1 m)
4. Importance: community diagnosis differs from hospital data; controls based on tip fail; justifies screening/surveys. (1.5 m)`,
      mapId: "health-m10",
    },
    {
      id: "health-q11",
      marks: 6,
      text: "Differentiate between disease control, elimination and eradication with examples.",
      answer: `Table with rows: definition, area covered (local vs defined area vs global), whether control must continue, examples.
- **Control**: reduce to acceptable level; ongoing; diarrhoea control.
- **Elimination**: zero disease in defined area; measures continue; MTNT India 2015.
- **Eradication**: permanent global zero; measures stop; smallpox 1980.
Add "extinction" as bonus row (agent extinct even in labs).`,
      mapId: "health-m11",
    },
    {
      id: "health-q12",
      marks: 6,
      text: "Write a short note on primordial prevention with examples.",
      answer: `1. Definition: prevention of the **emergence or development of risk factors** in populations where they have not yet appeared. (2 m)
2. Modes: lifestyle/behaviour education from childhood; population-wide policies (tobacco tax, food labelling). (2 m)
3. Examples: teaching children healthy diet + exercise to prevent future CHD/diabetes; national tobacco control; iodization before endemicity. (2 m)`,
      mapId: "health-m12",
    },
    {
      id: "health-q13",
      marks: 6,
      text: "Describe the modes of intervention in disease prevention.",
      answer: `1. Health promotion — components: health education, environmental modification, nutritional intervention, lifestyle changes. (2 m)
2. Specific protection — immunization, chemoprophylaxis, PPE/occupational protection, supplementation. (1.5 m)
3. Early diagnosis and treatment — best cure chance, stops transmission. (1 m)
4. Disability limitation — impairment → disability → handicap. (0.75 m)
5. Rehabilitation — medical, psychological, social, vocational. (0.75 m)`,
      mapId: "health-m13",
    },
    {
      id: "health-q14",
      marks: 6,
      text: "Write a short note on DALY and other disability indicators.",
      answer: `1. DALY = **Years of Life Lost (YLL)** + **Years Lived with Disability (YLD)**; one DALY = one lost healthy life-year. (2.5 m)
2. Uses: burden-of-disease comparison across diseases/regions; combines mortality + morbidity in one number; gap measure. (2 m)
3. Other indicators: **HALE** (expected healthy years), disability-free life expectancy, days lost from work. (1.5 m)`,
      mapId: "health-m14",
    },
    {
      id: "health-q15",
      marks: 4,
      text: "Define well-being and list its components.",
      answer: `1. Well-being = the subjective and objective state of health/happiness; has objective (income, housing, sanitation, nutrition) and subjective (satisfaction, quality of life) components. (2.5 m)
2. One line linking to positive health. (1.5 m)`,
      mapId: "health-m15",
    },
    {
      id: "health-q16",
      marks: 4,
      text: "Write a short note on IMR.",
      answer: `1. Definition + formula: infant deaths (<1 year) per 1000 live births in a year. (1.5 m)
2. Components: **NMR** (early <7 d + late) + **PNMR** (7-28 d + 28 d-1 y); IMR = NMR + PNMR. (1.5 m)
3. Significance: most sensitive indicator of community health; India value 28 (SRS 2020). (1 m)`,
      mapId: "health-m16",
    },
    {
      id: "health-q17",
      marks: 4,
      text: "Write a short note on MMR and its causes.",
      answer: `1. Definition + formula: maternal deaths (pregnancy-related, up to 42 days of termination) per 100,000 live births. (1.5 m)
2. Direct causes: haemorrhage, sepsis, hypertensive disorders, obstructed labour, unsafe abortion; indirect: anaemia, heart disease. (1.5 m)
3. India: 93 (SRS 2019-21); flagship: Pradhan Mantri Surakshit Matritva Abhiyan, LaQshya. (1 m)`,
      mapId: "health-m17",
    },
    {
      id: "health-q18",
      marks: 4,
      text: "Write a short note on PQLI and HDI.",
      answer: `1. **PQLI** (Morris): composite of literacy rate + IMR + life expectancy at age 1; scale 0-100. (2 m)
2. **HDI** (UNDP): life expectancy at birth + education (mean + expected years of schooling) + GNI per capita (PPP); 0-1; India ~0.64 (rank ~130, HDR 2023-24). (2 m)`,
      mapId: "health-m18",
    },
    {
      id: "health-q19",
      marks: 4,
      text: "List the characteristics of an ideal health indicator.",
      answer: `1. Valid — truly measures what it claims. (0.5 m)
2. Reliable — reproducible across observers. (0.5 m)
3. Sensitive — detects the condition when present. (0.5 m)
4. Specific — does not flag other conditions. (0.5 m)
5. Objective and measurable. (0.5 m)
6. Feasible/easy, cheap, comprehensible. (1.5 m)`,
      mapId: "health-m19",
    },
    {
      id: "health-q20",
      marks: 4,
      text: "Name the social and mental health indicators with examples.",
      answer: `1. Social indicators: suicide, homicide, road traffic accident rates; alcohol and drug dependence; family violence; juvenile delinquency. (2 m)
2. Mental indicators: prevalence of mental illness, psychiatric admissions; instruments (SF-36, GHQ). (2 m)`,
      mapId: "health-m20",
    },
    {
      id: "health-q21",
      marks: 4,
      text: "Differentiate disease, illness and sickness.",
      answer: `1. **Disease**: objective physiological/organ dysfunction — doctor's diagnosis ("has TB"). (1.3 m)
2. **Illness**: subjective feeling of being unwell — patient's experience. (1.3 m)
3. **Sickness**: externally recognized social role of ill person — society's view. (1.4 m)`,
      mapId: "health-m21",
    },
    {
      id: "health-q22",
      marks: 4,
      text: "Write a short note on the epidemiological triad and agent factors.",
      answer: `1. Triad: agent + host + environment in balance; disease when disturbed — draw triangle. (2 m)
2. Agent classification: biological, physical, chemical, nutritional, mechanical, social — one example each. (2 m)`,
      mapId: "health-m22",
    },
    {
      id: "health-q23",
      marks: 4,
      text: "Describe tertiary prevention with examples.",
      answer: `1. Target: late pathogenesis — reduce complications, limit disability, restore function. (1 m)
2. Modes: disability limitation + rehabilitation (medical, psychological, social, vocational). (1.5 m)
3. Examples: leprosy deformity care, physiotherapy post-stroke, glaucoma treatment preventing blindness. (1.5 m)`,
      mapId: "health-m23",
    },
    {
      id: "health-q24",
      marks: 4,
      text: "Write a short note on HALE and QALY.",
      answer: `1. **HALE**: life expectancy adjusted for years lived in less-than-full health — expected years of healthy life. (2 m)
2. **QALY**: quality-adjusted life year — combines survival with quality of life (0 = death, 1 = full health); used in health economics to value interventions. (2 m)`,
      mapId: "health-m24",
    },
    {
      id: "health-q25",
      marks: 2,
      text: "Define positive health.",
      answer: `The motivation towards the highest possible attainment of well-being — Dunn's "high level wellness"; four dimensions: physical, mental, social, spiritual positive health.`,
      mapId: "health-m25",
    },
    {
      id: "health-q26",
      marks: 2,
      text: "List the dimensions of health.",
      answer: `Physical, mental, social, spiritual, emotional, vocational, political (any order; classical four first).`,
      mapId: "health-m26",
    },
    {
      id: "health-q27",
      marks: 2,
      text: "Define IMR with its formula.",
      answer: `IMR = (Deaths of infants under 1 year in a year / Total live births in that year) x 1000. India: 28 (SRS 2020).`,
      mapId: "health-m27",
    },
    {
      id: "health-q28",
      marks: 2,
      text: "Give examples of diseases eradicated globally / eliminated from India.",
      answer: `Eradicated: smallpox (1980). Eliminated from India: maternal & neonatal tetanus (2015), infective trachoma (2017); India declared polio-free (2014).`,
      mapId: "health-m28",
    },
    {
      id: "health-q29",
      marks: 2,
      text: "Define primordial prevention with one example.",
      answer: `Prevention of the emergence of risk factors before they appear in the population. Example: educating school children on diet and exercise to prevent future CHD/diabetes.`,
      mapId: "health-m29",
    },
    {
      id: "health-q30",
      marks: 2,
      text: "Define rehabilitation and list its types.",
      answer: `Combined, coordinated use of medical, social, educational and vocational measures to train the disabled to the highest possible level of functional ability. Types: medical, psychological, social, vocational.`,
      mapId: "health-m30",
    },
  ],

  // ───────────────────────────── MAPS ─────────────────────────────
  maps: [
    {
      id: "health-m01",
      qId: "health-q01",
      title: "Health Definition + Concepts + Dimensions",
      marks: 10,
      tree: `HEALTH: DEFINITION, CONCEPTS, DIMENSIONS (10M)
├── 1. WHO definition 1948 (quote in box)
│   ├── complete physical + mental + social well-being
│   └── not merely absence of disease/infirmity
├── 2. Operational definition (socially & economically productive life)
├── 3. Changing concepts (small table)
│   ├── Biomedical/germ: absence of disease
│   ├── Ecological: man-environment equilibrium
│   └── Holistic: psychosocial + spiritual + economic
│       └── mention demographic & epidemiological transitions
├── 4. Dimensions (7 mini-paragraphs, 1-2 lines each)
│   ├── Physical → illness/disability
│   ├── Mental → depression
│   ├── Social → alcoholism/isolation
│   ├── Spiritual → loss of purpose
│   ├── Emotional → uncontrolled feelings
│   ├── Vocational → burnout
│   └── Political → discrimination
└── 5. Close: dimensions interact → holistic medicine`,
      strategy: "~9 min. Definition boxed, concepts table, 7 dimension mini-heads. 2 full pages.",
    },
    {
      id: "health-m02",
      qId: "health-q02",
      title: "Determinants of Health",
      marks: 10,
      tree: `DETERMINANTS OF HEALTH (10M)
├── 1. Opening: health = interplay of determinants
│   └── Ottawa prerequisites: peace, shelter, education, food,
│       income, ecosystem, resources, justice
├── 2. Heredity/biology — example: haemoglobinopathy
├── 3. Lifestyle — smoking, diet, stress
├── 4. Environment
│   ├── internal (cellular/organ systems)
│   └── external: physical + biological + psychosocial
├── 5. Socioeconomic — income, education, housing, sanitation
├── 6. Health care services — PHC coverage, immunization
├── 7. Others — aging, gender, urbanization, migration
└── 8. Close: social determinants approach`,
      strategy: "~8 min. 6 bold headings with examples; end with a simple flow diagram.",
    },
    {
      id: "health-m03",
      qId: "health-q03",
      title: "Indicators of Health",
      marks: 10,
      tree: `INDICATORS OF HEALTH (10M)
├── 1. Definition of indicator
├── 2. Ideal indicator: valid, reliable, sensitive, specific,
│   objective, feasible
├── 3. Classification table (10 rows)
│   ├── Mortality: CMR, SDR, IMR (most sensitive), NMR, PNMR,
│   │   U5MR, MMR, CFR, PMR, life expectancy
│   ├── Morbidity: incidence, prevalence, notification, OPD
│   ├── Disability: DALY, HALE
│   ├── Nutritional: weight/height/BMI/MUAC, LBW %
│   ├── Health care delivery: doctor:population, PHC coverage
│   ├── Utilization: % immunized, ANC, institutional delivery
│   ├── Social & mental: suicide, RTA, alcoholism
│   ├── Quality of life: PQLI, HDI
│   ├── Socioeconomic: GDP, income distribution
│   └── Health policy: % GNP on health
├── 4. Indian values: IMR 28, MMR 93, TFR 2.0, LE ~70
└── 5. Close: IMR = single most sensitive community indicator`,
      strategy: "~10 min. One big neat table is the scoring engine; bold each group name.",
    },
    {
      id: "health-m04",
      qId: "health-q04",
      title: "Natural History + Levels of Prevention",
      marks: 10,
      tree: `NATURAL HISTORY OF DISEASE + PREVENTION (10M)
├── 1. Definition (quote)
├── 2. Master diagram (must draw)
│   ├── Pre-pathogenesis: agent-host-environment interaction
│   └── Pathogenesis: onset → sub-clinical → clinical → outcome
│       (recovery / disability / death)
├── 3. Intervention points on the diagram
│   ├── Pre-pathogenesis → primordial + primary
│   │   ├── primordial: stop risk factor emergence (lifestyle)
│   │   └── primary: health promotion + specific protection
│   ├── Early pathogenesis → secondary
│   │   └── early diagnosis + prompt treatment
│   └── Late pathogenesis → tertiary
│       └── disability limitation + rehabilitation
├── 4. Prevention table: level | modes | example
└── 5. Example: CHD (childhood lifestyle → silent atheroma →
    angina/MI → failure → rehab) or TB`,
      strategy: "~9 min. Diagram first, table second — the diagram carries the marks.",
    },
    {
      id: "health-m05",
      qId: "health-q05",
      title: "Evolution of Causation Theories",
      marks: 10,
      tree: `DISEASE CAUSATION: EVOLUTION (10M)
├── 1. Supernatural era (1 line)
├── 2. Germ theory (Pasteur/Koch)
│   ├── one agent = one disease
│   └── limitation: fails for CHD/cancer
├── 3. Epidemiological triad
│   ├── agent types: bio/physical/chemical/nutritional/
│   │   mechanical/social
│   ├── host: age, sex, immunity, behaviour
│   └── environment: physical/biological/social
├── 4. Multifactorial causation — CHD factor list
├── 5. Web of causation (MacMahon & Pugh) — draw CHD web
├── 6. Causal pies (Rothman)
│   ├── sufficient cause = complete pie
│   └── component causes; several pies per disease
└── 7. Social determinants closing line`,
      strategy: "~9 min. 7 headed paragraphs; draw the CHD web — presentation marks live there.",
    },
    {
      id: "health-m06",
      qId: "health-q06",
      title: "WHO Definition + Limitations",
      marks: 6,
      tree: `WHO DEFINITION + LIMITATIONS (6M)
├── 1. Quote definition (box) — 1948
├── 2. Limitations (4-5 bullets)
│   ├── "complete well-being" unattainable
│   ├── health becomes ideal, not measurable
│   ├── not operational
│   ├── ignores spiritual dimension
│   └── ignores disability/adaptation
└── 3. Operational definition close`,
      strategy: "~4 min. Box the definition; crisp bullet list.",
    },
    {
      id: "health-m07",
      qId: "health-q07",
      title: "Positive Health",
      marks: 6,
      tree: `POSITIVE HEALTH (6M)
├── 1. Definition + Dunn "high level wellness"
├── 2. Four dimensions (1 line each)
│   ├── physical
│   ├── mental
│   ├── social
│   └── spiritual
└── 3. Criticism: misnomer; unattainable ideal`,
      strategy: "~4 min. Compact — 3 blocks only.",
    },
    {
      id: "health-m08",
      qId: "health-q08",
      title: "Spectrum of Health",
      marks: 6,
      tree: `SPECTRUM OF HEALTH (6M)
├── 1. Continuum concept
├── 2. Diagram: positive health → better health → freedom
│   from sickness → unrecognized sickness → mild → severe
│   sickness → death
├── 3. Dynamic shifting + health dipole
└── 4. Basis of prevention`,
      strategy: "~4 min. The labelled arrow diagram is half the marks.",
    },
    {
      id: "health-m09",
      qId: "health-q09",
      title: "Web of Causation",
      marks: 6,
      tree: `WEB OF CAUSATION (6M)
├── 1. Concept (MacMahon & Pugh) — interlinked factors
├── 2. CHD web diagram
│   ├── smoking / hypertension / hyperlipidaemia
│   ├── diabetes / obesity / stress
│   └── diet / inactivity → CHD
└── 3. Significance: multiple intervention points`,
      strategy: "~4 min. Diagram centre page; 2-3 concept lines.",
    },
    {
      id: "health-m10",
      qId: "health-q10",
      title: "Iceberg Phenomenon",
      marks: 6,
      tree: `ICEBERG PHENOMENON (6M)
├── 1. Concept: tip = apparent cases
├── 2. Diagram with waterline
│   ├── tip: clinically diagnosed
│   └── submerged: pre-clinical, undiagnosed, latent,
│       carriers, mild/unreported
├── 3. Examples: HTN, DM, anaemia, mental illness, TB
└── 4. Importance: community diagnosis; screening; hidden
    mass maintains transmission`,
      strategy: "~4 min. Draw iceberg; 2 examples minimum.",
    },
    {
      id: "health-m11",
      qId: "health-q11",
      title: "Control vs Elimination vs Eradication",
      marks: 6,
      tree: `CONTROL / ELIMINATION / ERADICATION (6M)
├── 1. 3-column comparison table
│   ├── definition
│   ├── area (local / defined area / global)
│   ├── continue measures? (yes / yes / no)
│   └── example: diarrhoea / MTNT 2015 / smallpox 1980
└── 2. Bonus: extinction (agent extinct even in labs)`,
      strategy: "~4 min. Pure table answer — fastest 6 marks in the paper.",
    },
    {
      id: "health-m12",
      qId: "health-q12",
      title: "Primordial Prevention",
      marks: 6,
      tree: `PRIMORDIAL PREVENTION (6M)
├── 1. Definition: prevent emergence of risk factors
├── 2. Modes: lifestyle education, population policies
└── 3. Examples: children diet/exercise → CHD/DM;
    tobacco control; iodization before endemicity`,
      strategy: "~3.5 min. Definition + modes + 2-3 examples.",
    },
    {
      id: "health-m13",
      qId: "health-q13",
      title: "Modes of Intervention",
      marks: 6,
      tree: `MODES OF INTERVENTION (6M)
├── 1. Health promotion — education, environmental
│   modification, nutrition, lifestyle
├── 2. Specific protection — vaccines, chemoprophylaxis, PPE
├── 3. Early diagnosis + treatment
├── 4. Disability limitation — impairment→disability→handicap
└── 5. Rehabilitation — medical/psych/social/vocational`,
      strategy: "~4 min. 5 bold heads, 1-2 lines each.",
    },
    {
      id: "health-m14",
      qId: "health-q14",
      title: "DALY + Disability Indicators",
      marks: 6,
      tree: `DALY (6M)
├── 1. Formula: DALY = YLL + YLD
│   ├── YLL: years of life lost (premature death)
│   └── YLD: years lived with disability
├── 2. Meaning: one DALY = one lost healthy life-year
├── 3. Uses: compare disease burden; gap measure
└── 4. Others: HALE, disability-free LE, workdays lost`,
      strategy: "~4 min. Formula box first, then uses.",
    },
    {
      id: "health-m15",
      qId: "health-q15",
      title: "Well-being",
      marks: 4,
      tree: `WELL-BEING (4M)
├── 1. Definition
├── 2. Objective components: income, housing, sanitation,
│   nutrition
└── 3. Subjective components: satisfaction, quality of life`,
      strategy: "~2.5 min.",
    },
    {
      id: "health-m16",
      qId: "health-q16",
      title: "IMR",
      marks: 4,
      tree: `IMR (4M)
├── 1. Definition + formula (deaths <1 yr per 1000 LB)
├── 2. Components: NMR (early <7d + late 7-28d) +
│   PNMR (28d-1y)
└── 3. Most sensitive indicator; India 28 (SRS 2020)`,
      strategy: "~2.5 min. Formula + components + value.",
    },
    {
      id: "health-m17",
      qId: "health-q17",
      title: "MMR",
      marks: 4,
      tree: `MMR (4M)
├── 1. Definition + formula (per 100,000 live births)
├── 2. Causes: haemorrhage, sepsis, HTN disorders,
│   obstructed labour, unsafe abortion; indirect anaemia
└── 3. India 93 (SRS 2019-21); PMSMA, LaQshya`,
      strategy: "~2.5 min.",
    },
    {
      id: "health-m18",
      qId: "health-q18",
      title: "PQLI & HDI",
      marks: 4,
      tree: `PQLI / HDI (4M)
├── 1. PQLI (Morris): literacy + IMR + LE at age 1 (0-100)
└── 2. HDI (UNDP): LE at birth + education + GNI/capita PPP
    (0-1)`,
      strategy: "~2.5 min. Two mini-blocks.",
    },
    {
      id: "health-m19",
      qId: "health-q19",
      title: "Ideal Indicator Characteristics",
      marks: 4,
      tree: `IDEAL INDICATOR (4M)
├── valid ── reliable ── sensitive ── specific
└── objective/measurable ── feasible & comprehensible`,
      strategy: "~2 min. 6 bullets, one justification line each.",
    },
    {
      id: "health-m20",
      qId: "health-q20",
      title: "Social & Mental Indicators",
      marks: 4,
      tree: `SOCIAL/MENTAL INDICATORS (4M)
├── 1. Social: suicide, homicide, RTA, alcoholism,
│   drug abuse, family violence
└── 2. Mental: prevalence of mental illness, admissions,
│   SF-36/GHQ tools`,
      strategy: "~2 min.",
    },
    {
      id: "health-m21",
      qId: "health-q21",
      title: "Disease / Illness / Sickness",
      marks: 4,
      tree: `DISEASE-ILLNESS-SICKNESS (4M)
├── 1. Disease = objective dysfunction (doctor)
├── 2. Illness = subjective feeling (patient)
└── 3. Sickness = social role (society)
    └── example thread: TB for all three`,
      strategy: "~2 min. 3 definitions + one running example.",
    },
    {
      id: "health-m22",
      qId: "health-q22",
      title: "Epidemiological Triad",
      marks: 4,
      tree: `EPIDEMIOLOGICAL TRIAD (4M)
├── 1. Triangle diagram: agent-host-environment
└── 2. Agent classes: biological, physical, chemical,
    nutritional, mechanical, social (1 example each)`,
      strategy: "~2 min.",
    },
    {
      id: "health-m23",
      qId: "health-q23",
      title: "Tertiary Prevention",
      marks: 4,
      tree: `TERTIARY PREVENTION (4M)
├── 1. Target: late disease — complications & disability
├── 2. Modes: disability limitation + rehabilitation
└── 3. Examples: leprosy deformity, post-stroke physio`,
      strategy: "~2 min.",
    },
    {
      id: "health-m24",
      qId: "health-q24",
      title: "HALE & QALY",
      marks: 4,
      tree: `HALE / QALY (4M)
├── 1. HALE: expected years lived in full health
└── 2. QALY: survival weighted by quality (0-1);
    health economics tool`,
      strategy: "~2 min.",
    },
    {
      id: "health-m25",
      qId: "health-q25",
      title: "Define Positive Health",
      marks: 2,
      tree: `POSITIVE HEALTH (2M)
├── definition (highest possible well-being, Dunn)
└── 4 dimensions: physical, mental, social, spiritual`,
      strategy: "~1 min.",
    },
    {
      id: "health-m26",
      qId: "health-q26",
      title: "List Dimensions",
      marks: 2,
      tree: `DIMENSIONS (2M)
└── physical, mental, social, spiritual, emotional,
    vocational, political`,
      strategy: "~30 sec. List + one-liners if space.",
    },
    {
      id: "health-m27",
      qId: "health-q27",
      title: "IMR Formula",
      marks: 2,
      tree: `IMR (2M)
├── formula: deaths <1yr / live births x 1000
└── India 28 (SRS 2020)`,
      strategy: "~45 sec.",
    },
    {
      id: "health-m28",
      qId: "health-q28",
      title: "Eradicated / Eliminated Examples",
      marks: 2,
      tree: `EXAMPLES (2M)
├── eradicated: smallpox (1980)
└── eliminated (India): MTNT (2015), trachoma (2017),
    polio-free (2014)`,
      strategy: "~45 sec.",
    },
    {
      id: "health-m29",
      qId: "health-q29",
      title: "Primordial Prevention Define",
      marks: 2,
      tree: `PRIMORDIAL (2M)
├── prevent emergence of risk factors
└── example: child lifestyle education (CHD/DM)`,
      strategy: "~45 sec.",
    },
    {
      id: "health-m30",
      qId: "health-q30",
      title: "Rehabilitation Define",
      marks: 2,
      tree: `REHABILITATION (2M)
├── definition: highest possible functional ability
└── types: medical, psychological, social, vocational`,
      strategy: "~45 sec.",
    },
  ],

  // ───────────────────────────── MCQs ─────────────────────────────
  mcqs: [
    { id: "health-c01", q: "The WHO definition of health was given in which year?", options: ["1946", "1948", "1950", "1978"], answer: 1, expl: "WHO Constitution adopted the definition on 7 April 1948 (World Health Day).", kind: "theory" },
    { id: "health-c02", q: "The most sensitive indicator of the health status of a community is:", options: ["Crude death rate", "Maternal mortality ratio", "Infant mortality rate", "Life expectancy"], answer: 2, expl: "IMR is the most sensitive single indicator (K Park); it integrates economic, social, environmental and health-service effects.", kind: "theory" },
    { id: "health-c03", q: "One DALY equals:", options: ["One premature death", "One lost healthy life-year", "One disability pension year", "One hospitalization day"], answer: 1, expl: "DALY = YLL + YLD; 1 DALY = 1 lost healthy life-year. It combines mortality and morbidity.", kind: "theory" },
    { id: "health-c04", q: "DALY is calculated as:", options: ["YLL - YLD", "YLL + YLD", "YLL x YLD", "Deaths x disability"], answer: 1, expl: "Years of Life Lost plus Years Lived with Disability.", kind: "theory" },
    { id: "health-c05", q: "Primordial prevention is best exemplified by:", options: ["Pap smear screening", "Educating children on diet and exercise to prevent future CHD", "Insulin for diabetes", "Physiotherapy after stroke"], answer: 1, expl: "Primordial prevention prevents the emergence of risk factors themselves; lifestyle education in childhood is the classic example.", kind: "theory" },
    { id: "health-c06", q: "Early diagnosis and prompt treatment is which level of prevention?", options: ["Primordial", "Primary", "Secondary", "Tertiary"], answer: 2, expl: "Secondary prevention = early diagnosis + prompt treatment; primary = health promotion + specific protection.", kind: "theory" },
    { id: "health-c07", q: "The concept of 'web of causation' was given by:", options: ["Rothman", "MacMahon and Pugh", "Halbert Dunn", "Koch"], answer: 1, expl: "MacMahon & Pugh described the web of causation; Rothman gave causal pies; Dunn coined high-level wellness.", kind: "theory" },
    { id: "health-c08", q: "Which is an example of disease ERADICATION?", options: ["Measles elimination in a region", "Smallpox (1980)", "Neonatal tetanus elimination from India", "Trachoma control"], answer: 1, expl: "Eradication is permanent global zero (smallpox, certified 1979/declared 1980). Elimination is zero in a defined area.", kind: "theory" },
    { id: "health-c09", q: "India was validated for elimination of maternal and neonatal tetanus in:", options: ["2010", "2014", "2015", "2018"], answer: 2, expl: "WHO validated MTNT elimination for India in May 2015.", kind: "theory" },
    { id: "health-c10", q: "PQLI includes all EXCEPT:", options: ["Literacy rate", "Infant mortality rate", "Life expectancy at age 1", "Per capita income"], answer: 3, expl: "PQLI = literacy + IMR + LE at age 1. Income is part of HDI, not PQLI.", kind: "theory" },
    { id: "health-c11", q: "HDI is composed of:", options: ["Health, education, income", "Health, housing, sanitation", "Literacy, IMR, LE", "Mortality, morbidity, disability"], answer: 0, expl: "HDI (UNDP) = life expectancy + education (mean and expected years of schooling) + GNI per capita (PPP).", kind: "theory" },
    { id: "health-c12", q: "IMR formula is:", options: ["Deaths <1 yr per 1000 midyear population", "Deaths <1 yr per 1000 live births", "Deaths <28 days per 1000 live births", "Deaths <5 yr per 1000 live births"], answer: 1, expl: "IMR = infant deaths (<1 year) / live births x 1000. Option C is NMR.", kind: "theory" },
    { id: "health-c13", q: "The 'iceberg phenomenon' is classically seen in all EXCEPT:", options: ["Hypertension", "Diabetes", "Acute food poisoning", "Mental illness"], answer: 2, expl: "Acute food poisoning presents dramatically — most cases are visible. HTN, DM and mental illness have large hidden pools.", kind: "theory" },
    { id: "health-c14", q: "'Health is the ability to lead a socially and economically productive life' is:", options: ["The WHO 1948 definition", "An operational definition", "The Ottawa Charter definition", "Dunn's definition"], answer: 1, expl: "It is the practical/operational definition focusing on function rather than ideal state.", kind: "theory" },
    { id: "health-c15", q: "Immunization is an example of:", options: ["Health promotion", "Specific protection", "Early diagnosis", "Disability limitation"], answer: 1, expl: "Specific protection (a component of primary prevention) protects against a specific agent — immunization, chemoprophylaxis, PPE.", kind: "theory" },
    { id: "health-c16", q: "MMR of India (SRS 2019-21) is:", options: ["97 per lakh live births", "113 per lakh live births", "93 per lakh live births", "130 per lakh live births"], answer: 2, expl: "SRS 2019-21: MMR = 93 per 100,000 live births (97 was 2018-20).", kind: "theory" },
    { id: "health-c17", q: "Which dimension of health deals with integrity, purpose and values?", options: ["Emotional", "Vocational", "Spiritual", "Political"], answer: 2, expl: "Spiritual dimension = integrity, purpose in life, values and faith.", kind: "theory" },
    { id: "health-c18", q: "Surveillance differs from monitoring in that surveillance:", options: ["Only checks programme implementation", "Includes collection, analysis, interpretation of data for action", "Is a one-time activity", "Measures only drug stock"], answer: 1, expl: "Surveillance = ongoing systematic collection, analysis and interpretation of health data for public health action; monitoring tracks implementation only.", kind: "theory" },
    { id: "health-c19", q: "Causal pies and component causes are associated with:", options: ["MacMahon", "Rothman", "Pettenkofer", "Dunn"], answer: 1, expl: "Rothman (1976): sufficient cause = pie of component causes.", kind: "theory" },
    { id: "health-c20", q: "U5MR of India (SRS 2020) is approximately:", options: ["28 per 1000", "31.7 per 1000", "41 per 1000", "52 per 1000"], answer: 1, expl: "SRS 2020: U5MR 31.7 and IMR 28.0 per 1000 live births.", kind: "theory" },
  ],

  // ───────────────────────────── VIVA ─────────────────────────────
  viva: [
    { id: "health-v01", q: "Define health (WHO).", points: ["Complete physical, mental and social well-being", "Not merely absence of disease or infirmity", "WHO, 1948", "Bonus: operational definition — ability to lead a socially and economically productive life"], tag: "viva" },
    { id: "health-v02", q: "What is positive health?", points: ["Motivation toward highest possible attainment of well-being", "Related to Dunn's high-level wellness", "4 dimensions: physical, mental, social, spiritual", "Some call it a misnomer"], tag: "viva" },
    { id: "health-v03", q: "Name the dimensions of health with one example each.", points: ["Physical — illness/disability", "Mental — depression", "Social — alcoholism", "Spiritual — loss of purpose", "Also: emotional, vocational, political"], tag: "viva" },
    { id: "health-v04", q: "Differentiate disease, illness and sickness.", points: ["Disease: objective physiological dysfunction (doctor)", "Illness: subjective feeling of unwellness (patient)", "Sickness: social role of the ill person (society)"], tag: "viva" },
    { id: "health-v05", q: "What is the iceberg phenomenon? Two examples.", points: ["Apparent clinical cases = tip; hidden pool = submerged", "Submerged: pre-clinical, undiagnosed, latent, carriers", "Examples: hypertension, diabetes, anaemia, mental illness", "Relevance: hospital data underestimates burden; need screening"], tag: "viva" },
    { id: "health-v06", q: "What is natural history of disease?", points: ["Course of disease without intervention", "Pre-pathogenesis: agent-host-environment interaction", "Pathogenesis: onset → sub-clinical → clinical → outcome", "Basis for mapping prevention levels"], tag: "viva" },
    { id: "health-v07", q: "List levels of prevention with one example each.", points: ["Primordial — child lifestyle education (CHD)", "Primary — immunization, iodized salt", "Secondary — Pap smear, early TB diagnosis", "Tertiary — physiotherapy post-stroke, leprosy deformity care"], tag: "viva" },
    { id: "health-v08", q: "Differentiate control, elimination, eradication.", points: ["Control: reduce to acceptable level (diarrhoea)", "Elimination: zero in defined area, continue measures (MTNT 2015)", "Eradication: global zero, stop measures (smallpox 1980)", "Extinction: agent gone even from labs"], tag: "viva" },
    { id: "health-v09", q: "What is DALY?", points: ["Disability-Adjusted Life Year", "YLL + YLD", "1 DALY = 1 lost healthy life-year", "Used to compare disease burden"], tag: "viva" },
    { id: "health-v10", q: "Name five mortality indicators.", points: ["CMR, specific death rate", "IMR, NMR, PNMR, U5MR", "MMR", "Case fatality rate", "Proportional mortality rate, life expectancy"], tag: "viva" },
    { id: "health-v11", q: "Characteristics of an ideal indicator?", points: ["Valid, reliable", "Sensitive, specific", "Objective/measurable", "Feasible, cheap, comprehensible"], tag: "viva" },
    { id: "health-v12", q: "What is web of causation? Example.", points: ["MacMahon & Pugh", "Multiple interlinked factors", "Any link can be cut to prevent disease", "Example: CHD web (smoking, HTN, lipids, DM, stress)"], tag: "viva" },
    { id: "health-v13", q: "Name the modes of intervention.", points: ["Health promotion", "Specific protection", "Early diagnosis and treatment", "Disability limitation", "Rehabilitation"], tag: "viva" },
    { id: "health-v14", q: "Components of health promotion?", points: ["Health education", "Environmental modification", "Nutritional interventions (supplementation, fortification)", "Lifestyle and behavioural changes"], tag: "viva" },
    { id: "health-v15", q: "Examples of specific protection (any four).", points: ["Immunization (measles vaccine)", "Chemoprophylaxis (IFA, INH)", "Nutrient supplementation (vitamin A)", "Occupational PPE — helmets, goggles"], tag: "viva" },
    { id: "health-v16", q: "Components of PQLI and HDI?", points: ["PQLI: literacy rate + IMR + LE at age 1", "HDI: LE at birth + education (mean/expected schooling) + GNI per capita PPP", "PQLI 0-100; HDI 0-1"], tag: "viva" },
  ],
};
