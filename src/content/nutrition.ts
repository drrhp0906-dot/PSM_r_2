import type { Topic } from "./types";

/**
 * Topic 6 — Nutrition
 * Sources: K Park 27e Ch. 10 (****), IAPSM TB 3e (***),
 * ICMR-NIN RDA 2020 / Expert Group reports (**),
 * POSHAN Abhiyan / Anemia Mukt Bharat MoHFW guidelines (**),
 * FSSAI fortification standards (**)
 */
export const nutrition: Topic = {
  id: "nutrition",
  num: 6,
  title: "Nutrition",
  short: "Nutrition",
  section: "B",
  icon: "Apple",
  intro:
    "The largest single topic in PSM theory: from nutrients and their requirements to deficiency diseases, malnutrition management, national programmes and food safety. It bridges basic biochemistry with community action — nearly every Saurashtra paper carries 3-4 nutrition items, so master the numbers (RDAs, cut-offs, doses) and the programme tables.",
  refs: [
    "K Park 27e, Ch. 10 — Nutrition and Health ****",
    "IAPSM TB 3e ***",
    "ICMR-NIN RDA 2020 / Expert Group reports **",
    "POSHAN Abhiyan / Anemia Mukt Bharat, MoHFW guidelines **",
    "FSSAI fortification standards **",
  ],

  // ───────────────────────────── THEORY ─────────────────────────────
  theory: [
    {
      id: "nutrition-t01",
      title: "Basic Definitions, RDA and Reference Man/Woman",
      body: `#### Core definitions

**Food** — any solid or liquid which, when swallowed and assimilated in the body, nourishes it: it provides energy, builds tissue and regulates body processes.

**Nutrition** — the science of food and its relationship to health; the sum of the processes by which the body ingests, digests, absorbs and utilises food.

**Nutrient** — a chemical substance present in food that provides energy or essential material for growth and regulation of body processes: carbohydrates, proteins, fats, vitamins, minerals and water.

**Balanced diet** — a diet that provides all nutrients in the required amounts and proportions, with a small safety margin, so that energy needs are met and no nutrient is in deficit or excess over a day-to-week period.

**Dietetics** — the practical application of nutrition science: planning diets for individuals in health and disease (diabetic diet, renal diet, post-operative feeding).

#### Recommended Dietary Allowance (RDA)

- The **RDA** is the average daily dietary intake level that is sufficient to meet the nutrient requirement of nearly all (about **97-98 per cent**) healthy individuals of a given age, sex and physiological state.
- Indian values are set by the **ICMR-NIN Expert Group** (latest revision: **RDA 2020**); they are higher in **pregnancy and lactation** and vary with age and activity.
- Related concepts (often asked as MCQs):

| Term | Meaning |
|---|---|
| **EAR** | Estimated Average Requirement — meets the need of 50% of individuals; RDA = EAR + 2 SD |
| **RDA** | EAR plus a safety margin; covers 97-98% of healthy people |
| **Adequate Intake (AI)** | Used when EAR/RDA cannot be fixed; average observed intake of healthy groups |
| **Tolerable Upper Limit (UL)** | Maximum safe intake — above it, risk of toxicity rises |

- RDA applies to **healthy** populations only; therapeutic needs of the sick are higher and individualised.

#### Energy units

| Unit / factor | Value |
|---|---|
| 1 kilocalorie (kcal) | heat required to raise the temperature of 1 kg of water by 1 degree C |
| 1 kcal | = **4.184 kilojoules (kJ)** |
| Carbohydrate | **4 kcal/g** |
| Protein | **4 kcal/g** |
| Fat | **9 kcal/g** |
| Alcohol | 7 kcal/g |

#### Reference man and reference woman

- The **reference individual** is a hypothetical standard (age, weight, height, activity) against which RDA tables are computed.
- **ICMR-NIN 2020** revised the reference weights upward: **reference man ~65 kg** (age 20-39 years, BMI about 23, moderately active) and **reference woman ~55 kg** (non-pregnant, non-lactating, BMI about 22) — older editions used 60 kg and 50 kg. **Verify the current ICMR-NIN table before quoting weights in an exam.**

#### RDA highlights — sedentary adult (ICMR-NIN 2020, approximate)

| Nutrient | Adult man | Adult woman |
|---|---|---|
| Energy | ~2100 kcal | ~1800 kcal |
| Protein | ~55-60 g | ~45-50 g |
| Visible fat | 25-30 g | 25-30 g |
| Vitamin A | 600-1000 mcg RE | 600-1000 mcg RE |
| Vitamin C | ~40 mg | ~40 mg |
| Calcium | ~1000 mg | ~1000 mg |
| Iron | ~17-19 mg | higher (menstrual losses) |
| Iodine | 150 mcg | 150 mcg |

All figures are approximate and revised by successive ICMR-NIN expert groups — add the line "verify the current ICMR-NIN table" whenever you quote them in an exam.

In SI units the food energy factors read: carbohydrate 4 kcal (about 17 kJ)/g, protein 4 kcal (about 17 kJ)/g, fat 9 kcal (about 37 kJ)/g.

> Exam pearl: A "define + distinguish" opening (food vs nutrient, RDA vs EAR) is the standard 2-mark opener of nutrition LAQs. Write definitions in one sentence each, then fall back on the RDA table above to fill space productively.`,
    },
    {
      id: "nutrition-t02",
      title: "Carbohydrates and Dietary Fibre",
      body: `#### Types of carbohydrates

| Class | Examples | Notes |
|---|---|---|
| **Monosaccharides** | glucose, fructose, galactose | absorbed directly; fructose is the sweetest natural sugar |
| **Disaccharides** | sucrose (cane sugar), lactose (milk), maltose | split by brush-border enzymes |
| **Polysaccharides** | starch (cereals, tubers), glycogen | chief dietary energy source |
| **Dietary fibre** | cellulose, hemicellulose, pectin, gums, lignin | non-digestible carbohydrate (see below) |

- Carbohydrates should supply roughly **55-65 per cent of total energy**; each gram yields **4 kcal**.
- **Glycaemic index (GI)** — the blood-glucose rise a food produces compared with pure glucose; whole grains and legumes have lower GI than refined cereals — relevant in diabetes counselling.

#### Dietary fibre

- **Definition**: the non-digestible part of plant foods — polysaccharides plus lignin that escape human intestinal digestion.
- **Two types**:
  1. **Insoluble** — cellulose, hemicellulose (whole grains, vegetables): increases stool bulk, shortens transit time, prevents constipation.
  2. **Soluble** — pectin, gums (fruits, oats, legumes): lowers serum cholesterol, slows glucose absorption, improves satiety.
- **Benefits**: prevention of constipation, diverticular disease and haemorrhoids; better glycaemic control in diabetes; possible reduction of colon cancer and coronary heart disease risk; helps weight control.
- **Suggested intake**: about **25-30 g/day** for adults (check the current ICMR-NIN table).
- **Drawbacks of excess fibre**: phytates bind iron and calcium; flatulence; bulk may be a problem in very young children and the elderly.

#### Carbohydrate sources and advice

| Source | Contribution |
|---|---|
| Cereals and millets | staple starch — the bulk of carbohydrate in Indian diets |
| Pulses | starch plus fibre and protein |
| Roots and tubers | potato, tapioca, yam — starch |
| Sugar and jaggery | pure energy (empty calories); keep low |
| Fruits and vegetables | natural sugars with fibre and vitamins |

- **Free sugars advice**: keep free/refined sugars below about **10 per cent of daily energy** (WHO guidance) — excess adds empty calories and dental caries risk.
- **Fibre sources**: whole-wheat atta and bran, ragi, oats and barley (beta-glucan — soluble), legumes, vegetables and fruits (pectin).

> Exam pearl: Fibre questions are usually 2-4 marks: definition + 2 types with one source each + 3 benefits + one drawback covers full marks. The free-sugar advice line earns an extra half mark in diet-related answers.`,
    },
    {
      id: "nutrition-t03",
      title: "Proteins and Protein Quality Assessment",
      body: `#### Protein in the diet

- **Functions**: tissue building and repair; enzymes, hormones, antibodies; transport (haemoglobin, lipoproteins); energy source as a last resort (**4 kcal/g**).
- **Sources**: pulses and legumes, milk and milk products, eggs, meat and fish; cereals contribute the bulk of protein in Indian diets because of the quantities eaten.
- **Adult requirement**: about **0.83-1 g per kg body weight per day — roughly 55-60 g/day** for the reference adult (ICMR-NIN 2020 revision; **verify the current ICMR-NIN table**). Protein should contribute about **10-15 per cent** of total energy.

#### Concept of protein quality

Quality depends on the **amino acid pattern** — how closely the protein supplies all **essential amino acids** (leucine, isoleucine, lysine, methionine, phenylalanine, threonine, tryptophan, valine; plus **histidine** for infants) in the proportions the body needs.

- **Complete** proteins: egg, milk, meat, fish — contain all essential amino acids.
- **Limiting amino acid**: the essential amino acid in shortest supply; it caps utilisation. **Cereals are limited by lysine; pulses by methionine and cystine** (sulphur-containing amino acids).

#### Methods of assessing protein quality

| Method | Principle | Typical values (approximate) |
|---|---|---|
| **Amino acid pattern / chemical score** | limiting amino acid in test protein compared with reference protein (egg or FAO pattern), expressed as a percentage | egg = 100 (reference) |
| **Biological Value (BV)** | percentage of absorbed protein retained in the body for maintenance and growth | egg ~90+; milk ~84; fish/meat ~75-80; rice/wheat ~60s; legumes ~50s |
| **Net Protein Utilization (NPU)** | BV multiplied by digestibility — how much of the protein **eaten** is retained | egg highest (~90); cereal NPU lower than BV because of digestibility loss |
| **Protein Efficiency Ratio (PER)** | weight gain (g) per gram of protein fed to weanling rats over 28 days | casein PER = 2.5 as reference standard |
| **PDCAAS** | protein digestibility-corrected amino acid score — modern combined measure | 1.0 = complete protein (soy protein isolate, egg) |

- The BV values above are approximate textbook figures — quote them with the word "approximately" and check the current ICMR-NIN table if precision matters.

#### Supplementary (complementary) value of proteins

- **Principle**: mixing cereal and pulse corrects each other's limiting amino acids — the **pulse supplies lysine** (cereal is short), the **cereal supplies sulphur-containing amino acids** (pulse is short). The **Biological Value of the mixture rises above that of either component alone**.
- **Classic Indian examples**: dal-chawal (rice + dal), **idli** (rice + black gram), roti-dal, khichdi, rajma-chawal, groundnut-jaggery combinations.
- This is why a largely vegetarian Indian diet is nutritionally adequate if cereal-pulse mixing plus milk/vegetables is ensured.

#### Protein content of common foods (per 100 g, approximate)

| Food | Protein (g) |
|---|---|
| Soybean | ~35-40 |
| Groundnut | ~25 |
| Pulses/dals | ~20-24 |
| Fish/meat | ~15-20 |
| Egg | ~13 |
| Wheat (atta) | ~11-12 |
| Rice | ~6-7 |
| Milk | ~3-3.5 |

The eight **essential amino acids** for adults are leucine, isoleucine, lysine, methionine, phenylalanine, threonine, tryptophan and valine; **histidine** is additionally essential for infants. A cereal-plus-pulse meal, or cereal with milk, approaches the egg amino-acid pattern — which is why variety, not any single expensive food, defines a good vegetarian diet.

> Exam pearl: A 10-mark "protein quality" LAQ = definition of quality + essential amino acids + table of 4-5 methods + cereal-pulse supplementary value with 2 examples. A 2-mark version = BV definition + egg value.`,
    },
    {
      id: "nutrition-t04",
      title: "Fats, Essential Fatty Acids, Trans Fats",
      body: `#### Fats in the diet

- The most concentrated energy source: **9 kcal/g**; fats should contribute about **20-30 per cent** of total energy.
- **Visible fat** — fats used in cooking or added at the table (oils, ghee, butter, vanaspati). Recommended intake for adults is about **25-30 g/day** (verify current ICMR guidance).
- **Invisible fat** — fat already present inside foods: cereals, milk and milk products, eggs, meat, nuts and oilseeds. A large share of an Indian's fat intake is invisible, so total fat intake exceeds visible fat alone.
- **Sources by type**: saturated — ghee, butter, coconut, animal fats; polyunsaturated (PUFA) — soybean, sunflower, groundnut, sesame oils; monounsaturated (MUFA) — mustard, groundnut, olive; long-chain omega-3 (EPA/DHA) — fish oils.

#### Essential fatty acids (EFA)

- **Linoleic acid (omega-6)** and **alpha-linolenic acid (omega-3)** cannot be synthesised by the body and must come from the diet.
- **Functions**: structural components of cell membranes; precursors of prostaglandins and other eicosanoids; normal growth, brain and retinal development (DHA); healthy skin.
- **Sources**: linoleic — groundnut, sesame, soybean, sunflower oils; alpha-linolenic — flaxseed (linseed), soybean, green leafy vegetables, walnuts; DHA/EPA — fish.
- **Deficiency**: **phrynoderma ("toad skin")** — follicular hyperkeratosis of elbows and legs; poor growth and poor wound healing. (Historically phrynoderma was attributed to vitamin A; EFA deficiency with B-vitamin lack is the accepted teaching.)

#### Trans fats and cholesterol

- **Trans fats** are produced by **partial hydrogenation** of vegetable oils (vanaspati, bakery shortening, fried and packaged foods, repeatedly heated oil). They **raise LDL-cholesterol and lower HDL** — the most atherogenic dietary fat.
- **Regulation**: FSSAI capped industrial trans fats in edible oils and fats at **2 per cent w/w (from 2022)**, in line with the WHO REPLACE initiative — verify the current limit.
- **Cholesterol**: made in the liver; dietary sources are egg yolk, organ meats, milk fat; excess intake is linked with atherosclerosis; general advice is to keep dietary cholesterol low (about 300 mg/day or less) and prefer unsaturated oils.

#### Classes of dietary fat (blood-lipid effects)

| Class | Examples | Effect on blood lipids |
|---|---|---|
| Saturated fat | ghee, butter, coconut oil, animal fats | raises total and LDL cholesterol |
| Monounsaturated (MUFA) | mustard, groundnut, olive oils | neutral or favourable |
| Polyunsaturated (PUFA) | soybean, sunflower, safflower oils | lowers LDL; includes the EFAs |
| Trans fat | vanaspati, bakery fats, repeatedly heated oil | raises LDL and lowers HDL — worst profile |

**Practical dietary advice** (ICMR/NIN dietary guidelines): use more than one cooking oil to balance the fatty-acid classes; prefer unsaturated oils over hard tropical fats; include fish or flaxseed weekly for omega-3; avoid repeatedly heated oil; keep total fat moderate rather than eliminating fat — dietary fat carries the fat-soluble vitamins.

> Exam pearl: "Visible vs invisible fat" and "name the two essential fatty acids with one source each" are reliable 2-4 mark items; trans fat regulation is a current-affairs flavour MCQ.`,
    },
    {
      id: "nutrition-t05",
      title: "Energy Requirements and the Balanced Diet (ICMR-NIN 2020)",
      body: `#### Components of energy requirement

1. **Basal Metabolic Rate (BMR)** — energy spent at complete physical and mental rest, post-absorptive; the largest component (about 60-70 per cent).
2. **Physical activity** — the variable component, quantified by the **Physical Activity Level (PAL)** or Physical Activity Ratio; total energy requirement = **BMR x PAL** plus extras.
3. **Specific dynamic action (thermic effect of food)** — about 10 per cent of intake spent on digestion and metabolism.
4. **Additions** — pregnancy (second/third trimester), lactation (first 6 months), and growth in children increase requirement.

#### ICMR-NIN 2020 recommendations for adults (quote in exams)

| Item | Sedentary adult | Note |
|---|---|---|
| **Energy — man** | ~**2100 kcal/day** | 2020 revision (earlier editions quoted ~2425 for sedentary men) |
| **Energy — woman** | ~**1800 kcal/day** | moderate activity adds more |
| **Protein** | ~**0.83-1 g/kg = 55-60 g/day** | verify current table |
| **Visible fat** | ~**25-30 g/day** | total fat about 20-30% of energy |
| **Carbohydrate** | ~55-65% of energy | remainder balanced by fat |

> Always write "approximately" and add "(as per ICMR-NIN 2020 — verify current table)" — the committee revises values, and examiners reward the hedge.

#### Balanced diet

- **Definition** (repeat): all nutrients in required amounts and proportions with a small margin, and energy in balance with expenditure.
- **ICMR food groups** to include daily: cereals/millets; pulses; milk; roots and tubers; **green leafy vegetables**; other vegetables; fruits; fats and oils; sugar/jaggery (minimal).
- **Practical pattern** for an Indian adult: cereals and millets as the base; at least one pulse serving; milk/curd daily; green leafy vegetables 3-4 times a week; some fruit; visible fat in moderation; sugar minimal.
- A balanced diet is **not expensive**: cereal-pulse complementation (t03) makes vegetarian diets adequate at low cost.

#### Physical activity levels

| Activity level | PAL (approximate BMR multiplier) |
|---|---|
| Sedentary (desk work) | ~1.4-1.6 |
| Moderate (housework, regular walking) | ~1.7-1.8 |
| Heavy (labour, farming) | ~2.0 and above |

**Physiological-state additions** (hedged): add roughly 300-400 kcal/day in the second and third trimesters of pregnancy and about 500-600 kcal/day during exclusive lactation — verify the current ICMR-NIN values before quoting.

#### A balanced day for a sedentary adult (indicative pattern)

| Food group | Indicative servings/day |
|---|---|
| Cereals/millets | 3-5 |
| Pulses | 1-2 |
| Milk/curd | 1-2 |
| Vegetables (including GLV) | 3-5 |
| Fruits | 1-2 |
| Visible fat/oil | 3-4 teaspoons (25-30 g) |
| Sugar/jaggery | minimal |

> Exam pearl: For "balanced diet + RDA" questions, give both definitions, the 2100/1800 energy figures with the hedge, protein 55-60 g, visible fat 25-30 g, and the food-group list — that is a complete 6-mark answer.`,
    },
    {
      id: "nutrition-t06",
      title: "Fat-soluble Vitamins — A, D, E, K",
      body: `Fat-soluble vitamins are absorbed with fat, stored in the liver and body fat, and can therefore accumulate to toxicity; deficiency develops slowly.

#### Vitamin A (retinol)

- **Functions**: vision (**rhodopsin** in retinal rods — dark adaptation); integrity of epithelia; immune function; growth of bone and cells.
- **Sources**: preformed retinol — liver, egg, butter, milk, fish liver oils; carotenoids (beta-carotene) — **green leafy vegetables, carrot, papaya, mango, pumpkin**.
- **RDA**: about **600-1000 mcg retinol equivalent (RE) per day for adults** as per ICMR/NIN (verify current table). 1 RE = 1 mcg retinol = 6 mcg beta-carotene (dietary conversion).
- **VAD as a public health problem (WHO criteria)**: night blindness prevalence **>=1 per cent** in children 24-71 months, or **Bitot spots >0.5 per cent**, or **serum retinol <20 mcg/dL (0.70 micromol/L) in >=15 per cent** of the population.
- **Xerophthalmia classification** (memorise the codes):

| Stage | Meaning |
|---|---|
| **XN** | night blindness — cannot see in dim light |
| **X1B** | **Bitot spots** — foamy white plaques on bulbar conjunctiva |
| **X2** | corneal xerosis — dry, hazy cornea |
| **X3A** | corneal ulceration involving less than one-third of the cornea |
| **X3B** | ulceration one-third or more / **keratomalacia** (melted cornea) |
| **XS** | corneal scar (sequela) |
| **XF** | xerophthalmia fundus (retinal changes) |

- **Treatment doses** (prophylactic high-dose schedule): **2 lakh IU on day 1, day 2 and day 14** for children over 12 months; **1 lakh IU** schedule for 6-11 months; half the dose below 6 months.
- X2 onwards is an **emergency** — treat immediately to prevent blindness.

#### Vitamin D

- **Functions**: raises intestinal absorption of calcium and phosphate; bone mineralisation.
- **Sources**: skin synthesis from sunlight (7-dehydrocholesterol), fish liver oils, fortified milk; RDA about **400-600 IU/day** (hedge; verify ICMR-NIN).
- **Deficiency**: **rickets** in children — craniotabes, rachitic rosary, bow legs, delayed fontanelle closure; **osteomalacia** in adults — bone pain, muscle weakness, fractures.

#### Vitamin E (tocopherol)

- Antioxidant protecting polyunsaturated fatty acids and membranes; deficiency causes **haemolytic anaemia** (especially premature infants) and neuromuscular problems.
- Sources: vegetable oils, whole grains, nuts, green leafy vegetables.

#### Vitamin K

- Needed for hepatic synthesis of **clotting factors II, VII, IX, X**.
- **Deficiency**: haemorrhagic disease of the newborn (poor placental transfer, sterile gut) — prevented by **1 mg vitamin K intramuscularly at birth**; in adults with malabsorption or anticoagulant (warfarin) use.
- Sources: green leafy vegetables; also synthesised by gut bacteria.

#### Vitamin A dose summary table

| Purpose | Schedule |
|---|---|
| **Prophylaxis** | **1 lakh IU at 9 months** with MR-1; then **2 lakh IU every 6 months till 5 years** |
| **Treatment** (XN, X1B) | 2 lakh IU on day 1, day 2 and day 14 (children 12 m+); 1 lakh IU schedule for 6-11 m; half dose below 6 m |

**Conversions** (hedged): 1 RE = 1 mcg retinol = 6 mcg dietary beta-carotene; 1 IU vitamin A = 0.3 mcg retinol — quote conversions only if confident of the current reference.

| Vitamin | Deficiency | Key source | One-liner |
|---|---|---|---|
| **A** | Xerophthalmia | Liver, egg, GLV, carrot | Night blindness is reversible; keratomalacia is not |
| **D** | Rickets/osteomalacia | Sunlight, fish liver oils | Deficiency is resurging in urban Indians (indoor lifestyle) |
| **E** | Haemolytic anaemia | Vegetable oils, nuts | Antioxidant protecting PUFA and membranes |
| **K** | Haemorrhagic disease of newborn | GLV, gut flora | Give 1 mg IM at birth |

> Exam pearl: The xerophthalmia table XN-XF and the treatment schedule are the highest-yield vitamin A items; the WHO public-health criteria (1 per cent / 0.5 per cent / 20 mcg/dL / 15 per cent) make a perfect 4-mark answer.`,
    },
    {
      id: "nutrition-t07",
      title: "Water-soluble Vitamins — B-complex and C",
      body: `Water-soluble vitamins act mostly as **coenzymes**; they are not stored substantially (except B12 and folate in the liver), so deficiency appears sooner.

#### Master table

| Vitamin | Deficiency disease | Cardinal signs | Approx. adult RDA (verify current table) |
|---|---|---|---|
| **B1 thiamine** | **Beriberi**; Wernicke-Korsakoff | dry: peripheral neuropathy, wrist/foot drop; wet: cardiac failure with oedema; infantile: acute cardiac illness in breastfed infant | ~1-1.2 mg (scales with carbohydrate intake) |
| **B2 riboflavin** | **Ariboflavinosis** | angular stomatitis, cheilosis, magenta (geographic) glossitis, corneal vascularisation | ~1.1-1.3 mg |
| **B3 niacin** | **Pellagra** | the **3 Ds** — photosensitive dermatitis (Casal necklace), diarrhoea, dementia; death if untreated | ~12-16 mg niacin equivalents |
| **B6 pyridoxine** | Peripheral neuritis, convulsions in infants | glossitis, neuropathy; **antagonised by isoniazid** — give B6 with INH | ~1-2 mg |
| **Folic acid** | **Megaloblastic anaemia** | macrocytic anaemia; **neural tube defects** (anencephaly, spina bifida) if deficient peri-conception | ~400 mcg dietary folate equivalents; **400 mcg/day peri-conception** prevents NTD |
| **B12 cobalamin** | Megaloblastic anaemia + neurological | subacute combined degeneration of spinal cord; absent only from plant foods — vegans at risk; intrinsic factor deficiency = **pernicious anaemia** | ~1-2 mcg (needs intrinsic factor for absorption) |
| **Vitamin C** | **Scurvy** | **perifollicular haemorrhage**, corkscrew hairs, gum bleeding and hypertrophy, poor wound healing, joint pain | **~40 mg** |

#### Coenzymes (favoured MCQ pairing)

| Vitamin | Coenzyme | Metabolic role |
|---|---|---|
| B1 | Thiamine pyrophosphate (TPP) | carbohydrate oxidation (pyruvate decarboxylation) |
| B2 | FAD/FMN | redox reactions |
| B3 | NAD/NADP | redox reactions |
| B6 | Pyridoxal phosphate (PLP) | transamination, decarboxylation |
| Folate + B12 | one-carbon transfer | DNA synthesis (megaloblastic anaemia when blocked) |

**Sources in one line each**: thiamine — whole grains, pulses, yeast, nuts; riboflavin — milk, eggs, GLV; niacin — groundnut, cereals, meat; B6 — wheat, meat, banana; folate — GLV, pulses, liver; B12 — only animal foods (milk, egg, meat, fish); vitamin C — amla, guava, citrus, tomatoes, sprouts.

#### Key teaching points

- **Beriberi**: dry (neuropathy), wet (heart), and infantile forms; historically tied to **polished rice** diets; thiamine also deficient in alcoholics (Wernicke encephalopathy — confusion, ataxia, ophthalmoplegia).
- **Pellagra**: tryptophan converts to niacin (**60 mg tryptophan = 1 mg niacin equivalent**); maize-based diets poor in both niacin and tryptophan are classic; the dermatitis is symmetrical on sun-exposed skin.
- **Folate for pregnancy**: all women planning pregnancy should take **400 mcg folic acid** from before conception through the first trimester; IFA tablets given in pregnancy also contain folic acid.
- **Vitamin C**: destroyed by prolonged boiling; a **vitamin C-rich food (amla, guava, citrus)** taken with meals **enhances non-haem iron absorption** — an important anaemia counselling point.

> Exam pearl: Learn the table column-wise — examiner asks "angular stomatitis" (riboflavin), "3 Ds" (niacin), "INH neuropathy" (B6), "perifollicular haemorrhage" (C). One sign to one vitamin, never confused.`,
    },
    {
      id: "nutrition-t08",
      title: "Minerals — Iron, Iodine, Calcium, Zinc, Fluoride",
      body: `#### Iron

- **Functions**: haemoglobin and myoglobin; cytochromes; storage as ferritin/haemosiderin.
- **Absorption**: haem iron (meat) well absorbed; non-haem iron (cereals, pulses, GLV) poorly absorbed — **enhanced by vitamin C**, **inhibited by phytates, tannins (tea), calcium**.
- **RDA** (hedge): adult men roughly **17-19 mg/day**, women higher (menstrual loss), and further increased in pregnancy (~25-30 mg; **verify current ICMR-NIN table**).
- **WHO anaemia cut-offs (venous Hb)**: men **<13 g/dL**; non-pregnant women **<12 g/dL**; pregnant women **<11 g/dL**; children 6-59 months <11 g/dL; **severe anaemia <7 g/dL** in all groups. Moderate anaemia: 7-10.9 g/dL (pregnancy), 8-10.9 g/dL (others) — quote the severe cut-off confidently.
- **Hookworm link**: chronic hookworm blood loss is a major cause of anaemia in Indian schoolchildren — hence **biannual deworming** is built into anaemia programmes.
- Stages of iron deficiency: depleted stores (low ferritin) -> latent deficiency (low transferrin saturation) -> overt anaemia.

#### Iodine

- **RDA**: **150 mcg/day** for adults; higher in pregnancy (~220-250 mcg; verify current table).
- **IDD spectrum** — iodine deficiency disorders include much more than goitre:

| Manifestation | Group |
|---|---|
| **Goitre** | all ages, endemic areas |
| **Hypothyroidism** | adults |
| **Miscarriage, stillbirth, congenital anomalies** | pregnancy |
| **Endemic cretinism** — neurological (deaf-mutism, spastic diplegia) or myxoedematous | offspring of deficient mothers |
| Impaired school performance, subclinical retardation | children |

- **Iodized salt standards**: iodine **30 ppm at production level**, **>=15 ppm at consumer level** (FSSAI/PFA standard) — the margin allows for iodine loss during storage and transport.
- **NIDDCP** — National Iodine Deficiency Disorders Control Programme: began as the National Goitre Control Programme (1962), renamed NIDDCP (1992) when the wider spectrum was recognised; strategy = **universal salt iodization**, ban on sale of non-iodized salt, salt testing (spot kit and titration), surveys of goitre prevalence and urinary iodine.

#### Calcium

- **RDA**: about **1000 mg/day for adults** (ICMR 2020 raised adult values; hedge and verify); needs are higher in adolescents, pregnancy and lactation.
- Sources: milk and milk products, ragi, sesame, green leafy vegetables; deficiency contributes to **rickets/osteomalacia** and osteoporosis.

#### Zinc

- Deficiency: growth retardation, impaired immunity and taste, delayed healing; worsens diarrhoea outcomes.
- **IMNCI dose for acute diarrhoea**: **zinc 20 mg/day for 14 days** (10 mg/day if under 6 months) along with ORS — shortens the episode and prevents recurrence for the next 2-3 months.

#### Fluoride

- **Optimum drinking-water fluoride**: about **0.5-1.0 mg/L**; WHO guideline value ~1.5 mg/L.
- **Excess (chronic)**: **dental fluorosis** — mottled, discoloured enamel when excess fluoride (>1.5 ppm) is ingested during tooth formation in childhood; higher/longer exposure causes **skeletal fluorosis** — bone pain, stiffness, genu valgum, kyphosis, spinal rigidity (classic endemic foci such as Nalgonda).
- **Control**: alternate safe water source; defluoridation — **Nalgonda technique** (alum + lime + bleaching powder) or activated alumina filters.

#### Iron absorption — practical counselling table

| Direction | Factors |
|---|---|
| **Enhance** | vitamin C-rich food with the meal (amla, guava, citrus); sprouting and fermentation; haem iron (meat) |
| **Inhibit** | tea/coffee with meals (tannins), phytates in excess bran, high calcium taken with the iron dose |

**Iron-rich Indian foods**: ragi, green leafy vegetables, dates, jaggery, legumes, sesame — remember non-haem iron is poorly absorbed, so the enhancers matter as much as the food itself.

**Population screening for iodine status**: urinary iodine is the field marker — a **median urinary iodine of 100-199 mcg/L** indicates adequate intake; below 100 mcg/L signals population deficiency (WHO).

**Endemic fluorosis belts** (indicative): parts of Rajasthan, Telangana/Andhra Pradesh, Karnataka, Punjab and Haryana — groundwater above the permissible limit; alternate sources or defluoridation is the control.

> Exam pearl: Iron/iodine/fluoride cut-offs are pure MCQ fodder: Hb <13/<12/<11, severe <7; salt 30 ppm production and 15 ppm consumer; fluoride optimum 0.5-1.0 mg/L.`,
    },
    {
      id: "nutrition-t09",
      title: "Protein-Energy Malnutrition (PEM) and SAM Management",
      body: `#### Spectrum and causes

- **PEM** ranges from mild underweight to severe wasting or oedematous malnutrition: **kwashiorkor** (oedema prominent), **marasmic-kwashiorkor** (both), **marasmus** (severe wasting without oedema); modern programme language uses **MAM** (moderate acute malnutrition) and **SAM** (severe acute malnutrition).
- **Causes**: poverty and food insecurity; early withdrawal of breast milk, dilute feeds; infections (measles, diarrhoea) precipitating crisis; maternal illiteracy and large family size.

#### Classifications

1. **Gomez** — actual weight as a percentage of expected weight-for-age (Harvard 50th percentile):

| % of expected weight-for-age | Grade |
|---|---|
| 90-110 | Normal |
| 75-90 | I (mild) |
| 60-75 | II (moderate) |
| <60 | III (severe) |

2. **Waterlow** — **wasting** = weight-for-height deficit (acute, recent insult); **stunting** = height-for-age deficit (chronic deprivation).
3. **WHO z-scores** — weight-for-age < -2 SD = underweight (< -3 severe); weight-for-height < -2 SD = wasting (< -3 severe); height-for-age < -2 SD = stunting; **bilateral pitting oedema = SAM by definition**.
4. **MUAC** (mid upper-arm circumference, 6-59 months): **<11.5 cm SAM (red tape)**; **11.5-12.5 cm MAM (yellow)**; 12.5-13.5 mild/at risk; **>13.5 cm normal (green)**.

#### Marasmus vs kwashiorkor

| Feature | Marasmus | Kwashiorkor |
|---|---|---|
| Age | often <1 year (6-18 months) | 1-3 years, after weaning |
| Onset | slow, chronic | more abrupt |
| Cause | caloric deprivation (dilute feeds) | protein-poor diet + infection/stress |
| Oedema | **absent** | **present** (dependent pitting) |
| Weight | <60% of expected; marked wasting | 60-80%; oedema masks wasting |
| Face | "old man" facies | "moon face" |
| Skin/hair | dry, atrophic; sparse thin hair | **flaky-paint dermatosis**; **flag sign** (alternating hair bands) |
| Appetite | usually preserved | poor, anorexic; apathetic |
| Biochemistry | albumin usually near normal | **low serum albumin**, fatty liver |
| Prognosis | better if food restored | worse; mortality higher |

#### SAM management — WHO 10 steps (summary)

**Stabilisation phase** (first days, in facility):
1. Treat/prevent **hypoglycaemia** (10% dextrose or F-75 by mouth/N-G).
2. Treat/prevent **hypothermia** (warm, cover, cap).
3. Treat/prevent **dehydration** with **ReSoMal** (low-sodium ORS formulated for malnourished children).
4. Correct **electrolyte imbalance** (excess sodium, low potassium/magnesium).
5. Treat **infection** (broad-spectrum antibiotics even without fever).
6. Give **micronutrients** (vitamin A, zinc, multivitamin) — **defer iron** in the acute phase.
7. **Cautious feeding**: F-75 (~75 kcal/100 mL, low protein and sodium) at modest calories.

**Rehabilitation phase**:
8. **Catch-up growth**: **F-100** (~100 kcal/100 mL, higher protein) or **RUTF**, increasing to 150-220 kcal/kg/day.
9. **Sensory stimulation and emotional support** (play, mother's involvement).
10. **Follow-up** after discharge (weight gain, relapse prevention).

- **RUTF** — ready-to-use therapeutic food: shelf-stable paste (peanut/milk based) providing about **500-550 kcal/100 g**; enables treatment of **uncomplicated SAM at home**.
- **CMAM** (community-based management of acute malnutrition): outpatient therapeutic programme (RUTF) for uncomplicated SAM; **stabilisation centre** for SAM with complications or massive oedema; supplementary feeding for MAM.

#### Practical assessment of the malnourished child

- **MUAC technique**: strip the left arm, locate the midpoint between the acromion process and the tip of the olecranon, apply the tape snugly without compression, read to the nearest millimetre.
- **z-score mapping**: weight-for-height **-3 to -2 SD = moderate wasting (MAM)**; **below -3 SD = severe wasting**; low weight-for-age says "underweight" but does not separate acute from chronic deficit.
- **Danger signs of complicated SAM** (need inpatient stabilisation): unable to drink or feed, persistent vomiting, convulsions, lethargy/unconsciousness, fever, extensive oedema, severe dehydration.
- **Feeds compared**:

| Feed | Energy | Protein | Phase |
|---|---|---|---|
| **F-75** | ~75 kcal/100 mL | low (~0.9 g/100 mL) | stabilisation |
| **F-100** | ~100 kcal/100 mL | ~2.9 g/100 mL | rehabilitation/catch-up |
| **RUTF** | ~500-550 kcal/100 g | high, oil-based | community (OTP) |

- **Recovery/discharge criteria** (hedged): oedema resolved, weight-for-height at or above -2 SD (or the protocol's 15 per cent weight-gain target), eating adequately, immunization updated — verify the national protocol in force.
- **MAM management**: supplementary feeding programme (energy-dense take-home rations), counselling, deworming and follow-up — prevents progression to SAM.

> Exam pearl: The Gomez cut-offs (90/75/60) and MUAC (11.5/12.5/13.5) must be automatic. For the LAQ, always close with the 10 steps — management carries almost half the marks.`,
    },
    {
      id: "nutrition-t10",
      title: "National Nutrition-Deficiency Control Programmes",
      body: `#### National Vitamin A Prophylaxis Programme

- **Aim**: prevent vitamin A deficiency (blindness, mortality) in children.
- **Schedule**: **1 lakh IU at 9 months** with the first dose of MR (measles-rubella) vaccine; then **2 lakh IU every 6 months until 5 years** of age.
- **Treatment doses** for xerophthalmia: 2 lakh IU on day 1, day 2 and day 14 (children 12 months and above; 1 lakh IU for 6-11 months; half dose below 6 months).
- Supporting: dietary promotion of GLV and fruits, fortification, measles immunization, deworming.

#### National Nutritional Anaemia Prophylaxis Programme + Anemia Mukt Bharat

- **NNAPP (1970)**: prophylactic iron-folic acid to vulnerable groups (pregnant/lactating women, children) to prevent nutritional anaemia.
- **Anemia Mukt Bharat (2018)** — the **6x6x6 strategy**:

| Element | Content |
|---|---|
| **6 beneficiary groups** | children 6-59 m: **1 ml IFA syrup biweekly** (20 mg iron + 100 mcg folic acid per ml); children 5-9 y: **weekly tablet** (45 mg iron + 400 mcg folic acid); adolescents 10-19 y (**WIFS**): weekly tablet **100 mg iron + 500 mcg folic acid** + biannual albendazole 400 mg; pregnant and lactating women: **daily tablet 60 mg iron + 500 mcg folic acid** (180 days in pregnancy + 180 days postpartum); women of reproductive age 20-24 y: weekly tablet |
| **6 interventions** | prophylactic IFA supplementation; deworming; intensified year-round behaviour change communication (BCC); **testing and treatment** of anaemia with digital tracking; **mandatory fortification** of foods; **inter-sectoral convergence** |
| **6 institutional mechanisms** | national AMB unit; national technical centre; comprehensive clinical management protocol; centre of excellence; mandated nearest-facility testing; dedicated web page and media |

- Anaemia in pregnancy classified by WHO Hb: <11 g/dL anaemia; **7-10.9 moderate; <7 severe** — severe cases need facility care (parenteral iron/blood).

#### National Iodine Deficiency Disorders Control Programme

- See t08 for the IDD spectrum; programme strategy: **universal salt iodization** (30 ppm production, >=15 ppm consumer), ban on non-iodized salt, monitoring by spot-kit and titration, goitre prevalence and urinary iodine surveys, double-fortified salt as an add-on.

#### POSHAN Abhiyan / Mission POSHAN 2.0

- **POSHAN Abhiyan** (National Nutrition Mission) launched **8 March 2018**: targets to reduce **stunting and under-nutrition by 2 per cent per annum, anaemia by 3 per cent and low birth weight by 2 per cent per annum**; convergence across ICDS, health, water and sanitation, and rural development; real-time monitoring; **Poshan Maah** (September) awareness drives; Poshan Vatikas (nutrition gardens).
- **Mission Saksham Anganwadi and POSHAN 2.0 (2021)**: merged ICDS supplementary nutrition, Poshan Abhiyan and allied schemes; focus on the **first 1000 days**, quality nutrition delivery, upgraded "Saksham" Anganwadi centres and early childhood care.

#### POSHAN Abhiyan target table

| Indicator | Target reduction |
|---|---|
| Stunting | 2 per cent per annum |
| Under-nutrition | 2 per cent per annum |
| Anaemia | 3 per cent per annum |
| Low birth weight | 2 per cent per annum |

**Other programme instruments worth naming**: **National Deworming Day** (biannual — February and August; albendazole to children 1-19 years), **Poshan Maah** (September mass behaviour-change drive), **convergence action plans** at district level, and real-time monitoring of Anganwadi data.

> Exam pearl: Dose tables win marks — write the Vitamin A schedule and the AMB beneficiary doses as small tables. The "6x6x6" phrase itself must appear in any AMB answer.`,
    },
    {
      id: "nutrition-t11",
      title: "Community Nutrition Programmes, Policy and Fortification",
      body: `#### The complete programme list (one line each)

| Programme | Essence |
|---|---|
| **ICDS** (1975) | integrated services to under-6 children, pregnant/lactating women, adolescent girls through Anganwadi centres |
| **MDM / PM POSHAN** (renamed 2021) | hot cooked school meal to classes 1-8 in government/aided schools |
| **Special Nutrition Programme** (1970-71) | supplementary nutrition in tribal areas and urban slums |
| **Applied Nutrition Programme** (1963) | nutrition education with kitchen gardens/horticulture for women and children |
| **Balwadi Nutrition Programme** (1970) | feeding of pre-school children (3-6 y) through balwadis run by voluntary organisations |
| **National Nutrition Policy 1993** | two-pronged: direct nutrition interventions for vulnerable groups + indirect strategies (food production, purchasing power, health, education) |
| **NFSA 2013** | legal food entitlements (below) |
| **Food fortification** | micronutrient addition to staples (below) |
| **POSHAN Abhiyan / Mission Poshan 2.0** | mission mode convergence (see t10) |

#### ICDS in detail

- **Six services**: (1) **supplementary nutrition**; (2) **immunization**; (3) **health check-up**; (4) **referral services**; (5) **pre-school non-formal education**; (6) **health and nutrition education**.
- **Beneficiaries**: children **6 months to 6 years**; **pregnant and lactating mothers**; **adolescent girls** under SAG/Kishori Shakti Yojana (SABLA).
- Delivered by the **Anganwadi worker** (with helper) at the Anganwadi centre, including growth monitoring and promotion.

#### PM POSHAN (Mid Day Meal) norms

- Primary classes 1-5: **450 kcal + 12 g protein** per child per school day; upper primary classes 6-8: **700 kcal + 20 g protein**.

#### NFSA 2013 entitlements

| Group | Entitlement |
|---|---|
| Priority households | **5 kg foodgrain per person per month** at subsidised prices (rice Rs 3, wheat Rs 2, coarse grains Rs 1) |
| Antyodaya (poorest) households | 35 kg foodgrain per household per month |
| Children 6 m-6 y | free **energy-dense meal / take-home ration** through Anganwadi |
| Pregnant/lactating women | free meal at AWC + **maternity benefit** (statutory Rs 6000; currently paid as Rs 5000 under PMMVY) |
| Coverage | up to **75% rural and 50% urban** population |

#### Food fortification

- **Definition**: deliberate addition of essential micronutrients to widely consumed staple foods to correct community-wide deficiency.
- **FSSAI "+F" logo** identifies fortified products. Standards: **edible oil (vitamins A and D)**; **milk (A and D)**; **wheat flour/atta and maida (iron, folic acid, vitamin B12, zinc, vitamin A)**; **rice (iron, folic acid, B12)**; **iodized salt**, with **double-fortified salt** adding iron.
- **Fortified rice kernels (FRK)** — extruded rice-shaped grains fortified with iron, folic acid and B12 — are blended with regular rice and distributed through **TPDS, MDM and other welfare schemes in a phased rollout (2022-24; verify current status)**.

#### National Nutrition Policy 1993 — the two-pronged strategy

1. **Direct interventions** — the immediate battle for vulnerable groups: supplementary feeding, growth monitoring, immunization, vitamin A and IFA prophylaxis, ORT promotion.
2. **Indirect interventions** — long-term development measures: food production and security, improving purchasing power, dietary diversification, nutrition education, prevention of food adulteration, monitoring and surveillance.

**Supplementary nutrition under ICDS** provides energy- and protein-rich rations (take-home rations and hot cooked meals; roughly 500 kcal/12-15 g protein for children 6 m-6 y, higher for pregnant/lactating women — verify current norms). **Growth monitoring** is the operational heart of ICDS: every child is weighed monthly and plotted on the growth chart, and the mother is counselled on the curve.

#### Fortification — advantages and limits

- **Advantages**: reaches the whole population through everyday foods; cheap; needs no behaviour change; supplies the micronutrient continuously.
- **Limits**: a uniform dose for everyone; depends on industry compliance and quality control; does not substitute for dietary diversification.

> Exam pearl: "List the community nutrition programmes" is a classic 10m; the trick is the one-line-each table, then ICDS/PM POSHAN elaboration. Keep NFSA numbers (5 kg; 3-2-1 rupees) exact.`,
    },
    {
      id: "nutrition-t12",
      title: "Food-borne Diseases and Food Safety",
      body: `#### Food infection vs food intoxication

- **Food infection** — live pathogen is ingested and multiplies in the gut (or body): **typhoid** (Salmonella typhi, incubation 10-14 days), **cholera** (V. cholerae, hours to days), **salmonellosis** (non-typhoid Salmonella, 6-72 h), **hepatitis A and E** (15-60 days, faecal-oral via water/food), **brucellosis** (undulant fever from raw milk/cheese), **listeriosis** (cold-chain bacterium — soft cheese, ready-to-eat meats, dangerous in pregnancy), **amoebiasis**.
- **Food intoxication (poisoning)** — illness caused by a **pre-formed toxin** in the food; onset is rapid and vomiting may dominate.

#### Classic intoxication table (memorise)

| Agent | Incubation | Typical food | Clinical clue |
|---|---|---|---|
| **Staphylococcus aureus** (pre-formed heat-stable enterotoxin) | **1-6 h** | custards, pastries, processed meats, salads | sudden vomiting, cramps |
| **Bacillus cereus** (emetic type) | **1-5 h** | **reheated fried rice** | vomiting (diarrhoeal type 8-16 h) |
| **Clostridium perfringens** (spores survive cooking; toxin formed in gut) | **8-16 h** | meat stews, gravies kept warm | abdominal cramps, diarrhoea |
| **Clostridium botulinum** (neurotoxin) | **12-36 h** | **home-canned**/anaerobic foods | **DESC**: diplopia, dysarthria, dysphagia, dyspnoea; antitoxin urgently |
| Mushroom poisoning (Amanita phalloides) | 6-24 h | wild mushrooms | fulminant hepatotoxicity |
| Chemical poisoning | minutes-hours | lead, arsenic, nitrite-contaminated food/water | acute toxicity picture |

#### Food infections — usual incubation and vehicles (approximate)

| Infection | Usual incubation | Typical vehicle |
|---|---|---|
| Typhoid | 10-14 days | contaminated water, milk, cooked food |
| Cholera | hours to 5 days | water, ice, seafood |
| Salmonellosis | 6-72 h | eggs, poultry, meat |
| Hepatitis A | 15-45 days | water, shellfish, cold preparations |
| Hepatitis E | 15-60 days | water (large outbreaks) |
| Amoebiasis | 2-4 weeks | water, raw vegetables |
| Brucellosis | weeks to months | raw milk, soft cheese |
| Listeriosis | 3-70 days | chilled ready-to-eat foods |

#### Investigation of a food poisoning outbreak (brief)

1. Confirm the outbreak and define a **case**; begin **line listing** (time, place, person).
2. **Epidemic curve** — a point-source curve suggests common food; incubation period points to the agent (short = pre-formed toxin; long = infection).
3. Identify the **common food** by attack-rate comparison (cohort/case-control); inspect kitchen (source, cross-contamination, storage).
4. **Collect samples** — leftover food, vomitus, stool, water — before disposal; send to laboratory.
5. **Control**: treat cases, close/repair the implicated source, hygiene corrective action, report to authorities; health education.

#### WHO 5 keys to safer food

1. **Keep clean** — wash hands before handling food and often during preparation; wash and disinfect surfaces and utensils.
2. **Separate raw and cooked** — raw meat, poultry and seafood and their juices contaminate ready-to-eat foods (cross-contamination).
3. **Cook thoroughly** — especially meat, poultry, eggs and seafood; reheating must make food steaming hot throughout.
4. **Keep food at safe temperatures** — do not leave cooked food at room temperature for more than 2 hours; refrigerate promptly; keep cooked food piping hot before serving.
5. **Use safe water and raw materials** — safe water for washing and cooking; select fresh produce; discard damaged or mouldy items.

> Exam pearl: The intoxication table (agent + incubation + food) is asked over and over; DESC for botulism and "reheated rice for B. cereus" are the examiner's favourite one-liners.`,
    },
    {
      id: "nutrition-t13",
      title: "Food Toxicants and Adulteration",
      body: `#### Naturally occurring toxicants

- **Goitrogens** — substances in foods that interfere with thyroid iodine uptake/hormone synthesis: **thiocyanates and goitrin** in cabbage, cauliflower, broccoli, mustard; cassava releases thiocyanate from linamarin. They aggravate endemic goitre, and goitre caused by goitrogens does **not fully respond to iodine alone**; cooking reduces activity.
- **Lathyrus sativus (kesari dal / grass pea)** and **neurolathyrism**:
  - Toxin: **beta-ODAP (BOAA)** — a neuro-excitatory amino acid.
  - Clinical: painless **spastic paraparesis** of lower limbs (upper motor neuron signs — scissor gait, adductor spasm, clonus); no sensory loss; **irreversible**, no specific cure.
  - Epidemiology: poor males, exclusive/daily consumption during drought and famine.
  - **Prevention**: restrict sale of pure kesari dal (PFA/FSSAI); **detoxification** — soak overnight and discard the water, **parboiling/roasting** (moist heat destroys the toxin); avoid exclusive consumption — mix with cereals (not more than about one-third of cereal intake); education; **low-ODAP varieties** (e.g., LSD-1).
- **Vetch contamination**: seeds of Vicia sativa mixed with lentils contain neurotoxic principles — an adulteration-toxicant overlap.
- **Aflatoxin** — mycotoxin of **Aspergillus flavus/parasiticus** growing on **groundnut, maize, sorghum** in humid storage:
  - **Hepatotoxic and hepatocarcinogenic** (IARC Group 1); acute aflatoxicosis, and links described with Reye syndrome and kwashiorkor.
  - Control: dry storage (low moisture), reject mouldy grains, HACCP in value chains; regulatory limits are set by FSSAI at low ppb levels (**verify current standards**).

#### Adulterants and their diseases

| Adulterant | Commonly found in | Disease/effect |
|---|---|---|
| **Argemone oil** (Argemone mexicana; alkaloids sanguinarine/dihydrosanguinarine) | mustard oil | **Epidemic dropsy** — bilateral pitting oedema, glaucoma, cardiac failure |
| **Metanil yellow** (non-permitted dye) | turmeric, chilli powder | potential carcinogen; falsely colours food |
| **Lead chromate** | turmeric, sweets | **lead poisoning** (plumbism) — anaemia, colic, neuropathy |
| **Kesari dal** as staple | household diets | **neurolathyrism** |
| Mineral oil | edible oils | diarrhoea, malabsorption |
| Water/urea/starch | milk | dilution — nutritional and quality fraud |

#### Legal framework

- **Prevention of Food Adulteration Act, 1954 (PFA)** — the older consolidated law on food standards and adulteration penalties.
- Replaced by the **Food Safety and Standards Act, 2006 (FSS Act)**, implemented by the **Food Safety and Standards Authority of India (FSSAI)** — single authority for standards, licensing, surveillance and penalties; FSSAI publishes permissible limits and rapid detection methods (DART) for common adulterants.

#### Simple spot tests (FSSAI DART-style checks)

| Suspect adulterant | Quick test | Observation |
|---|---|---|
| Metanil yellow in turmeric/chilli | add concentrated hydrochloric acid to the extract | instant pink-violet colour |
| Argemone oil in mustard oil | concentrated nitric acid, shake | orange-red/brown colour in the acid layer |
| Starch in milk | iodine solution | blue colour |
| Iodine in salt | spot-kit reagent | colour change graded against the card |

(These are indicative classroom methods — the FSSAI DART manual is the reference for validated detection procedures.)

**Aflatoxin control in practice**: harvest and sun-dry grain promptly; keep storage moisture low (below about 10 per cent); store off the floor in aerated bins; sieve and reject mouldy or discoloured kernels; buy from certified lots; enforce FSSAI limits.

**Epidemic dropsy triad** (argemone poisoning): bilateral symmetrical pitting oedema + raised intraocular pressure (glaucoma) + cardiac failure — capillary damage from sanguinarine.

> Exam pearl: Pair each adulterant with its disease — argemone = epidemic dropsy, metanil yellow = turmeric dye, lead chromate = plumbism, kesari dal = lathyrism. The PFA-to-FSSAI transition is a favourite one-liner.`,
    },
    {
      id: "nutrition-t14",
      title: "Assessment of Nutritional Status of Individuals and Community",
      body: `Nutritional status is assessed by five complementary approaches — remember the framework **ABCDE**: Anthropometry, Biochemical, Clinical, Dietary, and Ecological/community data.

#### Anthropometry

| Measure | Use | Key cut-offs |
|---|---|---|
| Weight-for-age | underweight (0-5 y) | Gomez degrees; WHO z-scores |
| Height/length-for-age | stunting (chronic deficit) | HFA < -2 SD stunted |
| Weight-for-height | wasting (acute deficit) | WFH < -2 SD; below -3 severe |
| BMI (kg weight / m height squared) | adults | < 18.5 underweight; 23-24.9 overweight; 25 and above obese (Asian criteria, approximate) |
| MUAC | community screening, 6-59 months | < 11.5 cm SAM; 11.5-12.5 MAM |
| Head/chest circumference, skinfold thickness | growth monitoring, fat stores | supplementary measures |

#### Biochemical

- **Haemoglobin** — anaemia prevalence (WHO cut-offs: men < 13, non-pregnant women < 12, pregnancy < 11 g/dL).
- **Serum retinol** (below 20 mcg/dL = deficiency), serum albumin, ferritin/transferrin for iron stores, **urinary iodine** for iodine status (median 100-199 mcg/L adequate), specific vitamin assays where facilities exist.

#### Clinical

- General examination: pallor, oedema, weight loss; specific signs — Bitot spots, angular stomatitis, glossitis, gum bleeding, flaky-paint dermatosis, phrynoderma, mottled enamel (fluorosis), goitre.
- Clinical signs are late indicators — they confirm what anthropometry suspects.

#### Dietary

- **24-hour recall** (quick, community-friendly), **food frequency questionnaire**, **weighment of raw/cooked food** (accurate, for research), diet histories; compare intake against ICMR RDA tables.

#### Ecological / community

- Vital statistics (infant mortality is a sensitive indirect indicator), NFHS and NIN survey data, prevalence of deficiency signs, food production and consumption data, market prices of staples.

> Exam pearl: "How will you assess the nutritional status of a community?" is a recurring 6-10 m question. Head the answer ABCDE, give one instrument + one cut-off per method, and close with NFHS-5 as the current national data source.`,
    },
  ],

  // ───────────────────────────── QUESTIONS ─────────────────────────────
  questions: [
    {
      id: "nutrition-q01",
      marks: 10,
      text: "Define protein-energy malnutrition. Classify PEM (Gomez, Waterlow, WHO z-scores, MUAC) and outline the WHO management of severe acute malnutrition.",
      answer: `1. **Definition + spectrum** — PEM is the range of disorders from mild underweight to severe wasting/oedema due to energy and protein deficit; forms: kwashiorkor (oedematous), marasmus (non-oedematous), marasmic-kwashiorkor (mixed); programme terms MAM and SAM. (1.5 m)
   - **Causes**: poverty and food insecurity, dilute feeds, early weaning, precipitating infections (measles, diarrhoea), maternal illiteracy, large family size.
2. **Gomez classification** — actual weight as % of expected weight-for-age (Harvard 50th percentile): 90-110 normal; 75-90 Grade I mild; 60-75 Grade II moderate; <60 Grade III severe. Draw the small table. (2 m)
3. **Waterlow** — wasting = weight-for-height deficit (acute, recent); stunting = height-for-age deficit (chronic). (1.5 m)
4. **WHO z-scores** — weight-for-age < -2 SD underweight (< -3 severe); weight-for-height < -2 SD wasting; height-for-age < -2 SD stunting; bilateral pitting oedema = SAM by definition. (1.5 m)
5. **MUAC** — <11.5 cm SAM (red tape); 11.5-12.5 MAM (yellow); >13.5 normal (green); field tool for 6-59 months. (1 m)
6. **Marasmus vs kwashiorkor mini-table** — age, oedema, weight, skin/hair, appetite, prognosis (6 rows). (1 m)
7. **SAM management (WHO 10 steps)** — stabilisation: treat hypoglycaemia, hypothermia, dehydration (ReSoMal), electrolytes, infection (antibiotics), micronutrients (defer iron), cautious F-75 feeding; rehabilitation: F-100/RUTF catch-up growth, sensory stimulation, follow-up; community management through CMAM/OTP. (1.5 m)
   - Stabilisation phase: F-75 feeds, ReSoMal for dehydration, broad-spectrum antibiotics even without fever, vitamin A and zinc, iron deferred acutely.
   - Rehabilitation: F-100 or RUTF catch-up (up to 150-220 kcal/kg/day), play and mother's involvement, discharge when oedema resolved and WFH >= -2 SD (per protocol).
   - Community: CMAM — outpatient therapeutic programme (RUTF) for uncomplicated SAM; stabilisation centre for complicated SAM; supplementary feeding for MAM.`,
      mapId: "nutrition-m01",
      tag: "classic LAQ",
    },
    {
      id: "nutrition-q02",
      marks: 10,
      text: "Discuss vitamin A in nutrition — functions, sources and RDA. Describe xerophthalmia (classification) and the National Vitamin A Prophylaxis Programme.",
      answer: `1. **Functions, sources, RDA** — rhodopsin/vision, epithelial integrity, immunity, growth; sources: liver, egg, butter + carotenoids in GLV, carrot, papaya, mango; RDA ~600-1000 mcg RE/day adults (as per ICMR/NIN — verify current table). (2 m)
2. **VAD as public health problem (WHO criteria)** — night blindness >=1% (children 24-71 months) or Bitot spots >0.5%, or serum retinol <20 mcg/dL in >=15% of population. (1 m)
   - Interpretation: meeting even one criterion flags VAD as a public health problem that justifies a mass prophylaxis programme.
3. **Xerophthalmia classification table** — XN night blindness; X1B Bitot spots; X2 corneal xerosis; X3A ulcer <1/3 cornea; X3B ulcer >=1/3/keratomalacia; XS corneal scar; XF fundus changes. (2.5 m)
4. **Treatment doses** — 2 lakh IU on day 1, day 2 and day 14 (children 12 m+); 1 lakh IU schedule for 6-11 months; half dose below 6 months; X2 onwards = emergency. (1.5 m)
5. **National Vitamin A Prophylaxis Programme** — 1 lakh IU at 9 months with MR-1, then 2 lakh IU every 6 months till 5 years; delivered with immunization contacts and biannual rounds. (2 m)
6. **Supporting measures** — dietary diversification (GLV/fruits), fortification of staples, measles immunization, deworming, nutrition education, safe water. (1 m)
   - Link with National Deworming Day and Poshan Maah; monitor coverage and Bitot-spot prevalence as programme indicators.`,
      mapId: "nutrition-m02",
      tag: "classic LAQ",
    },
    {
      id: "nutrition-q03",
      marks: 10,
      text: "Explain how the quality of dietary protein is assessed. Add a note on the supplementary value of proteins.",
      answer: `1. **Concept of quality** — amino acid pattern vs body needs; essential amino acids (list 8 + histidine for infants); limiting amino acid: cereals lack lysine, pulses lack methionine/cystine. (2 m)
2. **Amino acid pattern / chemical score** — chemical score = limiting amino acid ratio of test protein to reference (egg/FAO pattern) x 100; egg = 100. (2 m)
3. **Biological Value** — % of absorbed protein retained; approximate values: egg ~90+, milk ~84, fish/meat ~75-80, cereals ~60s, legumes ~50s (state "approximate"). (2 m)
4. **NPU and PER** — NPU = BV x digestibility (egg highest ~90); PER = weight gain per gram protein fed to weanling rats over 28 days; casein PER 2.5 reference. (2 m)
5. **PDCAAS** — digestibility-corrected amino acid score; 1.0 = complete protein. (0.5 m)
6. **Supplementary value** — cereal + pulse complements limiting amino acids (pulse gives lysine; cereal gives sulphur amino acids); mixture BV exceeds either alone; examples dal-chawal, idli, roti-dal, khichdi. (1.5 m)
   - Practical implication: a vegetarian diet is adequate when cereal-pulse complementation is combined with milk and vegetables; add PDCAAS 1.0 for soy/egg as the modern corroboration.`,
      mapId: "nutrition-m03",
    },
    {
      id: "nutrition-q04",
      marks: 10,
      text: "List the national/community nutrition programmes operating in India with one line on each. Describe ICDS and PM POSHAN in detail.",
      answer: `1. **Programme list (one line each)** — Vitamin A Prophylaxis Programme; NNAPP + Anemia Mukt Bharat (6x6x6); NIDDCP (iodized salt); ICDS (1975, six services); MDM/PM POSHAN; Special Nutrition Programme; Applied Nutrition Programme; Balwadi Nutrition Programme; National Nutrition Policy 1993; NFSA 2013 entitlements; POSHAN Abhiyan/Mission Poshan 2.0; food fortification (+F). (4 m)
   - Classify the list as deficiency-control programmes (first three) versus feeding/policy programmes (the rest) — the classification itself earns presentation marks.
2. **ICDS in detail** — launched 1975; **six services**: supplementary nutrition, immunization, health check-up, referral, pre-school non-formal education, health and nutrition education; beneficiaries: children 6 m-6 y, pregnant and lactating women, adolescent girls (SAG/KSY); delivered by Anganwadi worker with growth monitoring. (3 m)
3. **PM POSHAN (MDM)** — renamed 2021; primary (1-5) 450 kcal + 12 g protein; upper primary (6-8) 700 kcal + 20 g protein per school day; classes 1-8 of government/government-aided schools; hot cooked locally sourced meal. (2.5 m)
4. **Close** — current convergence under Mission Saksham Anganwadi/POSHAN 2.0 with real-time monitoring and Poshan Maah. (0.5 m)`,
      mapId: "nutrition-m04",
      tag: "classic LAQ",
    },
    {
      id: "nutrition-q05",
      marks: 10,
      text: "Describe the spectrum of iodine deficiency disorders and discuss the control measures used in India.",
      answer: `1. **Definition** — IDD = all consequences of iodine deficiency, not just goitre; gravest harm is to the developing brain. (1.5 m)
2. **Spectrum table** — goitre (all ages, endemic areas); hypothyroidism; miscarriage/stillbirth/congenital anomalies; **endemic cretinism** (neurological: deaf-mutism, spastic diplegia; myxoedematous); deaf-mutism; impaired school performance; subclinical retardation. (3 m)
   - Cretinism detail: the neurological type follows maternal deficiency in early pregnancy; the myxoedematous type adds dwarfism and frank hypothyroidism.
3. **Mechanism + RDA** — low iodine -> low T4 -> TSH stimulation -> thyroid hyperplasia (goitre); adult RDA 150 mcg/day, higher in pregnancy (~220-250 mcg; verify current table). (1.5 m)
4. **Control: universal salt iodization** — standard iodine **30 ppm at production, >=15 ppm at consumer**; margin allows storage loss (heat, moisture); ban on non-iodized salt; double-fortified salt (iron + iodine); field **spot kit** plus iodometric titration for monitoring. (2 m)
5. **NIDDCP** — began as National Goitre Control Programme 1962; renamed NIDDCP 1992 to cover the whole spectrum; strategy: iodized salt supply, surveys of goitre prevalence, urinary iodine, household salt testing. (1.5 m)
6. **Close** — elimination goal: >=15 ppm iodine in >90% of household salts; sustainability requires continued surveillance. (0.5 m)`,
      mapId: "nutrition-m05",
      tag: "classic LAQ",
    },
    {
      id: "nutrition-q06",
      marks: 6,
      text: "Differentiate marasmus and kwashiorkor.",
      answer: `1. **Comparison table (8 rows)** — age of onset (<1 y vs 1-3 y); onset speed; precipitating cause; weight deficit (<60% vs 60-80%); **oedema** (absent vs present); skin/hair (dry atrophic skin, sparse hair vs flaky-paint dermatosis, flag sign); face (old-man vs moon face); appetite/mental state (preserved vs anorexic, apathetic); serum albumin and fatty liver (usually normal vs low albumin, fatty liver); prognosis (better vs worse). (5 m)
   - Oedema is the decisive row — weight alone misleads because oedema masks the wasting beneath.
2. **Marasmic-kwashiorkor** — intermediate form combining severe wasting with oedema. (0.5 m)
3. **Close** — both are SAM and require the WHO 10-step protocol; kwashiorkor has higher mortality. (0.5 m)`,
      mapId: "nutrition-m06",
    },
    {
      id: "nutrition-q07",
      marks: 6,
      text: "Define MUAC. Explain its cut-offs, colour coding and its role in classifying acute malnutrition.",
      answer: `1. **Definition + technique** — mid upper-arm circumference measured midway between acromion and olecranon with a colour-coded tape in children 6-59 months. (1.5 m)
2. **Why MUAC works** — needs no height or exact age, quick, usable by community volunteers/AWW, strong predictor of death risk. (1 m)
3. **Cut-off table** — <11.5 cm = SAM (red); 11.5-12.5 cm = MAM (yellow); 12.5-13.5 = mild/at risk; >13.5 cm = normal (green). (2 m)
4. **Programme linkage** — screening in ICDS/AMB; uncomplicated SAM -> outpatient therapeutic programme with RUTF; SAM with complications or massive oedema -> stabilisation centre; MAM -> supplementary feeding. (1.5 m)
   - The tape is colour-coded red-yellow-green: interpret the colour first, then act per the AMB protocol.`,
      mapId: "nutrition-m07",
    },
    {
      id: "nutrition-q08",
      marks: 6,
      text: "Differentiate food infection from food intoxication, with a table of agents, incubation periods and typical foods.",
      answer: `1. **Definitions** — food infection: live pathogen ingested multiplies in the body (typhoid, cholera, salmonellosis, hepatitis A/E, brucellosis, listeriosis, amoebiasis); food intoxication: illness from pre-formed toxin already in food. (1.5 m)
2. **Intoxication table** — Staph aureus 1-6 h (custards, processed meats — vomiting); B. cereus emetic 1-5 h (reheated rice); C. perfringens 8-16 h (meat stews — cramps, diarrhoea); C. botulinum 12-36 h (home-canned — DESC). (3 m)
   - Reasoning aid: short incubation means a pre-formed toxin; a long incubation means a live pathogen must multiply first.
3. **Others** — mushroom poisoning (Amanita — hepatotoxic); chemical poisoning (lead, arsenic, nitrites). (1 m)
4. **Close** — botulism DESC = diplopia, dysarthria, dysphagia, dyspnoea; give antitoxin urgently. (0.5 m)`,
      mapId: "nutrition-m08",
      tag: "repeated SAQ",
    },
    {
      id: "nutrition-q09",
      marks: 6,
      text: "Describe the National Nutritional Anaemia Prophylaxis Programme and the Anemia Mukt Bharat strategy (6x6x6).",
      answer: `1. **NNAPP (1970)** — prophylactic IFA to vulnerable groups (pregnant/lactating women, children) to prevent nutritional anaemia; anaemia defined by WHO Hb cut-offs (pregnancy <11 g/dL; severe <7 g/dL). (1 m)
2. **AMB 6x6x6 — beneficiaries with doses** — children 6-59 m: 1 ml IFA syrup biweekly (20 mg iron + 100 mcg FA per ml); children 5-9 y: weekly tablet (45 mg iron + 400 mcg FA); adolescents 10-19 y (WIFS): weekly tablet 100 mg iron + 500 mcg FA + biannual albendazole 400 mg; pregnant and lactating women: daily tablet 60 mg iron + 500 mcg FA (180 days + 180 days postpartum); women of reproductive age 20-24 y: weekly tablet. (2.5 m)
3. **6 interventions** — prophylactic IFA; deworming; year-round behaviour change communication; testing and treatment with digital tracking; mandatory food fortification; inter-sectoral convergence. (1.5 m)
   - Testing: Hb estimation at the nearest facility with digital tracking; confirmed anaemia treated per the clinical management protocol.
4. **6 institutional mechanisms + testing** — national AMB unit, technical centre, clinical management protocol, centre of excellence, nearest-facility Hb testing mandate, dedicated web page. (1 m)`,
      mapId: "nutrition-m09",
    },
    {
      id: "nutrition-q10",
      marks: 6,
      text: "Define balanced diet and RDA. Discuss the energy and protein requirements of an Indian adult as per ICMR-NIN 2020.",
      answer: `1. **Definitions** — balanced diet: all nutrients in required amounts/proportions with a margin, energy matched to expenditure; RDA: daily intake sufficient for ~97-98% healthy individuals of a given age/sex/physiological state (ICMR-NIN 2020). (2 m)
2. **Energy** — requirement = BMR x PAL (+ thermic effect); ICMR-NIN 2020: sedentary adult man ~2100 kcal, sedentary woman ~1800 kcal; extra in pregnancy/lactation; hedge with "verify current table". (1.5 m)
3. **Protein and fat** — protein ~0.83-1 g/kg = 55-60 g/day (10-15% of energy); visible fat 25-30 g/day; carbohydrate ~55-65% of energy. (1.5 m)
   - Energy distribution summary: carbohydrate 55-65 per cent, protein 10-15 per cent, fat 20-30 per cent of total energy.
4. **Food groups** — cereals/millets, pulses, milk, roots/tubers, GLV, other vegetables, fruits, fats/sugar in moderation; cereal-pulse mixing improves protein quality. (0.5 m)
5. **Caveat** — RDA values are periodically revised; quote with "approximately". (0.5 m)`,
      mapId: "nutrition-m10",
    },
    {
      id: "nutrition-q11",
      marks: 6,
      text: "Name the six services rendered by ICDS and its beneficiaries.",
      answer: `1. **Six services (one line each)** — (1) supplementary nutrition; (2) immunization; (3) health check-up; (4) referral services; (5) pre-school non-formal education; (6) health and nutrition education. (4.5 m)
   - All six are delivered together at the Anganwadi centre — hence the word "integrated" in the scheme's name.
2. **Beneficiaries** — children 6 months-6 years; pregnant and lactating mothers; adolescent girls under SAG/Kishori Shakti Yojana. (1 m)
3. **Delivery** — Anganwadi worker and helper at the AWC; growth monitoring and promotion at every contact. (0.5 m)`,
      mapId: "nutrition-m11",
    },
    {
      id: "nutrition-q12",
      marks: 6,
      text: "Write the iodized salt standards and describe how salt iodine is tested and monitored.",
      answer: `1. **Standards (FSSAI/PFA)** — iodine **30 ppm at production level**; **>=15 ppm at consumer level**; margin compensates iodine loss during transport/storage. (2 m)
2. **Why iodine is lost** — heat, humidity, coarse handling, open containers; hence storage advice (air-tight, dry, cool). (1 m)
3. **Testing** — field **spot-test kit** (semi-quantitative colour change at AWC/ANC/school level); **iodometric titration** for quantitative estimation in labs; testing under NIDDCP with periodic household surveys. (2 m)
   - Titration is the reference method; spot kits are for field screening — quote both levels for full marks.
4. **Programme measures** — universal salt iodization, ban on sale of non-iodized salt, double-fortified salt (iron + iodine) where goitre and anaemia coexist. (1 m)`,
      mapId: "nutrition-m12",
    },
    {
      id: "nutrition-q13",
      marks: 6,
      text: "What is food adulteration? Give common adulterants with the diseases they cause.",
      answer: `1. **Definition + law** — adulteration: addition/subtraction/substitution of inferior or harmful substances affecting food quality and safety; Prevention of Food Adulteration Act 1954 replaced by FSS Act 2006, enforced by FSSAI. (1.5 m)
2. **Table** — argemone oil in mustard oil -> **epidemic dropsy** (sanguinarine; bilateral pitting oedema, glaucoma, cardiac failure); **metanil yellow** in turmeric/chilli -> non-permitted carcinogenic dye; **lead chromate** in turmeric/sweets -> lead poisoning; **kesari dal** -> neurolathyrism; mineral oil in edible oils -> diarrhoea; water/urea in milk. (3.5 m)
   - Epidemic dropsy triad worth naming: bilateral pitting oedema + glaucoma + cardiac failure.
3. **Prevention** — FSSAI standards, surveillance and penalties; rapid detection kits (DART); consumer awareness; supply-chain licensing. (1 m)`,
      mapId: "nutrition-m13",
    },
    {
      id: "nutrition-q14",
      marks: 6,
      text: "Write a note on neurolathyrism and its prevention.",
      answer: `1. **Cause** — habitual consumption of Lathyrus sativus (kesari dal/grass pea); toxin **beta-ODAP (BOAA)**, a neuro-excitatory amino acid. (2 m)
2. **Clinical + epidemiology** — painless spastic paraparesis of lower limbs (upper motor neuron: scissor gait, adductor spasm, clonus), no sensory loss, irreversible; seen in poor males with exclusive/daily consumption during drought-famine months. (2 m)
3. **Prevention** — restrict/ban sale of pure kesari dal (PFA/FSSAI); **detoxification**: overnight soaking discarding water, parboiling/roasting (moist heat destroys toxin); avoid exclusive consumption — mix with cereals (about one-third limit); health education; low-ODAP varieties (LSD-1). (2 m)
   - The detoxification protocol came from ICMR studies; the low-ODAP variety is the permanent genetic solution.`,
      mapId: "nutrition-m14",
    },
    {
      id: "nutrition-q15",
      marks: 6,
      text: "Describe dental and skeletal fluorosis and their prevention.",
      answer: `1. **Optimum + sources** — fluoride optimum in drinking water ~0.5-1.0 mg/L; sources: water, tea, marine fish; WHO guideline value ~1.5 mg/L. (1.5 m)
2. **Dental fluorosis** — **mottled enamel** (white patches, pitting, brown discolouration) when excess fluoride (>1.5 ppm) is ingested during tooth formation in childhood; permanent, cosmetic. (2 m)
3. **Skeletal fluorosis** — chronic higher exposure: bone pain, stiffness, **genu valgum** (knock knee), kyphosis, spinal rigidity; endemic foci (e.g., Nalgonda, Andhra Pradesh). (1.5 m)
4. **Prevention** — alternate safe water source; **defluoridation**: Nalgonda technique (alum + lime + bleaching powder), activated alumina filters; community awareness. (1 m)
   - Viva trap: boiling water does NOT remove fluoride — only defluoridation or an alternate source works.`,
      mapId: "nutrition-m15",
    },
    {
      id: "nutrition-q16",
      marks: 4,
      text: "Explain the Gomez classification of protein-energy malnutrition.",
      answer: `1. **Basis** — actual weight as a percentage of expected weight-for-age (Harvard 50th percentile standard). (1.5 m)
2. **Degrees table** — 90-110% normal; 75-90% Grade I (mild); 60-75% Grade II (moderate); <60% Grade III (severe). (2 m)
3. **Limitations** — ignores height and oedema; needs accurate age and weight; Harvard standard outdated (WHO z-scores now preferred). (0.5 m)`,
      mapId: "nutrition-m16",
    },
    {
      id: "nutrition-q17",
      marks: 4,
      text: "What is RUTF? Describe its composition and role in community management of SAM.",
      answer: `1. **Definition + composition** — ready-to-use therapeutic food: oil-based paste (groundnut/peanut paste, milk powder, sugar, vegetable oil) fortified with vitamins and minerals; ~500-550 kcal/100 g (verify product standard). (2 m)
2. **Properties** — eaten directly without water or cooking; shelf-stable without refrigeration; hygienic packaging. (1 m)
3. **Role in CMAM** — uncomplicated SAM treated at home through outpatient therapeutic programmes with weekly follow-up; profile equivalent to F-100 with low water activity; complicated SAM still needs stabilisation centre (F-75). (1 m)`,
      mapId: "nutrition-m17",
    },
    {
      id: "nutrition-q18",
      marks: 4,
      text: "Write a note on food fortification in India.",
      answer: `1. **Definition + logo** — deliberate addition of micronutrients to widely consumed staples; FSSAI "+F" logo identifies fortified foods. (1 m)
2. **Staples and nutrients** — edible oil (vitamins A + D); milk (A + D); wheat flour/atta, maida (iron, folic acid, B12, zinc, vitamin A); rice (iron, folic acid, B12); salt (iodine; double-fortified salt adds iron). (2 m)
3. **Fortified rice in welfare schemes** — fortified rice kernels blended with normal rice and distributed through TPDS, MDM and other schemes in a phased rollout (2022-24; verify current status). (1 m)`,
      mapId: "nutrition-m18",
    },
    {
      id: "nutrition-q19",
      marks: 4,
      text: "State the nutritional norms of the PM POSHAN (Mid Day Meal) programme.",
      answer: `1. **Primary (classes 1-5)** — 450 kcal + 12 g protein per child per school day. (1.5 m)
2. **Upper primary (classes 6-8)** — 700 kcal + 20 g protein. (1.5 m)
3. **Programme frame** — renamed from Mid Day Meal to PM POSHAN (2021); classes 1-8 of government and government-aided schools; hot cooked meal with local menu, weekly variety, fortification encouraged, school nutrition gardens. (1 m)`,
      mapId: "nutrition-m19",
    },
    {
      id: "nutrition-q20",
      marks: 4,
      text: "What are goitrogens? Give examples and their public health significance.",
      answer: `1. **Definition + examples** — goitrogens are food constituents that interfere with iodine uptake or thyroid hormone synthesis; thiocyanates/goitrin in cabbage, cauliflower, broccoli, mustard; cassava (linamarin -> thiocyanate). (2 m)
2. **Significance** — aggravate endemic goitre in iodine-deficient areas; goitre from goitrogens does not fully respond to iodine alone. (1.5 m)
3. **Prevention** — iodized salt plus cooking (boiling/steaming reduces goitrogen activity); avoid very large raw crucifer/cassava intake. (0.5 m)`,
      mapId: "nutrition-m20",
    },
    {
      id: "nutrition-q21",
      marks: 4,
      text: "Write a short note on beriberi.",
      answer: `1. **Cause** — thiamine (vitamin B1) deficiency; classically associated with polished-rice diets; thiamine is a coenzyme in carbohydrate metabolism. (1 m)
2. **Dry beriberi** — symmetrical peripheral neuropathy: tingling, wrist drop/foot drop, weakness. (1 m)
3. **Wet beriberi** — high-output cardiac failure with oedema and breathlessness. (1 m)
4. **Infantile beriberi** — acute cardiac/neurological illness in breastfed infants (<6 months) of thiamine-deficient mothers; a medical emergency. Prevention: whole grains, pulses, yeast; avoid over-polishing of rice. (1 m)`,
      mapId: "nutrition-m21",
    },
    {
      id: "nutrition-q22",
      marks: 4,
      text: "Write a short note on pellagra.",
      answer: `1. **Cause** — niacin (vitamin B3) deficiency; tryptophan converts to niacin (60 mg tryptophan = 1 mg niacin equivalent); classic diets of maize/sorghum poor in both. (1 m)
2. **Clinical — the 3 Ds** — photosensitive symmetrical dermatitis on sun-exposed skin (Casal necklace); diarrhoea; dementia; untreated disease ends in death (fourth D). (2 m)
3. **Sources/prevention** — groundnut, cereals, milk (rich tryptophan), meat, eggs; balanced diet and fortification. (1 m)`,
      mapId: "nutrition-m22",
    },
    {
      id: "nutrition-q23",
      marks: 4,
      text: "Write a short note on scurvy.",
      answer: `1. **Cause** — vitamin C (ascorbic acid) deficiency; vitamin C is needed for collagen synthesis and enhances iron absorption. (1 m)
2. **Signs** — perifollicular haemorrhages, corkscrew (coiled) hairs, gum bleeding and hypertrophy, poor wound healing, joint pains, anaemia. (2 m)
3. **Sources + RDA** — amla, guava, citrus fruits, tomatoes, green leafy vegetables; adult RDA ~40 mg; destroyed by prolonged cooking; prevention: daily fresh fruits/vegetables. (1 m)`,
      mapId: "nutrition-m23",
    },
    {
      id: "nutrition-q24",
      marks: 2,
      text: "Define Recommended Dietary Allowance (RDA).",
      answer: `**RDA** is the average daily dietary intake sufficient to meet the nutrient requirement of nearly all (about 97-98%) healthy individuals of a given age, sex and physiological state; Indian values are set by the ICMR-NIN Expert Group (latest: RDA 2020) and are higher in pregnancy and lactation.`,
      mapId: "nutrition-m24",
    },
    {
      id: "nutrition-q25",
      marks: 2,
      text: "What are Bitot's spots?",
      answer: `Foamy, silvery-white triangular plaques on the bulbar conjunctiva lateral to the cornea (keratinised epithelium with gas-forming bacilli); they correspond to stage **X1B** of xerophthalmia and indicate vitamin A deficiency; treated with the standard high-dose vitamin A schedule (2 lakh IU on days 1, 2 and 14 for children above 12 months).`,
      mapId: "nutrition-m25",
    },
    {
      id: "nutrition-q26",
      marks: 2,
      text: "Name the three Ds of pellagra.",
      answer: `**Dermatitis** (photosensitive, symmetrical, Casal necklace), **diarrhoea**, **dementia** — death if untreated is the fourth D. Pellagra is niacin (vitamin B3) deficiency.`,
      mapId: "nutrition-m26",
    },
    {
      id: "nutrition-q27",
      marks: 2,
      text: "What is aflatoxin?",
      answer: `A mycotoxin produced by **Aspergillus flavus/parasiticus** growing on groundnut, maize and other cereals under humid storage; hepatotoxic and hepatocarcinogenic (IARC Group 1); control by dry storage, rejecting mouldy grains and FSSAI regulatory limits.`,
      mapId: "nutrition-m27",
    },
    {
      id: "nutrition-q28",
      marks: 2,
      text: "List the WHO five keys to safer food.",
      answer: `1. Keep clean. 2. Separate raw and cooked. 3. Cook thoroughly. 4. Keep food at safe temperatures. 5. Use safe water and raw materials.`,
      mapId: "nutrition-m28",
    },
    {
      id: "nutrition-q29",
      marks: 2,
      text: "What is the role of zinc in childhood diarrhoea (IMNCI)?",
      answer: `IMNCI advises **zinc 20 mg/day for 14 days** (10 mg/day for infants under 6 months) along with ORS for acute diarrhoea; it shortens the episode, reduces stool volume and prevents recurrence for the next 2-3 months.`,
      mapId: "nutrition-m29",
    },
    {
      id: "nutrition-q30",
      marks: 4,
      text: "How will you assess the nutritional status of a community?",
      answer: `1. **ABCDE framework** — anthropometric, biochemical, clinical, dietary and ecological methods; name one instrument for each. (3 m)
2. **Anthropometry with a cut-off** — weight/height/BMI (adult underweight < 18.5), MUAC (< 11.5 cm SAM in 6-59 m), weight-for-age. (0.5 m)
3. **Biochemical + ecological** — Hb, serum retinol, urinary iodine; NFHS/NIN surveys and IMR as indirect community indicators. (0.5 m)`,
      mapId: "nutrition-m30",
    },
  ],

  // ───────────────────────────── MAPS ─────────────────────────────
  maps: [
    {
      id: "nutrition-m01",
      qId: "nutrition-q01",
      title: "PEM Classifications + SAM Management",
      marks: 10,
      tree: `PEM: CLASSIFICATION + SAM MANAGEMENT (10M)
├── 1. Definition + spectrum
│   └── kwashiorkor / marasmus / mixed; MAM vs SAM
├── 2. Gomez (% expected weight-for-age)
│   ├── 90-110% normal
│   ├── 75-90% I degree (mild)
│   ├── 60-75% II degree (moderate)
│   └── <60% III degree (severe)
├── 3. Waterlow: wasting WFH (acute); stunting HFA
├── 4. WHO z-scores
│   ├── WFA < -2 underweight, < -3 severe
│   ├── WFH < -2 wasted; HFA < -2 stunted
│   └── bilateral pitting oedema = SAM
├── 5. MUAC (6-59 m)
│   └── <11.5 SAM / 11.5-12.5 MAM / >13.5 normal
├── 6. Marasmus vs kwashiorkor (6-row mini table)
└── 7. SAM management (WHO 10 steps)
    ├── stabilisation: hypoglycaemia, hypothermia,
    │   ReSoMal dehydration, electrolytes, infection,
    │   micronutrients (defer iron), cautious F-75
    ├── rehabilitation: F-100/RUTF catch-up; sensory
    │   stimulation, follow-up
    └── CMAM: OTP (RUTF) + stabilisation centre + SFP`,
      strategy: "~9 min. Two classification tables + one comparison table carry the marks; list all 10 steps in two sub-blocks.",
    },
    {
      id: "nutrition-m02",
      qId: "nutrition-q02",
      title: "Vitamin A Deficiency + Prophylaxis Programme",
      marks: 10,
      tree: `VITAMIN A DEFICIENCY + PROGRAMME (10M)
├── 1. Functions: rhodopsin vision, epithelium,
│   immunity, growth
├── 2. Sources + RDA ~600-1000 mcg RE
│   └── (as per ICMR/NIN - verify current table)
├── 3. VAD as public health problem (WHO)
│   ├── night blindness >=1% (24-71 m)
│   ├── Bitot spots >0.5%
│   └── serum retinol <20 mcg/dL in >=15%
├── 4. Xerophthalmia classification (table)
│   ├── XN night blindness
│   ├── X1B Bitot spots
│   ├── X2 corneal xerosis
│   ├── X3A ulcer <1/3 cornea
│   ├── X3B ulcer >=1/3 / keratomalacia
│   └── XS scar; XF fundus
├── 5. Treatment doses: 2 lakh IU d1, d2, d14
│   └── (>1 y); 1 lakh IU 6-11 m; half <6 m
├── 6. Prophylaxis programme: 1 lakh IU at 9 m
│   with MR-1; then 2 lakh IU every 6 m till 5 y
└── 7. Support: diet, fortification, measles vaccine,
    deworming, education`,
      strategy: "~9 min. The XN-XF table + dose boxes are the scoring engine; underline X2 as emergency.",
    },
    {
      id: "nutrition-m03",
      qId: "nutrition-q03",
      title: "Protein Quality Assessment",
      marks: 10,
      tree: `PROTEIN QUALITY ASSESSMENT (10M)
├── 1. Quality = essential AA pattern
│   ├── list 8 essential AAs (+histidine infants)
│   ├── limiting AA: cereals -> lysine
│   └── pulses -> methionine/cystine
├── 2. Amino acid pattern vs reference (egg/FAO)
├── 3. Chemical score: limiting AA ratio x 100
│   └── egg = 100
├── 4. Biological Value (% absorbed N retained)
│   ├── egg ~90+ (highest); milk ~84
│   ├── fish/meat ~75-80
│   ├── rice/wheat ~60s; legumes ~50s
│   └── (state: approximate textbook values)
├── 5. NPU = BV x digestibility (egg highest)
├── 6. PER: rat weight gain/g protein/28 d
│   └── casein = 2.5 reference
├── 7. Modern: PDCAAS (1.0 = complete)
└── 8. Supplementary value: cereal + pulse
    ├── pulse gives lysine; cereal gives S-AA
    └── dal-chawal, idli, roti-dal, khichdi`,
      strategy: "~9 min. One method-table with 5 rows + the complementary-value block at the end.",
    },
    {
      id: "nutrition-m04",
      qId: "nutrition-q04",
      title: "Community Nutrition Programmes",
      marks: 10,
      tree: `COMMUNITY NUTRITION PROGRAMMES (10M)
├── 1. Deficiency-control programmes (1 line each)
│   ├── Vitamin A prophylaxis (9 m + 6-monthly)
│   ├── Anaemia: NNAPP + AMB 6x6x6
│   └── NIDDCP: iodized salt 30/15 ppm
├── 2. ICDS (1975) - detail
│   ├── 6 services (list all, 1 line each)
│   ├── beneficiaries: 6 m-6 y + PLW + SAG girls
│   └── AWC + Anganwadi worker, growth monitoring
├── 3. MDM / PM POSHAN (2021)
│   ├── primary: 450 kcal + 12 g protein
│   └── upper primary: 700 kcal + 20 g protein
├── 4. Older schemes (1 line each)
│   ├── Special Nutrition Programme (1970-71)
│   ├── Applied Nutrition Programme (1963)
│   └── Balwadi Nutrition Programme (1970)
├── 5. Policy: NNP 1993; NFSA 2013 (5 kg, 3/2/1)
├── 6. POSHAN Abhiyan 2018 / Mission Poshan 2.0
└── 7. Fortification: +F logo; oil, milk, rice, DFS`,
      strategy: "~9 min. The one-line-each list is half the answer; then ICDS + PM POSHAN as two headed blocks.",
    },
    {
      id: "nutrition-m05",
      qId: "nutrition-q05",
      title: "IDD Spectrum + Control",
      marks: 10,
      tree: `IODINE DEFICIENCY DISORDERS + CONTROL (10M)
├── 1. Definition: all effects of iodine lack,
│   not just goitre; brain damage is the key harm
├── 2. Spectrum table
│   ├── goitre (endemic, all ages)
│   ├── hypothyroidism
│   ├── miscarriage / stillbirth / anomalies
│   ├── cretinism: neurological (deaf-mutism,
│   │   spastic) vs myxoedematous
│   └── poor school performance, subclinical IQ loss
├── 3. Mechanism 2 lines + RDA 150 mcg adult,
│   higher in pregnancy
├── 4. Control: universal salt iodization
│   ├── 30 ppm production, >=15 ppm consumer
│   ├── loss: heat, moisture, storage
│   ├── spot kit + titration monitoring
│   └── ban on non-iodized salt; DFS add-on
├── 5. NIDDCP: 1962 NGCP -> 1992 renamed;
│   surveys: goitre prevalence, urinary iodine
└── 6. Close: >90% household salt >=15 ppm = goal`,
      strategy: "~9 min. Spectrum as a 6-row table; salt standards and NIDDCP as two headed blocks.",
    },
    {
      id: "nutrition-m06",
      qId: "nutrition-q06",
      title: "Marasmus vs Kwashiorkor",
      marks: 6,
      tree: `MARASMUS vs KWASHIORKOR (6M)
├── 1. Comparison table (8 rows)
│   ├── age: <1 y vs 1-3 y
│   ├── onset: slow vs abrupt
│   ├── oedema: absent vs present (pitting)
│   ├── weight: <60% vs 60-80% (masked)
│   ├── face: old-man vs moon face
│   ├── skin/hair: atrophic, sparse hair vs
│   │   flaky-paint dermatosis + flag sign
│   ├── appetite/mind: preserved vs poor, apathetic
│   └── albumin/liver: ~normal vs low, fatty liver
├── 2. Prognosis: marasmus better; kwashiorkor worse
└── 3. Marasmic-kwashiorkor = intermediate form`,
      strategy: "~4.5 min. A single 8-row two-column table is the entire answer; bold the oedema row.",
    },
    {
      id: "nutrition-m07",
      qId: "nutrition-q07",
      title: "MUAC + SAM Classification",
      marks: 6,
      tree: `MUAC + ACUTE MALNUTRITION (6M)
├── 1. Definition: mid upper-arm circumference at
│   midpoint acromion-olecranon; tape measure
├── 2. Why: no height/age needed; quick; community
│   level; strong predictor of mortality
├── 3. Cut-offs (children 6-59 m)
│   ├── <11.5 cm = SAM (red)
│   ├── 11.5-12.5 cm = MAM (yellow)
│   ├── 12.5-13.5 cm = mild / at risk
│   └── >13.5 cm = normal (green)
└── 4. Programme link: AMB/ICDS screening -> SAM
    uncomplicated: OTP with RUTF; complicated or
    +++ oedema: stabilisation centre; MAM: SFP`,
      strategy: "~4 min. Cut-off table with colours; end with referral pathway arrows.",
    },
    {
      id: "nutrition-m08",
      qId: "nutrition-q08",
      title: "Food Infection vs Intoxication",
      marks: 6,
      tree: `FOOD INFECTION vs INTOXICATION (6M)
├── 1. Definitions
│   ├── infection: live microbe ingested, multiplies
│   └── intoxication: pre-formed toxin in food
├── 2. Intoxication table (4 rows)
│   ├── Staph aureus: 1-6 h; custards, meats;
│   │   vomiting dominant
│   ├── B. cereus: 1-5 h; reheated rice (emetic)
│   ├── C. perfringens: 8-16 h; meat stews;
│   │   cramps + diarrhoea
│   └── Botulism: 12-36 h; home-canned; DESC
├── 3. Food infections: typhoid, cholera,
│   salmonellosis, hepatitis A/E, amoebiasis,
│   brucellosis, listeriosis (1 line each)
└── 4. DESC = diplopia, dysarthria, dysphagia,
    dyspnoea; antitoxin urgently`,
      strategy: "~4.5 min. The 4-row incubation table is the core; then infections as a compact list.",
    },
    {
      id: "nutrition-m09",
      qId: "nutrition-q09",
      title: "Anaemia Prophylaxis + Anemia Mukt Bharat",
      marks: 6,
      tree: `ANAEMIA PROPHYLAXIS + AMB (6M)
├── 1. NNAPP (1970): IFA to vulnerable groups;
│   WHO cut-offs (P <11; severe <7 g/dL)
├── 2. AMB (2018): 6x6x6 - beneficiaries
│   ├── 6-59 m: 1 ml syrup biweekly (20 mg Fe/ml)
│   ├── 5-9 y: weekly tab (45 mg Fe + 400 mcg FA)
│   ├── 10-19 y (WIFS): weekly 100 mg Fe + 500 mcg
│   │   FA + biannual albendazole 400 mg
│   ├── pregnant/lactating: daily 60 mg Fe + 500
│   │   mcg FA; 180 d + 180 d postpartum
│   └── WRA 20-24 y: weekly tab
├── 3. 6 interventions: IFA, deworming, BCC,
│   testing/treatment, fortification, convergence
└── 4. 6 mechanisms: AMB unit, technical centre,
    protocol, CoE, facility testing, web page`,
      strategy: "~4.5 min. Dose table for 5 beneficiary groups = the marks; compress mechanisms to one line.",
    },
    {
      id: "nutrition-m10",
      qId: "nutrition-q10",
      title: "Balanced Diet + RDA",
      marks: 6,
      tree: `BALANCED DIET + RDA (6M)
├── 1. Definitions
│   ├── balanced diet: all nutrients in right
│   │   amounts + margin; energy balanced
│   └── RDA: covers 97-98% healthy (ICMR-NIN 2020)
├── 2. Energy (ICMR-NIN 2020)
│   ├── sedentary man ~2100 kcal
│   └── sedentary woman ~1800 kcal
├── 3. Protein 55-60 g (~0.83-1 g/kg);
│   visible fat 25-30 g; carb 55-65% energy
├── 4. Food groups: cereals, pulses, milk, GLV,
│   vegetables, fruits, fats/sugar minimal
└── 5. Hedge: values revised; write "approximately"`,
      strategy: "~4 min. Definitions + one small requirement table + food-group list.",
    },
    {
      id: "nutrition-m11",
      qId: "nutrition-q11",
      title: "ICDS Six Services",
      marks: 6,
      tree: `ICDS SERVICES (6M)
├── 1. Frame: launched 1975; AWC-led package
├── 2. Six services (1 line each)
│   ├── 1. supplementary nutrition
│   ├── 2. immunization
│   ├── 3. health check-up
│   ├── 4. referral services
│   ├── 5. pre-school non-formal education
│   └── 6. health & nutrition education
├── 3. Beneficiaries: 6 m-6 y children; pregnant
│   and lactating women; SAG adolescent girls
└── 4. Functionary: AWW + AWH; growth monitoring
    at every contact`,
      strategy: "~4 min. Number the six services exactly; one line on beneficiaries closes it.",
    },
    {
      id: "nutrition-m12",
      qId: "nutrition-q12",
      title: "Iodized Salt Standards + Testing",
      marks: 6,
      tree: `IODIZED SALT STANDARDS (6M)
├── 1. Standard (FSSAI/PFA)
│   ├── production level: 30 ppm iodine
│   └── consumer level: >=15 ppm
├── 2. Iodine loss: heat, humidity, open storage
│   └── hence the production-consumer margin
├── 3. Testing
│   ├── field spot kit: semi-quantitative colour
│   └── iodometric titration: quantitative
├── 4. Monitoring: NIDDCP; household + ANC checks;
│   urinary iodine surveys
└── 5. Measures: USI, ban on non-iodized salt,
    double-fortified salt (Fe + I)`,
      strategy: "~4 min. Two standards as a mini-table; then testing and monitoring blocks.",
    },
    {
      id: "nutrition-m13",
      qId: "nutrition-q13",
      title: "Food Adulteration + Diseases",
      marks: 6,
      tree: `FOOD ADULTERATION (6M)
├── 1. Definition + law: PFA 1954 -> FSS Act 2006,
│   FSSAI enforcement
├── 2. Table: adulterant | food | disease
│   ├── argemone oil | mustard oil | epidemic
│   │   dropsy (sanguinarine; oedema, glaucoma)
│   ├── metanil yellow | turmeric, chilli |
│   │   non-permitted carcinogenic dye
│   ├── lead chromate | turmeric, sweets |
│   │   lead poisoning (plumbism)
│   ├── kesari dal | staple diet | neurolathyrism
│   └── mineral oil | edible oils | diarrhoea
├── 3. Others: water/urea in milk; starch
└── 4. Prevention: FSSAI surveillance, DART kits,
    consumer awareness, penalties`,
      strategy: "~4.5 min. The adulterant-disease table (5 rows) is the scoring core.",
    },
    {
      id: "nutrition-m14",
      qId: "nutrition-q14",
      title: "Neurolathyrism",
      marks: 6,
      tree: `NEUROLATHYRISM (6M)
├── 1. Cause: Lathyrus sativus (kesari dal);
│   toxin beta-ODAP (BOAA), neuro-excitatory
├── 2. Clinical: painless spastic paraparesis (UMN)
│   ├── scissor gait, adductor spasm, clonus
│   └── no sensory loss; irreversible
├── 3. Epidemiology: poor males; exclusive daily
│   consumption; drought-famine months
└── 4. Prevention
    ├── restrict sale (PFA/FSSAI)
    ├── detoxification: soak overnight, discard
    │   water; parboil/roast (moist heat destroys)
    ├── mix with cereals (~1/3 limit); education
    └── low-ODAP varieties (LSD-1)`,
      strategy: "~4.5 min. Cause-clinical-prevention three blocks; prevention bullets carry half the marks.",
    },
    {
      id: "nutrition-m15",
      qId: "nutrition-q15",
      title: "Fluorosis",
      marks: 6,
      tree: `FLUOROSIS (6M)
├── 1. Optimum water fluoride 0.5-1.0 mg/L
│   (WHO guideline ~1.5 mg/L)
├── 2. Dental fluorosis: mottled enamel — white
│   patches, pitting, brown staining; formed when
│   excess ingested during tooth formation
├── 3. Skeletal fluorosis: bone pain, stiffness,
│   genu valgum, kyphosis, spinal rigidity;
│   endemic foci (Nalgonda)
└── 4. Control: alternate safe source;
    defluoridation — Nalgonda technique (alum +
    lime + bleach), activated alumina filters`,
      strategy: "~4 min. Two clinical blocks + one control block; quote both fluoride figures.",
    },
    {
      id: "nutrition-m16",
      qId: "nutrition-q16",
      title: "Gomez Classification",
      marks: 4,
      tree: `GOMEZ CLASSIFICATION (4M)
├── 1. Basis: weight as % of expected
│   weight-for-age (Harvard 50th percentile)
├── 2. Degrees
│   ├── 90-110% = normal
│   ├── 75-90% = I degree (mild)
│   ├── 60-75% = II degree (moderate)
│   └── <60% = III degree (severe)
└── 3. Limitation: no height/oedema; needs exact
    age; WHO z-scores preferred today`,
      strategy: "~2.5 min. Table of 4 degrees + 2 limitation lines.",
    },
    {
      id: "nutrition-m17",
      qId: "nutrition-q17",
      title: "RUTF",
      marks: 4,
      tree: `RUTF (4M)
├── 1. Definition: ready-to-use therapeutic food
├── 2. Composition: peanut paste + milk powder +
│   sugar + oil + micronutrients;
│   ~500-550 kcal/100 g
├── 3. Properties: eaten directly, no water/cooking;
│   shelf-stable, hygienic
└── 4. Use: uncomplicated SAM at home (OTP/CMAM),
    F-100-equivalent profile; complicated SAM
    still needs stabilisation centre`,
      strategy: "~2.5 min. Composition line + properties + one programme sentence.",
    },
    {
      id: "nutrition-m18",
      qId: "nutrition-q18",
      title: "Food Fortification",
      marks: 4,
      tree: `FOOD FORTIFICATION (4M)
├── 1. Definition + FSSAI "+F" logo
├── 2. Staples and nutrients
│   ├── oil: vitamins A + D
│   ├── milk: vitamins A + D
│   ├── atta/maida: iron, folic acid, B12, zinc
│   ├── rice: iron, folic acid, B12 (FRK)
│   └── salt: iodine; DFS adds iron
└── 3. Fortified rice via TPDS/MDM phased
    rollout 2022-24 (verify current status)`,
      strategy: "~2.5 min. Staple-nutrient mapping as a compact list; one policy line.",
    },
    {
      id: "nutrition-m19",
      qId: "nutrition-q19",
      title: "PM POSHAN Norms",
      marks: 4,
      tree: `PM POSHAN NORMS (4M)
├── 1. Primary (classes 1-5): 450 kcal + 12 g
│   protein per child per school day
├── 2. Upper primary (6-8): 700 kcal + 20 g protein
├── 3. Frame: renamed MDM -> PM POSHAN (2021);
│   classes 1-8 govt/aided schools
└── 4. Quality: hot cooked local menu, weekly
    variety, fortification encouraged, gardens`,
      strategy: "~2.5 min. Two norm lines verbatim; two context lines.",
    },
    {
      id: "nutrition-m20",
      qId: "nutrition-q20",
      title: "Goitrogens",
      marks: 4,
      tree: `GOITROGENS (4M)
├── 1. Definition: food substances interfering
│   with iodine uptake / hormone synthesis
├── 2. Examples: cabbage, cauliflower, broccoli,
│   mustard (thiocyanates, goitrin); cassava
│   (linamarin -> thiocyanate)
├── 3. Significance: worsen endemic goitre; does
│   not fully respond to iodine alone
└── 4. Prevention: iodized salt + cooking reduces
    activity; avoid large raw intake`,
      strategy: "~2.5 min. Definition + 2 example groups + 2 significance lines.",
    },
    {
      id: "nutrition-m21",
      qId: "nutrition-q21",
      title: "Beriberi",
      marks: 4,
      tree: `BERIBERI (4M)
├── 1. Cause: thiamine (B1) deficiency; polished
│   rice diets; carb-metabolism coenzyme
├── 2. Dry: symmetrical peripheral neuropathy,
│   wrist/foot drop
├── 3. Wet: high-output cardiac failure + oedema
├── 4. Infantile: acute cardiac/neuro illness in
│   breastfed infant (<6 m) of deficient mother
└── 5. Prevention: whole grains, pulses, yeast`,
      strategy: "~2.5 min. Cause + three forms as three bold mini-heads.",
    },
    {
      id: "nutrition-m22",
      qId: "nutrition-q22",
      title: "Pellagra",
      marks: 4,
      tree: `PELLAGRA (4M)
├── 1. Cause: niacin deficiency; 60 mg tryptophan
│   = 1 mg NE; maize/sorghum diets classic
├── 2. 3 Ds: photosensitive dermatitis (Casal
│   necklace), diarrhoea, dementia;
│   death = 4th D
└── 3. Sources/prevention: groundnut, cereals,
    milk, meat; balanced diet + fortification`,
      strategy: "~2.5 min. Cause line + 3 Ds as a bold triad + sources.",
    },
    {
      id: "nutrition-m23",
      qId: "nutrition-q23",
      title: "Scurvy",
      marks: 4,
      tree: `SCURVY (4M)
├── 1. Cause: vitamin C deficiency; collagen
│   synthesis + iron absorption
├── 2. Signs: perifollicular haemorrhage, corkscrew
│   hairs, gum bleeding/hypertrophy, poor wound
│   healing, joint pains
└── 3. Sources + RDA: amla, guava, citrus, GLV;
    ~40 mg adult; destroyed by long cooking`,
      strategy: "~2.5 min. Signs as one bold list of 5; sources + RDA close.",
    },
    {
      id: "nutrition-m24",
      qId: "nutrition-q24",
      title: "Define RDA",
      marks: 2,
      tree: `RDA (2M)
├── definition: average daily intake sufficient
│   for ~97-98% of healthy individuals
├── varies with age, sex, physiological state
└── set by ICMR-NIN Expert Group (RDA 2020)`,
      strategy: "~45 sec. Definition sentence + two qualifier lines.",
    },
    {
      id: "nutrition-m25",
      qId: "nutrition-q25",
      title: "Bitot Spots",
      marks: 2,
      tree: `BITOT SPOTS (2M)
├── foamy silvery-white triangular plaques on
│   bulbar conjunctiva lateral to cornea
├── = X1B stage of xerophthalmia (vitamin A
│   deficiency)
└── treat: high-dose vitamin A schedule`,
      strategy: "~45 sec. Appearance + stage code + treatment.",
    },
    {
      id: "nutrition-m26",
      qId: "nutrition-q26",
      title: "Three Ds of Pellagra",
      marks: 2,
      tree: `PELLAGRA 3 Ds (2M)
├── dermatitis (photosensitive, Casal necklace)
├── diarrhoea
└── dementia (4th D = death if untreated)`,
      strategy: "~30 sec. Three bold words + one qualifier each.",
    },
    {
      id: "nutrition-m27",
      qId: "nutrition-q27",
      title: "Aflatoxin",
      marks: 2,
      tree: `AFLATOXIN (2M)
├── mycotoxin of Aspergillus flavus/parasiticus
│   on groundnut, maize (humid storage)
├── hepatotoxic; hepatocarcinogen (IARC Group 1)
└── control: dry storage, reject mouldy grain,
    FSSAI limits`,
      strategy: "~45 sec. Source fungus + organ affected + one control line.",
    },
    {
      id: "nutrition-m28",
      qId: "nutrition-q28",
      title: "WHO 5 Keys to Safer Food",
      marks: 2,
      tree: `WHO 5 KEYS (2M)
├── 1. keep clean
├── 2. separate raw and cooked
├── 3. cook thoroughly
├── 4. keep food at safe temperatures
└── 5. use safe water and raw materials`,
      strategy: "~30 sec. Five numbered phrases, verbatim.",
    },
    {
      id: "nutrition-m29",
      qId: "nutrition-q29",
      title: "Zinc in Diarrhoea",
      marks: 2,
      tree: `ZINC IN DIARRHOEA (2M)
├── IMNCI: zinc 20 mg/day x 14 days (>6 m;
│   10 mg/day if <6 m), given with ORS
└── benefits: shorter episode; prevents
    recurrence for 2-3 months`,
      strategy: "~45 sec. Dose formula + two benefit lines.",
    },
    {
      id: "nutrition-m30",
      qId: "nutrition-q30",
      title: "Assess Nutritional Status of Community",
      marks: 4,
      tree: `NUTRITIONAL STATUS ASSESSMENT (4M)
├── ABCDE: anthropometry, biochemical, clinical,
│   dietary, ecological
├── 1. Anthropometry: weight, height, BMI (<18.5),
│   MUAC (<11.5 cm SAM), weight-for-age
├── 2. Biochemical: Hb, serum retinol, albumin,
│   urinary iodine
├── 3. Clinical: Bitot spots, stomatitis, goitre,
│   oedema, pallor
├── 4. Dietary: 24-h recall, FFQ, weighment
└── 5. Ecological: NFHS/NIN surveys; IMR indirect`,
      strategy: "~2.5 min. ABCDE as the spine; one tool + one cut-off per method.",
    },
  ],

  // ───────────────────────────── MCQs ─────────────────────────────
  mcqs: [
    {
      id: "nutrition-c01",
      q: "The energy yield of 1 gram of fat is:",
      options: ["4 kcal", "7 kcal", "9 kcal", "12 kcal"],
      answer: 2,
      expl: "Fat yields 9 kcal/g — the most concentrated energy source. 4 kcal/g is carbohydrate or protein, and 7 kcal/g is alcohol — the two standard distractors.",
      kind: "numerical",
    },
    {
      id: "nutrition-c02",
      q: "In children 6-59 months, severe acute malnutrition by MUAC is defined as:",
      options: ["Below 10.5 cm", "Below 11.0 cm", "Below 11.5 cm", "Below 12.5 cm"],
      answer: 2,
      expl: "MUAC < 11.5 cm = SAM (red zone). 12.5 cm is tempting because 11.5-12.5 cm defines moderate acute malnutrition, not severe.",
      kind: "numerical",
    },
    {
      id: "nutrition-c03",
      q: "The iodine content of iodized salt at the CONSUMER level should be at least:",
      options: ["30 ppm", "50 ppm", "10 ppm", "15 ppm"],
      answer: 3,
      expl: "Standard is >=15 ppm at consumer level; 30 ppm is the production-level value — the classic swap distractor, because iodine falls during storage and transport.",
      kind: "numerical",
    },
    {
      id: "nutrition-c04",
      q: "A child's actual weight is 60% of his expected weight-for-age. As per Gomez classification this is:",
      options: ["I degree (mild)", "II degree (moderate)", "III degree (severe)", "Normal"],
      answer: 2,
      expl: "Below 60% of expected weight-for-age = Grade III (severe). 60-75% is Grade II — the commonest confusion; compute the percentage first, then grade.",
      kind: "numerical",
    },
    {
      id: "nutrition-c05",
      q: "As per ICMR-NIN 2020, the energy requirement of a sedentary adult man is approximately:",
      options: ["1800 kcal/day", "2100 kcal/day", "2400 kcal/day", "2700 kcal/day"],
      answer: 1,
      expl: "ICMR-NIN 2020 revised sedentary man to about 2100 kcal. 1800 kcal is the sedentary woman's value, and 2400 approximates older/moderate-activity figures — verify current tables.",
      kind: "numerical",
    },
    {
      id: "nutrition-c06",
      q: "The iodine content of iodized salt at the PRODUCTION level should be:",
      options: ["15 ppm", "30 ppm", "50 ppm", "100 ppm"],
      answer: 1,
      expl: "30 ppm at production; by the consumer level it should still be >=15 ppm. The two paired values are routinely swapped between options.",
      kind: "numerical",
    },
    {
      id: "nutrition-c07",
      q: "The PM POSHAN (Mid Day Meal) norm for PRIMARY classes per child per school day is:",
      options: ["450 kcal + 12 g protein", "700 kcal + 20 g protein", "300 kcal + 8 g protein", "550 kcal + 15 g protein"],
      answer: 0,
      expl: "Primary 450 kcal + 12 g; 700 kcal + 20 g belongs to upper primary (classes 6-8) — the standard swap distractor.",
      kind: "numerical",
    },
    {
      id: "nutrition-c08",
      q: "WHO defines severe anaemia as haemoglobin below:",
      options: ["10 g/dL", "8 g/dL", "7 g/dL", "5 g/dL"],
      answer: 2,
      expl: "Severe anaemia = Hb < 7 g/dL (all groups). Moderate thresholds such as 10 g/dL are not the severe cut-off; in pregnancy anaemia itself starts below 11 g/dL.",
      kind: "numerical",
    },
    {
      id: "nutrition-c09",
      q: "Vomiting within 1-5 hours after eating reheated fried rice is classically due to:",
      options: ["Bacillus cereus (emetic type)", "Clostridium perfringens", "Salmonella typhimurium", "Vibrio cholerae"],
      answer: 0,
      expl: "B. cereus emetic toxin in reheated rice acts in 1-5 h. C. perfringens has a longer 8-16 h incubation with diarrhoea, and cholera is a water-borne infection, not a rice-linked intoxication.",
      kind: "theory",
    },
    {
      id: "nutrition-c10",
      q: "Botulism classically presents with:",
      options: ["Diplopia, dysarthria, dysphagia, dyspnoea", "Bloody diarrhoea and fever", "Angular stomatitis and glossitis", "Perifollicular haemorrhage"],
      answer: 0,
      expl: "The DESC formula (diplopia, dysarthria, dysphagia, dyspnoea) is the descending paralysis of C. botulinum neurotoxin from home-canned food. Bloody diarrhoea suggests invasive enteric infection, not botulism.",
      kind: "theory",
    },
    {
      id: "nutrition-c11",
      q: "The limiting amino acid in cereals is:",
      options: ["Lysine", "Methionine", "Tryptophan", "Threonine"],
      answer: 0,
      expl: "Cereals are short of lysine; pulses lack the sulphur-containing methionine/cystine — which is exactly why cereal + pulse mixtures have high supplementary value.",
      kind: "theory",
    },
    {
      id: "nutrition-c12",
      q: "Which food has the highest Biological Value of protein?",
      options: ["Egg", "Milk", "Rice", "Legumes"],
      answer: 0,
      expl: "Egg protein has BV around 90+ and serves as the reference protein. Milk (~84) is next; cereals and legumes fall far lower because of limiting amino acids and digestibility.",
      kind: "theory",
    },
    {
      id: "nutrition-c13",
      q: "Phrynoderma ('toad skin') is attributed to deficiency of:",
      options: ["Essential fatty acids (with B-complex lack)", "Vitamin C", "Iron", "Vitamin D"],
      answer: 0,
      expl: "Phrynoderma — follicular hyperkeratosis — is taught as EFA deficiency (with B-vitamin lack); historically it was linked to vitamin A, which is the tempting distractor in modern papers.",
      kind: "theory",
    },
    {
      id: "nutrition-c14",
      q: "Bitot's spots correspond to which stage of xerophthalmia?",
      options: ["XN", "X1B", "X2", "X3A"],
      answer: 1,
      expl: "Bitot spots = X1B. XN is night blindness (before spots), X2 is corneal xerosis, and X3A is corneal ulceration <1/3 — the progression sequence is the trap.",
      kind: "theory",
    },
    {
      id: "nutrition-c15",
      q: "Pellagra is caused by deficiency of:",
      options: ["Thiamine", "Riboflavin", "Niacin", "Folic acid"],
      answer: 2,
      expl: "Pellagra (3 Ds: dermatitis, diarrhoea, dementia) = niacin deficiency. Thiamine causes beriberi and riboflavin causes ariboflavinosis — one sign-set per vitamin.",
      kind: "theory",
    },
    {
      id: "nutrition-c16",
      q: "Angular stomatitis with magenta glossitis indicates deficiency of:",
      options: ["Niacin", "Riboflavin", "Pyridoxine", "Vitamin B12"],
      answer: 1,
      expl: "Ariboflavinosis (riboflavin/B2) gives angular stomatitis, cheilosis and magenta glossitis. Niacin produces the pellagra dermatitis — a different mucocutaneous picture.",
      kind: "theory",
    },
    {
      id: "nutrition-c17",
      q: "In the National Vitamin A Prophylaxis Programme, the first dose is:",
      options: ["1 lakh IU at 6 months", "1 lakh IU at 9 months with MR vaccine first dose", "2 lakh IU at 9 months", "2 lakh IU at 6 months"],
      answer: 1,
      expl: "1 lakh IU is given at 9 months along with MR-1; subsequent doses are 2 lakh IU every 6 months till 5 years. Giving 2 lakh as the first dose is the standard distractor.",
      kind: "theory",
    },
    {
      id: "nutrition-c18",
      q: "The WIFS tablet given weekly to adolescents (10-19 y) contains:",
      options: ["60 mg iron + 500 mcg folic acid", "100 mg iron + 500 mcg folic acid", "45 mg iron + 400 mcg folic acid", "20 mg iron + 100 mcg folic acid"],
      answer: 1,
      expl: "WIFS = weekly blue tablet 100 mg iron + 500 mcg FA plus biannual albendazole. Daily 60/500 is the pregnancy dose and weekly 45/400 is the 5-9-year AMB dose — near-miss distractors.",
      kind: "theory",
    },
    {
      id: "nutrition-c19",
      q: "As per IMNCI, the zinc schedule for acute diarrhoea in a child above 6 months is:",
      options: ["10 mg daily for 5 days", "20 mg daily for 14 days", "20 mg daily for 5 days", "40 mg daily for 7 days"],
      answer: 1,
      expl: "20 mg/day for 14 days (10 mg/day for infants <6 months). The 10 mg option tempts because it is correct only for younger infants — check the age first.",
      kind: "theory",
    },
    {
      id: "nutrition-c20",
      q: "The Gomez classification of PEM is based on:",
      options: ["Weight-for-height deficit", "Weight as a percentage of expected weight-for-age", "Height-for-age deficit", "MUAC"],
      answer: 1,
      expl: "Gomez uses actual weight as % of expected weight-for-age (Harvard standard). Weight-for-height is Waterlow wasting; height-for-age is Waterlow stunting.",
      kind: "theory",
    },
    {
      id: "nutrition-c21",
      q: "In the Waterlow classification, stunting refers to:",
      options: ["Weight-for-height deficit", "Height-for-age deficit", "Low MUAC", "Low serum albumin"],
      answer: 1,
      expl: "Stunting = height-for-age deficit (chronic deprivation); weight-for-height deficit is wasting (acute). MUAC is a separate field classification.",
      kind: "theory",
    },
    {
      id: "nutrition-c22",
      q: "F-100 therapeutic milk is used in which phase of SAM management?",
      options: ["Stabilisation phase", "Rehabilitation phase (catch-up growth)", "Only for dehydration correction", "Only for infants under 6 months"],
      answer: 1,
      expl: "F-100 (about 100 kcal/100 mL, higher protein) drives catch-up growth in rehabilitation; F-75 is the cautious stabilisation-phase feed — the paired distractor.",
      kind: "theory",
    },
    {
      id: "nutrition-c23",
      q: "RUTF (ready-to-use therapeutic food) provides approximately:",
      options: ["100 kcal per 100 mL", "75 kcal per 100 mL", "500-550 kcal per 100 g", "400 kcal per 100 g"],
      answer: 2,
      expl: "RUTF is a dense paste of about 500-550 kcal/100 g. 75 and 100 kcal per 100 mL are F-75 and F-100 liquid feeds respectively — different products.",
      kind: "theory",
    },
    {
      id: "nutrition-c24",
      q: "Epidemic dropsy (bilateral pitting oedema with glaucoma) follows consumption of:",
      options: ["Argemone oil adulterating mustard oil", "Aflatoxin in groundnut", "Metanil yellow in turmeric", "Kesari dal"],
      answer: 0,
      expl: "Sanguinarine alkaloids from argemone (prickly poppy) adulterating mustard oil cause epidemic dropsy. Kesari dal causes neurolathyrism and aflatoxin causes hepatotoxicity — pair each agent with its disease.",
      kind: "theory",
    },
    {
      id: "nutrition-c25",
      q: "Aflatoxin is produced by:",
      options: ["Aspergillus flavus", "Claviceps purpurea", "Aspergillus niger", "Candida albicans"],
      answer: 0,
      expl: "Aspergillus flavus/parasiticus on groundnut and maize produces aflatoxin. Claviceps purpurea produces ergot — the classic mycotoxin distractor.",
      kind: "theory",
    },
    {
      id: "nutrition-c26",
      q: "Which of the following is NOT one of the WHO five keys to safer food?",
      options: ["Keep clean", "Cook thoroughly", "Store cooked leftovers at room temperature for a week", "Use safe water and raw materials"],
      answer: 2,
      expl: "The keys require keeping food at SAFE temperatures — prolonged room-temperature storage allows bacterial multiplication. The other three are verbatim keys.",
      kind: "theory",
    },
    {
      id: "nutrition-c27",
      q: "The approximate adult RDA of vitamin C is:",
      options: ["10 mg", "40 mg", "100 mg", "400 mg"],
      answer: 1,
      expl: "About 40 mg/day for adults (ICMR-NIN; verify current table). 400 mcg is the folic acid dose for neural tube defect prevention — the unit swap is the trap.",
      kind: "numerical",
    },
    {
      id: "nutrition-c28",
      q: "The usual incubation period of salmonellosis (non-typhoid Salmonella food poisoning) is:",
      options: ["1-6 hours", "6-72 hours", "12-36 hours", "2-4 weeks"],
      answer: 1,
      expl: "Salmonellosis runs 6-72 h (commonly 12-36) because live bacteria must multiply in the gut. 1-6 h is Staph aureus pre-formed toxin; 2-4 weeks suggests amoebiasis — incubation length points to the agent.",
      kind: "numerical",
    },
    {
      id: "nutrition-c29",
      q: "Stunting in children under 5 years is defined as:",
      options: ["Weight-for-age < -2 SD", "Height-for-age < -2 SD", "Weight-for-height < -2 SD", "MUAC < 11.5 cm"],
      answer: 1,
      expl: "Stunting = height-for-age < -2 SD (chronic deficit). Weight-for-height deficit is wasting (acute) and weight-for-age deficit is underweight — the three z-scores are routinely swapped in options.",
      kind: "theory",
    },
    {
      id: "nutrition-c30",
      q: "As per ICMR-NIN (verify current table), the adult vitamin D requirement is approximately:",
      options: ["100 IU/day", "400-600 IU/day", "1000 IU/day", "5000 IU/day"],
      answer: 1,
      expl: "About 400-600 IU/day for adults assuming adequate sun exposure — hedge the figure as the committee revised vitamin D values upward in 2020. 100 IU is far too low and 5000 IU approaches therapeutic dosing.",
      kind: "numerical",
    },
  ],

  // ───────────────────────────── VIVA ─────────────────────────────
  viva: [
    {
      id: "nutrition-v01",
      q: "Spotting: you are handed a MUAC measuring tape. Identify it and interpret the colour bands.",
      points: [
        "Mid upper-arm circumference tape for children 6-59 months",
        "Red zone < 11.5 cm = severe acute malnutrition",
        "Yellow/orange zone 11.5-12.5 cm = moderate acute malnutrition",
        "Green > 12.5-13.5 cm upward = normal/at-risk depending on tape legend",
        "Measured midway between acromion and olecranon; SAM red -> refer to OTP",
      ],
      tag: "spotting",
    },
    {
      id: "nutrition-v02",
      q: "Spotting: an iodized salt spot-testing kit at the Anganwadi — how does it work and what are its limits?",
      points: [
        "Reagent dropper gives a colour change (blue/purple) if iodine (iodate/iodide) present",
        "Semi-quantitative: grade against colour card; not exact ppm",
        "Confirmatory quantitative test = iodometric titration",
        "Consumer-level standard >=15 ppm; production 30 ppm",
        "Used in NIDDCP monitoring at AWC/ANC/household level",
      ],
      tag: "spotting",
    },
    {
      id: "nutrition-v03",
      q: "Spotting: identify the FSSAI fortification logo and fortified rice kernels on a plate of rice.",
      points: [
        "+F logo marks an FSSAI-standard fortified food",
        "Fortified rice kernels (FRK) look like rice grains — extruded rice flour fortified with iron, folic acid, B12",
        "Blended with normal rice at a small fixed percentage for TPDS/MDM distribution",
        "Also fortified: oil and milk (A + D), atta (iron, FA, B12), iodized/double-fortified salt",
        "Purpose: community-level correction of micronutrient deficiency",
      ],
      tag: "spotting",
    },
    {
      id: "nutrition-v04",
      q: "Spotting: identify the therapeutic feed sachets — F-75, F-100 and RUTF — and say where each is used.",
      points: [
        "F-75: ~75 kcal/100 mL, low protein/sodium — stabilisation phase (complicated SAM)",
        "F-100: ~100 kcal/100 mL, higher protein — rehabilitation/catch-up phase",
        "RUTF: shelf-stable paste ~500-550 kcal/100 g — home treatment of uncomplicated SAM (OTP/CMAM)",
        "Iron deferred during acute stabilisation phase",
        "All given under WHO 10-step SAM protocol",
      ],
      tag: "spotting",
    },
    {
      id: "nutrition-v05",
      q: "Case-study: a 14-month-old has bilateral pitting oedema of feet, moon face and discoloured hair. Discuss.",
      points: [
        "Diagnosis: kwashiorkor — oedema alone classifies as SAM",
        "Expected findings: flaky-paint dermatosis, flag sign of hair, apathy, anorexia, low serum albumin, fatty liver",
        "Complications to screen: hypoglycaemia, hypothermia, infection, dehydration, shock",
        "Management: stabilisation centre (oedematous SAM), F-75, antibiotics, micronutrients (defer iron), then F-100/RUTF catch-up",
        "Follow-up: oedema resolves as weight gain begins; counsel mother; immunization check",
      ],
      tag: "case-study",
    },
    {
      id: "nutrition-v06",
      q: "Case-study: a pregnant woman at a subcentre has Hb 8 g/dL. Outline your assessment and management.",
      points: [
        "Moderate anaemia in pregnancy (WHO anaemia < 11 g/dL; severe < 7 g/dL)",
        "Assess: diet, hookworm/malaria risk, menstrual history, prior IFA compliance, pallor signs",
        "Treatment: daily IFA tablet 60 mg iron + 500 mcg folic acid, continue 180 days; deworm after first trimester (albendazole 400 mg)",
        "Counsel: vitamin C-rich food with meals, avoid tea/coffee with meals",
        "Repeat Hb after 4-6 weeks; if < 7 g/dL or worsening -> facility for parenteral iron/blood; plan institutional delivery",
      ],
      tag: "case-study",
    },
    {
      id: "nutrition-v07",
      q: "Case-study: a sailor on a long voyage presents with gum bleeding and perifollicular haemorrhages. Discuss.",
      points: [
        "Diagnosis: scurvy — vitamin C deficiency after months without fresh produce",
        "Expected findings: corkscrew (coiled) hairs, perifollicular haemorrhage, gum hypertrophy/bleeding, poor wound healing, joint pain",
        "Pathophysiology: ascorbic acid needed for collagen synthesis",
        "Management: vitamin C supplementation (loading dose followed by ~100 mg/day; verify current protocol), recovery within weeks",
        "Prevention: daily fresh fruits/vegetables (amla, guava, citrus); adult RDA ~40 mg",
      ],
      tag: "case-study",
    },
    {
      id: "nutrition-v08",
      q: "Exercise: a 2-year-old weighs 8.4 kg; expected weight-for-age is 12 kg. Give the Gomez grade.",
      points: [
        "Percentage of expected = 8.4/12 x 100 = 70%",
        "70% falls in 60-75% band = Gomez Grade II (moderate PEM)",
        "Grades: 90-110 normal; 75-90 I; 60-75 II; <60 III",
        "Add: check for oedema — its presence would reclassify as SAM regardless of grade",
      ],
      tag: "exercise",
    },
    {
      id: "nutrition-v09",
      q: "Exercise: an adult eats 60 g protein on a 2100 kcal diet. Compute the protein calories and comment.",
      points: [
        "Protein energy = 60 x 4 = 240 kcal",
        "Proportion = 240/2100 x 100 = about 11.4% of energy",
        "Recommended: protein 10-15% of total energy — this diet is adequate",
        "Adult protein need ~0.83-1 g/kg (about 55-60 g/day); 60 g meets it",
        "Quality note: mix cereals and pulses to complete the amino acid pattern",
      ],
      tag: "exercise",
    },
    {
      id: "nutrition-v10",
      q: "Define food, nutrition, nutrient and balanced diet.",
      points: [
        "Food: any solid/liquid which when swallowed and assimilated nourishes the body",
        "Nutrition: science of food and its relationship to health",
        "Nutrient: chemical substance in food providing energy/essential material",
        "Balanced diet: all nutrients in required amounts and proportions, with safety margin, energy balanced",
      ],
      tag: "viva",
    },
    {
      id: "nutrition-v11",
      q: "Name the methods of assessing protein quality.",
      points: [
        "Amino acid pattern / chemical score (egg = 100)",
        "Biological Value — % absorbed protein retained (egg ~90+)",
        "Net Protein Utilization = BV x digestibility",
        "Protein Efficiency Ratio — rat weight gain/g protein; casein = 2.5",
        "Modern: PDCAAS (1.0 = complete protein)",
      ],
      tag: "viva",
    },
    {
      id: "nutrition-v12",
      q: "Visible vs invisible fat, and the essential fatty acids?",
      points: [
        "Visible fat: cooking oils/ghee/butter added deliberately (~25-30 g/day adult)",
        "Invisible fat: fat inherent in cereals, milk, eggs, meat, nuts",
        "Essential fatty acids: linoleic (omega-6) and alpha-linolenic (omega-3)",
        "Sources: vegetable oils, flaxseed, GLV; DHA/EPA from fish",
        "Deficiency: phrynoderma (toad skin), poor growth",
      ],
      tag: "viva",
    },
    {
      id: "nutrition-v13",
      q: "List the WHO 10 steps of SAM management.",
      points: [
        "Treat/prevent hypoglycaemia",
        "Treat/prevent hypothermia",
        "Treat/prevent dehydration (ReSoMal)",
        "Correct electrolyte imbalance",
        "Treat infection (antibiotics even without fever)",
        "Give micronutrients (defer iron acutely)",
        "Cautious feeding with F-75",
        "Catch-up growth with F-100/RUTF",
        "Sensory stimulation and emotional support",
        "Follow-up after discharge",
      ],
      tag: "viva",
    },
    {
      id: "nutrition-v14",
      q: "Give the IDD spectrum and the iodized salt standards.",
      points: [
        "Spectrum: goitre, hypothyroidism, miscarriage/stillbirth, congenital anomalies, endemic cretinism (neurological/myxoedematous), deaf-mutism, impaired cognition",
        "Adult iodine requirement 150 mcg/day; higher in pregnancy",
        "Salt standard: 30 ppm iodine at production; >=15 ppm at consumer",
        "NIDDCP: universal salt iodization, ban on non-iodized salt, spot-kit/titration monitoring",
        "Elimination goal: >90% household salt >=15 ppm",
      ],
      tag: "viva",
    },
    {
      id: "nutrition-v15",
      q: "Name the six ICDS services and its beneficiaries.",
      points: [
        "Supplementary nutrition",
        "Immunization",
        "Health check-up",
        "Referral services",
        "Pre-school non-formal education",
        "Health and nutrition education",
        "Beneficiaries: children 6 m-6 y; pregnant and lactating women; adolescent girls (SAG)",
      ],
      tag: "viva",
    },
    {
      id: "nutrition-v16",
      q: "Rapid-fire: name the national nutrition-deficiency control programmes with one key fact each.",
      points: [
        "Vitamin A Prophylaxis Programme: 1 lakh IU at 9 months with MR-1, then 2 lakh IU 6-monthly till 5 years",
        "Anaemia: NNAPP 1970 + Anemia Mukt Bharat 2018 (6x6x6 strategy)",
        "NIDDCP: iodized salt 30 ppm production / 15 ppm consumer",
        "POSHAN Abhiyan 2018: reduce stunting/undernutrition 2%, anaemia 3%, LBW 2% per annum",
        "Mission Poshan 2.0 (2021): merged schemes, first-1000-days focus, Saksham Anganwadi",
      ],
      tag: "viva",
    },
  ],
};
