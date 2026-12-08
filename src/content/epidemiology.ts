import type { Topic } from "./types";

/**
 * Topic 3 — Principles of Epidemiology and Epidemiologic Methods
 * Sources: K Park 27e Ch. 5 (****), IAPSM TB 3e (***),
 * Mahajan's Biostatistics (measures and 2x2 numericals) (**),
 * WHO/CDC Principles of Epidemiology (**)
 */
export const epidemiology: Topic = {
  id: "epidemiology",
  num: 3,
  title: "Principles of Epidemiology and Epidemiologic Methods",
  short: "Epidemiology",
  section: "A",
  icon: "Network",
  intro:
    "Epidemiology is the basic science of community medicine: it measures how much disease a population carries (rates), asks why it occurs (study designs), and shows how a suspected cause is proved or disproved (association, bias, confounding). The chapter carries the heaviest numerical weight in PSM — odds ratio, relative risk, attack rates and the 2x2 table appear in almost every paper — so learn every formula together with a worked example. The stepwise outbreak investigation ties the whole chapter together and is a favourite long question.",
  refs: [
    "K Park 27e, Ch. 5 — Epidemiology ****",
    "IAPSM TB 3e ***",
    "Mahajan's Biostatistics (for measures & 2x2 numericals) **",
    "WHO/CDC principles of epidemiology **",
  ],

  // ───────────────────────────── THEORY ─────────────────────────────
  theory: [
    {
      id: "epidemiology-t01",
      title: "Definition, Aims and Uses of Epidemiology",
      body: `Epidemiology is the **basic science of preventive and social medicine**. The standard definition comes from J.M. Last (A Dictionary of Epidemiology):

> **"The study of the distribution and determinants of health-related states or events in specified populations, and the application of this study to the control of health problems."**

Unpack the definition in four slices — each slice is examinable:
- **Distribution** — who, where and when disease occurs: the **person-place-time** triad of descriptive epidemiology.
- **Determinants** — the causes and risk factors that analytical epidemiology searches for.
- **Specified populations** — epidemiology studies **groups, not individuals**; clinical medicine treats the patient in front of you, epidemiology treats the community behind him.
- **Application to control** — the study must end in prevention and control measures; epidemiology is an **applied** science.

Note the phrase **health-related states or events** — deliberately wider than "disease": injuries, births, immunization coverage, road accidents and adverse drug reactions are all legitimate epidemiological subjects.

#### Aims of epidemiology (Beaglehole and Bonita, quoted by K Park)
1. **To describe** the distribution and magnitude of health and disease problems in human populations (descriptive role).
2. **To identify etiological factors** (risk factors) in the pathogenesis of disease (analytical role — the search for causes).
3. **To provide the data** essential for the planning, implementation and evaluation of services for the prevention, control and treatment of disease, and for setting priorities among those services (administrative role).

#### Uses of epidemiology (after J.N. Morris, 1957)
| # | Use | One-line example |
|---|---|---|
| 1 | **Historical study** of the rise and fall of disease | decline of cholera with improving sanitation |
| 2 | **Community diagnosis** — quantifying a community's problems | leading causes of death in a district |
| 3 | **Natural history** of disease | outcome of untreated hepatitis A |
| 4 | **Distribution and mode of transmission** | water-borne versus vector-borne spread |
| 5 | **Identification of risk factors** | smoking and lung cancer |
| 6 | **Estimating individual risks and chances** | prognosis offered to the individual patient |
| 7 | **Evaluation of health services** | did immunization cut measles incidence? |
| 8 | **Completing the clinical picture** | sub-clinical cases and carriers found only in surveys |

Any 5-6 uses with examples are enough for a 4-mark answer; the same list expands into the 10-mark version by adding a definition and a closing paragraph on epidemiology as the "science of the masses".

#### The epidemiological approach in one paragraph
K Park condenses the whole method into two habits: **asking questions** (what is the event? who? where? when? why did it happen?) and **making comparisons** (exposed vs unexposed, diseased vs non-diseased, one population vs another, now vs earlier). Without a comparison a rate is only a number — comparison converts data into evidence. Quote the closing line: epidemiology uses the **community as its laboratory** and **comparison as its instrument**.

Modern scope: the definition's phrase "health-related states or events" lets epidemiology cover not only infections but injuries, maternal and child outcomes, non-communicable diseases, adverse drug reactions and even health-service events — hence PSM calls it the basic science of public health.`,
    },
    {
      id: "epidemiology-t02",
      title: "Basic Tools: Ratio, Proportion, Rate and Tools of Measurement",
      body: `Every epidemiological frequency statement is built from three basic tools — **ratio, proportion and rate**:

| Tool | Numerator part of denominator? | Time element essential? | Example |
|---|---|---|---|
| **Ratio** | No — the two numbers are distinct | No | Sex ratio (females per 1000 males); doctor:population ratio |
| **Proportion** | Yes — numerator is included in the denominator | No (usually a snapshot) | Proportion of deaths due to TB; % children fully immunized |
| **Rate** | Yes — numerator arises from the denominator | **Yes** — events per unit time | Incidence rate; crude death rate per 1000 per year |

#### Components of a rate (write all four in every answer)
1. **Numerator** — the number of events (cases, deaths).
2. **Denominator** — the population **at risk** (usually the mid-year population).
3. **Time specification** — during a year or a defined period.
4. **Multiplier** — 100, 1000 or 100,000 (per cent, per mille, per lakh).

A number without its denominator is meaningless: "60 cases" says nothing, "60 per 1000 population" says everything. Rates make populations of different sizes **comparable** — that is their whole purpose.

#### Tools of measurement in epidemiology (K Park)
1. **Measurement of mortality** — crude and specific death rates, IMR, U5MR, MMR, case fatality rate, proportional mortality, life expectancy.
2. **Measurement of morbidity** — **incidence and prevalence** (the two basic morbidity tools), notification and attendance rates.
3. **Measurement of disability** — DALY, HALE, days lost from work (detailed in Topic 1).
4. **Measurement of natality** — birth rate, fertility rates.
5. **Presence, absence or level of a disease** — case definitions, cut-off values, screening criteria.
6. **Measurement of exposure and risk factors** — pack-years of smoking, contact history, blood pressure levels.
7. **Health-service and environmental measurement** — coverage rates, water and air quality indices.

Exam pearl: "the two basic tools of measurement of morbidity are **incidence and prevalence**" — a favourite 2-mark viva point.

| Measurement area | Indicators (quote 2-3 each) |
|---|---|
| Mortality | CDR, specific death rate, IMR, MMR, CFR, proportional mortality |
| Morbidity | incidence, prevalence, notification rate, OPD attendance rate |
| Disability | DALY, HALE, days lost from work or school |
| Natality | birth rate, general fertility rate, total fertility rate |
| Health care delivery | doctor:population ratio, immunization coverage, institutional delivery % |

Rates are the currency of epidemiology: every measure of association in this chapter (OR, RR, AR) is ultimately a comparison of two rates.

Worked construction: 45 measles cases occurred in a school of 900 children during March → attack rate = 45/900 x 100 = **5%**. Numerator, denominator, period and multiplier — all four components present; that is a properly built rate.`,
    },
    {
      id: "epidemiology-t03",
      title: "Measures of Disease Frequency: Incidence and Prevalence",
      body: `#### Incidence
**Definition**: the number of **NEW cases** of a disease occurring in a defined population during a specified period.

- **Incidence rate = (Number of new cases during the period / Population at risk during that period) x 1000**
- Worked example: a city of 200,000 recorded 600 new sputum-positive TB cases in 2024. Incidence = 600/200,000 x 1000 = **3 per 1000 population per year**.

**Person-time (incidence density)**: when people are followed for unequal periods, the denominator becomes total **person-time**:

- Incidence density = new cases / total person-time of observation (usually per 1000 person-years).
- One person followed for 5 years contributes 5 person-years; drop-outs and staggered entry are handled correctly.
- Example: 10 new cases of diabetes observed over 4,000 person-years = 10/4,000 x 1000 = **2.5 per 1000 person-years**.

#### Prevalence
**Definition**: the number of **EXISTING cases (old + new)** of a disease in a defined population at a given point or during a given period.

| Type | Formula | Mental image |
|---|---|---|
| **Point prevalence** | cases on a given date / population on that date x 1000 | a photograph |
| **Period prevalence** | cases existing at any time during a period / mid-period population x 1000 | a cinema film |

- Worked example: on 1 January 2025 the same city had 1,400 people living with TB. Point prevalence = 1,400/200,000 x 1000 = **7 per 1000**.
- **Prevalence rises** with: longer disease duration, rising incidence, in-migration of cases, better survival of cases, improved case detection.
- **Prevalence falls** with: shorter duration (rapid cure or rapid death), falling incidence, cure or death of existing cases.

#### The relation P ≈ I x D
**Prevalence approximately equals incidence multiplied by the average duration of disease.**

| Change | Effect on prevalence | Effect on incidence |
|---|---|---|
| Cure or death becomes rapid (duration shortens) | falls | unchanged |
| Effective treatment prolongs survival | rises | unchanged |
| Vaccination prevents new cases | falls after a lag | falls first |
| Chronic disease accumulates (diabetes) | builds up, exceeds incidence | stays relatively low |

- Numerical: incidence 2 per 1000 per year, average duration 5 years → prevalence ≈ 2 x 5 = **10 per 1000**.
- When duration is short (common cold, food poisoning) prevalence ≈ incidence; for chronic disease (diabetes, hypertension) prevalence far exceeds incidence.

#### When is each preferred?
- **Incidence** — measuring **risk**, testing etiological hypotheses, monitoring acute disease and programme impact (e.g., new polio cases).
- **Prevalence** — health **planning**, manpower and drug requirements, burden of chronic disease (e.g., how many dialysis units to build).

#### Incidence vs prevalence at a glance
| Point | Incidence | Prevalence |
|---|---|---|
| Cases counted | new only | old + new |
| Denominator | population at risk (or person-time) | total population |
| Time link | per unit time ("per year") | at a point/period (no "per year") |
| Affected by duration? | No | Yes (P ≈ I x D) |
| Best use | etiology, risk, acute disease | planning, chronic disease burden |

Period prevalence ≈ point prevalence at the start of the period + incident cases arising during it — a useful approximation when planning chronic-care services.

Person-time in action — three subjects in a one-year cohort:

| Subject | Entered | Left (outcome) | Contribution |
|---|---|---|---|
| A | 1 Jan | 31 Dec (healthy) | 1.0 person-year |
| B | 1 Jan | 1 Apr (diabetes) | 0.25 person-year |
| C | 1 Jul | 31 Dec (healthy) | 0.5 person-year |

Total observation = 1.75 person-years. A case detected in April contributed only three months at risk — the person-time denominator gets the risk right where a head-count denominator would not.`,
    },
    {
      id: "epidemiology-t04",
      title: "Attack Rate, Secondary Attack Rate, Case Fatality Rate and Mortality",
      body: `#### Attack rate (AR)
**Attack rate = (Number of cases during the outbreak / Population at risk) x 100**

- Used for outbreaks of **short duration** (food poisoning, measles in a school); it is really an **incidence proportion** over a short, defined period.
- Example: 60 of 200 hostel residents who ate the dinner developed gastroenteritis → attack rate = 60/200 x 100 = **30%**.

#### Secondary attack rate (SAR)
**SAR = (Number of cases among contacts of primary cases within the accepted period / Total number of SUSCEPTIBLE contacts) x 100**

- **Primary case** — the first case introduced into the household or community.
- **Secondary case** — a case arising among contacts **within the shortest-longest incubation period** after onset of the primary case.
- The denominator **excludes** the primary case(s) and all immune persons — this is the classic trap in numericals.

Worked example: a family of 6 — one child develops measles (primary). Of the remaining 5, one had measles earlier (immune). Of the 4 susceptible contacts, 2 develop measles within the incubation window. SAR = 2/4 x 100 = **50%**.

Uses: measures **spread within households and closed communities** (hostels, barracks, ships); serves as an index of **infectivity**; justifies **isolation and quarantine**; compares susceptibility between groups.

#### Case fatality rate (CFR)
**CFR = (Total deaths from a disease / Total cases of that disease) x 100**

- Expressed as "the disease kills 1 in x patients" — an index of **severity and virulence**, and of treatment quality.
- Examples: rabies virtually 100%; cholera below 1% with prompt rehydration.
- CFR changes with therapy — the same organism looks less "severe" in a well-run hospital.

#### Crude versus disease-specific mortality
- **Crude death rate** = all deaths / mid-year population x 1000 — distorted by the population's age structure; poor for comparisons.
- **Disease-specific death rate** = deaths from one cause (or in one defined group) per 1000 (or 100,000) mid-year population — the most **valid basis of comparison** between populations.
- **Do not confuse CFR with proportional mortality rate** — PMR = deaths from a cause / ALL deaths x 100; PMR depends on every other cause of death, whereas CFR depends only on the disease itself.

#### Food-specific attack rates — the outbreak numerical
| Food item | Ate it: cases/total (AR) | Did not eat: cases/total (AR) | Verdict |
|---|---|---|---|
| Salad | 66/120 (**55%**) | 12/80 (**15%**) | suspect — large gap |
| Rice | 64/150 (**43%**) | 14/50 (**28%**) | unlikely — small gap |

The item with the large attack-rate gap (and the high OR/RR) is the likely vehicle; laboratory confirmation completes the picture.

#### Proportional mortality rate
**PMR = deaths due to a specific cause / total deaths x 100.** Example: 450 of 1,500 deaths in a district in a year were from circulatory disease → PMR = 30%. PMR says nothing about the RISK of dying of that disease — that is what CFR and specific death rates measure.

Two more outcome measures for completeness: **survival rate** — proportion of cases alive for a specified period after diagnosis (the 5-year survival of cancer registers); and **proportional mortality** already defined above. In one line: survival describes prognosis, CFR describes virulence, PMR describes the cause's share of all deaths.`,
    },
    {
      id: "epidemiology-t05",
      title: "The Family of Epidemiological Methods",
      body: `Epidemiological methods divide into two great branches — **descriptive** (generates the hypothesis) and **analytical** (tests it). Reproduce this map in the exam:

- **Descriptive epidemiology** — first phase; describes the distribution of disease by **person, place and time**; its output is a **hypothesis**.
- **Analytical epidemiology** — second phase; tests the hypothesis.
  - **Observational studies** — the investigator only observes; exposure is NOT assigned.
    - **Cross-sectional study** — exposure and outcome measured together at one point; measures **prevalence** (the "snapshot").
    - **Case-control study** — starts from disease, looks back for exposure (retrospective).
    - **Cohort study** — starts from exposure, follows forward for disease (prospective).
    - **Ecological/correlational study** — exposure and outcome compared at GROUP level (populations), not individuals.
  - **Experimental studies** — the investigator **allocates** the exposure.
    - **Randomised controlled trials**
      - **Clinical trials** — patients; drugs and treatments.
      - **Field/preventive trials** — healthy individuals; vaccines and prophylaxis.
      - **Community trials** — whole communities; water, sanitation, education programmes.
    - **Non-randomised (quasi-experimental)** — no random allocation; before-after, time-series designs.

One-line hierarchy to quote: **descriptive < cross-sectional < case-control < cohort < randomised trial** — a rising strength of evidence for causation. Experimental studies sit at the top because randomization removes confounding by design.

Which method answers which question:
- How common is it? → descriptive survey (cross-sectional)
- Why does it occur? → case-control first, then cohort
- Can we prove it? → randomized trial, when ethical
- What is spreading right now? → outbreak investigation (descriptive + analytical combined)

Observational versus experimental in one table:

| | Observational | Experimental |
|---|---|---|
| Exposure | occurs naturally; investigator only records | **allocated by the investigator** |
| Control of bias | no control over unknown factors | randomization balances confounders |
| Ethics | harmful exposures CAN be studied (they happen anyway) | cannot deliberately harm subjects |
| Evidence strength | weaker (residual confounding possible) | strongest — gold standard |`,
    },
    {
      id: "epidemiology-t06",
      title: "Descriptive Epidemiology and Hypothesis Formation",
      body: `**Descriptive epidemiology** is the first phase of any investigation: it describes the occurrence and distribution of disease in a population by **time, place and person**, and ends by formulating a hypothesis. It answers WHAT, WHO, WHERE and WHEN — it does not test causes.

#### Steps / components (K Park's procedure)
1. **Define the population** — the denominator: census lists, sampling frames, village registers.
2. **Define the disease** — an explicit **case definition** (clinical + laboratory + epidemiological criteria) so that every worker counts the same thing.
3. **Describe the disease**:
   - **Time**: short-term fluctuations (epidemics — point-source, continued/multiple-source, propagated), periodic fluctuations (seasonal peaks — measles in winter), long-term (**secular**) trends (rising diabetes in India).
   - **Place**: international, national and local comparison; geographic clustering — the classic **spot map** of John Snow (1854) placing cholera deaths around the Broad Street pump.
   - **Person**: age, sex, occupation, social class, marital status, migration, lifestyle and behaviour.
4. **Measure the disease** — incidence, prevalence and mortality rates for comparability.
5. **Compare with known indices** — the district rate against the state/national rate (the "relative index").
6. **Formulate a hypothesis**.

#### A good hypothesis specifies five things (K Park)
1. the **population**;
2. the **specific cause** (exposure) being considered;
3. the **expected outcome** (disease);
4. the **dose-response relationship** (how much exposure);
5. the **time-response relationship** (how long the exposure lasted).

Example: "Adults chewing tobacco for more than 10 years in district X have twice the oral cancer risk of non-chewers."

Descriptive epidemiology is the "photograph" of disease; analytical epidemiology is the cross-examination that follows.

The field tools of descriptive work: **case reports and case series** (the earliest signal of a new problem), **surveys** (prevalence measurement on a sample), **surveillance** (continuous description over time), and **record-based data** (census, SRS, registries). Every outbreak investigation starts here — see the epidemic-investigation section below.

A descriptive study may be **cross-sectional** (one survey at one point) or **longitudinal** (repeated measures on the same population over time). Cross-sectional is quicker and cheaper; longitudinal shows the direction of change — the same distinction that separates prevalence from incidence.`,
    },
    {
      id: "epidemiology-t07",
      title: "Case-Control Study",
      body: `A **case-control study** selects subjects on the basis of **presence or absence of disease** and compares their past exposure. Three distinguishing features (K Park):
1. Both the exposure and the outcome have **already occurred** when the study starts.
2. The direction of inquiry is **backwards** — from effect (disease) to cause (exposure) — hence "retrospective".
3. It measures the **frequency of exposure** in cases versus controls; it cannot directly compute incidence.

#### Steps
1. **Selection of cases** — explicit diagnostic criteria; **incident (new) cases preferred** over prevalent ones to avoid survivor bias; source: hospital (convenient but risks Berkson bias) or community (representative).
2. **Selection of controls** — from the **same study base** as the cases; sources: relatives, neighbours, patients with unrelated diseases, community members; 2-4 controls per case increase power.
3. **Matching** — controls chosen to resemble cases for known confounders (age, sex, social class).
4. **Measurement of exposure** — interview/questionnaire (risk of recall bias), records, laboratory markers, proxy respondents for dead cases.
5. **Analysis** — build the 2x2 table, compute the **odds ratio**, test significance, adjust for confounders.

#### The 2x2 table and the odds ratio

| | Cases (disease present) | Controls (disease absent) |
|---|---|---|
| **Exposed** | a | b |
| **Not exposed** | c | d |

**Odds ratio (OR) = ad / bc** = (odds of exposure among cases) / (odds of exposure among controls).

Worked example: 90 oesophageal cancer cases — 60 chew tobacco (a = 60, c = 30); 300 controls — 120 chew (b = 120, d = 180). OR = (60 x 180)/(30 x 120) = 10,800/3,600 = **3.0**. Tobacco chewers have 3 times the odds of oesophageal cancer.

Interpretation: **OR = 1** — no association; **OR > 1** — positive association (risk factor); **OR < 1** — protective factor. When the disease is rare (background risk under about 1%), **OR approximates the relative risk**.

#### Biases of case-control studies
- **Recall bias** — cases search their memory harder for causes and over-report exposure.
- **Selection bias** — cases and controls drawn from different population bases (Berkson's admission-rate bias with hospital controls).
- **Interviewer/observer bias** — the questioner probes cases more intensely than controls.

#### Merits and demerits
| Merits | Demerits |
|---|---|
| Quick, cheap, small sample needed | Recall bias almost unavoidable |
| Ideal for RARE diseases and long latency | Temporality often unclear |
| Several exposures studied at once | Choice of unbiased controls is difficult |
| No follow-up, no attrition | Incidence and RR not directly measurable |
| Ethically safe | Only one outcome can be studied |

A protective example: among 120 babies with neural tube defects, 30 mothers took periconceptional folic acid (a = 30, c = 90); among 240 controls, 120 took it (b = 120, d = 120). OR = (30 x 120)/(90 x 120) = 0.33 — an OR below 1 reads as **protective**, not as a "weak" association.

Why prefer incident (new) cases: prevalent cases over-represent long survivors (survivor bias) and blur the exposure-outcome timeline.

Sources of controls compared:

| Control source | Advantage | Risk |
|---|---|---|
| Hospital patients (other diseases) | easy to reach, co-operative | Berkson/admission-rate bias |
| Neighbours/community | same base population as cases | costlier to recruit |
| Relatives | shared background and genes | over-matching on lifestyle |
| Friends | similar habits | shared exposures (over-matching) |

Rule: controls must come from the SAME study base that produced the cases — they should have become cases had they developed the disease.`,
    },
    {
      id: "epidemiology-t08",
      title: "Cohort Study",
      body: `A **cohort** is a group of people sharing a common experience or exposure in a defined period (birth cohort, occupational cohort). A **cohort study** follows an exposed group and a non-exposed group over time and compares their disease **incidence**.

Distinguishing features: the cohorts are identified **before disease appears**; there is always a **comparison (unexposed) group**; follow-up spans the disease latency; the direction of inquiry is **cause → effect**.

#### Types of cohort studies
1. **Prospective (concurrent)** — exposure ascertained now, participants followed into the future; the classic but slowest form.
2. **Retrospective (historical)** — exposure taken from PAST records and outcomes already known; fast, but needs excellent records (occupational cohorts).
3. **Ambidirectional** — records supply the past AND follow-up extends into the future; combines both advantages.

#### Elements (K Park)
1. **Selection of the cohort** — exposure clearly defined and measurable (e.g., smokers of 10 or more years).
2. **Data on exposure** — dose, duration, changes over time.
3. **Selection of comparison group** — internal unexposed members, another cohort, or the general population.
4. **Follow-up** — complete ascertainment of outcomes through mortality and morbidity records plus periodic examination.
5. **Analysis** — incidence in exposed versus unexposed → **RR and AR**.

#### The risk measures

| Measure | Formula | Meaning |
|---|---|---|
| **Relative risk (RR)** | incidence in exposed / incidence in unexposed | how many TIMES greater the risk — strength of association |
| **Attributable risk (AR)** | incidence in exposed − incidence in unexposed | risk that would disappear if the exposure were removed — public-health yield |
| **AR percent** | AR / incidence in exposed x 100 | proportion of disease IN THE EXPOSED due to the exposure |

Worked example: 500 smokers followed 5 years — 40 develop chronic bronchitis (8 per 100); 500 non-smokers — 10 develop it (2 per 100).
- RR = 8/2 = **4** — smokers have 4 times the risk.
- AR = 8 − 2 = **6 per 100** — six cases per hundred would be prevented if smoking stopped.
- AR% = 6/8 x 100 = **75%** — three-quarters of bronchitis among smokers is attributable to smoking.

Classic exemplar: the **Doll and Hill British Doctors Study** (started 1951) — the archetype of the prospective cohort linking smoking with lung cancer.

#### Merits and demerits
| Merits | Demerits |
|---|---|
| True incidence rates measured | Large samples, long duration, costly |
| Correct temporality (cause precedes effect) | Loss to follow-up (attrition bias) |
| One exposure, many outcomes | Inefficient for rare diseases |
| Direct RR and AR | Exposure status may change over years |
| Minimal recall and selection bias | Unethical to assign a harmful exposure |

Two further measures:
- **Population attributable risk (PAR)** = incidence in the total population − incidence in the unexposed. It adds the effect of how COMMON the exposure is: a weak but widespread exposure can yield a larger PAR than a strong rare one. PAR% = PAR / incidence in the total population x 100.
- **Rate ratio** — when person-time denominators are used, the RR computed from incidence densities is called the rate ratio; interpretation is identical to RR.

Timing notes: a **concurrent (prospective) cohort** waits for outcomes, so results mature only after the latency period; a **historical cohort** harvests outcomes that have already happened, so results are instant — provided the records are complete and exposure was measured the same way for everyone. In occupational cohorts, remember the **healthy-worker effect**: employed populations are systematically healthier than the general population, biasing comparisons downward.`,
    },
    {
      id: "epidemiology-t09",
      title: "Case-Control vs Cohort: The Classic Comparison",
      body: `This comparison is a guaranteed 10-mark LAQ — reproduce ALL rows:

| Feature | Case-control | Cohort |
|---|---|---|
| Direction of enquiry | Effect → cause (retrospective) | Cause → effect (prospective) |
| Starting point | Diseased people (cases) | Healthy exposed people |
| What it measures | Exposure odds; **OR only** | Incidence; **RR and AR** |
| Sample size | Small | Large |
| Time and cost | Quick and cheap | Long and expensive |
| Best suited for | **Rare diseases**; multiple exposures | **Rare exposures**; multiple outcomes |
| Temporality | Often unclear | Clearly established |
| Follow-up | Not required | Essential; attrition risk |
| Chief biases | Recall bias, control selection | Loss to follow-up |
| Ethics | Safe | Exposing people to harm is unethical |
| Analogy | Retrospective; "looking back" | Prospective; "waiting forward" |

Memory hook: **C**ase-control = **C**heap, suits rare **C**onditions, gives only the **O**dds ratio; **C**ohort = **C**ostly, **C**ounts incidence, gives the **R**isk ratio directly.

Attempt plan for this LAQ: draw the table first (it organizes every mark), fill the rows in two-word pairs, add two merits and two demerits per design, then answer the "which design" part for the disease named in the question. Never leave a row half-filled — write "not possible / not needed" rather than a blank.`,
    },
    {
      id: "epidemiology-t10",
      title: "Experimental Epidemiology: The Randomized Controlled Trial",
      body: `**Experimental epidemiology** — the investigator holds the reins: he **allocates** the exposure (intervention) and observes the outcome. The **randomized controlled trial (RCT)** is the **gold standard** for judging the efficacy of any intervention, because randomization removes confounding by known AND unknown factors.

#### Protocol of an RCT (K Park's steps)
1. **Protocol** — written aims, eligibility (inclusion/exclusion) criteria, **sample size by power calculation**, endpoints, and ethics-committee clearance before the first participant.
2. **Reference (target) population** — the population to whom the results should apply (e.g., all Indian type-2 diabetics).
3. **Experimental (study) population** — the actual participants recruited from the reference population.
4. **Randomization** — allocation to the trial (intervention) and control arms **by chance alone**:
   - equalizes known AND unknown prognostic factors;
   - removes allocation bias and self-selection;
   - makes blinding and valid statistical testing possible.
5. **Manipulation (intervention)** — the trial manoeuvre: drug, vaccine, diet, procedure; the control arm receives placebo or standard care.
6. **Follow-up** — both arms observed for the SAME duration; losses minimized, because every drop-out biases the result.
7. **Assessment of outcome** — positive benefit versus adverse effects, assessed blind; analyse by **intention-to-treat** (every randomized subject is counted in his original arm).

#### Types of randomization
1. **Simple** — coin toss, lottery, random-number table; with small samples the arms may become unbalanced.
2. **Stratified** — randomize WITHIN strata of important prognostic factors (age band, disease stage) to guarantee balance.
3. **Systematic** — every nth entrant allocated alternately; NOT truly random if the list has a hidden periodicity.
4. **Cluster** — whole groups (villages, schools, clinics) randomized instead of individuals; used for community-level interventions.

#### Blinding
| Level | Who does NOT know the allocation |
|---|---|
| **Single blind** | the participant |
| **Double blind** | participant + investigator |
| **Triple blind** | participant + investigator + data analyst/monitor |

Blinding prevents **observer bias** and **placebo (response) bias**. An **open (unblinded) trial** is acceptable only when blinding is impossible — for example, surgery versus drug therapy.

#### Sample size — what decides it
Expected difference between the arms, background event rate, significance level (alpha), desired power (1 − beta, conventionally 80-90%), and the expected drop-out rate. An underpowered trial produces a "no difference" result that may simply be false — absence of evidence is not evidence of absence.

#### Trial layouts
- **Parallel group** — each subject stays in one arm throughout (the default design).
- **Crossover** — every subject receives both interventions in random order with a wash-out period between them; efficient, suited to stable chronic conditions.

Strengths and limits of the RCT: strengths — strongest evidence for efficacy, controls known AND unknown confounders, permits blinded outcome assessment; limits — expensive and slow, strict eligibility narrows generalizability, drop-outs bias results, and harmful exposures can never be assigned (for those questions epidemiology falls back on cohorts).`,
    },
    {
      id: "epidemiology-t11",
      title: "Trial Phases, Field and Community Trials, Quasi-Experimental Designs",
      body: `#### Phases of clinical drug trials
| Phase | Subjects | Central question | Approximate size |
|---|---|---|---|
| **Phase I** | healthy volunteers | Is it SAFE? pharmacokinetics, tolerated dose | 20-100 |
| **Phase II** | patients | Does it WORK? dose-finding, short-term side-effects | 100-300 |
| **Phase III** | large patient groups | Is it BETTER than standard care? statistical power; basis of registration | 1000-3000+ |
| **Phase IV** | post-marketing population | Rare adverse effects in real life; pharmacovigilance | unbounded |

(The numbers are conventional approximations, not rigid rules.)

#### Field trials versus community trials
- **Field (preventive) trials** — carried out on **healthy people**, randomized as **individuals**; evaluate prophylactic measures. Classic: the 1954 **Salk polio vaccine field trial** on several hundred thousand US schoolchildren.
- **Community trials** — randomization at the level of **whole communities (cluster)**; evaluate programme-level interventions where individual assignment is impossible — water fluoridation, health-education campaigns, insecticide spraying.

#### Quasi-experimental designs
Intervention studies **without randomization**: before-and-after comparison, non-equivalent control group, interrupted time series. Weaker causal inference, but often the only feasible design for policy changes (e.g., a statewide salt-iodization programme).

#### Ethics of experimental research
- **Informed consent** — Declaration of Helsinki; ICMR National Ethical Guidelines (2017).
- **Ethics committee (IEC/IRB) approval** before recruitment begins.
- **Equipoise** — genuine uncertainty that the intervention is better; never withhold known effective treatment.
- Right to **withdraw** at any time; confidentiality of data; protection of **vulnerable groups**; post-trial access to a beneficial intervention.

Regulatory note for India (quote one line in answers): clinical trials run under the **Drugs and Cosmetics Rules (Schedule Y)** with CDSCO oversight, and must be prospectively registered in the public registry **CTRI** (Clinical Trials Registry-India). A **placebo** may replace an active comparator only where no proven effective treatment exists — equipoise again.

The three experimental settings side by side:

| Setting | Subjects | Unit of allocation | Example |
|---|---|---|---|
| Clinical trial | patients | individual | new drug vs standard care |
| Field trial | healthy people | individual | vaccine efficacy trial |
| Community trial | whole communities | cluster | fluoridation, health education |`,
    },
    {
      id: "epidemiology-t12",
      title: "Association versus Causation: Hill's Viewpoints",
      body: `**Association** means two variables change together — but association is NOT causation. Three types:

1. **Spurious (artifactual) association** — an artifact of chance or methodological error; vanishes when the study is repeated properly (an apparent cluster from flawed sampling).
2. **Indirect association** — both variables are driven by a **third (confounding) factor**; remove the third factor and the association disappears (coffee and pancreatic cancer via smoking).
3. **Direct (causal) association** — the factor genuinely influences the outcome; it may still be one component within multifactorial causation.

#### Hill's viewpoints (Bradford Hill, 1965) for judging a causal association
1. **Strength** — the larger the RR/OR, the less likely a confounder explains it (smoking raises lung cancer risk several-fold).
2. **Consistency** — the association repeats across different populations, methods and times.
3. **Specificity** — one cause, one effect; the WEAKEST criterion — rarely holds for multifactorial chronic disease.
4. **Temporality** — exposure must precede disease; the **only essential** criterion.
5. **Biological gradient** — dose-response: more cigarettes, more cancer.
6. **Plausibility** — consistent with known biology.
7. **Coherence** — fits the natural history of the disease and laboratory data.
8. **Experimental evidence** — removing the exposure reduces the disease (quitting smoking lowers risk).
9. **Analogy** — a similar accepted cause-effect pair supports the claim (thalidomide teratogenicity lends weight to other suspected teratogens).

Counsel for the exam: NO single viewpoint proves causation; they are weighed together, and **temporality is mandatory** — the rest are supportive.

Applying the viewpoints — two verdicts worth quoting:
- **Smoking → lung cancer**: strength (several-fold risk), gradient (more cigarettes, more cancer), temporality clear, experiment (quitting lowers risk) — passes nearly all criteria; causation accepted.
- **Coffee → pancreatic cancer**: temporality and consistency wobble, and the association fades after adjusting for smoking — likely confounded, not causal.`,
    },
    {
      id: "epidemiology-t13",
      title: "Errors, Bias and Confounding",
      body: `#### Random versus systematic error
| | Random error | Systematic error (bias) |
|---|---|---|
| Source | chance; natural scatter | flaw in design or conduct |
| Direction | scatters BOTH ways around truth | shifts the estimate ONE way |
| Effect on study | reduces **precision** | reduces **accuracy/validity** |
| Remedy | larger sample, replication | only better design, execution, analysis |
| Analogy | rifle shots scattered around the bull's eye | shots consistently off-target in one direction |

#### Selection bias
Errors in WHO enters (or stays in) the study: **Berkson's (hospital admission-rate) bias**, **volunteer bias**, **healthy-worker effect**, **loss to follow-up**, **survivor/prevalent-case bias**.

#### Information (measurement) bias
Errors in WHAT is measured:
- **Observer bias** — the examiner's expectation colours the reading (BP, X-ray).
- **Interviewer bias** — probing cases more intensely than controls.
- **Recall bias** — cases remember past exposures better than controls.
- **Instrument bias** — uncalibrated machine, wrong technique.

#### Confounding
**Confounding** — a third variable, independently associated with BOTH the exposure and the outcome (and not lying on the causal pathway), which distorts the measured association. Classic example: coffee appears to cause pancreatic cancer because smokers drink more coffee and smoking causes pancreatic cancer. A confounder can **exaggerate, mask or even reverse** a true association.

#### Control of confounding
**At the design stage:**
1. **Randomization** — spreads known and unknown confounders evenly (experimental studies only).
2. **Restriction** — restrict entry to a narrow band (study only 40-50-year-olds).
3. **Matching** — pair each case with a control of the same age and sex.

**At the analysis stage:**
4. **Stratification** — analyse within strata and pool the results (Mantel-Haenszel).
5. **Standardization** — age-adjusted rates for comparison.
6. **Multivariate analysis** — regression models adjust several confounders simultaneously.

#### Confounder versus effect modifier
| | Confounder | Effect modifier |
|---|---|---|
| What it does | DISTORTS (biases) the measured association | the effect genuinely DIFFERS across strata |
| Desired action | remove or adjust it away | report stratum-specific results — it is real biology |

Rule of thumb: if adjusting for a variable shifts the OR/RR by more than roughly 10-20%, treat it as a confounder worth controlling.

Where error enters, stage by stage:

| Stage | Error family | Example |
|---|---|---|
| Who enters the study | selection bias | hospital-only cases (Berkson) |
| What is measured | information bias | recall, observer, instrument |
| A third variable distorts | confounding | smoking behind the coffee-cancer link |
| At analysis | adjustment | stratification, regression |`,
    },
    {
      id: "epidemiology-t14",
      title: "Investigation of an Epidemic",
      body: `#### The vocabulary (a guaranteed 2m/4m)
| Term | Meaning | Example |
|---|---|---|
| **Sporadic** | occasional, irregular, isolated occurrence | sporadic tetanus cases |
| **Endemic** | constant presence at the expected level in an area | goitre in the Himalayan belt |
| **Hyperendemic** | persistently high level of occurrence | hyperendemic malaria districts |
| **Epidemic** | occurrence clearly **in excess of normal expectancy** | cholera epidemic |
| **Outbreak** | an epidemic confined to a small, localized area | hostel food poisoning |
| **Pandemic** | epidemic over a very large area, crossing countries | COVID-19; 1918 influenza |

**Epidemic curve** — cases (y-axis) plotted against time (x-axis): a **single sharp peak within one incubation period = point (common) source** (food poisoning); a **gradual rise with successive waves = propagated** spread (person-to-person, e.g., measles).

#### Stepwise investigation (K Park; control measures run in PARALLEL, not at the end)
1. **Verify the diagnosis** — clinical review plus laboratory confirmation.
2. **Confirm the epidemic exists** — compare current incidence with past expectancy for the same area and season.
3. **Define the population at risk** — the denominator; permits attack rates.
4. **Rapid search for all cases** — line-listing by survey and records; standard case definition applied.
5. **Descriptive epidemiology** — time (epidemic curve), place (spot map), person (age/sex/occupation).
6. **Formulate the hypothesis** — likely source, vehicle and mode of transmission.
7. **Test the hypothesis** — analytical study: retrospective cohort if the exposed group is defined (a feast), case-control otherwise; compute food-specific attack rates, OR/RR.
8. **Evaluate ecological factors** — inspect the water source, kitchen, vectors, climate, sanitation.
9. **Control measures — immediately, in parallel** — treat and isolate cases, interrupt transmission, protect contacts; containment must not wait for perfect proof.
10. **Write the report** and **follow-up surveillance** — for the authorities, and to prevent recurrence.

#### Worked illustration — hostel food poisoning
- Night 1: 200 students eat the hostel dinner; 60 develop vomiting and diarrhoea 6-24 hours later. **Attack rate = 30%**; the curve shows a **single sharp peak** → point-source.
- Item-wise attack rates: **salad eaters 55% (66/120) versus non-eaters 15% (12/80)** → OR = (66 x 68)/(54 x 12) ≈ **6.9** — the salad is the vehicle.
- Control: discard the implicated food, audit kitchen hygiene, ORS and treatment of cases, notify the authority, train food handlers; continue surveillance for at least two incubation periods.

#### Case vocabulary for a household outbreak
- **Index (primary) case** — the first case to come to attention; often the introducer of infection.
- **Secondary cases** — among contacts, within one incubation period of the primary.
- **Tertiary cases** — the next generation of spread.
- **Susceptible contact** — the SAR denominator (exclude immune persons and primary cases).

The tool you reach for at each step:

| Step | Tool |
|---|---|
| Verify diagnosis | clinical criteria + laboratory (culture, serology) |
| Confirm epidemic | compare rates with previous years and seasons |
| Population at risk | census, voter lists, hostel registers |
| Case search | line-listing with a standard case definition |
| Time analysis | epidemic curve |
| Place analysis | spot map |
| Person analysis | age/sex/occupation tables |
| Test hypothesis | retrospective cohort or case-control; attack-rate tables; OR |
| Ecology | water, food and vector inspection |
| Control | treatment, isolation, sanitation, immunization as applicable |`,
    },
    {
      id: "epidemiology-t15",
      title: "Numericals Toolbox: Solving Any 2x2 in the Paper",
      body: `Almost every numerical in this chapter is one of six computations, and the method never changes. Practise until each takes under a minute.

#### The 4-step method (works for every 2x2 numerical)
1. **Draw the 2x2 skeleton** — cases/controls (or exposed/unexposed) as columns, exposure/disease as rows; fill a, b, c, d from the question.
2. **Write the formula BEFORE substituting** — examiners award the formula mark even when arithmetic slips.
3. **Substitute and simplify** — cancel zeros; keep fractions clean.
4. **Interpret in one sentence** — magnitude, direction (risk or protective), and the practical meaning for patient or programme.

#### The worked set (learn these numbers)
1. **OR**: 90 cases (60 exposed), 240 controls (80 exposed) → OR = (60 x 160)/(30 x 80) = **4.0**.
2. **RR / AR**: incidence 8% vs 2% → RR = **4**; AR = **6 per 100**; AR% = **75%**.
3. **SAR**: family of 6, 1 primary, 1 immune, 4 susceptible, 2 secondary → **50%**.
4. **Attack rate**: 60 of 200 → **30%**; the food with the largest attack-rate gap is the vehicle.
5. **P ≈ I x D**: I = 2/1000/yr and D = 5 yr → P ≈ **10/1000**; reversed, P = 10/1000 and D = 5 yr → I ≈ **2/1000/yr**.
6. **Vaccine efficacy**: AR 10% in unvaccinated vs 1% in vaccinated → VE = (10 − 1)/10 x 100 = **90%**.

#### Typical traps (each one is a known examiner favourite)
- Using ALL contacts (not SUSCEPTIBLE contacts) in the SAR denominator.
- Reporting AR when the question asks AR percent — or the reverse.
- Confusing CFR (deaths/cases) with PMR (deaths/all deaths).
- Reading an OR below 1 as a "weak" result instead of **protective**.
- Writing a bare number with no interpretation — the interpretation sentence carries marks.

#### Presentation tips
- Box each formula; underline the final answer.
- Always state units (per 1000 per year, per person-year, percent).
- Draw the 2x2 even when the question says "compute" — it is free presentation credit.`,
    },
    {
      id: "epidemiology-t16",
      title: "Choosing a Study Design — A Quick Guide",
      body: `Match the question to the design — this table answers "which study will you conduct and why" in vivas and LAQs:

| Situation | Design of choice | Why |
|---|---|---|
| Rare DISEASE, many suspected exposures | Case-control | few cases needed; quick, cheap |
| Rare EXPOSURE (occupational, drug) | Cohort | the exposed group is assembled deliberately |
| "How big is the problem today?" | Cross-sectional | measures prevalence cheaply |
| "Does the intervention work?" | Randomized controlled trial | randomization removes confounding |
| Outbreak in a defined crowd (a feast) | Retrospective cohort | attack rates computable for all attendees |
| Outbreak with a diffuse, unknown crowd | Case-control | enroll cases, choose suitable controls |
| Hypothesis screening from routine statistics | Ecological | fast, group-level, cheap |
| Policy evaluation, randomization impossible | Quasi-experimental | before-after, time series |
| Suspected adverse drug reaction | Case-control or cohort (pharmacovigilance) | signal generation from records |

Escalation logic: descriptive work STARTS the inquiry; cross-sectional quantifies the burden; case-control screens causes cheaply; cohort confirms prospectively; the trial (when ethical) proves it. Escalate only as far as the question and ethics allow — no design is "best" in the abstract.`,
    },
    {
      id: "epidemiology-t17",
      title: "Sources of Epidemiological Data in India",
      body: `Descriptive epidemiology runs on routine data. Know each source with one use and one limitation — a favourite 4m/6m short note:

| Source | What it gives | Key limitation |
|---|---|---|
| **Census** (decennial, Registrar General of India) | denominators — population size, age-sex structure | only every 10 years; counts age quickly |
| **Civil Registration System (CRS)** | registered births and deaths | under-registration in rural areas |
| **Sample Registration System (SRS)** | birth/death rates, IMR, U5MR, MMR (dual-record system) | sample-based estimates, not full counts |
| **MCCD** (medical certification of cause of death) | cause-of-death profile | limited to medically certified deaths |
| **Notifications** (TB, cholera, plague and other notifiable diseases) | notifiable disease counts | heavy under-reporting |
| **IDSP** (Integrated Disease Surveillance Programme) | weekly syndromic/outbreak surveillance | data quality varies by district |
| **NFHS** (National Family Health Survey) | fertility, child health, NCD risk factors | periodic survey — no incidence |
| **Disease registries** (cancer — NCRP; TB — NIKSHAY) | treated/incident case profiles | incomplete coverage |
| **Hospital records** (OPD/IPD) | disease load among attendees | referral and access bias |

Closing line: routine data describe the population cheaply; surveys and analytical studies fill the gaps — no single source is complete, so triangulate. Figures change: quote the latest official value with its year.`,
    },
    {
      id: "epidemiology-t18",
      title: "Sampling in Epidemiological Surveys",
      body: `A survey (cross-sectional study) usually examines a SAMPLE, not the whole population. Sampling must give every segment a known, fair chance of selection.

#### Probability sampling
1. **Simple random** — lottery or random-number table; needs a complete sampling frame.
2. **Systematic** — every nth unit from a list; simple, but beware hidden periodicity in the list.
3. **Stratified** — population divided into strata (urban/rural, age bands) and sampled within each; guarantees representation of small groups.
4. **Cluster** — groups (villages, schools) sampled instead of individuals; cheap and field-friendly. Classic example: the WHO **30-cluster method** for immunization-coverage surveys.
5. **Multistage** — sampling in stages: state → district → village → household (the NFHS design).

#### Non-probability sampling
- **Convenience**, **judgment (purposive)** and **snowball** sampling (the last used for hidden populations such as injecting drug users) — quick, but prone to selection bias; avoid for prevalence estimates.

#### Sample size — what it depends on
Expected prevalence, desired precision, confidence level, the design effect (cluster sampling inflates it), and anticipated non-response. In answers one line suffices: "sample size was calculated to estimate the expected prevalence with acceptable precision at the chosen confidence level."

Memory hook: **SSC-CM** — Simple, Systematic, Stratified, Cluster, Multistage — the five probability methods, in increasing field-friendliness.`,
    },
    {
      id: "epidemiology-t19",
      title: "The Chapter Map — Measure, Design, Formula",
      body: `One page to revise the whole chapter: every measure belongs to a design and owns one formula.

| Measure | Comes from | Formula | Reads as |
|---|---|---|---|
| Incidence | cohort / surveillance | new cases / population at risk x 1000 | risk per year |
| Incidence density | cohort with person-time | cases / person-time x 1000 | per person-year |
| Prevalence | cross-sectional | all cases / population x 1000 | snapshot burden |
| Attack rate | outbreak | cases / population at risk x 100 | outbreak risk |
| SAR | household outbreak | cases among contacts / susceptible contacts x 100 | infectivity |
| CFR | clinical/outbreak data | deaths / cases x 100 | severity |
| PMR | mortality records | cause deaths / all deaths x 100 | share of deaths |
| OR | case-control | ad/bc | odds ratio (≈ RR if disease rare) |
| RR | cohort | I(exposed) / I(unexposed) | times the risk |
| AR | cohort | I(exposed) − I(unexposed) | preventable load |
| AR% | cohort | AR / I(exposed) x 100 | preventable fraction |
| VE | field trial | (ARu − ARv) / ARu x 100 | vaccine efficacy |

Revise column-wise: the design column answers "where does this number come from", the formula column is what you write FIRST in any numerical, and the last column is your one-sentence interpretation. This single table is worth more than a re-read of the chapter the night before the exam.`,
    },
    {
      id: "epidemiology-t20",
      title: "Presenting Epidemiological Data — Tables and Graphs",
      body: `Numbers persuade only when displayed correctly; the exam diagram and the field report both depend on choosing the right display.

| Display | Best for | Epidemiology example |
|---|---|---|
| **Line diagram** | trends over time | epidemic curve; secular trend of diabetes |
| **Histogram** | frequency distribution of a continuous variable | age distribution of cases |
| **Bar chart** | comparing discrete categories | attack rates by food item |
| **Pie chart** | proportions of a whole | shares of causes of death |
| **Spot map** | geographic clustering | John Snow's cholera map, 1854 |
| **Scatter diagram** | two quantitative variables | dose-response plot |

Rules worth quoting: every graph needs a title, labelled axes with units, and a source; the y-axis of an epidemic curve plots CASES (not rates) and the x-axis plots TIME. In tables, always show the denominator — a rate table beats a raw-number table every time.`,
    },
  ],

  // ─────────────────────────── QUESTIONS ───────────────────────────
  questions: [
    {
      id: "epidemiology-q01",
      marks: 10,
      text: "Compare case-control and cohort studies with respect to direction of enquiry, selection of subjects, measures of association, biases, merits and demerits. Which design would you prefer to investigate a rare disease and why?",
      answer: `1. **Definitions**: case-control — subjects selected on disease status, past exposure compared (retrospective); cohort — subjects selected on exposure status, followed forward for disease incidence. (2 m)
2. **Master comparison table** (10 rows): direction (effect → cause vs cause → effect), starting point (cases vs exposed healthy), measures (OR only vs incidence + RR + AR), sample size (small vs large), time and cost, rare disease vs rare exposure, temporality, follow-up, chief biases (recall vs attrition), ethics, analogy (looking back vs waiting forward). (4 m)

   | Feature | Case-control | Cohort |
   |---|---|---|
   | Direction | Effect → cause (retrospective) | Cause → effect (prospective) |
   | Starting point | Diseased people (cases) | Healthy exposed people |
   | Measures | Exposure odds; OR only | Incidence; RR and AR |
   | Sample size | Small | Large |
   | Time and cost | Quick and cheap | Long and expensive |
   | Best for | Rare diseases; many exposures | Rare exposures; many outcomes |
   | Temporality | Often unclear | Established |
   | Follow-up | Not required | Essential (attrition) |
   | Chief biases | Recall, control selection | Loss to follow-up |
   | Ethics | Safe | Cannot assign harm |
3. **Merits/demerits** — case-control: quick, cheap, ideal for rare diseases, but recall bias and no RR; cohort: true incidence and RR with correct temporality, but costly, attrition, inefficient for rare diseases. (2 m)
4. **Choice for a rare disease**: case-control — a cohort would need enormous numbers and years of follow-up to accumulate enough cases; case-control needs only a handful of cases plus accessible controls. (1.5 m)
5. Close: from a case-control you obtain the OR, which approximates the RR only when the disease is rare. (0.5 m)`,
      mapId: "epidemiology-m01",
      tag: "classic LAQ",
    },
    {
      id: "epidemiology-q02",
      marks: 10,
      text: "Describe the protocol of a randomized controlled trial. Add a note on blinding.",
      answer: `1. **Definition**: experimental study in which the investigator allocates the intervention; RCT = gold standard for efficacy. (1.5 m)
2. **Protocol**: written aims, eligibility criteria, sample size by power calculation, endpoints, ethics clearance. (1.5 m)
3. **Reference (target) population vs experimental (study) population.** (1 m)
4. **Randomization**: chance allocation balances known and unknown confounders and removes allocation bias; types — simple, stratified, systematic, cluster. (2 m)
5. **Manipulation**: intervention arm vs control arm (placebo/standard care). (1 m)
6. **Follow-up**: equal duration, minimize drop-outs; intention-to-treat analysis. (1 m)
7. **Assessment of outcome**: positive and negative benefits, blinded assessment. (1 m)
8. **Blinding**: single/double/triple table + purpose (prevents observer and placebo bias); open trial only when blinding impossible; double blinding preferred when outcomes are subjective (pain scores). (1 m)

   | Level | Unaware of allocation |
   |---|---|
   | Single blind | participant |
   | Double blind | participant + investigator |
   | Triple blind | participant + investigator + analyst |`,
      mapId: "epidemiology-m02",
      tag: "repeated in university exams",
    },
    {
      id: "epidemiology-q03",
      marks: 10,
      text: "Define descriptive epidemiology. Describe its components and explain how it leads to hypothesis formation.",
      answer: `1. **Definition**: first phase; describes distribution by time, place and person; ends in a hypothesis; does not test causes. (1.5 m)
2. **Define the population** (denominator — census, sampling frame) and **define the disease** (explicit case definition — clinical + lab + epidemiological criteria). (2 m)
3. **Describe by time** (short-term epidemic, seasonal/periodic, secular trends), **place** (clustering, spot map — John Snow 1854), **person** (age, sex, occupation, class). (3 m)

   | Axis | What to describe | Example |
   |---|---|---|
   | Time | epidemic, seasonal, secular trends | measles winter peak |
   | Place | clustering, spot maps | Broad Street pump, 1854 |
   | Person | age, sex, occupation, class | slum pre-schoolers |
4. **Measure the disease** (incidence, prevalence, mortality) and **compare with known indices**. (1.5 m)
5. **Hypothesis formation**: statement + K Park's five elements (population, cause, outcome, dose-response, time-response) + one example. (2 m)`,
      mapId: "epidemiology-m03",
    },
    {
      id: "epidemiology-q04",
      marks: 10,
      text: "Define incidence and prevalence. Explain the relation between them and describe the special rates used in outbreaks (attack rate, secondary attack rate, case fatality rate) with examples.",
      answer: `1. **Incidence**: definition + formula + worked example (600 new cases in 200,000 → 3/1000/year); person-time incidence density with example; note units — incidence per 1000 per YEAR, prevalence per 1000 (no year). (3 m)
2. **Prevalence**: point vs period + formulas + worked example (7/1000); factors that raise or lower it. (2.5 m)
3. **P ≈ I x D**: relation + one numerical (2/1000/year x 5 years → 10/1000) + scenarios (duration shortens vs prolongs). (1.5 m)

   | Change | Prevalence | Incidence |
   |---|---|---|
   | Rapid cure or death (D shortens) | falls | unchanged |
   | Treatment prolongs survival | rises | unchanged |
   | Vaccination | falls after a lag | falls first |
4. **Attack rate** + formula + example (30%); **secondary attack rate** + household example (50%); **case fatality rate** + example (rabies vs treated cholera). (2.5 m)
5. Close: incidence for etiology and risk; prevalence for planning. (0.5 m)`,
      mapId: "epidemiology-m04",
      tag: "numerical-friendly LAQ",
    },
    {
      id: "epidemiology-q05",
      marks: 10,
      text: "Define epidemic. Outline the stepwise investigation of an epidemic of gastroenteritis following a community feast, including the epidemiological tools you would use at each step.",
      answer: `1. **Definition** of epidemic (excess over normal expectancy) + verify the diagnosis clinically and by laboratory. (1.5 m)
2. **Confirm the epidemic** (compare with past rates) + **define the population at risk** (denominator for attack rates). (1.5 m)
3. **Case search + descriptive epidemiology**: line-listing; epidemic curve (single peak = point-source), spot map, person profile. (2 m)
4. **Formulate and test the hypothesis**: retrospective cohort of feast attendees; food-specific attack rates and OR — worked example (salad eaters 55% vs non-eaters 15%, OR ≈ 6.9). (2.5 m)

   | Food | Ate it | Did not eat | Verdict |
   |---|---|---|---|
   | Salad | 66/120 = 55% | 12/80 = 15% | suspect |
   | Rice | 64/150 = 43% | 14/50 = 28% | unlikely |
5. **Evaluate ecological factors** (kitchen, water, food handlers) + **control measures in parallel**: discard food, treat/isolate cases, ORS, notify; measures continue until no new case arises for two incubation periods. (1.5 m)
6. **Report writing + follow-up surveillance.** (1 m)`,
      mapId: "epidemiology-m05",
      tag: "applied LAQ",
    },
    {
      id: "epidemiology-q06",
      marks: 6,
      text: "Differentiate between incidence and prevalence with examples. When is each preferred?",
      answer: `1. **Definitions + formulas** (incidence = new cases / population at risk x 1000; prevalence = all existing cases / population x 1000). (2 m)
2. **Point vs period prevalence** with one-line images (photograph vs film). (1 m)
3. **Table**: new vs old + new cases; acute vs chronic burden; etiology/risk vs planning/manpower; affected by duration or not. (2 m)

   | Point | Incidence | Prevalence |
   |---|---|---|
   | Cases counted | new only | old + new |
   | Denominator | population at risk | total population |
   | Time link | per year | at a point |
   | Duration affects? | No | Yes (P ≈ I x D) |
   | Best for | etiology, acute disease | planning, chronic burden |
4. **P ≈ I x D** with one numerical (2/1000/yr x 5 yrs → 10/1000). (1 m)`,
      mapId: "epidemiology-m06",
    },
    {
      id: "epidemiology-q07",
      marks: 6,
      text: "Explain the odds ratio: the 2x2 table, formula, a worked example and interpretation of its values.",
      answer: `1. **Definition** — odds of exposure among cases versus controls; the measure of association in case-control studies. (1 m)
2. **2x2 table** (a, b, c, d) + **formula OR = ad/bc**. (2 m)

   |  | Cases | Controls |
   |---|---|---|
   | Exposed | a | b |
   | Not exposed | c | d |
3. **Worked example**: 60/90 cases exposed vs 120/300 controls exposed → OR = (60 x 180)/(30 x 120) = 3.0. (1.5 m)
4. **Interpretation**: OR = 1 none; > 1 risk (3 = three times the odds); < 1 protective; rare disease → OR ≈ RR. (1.5 m)`,
      mapId: "epidemiology-m07",
    },
    {
      id: "epidemiology-q08",
      marks: 6,
      text: "Define relative risk and attributable risk with their formulas. Interpret their values with a worked example.",
      answer: `1. **RR** = incidence in exposed / incidence in unexposed; interpretation (1 = none; > 1 = risk; < 1 = protective). (2 m)
2. **AR** = incidence(exposed) − incidence(unexposed); AR% = AR / incidence(exposed) x 100; meaning — the preventable fraction. (2 m)

   | Measure | Formula | Reads as |
   |---|---|---|
   | RR | I(exposed) / I(unexposed) | times the risk |
   | AR | I(exposed) − I(unexposed) | preventable load |
   | AR% | AR / I(exposed) x 100 | preventable fraction |
3. **Worked example**: smokers 8% vs non-smokers 2% bronchitis → RR 4, AR 6 per 100, AR% 75%. (2 m)`,
      mapId: "epidemiology-m08",
    },
    {
      id: "epidemiology-q09",
      marks: 6,
      text: "Define secondary attack rate. Compute it for a given family and state its uses.",
      answer: `1. **Definition + formula**; primary vs secondary case (shortest-longest incubation window). (2 m)
2. **Denominator rule**: only SUSCEPTIBLE contacts — exclude primary cases and immune members. (1.5 m)
3. **Worked example**: family of 6, 1 primary, 1 immune, 4 susceptible, 2 secondary → SAR = 2/4 x 100 = 50%. (1.5 m)
4. **Uses**: index of infectivity, spread within closed communities, justification of isolation/quarantine. (1 m)`,
      mapId: "epidemiology-m09",
    },
    {
      id: "epidemiology-q10",
      marks: 6,
      text: "Write a note on randomization and blinding in clinical trials.",
      answer: `1. **Randomization** — purpose: allocation by chance balances known AND unknown confounders and removes self-selection/allocation bias. (1.5 m)
2. **Types**: simple (coin/random numbers), stratified (within prognostic strata), systematic (every nth — caution), cluster (groups/communities). (2 m)
3. **Blinding** — single/double/triple table + purpose: prevents observer and placebo bias. (2 m)
4. Close: open trial only when blinding impossible; blinding is not randomization — one conceals, the other allocates. (0.5 m)`,
      mapId: "epidemiology-m10",
    },
    {
      id: "epidemiology-q11",
      marks: 6,
      text: "Define confounding. How can it be controlled at the design stage and at the analysis stage?",
      answer: `1. **Definition** — a third variable associated independently with both exposure and outcome, not on the causal pathway, distorting the measured association. (2 m)
2. **Classic example**: coffee-pancreatic cancer confounded by smoking; a confounder can exaggerate, mask or reverse the true effect. (1.5 m)
3. **Design-stage control**: randomization, restriction, matching. (1.25 m)
4. **Analysis-stage control**: stratification (Mantel-Haenszel), standardization, multivariate regression. (1.25 m)

   | Stage | Methods |
   |---|---|
   | Design | randomization, restriction, matching |
   | Analysis | stratification, standardization, multivariate regression |`,
      mapId: "epidemiology-m11",
    },
    {
      id: "epidemiology-q12",
      marks: 6,
      text: "State Hill's viewpoints of causal association. Briefly explain any five with examples.",
      answer: `1. **Association vs causation**: spurious, indirect, direct — one line each. (1.5 m)
2. **Hill's nine viewpoints listed** (strength, consistency, specificity, temporality, biological gradient, plausibility, coherence, experimental evidence, analogy). (2.5 m)
3. **Explain any five with examples** (dose-response in smoking; temporality essential; strength — several-fold RR; experiment — quitting lowers risk; analogy — thalidomide). (1.5 m)
4. Close: none alone proves causation; they are weighed together. (0.5 m)`,
      mapId: "epidemiology-m12",
    },
    {
      id: "epidemiology-q13",
      marks: 6,
      text: "Write a short note on cross-sectional study with its merits and demerits.",
      answer: `1. **Definition** — exposure and outcome measured simultaneously in a defined population at one point ("snapshot"). (1.5 m)
2. **It measures PREVALENCE** — example: NFHS-type survey estimating diabetes prevalence in adults. (1.5 m)
3. **Merits**: quick, cheap, no follow-up, many outcomes at once, planning data. (1.5 m)
4. **Demerits**: no temporality (chicken-and-egg), no incidence, unsuitable for rare diseases, survivor bias. (1.5 m)

   | Merits | Demerits |
   |---|---|
   | quick, cheap, no follow-up | no temporality |
   | many outcomes at once | no incidence |
   | planning data | poor for rare disease |`,
      mapId: "epidemiology-m13",
    },
    {
      id: "epidemiology-q14",
      marks: 6,
      text: "Define case fatality rate. Differentiate it from proportional mortality rate with a worked example.",
      answer: `1. **CFR** = total deaths from a disease / total cases x 100; "kills 1 in x"; an index of severity. (2 m)
2. **Worked example**: 300 cholera cases, 15 deaths → CFR 5%; contrast rabies (virtually 100%) and treated cholera (below 1%). (1.5 m)
3. **CFR vs PMR table**: denominator (cases vs all deaths), what it reflects (disease virulence vs the cause's share of mortality), dependence on other causes. (2 m)

   | | CFR | PMR |
   |---|---|---|
   | Denominator | total cases | ALL deaths |
   | Reflects | disease virulence | share of deaths |
   | Depends on other causes? | No | Yes |
4. Uses: virulence and treatment quality; CFR falls with better therapy. (0.5 m)`,
      mapId: "epidemiology-m14",
    },
    {
      id: "epidemiology-q15",
      marks: 4,
      text: "In a case-control study of tobacco chewing and oral cancer, 90 cases were studied — 60 were chewers; among 240 controls, 80 were chewers. Compute the odds ratio and interpret it.",
      answer: `1. **Build the 2x2**: cases — a = 60 chewers, c = 30 non-chewers; controls — b = 80 chewers, d = 160 non-chewers. (1 m)

   |  | Cases | Controls |
   |---|---|---|
   | Chewers | 60 (a) | 80 (b) |
   | Non-chewers | 30 (c) | 160 (d) |
2. **OR = ad/bc** = (60 x 160)/(30 x 80) = 9600/2400 = **4.0**. (2 m)
3. **Interpretation**: tobacco chewers have 4 times the odds of oral cancer — a strong positive association. (1 m)`,
      mapId: "epidemiology-m15",
      tag: "worked numerical",
    },
    {
      id: "epidemiology-q16",
      marks: 4,
      text: "What is ecological fallacy? Illustrate with an example.",
      answer: `1. **Ecological/correlational study** — exposure and outcome compared at GROUP level (countries, districts), not individuals. (1 m)
2. **Ecological fallacy** — wrongly inferring an INDIVIDUAL's risk from group averages. (1.5 m)
3. **Example**: countries with higher meat sales report more colon cancer — this does not prove that the individual meat-eater within those countries is the one at risk. (1.5 m)`,
      mapId: "epidemiology-m16",
    },
    {
      id: "epidemiology-q17",
      marks: 4,
      text: "Write a short note on matching in case-control studies.",
      answer: `1. **Definition** — deliberately selecting controls to resemble cases for known confounders (age, sex, social class). (1.5 m)
2. **Types**: **frequency matching** (controls as a group mirror the case proportions) and **individual/pair matching** (each control matched to one case). (1.5 m)
3. **Caution**: overmatching can conceal real associations; matched variables cannot themselves be analysed as risk factors. (1 m)`,
      mapId: "epidemiology-m17",
    },
    {
      id: "epidemiology-q18",
      marks: 4,
      text: "Differentiate random and systematic error. Name the common biases of observational studies.",
      answer: `1. **Random error** — chance, scatters both ways, reduces precision, cured by a larger sample. (1 m)
2. **Systematic error (bias)** — design/conduct flaw, shifts one direction, reduces validity, cured only by better design. (1 m)
3. **Selection bias** + examples (Berkson's, volunteer, healthy-worker, loss to follow-up). (1 m)
4. **Information bias** — observer, interviewer, recall, instrument. (1 m)`,
      mapId: "epidemiology-m18",
    },
    {
      id: "epidemiology-q19",
      marks: 4,
      text: "Differentiate endemic, epidemic and pandemic disease with one example each.",
      answer: `1. **Endemic** — constant presence at the expected level in an area; goitre in the Himalayan belt. (1.3 m)
2. **Epidemic** — clear excess over normal expectancy; cholera outbreak in a city. (1.3 m)
3. **Pandemic** — epidemic over continents; COVID-19. Bonus: sporadic (isolated cases) and hyperendemic (persistently high level). (1.4 m)

   | Term | Level | Example |
   |---|---|---|
   | Endemic | expected level | goitre belt |
   | Epidemic | excess over expectancy | cholera outbreak |
   | Pandemic | continents | COVID-19 |`,
      mapId: "epidemiology-m19",
    },
    {
      id: "epidemiology-q20",
      marks: 4,
      text: "List the uses of epidemiology with one example for each.",
      answer: `1. Historical study of disease trends (cholera declined with sanitation). (0.5 m)
2. Community diagnosis (leading causes of death in a district). (0.5 m)
3. Natural history of disease (outcome of untreated hepatitis A). (0.5 m)
4. Distribution and mode of transmission (water-borne vs vector-borne). (0.5 m)
5. Identification of risk factors (smoking and lung cancer). (0.5 m)
6. Estimating individual risks and chances (prognosis). (0.5 m)
7. Evaluation of health services (did immunization cut measles incidence?). (0.5 m)
8. Completing the clinical picture (sub-clinical cases, carriers). (0.5 m)`,
      mapId: "epidemiology-m20",
    },
    {
      id: "epidemiology-q21",
      marks: 4,
      text: "Describe the four phases of clinical drug trials.",
      answer: `1. **Phase I** — 20-100 healthy volunteers; safety, pharmacokinetics, tolerated dose. (1 m)
2. **Phase II** — 100-300 patients; does it work? dose-finding, side-effects. (1 m)
3. **Phase III** — 1000-3000+ patients; comparison with standard care; basis of registration. (1 m)
4. **Phase IV** — post-marketing surveillance; rare adverse effects; pharmacovigilance. (1 m)`,
      mapId: "epidemiology-m21",
    },
    {
      id: "epidemiology-q22",
      marks: 2,
      text: "Define epidemiology.",
      answer: `Epidemiology is "the study of the distribution and determinants of health-related states or events in specified populations, and the application of this study to the control of health problems" (J.M. Last). It studies populations, not individuals.`,
      mapId: "epidemiology-m22",
    },
    {
      id: "epidemiology-q23",
      marks: 2,
      text: "Define odds ratio.",
      answer: `The odds ratio is the ratio of the odds of exposure among cases to the odds of exposure among controls, calculated as ad/bc from the 2x2 table; OR = 1 no association, > 1 risk factor, < 1 protective factor.`,
      mapId: "epidemiology-m23",
    },
    {
      id: "epidemiology-q24",
      marks: 2,
      text: "Define cohort and name the types of cohort studies.",
      answer: `A cohort is a group of people sharing a common exposure or experience in a defined period, followed over time for disease occurrence. Types: prospective (concurrent), retrospective (historical) and ambidirectional.`,
      mapId: "epidemiology-m24",
    },
    {
      id: "epidemiology-q25",
      marks: 2,
      text: "Define randomized controlled trial.",
      answer: `An experimental study in which eligible subjects are randomly allocated to an intervention group and a control group, and outcomes are compared after follow-up — the gold standard for judging efficacy, since randomization balances known and unknown confounders.`,
      mapId: "epidemiology-m25",
    },
    {
      id: "epidemiology-q26",
      marks: 2,
      text: "Define sporadic, endemic, hyperendemic, epidemic and pandemic.",
      answer: `Sporadic — occasional, irregular, isolated cases. Endemic — constant presence at the expected level in an area. Hyperendemic — persistently high level. Epidemic — occurrence clearly in excess of normal expectancy. Pandemic — epidemic over a very large area crossing countries (COVID-19).`,
      mapId: "epidemiology-m26",
    },
    {
      id: "epidemiology-q27",
      marks: 2,
      text: "Write the formulas of attack rate and secondary attack rate.",
      answer: `Attack rate = (number of cases during the outbreak / population at risk) x 100. Secondary attack rate = (cases among contacts of primary cases within the accepted period / total number of susceptible contacts) x 100 — the denominator excludes the primary case and immune persons.`,
      mapId: "epidemiology-m27",
    },
    {
      id: "epidemiology-q28",
      marks: 2,
      text: "Define confounding with one example.",
      answer: `Confounding is the distortion of a measured association by a third variable independently linked to both the exposure and the outcome. Example: coffee appears linked to pancreatic cancer because smokers (the true cause) drink more coffee.`,
      mapId: "epidemiology-m28",
    },
    {
      id: "epidemiology-q29",
      marks: 6,
      text: "Differentiate field (preventive) trials from community trials with examples.",
      answer: `1. **Both are experimental studies** — the investigator allocates the intervention; the difference is the UNIT of allocation. (1 m)
2. **Field (preventive) trial**: healthy people; randomization at INDIVIDUAL level; evaluates prophylactic agents — vaccines, chemoprophylaxis; example: the 1954 Salk polio vaccine field trial on several hundred thousand US schoolchildren. (2 m)
3. **Community trial**: whole communities (villages, schools, districts) randomized as clusters; evaluates programme-level interventions where individual assignment is impossible — water fluoridation, health-education campaigns, insecticide spraying. (2 m)
4. **Mini-table**: unit of allocation (individual vs group), outcome measures (infection/disease vs programme indices), need for cluster-adjusted analysis, cost and logistics. (1 m)

   | | Field trial | Community trial |
   |---|---|---|
   | Unit | individual | community (cluster) |
   | Subjects | healthy people | whole populations |
   | Example | Salk polio, 1954 | fluoridation |
   | Analysis | standard | cluster-adjusted |`,
      mapId: "epidemiology-m29",
    },
    {
      id: "epidemiology-q30",
      marks: 4,
      text: "What is an epidemic curve? Describe its types and uses in outbreak investigation.",
      answer: `1. **Definition**: a graph plotting cases (y-axis) against time of onset (x-axis) during an epidemic. (1 m)
2. **Types** (draw the shapes): point-source — single sharp peak within one incubation period (food poisoning); continued common source — prolonged plateau (contaminated water supply); propagated — gradual rise with successive waves one incubation period apart (person-to-person, e.g., measles). (1.5 m)
3. **Uses**: guesses the incubation period and probable exposure time; separates point-source from propagated spread; defines the window for control measures and follow-up surveillance. (1.5 m)`,
      mapId: "epidemiology-m30",
    },
  ],

  // ───────────────────────────── MAPS ─────────────────────────────
  maps: [
    {
      id: "epidemiology-m01",
      qId: "epidemiology-q01",
      title: "Case-Control vs Cohort",
      marks: 10,
      tree: `CASE-CONTROL vs COHORT (10M)
├── 1. Definitions (2 lines each)
│   ├── case-control: select on DISEASE, look back at exposure
│   └── cohort: select on EXPOSURE, follow forward for disease
├── 2. Comparison table (the scoring engine)
│   ├── direction: effect → cause vs cause → effect
│   ├── starting point: cases (diseased) vs exposed healthy
│   ├── measures: OR only vs incidence + RR + AR
│   ├── analysis: matching/adjustment vs complete follow-up
│   ├── sample size: small vs large
│   ├── duration: weeks vs years
│   ├── time/cost: quick and cheap vs long and costly
│   ├── best for: rare disease + many exposures vs
│   │   rare exposure + many outcomes
│   ├── temporality: unclear vs established
│   ├── follow-up: none vs essential (attrition risk)
│   ├── chief biases: recall + control selection vs
│   │   loss to follow-up
│   └── ethics: safe vs exposing harm unethical
├── 3. Merits/demerits — 2 bullets each design
├── 4. Choice for rare disease: case-control
│   └── few cases needed, quick, cheap
└── 5. Close: OR ≈ RR only when disease is rare`,
      strategy: "~9 min. The 10-row table is the scoring engine; underline the OR and RR formulas beside it.",
    },
    {
      id: "epidemiology-m02",
      qId: "epidemiology-q02",
      title: "Randomized Controlled Trial",
      marks: 10,
      tree: `RANDOMIZED CONTROLLED TRIAL (10M)
├── 1. Experimental epidemiology + RCT definition
│   └── investigator ALLOCATES exposure; gold standard
├── 2. Protocol (written): aims, eligibility, sample size/
│   power, endpoints, ethics clearance
│   └── inclusion/exclusion criteria fixed first
├── 3. Populations
│   ├── reference (target) population
│   └── experimental (study) population = actual sample
├── 4. Randomization (the heart)
│   ├── chance allocation → trial vs control arm
│   ├── balances known + unknown confounders
│   └── types: simple, stratified, systematic, cluster
├── 5. Manipulation: intervention vs placebo/standard
├── 6. Follow-up: equal duration, minimize drop-outs,
│   intention-to-treat
├── 7. Assessment: positive + negative benefits, blind
└── 8. Blinding table: single/double/triple
    └── purpose: prevent observer + placebo bias`,
      strategy: "~9 min. Number the 7 protocol steps; draw the blinding table; quote intention-to-treat.",
    },
    {
      id: "epidemiology-m03",
      qId: "epidemiology-q03",
      title: "Descriptive Epidemiology",
      marks: 10,
      tree: `DESCRIPTIVE EPIDEMIOLOGY (10M)
├── 1. Definition: first phase; person-place-time;
│   ends in hypothesis; does NOT test causes
├── 2. Define the population (denominator: census, lists)
├── 3. Define the disease (explicit case definition)
├── 4. Describe by TIME
│   ├── short-term: point-source / continued / propagated
│   ├── periodic: seasonal (measles in winter)
│   └── secular: rising diabetes in India
├── 5. Describe by PLACE
│   └── clustering; spot map (John Snow, 1854)
├── 6. Describe by PERSON
│   └── age, sex, occupation, class, lifestyle
├── 7. Measure disease: incidence, prevalence, mortality
│   └── via case series, surveys, surveillance, records
├── 8. Compare with known indices (district vs national)
└── 9. Hypothesis: 5 elements (population, cause, outcome,
    dose-response, time-response) + one example`,
      strategy: "~9 min. Use TIME-PLACE-PERSON as three bold sub-heads; end with the 5-element hypothesis.",
    },
    {
      id: "epidemiology-m04",
      qId: "epidemiology-q04",
      title: "Measures of Disease Frequency",
      marks: 10,
      tree: `MEASURES OF DISEASE FREQUENCY (10M)
├── 1. Incidence
│   ├── definition: NEW cases in defined population/period
│   ├── formula + worked example (600/2 lakh → 3/1000/yr)
│   └── person-time: incidence density (per person-years)
│       — units: per 1000 PER YEAR
├── 2. Prevalence
│   ├── ALL cases (old + new) in the population
│   ├── point (photograph) vs period (film) + formulas
│   ├── period ≈ point + incident cases in the period
│   └── factors raising/lowering prevalence
├── 3. Relation P ≈ I x D
│   ├── numerical: 2/1000/yr x 5 yrs → 10/1000
│   └── scenario table (cure shortens D; treatment prolongs)
├── 4. Outbreak rates
│   ├── attack rate: cases/population at risk x 100 (30%)
│   ├── SAR: susceptible-contact denominator; family → 50%
│   └── CFR: deaths/cases x 100 (rabies ~100%, cholera <1%)
└── 5. Close: incidence → etiology; prevalence → planning`,
      strategy: "~9 min. Box each formula with one worked number; the P = I x D table fetches the extra marks.",
    },
    {
      id: "epidemiology-m05",
      qId: "epidemiology-q05",
      title: "Investigation of an Epidemic",
      marks: 10,
      tree: `INVESTIGATION OF AN EPIDEMIC (10M)
├── 1. Define epidemic (excess over expectancy)
├── 2. Verify diagnosis: clinical + laboratory
├── 3. Confirm epidemic: compare with past expectancy
├── 4. Define population at risk (denominator)
├── 5. Search all cases: line-listing, case definition
│   └── apply the SAME case definition to every worker
├── 6. Descriptive epidemiology
│   ├── time → epidemic curve (single peak = point-source)
│   ├── place → spot map
│   └── person → age/sex/occupation
├── 7. Formulate hypothesis (source, vehicle, transmission)
├── 8. Test hypothesis
│   ├── retrospective cohort of feast attendees
│   └── food-specific attack rates + OR (55% vs 15%,
│       OR ≈ 6.9 → salad is the vehicle)
├── 9. Ecological factors: kitchen, water, food handlers
├── 10. Control in PARALLEL: discard food, treat/isolate,
│   ORS, notify authorities
└── 11. Report + follow-up surveillance`,
      strategy: "~9 min. Number the steps; work the salad OR inline; stress that control runs in parallel.",
    },
    {
      id: "epidemiology-m06",
      qId: "epidemiology-q06",
      title: "Incidence vs Prevalence",
      marks: 6,
      tree: `INCIDENCE vs PREVALENCE (6M)
├── 1. Incidence: NEW cases / population at risk x 1000
│   └── example: 600/2 lakh → 3/1000/year
├── 2. Prevalence: ALL cases / population x 1000
│   └── point (photograph) vs period (film)
├── 3. Table
│   ├── new vs old + new cases
│   ├── acute vs chronic burden
│   ├── etiology/risk vs planning/manpower
│   ├── unaffected vs affected by duration
│   └── counts EVENTS vs counts PEOPLE
└── 4. P ≈ I x D: 2/1000/yr x 5 yrs → 10/1000`,
      strategy: "~4 min. Definitions, one mini-table, one numerical.",
    },
    {
      id: "epidemiology-m07",
      qId: "epidemiology-q07",
      title: "Odds Ratio",
      marks: 6,
      tree: `ODDS RATIO (6M)
├── 1. Definition: odds of exposure, cases vs controls
├── 2. 2x2 table (draw it)
│   ├── exposed a / not exposed c among CASES
│   └── exposed b / not exposed d among CONTROLS
├── 3. Formula: OR = ad/bc
│   └── write the formula BEFORE substituting
├── 4. Worked example
│   └── (60 x 180)/(30 x 120) = 3.0
└── 5. Interpretation
    ├── OR = 1 none; > 1 risk; < 1 protective
    └── rare disease → OR ≈ RR`,
      strategy: "~4 min. Draw the 2x2 first, then the formula, then the example.",
    },
    {
      id: "epidemiology-m08",
      qId: "epidemiology-q08",
      title: "Relative & Attributable Risk",
      marks: 6,
      tree: `RELATIVE & ATTRIBUTABLE RISK (6M)
├── 1. RR = incidence(exposed) / incidence(unexposed)
│   └── 1 none; > 1 risk (x times); < 1 protective
├── 2. AR = incidence(exposed) − incidence(unexposed)
│   ├── AR% = AR / incidence(exposed) x 100
│   └── PAR adds how COMMON the exposure is
├── 3. Worked example (smoking-bronchitis)
│   ├── 8% vs 2% → RR = 4
│   ├── AR = 6 per 100
│   └── AR% = 75%
└── 4. Meaning: RR = strength; AR = preventable burden`,
      strategy: "~4 min. Two formulas + the smoking-bronchitis worked example.",
    },
    {
      id: "epidemiology-m09",
      qId: "epidemiology-q09",
      title: "Secondary Attack Rate",
      marks: 6,
      tree: `SECONDARY ATTACK RATE (6M)
├── 1. Definition + formula
│   └── cases among contacts / susceptible contacts x 100
├── 2. Primary case = first case in; secondary case =
│   within shortest-longest incubation period
├── 3. Denominator: only SUSCEPTIBLE contacts
│   └── exclude primary cases and immune members
├── 4. Worked family example
│   └── 6 members, 1 primary, 1 immune, 4 susceptible,
│       2 secondary → SAR = 2/4 x 100 = 50%
└── 5. Uses: infectivity; closed communities; isolation policy`,
      strategy: "~4 min. Stress the susceptible-contact denominator; show the family sum.",
    },
    {
      id: "epidemiology-m10",
      qId: "epidemiology-q10",
      title: "Randomization & Blinding",
      marks: 6,
      tree: `RANDOMIZATION & BLINDING (6M)
├── 1. Randomization = allocation by CHANCE alone
│   └── balances known + unknown factors; kills allocation bias
├── 2. Types
│   ├── simple: coin toss / random numbers
│   ├── stratified: within prognostic strata (age, stage)
│   ├── systematic: every nth (beware periodicity)
│   └── cluster: villages/schools randomized as groups
├── 3. Blinding table
│   ├── single: participant unaware
│   ├── double: participant + investigator
│   └── triple: + analyst/monitor
└── 4. Purpose: prevent observer + placebo bias;
    open trial only when blinding impossible`,
      strategy: "~4 min. Two mini-lists; add the 'blinding is not randomization' one-liner.",
    },
    {
      id: "epidemiology-m11",
      qId: "epidemiology-q11",
      title: "Confounding & Its Control",
      marks: 6,
      tree: `CONFOUNDING (6M)
├── 1. Definition: third variable tied to BOTH exposure
│   and outcome, not on the causal pathway
├── 2. Example: coffee-pancreatic cancer via smoking
│   ├── can exaggerate, mask or reverse association
│   └── test: adjusting shifts OR by >10-20%
├── 3. Design-stage control
│   ├── randomization (known + unknown)
│   ├── restriction (narrow entry criteria)
│   └── matching (age/sex paired controls)
└── 4. Analysis-stage control
    ├── stratification (Mantel-Haenszel pooling)
    ├── standardization (age-adjusted rates)
    └── multivariate regression`,
      strategy: "~4 min. Definition + example, then the design-stage vs analysis-stage split.",
    },
    {
      id: "epidemiology-m12",
      qId: "epidemiology-q12",
      title: "Hill's Viewpoints",
      marks: 6,
      tree: `HILL'S VIEWPOINTS (6M)
├── 1. Association types: spurious / indirect / direct
├── 2. Hill's nine (Bradford Hill, 1965)
│   ├── strength (large RR/OR)
│   ├── consistency (repeated everywhere)
│   ├── specificity (one cause-one effect; weakest)
│   ├── temporality (exposure first; ESSENTIAL)
│   ├── biological gradient (dose-response)
│   ├── plausibility + coherence
│   ├── experimental evidence + analogy
│   └── (list all nine; explain any five)
└── 3. Close: no single criterion proves causation;
    weigh all, temporality mandatory`,
      strategy: "~4 min. List all nine, explain any five with examples.",
    },
    {
      id: "epidemiology-m13",
      qId: "epidemiology-q13",
      title: "Cross-Sectional Study",
      marks: 6,
      tree: `CROSS-SECTIONAL STUDY (6M)
├── 1. Definition: exposure + outcome measured together,
│   one point in time ("snapshot")
├── 2. Measures PREVALENCE
│   ├── example: NFHS-type survey of adult diabetes
│   └── the first step of any community survey
├── 3. Merits
│   ├── quick, cheap, no follow-up
│   └── many outcomes; planning data
└── 4. Demerits
    ├── no temporality (chicken-and-egg)
    ├── no incidence
    └── unsuitable for rare disease; survivor bias`,
      strategy: "~4 min. Definition, prevalence, 3 merits vs 3 demerits.",
    },
    {
      id: "epidemiology-m14",
      qId: "epidemiology-q14",
      title: "Case Fatality Rate",
      marks: 6,
      tree: `CASE FATALITY RATE (6M)
├── 1. CFR = deaths from disease / total cases x 100
│   ├── "kills 1 in x patients"
│   └── index of severity/virulence
├── 2. Worked example
│   ├── 300 cholera cases, 15 deaths → CFR 5%
│   ├── rabies ~100%; treated cholera <1%
│   └── CFR falls as therapy improves
├── 3. CFR vs proportional mortality rate
│   ├── denominator: total cases vs ALL deaths
│   └── PMR depends on other causes; CFR does not
└── 4. Uses: virulence + treatment quality indicator
    └── CFR falls with better therapy`,
      strategy: "~4 min. Formula + worked number + CFR vs PMR mini-table.",
    },
    {
      id: "epidemiology-m15",
      qId: "epidemiology-q15",
      title: "Worked OR Numerical",
      marks: 4,
      tree: `WORKED OR NUMERICAL (4M)
├── 2x2: cases 90 (60 chewers a, 30 non c)
│   └── controls 240 (80 chewers b, 160 non d)
├── OR = ad/bc = (60 x 160)/(30 x 80)
│   ├── = 9600/2400 = 4.0
│   └── write the formula first; box the answer
└── Interpretation: chewers have 4x odds of oral
    cancer — strong positive association`,
      strategy: "~2.5 min. Show the 2x2, substitute, state the interpretation.",
    },
    {
      id: "epidemiology-m16",
      qId: "epidemiology-q16",
      title: "Ecological Fallacy",
      marks: 4,
      tree: `ECOLOGICAL FALLACY (4M)
├── 1. Ecological/correlational study = GROUP level
│   └── exposure + outcome compared across countries/
│       districts, not individuals
├── 2. The fallacy
│   └── wrongly inferring an individual's risk from
│       group averages
└── 3. Example: countries with higher meat sales report
    more colon cancer — individual eater not proven`,
      strategy: "~2.5 min. Definition + one country-level example.",
    },
    {
      id: "epidemiology-m17",
      qId: "epidemiology-q17",
      title: "Matching",
      marks: 4,
      tree: `MATCHING (4M)
├── 1. Definition: controls forced to resemble cases
│   for known confounders (age, sex, class)
├── 2. Types
│   ├── frequency matching (group-wise proportions)
│   ├── individual/pair matching (1 control : 1 case)
│   └── usually age, sex, social class
└── 3. Caution: overmatching hides real associations;
    matched variables cannot be analysed further`,
      strategy: "~2.5 min. Two types + the overmatching caution.",
    },
    {
      id: "epidemiology-m18",
      qId: "epidemiology-q18",
      title: "Errors & Biases",
      marks: 4,
      tree: `ERRORS & BIASES (4M)
├── 1. Random error: chance, both directions, precision
│   └── cured by a larger sample
├── 2. Systematic error: one direction, validity
│   └── cured only by better design
├── 3. Selection bias: Berkson, volunteer,
│   healthy-worker, loss to follow-up
└── 4. Information bias: observer, interviewer,
    recall, instrument`,
      strategy: "~2.5 min. Two error types + two bias families with examples.",
    },
    {
      id: "epidemiology-m19",
      qId: "epidemiology-q19",
      title: "Endemic vs Epidemic vs Pandemic",
      marks: 4,
      tree: `ENDEMIC vs EPIDEMIC vs PANDEMIC (4M)
├── endemic: constant at expected level
│   ├── goitre, Himalayan belt
│   └── endemic ≠ rare; it means EXPECTED
├── epidemic: clear excess over expectancy
│   └── cholera outbreak
├── pandemic: crosses countries/continents
│   └── COVID-19, 1918 influenza
└── bonus: sporadic (isolated), hyperendemic (persistently high)`,
      strategy: "~2.5 min. Three definitions + examples; bonus terms in one line.",
    },
    {
      id: "epidemiology-m20",
      qId: "epidemiology-q20",
      title: "Uses of Epidemiology",
      marks: 4,
      tree: `USES OF EPIDEMIOLOGY (4M)
├── 1. historical disease trends
├── 2. community diagnosis
├── 3. natural history
├── 4. distribution + transmission
├── 5. risk factor identification
├── 6. individual chances (prognosis)
├── 7. evaluation of health services
└── 8. completing the clinical picture`,
      strategy: "~2.5 min. Eight uses, half a line each with one example.",
    },
    {
      id: "epidemiology-m21",
      qId: "epidemiology-q21",
      title: "Phases of Clinical Trials",
      marks: 4,
      tree: `PHASES OF CLINICAL TRIALS (4M)
├── Phase I: 20-100 healthy volunteers — safety,
│   pharmacokinetics, tolerated dose
├── Phase II: 100-300 patients — efficacy, dose-finding
├── Phase III: 1000-3000+ — vs standard care;
│   registration basis
└── Phase IV: post-marketing surveillance — rare ADRs`,
      strategy: "~2.5 min. Four rows: subjects, question, size.",
    },
    {
      id: "epidemiology-m22",
      qId: "epidemiology-q22",
      title: "Define Epidemiology",
      marks: 2,
      tree: `DEFINE EPIDEMIOLOGY (2M)
├── J.M. Last definition (quote verbatim)
│   ├── distribution + determinants + specified
│   │   populations + application to control
│   └── (Dictionary of Epidemiology)
└── studies POPULATIONS, not individuals`,
      strategy: "~1 min. Quote the definition exactly.",
    },
    {
      id: "epidemiology-m23",
      qId: "epidemiology-q23",
      title: "Define Odds Ratio",
      marks: 2,
      tree: `DEFINE ODDS RATIO (2M)
├── odds of exposure among cases vs controls
│   └── measured in case-control studies
├── formula: OR = ad/bc (2x2 table)
├── OR = 1 none; > 1 risk; < 1 protective
└── rare disease → OR approximates RR`,
      strategy: "~45 sec.",
    },
    {
      id: "epidemiology-m24",
      qId: "epidemiology-q24",
      title: "Define Cohort",
      marks: 2,
      tree: `DEFINE COHORT (2M)
├── group sharing common exposure/experience,
│   followed over time for disease
├── best suited for RARE exposures
└── types: prospective, retrospective,
    ambidirectional`,
      strategy: "~45 sec.",
    },
    {
      id: "epidemiology-m25",
      qId: "epidemiology-q25",
      title: "Define RCT",
      marks: 2,
      tree: `DEFINE RCT (2M)
├── experimental study; random allocation to
│   intervention vs control arm
├── follow-up → outcome comparison
├── allocation by CHANCE, not choice
└── gold standard (randomization balances
    known + unknown confounders)`,
      strategy: "~1 min.",
    },
    {
      id: "epidemiology-m26",
      qId: "epidemiology-q26",
      title: "Epidemic Definitions",
      marks: 2,
      tree: `EPIDEMIC DEFINITIONS (2M)
├── sporadic: occasional isolated cases
├── endemic: constant at expected level
├── hyperendemic: persistently high level
├── outbreak: epidemic in a small localized area
├── epidemic: excess over normal expectancy
└── pandemic: crosses countries (COVID-19)`,
      strategy: "~1 min. Five one-liners.",
    },
    {
      id: "epidemiology-m27",
      qId: "epidemiology-q27",
      title: "Attack Rate Formulas",
      marks: 2,
      tree: `ATTACK RATE FORMULAS (2M)
├── AR = cases during outbreak /
│   population at risk x 100
├── used in short outbreaks only
├── SAR = cases among contacts of primary cases
│   / total susceptible contacts x 100
└── denominator note: exclude primary + immune`,
      strategy: "~45 sec. Write both formulas; flag the SAR denominator.",
    },
    {
      id: "epidemiology-m28",
      qId: "epidemiology-q28",
      title: "Define Confounding",
      marks: 2,
      tree: `DEFINE CONFOUNDING (2M)
├── third variable independently linked to BOTH
│   exposure and outcome (not on causal pathway)
├── distorts: exaggerates, masks or reverses
├── detect: adjusting shifts OR by >10-20%
└── example: coffee-pancreatic cancer via smoking`,
      strategy: "~45 sec.",
    },
    {
      id: "epidemiology-m29",
      qId: "epidemiology-q29",
      title: "Field vs Community Trials",
      marks: 6,
      tree: `FIELD vs COMMUNITY TRIALS (6M)
├── 1. Field (preventive) trial
│   ├── healthy individuals
│   ├── randomization at INDIVIDUAL level
│   └── example: Salk polio vaccine trial, 1954
├── 2. Community trial
│   ├── assignment of WHOLE communities (cluster)
│   └── examples: fluoridation, health education
├── 3. Table: unit | outcome | analysis | cost
│   └── community data need cluster-adjusted analysis
└── 4. Close: both experimental; feasibility decides`,
      strategy: "~4 min. Two definitions with examples, then the 4-row table.",
    },
    {
      id: "epidemiology-m30",
      qId: "epidemiology-q30",
      title: "Epidemic Curve",
      marks: 4,
      tree: `EPIDEMIC CURVE (4M)
├── 1. Definition: cases (y) vs time of onset (x)
├── 2. Types (draw the shapes)
│   ├── point source: single sharp peak
│   ├── continued source: prolonged plateau
│   ├── propagated: successive waves
│   └── y-axis = cases, x-axis = time
└── 3. Uses: incubation guess; source vs spread;
    control + surveillance window`,
      strategy: "~2.5 min. Sketch the three curve shapes — free marks.",
    },
  ],

  // ───────────────────────────── MCQs ─────────────────────────────
  mcqs: [
    {
      id: "epidemiology-c01",
      q: "In a case-control study of hot-beverage consumption and oesophageal cancer, 90 of 150 cases and 60 of 300 controls were exposed. The odds ratio is:",
      options: ["0.25", "1.5", "6.0", "3.0"],
      answer: 2,
      expl: "OR = ad/bc = (90 x 240)/(60 x 60) = 6.0. The tempting distractor 1.5 is the odds of exposure among cases alone (90/60), not the cross-product ratio; 0.25 inverts the association.",
      kind: "numerical",
    },
    {
      id: "epidemiology-c02",
      q: "The incidence of chronic bronchitis is 20% in exposed and 5% in unexposed workers. Relative risk and attributable risk are:",
      options: ["RR 4, AR 15%", "RR 15, AR 4%", "RR 4, AR 5%", "RR 0.25, AR 15%"],
      answer: 0,
      expl: "RR = 20/5 = 4 and AR = 20 − 5 = 15%. Distractor D reverses the exposure ratio (unexposed/exposed); distractor B swaps RR and AR.",
      kind: "numerical",
    },
    {
      id: "epidemiology-c03",
      q: "Of 240 students who ate the midday meal, 48 developed diarrhoea within 24 hours. The attack rate is:",
      options: ["5%", "20%", "48%", "80%"],
      answer: 1,
      expl: "Attack rate = 48/240 x 100 = 20%. Option C forgets the denominator (cases as percent of nothing); option D is the proportion UNAFFECTED (192/240).",
      kind: "numerical",
    },
    {
      id: "epidemiology-c04",
      q: "A household of 7: one member develops measles (primary case); of the remaining 6, 3 are already immune; 2 of the 3 susceptible contacts develop measles within 2 weeks. The secondary attack rate is:",
      options: ["29%", "33%", "50%", "67%"],
      answer: 3,
      expl: "SAR = secondary cases / susceptible contacts = 2/3 = 67%. Distractor 33% (2/6) wrongly uses ALL contacts including the immune; 29% (2/7) wrongly includes the primary case in the denominator.",
      kind: "numerical",
    },
    {
      id: "epidemiology-c05",
      q: "A district of 4,00,000 population has 12,000 known diabetics. The point prevalence of diabetes is:",
      options: ["3%", "12%", "0.3%", "33%"],
      answer: 0,
      expl: "Prevalence = 12,000/4,00,000 x 100 = 3% (30 per 1000). Option B ignores the denominator; option C slips a decimal (that would be 1,200 cases).",
      kind: "numerical",
    },
    {
      id: "epidemiology-c06",
      q: "Five new cases of tuberculosis occur during 2,500 person-years of observation. The incidence density is:",
      options: ["2 per 1000 person-years", "0.2 per 1000 person-years", "5 per 1000 person-years", "2,500 person-years"],
      answer: 0,
      expl: "Incidence density = 5/2,500 x 1000 = 2 per 1000 person-years. Option C confuses the case count with the rate; option D is the denominator, not a rate.",
      kind: "numerical",
    },
    {
      id: "epidemiology-c07",
      q: "In an outbreak there were 300 cholera cases and 15 deaths. The case fatality rate is:",
      options: ["0.5%", "5%", "15%", "50%"],
      answer: 1,
      expl: "CFR = 15/300 x 100 = 5%. Option A slips a decimal; 15% is just the absolute death count misplaced; PMR would need ALL deaths as denominator, not cases.",
      kind: "numerical",
    },
    {
      id: "epidemiology-c08",
      q: "Incidence of lung cancer is 30 per 1000 in smokers and 5 per 1000 in non-smokers. The attributable risk PERCENT is:",
      options: ["25 per 1000", "6", "83.3%", "500%"],
      answer: 2,
      expl: "AR = 25 per 1000 and AR% = 25/30 x 100 = 83.3%. Option A gives the absolute AR, not the percent; option B is the relative risk (30/5).",
      kind: "numerical",
    },
    {
      id: "epidemiology-c09",
      q: "The definition of epidemiology by J.M. Last includes all EXCEPT:",
      options: ["Distribution of health-related events", "Determinants of health-related states", "Specified populations", "Diagnosis and treatment of the individual patient"],
      answer: 3,
      expl: "Last's definition is population-based and applied — distribution, determinants, specified populations and application to control. Individual diagnosis/treatment is clinical medicine, not epidemiology.",
      kind: "theory",
    },
    {
      id: "epidemiology-c10",
      q: "Epidemiology differs from clinical medicine chiefly because it studies:",
      options: ["Individual patients", "Populations", "Laboratory animals", "Hospital records only"],
      answer: 1,
      expl: "'Specified populations' is part of the definition — the unit of study is the group. The clinical method deals with the individual patient.",
      kind: "theory",
    },
    {
      id: "epidemiology-c11",
      q: "If incidence remains constant but the average duration of disease increases, prevalence will:",
      options: ["Fall", "Rise", "Remain unchanged", "Become zero"],
      answer: 1,
      expl: "P ≈ I x D — with I constant and D rising, P rises (e.g., treatment prolonging survival in chronic disease). Option A reverses the arithmetic.",
      kind: "theory",
    },
    {
      id: "epidemiology-c12",
      q: "A cross-sectional study primarily measures:",
      options: ["Incidence", "Prevalence", "Relative risk", "Attributable risk"],
      answer: 1,
      expl: "The snapshot design counts existing (old + new) cases at one point — prevalence. Incidence needs follow-up over time; RR needs cohort data.",
      kind: "theory",
    },
    {
      id: "epidemiology-c13",
      q: "Drawing conclusions about individuals from group-level (ecological) data is called:",
      options: ["Berkson bias", "Ecological fallacy", "Recall bias", "Hawthorne effect"],
      answer: 1,
      expl: "Ecological fallacy = group averages misapplied to individuals. Berkson is a selection bias; recall is an information bias; Hawthorne is behaviour change under observation.",
      kind: "theory",
    },
    {
      id: "epidemiology-c14",
      q: "Which is NOT one of Hill's viewpoints of causal association?",
      options: ["Temporality", "Biological gradient", "Reversibility", "Analogy"],
      answer: 2,
      expl: "Hill's nine: strength, consistency, specificity, temporality, biological gradient, plausibility, coherence, experimental evidence, analogy. Reversibility is not on the list (experimental evidence is).",
      kind: "theory",
    },
    {
      id: "epidemiology-c15",
      q: "The only ESSENTIAL criterion for causation among Hill's viewpoints is:",
      options: ["Specificity", "Strength", "Temporality", "Plausibility"],
      answer: 2,
      expl: "Exposure must precede disease — temporality is mandatory. The rest are supportive and none is individually decisive; specificity is actually the weakest.",
      kind: "theory",
    },
    {
      id: "epidemiology-c16",
      q: "In a double-blind trial, who is unaware of the allocation?",
      options: ["Only the participant", "Participant and investigator", "Investigator and analyst only", "Nobody — allocation is public"],
      answer: 1,
      expl: "Double blind conceals allocation from participant + investigator; the triple blind adds the data analyst/monitor.",
      kind: "theory",
    },
    {
      id: "epidemiology-c17",
      q: "A trial comparing a new drug with standard treatment in about 2,000 patients, powered to support registration, is:",
      options: ["Phase I", "Phase II", "Phase III", "Phase IV"],
      answer: 2,
      expl: "Phase III = large-scale comparative efficacy (roughly 1000-3000+ patients) and the basis of approval. Phase IV is post-marketing surveillance.",
      kind: "theory",
    },
    {
      id: "epidemiology-c18",
      q: "The PRIMARY purpose of randomization in an RCT is to:",
      options: ["Make the sample larger", "Balance known and unknown confounders between arms", "Reduce the cost of the trial", "Satisfy the ethics committee"],
      answer: 1,
      expl: "Chance allocation equalizes prognostic factors, known and unknown. Sample size is fixed by power calculation, not by randomization.",
      kind: "theory",
    },
    {
      id: "epidemiology-c19",
      q: "Alcohol appears to cause lung cancer, but the association disappears after accounting for smoking (drinkers smoke more). Smoking is acting as a:",
      options: ["Effect modifier", "Confounder", "Mediator on the causal pathway", "Dose-response marker"],
      answer: 1,
      expl: "A third variable linked to both exposure and outcome that distorts the association = confounder. A mediator lies ON the causal pathway, which smoking does not here.",
      kind: "theory",
    },
    {
      id: "epidemiology-c20",
      q: "Matching in case-control studies is done to control:",
      options: ["Random error", "Recall bias", "Confounding by known factors like age and sex", "Loss to follow-up"],
      answer: 2,
      expl: "Matching forces controls to resemble cases for known confounders. It cannot fix random error (needs sample size), recall bias (memory) or attrition (cohort problem).",
      kind: "theory",
    },
    {
      id: "epidemiology-c21",
      q: "An epidemic curve with a single sharp peak within one incubation period suggests:",
      options: ["Propagated epidemic", "Point (common) source epidemic", "Endemic level", "Secular trend"],
      answer: 1,
      expl: "Simultaneous exposure to one source gives one sharp peak; propagated spread shows a gradual rise with successive waves separated by incubation periods.",
      kind: "theory",
    },
    {
      id: "epidemiology-c22",
      q: "The denominator of secondary attack rate is:",
      options: ["Total household members", "All contacts including the primary case", "Susceptible contacts only", "Total population of the village"],
      answer: 2,
      expl: "SAR excludes the primary case(s) and immune persons — only susceptible contacts are at risk. Including them underestimates the rate.",
      kind: "theory",
    },
    {
      id: "epidemiology-c23",
      q: "Recall bias is most characteristic of:",
      options: ["Cohort studies", "Case-control studies", "Randomized trials", "Ecological studies"],
      answer: 1,
      expl: "In case-control studies disease has already occurred, so cases dig their memory harder for causes; cohort studies record exposure before disease, avoiding this.",
      kind: "theory",
    },
    {
      id: "epidemiology-c24",
      q: "A cohort study is the design of choice when:",
      options: ["The disease is rare", "The exposure is rare", "Quick results are needed", "The budget is small"],
      answer: 1,
      expl: "Cohorts excel for RARE exposures — you deliberately assemble the exposed group. Rare diseases suit case-control; quick and cheap describes case-control, not cohort.",
      kind: "theory",
    },
    {
      id: "epidemiology-c25",
      q: "Among 500 unvaccinated children 50 got measles (10%); among 500 vaccinated children 5 got measles (1%). Vaccine efficacy is:",
      options: ["9%", "10%", "90%", "99%"],
      answer: 2,
      expl: "VE = (AR unvaccinated − AR vaccinated) / AR unvaccinated x 100 = (10 − 1)/10 x 100 = 90%. The distractor 9% is the absolute difference (AR), not the percent; 99% is the proportion of vaccinated children who stayed well.",
      kind: "numerical",
    },
    {
      id: "epidemiology-c26",
      q: "An ambidirectional cohort study combines:",
      options: ["Two cohorts studied twice", "Retrospective records plus prospective follow-up", "Cohort and trial designs", "Cases and controls in one cohort"],
      answer: 1,
      expl: "Ambidirectional = historical records supply the PAST exposure/outcomes and follow-up extends into the FUTURE (e.g., occupational cohorts). The other options describe paired designs or mixed designs, not ambidirectional.",
      kind: "theory",
    },
    {
      id: "epidemiology-c27",
      q: "Intention-to-treat analysis means:",
      options: ["Analysing only those who completed the full drug course", "Analysing every randomized subject in the arm to which he/she was allocated", "Giving both arms the same treatment", "Stopping the trial early when benefit appears"],
      answer: 1,
      expl: "ITT preserves the gains of randomization — drop-outs and non-compliers stay in their original arm. Analysing only completers destroys arm comparability and inflates apparent benefit.",
      kind: "theory",
    },
    {
      id: "epidemiology-c28",
      q: "The prevalence of a disease is 10 per 1000 and its average duration is 5 years. The approximate incidence is:",
      options: ["0.5 per 1000 per year", "2 per 1000 per year", "5 per 1000 per year", "50 per 1000 per year"],
      answer: 1,
      expl: "P ≈ I x D, so I = P/D = 10/5 = 2 per 1000 per year. Option C multiplies instead of dividing; option A divides by the wrong quantity.",
      kind: "numerical",
    },
  ],

  // ───────────────────────────── VIVA ─────────────────────────────
  viva: [
    {
      id: "epidemiology-v01",
      q: "Define epidemiology (J.M. Last).",
      points: ["Study of the distribution and determinants of health-related states or events", "In specified populations", "Application of this study to the control of health problems", "Studies populations, not individuals"],
      tag: "viva",
    },
    {
      id: "epidemiology-v02",
      q: "State the aims of epidemiology.",
      points: ["Describe the distribution and magnitude of disease in populations", "Identify etiological factors (risk factors)", "Provide data for planning, implementation and evaluation of services", "(Beaglehole and Bonita, quoted by K Park)"],
      tag: "viva",
    },
    {
      id: "epidemiology-v03",
      q: "List the uses of epidemiology (any five).",
      points: ["Historical study of disease trends", "Community diagnosis", "Natural history of disease", "Distribution and mode of transmission", "Identification of risk factors; individual chances", "Evaluation of health services; completing the clinical picture"],
      tag: "viva",
    },
    {
      id: "epidemiology-v04",
      q: "EXERCISE: In a case-control study of smoking and lung cancer, 70 of 100 cases are smokers; 40 of 200 controls are smokers. Compute and interpret the odds ratio.",
      points: ["2x2: a = 70, c = 30 (cases); b = 40, d = 160 (controls)", "OR = ad/bc = (70 x 160)/(30 x 40) = 11200/1200 = 9.3", "Smokers have about 9 times the odds of lung cancer — strong positive association", "If the disease is rare, OR approximates RR"],
      tag: "exercise",
    },
    {
      id: "epidemiology-v05",
      q: "EXERCISE: In 20 families of 6 members each, one primary case of hepatitis occurred per family; 24 further cases appeared among the susceptible contacts within the incubation window (80 susceptible contacts in all). Compute the secondary attack rate.",
      points: ["Primary cases = 20 (excluded from the denominator)", "Susceptible contacts = 20 x 4 = 80 (one primary + one immune member excluded per family)", "Secondary cases = 24", "SAR = 24/80 x 100 = 30%"],
      tag: "exercise",
    },
    {
      id: "epidemiology-v06",
      q: "EXERCISE: At a wedding, 100 of 200 guests who ate the ice-cream developed gastroenteritis; 10 of 100 guests who did not eat it also fell ill. Compute the attack rates and the relative risk.",
      points: ["AR (eaters) = 100/200 x 100 = 50%", "AR (non-eaters) = 10/100 x 100 = 10%", "RR = 50/10 = 5 — ice-cream eaters have 5 times the risk", "RR far above 1 plus a single-peak curve strongly implicates the ice-cream"],
      tag: "exercise",
    },
    {
      id: "epidemiology-v07",
      q: "Give the hierarchy of epidemiological study designs by strength of evidence.",
      points: ["Descriptive < cross-sectional < case-control < cohort < randomized controlled trial", "Descriptive generates hypotheses; analytical tests them", "Experimental studies allocate the exposure — strongest causal evidence", "Systematic reviews/meta-analyses sit above single studies"],
      tag: "viva",
    },
    {
      id: "epidemiology-v08",
      q: "Differentiate incidence and prevalence.",
      points: ["Incidence = NEW cases per population at risk per unit time", "Prevalence = ALL existing cases (old + new)", "P ≈ I x D", "Incidence for etiology/risk; prevalence for planning"],
      tag: "viva",
    },
    {
      id: "epidemiology-v09",
      q: "Name the common biases with one example each.",
      points: ["Selection: Berkson (hospital) bias, volunteer bias, healthy-worker effect", "Information: recall bias — cases remember exposure better", "Interviewer/observer bias — probing or measuring cases differently", "Loss to follow-up (attrition) in cohort studies"],
      tag: "viva",
    },
    {
      id: "epidemiology-v10",
      q: "State Hill's viewpoints of causal association.",
      points: ["Strength, consistency, specificity", "Temporality (the essential one), biological gradient", "Plausibility, coherence", "Experimental evidence, analogy"],
      tag: "viva",
    },
    {
      id: "epidemiology-v11",
      q: "Define cohort study; name its types and main risk measures.",
      points: ["Exposed + unexposed groups followed forward for disease incidence", "Types: prospective, retrospective (historical), ambidirectional", "RR = incidence(exposed) / incidence(unexposed)", "AR = difference in incidence; AR% = preventable fraction in the exposed"],
      tag: "viva",
    },
    {
      id: "epidemiology-v12",
      q: "Define sporadic, endemic, hyperendemic, epidemic and pandemic.",
      points: ["Sporadic: occasional, irregular, isolated cases", "Endemic: constant presence at the expected level in an area", "Hyperendemic: persistently high level", "Epidemic: clearly in excess of normal expectancy", "Pandemic: very large area, crossing countries (COVID-19)"],
      tag: "viva",
    },
    {
      id: "epidemiology-v13",
      q: "What is confounding and how is it controlled?",
      points: ["Third variable linked to both exposure and outcome, not on the causal pathway", "Example: smoking confounds the coffee-pancreatic cancer link", "Design stage: randomization, restriction, matching", "Analysis stage: stratification, standardization, multivariate regression"],
      tag: "viva",
    },
    {
      id: "epidemiology-v14",
      q: "Name the types of randomization and the levels of blinding.",
      points: ["Simple (coin toss/random numbers)", "Stratified (within prognostic strata)", "Systematic (every nth — beware periodicity)", "Cluster (villages/schools as the unit)", "Blinding: single, double, triple — prevents observer and placebo bias"],
      tag: "viva",
    },
  ],
};




