import type { Topic } from "./types";

/**
 * Topic 4 — Immunization
 * Sources: K Park 27e Ch. 6 (****), MoHFW Immunization Handbook / National
 * Immunization Schedule (**), AEFI Surveillance & Response Operational
 * Guidelines (**), IAPSM TB 3e (***), Golden Pages of PSM (practicals) (**)
 *
 * Schedule facts evolve (PCV 2+1, fIPV 3 doses, HPV roll-out) — wherever the
 * schedule changed recently the text says "verify current card".
 */
export const immunization: Topic = {
  id: "immunization",
  num: 4,
  title: "Immunization",
  short: "Immunization",
  section: "B",
  icon: "Syringe",
  intro:
    "Immunization is the single most cost-effective public health intervention — it protects the individual and, at high coverage, the whole community (herd immunity). This topic covers vaccine science (active vs passive, live vs killed), India's National Immunization Schedule, the programme machinery (UIP, Mission Indradhanush, cold chain, eVIN), AEFI surveillance with anaphylaxis management, and the practical-corner calculations (coverage, dropout, wastage, vaccine efficacy) that dominate vivas.",
  refs: [
    "K Park 27e, Ch. 6 — Immunization ****",
    "IAPSM TB 3e ***",
    "National Immunization Schedule / Immunization Handbook, MoHFW (latest) **",
    "AEFI Surveillance & Response Operational Guidelines, MoHFW **",
    "Golden Pages of PSM (Practicals) **",
  ],

  // ───────────────────────────── THEORY ─────────────────────────────
  theory: [
    {
      id: "immunization-t01",
      title: "Vaccination — History, Active and Passive Immunization",
      body: `**Vaccination** = deliberate administration of an antigen (vaccine or toxoid) to induce active immunity against a disease. **Edward Jenner (1796)** inoculated a boy with cowpox material and protected him against smallpox — the word vaccination comes from *vacca* (cow). Louis Pasteur attenuated the rabies virus (1885) and generalized the term to all immunizing preparations. The greatest triumph of vaccination: **smallpox eradicated (WHO certified 1980)**.

#### Landmarks worth quoting
- **Variolation** (deliberate smallpox inoculation of scab material) was practised in India and Asia for centuries before Jenner — high risk, but the ancestor of vaccination.
- **1796** — Jenner's cowpox experiment; **1885** — Pasteur's attenuated rabies vaccine; the attenuation concept later gave **BCG** (Calmette and Guerin, avian-adapted bovine bacillus, first used 1921).
- **1974** — WHO global **EPI** (Expanded Programme on Immunization); **1978** — EPI in India; **1985-86** — **UIP**.
- **1980** — smallpox eradicated; **2014** — India certified polio-free; **2015** — maternal and neonatal tetanus eliminated (MNTE).

#### How active immunization works
The vaccine antigen is taken up by antigen-presenting cells, presented to **T-lymphocytes**, which help **B-lymphocytes** produce specific antibody (humoral immunity) and also generate cytotoxic responses (cell-mediated immunity). Crucially, **memory B and T cells** persist — so a later natural exposure is met by a rapid, amplified secondary response. Toxoids work identically against the **toxin** rather than the organism (anti-TT antibody neutralizes tetanospasmin).

#### Active immunization (features)
- Agent given: **antigen** (killed, live attenuated, toxoid, subunit, recombinant).
- Onset: **slow** (days to weeks — primary response).
- Duration: **long** (years to lifelong); **memory** develops.
- Dose number: primary series ± **boosters**.
- Produces both **humoral and cell-mediated** immunity.
- Examples: all vaccines and toxoids — TT, BCG, MR, IPV, hepatitis B.

#### Passive immunization (features)
**Preformed antibodies** are transferred to the person. Protection is **immediate** but **short-lived** (weeks to months); the recipient produces no antibody of their own and **no memory** develops — re-exposure needs re-dosing.

| Basis | Active immunization | Passive immunization |
|---|---|---|
| Agent given | Antigen (vaccine/toxoid) | Preformed antibody (serum/immunoglobulin) |
| Onset | Slow (days-weeks) | Immediate |
| Duration | Long (years-lifelong) | Short (weeks-months) |
| Dose number | Primary series + boosters | Usually a single dose |
| Cell-mediated immunity | Induced | Absent |
| Booster response/memory | Yes | None |
| Main use | Routine prophylaxis | Post-exposure, treatment, immunodeficiency |
| Classic example | **TT (toxoid)**, BCG | **Anti-snake venom serum**, ATS, hepatitis-B IG |

#### Sources of passive immunity
- **Animal (heterologous) sera** — horse origin: anti-snake venom serum, diphtheria antitoxin, ATS. Risk of **serum sickness** and **anaphylaxis**; skin sensitivity testing historically advised.
- **Human (homologous) immunoglobulins** — hepatitis-B IG, rabies immunoglobulin, varicella-zoster IG, measles IG, normal human immunoglobulin — safer, shorter supply.

#### Indications for passive immunization
1. **Post-exposure prophylaxis**: rabies immunoglobulin (with vaccine); hepatitis-B IG for needle-stick injury or the newborn of an HBsAg-positive mother; measles IG for susceptible/immunodeficient contacts.
2. **Treatment of established disease**: anti-snake venom serum, diphtheria antitoxin.
3. **Immunodeficient persons** who cannot mount active responses, or **outbreak control** in unimmunized contacts.
4. When the active vaccine is **contraindicated or unavailable** (e.g., live vaccines in pregnancy).

#### Combined (simultaneous) active + passive
Some situations need both — the antibody gives immediate cover while the vaccine builds memory: **rabies** (immunoglobulin + cell-culture vaccine at different sites), **hepatitis-B IG + birth-dose vaccine** for babies of HBsAg-positive mothers, **tetanus-prone wounds** (TIG + Td/TT). Give them at **different injection sites**; never mix in the same syringe.

#### Vaccine failure (two kinds — good viva line)
- **Primary failure**: no seroconversion despite valid doses (rare; storage lapse, immunodeficiency, wrong route).
- **Secondary failure**: seroconversion occurred but immunity waned (pertussis, typhoid Vi) — **boosters** address this.

> Exam pearl: TT versus anti-snake venom serum is the classic contrast pair — toxoid (antigen, slow, durable, safe) versus horse serum (antibody, instant, brief, hypersensitivity risk).`,
    },
    {
      id: "immunization-t02",
      title: "Herd Immunity and Community Protection",
      body: `**Herd immunity** = "the resistance of a group or community to the spread of an infectious disease resulting from a large proportion of the group being immune" (K Park). When enough people are immune, transmission chains are broken and **even non-immune persons are protected** — neonates too young for vaccination, the immunodeficient, and vaccine failures.

#### The threshold concept
The herd immunity threshold (HIT) is set by the **basic reproduction number (R0)** — the average number of secondary cases produced by one case in a fully susceptible population:

**HIT = 1 − 1/R0** (the fraction of the population that must be immune)

Worked example: if R0 = 6 (polio), HIT = 1 − 1/6 = 5/6 ≈ **83%** — below this level each case generates more than one new case and incidence rises. If R0 = 15 (measles), 1 − 1/15 ≈ **93%** — which is why measles demands near-universal coverage.

| Disease | R0 (approx) | Threshold | Practical target |
|---|---|---|---|
| Measles | 12-18 | ~92-94% | **≥95% coverage** (MR campaign) |
| Pertussis | 12-17 | ~92-94% | Very high routine coverage |
| Polio | 5-7 | ~80-86% | High routine + campaigns |
| Smallpox (historical) | 5-7 | ~80% | Eradicated 1980 |
| Influenza | 1.5-3 | ~33-67% | Risk-group vaccination |

#### Why ≥95% matters for measles
Measles is among the **most transmissible** human viruses. Even at ~90% coverage, pockets of susceptible children persist and outbreaks still occur — hence the **95% target** in MR campaigns and district micro-planning, and why a single missed pocket can reignite transmission.

#### Crude vs ecological herd immunity
- **Crude herd immunity**: the proportion immune as measured by serology or coverage estimates.
- **Ecological herd immunity**: actual interruption of transmission — incidence falls among susceptibles too. Programmes aim for the ecological state; it is the conceptual basis of **elimination** (zero indigenous transmission in an area) and **eradication** (globally zero — smallpox).

#### Community protection in numbers
- Measles vaccination averted an estimated ~60 million deaths globally between 2000 and 2023 (WHO estimates) — the standard quote for "community protection of immunization".
- Polio: wild types 2 and 3 are globally gone; wild type 1 persists in endemic pockets (Pakistan, Afghanistan) — a live demonstration of how transmission stops only when susceptible pockets are closed.
- The unvaccinated minority is protected **only if** the immune majority surrounds them — hence the focus on **pockets and micro-plans** (Mission Indradhanush).

#### Caveats
- **Herd immunity does NOT apply to tetanus** — tetanus spores come from soil, not person-to-person spread; every individual must be immunized.
- **Coverage is not immunity**: vaccines are not 100% effective, and malnutrition may blunt the response; a fully covered but unvaccinated-in-spirit community still has susceptibles.
- Immunization coverage doubles as a **utilization indicator** of health services (health indicators chapter) — coverage surveys (30-cluster) measure it where records are weak.`,
    },
    {
      id: "immunization-t03",
      title: "Vaccine Classification — Master Table and Live vs Killed",
      body: `A **vaccine** is an immunobiological substance that induces active immunity. The exam-favoured classification is by the **nature of the antigen**:

#### Master classification table

| Type | Principle | Examples (**bold** = under UIP) |
|---|---|---|
| **Live attenuated** | Weakened organism replicates mildly, mimicking natural infection | **BCG, OPV, measles/MR, rotavirus, JE (SA 14-14-2)**; yellow fever 17D, varicella, oral typhoid Ty21a, intranasal influenza |
| **Killed / inactivated** | Whole organism, cannot replicate | **IPV, DTwP** (killed pertussis bacilli + toxoids); hepatitis A, rabies (cell culture), injectable influenza |
| **Toxoids** | Exotoxin detoxified (formaldehyde) | **TT, DT** |
| **Subunit / conjugate** | Purified antigen; polysaccharide conjugated to a carrier protein for infant response | **Hib (PRP-conjugate), PCV**; PPSV23 (polysaccharide), typhoid Vi polysaccharide, typhoid conjugate (TCV) |
| **Recombinant (DNA technology)** | Antigen gene expressed in yeast/cells | **Hepatitis B (HBsAg)**, HPV (L1 protein) |
| **mRNA** | Messenger RNA makes host cells produce the antigen | COVID-19 vaccines (BNT162b2, mRNA-1273) |

#### Live vs killed — the classic comparison table

| Feature | Live attenuated | Killed / inactivated |
|---|---|---|
| Dose number | Usually **single dose** (exceptions: OPV, rotavirus multi-dose) | **Multiple doses** (2-3) + boosters |
| Onset of immunity | After brief replication, fairly quick | Slower; needs repeated doses |
| Duration | **Long-lasting** (years-lifelong) | Shorter; boosters essential |
| Route | Often natural (oral, intranasal, ID, SC) | Usually injectable (IM) |
| Storage | Strict cold chain; OPV −15 to −25 C | Mostly +2 to +8 C |
| Adjuvant | Not required | Often required (aluminium salts) |
| Live-live interference | Yes — space live parenteral vaccines ~4 weeks | None |
| Immunodeficiency / pregnancy | **Contraindicated** (BCG, MR, varicella, yellow fever; OPV caution) | **Generally safe** (IPV, rabies, injectable influenza) |
| Adverse events | Mild disease-like illness; reversion risk (VAPP) | Mostly local reactions; safer profile |
| Examples | BCG, OPV, MR, rotavirus, JE SA 14-14-2 | IPV, DTwP, hepatitis A, rabies, injectable influenza |

#### UIP vaccines — quick reference (type, dose, route, storage)

| Vaccine | Type | Dose and route | Site | Storage | Open vial policy? |
|---|---|---|---|---|---|
| BCG | Live attenuated | 0.1 mL intradermal | Left upper arm | +2 to +8, dark | No |
| OPV | Live attenuated | 2 drops oral | — | −15 to −25 (higher levels) | Yes |
| Hep-B birth dose | Recombinant | 0.5 mL IM | Anterolateral thigh | +2 to +8 | Yes |
| Pentavalent | Killed + subunit | 0.5 mL IM | Left anterolateral thigh | +2 to +8, never freeze | Yes |
| fIPV | Killed (fractional) | 0.1 mL intradermal | Right upper arm | +2 to +8, never freeze | No |
| Rotavirus | Live attenuated | 5 drops oral | — | +2 to +8, never freeze | No |
| PCV | Conjugate | 0.5 mL IM | Right anterolateral thigh | +2 to +8 | No |
| MR | Live attenuated | 0.5 mL SC | Right upper arm | +2 to +8, dark | No |
| JE (SA 14-14-2) | Live attenuated | 0.5 mL SC | Right upper arm | +2 to +8 | No |
| DPT booster | Killed + toxoids | 0.5 mL IM | Left thigh / upper arm | +2 to +8 | Yes |
| Td | Toxoid | 0.5 mL IM | Upper arm | +2 to +8 | Yes |

#### Newer platforms worth one line each
- **Viral vector** (adenovector COVID vaccines), **DNA** vaccine (ZyCoV-D — first DNA vaccine approved for human use), **mRNA** (BNT162b2, mRNA-1273) — platform identification is a favourite one-liner MCQ.
- **Conjugate vs plain polysaccharide**: conjugation to a carrier protein converts a T-independent (infant-unresponsive) antigen into a T-dependent one — which is why **Hib and PCV work in infants** while plain PPSV23 does not.
- **Why single vs multiple doses**: live organisms replicate, building antigen load internally; killed antigens cannot expand — hence repeated doses and boosters for the killed group.

**Why the classification matters**: it decides the **schedule** (single vs multiple doses), the **cold chain** (OPV freezer vs ILR range), the **safety rules** (no live vaccines in immunodeficiency/pregnancy), and spacing (**live-live interference**, OPV oral excepted).`,
    },
    {
      id: "immunization-t04",
      title: "National Immunization Schedule (India)",
      body: `The **National Immunization Schedule** evolves as vaccines are added or regrouped — **verify against the latest MoHFW immunization card** before quoting in practicals/viva.

#### Age-wise schedule (as per latest MoHFW card)

| Age | Vaccine | Dose | Route and site |
|---|---|---|---|
| **At birth** | BCG | 0.1 mL | Intradermal, **left upper arm** (deltoid insertion) |
| | OPV-0 (within first 15 days; institutional births) | 2 drops | Oral |
| | Hepatitis B birth dose (within 24 h) | 0.5 mL | IM, anterolateral thigh |
| **6 weeks** | OPV-1 | 2 drops | Oral |
| | Pentavalent-1 (DTwP + Hep-B + Hib) | 0.5 mL | IM, **left** anterolateral thigh |
| | fIPV-1 | 0.1 mL | Intradermal, **right** upper arm |
| | Rotavirus-1 | 5 drops | Oral |
| | PCV-1 | 0.5 mL | IM, **right** anterolateral thigh |
| **10 weeks** | OPV-2 | 2 drops | Oral |
| | Pentavalent-2 | 0.5 mL | IM, left anterolateral thigh |
| | fIPV-2 | 0.1 mL | Intradermal, right upper arm |
| | Rotavirus-2 | 5 drops | Oral |
| **14 weeks** | OPV-3 | 2 drops | Oral |
| | Pentavalent-3 | 0.5 mL | IM, left anterolateral thigh |
| | fIPV-3 | 0.1 mL | Intradermal, right upper arm |
| | Rotavirus-3 | 5 drops | Oral |
| | PCV-2 | 0.5 mL | IM, right anterolateral thigh |
| **9-12 months** | MR-1 | 0.5 mL | Subcutaneous, right upper arm |
| | PCV booster | 0.5 mL | IM, anterolateral thigh |
| | JE-1 (endemic districts only) | 0.5 mL | Subcutaneous, right upper arm |
| | Vitamin A (1st dose) | 1 lakh IU | Oral |
| **16-24 months** | MR-2 | 0.5 mL | Subcutaneous, right upper arm |
| | OPV booster | 2 drops | Oral |
| | DPT booster-1 | 0.5 mL | IM, left anterolateral thigh |
| | JE-2 (endemic districts only) | 0.5 mL | Subcutaneous, right upper arm |
| **5-6 years** | DPT booster-2 | 0.5 mL | IM, deltoid/left upper arm |
| **10 years** | Td | 0.5 mL | IM |
| **16 years** | Td | 0.5 mL | IM |
| **Pregnancy** | Td-1 (as early as possible in pregnancy) | 0.5 mL | IM |
| | Td-2 (at least 4 weeks after Td-1) | 0.5 mL | IM |
| | Td booster (if Td/TT received within last 3 years) | 0.5 mL | IM |

#### The route-site map (memorize once — favourite MCQ cluster)
- **Left thigh (IM)**: pentavalent at 6/10/14 weeks; DPT booster-1.
- **Right thigh (IM)**: PCV-1, PCV-2, PCV booster; Hep-B birth dose (anterolateral thigh per card).
- **Right upper arm**: fIPV (intradermal); MR and JE (subcutaneous).
- **Left upper arm (intradermal)**: BCG.
- **Upper arm (IM)**: DPT booster-2, Td.
- **Oral**: OPV (2 drops), rotavirus (5 drops), Vitamin A (1 lakh IU, then 2 lakh IU).

#### Vitamin A prophylaxis schedule (delivered with immunization contacts)

| Dose | Age / contact | Amount |
|---|---|---|
| 1st | 9 months (with MR-1) | 1 lakh IU |
| 2nd | 16-18 months (with DPT booster-1) | 2 lakh IU |
| 3rd-9th | Every 6 months up to 5 years | 2 lakh IU each |

#### Notes
- **Td has replaced TT** nationally (tetanus + diphtheria toxoids); school-age Td at **10 and 16 years**.
- **PCV is now a 2-primary + 1-booster schedule** (older cards had three primary doses); **rotavirus is 3 doses**; **fIPV is 3 fractional intradermal doses** (2017-18 onward). Details have changed across years — always add: "as per latest MoHFW schedule; verify current card".
- **HPV vaccination for girls (9-14 years)** was announced (Union Budget 2024) and may be rolling out — verify current status.
- **BCG dose**: 0.1 mL intradermal; some older handbooks quote 0.05 mL for neonates under 1 month — verify current card.

#### Operational rules for missed doses
- **Minor illness is not a contraindication** — mild fever, cough, cold, diarrhoea: vaccinate at the contact.
- A missed dose is given at the **next session/contact** — the series is **not restarted**; catch-up age limits exist for rotavirus (first dose in early infancy) — verify current card.
- **Simultaneous administration**: several vaccines may be given at separate sites in the same visit — the schedule already pairs them (left thigh penta, right thigh PCV, right arm fIPV).
- **Live parenteral vaccines** (MR, JE) may be given the same day at different sites; if not same day, space about **4 weeks** (live-live interference).
- OPV oral can be given any time alongside injectables — no interference with injectable live vaccines.`,
    },
    {
      id: "immunization-t05",
      title: "UIP, Mission Indradhanush and eVIN",
      body: `#### From EPI to UIP
- **EPI** (Expanded Programme on Immunization) launched in India in **1978** (WHO global EPI 1974).
- **Universal Immunization Programme (UIP)** launched **1985-86** — all districts, vaccines free of cost, initial target at least 85% coverage of infants; today it sits inside RCH/NHM as a core service.
- **Vaccines under UIP now**: BCG, OPV, Hepatitis B (birth dose), pentavalent (DTwP+HepB+Hib), fIPV, rotavirus, PCV, MR, JE (endemic districts), Td (children and pregnancy), plus **Vitamin A prophylaxis** — 11 antigens/prophylaxis through the routine platform.
- **Full immunization** (standard NFHS/MoHFW definition): a child has received **BCG + 3 doses of OPV (excluding OPV-0) + 3 doses of pentavalent/DPT + 1 dose of measles/MR by 12 months of age**. NFHS-5 (2019-21): full immunization about **76%** at 12-23 months.

#### Mission Indradhanush
- Launched **25 December 2014** by MoHFW; goal: **full immunization coverage of more than 90%**.
- Target groups: **children under 2 years and pregnant women** who are unvaccinated/partially vaccinated.
- Strategy: **7-day special rounds**, **high-focus districts** (low coverage, high dropout), **urban slums**, migratory and hard-to-reach populations; **ASHA-led enumeration** and MCP-card based tracking; independent monitoring of every round.

| Initiative | Period | Note |
|---|---|---|
| Mission Indradhanush | From Dec 2014 | Launch; >90% full immunization goal |
| Intensified MI (IMI) | Oct 2017-Jan 2018 | Four accelerated phases |
| IMI 2.0 | 2019-20 | Focus districts + urban |
| IMI 3.0 | Feb-Apr 2021 | COVID-era catch-up |
| IMI 4.0 | 2022 | Continued low-coverage focus |
| IMI 5.0 | Aug-Oct 2023 | Catch-up for children under 5 years; 3 rounds |

- **IMI 5.0** marked the shift to catch-up vaccination of children **under 5 years**; phases and target districts have varied year to year (verify current phase details).

#### eVIN
**Electronic Vaccine Intelligence Network** — a digital platform (launched **2015**, WHO-supported) that tracks **vaccine stocks and cold-chain temperatures in real time** at the last cold-chain point; subsequently upgraded into the **National Cold Chain Management Information System (NCCMIS)**. Benefits: fewer stock-outs, less wastage, supports **FEFO**, strengthens supervision.

#### Supporting measures to quote
- **Pulse polio / National Immunization Days** — supplementary OPV rounds built eradication coverage.
- **MR campaign (2017)** — one-time catch-up campaign targeting ~95% followed by routine MR-1/MR-2.
- **World Immunization Week** (last week of April) — demand generation.
- Milestones: **polio-free certification (2014)**, **MNTE (2015)**; immunization is a core SDG-3 and Immunization Agenda 2030 strategy.`,
    },
    {
      id: "immunization-t06",
      title: "Cold Chain, Equipment and Temperature Rules",
      body: `**Cold chain** = "a system of storing and transporting vaccines at recommended temperatures from the point of manufacture to the point of use", preserving **potency**. Heat damages all vaccines cumulatively (hence VVM); **freezing destroys freeze-sensitive (adsorbed) vaccines**; light damages BCG and measles/MR (store in the coldest part, protected from light).

#### Recommended temperatures

| Vaccine | Storage | Note |
|---|---|---|
| **OPV** | **−15 to −25 C, deep freezer** (state/regional/district) | Can stay +2 to +8 for short periods at lower levels |
| BCG, measles/MR, JE (freeze-dried) | +2 to +8 C (ILR, coldest part) | Protect from light; cool diluent |
| Most liquid vaccines | +2 to +8 C (ILR) | Standard shelf |
| **Freeze-sensitive — never freeze** | +2 to +8 C | DTwP/DT/Td/TT, Hep-B, Hib, pentavalent, IPV, PCV, rotavirus (liquid), influenza, TCV |

#### Cold chain equipment

| Equipment | Temperature | Level and use |
|---|---|---|
| Walk-in cold room | +2 to +8 | State/regional bulk store |
| Deep freezer / walk-in freezer | −15 to −25 | OPV storage, freezing ice-packs |
| **ILR (ice-lined refrigerator)** | +2 to +8 | District/PHC workhorse; holds temperature through power cuts (the lining of frozen ice-packs buffers) |
| Cold box | +2 to +8 (temporary) | Transport between stores; larger capacity |
| **Vaccine carrier** | +2 to +8, **4 conditioned ice-packs** | Session transport (~40 h unopened) |
| Day carrier | +2 to +8, 2 ice-packs | Few vials, single session |

- **Solar direct-drive refrigerators** serve sites with unreliable electricity; **cold chain technicians (CCT)** maintain the equipment, and cold chain handlers are trained at every store.

#### Rules of vaccine storage
- Vaccines tolerate **cold** better than heat: brief warming within limits does limited harm (the VVM decides discard), but **a single freeze can destroy an adsorbed vaccine**.
- Inside the ILR: freeze-dried vaccines (BCG, MR, JE) in the **coldest part**, adsorbed vaccines on the middle shelves, diluents lower/door side — **never in the freezer**; leave space for air circulation; do not overstock.
- **No food or medicines** in vaccine refrigerators; minimize door openings; keep the refrigerator **level and ventilated**.
- **Ice-pack conditioning**: leave frozen packs at room temperature until the ice core slides within (sweating starts) — prevents **freezing of freeze-sensitive vaccines** in carriers.
- **Temperature excursion protocol**: do not discard in panic — **quarantine the vials**, note the VVM stage, inform the cold chain officer/district store; apply the **shake test** to adsorbed vaccines; final discard decision rests with the higher store (verify local SOP).
- **Monitoring**: record ILR/freezer temperature **twice daily** (morning and evening) on the cold-chain chart; digital loggers (fridge-tag) with alarms; check before every session.

#### Why reconstituted vaccines need special care
Freeze-dried vaccines (BCG, measles/MR, JE) contain **no preservative**; once diluent enters, contamination multiplies within hours — hence the **4-hour/session-end discard rule** and the ban on carrying reconstituted vials between sessions.`,
    },
    {
      id: "immunization-t07",
      title: "Shake Test, VVM and Open Vial Policy",
      body: `#### Shake test (for suspected frozen adsorbed vaccines)
Adsorbed vaccines (aluminium-adjuvanted: DTwP, TT/Td, Hep-B, pentavalent, IPV, PCV) look **normal even after freezing** — potency is destroyed silently; the shake test exposes the damage:
1. Take the **suspect vial** and a **never-frozen control** vial of the same vaccine and batch.
2. Freeze the control vial for 24 h to create the reference, then thaw both.
3. Hold both side by side and **shake vigorously**.
4. **Interpretation**: a frozen vaccine forms large flocculent particles that **sediment within 5-10 minutes**; if the suspect vial sediments as fast as (or faster than) the frozen control → **frozen → discard**; if clearly slower → usable.

**Prevention**: never store adsorbed vaccines in the freezer; use conditioned ice-packs; train handlers on the "never freeze" list.

#### Vaccine Vial Monitor (VVM)
A **heat-sensitive square** printed on the label showing **cumulative heat exposure** (it does NOT detect freezing). The inner square darkens against the outer circle through four stages:

| Stage | Inner square vs outer circle | Action |
|---|---|---|
| 1 | Lighter | Use — discard time far off |
| 2 | Equal to outer | **Use and discard** — discard point approaching |
| 3 | Darker | **Discard point reached — discard** |
| 4 | Much darker | Discard |

**Rule**: the vaccine may be used **up to and including stage 2**; **discard when the inner square is darker than the outer circle (stages 3-4)**. Since the VVM misses freezing damage, combine it with the **shake test** for freeze-sensitive vaccines. VVMs let outreach reach remote areas safely — a WHO innovation credited with expanding immunization access.

#### Open Vial Policy (OVP)
An opened multidose **liquid** vial may be reused for up to **28 days**, provided ALL conditions hold:

| Applies (28-day reuse) | Does NOT apply |
|---|---|
| **OPV, DPT, TT/Td, Hepatitis B, Hib/pentavalent** | **BCG, measles/MR, JE, IPV, rotavirus, PCV** (reconstituted or policy-excluded) |

Conditions checklist:
1. Expiry date **not passed**.
2. VVM **not past discard point**.
3. Cold chain (**+2 to +8 C**) maintained throughout.
4. **Aseptic** withdrawal; vial **not submerged in water**; septum intact.
5. **Open only one vial per session**; **mark the date and time of opening** on the vial.

**Reconstituted vaccines**: use within **4 hours or at end of session, whichever is earlier** — never carry over; **discard leftover reconstituted vaccine**. **Diluents**: store at **+2 to +8 C, never freeze** (freezing cracks ampoules); use **only the diluent supplied with that vaccine**; **cool the diluent before reconstitution**; keep reconstituted vials in the vaccine carrier.`,
    },
    {
      id: "immunization-t08",
      title: "Potency, Storage Hierarchy, FEFO and Stock Management",
      body: `**Potency** = the capacity of a vaccine to induce the desired immune response. It is lost by **heat** (cumulative — tracked by VVM), **freezing** (adsorbed vaccines), **light** (BCG, measles/MR) and **expiry**. Potency loss is invisible — a clear vial is not a potent vial; the VVM/shake-test/expiry trio is the field's only guide.

#### Storage hierarchy (who stores how much)

| Level | Equipment | Typical stock held |
|---|---|---|
| State vaccine store | Walk-in cold rooms + deep freezers | ~6 months |
| Regional store | WIC / deep freezer | ~3 months |
| District store | ILR + deep freezer | ~1-2 months |
| PHC / CHC | ILR (+ deep freezer where available) | ~1 month |
| Session site | Vaccine carrier with conditioned ice-packs | 1 day |

(Figures vary between handbook editions — verify against the current MoHFW immunization handbook.)

#### Stock management rules
- **FEFO — First Expiry First Out**: dispatch and use the **earliest-expiry** batch first; prevents expiry wastage (a refinement of simple FIFO).
- **Vaccine stock registers**: record receipts, issues, balance, batch numbers and expiry dates; keep issue registers per store; reconcile physical stock with **eVIN/NCCMIS** entries monthly.
- **Receipt checks**: verify batch numbers, expiry, VVM stage and quantity at every receipt/issue; reject vials already past stage 2.
- **Transport between stores**: only in **cold boxes** with conditioned ice-packs; freeze-sensitive vaccines protected from direct ice contact.
- **Indenting**: order doses using the **multiplication factor** (doses needed x wastage factor — see Practical Corner); review wastage every month.
- **Supervision**: the MO/health supervisor's visit verifies FEFO compliance, register entries, ILR chart, and session logistics.`,
    },
    {
      id: "immunization-t09",
      title: "AEFI — Classification, Surveillance and Anaphylaxis",
      body: `**AEFI (Adverse Event Following Immunization)** — WHO definition: "any untoward medical occurrence which follows immunization, and which does not necessarily have a causal relationship with the usage of the vaccine". The temporal link alone obliges reporting — no proof of causation needed.

#### Serious AEFI
Any AEFI resulting in **death, hospitalization, persistent disability, congenital anomaly/birth defect, or a life-threatening event**, or occurring in a **cluster** (more similar events than expected in time/place). Minor AEFI (fever, local pain/swelling, mild rash) are self-limited; severe events include seizures and anaphylaxis.

#### Five cause categories (with examples)

| Category | Example |
|---|---|
| 1. **Vaccine product-related reaction** | Fever-rash after measles/MR; BCG lymphadenitis; VAPP after OPV |
| 2. **Vaccine quality-defect-related reaction** | Cutter incident (1955) — incompletely inactivated polio vaccine caused paralytic polio |
| 3. **Immunization error-related reaction** (programmatic) | Wrong dose/site/route; subcutaneous BCG → abscess; wrong diluent; reused syringe |
| 4. **Immunization anxiety-related reaction** | Vasovagal syncope, hyperventilation in adolescents |
| 5. **Coincidental event** | Death after OPV that autopsy attributes to congenital heart disease |

#### Reporting and surveillance
- **Serious/severe AEFI: report to the District Immunization Officer within 24 hours** using the AEFI case reporting form; investigation follows (preliminary within 48 h and final within 90 days per operational guidelines — verify timeframes against the latest guidelines).
- **Weekly zero-reporting** from all session sites; review by **District AEFI Committee (DAEFI)** → **State AEFI Committee (SAEFI)** → **National AEFI Committee**.
- **Causality assessment** (WHO methodology) classifies events as: **Consistent causal association** (product-related / immunization error / anxiety), **Inconsistent** (coincidental), **Unclassifiable**, or **Insufficient evidence**.

#### What a serious AEFI triggers (district workflow)
1. **Immediate**: stabilize the child (anaphylaxis protocol); inform the DIO within 24 h with the case reporting form; preserve the vial, batch, diluent, syringe and cold chain records.
2. **Investigation**: preliminary investigation within 48 h — interview family, vaccinator, supervisor; reconstruct storage, reconstitution and injection history.
3. **Review**: the District AEFI Committee (chaired by the district programme officer with paediatrician, physician, epidemiologist, cold chain officer) assesses causality; state and national committees review serious cases.
4. **Feedback and risk communication**: share findings with family and community — rumour management is programme survival (unmanaged AEFI reports collapse coverage).
5. **Cluster** = more similar events than expected in time/place — triggers immediate field investigation.

#### Anaphylaxis management (session-site drill)
1. **Recognize**: rapid onset (minutes), urticaria/flushing, stridor/wheeze, hypotension, collapse. Differentiate from **vasovagal syncope** (pallor, bradycardia, no rash, recovers when lying flat).
2. **Adrenaline 1:1000 IM immediately** — adult **0.5 mg (0.5 mL)**; child **0.01 mg/kg** (max 0.5 mg); deltoid or anterolateral thigh; **repeat after 5-15 minutes** if not improving.
3. **Position**: lie flat with legs elevated; secure airway; give oxygen.
4. **IV fluids**: crystalloid bolus for hypotension.
5. **Adjuncts (after adrenaline)**: antihistamine (e.g., pheniramine), hydrocortisone; salbutamol nebulization for bronchospasm.
6. Monitor and refer; keep an **anaphylaxis kit with adrenaline at every session**; observe recipients ~30 minutes after vaccination.

#### Common AEFI by vaccine

| Vaccine | Typical AEFI |
|---|---|
| BCG | Local ulcer (2-4 weeks, heals by 6-12 weeks), axillary lymphadenitis (too-deep injection), disseminated BCG in immunodeficiency |
| Measles/MR | Fever + measles-like rash 7-10 days after dose; transient thrombocytopenia (rare) |
| DPT | Fever, local swelling; febrile seizure; hypotonic-hyporesponsive episode (HHE); encephalopathy (very rare, whole-cell) |
| OPV | VAPP (vaccine-associated paralytic poliomyelitis, ~1 per 2.7 million first doses, approx); VDPV in under-immunized pockets |
| Rotavirus | Mild loose stools; intussusception (rare, mainly in the first-dose window) |
| Pentavalent | Fever, swelling; rare anaphylaxis/HHE concerns |
| Hepatitis B | Local pain (mainly adults) |

#### Contraindications — the honest short list
- **True contraindications**: anaphylaxis to a previous dose of the same vaccine; symptomatic HIV/immunodeficiency for live vaccines; pregnancy for live vaccines.
- **False contraindications (vaccinate anyway)**: mild fever, cold, cough, diarrhoea, minor illness, malnutrition, family history of adverse events.
- Prematurity/low birth weight: vaccinate at birth per card (BCG may be deferred below ~1.8 kg in some editions — verify current card).`,
    },
    {
      id: "immunization-t10",
      title: "Nutrition and Immunity — the 'Nutritional Immunization Programme'",
      body: `**Nutrition and immunity interact in both directions** — together they form the **malnutrition-infection complex**.

#### How malnutrition impairs immunity
- **Protein-energy malnutrition (PEM)** → thymic atrophy, depressed **cell-mediated immunity** (T-lymphocytes), reduced secretory **IgA**, impaired complement and phagocytosis, reduced antibody affinity. Consequence: **measles is more severe and more fatal**, and **diarrhoea is prolonged/persistent** in malnourished children.
- **Micronutrients**: **vitamin A** (epithelial integrity — the anti-infective vitamin; deficiency after measles → keratomalacia/xerophthalmia), **zinc** (T-cell function; deficiency worsens diarrhoea and pneumonia), **iron** (bactericidal capacity; deficiency impairs it), **iodine** (neurodevelopment).
- **Infection worsens nutrition**: fever catabolism, anorexia, malabsorption, intestinal losses — the classic **diarrhoea-malnutrition vicious cycle**; each episode of diarrhoea sets growth back.
- Hence malnourished children need **earlier, more complete immunization** — and immunized children need **nutrition support**; the two programmes reinforce each other.

#### The syllabus phrase explained
The syllabus phrase **"Nutritional Immunization Programme"** points to this **nutrition-immunity interaction inside the immunization context**. Operationally, India's programme is the **Universal Immunization Programme (UIP)**, which also delivers **Vitamin A prophylaxis** at immunization contacts — the **National Vitamin A Prophylaxis Programme** (operational since 1970) uses the immunization platform as its delivery vehicle:

| Dose | Contact | Amount |
|---|---|---|
| 1st | 9 months (with MR-1) | 1 lakh IU |
| 2nd | 16-18 months (with DPT booster-1) | 2 lakh IU |
| 3rd-9th | Every 6 months up to 5 years | 2 lakh IU each |

- The immunization-plus-nutrition bundle (with **IFA** and **biannual deworming** under RCH; **ICDS/Anganwadi** supplementary nutrition alongside) is what practical examiners refer to.
- **Why it matters in exams**: do not describe "Nutritional Immunization Programme" as a separate vaccine — it is the nutrition-immunity interaction plus Vitamin A delivery through UIP; the full nutrition-programme detail belongs to the nutrition chapter.`,
    },
    {
      id: "immunization-t11",
      title: "Practical Corner — Coverage, Dropout, Wastage and Vaccine Efficacy",
      body: `These four calculations are standard practicals and viva exercises. Learn the formula, one worked example, and the interpretation line.

#### 1. Coverage percentage
**Coverage % = (fully immunized children / target population of surviving infants) x 100**

- Target population = surviving infants (registered live births x survival factor ~0.97, or children listed in the micro-plan).
- Benchmarks: MI goal **>90%** full immunization; **95%** for MR control; NFHS-5 national ~**76%**.

Worked example: a PHC has **200 surviving infants**; **190** are fully immunized by 12 months → 190/200 x 100 = **95%**.

#### 2. Dropout rate
**Dropout % = (number receiving dose-1 − number receiving dose-3) / number receiving dose-1 x 100**

Usual pairs: **BCG → Penta-3** (catch-up failure) and **Penta-1 → Penta-3** (follow-up failure). **Acceptable: below 10%**; above 10% signals poor follow-up (AEFI fear, migration, missed sessions, wrong dates).

Worked example: BCG **120**, Penta-3 **90** → (120 − 90)/120 x 100 = **25% — unacceptable**; action: defaulter tracing, MCP-card review, ASHA home visits.

#### 3. Vaccine wastage and multiplication factor
- **Wastage rate % = (doses issued − doses used) / doses issued x 100**
- **Wastage factor = doses issued / doses used** (= 1/(1 − wastage rate))
- **Multiplication factor**: doses to be issued = **doses needed x wastage factor**

Typical acceptable wastage factors (as per immunization handbook/Golden Pages; **verify current handbook**):

| Vial type | Acceptable wastage factor |
|---|---|
| Monodose vial | ~1.05-1.11 |
| 10-dose vial | ~1.33 |
| 20-dose BCG vial | ~2.0 |

Rate-factor conversion (useful in vivas):

| Wastage rate | Wastage factor |
|---|---|
| 10% | 1.11 |
| 25% | 1.33 |
| 50% | 2.0 |

Worked example: **60 children** need measles vaccine (10-dose vial, factor 1.33) → 60 x 1.33 ≈ **80 doses → 8 vials** (not 6 — ordering by simple vial count guarantees stock-outs). BCG for 60 children: 60 x 2.0 = 120 doses = **6 vials of 20**.

#### 4. Vaccine efficacy (VE)
**VE % = (AR unvaccinated − AR vaccinated) / AR unvaccinated x 100 = (1 − RR) x 100**

Worked 2x2 example:

| Group | Disease + | Disease − | Attack rate |
|---|---|---|---|
| Vaccinated (1000) | 10 | 990 | 1% |
| Unvaccinated (1000) | 60 | 940 | 6% |

RR = 1/6 = 0.167 → **VE = (6 − 1)/6 x 100 = 83.3%** (equivalently (1 − 0.167) x 100).

#### Ordering for a session — the flow
1. Count beneficiaries per session site (micro-plan).
2. Doses needed = beneficiaries x doses per child (e.g., 1 for MR, 1 for BCG).
3. Multiply by the wastage factor → doses to issue.
4. Convert to vials (round up); check expiry and VVM before packing.
5. Pack the vaccine carrier: conditioned ice-packs, vaccines inside, diluents separate, freeze-sensitive vaccines away from direct ice contact.

> Exam pearl: formula → substitution → answer with percent → one-line interpretation (acceptable/unacceptable, effective/not). The interpretation earns the final mark.`,
    },
  ],

  // ───────────────────────────── QUESTIONS ─────────────────────────────
  questions: [
    {
      id: "immunization-q01",
      marks: 10,
      text: "Classify vaccines with examples. Differentiate live attenuated and killed/inactivated vaccines.",
      answer: `1. **Vaccine defined** (immunobiological inducing active immunity) + one-line history: Jenner 1796 (cowpox → smallpox), Pasteur attenuation, smallpox eradicated 1980. (1 m)
2. **Classification master table** (6 types with examples): (3 m)
   1. Live attenuated — BCG, OPV, MR, rotavirus, JE SA 14-14-2, yellow fever, varicella, oral typhoid Ty21a, intranasal influenza.
   2. Killed/inactivated — IPV, DTwP, hepatitis A, rabies (cell culture), injectable influenza.
   3. Toxoids — TT, DT (formaldehyde-detoxified exotoxins).
   4. Subunit/conjugate — Hib (PRP), PCV, PPSV23, typhoid Vi, typhoid conjugate (TCV).
   5. Recombinant — hepatitis B (yeast HBsAg), HPV (L1).
   6. mRNA — COVID-19 (BNT162b2, mRNA-1273).
3. **Live vs killed comparison table** (draw 9 rows): doses (single vs multiple + boosters); onset (quick after replication vs slower); duration (years-lifelong vs shorter); route (oral/ID/SC/intranasal vs injectable IM); storage (strict; OPV −15 to −25 vs +2 to +8); adjuvant (not needed vs aluminium); interference (live-live 4-week spacing vs none); immunodeficiency/pregnancy (contraindicated vs safe); examples (BCG/OPV/MR vs IPV/rabies/hepatitis A). (4.5 m)
4. **Applications**: live vaccines suit campaigns and gut immunity (OPV, MR); killed/toxoids safe for immunodeficient and pregnant women; conjugates protect infants where plain polysaccharides fail. (1 m)
5. Close: classification fixes schedule, cold chain and safety rules. (0.5 m)`,
      mapId: "immunization-m01",
      tag: "classic LAQ",
    },
    {
      id: "immunization-q02",
      marks: 10,
      text: "Describe the National Immunization Schedule (India) for infants, children and pregnant women with doses, routes and sites.",
      answer: `1. **Opening**: UIP 1985-86; schedule evolves — quote "as per latest MoHFW card; verify current card". (0.5 m)
2. **Birth**: BCG 0.1 mL intradermal left upper arm; OPV-0 within first 15 days (institutional births, 2 drops oral); Hep-B birth dose 0.5 mL IM within 24 h (anterolateral thigh). (1.5 m)
3. **6 weeks**: OPV-1 (2 drops oral); pentavalent-1 0.5 mL IM left anterolateral thigh; fIPV-1 0.1 mL intradermal right upper arm; rotavirus-1 5 drops oral; PCV-1 0.5 mL IM right anterolateral thigh. (1.5 m)
4. **10 weeks**: OPV-2, pentavalent-2, fIPV-2, rotavirus-2 (no PCV at 10 weeks in the 2+1 schedule). (0.75 m)
5. **14 weeks**: OPV-3, pentavalent-3, fIPV-3, rotavirus-3, PCV-2. (0.75 m)
6. **9-12 months**: MR-1 0.5 mL SC right upper arm; PCV booster; JE-1 (endemic districts, SC); Vitamin A 1st dose 1 lakh IU oral. (1.25 m)
7. **16-24 months**: MR-2; OPV booster (2 drops); DPT booster-1 0.5 mL IM left thigh; JE-2 (endemic districts). (1.25 m)
8. **School ages**: DPT booster-2 at 5-6 years; Td 0.5 mL IM at 10 and 16 years. (1 m)
9. **Pregnancy**: Td-1 as early as possible; Td-2 at least 4 weeks after Td-1; Td booster if Td/TT received within last 3 years. (1 m)
10. **Notes**: PCV 2+1; rotavirus 3 doses; fIPV 3 fractional doses; HPV for girls announced 2024 — verify current card; Vitamin A total 9 doses. (0.5 m)`,
      mapId: "immunization-m02",
      tag: "guaranteed LAQ",
    },
    {
      id: "immunization-q03",
      marks: 10,
      text: "Define cold chain. Describe cold chain equipment and temperature requirements, the shake test and the vaccine vial monitor.",
      answer: `1. **Definition**: cold chain = system of storing/transporting vaccines at recommended temperatures from manufacturer to point of use; potency lost by heat (cumulative), freezing (adsorbed vaccines), light (BCG/MR). (1.5 m)
2. **Temperature requirements table**: OPV −15 to −25 C deep freezer; most vaccines +2 to +8 C in ILR; freeze-sensitive never frozen — DTwP/DT/Td/TT, Hep-B, Hib, pentavalent, IPV, PCV, rotavirus, influenza; freeze-dried (BCG, MR, JE) in coldest part, protect from light. (2 m)
3. **Equipment table**: walk-in cold room (state/regional); walk-in freezer/deep freezer (−15 to −25 C; OPV + ice-packs); ILR (district/PHC workhorse, +2 to +8 C, buffers power cuts); cold box (store-to-store transport); vaccine carrier (session, 4 conditioned ice-packs, ~40 h unopened); day carrier (single session). (2.5 m)
4. **Monitoring**: twice-daily temperature chart; fridge-tag/digital loggers with alarms; **ice-pack conditioning** until ice slides (prevents freezing in carriers); excursion protocol (quarantine, VVM check, inform district). (1 m)
5. **Shake test**: numbered steps (suspect vial + never-frozen control; freeze control 24 h; thaw; shake side by side); interpretation — fast flocculent sedimentation within 5-10 min = frozen = discard; slower = usable. (1.5 m)
6. **VVM**: heat-sensitive square; 4 stages as inner square darkens; use up to and including stage 2; discard at 3-4; detects heat not freezing — pair with shake test. (1 m)
7. Close: open vial policy (28-day list OPV/DPT/TT/Hep-B/Hib) + diluent rules (+2 to +8, never frozen, cool before reconstitution, 4-hour rule for reconstituted vaccines). (0.5 m)`,
      mapId: "immunization-m03",
      tag: "classic LAQ",
    },
    {
      id: "immunization-q04",
      marks: 10,
      text: "Define AEFI. Classify AEFI, describe the surveillance system, and discuss the management of anaphylaxis following immunization.",
      answer: `1. **AEFI definition** (WHO quote — untoward medical occurrence following immunization; causation not required). (1 m)
2. **Serious AEFI**: death, hospitalization, persistent disability, congenital anomaly, life-threatening event, cluster; minor (fever, pain, swelling) vs severe (seizure, anaphylaxis). (1.5 m)
3. **Five cause categories** with one example each: vaccine product-related (measles fever-rash, VAPP); vaccine quality defect (Cutter incident 1955); immunization error (subcutaneous BCG abscess, wrong diluent); immunization anxiety (vasovagal syncope); coincidental. (3 m)
4. **Surveillance**: serious AEFI to District Immunization Officer within 24 h (case reporting form); investigation (preliminary 48 h); DAEFI → SAEFI → National AEFI Committee; weekly zero reporting; causality classes (consistent product/error/anxiety; inconsistent coincidental; unclassifiable; insufficient evidence) — verify timeframes in latest guidelines. (2 m)
5. **Anaphylaxis**: recognize (urticaria, stridor, wheeze, hypotension vs vasovagal syncope); adrenaline 1:1000 — adult 0.5 mg IM, child 0.01 mg/kg (max 0.5 mg), repeat after 5-15 min; lie flat, legs elevated; oxygen; IV crystalloid; adjuncts (antihistamine, hydrocortisone, salbutamol); anaphylaxis kit at every session; observe 30 min. (2 m)
6. **Common AEFI table**: BCG ulcer/lymphadenitis; MR fever-rash day 7-10; DPT fever/febrile seizure/HHE; OPV VAPP; rotavirus intussusception; Hep-B local pain. (0.5 m)`,
      mapId: "immunization-m04",
    },
    {
      id: "immunization-q05",
      marks: 10,
      text: "Describe the Universal Immunization Programme and Mission Indranush with its intensification phases.",
      answer: `1. **EPI 1978 → UIP 1985-86**: all districts, free vaccines; UIP inside RCH/NHM as a core service. (1.5 m)
2. **UIP vaccines today** (11): BCG, OPV, Hep-B birth dose, pentavalent, fIPV, rotavirus, PCV, MR, JE (endemic districts), Td, Vitamin A prophylaxis. (1.5 m)
3. **Full immunization definition**: BCG + 3 OPV (excluding OPV-0) + 3 pentavalent + 1 MR by 12 months; NFHS-5 (2019-21) ~76% at 12-23 months. (1.5 m)
4. **Mission Indradhanush**: launched 25 December 2014; goal >90% full immunization; children under 2 y + pregnant women; 7-day special rounds; high-focus districts, urban slums, migratory populations; ASHA enumeration. (2 m)
5. **Intensification phases**: IMI 2017-18 (4 accelerated phases); IMI 2.0 (2019-20); IMI 3.0 (Feb-Apr 2021); IMI 4.0 (2022); IMI 5.0 (Aug-Oct 2023) — catch-up for children under 5 years, 3 rounds. (1.5 m)
6. **eVIN/NCCMIS**: real-time vaccine stock and temperature tracking; fewer stock-outs; supports FEFO. (1 m)
7. **Milestones/close**: polio-free 2014; MNTE 2015; MR campaign 2017; SDG-3 / Immunization Agenda 2030. (1 m)`,
      mapId: "immunization-m05",
    },
    {
      id: "immunization-q06",
      marks: 6,
      text: "Differentiate active and passive immunization. Indicate the uses of passive immunization.",
      answer: `1. **Definitions**: active — antigen (vaccine/toxoid) given; the body produces its own antibodies + cell-mediated immunity. Passive — preformed antibodies transferred. (1.5 m)
2. **Differences table** (7 rows): agent (antigen vs antibody); onset (days-weeks vs immediate); duration (years-lifelong vs weeks-months); dose number (primary + boosters vs single); CMI (induced vs absent); memory/booster response (yes vs none); examples (TT, BCG vs anti-snake venom serum, ATS, hepatitis-B IG). (3 m)
3. **Indications of passive immunization**: post-exposure prophylaxis (rabies immunoglobulin; hepatitis-B IG after needle-stick or for newborn of HBsAg-positive mother; measles IG for contacts); immunodeficient persons; treatment of established disease (anti-snake venom, diphtheria antitoxin); when the active vaccine is contraindicated/unavailable. (1.5 m)`,
      mapId: "immunization-m06",
    },
    {
      id: "immunization-q07",
      marks: 6,
      text: "Define herd immunity. Explain the threshold concept and its application to measles control.",
      answer: `1. **Definition** (K Park quote) + mechanism: immune barrier reduces effective contacts; protects neonates, immunodeficient persons and vaccine failures. (1.5 m)
2. **Threshold formula**: HIT = 1 − 1/R0; worked example R0 = 6 → 1 − 1/6 ≈ 83%; table — measles R0 12-18 → ~92-94% (target ≥95%); polio 5-7 → ~80-86%; influenza 1.5-3 → 33-67%. (2.5 m)
3. **Measles needs ≥95%**: most transmissible human viruses; outbreaks even at ~90% coverage; MR campaign target 95% with district micro-plans. (1 m)
4. **Limits/applications**: not applicable to tetanus (soil spores, no person-to-person spread); coverage ≠ immunity (efficacy, malnutrition); basis of elimination/eradication strategy (smallpox, polio, MR). (1 m)`,
      mapId: "immunization-m07",
    },
    {
      id: "immunization-q08",
      marks: 6,
      text: "Write a note on the open vial policy.",
      answer: `1. **Concept**: opened multidose liquid vials may be reused up to **28 days** — reduces wastage, makes outreach sessions feasible. (1 m)
2. **Applies to**: OPV, DPT, TT/Td, Hepatitis B, Hib/pentavalent (liquid multidose vaccines). (1 m)
3. **Conditions checklist**: expiry date not passed; VVM not past discard point; cold chain +2 to +8 maintained; aseptic withdrawal; vial not submerged in water; septum intact; **open only one vial per session; mark date and time of opening**. (2 m)
4. **Not applicable**: BCG, measles/MR, JE (reconstituted — no preservative), IPV, rotavirus, PCV (policy-excluded); reconstituted vaccines used within **4 hours** or end of session — never carry over. (1.5 m)
5. **Impact**: wastage ↓ (supports the 1.33/2.0 factors), more sessions per vial. (0.5 m)`,
      mapId: "immunization-m08",
      tag: "repeated short note",
    },
    {
      id: "immunization-q09",
      marks: 6,
      text: "Which vaccines are freeze-sensitive? Describe the shake test.",
      answer: `1. **Freeze-sensitive list**: DTwP/DT/Td/TT, Hep-B, Hib, pentavalent, IPV, PCV, rotavirus (liquid), influenza — freezing aggregates the aluminium adjuvant; potency destroyed though the vial looks normal. (2 m)
2. **Storage rules**: +2 to +8 C only; never in the freezer; **conditioned ice-packs** (ice slides before packing); avoid direct contact with ice in carriers. (1 m)
3. **Shake test steps**: 1) suspect vial + never-frozen control of the same vaccine/batch; 2) freeze the control 24 h to create the reference; 3) thaw both; 4) shake side by side and compare sedimentation. (2 m)
4. **Interpretation**: suspect sediments as fast as/faster than the control (large flocculent particles, 5-10 min) = frozen = discard; clearly slower = usable. Combine with the VVM (which misses freezing). (1 m)`,
      mapId: "immunization-m09",
    },
    {
      id: "immunization-q10",
      marks: 6,
      text: "Write a note on BCG vaccine.",
      answer: `1. **Vaccine**: live attenuated Mycobacterium bovis (Danish 1331 strain in India); freeze-dried powder + diluent; 20-dose vial. (1 m)
2. **Dose/route/site**: 0.1 mL intradermal (Mantoux technique, bevel up), left upper arm at deltoid insertion; storage +2 to +8 C, protect from light; cool diluent. (1.5 m)
3. **Local response timeline**: papule in 2-3 days → pustule → ulcer (2-4 weeks) → heals by 6-12 weeks with a **scar** — the scar is the field marker of a successful take. (1 m)
4. **AEFI**: local ulceration; axillary lymphadenitis (from too-deep/subcutaneous injection); disseminated BCG in severe immunodeficiency; contraindicated in symptomatic HIV. (1.5 m)
5. **Protection**: severe childhood TB (miliary, TB meningitis) and partial leprosy protection; does NOT prevent adult pulmonary TB — hence TB control still needs DOTS. (1 m)`,
      mapId: "immunization-m10",
    },
    {
      id: "immunization-q11",
      marks: 6,
      text: "Write a note on MR (measles-rubella) vaccine.",
      answer: `1. **Vaccine**: live attenuated measles + rubella combination; freeze-dried; reconstitute with the supplied diluent only. (1 m)
2. **Dose/route/site/schedule**: 0.5 mL subcutaneous, right upper arm; MR-1 at 9-12 months, MR-2 at 16-24 months. (1.5 m)
3. **Storage/logistics**: +2 to +8 C, protect from light; excluded from open vial policy; reconstituted vaccine used within 4 h. (1 m)
4. **AEFI**: fever + measles-like rash 7-10 days after dose (mild, self-limited, non-infectious); transient thrombocytopenia rare; avoid pregnancy for 4 weeks after dose (rubella teratogenicity). (1.5 m)
5. **Public health importance**: measles mortality reduction; prevention of **congenital rubella syndrome**; MR campaign (2017) targeted ~95% coverage — the measles-rubella elimination strategy. (1 m)`,
      mapId: "immunization-m11",
    },
    {
      id: "immunization-q12",
      marks: 6,
      text: "Describe the TT/Td schedule for pregnant women and its rationale.",
      answer: `1. **Rationale**: neonatal tetanus risk from unclean delivery/cord care; two valid doses ensure protective antibody; **IgG crosses the placenta** and passively protects the newborn; Td adds diphtheria cover. (1.5 m)
2. **Schedule (latest card)**: **Td-1** as early as possible in pregnancy; **Td-2** at least **4 weeks** after Td-1; **Td booster** (single) if Td/TT was received within the last **3 years**; dose 0.5 mL IM. (2.5 m)
3. **Safety**: toxoid safe in pregnancy; mild local reactions only; integrated with ANC contacts. (0.5 m)
4. **Programme context**: **maternal and neonatal tetanus elimination (2015)** sustained by institutional delivery + clean cord care + Td; school-age Td at 10 and 16 years maintains immunity. (1.5 m)`,
      mapId: "immunization-m12",
    },
    {
      id: "immunization-q13",
      marks: 6,
      text: "How will you recognize and manage anaphylaxis following immunization?",
      answer: `1. **Recognition**: onset within minutes of injection; urticaria/flushing, stridor, wheeze, hypotension, collapse; differentiate from **vasovagal syncope** (pallor, bradycardia, no rash, recovers lying flat). (1.5 m)
2. **Adrenaline first**: **1:1000 IM immediately** — adult **0.5 mg (0.5 mL)**; child **0.01 mg/kg** (max 0.5 mg); deltoid/anterolateral thigh; **repeat after 5-15 min** if not improving. (2 m)
3. **Position and circulation**: lie flat, elevate legs; secure airway + oxygen; **IV crystalloid bolus** for hypotension. (1.5 m)
4. **Adjuncts and follow-up**: antihistamine and hydrocortisone after adrenaline; salbutamol nebulization for bronchospasm; monitor, refer; **anaphylaxis kit at every session**; observe ~30 min post-vaccination. (1 m)`,
      mapId: "immunization-m13",
    },
    {
      id: "immunization-q14",
      marks: 6,
      text: "Define vaccine wastage. Explain wastage factor and multiplication factor with worked examples.",
      answer: `1. **Wastage rate %** = (doses issued − doses used)/doses issued x 100; separates unavoidable wastage (opening a vial for one child, spillage) from avoidable wastage (poor planning, panic discard, expiry). (1.5 m)
2. **Wastage factor** = doses issued/doses used = 1/(1 − wastage rate); acceptable values — monodose ~1.05-1.11, 10-dose ~1.33, 20-dose BCG ~2.0 (verify current handbook). (1.5 m)
3. **Multiplication factor**: doses to be issued = **doses needed x wastage factor**. (1 m)
4. **Worked examples**: 60 children, measles 10-dose vials → 60 x 1.33 ≈ 80 doses = 8 vials; BCG for 60 children → 60 x 2.0 = 120 doses = 6 vials of 20. (1.5 m)
5. **Wastage reduction**: open vial policy, session-size planning, right vial size, FEFO, no panic discard. (0.5 m)`,
      mapId: "immunization-m14",
      tag: "practical favourite",
    },
    {
      id: "immunization-q15",
      marks: 4,
      text: "Write a short note on fIPV (fractional inactivated polio vaccine).",
      answer: `1. **Definition**: fractional IPV = one-fifth of the standard IPV dose — **0.1 mL intradermal**. (1 m)
2. **Schedule/site**: 3 fractional doses at **6, 10, 14 weeks**; site **right upper arm** (intradermal), opposite the left-thigh IM pentavalent. (1.5 m)
3. **Rationale**: conserves scarce IPV; the intradermal route gives equivalent humoral priming (Langerhans cells). (1 m)
4. **Notes**: freeze-sensitive (never freeze); complements OPV — humoral priming plus gut mucosal immunity. (0.5 m)`,
      mapId: "immunization-m15",
    },
    {
      id: "immunization-q16",
      marks: 4,
      text: "Compare OPV and IPV.",
      answer: `1. **OPV** (Sabin, live attenuated, oral 2 drops): gut mucosal immunity blocks faecal-oral spread; herd protection; cheap and easy to deliver; strict cold chain (−15 to −25 C at higher levels); risks **VAPP** (~1 per 2.7 million first doses, approx) and VDPV in under-immunized pockets. (2 m)
2. **IPV** (Salk, killed, 0.5 mL IM; fIPV 0.1 mL ID): humoral antibodies prevent paralytic disease; safe in immunodeficiency; no reversion; no gut immunity; costlier, injectable. (1.5 m)
3. **India uses both**: fIPV primes humoral immunity; OPV boosts mucosal immunity — together for eradication. (0.5 m)`,
      mapId: "immunization-m16",
    },
    {
      id: "immunization-q17",
      marks: 4,
      text: "Write a short note on rotavirus vaccine.",
      answer: `1. **Vaccine**: live attenuated **oral** vaccine — **5 drops** per dose (not 2 like OPV); monovalent 116E (Rotavac) historically, pentavalent formulations now (verify card). (1.5 m)
2. **Schedule**: 3 doses at **6, 10, 14 weeks**. (1 m)
3. **Storage/logistics**: +2 to +8 C, **never freeze**; excluded from open vial policy. (0.75 m)
4. **AEFI/impact**: mild loose stools; **intussusception** rare (first-dose window); rotavirus is the leading cause of severe infant diarrhoea deaths — the vaccine mainly reduces severe disease. (0.75 m)`,
      mapId: "immunization-m17",
    },
    {
      id: "immunization-q18",
      marks: 4,
      text: "Define dropout rate with its formula and a worked example; interpret the result.",
      answer: `1. **Definition + formula**: dropout % = (dose-1 number − dose-3 number)/dose-1 number x 100; standard pairs — BCG-to-Penta-3 (catch-up failure) and Penta-1-to-Penta-3 (follow-up failure). (1.5 m)
2. **Worked example**: BCG 120, Penta-3 90 → (120 − 90)/120 x 100 = **25%**. (1.5 m)
3. **Interpretation**: acceptable **below 10%**; 25% = unacceptable — signals poor follow-up (AEFI fear, migration, missed sessions); action: defaulter tracing, MCP-card review, ASHA home visits. (1 m)`,
      mapId: "immunization-m18",
      tag: "practical favourite",
    },
    {
      id: "immunization-q19",
      marks: 4,
      text: "Define vaccine efficacy with its formula; work out VE from a 2x2 table.",
      answer: `1. **Definition + formula**: VE % = (AR unvaccinated − AR vaccinated)/AR unvaccinated x 100 = (1 − RR) x 100; VE measures protection by the vaccine itself in a trial/cohort. (1.5 m)
2. **Worked 2x2**: vaccinated 1000 with 10 cases (AR 1%); unvaccinated 1000 with 60 cases (AR 6%) → RR = 1/6 = 0.167 → VE = (6 − 1)/6 x 100 = **83.3%**. (2 m)
3. **Note**: efficacy (ideal/trial conditions) vs effectiveness (programme, real world). (0.5 m)`,
      mapId: "immunization-m19",
      tag: "practical favourite",
    },
    {
      id: "immunization-q20",
      marks: 4,
      text: "Write a short note on handling of vaccine diluents.",
      answer: `1. **Storage**: +2 to +8 C; **never freeze** (freezing cracks ampoules); stored alongside the vaccine, never in the freezer. (1 m)
2. **Matching**: use **only the diluent supplied with that vaccine** — volume, pH and stabilizers are paired; a wrong diluent is an immunization-error AEFI. (1 m)
3. **Reconstitution**: cool the diluent before mixing; mix gently; keep the reconstituted vaccine in the vaccine carrier, protected from heat and light. (1 m)
4. **Discard rules**: use within **4 hours** or end of session; never carry over between sessions; never top up a vial with leftover diluent. (1 m)`,
      mapId: "immunization-m20",
    },
    {
      id: "immunization-q21",
      marks: 4,
      text: "Write a short note on pentavalent vaccine.",
      answer: `1. **Composition**: liquid combination of **DTwP + Hepatitis B + Hib** — one injection replaces three; fewer injections, fewer errors. (1 m)
2. **Dose/route/site/schedule**: 0.5 mL IM, **left anterolateral thigh**, at 6, 10, 14 weeks. (1 m)
3. **Storage**: +2 to +8 C; **freeze-sensitive** — shake test applies; eligible under open vial policy (28 days). (1 m)
4. **Programme/AEFI**: introduced 2011 (Kerala, Tamil Nadu, Haryana, Puducherry), national rollout by 2015-16; AEFI — fever, swelling; rare HHE/anaphylaxis; rumour management matters for coverage. (1 m)`,
      mapId: "immunization-m21",
    },
    {
      id: "immunization-q22",
      marks: 2,
      text: "Define cold chain and state the recommended storage temperatures.",
      answer: `1. **Cold chain** = system of storing and transporting vaccines at recommended temperatures from manufacturer to point of use, preserving potency. (1 m)
2. Temperatures: **OPV −15 to −25 C** (deep freezer at higher levels); **most vaccines +2 to +8 C** (ILR); **never freeze** DTwP/Hep-B/TT/Td/IPV/PCV/pentavalent (freeze-sensitive). (1 m)`,
      mapId: "immunization-m22",
    },
    {
      id: "immunization-q23",
      marks: 2,
      text: "Define AEFI and list serious AEFI.",
      answer: `1. **AEFI (WHO)**: any untoward medical occurrence following immunization, which does not necessarily have a causal relationship with the vaccine. (1 m)
2. **Serious AEFI**: death, hospitalization, persistent disability, congenital anomaly, life-threatening event, cluster. (1 m)`,
      mapId: "immunization-m23",
    },
    {
      id: "immunization-q24",
      marks: 2,
      text: "Name four live attenuated vaccines used in India.",
      answer: `BCG, OPV, measles/MR, rotavirus (also acceptable: JE SA 14-14-2, yellow fever, varicella, oral typhoid Ty21a, intranasal influenza).`,
      mapId: "immunization-m24",
    },
    {
      id: "immunization-q25",
      marks: 2,
      text: "State the dose, route and site of BCG vaccine.",
      answer: `**Dose 0.1 mL; route intradermal** (Mantoux technique, bevel up); **site left upper arm** at deltoid insertion; the ulcer heals by 6-12 weeks leaving a scar.`,
      mapId: "immunization-m25",
    },
    {
      id: "immunization-q26",
      marks: 2,
      text: "What is a vaccine vial monitor (VVM)? When is a vaccine discarded?",
      answer: `VVM = heat-sensitive label showing **cumulative heat exposure**; the inner square darkens against the outer circle through 4 stages. The vaccine is used **up to and including stage 2** (square lighter or equal to the circle) and **discarded when the inner square is darker than the outer circle (stages 3-4)**. The VVM does not detect freezing.`,
      mapId: "immunization-m26",
    },
    {
      id: "immunization-q27",
      marks: 2,
      text: "State the PCV schedule under UIP.",
      answer: `Pneumococcal conjugate vaccine, 0.5 mL IM: **PCV-1 at 6 weeks** (right anterolateral thigh), **PCV-2 at 14 weeks**, **booster at 9-12 months** — a 2+1 schedule; older cards had three primary doses (verify current card).`,
      mapId: "immunization-m27",
    },
  ],

  // ───────────────────────────── MAPS ─────────────────────────────
  maps: [
    {
      id: "immunization-m01",
      qId: "immunization-q01",
      title: "Vaccine Classification + Live vs Killed",
      marks: 10,
      tree: `VACCINE CLASSIFICATION + LIVE vs KILLED (10M)
├── 1. Definition of vaccine + history one-liner
│   ├── Jenner 1796 cowpox → vaccination
│   └── Pasteur attenuated rabies; smallpox gone 1980
├── 2. Classification master table (6 types)
│   ├── live attenuated: BCG, OPV, MR, rotavirus,
│   │   JE SA 14-14-2, yellow fever, varicella,
│   │   oral typhoid Ty21a, intranasal influenza
│   ├── killed/inactivated: IPV, DTwP, hepatitis A,
│   │   rabies (cell culture), injectable influenza
│   ├── toxoids: TT, DT (formaldehyde detoxified)
│   ├── subunit/conjugate: Hib, PCV, Vi/TCV
│   ├── recombinant: hepatitis B (yeast), HPV (L1)
│   └── mRNA: COVID-19 (BNT162b2, mRNA-1273)
├── 3. Live vs killed comparison table (8-10 rows)
│   ├── doses: usually single vs multiple + boosters
│   ├── onset: quick after replication vs slower
│   ├── duration: long vs shorter, needs boosters
│   ├── route: oral/ID/SC/intranasal vs injectable IM
│   ├── storage: strict, OPV −15 to −25 vs +2 to +8
│   ├── adjuvant: not needed vs usually needed
│   ├── interference: live-live 4-week spacing vs none
│   ├── immunodeficiency/pregnancy: contraindicated
│   │   vs generally safe
│   └── examples: BCG/OPV/MR vs IPV/rabies/Hep-A
└── 4. Close: classification decides schedule, cold
    chain and safety rules`,
      strategy: "~9 min. Definition, 6-type master table, then the 8-10 row live-vs-killed table — the table is the scoring engine.",
    },
    {
      id: "immunization-m02",
      qId: "immunization-q02",
      title: "National Immunization Schedule",
      marks: 10,
      tree: `NATIONAL IMMUNIZATION SCHEDULE (10M)
├── 1. Opening: UIP 1985-86; schedule evolves - verify card
├── 2. One master table: age | vaccine | dose | route/site
│   ├── birth: BCG 0.1 mL ID left upper arm
│   ├── birth: OPV-0 (first 15 days) 2 drops oral
│   ├── birth: Hep-B birth dose within 24 h IM
│   ├── 6 wk: OPV-1, Penta-1 IM left thigh, fIPV-1
│   │   0.1 mL ID right arm, Rota-1 5 drops, PCV-1
│   ├── 10 wk: OPV-2, Penta-2, fIPV-2, Rota-2
│   ├── 14 wk: OPV-3, Penta-3, fIPV-3, Rota-3, PCV-2
│   ├── 9-12 m: MR-1 SC right arm, PCV booster,
│   │   JE-1 endemic, Vitamin A 1 lakh IU oral
│   ├── 16-24 m: MR-2, OPV booster, DPT booster-1, JE-2
│   ├── 5-6 y: DPT booster-2; 10 y: Td; 16 y: Td
├── 3. Pregnancy: Td-1 early, Td-2 after 4 weeks,
│   booster if Td within 3 years
└── 4. Notes: PCV 2+1, rota 3 doses, HPV announced 2024`,
      strategy: "~10 min. Draw the full 4-column table — doses/routes/sites carry the marks; add the Td and note lines at the end.",
    },
    {
      id: "immunization-m03",
      qId: "immunization-q03",
      title: "Cold Chain + Equipment + Shake Test + VVM",
      marks: 10,
      tree: `COLD CHAIN + EQUIPMENT + VVM (10M)
├── 1. Definition: manufacturer → point of use, potency
│   preserved; threats = heat, freezing, light
├── 2. Temperature table
│   ├── OPV: −15 to −25 C deep freezer (higher levels)
│   ├── most vaccines: +2 to +8 C in ILR
│   └── freeze-sensitive never frozen: DTwP, Hep-B,
│       TT/Td, Hib, pentavalent, IPV, PCV, rotavirus
├── 3. Equipment: walk-in cold room, deep freezer, ILR,
│   cold box, vaccine carrier (4 conditioned ice-packs),
│   day carrier — level + use of each
├── 4. Monitoring: twice-daily chart, fridge-tag,
│   ice-pack conditioning till ice slides
├── 5. Shake test (numbered 4 steps)
│   ├── suspect vial + never-frozen control
│   ├── freeze control 24 h, thaw both
│   ├── shake side by side
│   └── fast sedimentation = frozen = discard
├── 6. VVM: stages 1-4 (inner square darkens); use till
│   stage 2; discard at 3-4; heat not freeze
└── 7. Close: open vial policy (28-day list) + diluents
    (+2 to +8, never frozen, cool before mixing)`,
      strategy: "~9 min. Definition + temperature table + equipment table + shake test steps + VVM rule — five scoring blocks.",
    },
    {
      id: "immunization-m04",
      qId: "immunization-q04",
      title: "AEFI: Classification + Surveillance + Anaphylaxis",
      marks: 10,
      tree: `AEFI + SURVEILLANCE + ANAPHYLAXIS (10M)
├── 1. WHO definition (quote; causation not required)
├── 2. Serious AEFI list: death, hospitalization,
│   persistent disability, congenital anomaly,
│   life-threatening, cluster; minor vs severe
├── 3. Five cause categories table (example each)
│   ├── product-related: measles fever-rash, VAPP
│   ├── quality defect: Cutter incident 1955
│   ├── immunization error: subcutaneous BCG abscess
│   ├── anxiety-related: vasovagal syncope
│   └── coincidental: unrelated illness after dose
├── 4. Surveillance: serious AEFI to DIO within 24 h,
│   weekly zero reporting, DAEFI/SAEFI/national
│   committee; causality classes overview
├── 5. Anaphylaxis drill (numbered)
│   ├── adrenaline 1:1000 IM: adult 0.5 mg,
│   │   child 0.01 mg/kg (max 0.5 mg), repeat 5-15 min
│   ├── lie flat, legs up; airway + oxygen
│   ├── IV crystalloid fluids
│   └── adjuncts: antihistamine, hydrocortisone,
│       salbutamol; kit at every session
└── 6. Common AEFI table: BCG ulcer/LN, MR fever-rash,
    DPT fever/seizure, OPV VAPP, rota intussusception`,
      strategy: "~9 min. Five-category table with one example each is the core; anaphylaxis doses must be exact.",
    },
    {
      id: "immunization-m05",
      qId: "immunization-q05",
      title: "UIP + Mission Indradhanush",
      marks: 10,
      tree: `UIP + MISSION INDRADHANUSH (10M)
├── 1. EPI 1978 → UIP 1985-86 (all districts, free)
├── 2. UIP vaccines today: BCG, OPV, Hep-B, pentavalent,
│   fIPV, rotavirus, PCV, MR, JE, Td, Vitamin A
├── 3. Full immunization: BCG + 3 OPV + 3 Penta + 1 MR
│   by 12 months; NFHS-5 ~76%
├── 4. Mission Indradhanush (25 Dec 2014)
│   ├── goal >90% full immunization
│   ├── children <2 y + pregnant women
│   ├── high-focus districts, urban slums, migratory
│   └── 7-day special rounds; ASHA enumeration
├── 5. Intensified: IMI 2017-18 (4 phases); IMI 2.0
│   (2019-20), 3.0 (2021), 4.0 (2022), 5.0 (2023,
│   catch-up <5 y)
├── 6. eVIN/NCCMIS: real-time stock + temperature
├── 7. Milestones: polio-free 2014, MNTE 2015, MR
│   campaign 2017
└── 8. Close: SDG-3 / Immunization Agenda 2030`,
      strategy: "~8 min. Chronology + goal numbers + one line on strategy per phase; quote eVIN under technology.",
    },
    {
      id: "immunization-m06",
      qId: "immunization-q06",
      title: "Active vs Passive Immunization",
      marks: 6,
      tree: `ACTIVE vs PASSIVE IMMUNIZATION (6M)
├── 1. Definitions: antigen vs preformed antibody
├── 2. Differences table (6 rows)
│   ├── agent: vaccine/toxoid vs serum/immunoglobulin
│   ├── onset: days-weeks vs immediate
│   ├── duration: years-lifelong vs weeks-months
│   ├── doses: primary + boosters vs single
│   ├── CMI: induced vs absent
│   └── examples: TT/BCG vs ASV, ATS, Hep-B IG
└── 3. Passive indications: post-exposure (rabies RIG,
    Hep-B IG, measles IG), immunodeficiency, treatment
    (ASV, diphtheria antitoxin), vaccine unavailable`,
      strategy: "~4 min. Pure table + indications list; TT vs anti-snake venom contrast earns the last mark.",
    },
    {
      id: "immunization-m07",
      qId: "immunization-q07",
      title: "Herd Immunity",
      marks: 6,
      tree: `HERD IMMUNITY (6M)
├── 1. Definition (K Park quote)
├── 2. Mechanism: immune barrier protects susceptibles
├── 3. Threshold: HIT = 1 − 1/R0
│   ├── worked: R0 = 6 → 83%
│   ├── measles R0 12-18 → ~92-94% (target ≥95%)
│   ├── polio R0 5-7 → ~80-86%
│   └── influenza R0 1.5-3 → 33-67%
├── 4. Not for tetanus (soil spores, no spread)
└── 5. Application: MR campaign 95%, eradication logic`,
      strategy: "~4 min. Quote definition, show formula, 3-threshold mini-table, tetanus caveat.",
    },
    {
      id: "immunization-m08",
      qId: "immunization-q08",
      title: "Open Vial Policy",
      marks: 6,
      tree: `OPEN VIAL POLICY (6M)
├── 1. Concept: opened liquid multidose vials reusable
│   up to 28 days
├── 2. Applies: OPV, DPT, TT/Td, Hep-B, Hib/pentavalent
├── 3. Conditions checklist
│   ├── expiry not passed; VVM not past discard
│   ├── +2 to +8 maintained; aseptic withdrawal
│   ├── vial not submerged in water; septum intact
│   └── one vial per session; mark date and time
├── 4. Not applicable: BCG, measles/MR, JE, IPV,
│   rotavirus, PCV; reconstituted 4-hour rule
└── 5. Impact: wastage ↓; outreach feasible`,
      strategy: "~4 min. Checklist format — examiners tick against the guideline.",
    },
    {
      id: "immunization-m09",
      qId: "immunization-q09",
      title: "Freeze-Sensitive Vaccines + Shake Test",
      marks: 6,
      tree: `FREEZE-SENSITIVE + SHAKE TEST (6M)
├── 1. List: DTwP, TT/Td, Hep-B, Hib, pentavalent, IPV,
│   PCV, rotavirus, influenza
├── 2. Freezing aggregates aluminium adjuvant → potency
│   lost (vaccine looks normal — trap)
├── 3. Prevention: +2 to +8 only; conditioned ice-packs
├── 4. Shake test (numbered)
│   ├── suspect vial + never-frozen control
│   ├── freeze control 24 h; thaw both
│   ├── shake side by side
│   └── suspect sediments fast (5-10 min) = frozen =
│       discard; slower = usable
└── 5. Combine with VVM (VVM misses freezing)`,
      strategy: "~4 min. List first, then numbered test; end with the VVM complement line.",
    },
    {
      id: "immunization-m10",
      qId: "immunization-q10",
      title: "BCG Vaccine",
      marks: 6,
      tree: `BCG VACCINE (6M)
├── 1. Live attenuated M. bovis (Danish 1331), freeze-dried
├── 2. 0.1 mL intradermal, left upper arm (deltoid
│   insertion); +2 to +8, protect from light
├── 3. Response: papule → pustule → ulcer → scar
│   by 6-12 weeks (take marker)
├── 4. AEFI: ulcer, axillary lymphadenitis (too deep),
│   disseminated BCG in immunodeficiency
├── 5. Contraindication: symptomatic HIV
└── 6. Protection: severe childhood TB (miliary, TB
    meningitis), partial leprosy; not adult PTB`,
      strategy: "~4 min. Dose/route/site boxed, local-response timeline as small diagram.",
    },
    {
      id: "immunization-m11",
      qId: "immunization-q11",
      title: "MR Vaccine",
      marks: 6,
      tree: `MR VACCINE (6M)
├── 1. Live attenuated measles + rubella; freeze-dried
├── 2. 0.5 mL SC right upper arm
├── 3. Schedule: MR-1 9-12 m, MR-2 16-24 m; campaign 2017
├── 4. Storage +2 to +8; reconstituted 4-hour rule;
│   excluded from open vial policy
├── 5. AEFI: fever + measles-like rash day 7-10;
│   thrombocytopenia rare; avoid pregnancy 4 weeks
└── 6. Impact: measles deaths ↓, congenital rubella
    syndrome prevention; target 95%`,
      strategy: "~4 min. Six crisp blocks; mention CRS for the rubella half.",
    },
    {
      id: "immunization-m12",
      qId: "immunization-q12",
      title: "TT/Td in Pregnancy",
      marks: 6,
      tree: `TT/Td IN PREGNANCY (6M)
├── 1. Why: neonatal + maternal tetanus prevention;
│   IgG crosses placenta to protect baby; diphtheria
│   cover added (Td replaced TT)
├── 2. Schedule (latest card)
│   ├── Td-1: as early as possible in pregnancy
│   ├── Td-2: at least 4 weeks after Td-1
│   └── Td booster: if Td/TT within last 3 years
│       (0.5 mL IM)
├── 3. Safety: toxoid safe in pregnancy; mild local only
└── 4. Programme: MNTE 2015; clean delivery + cord care;
    school Td 10 y, 16 y sustains immunity`,
      strategy: "~4 min. Schedule numbers bold; placental IgG mechanism shows understanding.",
    },
    {
      id: "immunization-m13",
      qId: "immunization-q13",
      title: "Anaphylaxis Management",
      marks: 6,
      tree: `ANAPHYLAXIS MANAGEMENT (6M)
├── 1. Recognition: minutes after dose; urticaria,
│   stridor/wheeze, hypotension, collapse
│   └── vs vasovagal syncope (pallor, bradycardia)
├── 2. Adrenaline 1:1000 IM FIRST
│   ├── adult 0.5 mg (0.5 mL)
│   ├── child 0.01 mg/kg (max 0.5 mg)
│   └── repeat after 5-15 min if not improving
├── 3. Lie flat, legs elevated; airway + oxygen
├── 4. IV crystalloid bolus for hypotension
├── 5. Adjuncts after adrenaline: antihistamine,
│   hydrocortisone, salbutamol
└── 6. Observe 30 min; anaphylaxis kit at every session`,
      strategy: "~4 min. Adrenaline dose box first — examiners look for 1:1000, 0.5 mg adult, 0.01 mg/kg child.",
    },
    {
      id: "immunization-m14",
      qId: "immunization-q14",
      title: "Wastage + Multiplication Factor",
      marks: 6,
      tree: `WASTAGE + MULTIPLICATION FACTOR (6M)
├── 1. Wastage rate % = (issued − used)/issued x 100
├── 2. Wastage factor = doses issued/doses used
├── 3. Acceptable factors: monodose 1.05-1.11,
│   10-dose 1.33, 20-dose BCG 2.0 (verify handbook)
├── 4. Multiplication factor = doses needed x factor
├── 5. Worked example: 60 children, 10-dose measles,
│   factor 1.33 → 80 doses → 8 vials
└── 6. Wastage ↓: open vial policy, session planning,
    FEFO, right vial size`,
      strategy: "~4 min. Three formulas boxed + one worked example; end with reduction list.",
    },
    {
      id: "immunization-m15",
      qId: "immunization-q15",
      title: "fIPV",
      marks: 4,
      tree: `fIPV (4M)
├── 1. Fractional IPV: 1/5 of standard dose = 0.1 mL
├── 2. Route: intradermal, right upper arm
├── 3. Schedule: 3 fractional doses at 6, 10, 14 weeks
├── 4. Rationale: conserve IPV; equal immunogenicity ID
├── 5. Freeze-sensitive: never freeze
└── 6. Complements OPV: humoral priming + gut mucosal`,
      strategy: "~2 min. Six one-liners; site/schedule are the marks.",
    },
    {
      id: "immunization-m16",
      qId: "immunization-q16",
      title: "OPV vs IPV",
      marks: 4,
      tree: `OPV vs IPV (4M)
├── 1. OPV: live attenuated (Sabin), oral 2 drops
│   ├── gut mucosal immunity, blocks faecal spread
│   ├── herd protection; cheap; easy delivery
│   └── risks: VAPP ~1/2.7 million, VDPV
└── 2. IPV: killed (Salk), 0.5 mL IM / 0.1 mL ID (fIPV)
    ├── humoral antibody; prevents paralysis
    ├── safe in immunodeficiency; no reversion
    └── costlier; no gut immunity
└── 3. India uses both: fIPV primes humoral, OPV boosts
    mucosal — eradication strategy`,
      strategy: "~2 min. Two-column table + the closing 'why both' line.",
    },
    {
      id: "immunization-m17",
      qId: "immunization-q17",
      title: "Rotavirus Vaccine",
      marks: 4,
      tree: `ROTAVIRUS VACCINE (4M)
├── 1. Live attenuated oral vaccine, 5 drops per dose
├── 2. Schedule: 3 doses at 6, 10, 14 weeks
├── 3. Storage +2 to +8, never freeze; NOT open-vial
├── 4. AEFI: mild loose stools; intussusception (rare,
│   first-dose window)
├── 5. Brands: monovalent 116E (Rotavac); pentavalent
└── 6. Impact: rotavirus = top cause of severe infant
    diarrhoea deaths`,
      strategy: "~2 min. The 5-drops fact is the favourite MCQ line.",
    },
    {
      id: "immunization-m18",
      qId: "immunization-q18",
      title: "Dropout Rate",
      marks: 4,
      tree: `DROPOUT RATE (4M)
├── 1. Formula: (dose1 − dose3)/dose1 x 100
├── 2. Pairs: BCG-to-Penta-3, Penta-1-to-Penta-3
├── 3. Interpretation: acceptable < 10%; above signals
│   poor follow-up (AEFI fear, migration, missed
│   sessions, wrong dates)
├── 4. Worked example: BCG 120, Penta-3 90
│   → (120 − 90)/120 x 100 = 25% (unacceptable)
└── 5. Action: defaulter tracing, MCP-card review`,
      strategy: "~2 min. Formula → substitution → interpretation; interpretation carries the final mark.",
    },
    {
      id: "immunization-m19",
      qId: "immunization-q19",
      title: "Vaccine Efficacy",
      marks: 4,
      tree: `VACCINE EFFICACY (4M)
├── 1. Formula: VE = (AR unvaccinated − AR vaccinated)/
│   AR unvaccinated x 100 = (1 − RR) x 100
├── 2. Needs attack rates from a cohort
├── 3. Worked example: vaccinated AR 1%, unvaccinated
│   AR 6% → RR 0.167 → (6 − 1)/6 x 100 = 83.3%
└── 4. Note: efficacy (trial) vs effectiveness
    (programme, real world)`,
      strategy: "~2 min. Show the 2x2 mini-table if space; the last line on effectiveness is a bonus.",
    },
    {
      id: "immunization-m20",
      qId: "immunization-q20",
      title: "Diluent Handling",
      marks: 4,
      tree: `DILUENT HANDLING (4M)
├── 1. Store +2 to +8; never freeze (cracks ampoules)
├── 2. Use only the diluent supplied with that vaccine
├── 3. Cool diluent before reconstitution; mix gently
├── 4. Reconstituted vaccine: use within 4 h or end of
│   session; never carry over
└── 5. Never top up a vial with leftover diluent`,
      strategy: "~2 min. Five rules; the 4-hour rule is the scoring line.",
    },
    {
      id: "immunization-m21",
      qId: "immunization-q21",
      title: "Pentavalent Vaccine",
      marks: 4,
      tree: `PENTAVALENT VACCINE (4M)
├── 1. Liquid combination: DTwP + Hepatitis B + Hib
├── 2. 0.5 mL IM, left anterolateral thigh
├── 3. Schedule: 6, 10, 14 weeks (one injection, not three)
├── 4. Storage +2 to +8; freeze-sensitive (shake test)
├── 5. AEFI: fever, swelling; rare HHE/anaphylaxis
└── 6. Introduced 2011 (Kerala, TN, Haryana, Puducherry),
    national rollout by 2015-16`,
      strategy: "~2 min. Composition + site/schedule are the core; rollout year adds polish.",
    },
    {
      id: "immunization-m22",
      qId: "immunization-q22",
      title: "Cold Chain Definition + Temperatures",
      marks: 2,
      tree: `COLD CHAIN (2M)
├── Definition: storing/transporting vaccines at
│   recommended temperature from manufacturer to
│   point of use, preserving potency
├── OPV: −15 to −25 C (deep freezer)
└── Others: +2 to +8 C (ILR); never freeze adsorbed
    vaccines (DPT, Hep-B, TT, IPV, PCV, penta)`,
      strategy: "~45 sec. Definition + two temperature lines.",
    },
    {
      id: "immunization-m23",
      qId: "immunization-q23",
      title: "AEFI Definition",
      marks: 2,
      tree: `AEFI (2M)
├── WHO definition: any untoward medical occurrence
│   following immunization, not necessarily caused
│   by the vaccine
└── Serious: death, hospitalization, persistent
    disability, congenital anomaly, life-threatening,
    cluster`,
      strategy: "~40 sec. Quote definition + serious list.",
    },
    {
      id: "immunization-m24",
      qId: "immunization-q24",
      title: "Four Live Vaccines",
      marks: 2,
      tree: `FOUR LIVE VACCINES (2M)
└── BCG, OPV, measles/MR, rotavirus
    (extras if asked: JE SA 14-14-2, yellow fever,
    varicella, oral typhoid Ty21a, intranasal
    influenza)`,
      strategy: "~30 sec. Four names + reserve list.",
    },
    {
      id: "immunization-m25",
      qId: "immunization-q25",
      title: "BCG Dose/Route/Site",
      marks: 2,
      tree: `BCG DOSE/ROUTE/SITE (2M)
├── Dose: 0.1 mL (live attenuated M. bovis)
├── Route: intradermal (Mantoux technique)
├── Site: left upper arm at deltoid insertion
└── Take: ulcer heals by 6-12 weeks leaving scar`,
      strategy: "~30 sec. Three facts + scar line.",
    },
    {
      id: "immunization-m26",
      qId: "immunization-q26",
      title: "VVM Definition + Discard Point",
      marks: 2,
      tree: `VVM (2M)
├── Heat-sensitive label showing cumulative heat
│   exposure (not freezing)
├── Stages 1-4: inner square darkens vs outer circle
├── Use up to and including stage 2
└── Discard at stage 3-4 (square darker than circle)`,
      strategy: "~40 sec. Definition + stage rule.",
    },
    {
      id: "immunization-m27",
      qId: "immunization-q27",
      title: "PCV Schedule",
      marks: 2,
      tree: `PCV SCHEDULE (2M)
├── Pneumococcal conjugate vaccine, 0.5 mL IM
├── PCV-1: 6 weeks (right anterolateral thigh)
├── PCV-2: 14 weeks
└── Booster: 9-12 months (2+1; verify current card)`,
      strategy: "~40 sec. Three doses + hedge line.",
    },
  ],

  // ───────────────────────────── MCQs ─────────────────────────────
  mcqs: [
    { id: "immunization-c01", q: "In a PHC, 120 children received BCG and 90 completed pentavalent-3. The BCG-to-Penta-3 dropout rate is:", options: ["12.5%", "20%", "25%", "30%"], answer: 2, expl: "Dropout = (120 − 90)/120 x 100 = 25%. 30% comes from wrongly dividing 30 by 90 — the denominator is always the dose-1 number. Any value above 10% is unacceptable.", kind: "numerical" },
    { id: "immunization-c02", q: "Attack rate is 8% in unvaccinated and 1% in vaccinated children. Vaccine efficacy is:", options: ["80%", "87.5%", "90%", "7%"], answer: 1, expl: "VE = (AR unvaccinated − AR vaccinated)/AR unvaccinated x 100 = (8 − 1)/8 x 100 = 87.5%. 7% is the absolute risk reduction, not the relative measure; 90% results from using the wrong denominator (ARv).", kind: "numerical" },
    { id: "immunization-c03", q: "A store issued 1000 vaccine doses and 750 were administered. The wastage factor is:", options: ["0.75", "1.25", "1.33", "2.0"], answer: 2, expl: "Wastage factor = doses issued/doses used = 1000/750 = 1.33 (rate 25%). 0.75 is the inverse (used/issued); 2.0 is the acceptable factor quoted for 20-dose BCG vials, not for this data.", kind: "numerical" },
    { id: "immunization-c04", q: "60 children are to receive BCG from 20-dose vials. Using a wastage factor of 2.0, how many vials should the session be stocked with?", options: ["3", "4", "6", "12"], answer: 2, expl: "Doses to issue = 60 x 2.0 = 120 doses; vials = 120/20 = 6. Three vials would ignore wastage and cause a stock-out; 12 doubles the requirement.", kind: "numerical" },
    { id: "immunization-c05", q: "A block has 200 surviving infants; 190 are fully immunized by 12 months. Full immunization coverage is:", options: ["76%", "85%", "90%", "95%"], answer: 3, expl: "Coverage = 190/200 x 100 = 95%. 76% is the approximate NFHS-5 national figure — a memorized distractor, not this block's value.", kind: "numerical" },
    { id: "immunization-c06", q: "For a session, 60 children need measles vaccine supplied in 10-dose vials (wastage factor 1.33). Doses to be issued:", options: ["60", "70", "80", "100"], answer: 2, expl: "Doses needed x wastage factor = 60 x 1.33 ≈ 80 doses (8 vials). 60 ignores wastage and guarantees stock-out; 100 over-orders and raises wastage.", kind: "numerical" },
    { id: "immunization-c07", q: "BCG vaccine is administered by the:", options: ["Intramuscular route", "Intradermal route", "Subcutaneous route", "Oral route"], answer: 1, expl: "0.1 mL intradermal (Mantoux technique) into the left upper arm. Subcutaneous injection causes abscess and lymphadenitis — the classic error-related AEFI.", kind: "theory" },
    { id: "immunization-c08", q: "Recommended storage temperature of OPV at state/district level:", options: ["+2 to +8 C", "−15 to −25 C", "+10 to +20 C", "Room temperature"], answer: 1, expl: "OPV is kept frozen at −15 to −25 C in a deep freezer at higher levels. +2 to +8 is the ILR range for most other vaccines (short-term acceptable for OPV at lower levels).", kind: "theory" },
    { id: "immunization-c09", q: "All of the following are freeze-sensitive EXCEPT:", options: ["DTwP", "Hepatitis B", "IPV", "BCG"], answer: 3, expl: "Adsorbed liquid vaccines (DPT, Hep-B, IPV, pentavalent, PCV, TT/Td) lose potency on freezing. BCG is a freeze-dried powder stored at +2 to +8 — not part of the freeze-sensitive liquid group.", kind: "theory" },
    { id: "immunization-c10", q: "A vaccine vial must be discarded when the VVM inner square is:", options: ["Lighter than the outer circle", "Equal to the outer circle", "Darker than the outer circle", "Missing from the label"], answer: 2, expl: "Inner square darker than outer circle = VVM discard point (stages 3-4). Stages 1-2 (lighter or equal) are still usable — a vial is used up to and including stage 2.", kind: "theory" },
    { id: "immunization-c11", q: "The 28-day open vial policy applies to:", options: ["BCG", "Measles/MR", "Hepatitis B", "IPV"], answer: 2, expl: "Liquid multidose vaccines — OPV, DPT, TT/Td, Hep-B, Hib/pentavalent — qualify. BCG, measles/MR are reconstituted (4-hour rule), and IPV is policy-excluded.", kind: "theory" },
    { id: "immunization-c12", q: "Pentavalent vaccine at 6 weeks is injected into the:", options: ["Left anterolateral thigh, IM", "Right anterolateral thigh, IM", "Right upper arm, intradermal", "Right upper arm, subcutaneous"], answer: 0, expl: "Pentavalent 0.5 mL IM into the LEFT anterolateral thigh. The right thigh is reserved for PCV; the right upper arm (intradermal) is for fIPV — the site map is a favourite MCQ.", kind: "theory" },
    { id: "immunization-c13", q: "MR vaccine is given as:", options: ["0.5 mL IM in the left thigh", "0.5 mL subcutaneous in the right upper arm", "0.1 mL intradermal in the right upper arm", "5 drops oral"], answer: 1, expl: "MR: live attenuated, 0.5 mL SC right upper arm at 9-12 months and 16-24 months. 5 drops oral is rotavirus; 0.1 mL ID is fIPV; IM thigh is DPT/pentavalent.", kind: "theory" },
    { id: "immunization-c14", q: "The herd immunity threshold is calculated as:", options: ["1 − 1/R0", "1/R0", "R0 − 1", "R0 x 100"], answer: 0, expl: "HIT = 1 − 1/R0 (fraction immune needed). For measles R0 ~12-18 the threshold is ~92-94%, hence the practical 95% coverage target.", kind: "theory" },
    { id: "immunization-c15", q: "Which of the following is an example of passive immunization?", options: ["BCG", "Anti-snake venom serum", "OPV", "TT"], answer: 1, expl: "Anti-snake venom contains preformed horse antibodies — passive immunity. BCG, OPV and TT are antigens that induce active immunity.", kind: "theory" },
    { id: "immunization-c16", q: "Mission Indradhanush was launched in:", options: ["1985", "2014", "2017", "2020"], answer: 1, expl: "Launched 25 December 2014 with the goal of >90% full immunization. UIP began 1985-86; Intensified MI came in 2017-18; IMI 5.0 ran in 2023.", kind: "theory" },
    { id: "immunization-c17", q: "A child develops fever and vomiting two days after OPV; investigation shows viral gastroenteritis circulating in the village. This AEFI is:", options: ["Vaccine product-related", "Immunization error-related", "Coincidental", "Anxiety-related"], answer: 2, expl: "Temporally associated but causally unrelated — coincidental. Product-related would be VAPP (AFP weeks after dose); error-related implies faulty handling or dose.", kind: "theory" },
    { id: "immunization-c18", q: "Drug of choice and dose for anaphylaxis following immunization in an adult:", options: ["Adrenaline 1:1000, 0.5 mg IM", "Adrenaline 1:1000, 5 mg IM", "Hydrocortisone 100 mg IV as the first drug", "Antihistamine IM as the first drug"], answer: 0, expl: "Adrenaline 1:1000, 0.5 mg (0.5 mL) IM immediately, repeatable after 5-15 min. Steroids and antihistamines are adjuncts only; 5 mg is a dangerous dose.", kind: "theory" },
    { id: "immunization-c19", q: "fIPV is administered as:", options: ["0.1 mL intradermal", "0.5 mL intramuscular", "0.1 mL subcutaneous", "2 drops oral"], answer: 0, expl: "Fractional IPV = one-fifth dose, 0.1 mL intradermally in the right upper arm at 6, 10, 14 weeks. Full-dose IPV is 0.5 mL IM; 2 drops oral is OPV.", kind: "theory" },
    { id: "immunization-c20", q: "The hepatitis B vaccine used in the schedule is:", options: ["Live attenuated", "Killed whole virus", "Recombinant (yeast-derived HBsAg)", "Toxoid"], answer: 2, expl: "Produced by recombinant DNA technology — the HBsAg gene is expressed in yeast. Live, killed and toxoid options do not describe it.", kind: "theory" },
    { id: "immunization-c21", q: "Vaccine diluents should be stored:", options: ["In the deep freezer", "At +2 to +8 C and never frozen", "At room temperature always", "Boiled before use"], answer: 1, expl: "Diluents are kept at +2 to +8 C and never frozen (freezing cracks ampoules); cool diluent protects vaccine potency at reconstitution. Use only the supplied diluent.", kind: "theory" },
    { id: "immunization-c22", q: "The JE vaccine (SA 14-14-2) used in India's programme is:", options: ["Live attenuated", "Inactivated mouse-brain", "Toxoid", "Subunit conjugate"], answer: 0, expl: "SA 14-14-2 is a live attenuated virus vaccine given SC at 9-12 months and 16-24 months in endemic districts. The mouse-brain killed vaccine is the older Japanese product.", kind: "theory" },
    { id: "immunization-c23", q: "The shake test detects:", options: ["Heat-damaged vaccines", "Frozen (freeze-damaged) adsorbed vaccines", "Expired vaccines", "Contaminated vaccines"], answer: 1, expl: "It identifies adsorbed vaccines (DPT, TT, Hep-B, pentavalent) damaged by freezing — faster sedimentation than a never-frozen control. Heat damage is detected by the VVM, not the shake test.", kind: "theory" },
    { id: "immunization-c24", q: "The hepatitis B birth dose should ideally be given within:", options: ["24 hours of birth", "15 days", "6 weeks", "9 months"], answer: 0, expl: "Within 24 hours to block perinatal transmission from HBsAg-positive mothers. The 6-week dose (pentavalent-1) alone misses the perinatal window.", kind: "theory" },
    { id: "immunization-c25", q: "If a disease has R0 = 4, the herd immunity threshold is:", options: ["50%", "75%", "80%", "95%"], answer: 1, expl: "HIT = 1 − 1/R0 = 1 − 1/4 = 75%. 95% corresponds to measles (R0 12-18); 80% to polio (R0 5-7) — a classic calculation question.", kind: "numerical" },
    { id: "immunization-c26", q: "Vitamin A prophylaxis under UIP — the 1st dose is:", options: ["2 lakh IU at 9 months", "1 lakh IU at 9 months", "1 lakh IU at 6 weeks", "2 lakh IU at birth"], answer: 1, expl: "1st dose 1 lakh IU at 9 months (with MR-1); subsequent doses are 2 lakh IU six-monthly up to 5 years (total 9 doses). 2 lakh IU is the later-dose amount, not the first.", kind: "theory" },
  ],

  // ───────────────────────────── VIVA ─────────────────────────────
  viva: [
    { id: "immunization-v01", q: "SPOTTING: A liquid vial labelled DTwP-HepB-Hib is shown. Identify it and state dose, route, site, schedule and storage.", points: ["Pentavalent vaccine (DTwP + Hepatitis B + Hib), liquid combination", "0.5 mL IM, left anterolateral thigh", "6, 10, 14 weeks", "Store +2 to +8; freeze-sensitive — shake test if frozen suspected", "Open vial policy applies (28 days; mark date/time of opening)"], tag: "spotting" },
    { id: "immunization-v02", q: "SPOTTING: A freeze-dried vial with diluent ampoule (20-dose) is shown. Identify it and give dose, route, site and expected skin change.", points: ["BCG vaccine — live attenuated M. bovis, freeze-dried", "0.1 mL intradermal, left upper arm at deltoid insertion", "Store +2 to +8, protect from light", "Pustule → ulcer → heals by 6-12 weeks leaving a scar", "AEFI: axillary lymphadenitis if injected too deep"], tag: "spotting" },
    { id: "immunization-v03", q: "SPOTTING: You are shown a vaccine carrier and an ILR. What are they and how are they used?", points: ["Vaccine carrier: session transport, +2 to +8 with 4 conditioned ice-packs, ~40 h unopened", "ILR (ice-lined refrigerator): district/PHC storage at +2 to +8, holds cold through power cuts", "Condition ice-packs until ice slides within (prevents freezing freeze-sensitive vaccines)", "Record temperature twice daily on the cold-chain chart"], tag: "spotting" },
    { id: "immunization-v04", q: "SPOTTING: Demonstrate the shake test on a suspect DPT vial.", points: ["Take the suspect vial + a never-frozen control of same vaccine/batch", "Freeze the control 24 h, then thaw both", "Shake both side by side", "Suspect sediments fast (flocculent, 5-10 min) = frozen = discard", "Slower sedimentation than control = usable"], tag: "spotting" },
    { id: "immunization-v05", q: "SPOTTING: Two oral vaccine vials are shown. Differentiate them.", points: ["OPV: 2 drops oral, live polio (Sabin); deep freezer −15 to −25 at higher levels", "Rotavirus: 5 drops oral, live attenuated; +2 to +8, never freeze", "OPV qualifies for open vial policy; rotavirus does not", "Dose confusion (2 vs 5 drops) is the classic trap"], tag: "spotting" },
    { id: "immunization-v06", q: "EXERCISE: BCG doses given = 150; Penta-3 = 120. Calculate and interpret the dropout rate.", points: ["Dropout = (150 − 120)/150 x 100 = 20%", "Above 10% — unacceptable follow-up", "Actions: defaulter tracing, MCP-card review, ASHA home visits"], tag: "exercise" },
    { id: "immunization-v07", q: "EXERCISE: Attack rate is 4% in unvaccinated and 0.5% in vaccinated. Calculate vaccine efficacy.", points: ["RR = 0.5/4 = 0.125", "VE = (1 − RR) x 100 = 87.5%", "Alternative: (4 − 0.5)/4 x 100 = 87.5%"], tag: "exercise" },
    { id: "immunization-v08", q: "Active vs passive immunization — three differences with examples.", points: ["Antigen given vs preformed antibody", "Slow onset, long-lasting vs immediate, weeks-months", "TT/vaccine vs anti-snake venom, ATS, immunoglobulins", "Cell-mediated immunity induced in active only"], tag: "viva" },
    { id: "immunization-v09", q: "Define herd immunity. What is the threshold for measles?", points: ["Community resistance due to a large immune proportion (K Park)", "HIT = 1 − 1/R0", "Measles R0 12-18 → ~92-94%; practical target ≥95%", "Not applicable to tetanus (no person-to-person spread)"], tag: "viva" },
    { id: "immunization-v10", q: "Name four live attenuated vaccines in India's schedule.", points: ["BCG, OPV, measles/MR, rotavirus", "Also JE SA 14-14-2 (endemic districts)", "Contraindicated in pregnancy and severe immunodeficiency"], tag: "viva" },
    { id: "immunization-v11", q: "Describe VVM stages and the discard point.", points: ["Heat-sensitive label; shows cumulative heat, not freezing", "Stages 1-4 as inner square darkens against outer circle", "Use up to and including stage 2", "Discard at stages 3-4 (inner square darker than circle)"], tag: "viva" },
    { id: "immunization-v12", q: "Name the five AEFI cause categories with one example each.", points: ["Vaccine product-related (measles fever-rash)", "Vaccine quality defect (Cutter incident)", "Immunization error (subcutaneous BCG abscess)", "Immunization anxiety (vasovagal syncope)", "Coincidental (unrelated illness after dose)"], tag: "viva" },
    { id: "immunization-v13", q: "Manage anaphylaxis at a session site.", points: ["Adrenaline 1:1000 IM: adult 0.5 mg; child 0.01 mg/kg (max 0.5 mg); repeat 5-15 min", "Lie flat, legs elevated; airway + oxygen", "IV crystalloid fluids", "Adjuncts: antihistamine, hydrocortisone, salbutamol", "Anaphylaxis kit kept at every session; observe 30 min"], tag: "viva" },
    { id: "immunization-v14", q: "Define full immunization and list the vaccines under UIP.", points: ["Full immunization: BCG + 3 OPV (excluding OPV-0) + 3 pentavalent + 1 MR by 12 months", "UIP vaccines: BCG, OPV, Hep-B, pentavalent, fIPV, rotavirus, PCV, MR, JE, Td, Vitamin A", "NFHS-5 full immunization ~76% (12-23 months)"], tag: "viva" },
  ],
};
