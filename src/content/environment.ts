import type { Topic } from "./types";

/**
 * Topic 2 — Environment and Health
 * Sources: K Park 27e Ch. 14-18 — Water, Air, Radiation, Waste (****),
 * IAPSM TB 3e (***), BMW Management Rules 2016, MoEFCC (**),
 * IS 10500:2012 BIS drinking water standards (**), CPCB AQI guidelines (**)
 */
export const environment: Topic = {
  id: "environment",
  num: 2,
  title: "Environment and Health",
  short: "Environment",
  section: "B",
  icon: "TreePine",
  intro:
    "Environment is the pure-recall goldmine of PSM: water purification, air pollution and the AQI, noise limits, radiation units and waste disposal are asked year after year in both theory papers and practical spotting. This block follows K Park's environment chapters — water, air, noise, radiation, and disposal of solid, biomedical and liquid waste — with Indian legislation (BMW Rules 2016, Noise Rules 2000, IS 10500:2012) woven in. Master the comparison tables (sand filters, BMW colour bins, disposal methods, sewage processes, AQI bands) and most of this unit writes itself.",
  refs: [
    "K Park 27e, Ch. 14-18 (Environment chapters) ****",
    "IAPSM TB 3e ***",
    "BMW Management Rules 2016 (MoEFCC) **",
    "IS 10500:2012 BIS drinking water standards **",
    "CPCB AQI guidelines **",
  ],

  // ───────────────────────────── THEORY ─────────────────────────────
  theory: [
    {
      id: "environment-t01",
      title: "Water — Sources and Impurities",
      body: `**Water** is the most essential environmental factor for life. An individual needs roughly **2-2.5 litres of drinking water per day**, but the community demand is far larger: the planning norm is about **135 litres per capita per day (lpcd)** for urban systems with sewerage and about **55 lpcd** for rural supply (approximate CPHEEO/BIS norms — quote as "approx").

#### Sources of water

| Source | Examples | Character |
|---|---|---|
| **Rain** | Rainwater harvesting tanks | Naturally the **purest** water, but on falling it picks up gases, dust and microbes; erratic and hard to store |
| **Surface water** | Rivers, lakes, ponds, tanks, reservoirs, sea | The **most polluted** source — silt, sewage, industrial effluent, bathing and washing; needs the **full treatment chain** |
| **Ground water** | Dug wells, bore wells, tube wells, springs | Percolation filters it — usually **clear and bacteriologically good**, but often rich in dissolved salts: **hardness, fluoride, arsenic, nitrates** |

#### Impurities in water
Classify impurities by their physical state — this 4-point list is itself an exam answer:

1. **Suspended** — silt, clay, organic debris; cause **turbidity** (measured in NTU) and colour.
2. **Dissolved** — calcium and magnesium salts (**hardness**), iron, **arsenic**, **fluoride**, nitrates; dissolved gases (CO2, H2S) cause taste and odour.
3. **Colloidal** — fine particles that resist settling; carry colour, taste and odour.
4. **Biological** — bacteria, viruses, protozoa (Giardia, Entamoeba), helminth ova; these cause the **water-related diseases**.

#### Why the source matters
- Surface water → full chain: **storage → coagulation/filtration → chlorination**.
- Ground water → often only **disinfection** plus corrective measures (defluoridation, softening) for excess salts.
- Rain → needs safe storage and first-flush diversion.

#### How much water does a community need?

| Use | Approx planning norm |
|---|---|
| Drinking and cooking | 2-2.5 L per person per day |
| Full domestic use — rural, no sewerage | approx 55 lpcd |
| Urban supply with sewerage | approx 135 lpcd |
| Hospitals | approx 450 L per bed per day |
| Schools | approx 45 L per student per day |

(These are approximate CPHEEO/BIS planning norms — always present them as "approx".)

#### Protecting a village well (classic viva)
- Site the well **15-25 m** from latrines, cattle sheds and drains, and **uphill** of pollution sources.
- Provide a **parapet wall** (approx 1 m high), a plastered **drainage platform** sloping away from the well, a tight-fitting **cover**, and a dedicated pot-and-chain or hand pump.
- During epidemics, chlorinate the well with the **pot method** and verify residual chlorine by chloroscope.

#### Programme and regional context
- **Jal Jeevan Mission (Har Ghar Jal)** aims at functional household tap connections for every rural home; surveillance runs through **field testing kits (FTK)** and PHC-level water quality monitoring.
- Regional relevance (Gujarat/Saurashtra): much of Saurashtra depends on deep tube wells and tank (check-dam) water — ground water here is prone to **fluoride, nitrate and salinity excess**, and rainwater harvesting through check dams and rooftop tanks is the classical local adaptation. Quote this line if a state-flavoured essay appears.
- Concept to close with: **quantity and quality are different problems** — a water-washed disease needs more litres, not cleaner litres.

#### Field checklist for a water source inspection
- Source type and protection (parapet, cover, drainage platform); distance from latrines and drains.
- Turbidity by eye or turbidity rod; **residual chlorine by chloroscope at the point of use** — the single most informative field test.
- Household storage practice — narrow-mouthed vessel with tap or ladle, no hand-dipping.
- Community complaints (taste, colour, smell) are often the earliest warning of pollution.

#### Burden line to open essays
- Unsafe water, sanitation and hygiene (WASH) remain among the leading global risk factors for death and DALYs; diarrhoeal disease still kills hundreds of thousands of under-five children each year (WHO estimates — quote as "approx").

> Exam pearl: Open any water answer with "the source decides the treatment". Then classify impurities in 4 groups. Both lines cost nothing and set up full marks.`,
    },
    {
      id: "environment-t02",
      title: "Water-related Diseases — the Bradley Classification",
      body: `Water causes disease in **four different ways**; the classification by **Bradley (WHO expert group)** is the standard exam framework. Every class needs **two examples** — examiners count them.

| Class | Mechanism | Examples (2 each) |
|---|---|---|
| **1. Waterborne** | Pathogen is **ingested with the water** | Cholera, typhoid (also hepatitis A and E, giardiasis, polio) |
| **2. Water-washed (water-scarce)** | Disease follows **insufficient water for washing/hygiene** | Trachoma, scabies (also skin sepsis, louse-borne typhus, conjunctivitis) |
| **3. Water-based** | An aquatic organism is **part of the parasite life cycle** | Schistosomiasis (snail host), guinea worm (copepod host) |
| **4. Water-related insect vectors** | Insects that **breed in or near water** transmit the disease | Malaria (Anopheles), dengue/filariasis (Aedes/Culex); also onchocerciasis (Simulium) |

#### Why the classification is practical
It tells you **which control works** for each class:

- **Waterborne** → make the water itself safe: purification, chlorination, safe storage.
- **Water-washed** → **quantity of water matters more than quality**: increase supply, build washing facilities, health education on hygiene.
- **Water-based** → avoid skin contact with infested water; snail control; filter out copepods (cloth filtration for guinea worm).
- **Vector-related** → **vector control**: drain breeding places, larvicides, insecticide-treated nets.

**Disease burden note**: diarrhoeal disease remains a leading cause of child deaths in India; safe water, sanitation (Swachh Bharat) and ORS/Zinc form the control triad.

#### Example diseases mapped to their class

| Disease | Class | Key point |
|---|---|---|
| Cholera, typhoid | Waterborne | Ingestion; chlorination works |
| Hepatitis A and E | Waterborne | Faecal-oral; epidemic jaundice |
| Trachoma | Water-washed | Needs water for face washing |
| Scabies, skin sepsis | Water-washed | Quantity of water is the fix |
| Schistosomiasis | Water-based | Snail host; infection through skin while wading |
| Guinea worm (dracunculiasis) | Water-based | Copepod host; India certified free (2000) |
| Malaria, filariasis, dengue | Vector-related | Breeding in water, transmission by insect |
| Onchocerciasis | Vector-related | Simulium blackflies in fast-flowing streams |

#### The control message (write as the closing paragraph)
- Waterborne disease needs **water treatment**; water-washed disease needs **more water and hygiene education** — improving quality alone will not stop trachoma.
- Water-based and vector-related diseases are **not fixed by drinking safe water** — they need environmental engineering and vector control; this is why sanitation programmes pair latrines with drainage.
- Overlap is real: diarrhoeal disease appears in several classes, which is why the **safe water + sanitation package**, not any single measure, controls it.

> Exam pearl: The classic MCQ trap — schistosomiasis is water-BASED, not waterborne (the snail, not the act of drinking, transmits it). Safe pairs: cholera/typhoid = waterborne; trachoma/scabies = water-washed; schistosomiasis/guinea worm = water-based; malaria/dengue = vector-related.`,
    },
    {
      id: "environment-t03",
      title: "Water Quality Standards — IS 10500:2012",
      body: `Indian drinking water is judged against the **Bureau of Indian Standards specification IS 10500:2012**. Every parameter has an **acceptable limit** and, where no better source exists, a **permissible limit in absence of alternate source** ("relaxation").

#### Physical and chemical parameters (key values)

| Parameter | Acceptable | Permissible |
|---|---|---|
| Turbidity | 1 NTU | 5 NTU |
| **pH** | **6.5-8.5** | No relaxation |
| Total dissolved solids (**TDS**) | 500 mg/L | 2000 mg/L |
| Total hardness | 200 mg/L | 600 mg/L |
| Chloride | 250 mg/L | 1000 mg/L |
| **Fluoride** | 1.0 mg/L | 1.5 mg/L |
| **Nitrate** | 45 mg/L | No relaxation |
| Arsenic | 0.01 mg/L | No relaxation |
| Iron | 0.3 mg/L | No relaxation |

#### Residual chlorine
- Minimum **0.2 mg/L** free residual chlorine after the contact period; operational practice aims at **0.2-0.5 mg/L** at the consumer's end.

#### Bacteriological quality — the non-negotiable standard
- **E. coli / thermotolerant coliform: shall not be detectable in any 100 mL sample** ("E. coli nil per 100 mL").
- Indicator organisms (E. coli, coliforms) are used because direct pathogen testing is slow, costly and impractical; a single E. coli signals **faecal contamination** and failure of the supply.
- Water fit for drinking is judged bacteriologically FIRST — a chemically perfect water with coliforms is unfit.

#### More parameters from IS 10500:2012 (quote selectively)

| Parameter | Acceptable | Permissible |
|---|---|---|
| Sulphate | 200 mg/L | 400 mg/L |
| Manganese | 0.1 mg/L | 0.3 mg/L |
| Zinc | 5 mg/L | 15 mg/L |
| Colour | 5 Hazen units | 15 Hazen units |
| Odour and taste | Agreeable | Agreeable |
| Lead | 0.01 mg/L | No relaxation |
| Cadmium | 0.003 mg/L | No relaxation |

#### Why each parameter matters (one line each — viva gold)
- **pH** below 6.5 corrodes pipes (metal leaching); above 8.5 gives bitter taste and scaling.
- **TDS** above 500 mg/L makes water brackish; very high TDS causes gastrointestinal irritation.
- **Nitrate** above 45 mg/L causes **methaemoglobinaemia ("blue baby" syndrome)** in infants — the classic nitrate fact.
- **Fluoride** 1.0-1.5 mg/L marks the caries-to-fluorosis boundary (details in the fluoride section).
- **Arsenic** at 0.01 mg/L — chronic exposure causes skin lesions, hyperkeratosis and cancers (the eastern-India arsenic belt).
- **Turbidity** shields organisms from chlorine — clear the water first, then disinfect.

#### Judging bacteriological quality
- Indicator organisms stand in for pathogens: **E. coli = faecal origin**; coliforms survive longer and are easier to culture.
- WHO historically graded supplies on a **sample series** (zero coliform in 95% of samples); IS 10500:2012 simplifies this to **nil in any 100 mL sample**.
- Field surveillance uses the **H2S strip test** (blackening suggests faecal pollution) inside portable FTKs — cheap and fast, meant for screening, not confirmation.

#### Sampling rules (operational viva)
- Sample at the **consumer's end** (tap/standpost), not only at the treatment works — contamination creeps in through the pipes.
- Collect **100 mL in a sterile bottle containing sodium thiosulphate** (neutralizes residual chlorine so bacteria can grow in culture).
- After any pipe repair or suspected outbreak, **re-test until two consecutive samples are clear**.
- Chlorinate-and-retest cycle: raise the dose, flush the line, then repeat sampling.

> Exam pearl: The five repeatedly-asked values: **pH 6.5-8.5, TDS 500 mg/L, fluoride 1.0 mg/L, nitrate 45 mg/L, E. coli nil per 100 mL**. Quote turbidity 1 NTU and residual chlorine 0.2 mg/L for the full set.`,
    },
    {
      id: "environment-t04",
      title: "Large-scale (Community) Water Purification",
      body: `Community supplies treat water in a **chain**: storage/plain sedimentation → filtration → disinfection, plus supplementary steps. This is the single most repeated LAQ of the environment unit.

#### Step 1 — Storage / plain sedimentation
- Water is stored about **24 hours** in sedimentation tanks.
- Roughly **50-70% of suspended impurities** settle by gravity; a large share of bacteria (approx half) is also removed (values vary — hedge with "approx").
- **Coagulation** (for rapid sand systems): alum (approx 5-50 mg/L) forms **floc of aluminium hydroxide** which sweeps fine colloidal particles; flocculation then **primary sedimentation** remove the floc.

#### Step 2 — Filtration: slow sand vs rapid sand (the scoring table)

| Feature | **Slow sand filter** | **Rapid sand (gravity) filter** |
|---|---|---|
| Rate of filtration | 0.1-0.4 cubic m/hr | 3000-6000 L/hr per sq m |
| Pre-treatment | None (raw stored water) | Coagulation + sedimentation essential |
| **Vital layer (schmutzdecke)** | Present — biological purification | Absent |
| Effective size of sand | 0.2-0.35 mm | 0.45-0.70 mm |
| Cleaning | Scrape/skim top 1-2 cm of sand | **Backwashing** (water + air scour) |
| Space required | Large | Compact |
| Initial cost | Low | High |
| Skilled supervision | Minimal | Essential |
| Bacteriological quality | Excellent (approx 99% bacteria removed) | Good |
| Best use | Small towns, clear water | Cities, large or turbid supplies |

- The slow sand filter is **biological**: within 1-2 weeks ("ripening") a film of algae, bacteria and protozoa — the **vital layer (schmutzdecke)** — develops and consumes pathogens; it also removes turbidity, odour and taste.
- The rapid sand filter is largely **mechanical straining + adsorption**; rising loss of head signals washing. Algae in raw water is controlled by pre-chlorination or copper sulphate.

#### Step 3 — Disinfection (chlorination)
- The only step that leaves a **residual** protecting water inside the distribution pipes. Mechanism, chlorine demand, breakpoint and testing are detailed in the next section.

#### Supplementary steps (mention for full marks)
- **Aeration** — removes CO2 and H2S, improves taste, oxidizes iron/manganese.
- **Softening** for hard water (lime-soda, zeolite).
- **Defluoridation** where fluoride is excess (Nalgonda technique).
- **Surveillance** — test at the consumer's end against IS 10500 (E. coli nil per 100 mL).

#### Coagulation and sedimentation in detail
- The **jar test** on raw water fixes the optimum alum dose; practical doses approx **5-50 mg/L**.
- Alum reacts with bicarbonate alkalinity to form a sticky **floc of aluminium hydroxide** that enmeshes colloids and bacteria.
- **Flocculation** (slow paddle mixing, approx 20-30 min) grows the floc; **primary sedimentation tanks** (detention approx 2-4 h — approx) settle it out.
- Coagulation removes much of the turbidity, colour and a large share of bacteria — it lightens the load on the filters.

#### Additional filter comparison rows (use if space allows)

| Feature | Slow sand | Rapid sand |
|---|---|---|
| Principle | Biological action of the vital layer | Straining + adsorption |
| Gravel support layer | approx 15-30 cm | approx 30-45 cm |
| Ripening after cleaning | 1-2 weeks (poor output until ripe) | Immediate after backwash |
| Loss-of-head signal | Rising head loss → scrape the bed | approx 0.8-1 m → backwash (values vary) |
| Algae in raw water | Minor problem | Must be removed (pre-chlorination / copper sulphate) |
| Underdrain system | Simple lateral drains | Filter gallery + air scour |

- After filtration, water collects in the **filtered-water (clear-water) reservoir** and is chlorinated there before pumping to the service reservoir.

#### Why chlorination comes LAST
- If chlorine is added before filtration, the organic load consumes it and the residual disappears; chlorinating filtered water needs a smaller dose and leaves a **stable residual** for the distribution network.
- The order of the chain is itself a favourite one-mark item: **storage → coagulation → sedimentation → rapid filtration → chlorination → distribution**.

#### Slow sand filter construction (for the diagram)
- Clear-water zone approx 1-1.5 m over the bed; **fine sand bed approx 90 cm deep** (effective size 0.2-0.35 mm) on gravel approx 15-30 cm; lateral underdrains collect the filtrate.
- When head loss rises, the top 1-2 cm of sand is scraped off and later replaced — the vital layer then re-ripens over 1-2 weeks.
- Unsuitable for highly turbid raw water — the bed would clog within days.

#### Rapid sand washing sequence (quote the order)
- Close the influent → **air scour** to agitate the sand → **backwash** water from below to expand the bed and flush the floc out → settle → return to service (whole wash approx 10-15 min — approx).

> Exam pearl: Structure the LAQ as flow diagram on top → sand-filter comparison table in the centre → chlorination values (HOCl, 30 min contact, residual 0.2-0.5 mg/L) → supplementary line. Practise to finish in 9 minutes.`,
    },
    {
      id: "environment-t05",
      title: "Chlorination — Mechanism, Types and Testing",
      body: `**Chlorination** is the standard community disinfection: cheap, easy to dose, and the only method that leaves a measurable **residual** in the pipes.

#### Mechanism (write as 3 steps)
1. Chlorine + water → **hypochlorous acid (HOCl)** — the true germicide.
2. HOCl is small and uncharged → **penetrates the bacterial cell wall**.
3. It **inactivates sulfhydryl (SH) enzymes** → metabolic arrest → cell death.
- HOCl is roughly **80 times more effective** than the hypochlorite ion (OCl-) that predominates at alkaline pH — so chlorination works best near neutral pH.

#### Key terms (each is a potential 2-marker)
1. **Chlorine demand** = chlorine added MINUS residual chlorine remaining after the contact time. Demand rises with organic matter, ammonia and reducing agents in the water.
2. **Contact period** — at least **30 minutes** before supply.
3. **Residual chlorine** — free chlorine left after demand is met; ideal **0.2-0.5 mg/L**.
4. **Breakpoint chlorination** — the dose at which demand is fully satisfied; beyond it free residual rises in direct proportion to dose (curve in next section).
5. **Superchlorination** — several times the usual dose (free residual approx 1-5 mg/L) followed by **dechlorination** (sulphur dioxide, sodium thiosulphate, or activated carbon). Used for heavily polluted water and emergencies.
6. **Types of chlorination**: plain chlorination (raw water only), pre-chlorination (before filtration), post-chlorination (after filtration — the routine), double chlorination (both ends), superchlorination + dechlorination, breakpoint chlorination.

#### Testing residual chlorine
- **Horrock's apparatus**: orthotolidine solution added **drop by drop** to a fixed volume of water until the yellow-blue colour appears; the number of drops is converted by a built-in calibration into residual chlorine in mg/L. Field-simple, needs no electricity.
- **Chloroscope**: a comparator with orthotolidine reagent and colour discs read in mg/L — the classic practical spotting instrument (see viva cards).
- Orthotolidine (OTA) is a suspected carcinogen and is being replaced in routine work by the **DPD method** (N,N-diethyl-p-phenylenediamine), the current standard reagent.

#### Merits and demerits of chlorination
- Merits: cheap, easy, residual protection, proven against waterborne pathogens.
- Demerits: taste/odour complaints at high dose; less effective against **cyst-forming protozoa** (Giardia, Cryptosporidium) — filtration must do that job; chlorinated by-products with heavy organic load.

#### Chlorine compounds used in practice

| Compound | Available chlorine | Typical use |
|---|---|---|
| Bleaching powder (calcium hypochlorite) | approx 33% | Wells, small supplies |
| High-test hypochlorite (HTH) granules | approx 65-70% | Compact, storage-stable dosing |
| Sodium hypochlorite solution | approx 5-10% | Household and FTK dosing |
| Chlorine gas | approx 100% | Municipal chlorinators (skilled operation) |
| Chloramine (chlorine + ammonia) | slow release | Long pipelines, mild taste |

#### Practical dosing logic
- First work out the **chlorine demand** (dose minus residual after 30 min contact); add enough chlorine to satisfy demand AND leave **0.2-0.5 mg/L free residual**.
- Chlorination works best near neutral pH; alkaline water shifts chlorine to the weaker OCl- form and needs a bigger dose.
- For heavily polluted water: **superchlorinate** (free residual approx 1-5 mg/L), hold the contact time, then **dechlorinate** with sulphur dioxide, sodium thiosulphate or passage through activated carbon.
- Where a long pipeline is fed, ammonia is added deliberately: the **combined (chloramine) residual** decays slowly and reaches the tail-ends of the network.

#### Failure modes to mention (examiners like these)
- Overdosing → taste and odour complaints → people abandon the treated water (the commonest reason household chlorination fails).
- Underdosing or a short contact time → residual nil → coliforms return; always confirm by chloroscope AND bacteriological sampling.

#### A worked line (shows you understand demand)
- Example: 3 mg/L added, 0.4 mg/L residual after 30 min → **chlorine demand = 2.6 mg/L**; the supply is acceptable because the residual sits in the 0.2-0.5 mg/L band. If the residual were nil, raise the dose and retest.
- The **contact tank** must be baffled so no water short-circuits and every parcel gets the full 30 minutes.
- Municipal **gas chlorination** needs chlorinators, leak detection and trained staff — a safety-cabinet operation.

> Exam pearl: If asked "how do you know chlorination is adequate?" — answer with the measurable test: free residual **0.2-0.5 mg/L after 30 min contact**, confirmed by chloroscope/Horrock's, and nil coliform on culture.`,
    },
    {
      id: "environment-t06",
      title: "Small-scale (Household) Water Purification",
      body: `Household methods serve families, travellers, field staff and emergencies when a treated piped supply is unavailable.

#### 1. Boiling — the surest household method
- A vigorous **rolling boil for 5-10 minutes** kills bacteria, viruses, ova and even spores.
- Merits: complete reliability, no chemicals, no equipment.
- Demerits: fuel cost; altered taste (CO2 is driven off); **no residual protection** — recontamination is easy in stored water; scalding risk.

#### 2. Chemical disinfection
- **Bleaching powder** (calcium hypochlorite, approx **33% available chlorine**, white powder with chlorine smell): solution dosed to give a residual of **0.2-0.5 mg/L**. It loses strength on exposure to air and moisture — store airtight, cool and dark.
- **Well disinfection — the pot method**: a perforated earthen pot filled with a bleaching powder + sand mixture (with a small pebble to weight it) is lowered into the well; chlorine is released steadily for weeks and the pot is renewed roughly monthly. The "double pot" version slows release further.
- **Chloramine** (chlorine + ammonia): a weaker germicide than HOCl but far **more stable — residual persists through long pipelines**; fewer taste complaints; used by large city supplies.
- **Iodine**: 2% tincture, approx 2 drops per litre with 20-30 minutes contact — for travellers and emergencies; avoid long-term use, pregnancy and thyroid disease.

#### 3. Household filters
- Ceramic **candle filters** (porcelain/silica) remove suspended matter and most bacteria; cheap and popular.
- Maintenance is critical: an uncleaned candle grows **Pseudomonas** and worsens the water; no viral guarantee; **no residual**.

#### 4. Solar disinfection (SODIS)
- Clear **PET bottles** filled with **clear water** (turbidity must first be settled/filtered) are laid horizontally in full sunlight for **approx 6 hours** (2 days when cloudy); the combined UV-A and heat effect kills pathogens. WHO-endorsed household method for sunny regions.

#### 5. Others worth one line
- **Cloth filtration** — three-fold sari/cotton cloth removes copepods (guinea worm prevention) and reduces cholera vibrio attached to plankton.
- **Silver-impregnated ("catadyn") filters**, domestic RO/UV units, combination filter-chlorinator candles.

#### Household methods at a glance

| Method | Advantage | Limitation |
|---|---|---|
| Boiling | Kills bacteria, viruses, ova, spores | Fuel cost; taste changes; no residual |
| Bleaching powder / chlorine solution | Leaves a residual; cheap | Needs correct dosing; powder loses strength |
| Chloramine | Stable residual; mild taste | Slower germicidal action |
| Iodine | Travel-friendly, no equipment | Avoid in pregnancy/thyroid disease; long-term use unsafe |
| Candle filter | Cheap; improves clarity | Must be cleaned or Pseudomonas grows; no viral guarantee |
| SODIS | Free; only sunlight needed | Clear water + approx 6 h sun; small volumes only |
| Domestic RO/UV | Popular urban choice | RO wastes water; power and maintenance needed |

#### Field rules examiners like
- Boil, then store in a **narrow-mouthed covered container with a tap** — recontamination at storage is the commonest failure of household treatment.
- **Clear first, disinfect second**: turbidity shields organisms from chlorine and sunlight.
- In a cholera outbreak, double-strength chlorine doses and house-to-house bleaching-solution dispensing are standard control moves.
- Never rely on a single method blindly: UV and boiling give no residual, so treated water must be consumed quickly or chlorinated.

> Exam pearl: The standard demerit line for boiling AND candle filters is the same — "**no residual protection**". Chlorination is the only household method that protects water inside the storage vessel.`,
    },
    {
      id: "environment-t07",
      title: "Fluoride in Water and Hard Water",
      body: `#### Fluoride — the "too little and too much" element
- The **ideal concentration of fluoride** in drinking water is about **0.5-0.8 mg/L** (K Park); IS 10500:2012 allows an **acceptable limit of 1.0 mg/L** and **permissible limit of 1.5 mg/L**.

| Intake | Effect |
|---|---|
| Below approx 0.5 mg/L | **Dental caries** — fluoride is caries-protective |
| Approx 1.5-2 mg/L and above (childhood, during tooth development) | **Dental fluorosis** — mottled, chalky-white to brown-yellow enamel |
| Approx 3-10 mg/L and more over years | **Skeletal fluorosis** — stiff joints, genu varum/valgum, spinal rigidity, crippling |

- **Endemic fluorosis in India** (name 4-5 districts/states): Rajasthan, Telangana, Andhra Pradesh, Gujarat, Madhya Pradesh, Haryana, Karnataka, Punjab.
- **Defluoridation**:
  - **Nalgonda technique** (developed by NEERI; named after Nalgonda district): **alum + bleaching powder + lime** — adsorption and flocculation of fluoride; works at household and community scale, needs daily attention.
  - **Activated alumina** filters; bone char (limited social acceptance).

#### Hard water
- **Hardness** = the soap-wasting property of water caused by dissolved **calcium and magnesium salts**.
- **Temporary (carbonate) hardness** — bicarbonates; removed simply by **boiling**.
- **Permanent hardness** — sulphates and chlorides; removed by the **lime-soda process** or **zeolite (permutit) softening**.
- Effects: scale formation in boilers and pipes, wastage of soap, cooking difficulties, laundering problems.
- **Health**: no convincing evidence that hard water damages health — several ecological studies actually found an **inverse relation** with cardiovascular mortality. IS 10500: total hardness acceptable 200 mg/L, permissible 600 mg/L.

#### Fluorosis — the irreversible disease
- Dental and skeletal fluorosis do **not reverse** with treatment — the only real cure is prevention: an alternate low-fluoride source or defluoridation.
- The skeletal form progresses through joint pain and stiffness to **crippling genu deformities and spinal rigidity**; radiology shows interosseous membrane calcification.
- Testing: **ion-selective electrode** or SPADNS colorimetry; field kits give approximate values.
- The paradox worth quoting: fluoride-rich **ground water is usually the clearest and best-tasting** source in the village — clarity is not safety.

#### Degrees of water hardness (approx, as CaCO3)

| Class | Hardness (mg/L CaCO3) |
|---|---|
| Soft | below approx 50 |
| Moderately hard | approx 50-120 |
| Hard | approx 120-180 |
| Very hard | above approx 180 |

#### Hard vs soft water in practice
- Hard water wastes soap (insoluble calcium curd), scales boilers and kettles, and complicates cooking of pulses.
- Very soft (corrosive) water can leach metals from pipes — one reason IS 10500 fixes a floor as well as a ceiling for pH.
- Health verdict: hard water is safe to drink; several studies even show an **inverse relation with cardiovascular mortality**.

> Exam pearl: Fluoride is the classic bidirectional example — deficiency causes caries, excess causes fluorosis; and "hard water is a nuisance, not a disease" settles the hard water half of the answer.`,
    },
    {
      id: "environment-t08",
      title: "Air — Composition and Pollution Sources",
      body: `#### Composition of dry air (approx, by volume)

| Gas | Percentage |
|---|---|
| Nitrogen | approx 78% |
| Oxygen | approx 21% |
| Argon | approx 0.9% |
| Carbon dioxide | approx 0.03% (rising with emissions) |
| Water vapour | variable (approx 0.1-4%) |

#### Outdoor (ambient) pollution sources
1. **Combustion** — motor vehicles (NOx, CO, PM2.5), thermal power plants (SO2, fly ash), industry, brick kilns, open refuse burning.
2. **Dust** — construction sites, road re-suspension, natural dust storms.
3. **Agriculture** — stubble burning, pesticide drift.
4. **Secondary pollutants** — **ozone** formed photochemically from NOx + volatile organic compounds in strong sunlight.

#### Indoor (household) pollution — often worse than outdoor in rural India
1. **Chulha smoke** — burning wood, dung and crop residues in poorly ventilated kitchens; releases PM2.5, carbon monoxide and benzo(a)pyrene. WHO attributes **millions of premature deaths a year worldwide** to household air pollution (approx 3 million+); in India it drives **COPD, acute respiratory infections in children, low birth weight and lung cancer** risk. Corrective programme: **Pradhan Mantri Ujjwala Yojana** (LPG connections).
2. **Second-hand tobacco smoke** — lung cancer risk, asthma in children.
3. **Radon** — radioactive soil gas seeping into closed houses (detailed in the radiation section).
4. Others: formaldehyde from pressed wood, biological agents (moulds, dust mites), **carbon monoxide** from unvented geysers and stoves (a classic winter killer in Indian bathrooms).

#### Indian standards worth quoting
- The **National Ambient Air Quality Standards (NAAQS)** notify 12 pollutants; commonly quoted values: **PM2.5 annual 40 and 24-hour 60 micrograms/m3; PM10 annual 60 and 24-hour 100 micrograms/m3; SO2 annual 50 and 24-hour 80 micrograms/m3** (quote as "approx — check the current notification").
- Cities run continuous monitoring stations; the public sees the result as the **AQI** (next section).

#### Particle size decides the dose
- Particles above approx 10 micron are filtered by the nose; **PM10** settles in the larger airways; **PM2.5** reaches the **alveoli** and crosses into blood — hence PM2.5 drives the mortality statistics.
- Gases follow their chemistry: SO2 dissolves in upper-airway moisture (irritant), CO slips deep and hijacks haemoglobin, ozone attacks the small airways.

#### Why indoor air matters so much in rural India
- People spend most hours indoors; a chimney-less chulha kitchen exposes the cook — usually a woman with an infant on her back — to PM2.5 levels many times the outdoor air.
- Fixes: **smokeless chulhas**, kitchen separated from the living space, chimney/hood, windows for cross-ventilation, and **LPG via Pradhan Mantri Ujjwala Yojana**.
- Winter inversion traps outdoor pollution across North Indian cities — air quality there behaves like a seasonal emergency (GRAP).

#### The 12 NAAQS pollutants (name any 4-6)
- PM10, PM2.5, NO2, SO2, CO, O3, NH3, Pb, plus benzene, benzo(a)pyrene, arsenic and nickel.
- Exposure routes: inhalation is primary; lead also enters by ingestion of dust; a few pollutants act through the skin.

> Exam pearl: State the **dual burden** in the opening line — outdoor (urban: vehicular + industrial) and indoor (rural: chulha smoke). Examiners expect both; forgetting indoor air is the commonest way to lose marks here.`,
    },
    {
      id: "environment-t09",
      title: "Major Air Pollutants and Health Effects",
      body: `| Pollutant | Main source | Key health effect |
|---|---|---|
| **PM2.5 / PM10** (particulate matter smaller than 2.5 / 10 micron) | Combustion, dust, stubble burning | PM2.5 reaches the **alveoli** and even the bloodstream — respiratory and cardiovascular mortality, lung cancer |
| **Sulphur dioxide (SO2)** | Coal burning, industry | Airway irritant → bronchitis, asthma exacerbation; forms **acid rain** with NOx |
| **Oxides of nitrogen (NOx)** | Vehicles, power plants | Airway inflammation; builds **photochemical smog** and acid rain |
| **Carbon monoxide (CO)** | Incomplete combustion — chulhas, geysers, vehicles | Binds haemoglobin (affinity approx **200-250 times** that of oxygen) → **carboxyhaemoglobin** → tissue hypoxia; headache, confusion, death |
| **Ozone (ground-level)** | Photochemical reaction (NOx + VOCs + sunlight) | Summer smog; cough, chest tightness, asthma |
| **Lead** | Leaded petrol (India phased it out in 2000) | Neurotoxicity, anaemia, learning deficits in children |
| **Benzo(a)pyrene** | Smoke, biomass, tobacco | Carcinogen — lung cancer |

#### Health effects summary
- **Respiratory**: acute respiratory infections (a leading killer of children), COPD, asthma, lung cancer. **IARC classifies outdoor air pollution as Group 1 (definite human carcinogen), 2013.**
- **Cardiovascular**: ischaemic heart disease and stroke attributable to PM2.5.
- **Other**: low birth weight, aggravation of heart failure, excess deaths in heat-smog episodes.
- **Vulnerable groups**: children (higher ventilation per body weight), the elderly, those with cardiopulmonary disease, outdoor workers.

#### Control of air pollution (short form — full version next section)
- Substitution of fuels, enclosure and wet methods for dust, scrubbers/electrostatic precipitators on stacks, vehicular norms (BS-VI from April 2020, PUC checks), legislation (Air Act 1981, EPA 1986), green belts.

#### Effects by body system (quick table)

| System | Effects |
|---|---|
| Respiratory | Asthma exacerbation, COPD, acute respiratory infections, lung cancer |
| Cardiovascular | Ischaemic heart disease, stroke (PM2.5-driven) |
| Reproductive | Low birth weight, preterm birth |
| Neurological | Lead-related learning deficits; emerging dementia links |
| General | Excess all-cause mortality on smog days; air pollution ranks among the top risk factors for deaths in India (Global Burden of Disease) |

#### Carbon monoxide poisoning — a viva favourite
- CO binds haemoglobin with affinity approx **200-250 times** that of oxygen → **carboxyhaemoglobin** → functional anaemia; the skin may look cherry-red.
- Symptoms: headache, dizziness, confusion, seizures, death; **fetal haemoglobin is even more vulnerable**.
- Treatment: remove from exposure; **100% oxygen** (hyperbaric oxygen in severe cases).
- Indian context: winter deaths in bathrooms with unvented gas geysers and in closed rooms with chulhas — a fully preventable household hazard.

#### Occupational overlap (breadth marks)
- Occupational dust diseases sit in the same K Park environment block: **silicosis** (stone cutting), **asbestosis** (asbestos handling), **byssinosis** (cotton mills), **bagassosis** (bagasse dust), **farmer's lung** (mouldy hay).
- One linking line — "ambient air pollution is the population-level version of the occupational dust hazard" — rounds off the answer with breadth.

> Exam pearl: Quote two numbers — CO-haemoglobin affinity approx 200-250x oxygen, and "IARC Group 1, 2013". Then list PM2.5 as the pollutant of the decade.`,
    },
    {
      id: "environment-t10",
      title: "Air Quality Index (AQI) — CPCB",
      body: `The **Air Quality Index (AQI)** is a **colour-coded, single-number index** launched by the **Central Pollution Control Board (CPCB) in 2015** to report air quality uniformly to the public.

- Based on **8 pollutants**: PM10, PM2.5, NO2, SO2, CO, O3, NH3 (ammonia), Pb (lead).
- Each pollutant's concentration is converted to a **sub-index**; the overall AQI = the **worst sub-index** ("one out, all out" rule).
- Averaging: mostly 24-hourly values (CO and O3 use 8-hourly; Pb 24-hourly).

#### The 6 AQI categories (memorize the ranges)

| AQI | Category | Colour (approx) | Health statement |
|---|---|---|---|
| 0-50 | **Good** | Green | Minimal impact |
| 51-100 | **Satisfactory** | Light green | Minor breathing discomfort to sensitive people |
| 101-200 | **Moderately polluted** | Yellow | Breathing discomfort for people with lung/heart disease, children, older adults |
| 201-300 | **Poor** | Orange | Breathing discomfort to most people on prolonged exposure |
| 301-400 | **Very poor** | Red | Respiratory illness on prolonged exposure |
| 401-500 | **Severe** | Maroon | Affects healthy people; serious impact on those with existing disease |

#### Uses
1. Daily **public advisories** and school/office alerts.
2. Trigger for emergency measures — the **Graded Response Action Plan (GRAP)** in Delhi-NCR escalates actions as AQI bands worsen.
3. Media reporting, research and legal compliance (NCAP targets).

#### Reading an AQI bulletin
- Averaging periods: most pollutants use **24-hour** values; **CO and O3 use 8-hour** averages; Pb 24-hour.
- Colours run from **green (Good)** to **maroon (Severe)** — newspapers and apps publish the colour and the number together.
- The **worst sub-index rule ("one out, all out")** means a city can be "Severe" because of PM2.5 alone even when every other pollutant is low.
- **NCAP (National Clean Air Programme, 2019)** targets city-level particulate reduction (initially 20-30% by 2024 against a 2017 base, later extended) — quote the target as "approx" if unsure.

#### Limitations (one line earns you extra)
- A single number **hides which pollutant** drives it — always report AQI along with the dominant pollutant.
- AQI is a communication tool, not an epidemiological measure; research uses actual pollutant concentrations.

> Exam pearl: Reproduce the 6-band table with ranges and one health statement per band. "Severe = 401-500" and "Poor = 201-300" are the most-tested ranges; note AQI has no negative values and caps at 500.`,
    },
    {
      id: "environment-t11",
      title: "Historic Episodes and Control of Air Pollution",
      body: `#### Historic episodes (three lines, three marks each)
1. **London smog, December 1952** — cold fog trapped coal smoke for days: a "**reducing smog**" (smoke + fog) rich in **SO2 and particulates**. Approx **4,000 excess deaths** within weeks (later estimates up to 12,000), mostly bronchitis and cardiac disease. Led to the UK Clean Air Act (1956).
2. **Bhopal gas tragedy, night of 2-3 December 1984** — **methyl isocyanate (MIC)** leaked from the Union Carbide pesticide plant. MIC is volatile and highly reactive; it causes severe airway injury and **pulmonary oedema**. Official immediate toll approx 3,800 deaths; estimates of eventual deaths run to 15,000-25,000; **over half a million people exposed** — the worst industrial disaster in history. Lessons: hazard zoning, industry siting away from habitation, emergency preparedness, community right-to-know.
3. Also quotable: **Meuse Valley (Belgium, 1930)** and **Donora (USA, 1948)** — inversion-trapped smog episodes that sickened thousands.
- Contrast pair: London smog = **reducing** (SO2 + fog); Los Angeles type = **oxidizing/photochemical** (ozone, sunlight-driven).

#### Control measures — structure as source → engineering → legislation
1. **Substitution** — replace high-emission fuels and processes: LPG/kerosene for chulhas, CNG fleets, **BS-VI fuels from April 2020**.
2. **Enclosure / containment** of dusty operations; **wet methods** (water sprays) to suppress dust; process modification.
3. **Engineering devices on stacks**:
   - **Electrostatic precipitator (ESP)** — charges particles, collects them on oppositely charged plates; the standard for fly ash.
   - **Wet scrubbers** (venturi) — wash gases/particles out with liquid.
   - Cyclones and bag filters for coarser dust.
4. **Dilution via tall stacks** — only partial relief; shifts pollution downwind (criticized).
5. **Legislation and institutions**: **Air (Prevention and Control of Pollution) Act, 1981**; **Environment (Protection) Act, 1986**; **CPCB** and State Pollution Control Boards; vehicular **PUC certification**; city emergency measures (odd-even schemes, GRAP); **green belts** and urban planning.

#### Reducing vs photochemical smog (comparison table)

| Feature | London (reducing) type | Los Angeles (oxidizing) type |
|---|---|---|
| Chemistry | SO2 + smoke + fog | Ozone + NOx + volatile organics |
| Weather | Cold, humid, winter, inversion | Warm, sunny, summer afternoons |
| Source | Coal combustion | Vehicle exhaust + sunlight |
| Classic effects | Bronchitis and cardiac deaths | Eye irritation, asthma, chest tightness |
| Prototype | London 1952 | Los Angeles 1940s-50s (Delhi winters show both) |

#### Industrial disaster lessons (the Bhopal aftermath)
- **Siting and zoning**: hazardous industry away from dense habitation; land-use controls enforced.
- **Environmental Impact Assessment** before clearance; hazard and operability studies (HAZOP) for process plants.
- **Emergency preparedness**: community warning systems, drills, medical stockpiles of antidotes.
- Legislation born of the tragedy: **Environment (Protection) Act, 1986**; **Public Liability Insurance Act, 1991** for immediate relief to victims.

> Exam pearl: Keep the triad crisp — London 1952 = SO2 smog; Bhopal 1984 = MIC; photochemical smog = ozone. Then one line per control device (ESP for fly ash, scrubber for gases).`,
    },
    {
      id: "environment-t12",
      title: "Noise — Levels, Effects, Limits and Control",
      body: `**Noise** is unwanted sound. It is measured in **decibels (dB)** — one dB is one-tenth of a bel; **dB = 10 x log10 (sound intensity / reference intensity)**. The scale is logarithmic: every +10 dB approximates a **ten-fold rise in sound intensity**.

#### Everyday sound levels (approx)

| Situation | Level |
|---|---|
| Threshold of hearing | 0 dB |
| Whisper | 30 dB |
| Normal conversation | 60-65 dB |
| Heavy traffic / loud music | 80-90 dB |
| Occupational 8-hour exposure limit (India) | 90 dB(A) |
| **Pain threshold** | **130-140 dB** |

#### Effects of noise on health
1. **Auditory effects**
   - **Temporary threshold shift** — dull hearing and ringing (tinnitus) after loud exposure; recovers in hours.
   - **Noise-induced hearing loss (NIHL)** — permanent, progressive sensorineural loss that **begins in the high frequencies (the "4K dip" at 4000 Hz)**; classic in weavers, boilermakers, factory and DJ workers; **social noise** from earphones and loud music is the modern epidemic.
2. **Non-auditory effects**
   - **Annoyance** and irritability; interference with speech communication.
   - **Reduced work efficiency** and more industrial accidents.
   - **Sleep disturbance** — the commonest urban complaint (night-time traffic, generators, loudspeakers).
   - **Cardiovascular** — raised blood pressure and ischaemic risk with chronic exposure.
   - Impaired concentration and learning in children near busy roads/airports.

#### Recommended limits — Noise Pollution (Regulation and Control) Rules, 2000 (CPCB)

| Area | Day (6 am-10 pm) | Night (10 pm-6 am) |
|---|---|---|
| Industrial | 75 dB | 70 dB |
| Commercial | 65 dB | 55 dB |
| **Residential** | **55 dB** | **45 dB** |
| **Silence zone** (up to 100 m around hospitals, schools, courts) | 50 dB | 40 dB |

Horns are banned in silence zones; loudspeakers need prior permission; fireworks hours are restricted.

#### Control of noise
1. **Legislation** — Noise Rules 2000; Factories Act occupational limit (90 dB(A) for 8 hours).
2. **Engineering** — silencers on engines and machinery, enclosures and damping, vibration isolation, quieter road surfaces.
3. **Planning** — zoning industries away from residential areas; green belts; airport buffer zones.
4. **Personal protection** — ear plugs and ear muffs in noisy workplaces; periodic **audiometry** of workers.
5. **Public education** — anti-horn campaigns, festival norms, headphone-volume awareness.

#### Understanding the decibel better
- Logarithmic jumps: **+3 dB = double the sound energy; +10 dB = roughly ten times the intensity** — small-looking numbers are big physical jumps.
- **dB(A) weighting** mimics human ear sensitivity and is used for all environmental and occupational limits.
- NIHL is **bilateral, sensorineural and permanent**; it stops progressing when exposure stops, but hearing never recovers — the definition of a preventable occupational disease.
- **Social noise**: prolonged earphone use at high volume is producing early high-frequency loss in young adults — quote it as the modern face of NIHL.

#### Control hierarchy — source, path, receiver

| Level | Measures |
|---|---|
| Source | Quieter machines, silencers, damping, regular maintenance, process change |
| Path | Enclosures, acoustic barriers, distance, green belts, building insulation |
| Receiver | Ear plugs/ear muffs, job rotation, pre-employment and periodic audiometry |

- Legal backstops: Noise Rules 2000 (area-wise limits), Factories Act occupational limit (90 dB(A), 8 h), court-mandated restrictions on crackers and night loudspeakers.

#### Measuring noise
- Instruments: **sound level meter (dB(A) scale)**, octave-band analyser for frequency analysis, personal **noise dosimeters** for workers.
- Hazard assessment weighs level, duration, frequency spectrum and intermittency — all four together decide damage risk.
- Psychological note: annoyance depends as much on meaning and control ("someone else's music") as on the decibel reading.

> Exam pearl: Two certain marks — "residential 55 day / 45 night" and "pain threshold 130-140 dB". For effects, always separate auditory from non-auditory; the 4K dip line earns the audiologist's respect.`,
    },
    {
      id: "environment-t13",
      title: "Radiation — Types and Units",
      body: `**Radiation** is energy travelling through space. It is classified by its power to ionize matter.

#### 1. Ionizing radiation — enough energy to eject electrons (produce ions in tissue)
- **Alpha particles** — heavy, doubly charged; **least penetrating** (stopped by paper or skin) but the **most damaging when inhaled or ingested** (radon daughters); biological quality factor approx 20.
- **Beta particles** — fast electrons; stopped by thin aluminium/plastic; cause skin "beta burns".
- **Gamma rays and X-rays** — electromagnetic, **highly penetrating**; need lead, concrete or water for shielding.
- **Neutrons** — nuclear reactors; activate matter.

#### 2. Non-ionizing radiation — not enough energy to ionize
- **Ultraviolet (UV)** — sunburn, photo-aging, skin cancer, cataract (UV-B carries most effect).
- **Infrared** — heat; burns, cataract (glassblowers).
- **Visible light** — retinal hazards (lasers).
- **Microwaves and radiofrequency** — heating effects (ovens, radar, mobile phones); thermal effects are established, tumour causation unproven.
- **Extremely low frequency (ELF)** fields near power lines — evidence of harm inconclusive.

#### Units — memorize the three pairs

| Quantity | What it measures | Traditional unit | SI unit | Relation |
|---|---|---|---|---|
| **Exposure** | Ionization produced in air (gamma/X-rays) | **Roentgen (R)** | coulomb/kg | — |
| **Absorbed dose** | Energy deposited in tissue | **rad** | **Gray (Gy)** | **1 Gy = 100 rad** (1 Gy = 1 J/kg; 1 rad = 100 erg/g) |
| **Dose equivalent** | Absorbed dose weighted for biological effectiveness | **rem** | **Sievert (Sv)** | **1 Sv = 100 rem** |

- The dose equivalent multiplies absorbed dose by a **quality factor** reflecting biological damage (alpha approx 20, beta/gamma approx 1) — protection limits are written in mSv.

#### Radioactivity units (the extra pair often asked)
- **Becquerel (Bq)** — SI unit of radioactivity: **1 disintegration per second**.
- **Curie (Ci)** — traditional unit: approx **3.7 x 10^10 disintegrations per second** (= 37 GBq); medical doses are quoted in mCi/MBq.
- **Half-life** — time for half the atoms to decay; it decides how long a source stays dangerous (iodine-131 approx 8 days; caesium-137 approx 30 years).

#### Penetration and shielding (draw this mini-table if asked)

| Radiation | Stopped by | Chief hazard |
|---|---|---|
| Alpha | Paper, outer skin | Severe IF inhaled or ingested (radon daughters) |
| Beta | Thin aluminium/plastic | Skin "beta burns"; contamination |
| Gamma / X-ray | Thick lead, concrete, water | Whole-body penetrating dose |

- Remember the inverse pairing: **least penetrating = most ionizing per track** (alpha); **most penetrating = less ionizing per track** (gamma) — and the internal/external hazard flips accordingly.

> Exam pearl: The four-conversion line — "R = exposure; rad/Gray = absorbed, 1 Gy = 100 rad; rem/Sievert = equivalent, 1 Sv = 100 rem" — is asked repeatedly as MCQ and 2-marker. Alpha = least penetrating, worst inside the body; gamma = most penetrating.`,
    },
    {
      id: "environment-t14",
      title: "Radiation — Sources, Health Effects and Protection",
      body: `#### Sources of human exposure
**Natural background — approx 2.4 mSv per year** (UNSCEAR global average):
- **Cosmic rays** approx 0.4 mSv (more at altitude and in flights);
- **Terrestrial gamma** from soil and rocks approx 0.5 mSv;
- **Internal** — potassium-40 in the body plus **inhaled radon** approx 1.3 mSv (radon is the largest natural component);
- Food/ingestion approx 0.3 mSv.

**Man-made**: **medical exposure (X-rays, CT scans) is the largest man-made source** — then nuclear industry, fallout, occupational and consumer products.

#### Health effects — the deterministic vs stochastic split
1. **Deterministic (non-stochastic) effects** — have a **threshold**; severity rises with dose:
   - **Acute radiation syndrome (ARS)** after whole-body exposure:
     - **Haematopoietic form** (approx 1-10 Gy): marrow failure — infection, bleeding, anaemia; death in weeks.
     - **Gastrointestinal form** (approx 10-30 Gy): vomiting, diarrhoea, fluid loss; death in days.
     - **Neurovascular/CNS form** (above approx 30 Gy): convulsions, ataxia, rapid death.
   - Localized: skin burns, **cataract**, temporary or permanent **sterility**.
   - **LD50** for untreated whole-body exposure approx **3.5-4.5 Gy**.
2. **Stochastic effects** — **no threshold**; the probability (not severity) of effect rises with dose: **cancer** — leukaemia appears earliest (Hiroshima-Nagasaki survivors); thyroid cancer in children after Chernobyl.
3. **Genetic (hereditary) effects** — mutations in germ cells passed to offspring; firmly shown in experimental animals, not demonstrably in human populations.

#### Protection — the ALARA principle
- **ALARA = As Low As Reasonably Achievable** — every exposure kept as low as reasonably achievable, social and economic factors being taken into account.
1. **Time** — minimize duration (dose is proportional to time).
2. **Distance** — **inverse square law**: doubling the distance reduces dose to one-quarter.
3. **Shielding** — lead aprons, concrete walls, water (thickness depends on radiation type).
- Occupational additions: **film badge / TLD monitoring**, rotation of workers, protection of pregnancy, controlled areas and warning signs.

#### Radon — the indoor radiation pollutant
- **Radon-222**: invisible, odourless **radioactive gas** (alpha emitter) from uranium decay in soil and rock; seeps through foundation cracks and accumulates in **closed, poorly ventilated houses**, especially basements and ground floors.
- Health: **second leading cause of lung cancer after smoking**; synergistic with smoking; IARC Group 1.
- Control: ventilation, sealing cracks and floors, sub-slab depressurization; reference action level approx 148 Bq/m3 (4 pCi/L, USA-EPA).

#### Dose limits and monitoring (ICRP-style, quote as approximations)
- **Occupational**: approx **20 mSv/year averaged over 5 years** (no more than 50 mSv in any single year).
- **Public**: approx **1 mSv/year** above background.
- These limits sit far below the deterministic thresholds — that is why modern protection aims at stochastic (cancer) risk.
- Monitoring: **film badge, thermoluminescent dosimeter (TLD), pocket dosimeter**; area surveys with GM counters; declare pregnancy early so fetal dose stays minimal.

#### Hospital X-ray protection (practical lines)
- Controlled and supervised areas; **lead aprons and thyroid shields** for staff; lead-lined walls and doors for X-ray rooms.
- For the patient: **justification** (is the film needed?) and **optimization** (lowest dose that answers the question) — the two pillars of medical radiation protection.
- Distance habit: step back during exposures — the inverse square law does the work free of cost.

#### Two events examiners quote
- **Hiroshima-Nagasaki (1945)** — excess leukaemia in survivors; the origin of stochastic dose-response data.
- **Chernobyl (1986)** — radioactive iodine through the milk food chain → **thyroid cancer in exposed children**; a textbook food-chain lesson.

#### Natural vs man-made at a glance

| Source type | Examples | Share of exposure |
|---|---|---|
| Natural | cosmic rays, terrestrial gamma, internal K-40 + radon, food | the bulk (approx 2.4 mSv/yr) |
| Man-made | medical imaging (largest slice), occupational, fallout, consumer products | smaller, but growing with CT use |

> Exam pearl: Deterministic = threshold + severity grows (ARS forms, cataract); stochastic = no threshold + probability grows (cancer, genetic). Protection = time, distance, shielding under ALARA. These two sentences organize the whole 10-mark answer.`,
    },
    {
      id: "environment-t15",
      title: "Solid Waste — Sources, Collection and Disposal",
      body: `**Refuse (solid waste)** includes garbage (putrescible kitchen waste), rubbish (paper, glass, plastics), ashes, street sweepings, industrial waste, construction debris, e-waste and slaughterhouse waste; biomedical waste has its own rules. India generates roughly **1.5-1.7 lakh tonnes of municipal solid waste per day**; the organic fraction is high (approx 40-60%), which shapes Indian disposal choices.

**Collection**: door-to-door collection with **source segregation into wet (biodegradable), dry (recyclable) and domestic hazardous** streams — mandatory under the **Solid Waste Management Rules, 2016**.

#### Disposal methods — merits and demerits

| Method | Principle | Merits | Demerits |
|---|---|---|---|
| **Sanitary landfill** | Engineered trench; refuse compacted in layers and **covered daily with 15-30 cm soil**; liner, leachate collection, gas vents | Economical for large volumes; no residue to handle; **land reclamation**; landfill **gas (methane)** harvestable | Needs land; **leachate and methane hazards** if unlined; skilled operation |
| **Open dumping** | Uncontrolled heap | Cheapest, easy | **Unacceptable** — flies, rodents, odour, fires, surface and ground water pollution |
| **Incineration** | Controlled burning at approx **900-1000 C** | **75-90% volume reduction**; hygienic; energy recovery; best for pathological waste and land-scarce cities | Costly plant and fuel; skilled running; **dioxins if chlorinated plastics burned**; ash disposal |
| **Composting** | Biological decomposition of the organic fraction | Produces **manure**; suits organic-rich Indian refuse; cheap | Needs space, segregation and a market; odour/flies if mismanaged |
| **Burial** | Trench burial of small loads | Simple, cheap for small communities and institutions | Limited capacity; groundwater risk if pit is shallow |
| **Pyrolysis** | Thermal decomposition **in the absence of oxygen** | Yields combustible **gas, tar and char** (energy recovery) | Costly, technically demanding, limited field use |
| **Recycling (3R)** | **Reduce, Reuse, Recycle** | Conserves resources; integrates rag pickers; **Extended Producer Responsibility (EPR)** | Depends on source segregation and markets |

#### Composting details (favourite sub-question)
- **Bangalore method** (Indian, **anaerobic**): alternate layers of refuse and soil/night soil in trenches, sealed with mud; decomposition completes in approx **6-8 months**; less machinery, but slow and odour-prone if badly sealed.
- **Mechanical/aerobic composting** (e.g., Dano process; turned windrows): aerated and turned regularly; finished in approx **4-6 weeks**; produces better quality compost.
- **Vermicomposting** — earthworms convert organic waste to rich casting; suited to campus and household scale.

#### Composition of Indian municipal solid waste (approx)

| Fraction | Share |
|---|---|
| Biodegradable/organic | approx 40-60% |
| Recyclables (paper, plastic, glass, metal) | approx 20-30% |
| Inert (ash, dust, debris) | approx 20-30% |
| Moisture | high — favours composting |

- Collection efficiency hovers around **75-80%** (approx) — uncollected waste is what chokes drains and feeds open dumping.

#### Landfill engineering notes
- Operating styles: **trench method** (dig, fill, cover daily) and **ramp/area methods** on existing ground.
- **Leachate** is the polluted liquid draining from buried waste; liners (clay + geomembrane) and collection ponds protect ground water.
- **Landfill gas** is roughly half **methane** — explosive if uncontrolled, valuable if harvested (flaring or power generation).
- Completed cells become parks and playgrounds — never housing or wells.

#### Newer waste streams (one line each)
- **E-waste**: E-Waste Management Rules with **Extended Producer Responsibility**; informal acid-stripping and burning poison workers.
- **Construction and demolition debris**: separate rules; recycled into aggregates.
- **Waste-to-energy / refuse-derived fuel**: suits high-calorific, low-moisture (segregated dry) waste, not wet mixed Indian refuse.

#### Collection and transport (often forgotten marks)
- Collection: house-to-house (best), community bins, curb-side pickup; **covered vehicles**; transfer stations when the disposal site is far.
- SWM Rules 2016 duties: **generators segregate**; urban local bodies collect, transport and process; bulk generators manage their own streams.
- Hand-sorting unsegregated waste is both a dignity issue and an infection risk — mechanized collection, gloves and boots are the correctives.

> Exam pearl: A full 10-mark answer = definition + sources/composition + collection/SWM Rules line + the 7-method table with merits/demerits + Bangalore vs mechanical composting + closing "no single method suits all wastes — combine them".`,
    },
    {
      id: "environment-t16",
      title: "Biomedical Waste — BMW Management Rules 2016",
      body: `**Biomedical waste (BMW)** = any waste generated during the diagnosis, treatment or immunization of human beings or animals, in research activities, or in the production/testing of biologicals, including from health camps. Governed by the **Bio-medical Waste Management Rules, 2016 (MoEFCC)**, which replaced the 1998 Rules and simplified **10 categories into 4 colour categories**.

#### Colour coding (Schedule I) — the exam heart

| Bin | Contents | Treatment |
|---|---|---|
| **YELLOW** (non-chlorinated bag) | Human/animal **anatomical waste** (organs, tissues, **placenta**), **soiled dressings/bandages/cotton** contaminated with blood or body fluids, **cytotoxic waste**, **discarded/expired medicines**, chemical solid waste, contaminated linen | **Incineration** / plasma pyrolysis; **deep burial** where CBWTF is not available (rural/remote areas) |
| **RED** (non-chlorinated bag) | **Contaminated recyclable plastics** — **IV tubing and sets, catheters**, urine bags, bottles, **syringes without needles**, gloves | **Autoclave / microwave / hydroclave** → **shredding/mutilation** → recycling (via CBWTF) |
| **WHITE** (translucent, **puncture-proof** container) | **Sharps** — needles, blades, lancets, scalpels, stylets, **syringes with fixed needles** | **Autoclave / dry heat sterilization** → mutilation/shredding; **encapsulation** in metal container |
| **BLUE** (cardboard box / container) | **Glassware** — vials, ampoules, injection bottles; **metallic body implants** | Decontamination (autoclave/microwave/hydroclave) → recycling |

#### Key operational rules
1. **Segregation at the point of generation** into colour-coded bins/containers; **never mix** categories.
2. Bags labelled with the **biohazard symbol**; cytotoxic waste carries its own symbol; **bar-code system** for tracking bags (2018 amendment).
3. **Storage**: untreated human/animal waste shall not be stored beyond **48 hours**.
4. **Transport** in dedicated covered vehicles to a **CBWTF (Common Bio-medical Waste Treatment Facility)**.
5. **No chlorinated plastic bags (PVC)** — burning them releases **dioxins**.
6. **Annual report (Form IV)** to the State Pollution Control Board each year (on or before 30 June) — duty of both occupier (hospital) and operator (CBWTF).
7. Treatment standards: incinerator **primary chamber approx 800 ± 100 C, secondary chamber approx 1050 ± 50 C**; autoclave approx **121 C, 15 psi** with adequate holding time.
8. Safety: PPE, **hepatitis B immunization** of handlers, needle-stick prevention, training and health checks.

#### Quantities and how the rules changed
- A hospital generates roughly **0.5-2 kg of BMW per bed per day** (approx; OPDs and clinics far less).
- Only about **10-25%** of hospital waste is truly hazardous — **segregation is what makes treatment affordable**; a single sharps item in a general bag contaminates the whole bag.
- **1998 vs 2016 Rules**: 10 categories → **4 colour categories**; tighter incinerator/autoclave standards; CBWTF use made the norm; **bar-code tracking** (2018 amendment); duties clearly split between occupier (hospital) and operator (CBWTF).
- Occupier duties: train and immunize handlers (HBV, tetanus), **pre-treat laboratory liquid waste** (chemicals/hypochlorite) before discharge to the effluent treatment plant, keep records and file the annual report.

#### Why it matters (closing lines for LAQs)
- Bad BMW practice spreads **hepatitis B and C, HIV and drug-resistant organisms** through needle-stick injuries and re-used disposables.
- The cheapest and most effective control sits at the first step: **correct segregation at the point of generation** — no treatment technology can rescue a wrongly mixed bag.

#### Ward-level practice (spotting-adjacent detail)
- Bins stand at the **point of generation** — bedside, injection room, labour room, OT — each with a foot-pedal lid and the correct colour bag inside.
- Bags are filled to three-quarters, tied, labelled and moved on a **trolley** (never carried against the body) to a ventilated, locked storage room away from food areas.
- **Liquid BMW** (blood, suction fluids) goes to the effluent treatment plant after chemical disinfection; mercury from broken thermometers is collected separately with spill kits.

> Exam pearl: The colour table IS the answer. One-line memory: YELLOW = burn it; RED = autoclave and shred the plastics; WHITE = sharps only; BLUE = glass and metal. "No chlorinated bags" and "48-hour rule" are the favourite follow-up MCQs.`,
    },
    {
      id: "environment-t17",
      title: "Liquid Waste and Excreta Disposal",
      body: `#### Rural latrines (no water carriage / low water)

| Latrine | Key features | Comments |
|---|---|---|
| **Bore hole latrine** | Auger-bored hole approx 30-40 cm in diameter, several metres deep (commonly 4-8 m); concrete squatting slab | Cheap and quick to construct; fouls the sides, limited life; historic role in 1920s rural India |
| **Dug well (pit) latrine** | Circular pit approx 75 cm wide, 3-6 m deep; slab with squatting plate, fly-proof | Simple family latrine lasting years; site 15-25 m away from wells |
| **Pour-flush water-seal latrine** | Pan with a **water-seal trap approx 1.5-2.5 cm deep**; needs only **1-2 L of water per flush** (vs 10-15 L for a cistern flush) | Odourless and fly-proof; the **twin-pit pour-flush** design is the Swachh Bharat standard; pit contents compost in situ |
| **Septic tank** | Water-carriage system for small groups | Needs assured water supply; details below |

#### Septic tank essentials
- Underground water-tight chamber: **inlet, settling/digestion space, outlet baffle, vent pipe**.
- Solids settle; **sludge is digested anaerobically**; design allows **retention of approx 24 hours** plus sludge storage capacity.
- The **effluent is still polluted** — it must go to a **soak pit** or subsurface dispersion trench, never into a stream or open drain.
- **Periodic desludging** — roughly every 6 months to 2 years depending on load; dried sludge can be used as manure. Vent the gases; keep the tank odourless and fly-proof.

#### Urban sewage treatment
1. **Primary (physical)**: **screening** (floating debris) → **grit chamber** (sand, grit) → **primary sedimentation** (removes approx 50-60% of suspended solids).
2. **Secondary (biological)** — oxidizes dissolved organic matter:

| Feature | **Trickling filter** | **Activated sludge process** |
|---|---|---|
| Principle | Sewage sprayed over stone/plastic media; **attached biological film (zoogleal layer)** oxidizes organics | Sewage aerated in a tank; **suspended microbial floc ("activated sludge")** adsorbs and oxidizes organics |
| BOD removal | approx 60-85% | approx **85-95%** |
| Land | Larger | Compact |
| Power and skill | Lower | High (blowers) + skilled operation |
| Shock loads | Tolerant | Sensitive |
| Nuisance | Psychoda flies, odour | None if well run; part of settled sludge is **recycled back** ("return sludge") |

3. **Oxidation pond (waste stabilization pond)**: shallow pond **1-1.5 m deep** with long **retention (approx 2-6 weeks)**; works by **algae-bacteria symbiosis** — bacteria oxidize organic matter releasing CO2 and nutrients; algae photosynthesize in sunlight releasing oxygen; the facultative lower layer digests settled sludge. Merits: cheap, simple, ideal for warm sunny climates like India, good pathogen kill. Demerits: large land area, odour/mosquitoes if overloaded, sunlight-dependent.
4. **Sludge digestion** — anaerobic digesters yield **methane (biogas)** for energy; digested sludge is dried on beds and used as manure.
5. Effluent may be **chlorinated** before final discharge.

#### Self-purification of streams
When sewage enters a running stream, natural forces clean it downstream in **four zones**:
1. **Zone of degradation** — water turns turbid; dissolved oxygen (DO) begins to fall; settable solids deposit.
2. **Zone of active decomposition** — heaviest pollution; DO very low (may approach zero); anaerobic decay, sludge-gas bubbles, grey colour; **fish die**.
3. **Zone of recovery** — DO climbs toward normal; water clears; fish return.
4. **Zone of cleaner water** — near-natural quality restored.
**Helping factors**: reaeration (turbulence), sunlight (photosynthesis), dilution, sedimentation, biological oxidation, temperature and flow. Practical rule: place the town's **water intake upstream** of the sewage outfall.

#### Definitions first (easy marks)
- **Sewage** = water-carried excreta plus household liquid waste; **sullage** = household wastewater WITHOUT excreta (kitchen, bathing, laundry).
- **BOD** = oxygen consumed by microorganisms decomposing organic matter in **5 days at 20 C** — the standard pollution index of sewage.
- **COD** = oxygen needed to oxidize matter chemically — faster to measure and always higher than BOD.
- Treatment goal: cut BOD and suspended solids, then disinfect and dispose safely.

#### Extra depth for the sewage half of the answer
- **Activated sludge**: aeration approx **4-8 hours**; air by diffusers or mechanical aerators; the secondary clarifier settles the floc and **part is recycled (return sludge)** to keep the biology strong.
- **Trickling filter**: a **rotary distributor** sprays sewage over 1-2 m of coarse media; the film sloughs off periodically and settles in the **humus tank**.
- **Anaerobic sludge digestion** runs in two stages — acid fermentation then methane fermentation; the gas is approx **60-65% methane** (approx), and digested sludge dries on beds into odourless manure.
- **Oxidation ditch**: an elongated loop channel with paddle-wheel aerators — a compact secondary-treatment variant for small towns.
- Final polishing: effluent may be **chlorinated** before discharge to protect downstream users.

#### Rural latrine notes worth adding
- For fairs, camps and construction sites, temporary **trench latrines** with lime and daily soil cover are acceptable short-term measures.
- Choice of latrine follows water availability: no water → bore hole/dug well; a little water → **pour-flush water-seal**; assured water → septic tank/sewerage.
- Ground water protection rule: any pit latrine sits at least **15-25 m** away from, and downhill of, a drinking-water well.

#### Septic tank sizing line
- Capacity = daily flow x **retention (approx 24 h)** **plus sludge storage** (accumulation over approx 6 months-2 years); undersizing is the commonest failure — round up generously.
- **Soak pit**: a lined pit filled with gravel and covered; site it well away (approx 15-20 m) from wells; in heavy clay soils a subsurface dispersion trench works better.

> Exam pearl: Two figures dominate this chapter — the trickling filter vs activated sludge table, and the longitudinal stream diagram with the four zones. Draw both; they are repeated university favourites.`,
    },
    {
      id: "environment-t18",
      title: "Water-borne Outbreaks and Field Surveillance",
      body: `#### What counts as a water-borne outbreak?
- An **outbreak** = occurrence of disease clearly **in excess of expectation** in an area over a period; a **water-borne outbreak** is one where ingestion of contaminated water is the transmission route — the classics are cholera, typhoid, hepatitis E and acute diarrhoeal disease clusters.

#### Steps of investigation (numbered skeleton — memorize)
1. **Verify the diagnosis** — confirm clinically and in the laboratory in at least some cases.
2. **Define a case** — time, place and person; write a working case definition.
3. **Describe the outbreak** — draw the **epidemic curve** (point-source = one sharp spike; propagated = successive waves), spot-map cases, compute attack rates.
4. **Formulate and test hypotheses** — compare exposed vs unexposed (attack rates, relative risk); hunt for the common water source.
5. **Locate the source** — sanitary inspection of the supply: broken pipe, **cross-connection**, dead-end line, contamination of household storage; collect water samples (bacteriology + residual chlorine at the consumer's end).
6. **Control measures** — repair and **superchlorinate** the supply, issue a **boil-or-chlorinate advisory**, stock ORS and essential drugs, health education, and follow-up sampling until two consecutive samples are clear.
7. **Report** — notify through **IDSP** channels and write the final report with recommendations.

#### Point-source vs propagated (quick table)
| Feature | Point-source | Propagated |
|---|---|---|
| Epidemic curve | Single sharp spike | Successive rising waves |
| Exposure | One common source (one contaminated well) | Person-to-person chains |
| Falls | Rapid after source controlled | Falls gradually as susceptibles deplete |
| Water example | One well contaminated after flooding | Initial water cases seeding household spread |

#### Field tools used in surveillance
- **FTK (field testing kit)** — residual chlorine, pH, turbidity and an H2S vial; used periodically at every rural source under national water quality monitoring.
- **H2S strip** — a presumptive faecal-pollution screen; a positive strip triggers a sanitary survey and confirmatory culture.
- **Sanitary inspection** — a structured checklist of the source and its surroundings (protection, drainage, latrine distance) — often predicts pollution before the laboratory does.

#### The teaching point
- **Free residual chlorine of 0.2-0.5 mg/L at the consumer's end is the single best field indicator** that a supply is protected — the whole surveillance cycle exists to keep that number alive in the pipes.

> Exam pearl: The investigation skeleton (verify → define → describe → hypothesize → locate → control → report) earns structured marks; pair the epidemic-curve shapes with point-source vs propagated and the answer writes itself.`,
    },
    {
      id: "environment-t19",
      title: "Legislation and Programmes Recap (Environment)",
      body: `A closing line naming the right Act and year lifts almost every environment answer. Keep this consolidated table ready.

#### Acts and rules — quote the year, the name does the rest

| Instrument | Year | What it governs |
|---|---|---|
| Water (Prevention and Control of Pollution) Act | **1974** | First central pollution law; created pollution control boards |
| Air (Prevention and Control of Pollution) Act | **1981** | Air pollution control; boards empowered |
| Environment (Protection) Act | **1986** | Umbrella Act after Bhopal; enables the rules below |
| Public Liability Insurance Act | **1991** | Immediate interim relief for industrial accidents |
| Noise Pollution (Regulation and Control) Rules | **2000** | Area-wise day/night limits; silence zones |
| Bio-medical Waste Management Rules | **2016** | Colour-coded hospital waste; CBWTF system |
| Solid Waste Management Rules | **2016** | Source segregation; ULB duties; EPR |
| E-Waste (Management) Rules | 2016 (amended 2022) | Producer responsibility for electronics |

#### Programmes — one line each
- **Swachh Bharat Mission** (rural and urban) — twin-pit pour-flush latrines, ODF-plus villages, solid and liquid waste management.
- **Jal Jeevan Mission (Har Ghar Jal)** — functional household tap connections; water quality surveillance with FTKs.
- **Pradhan Mantri Ujjwala Yojana** — LPG connections that directly attack chulha smoke.
- **NCAP (National Clean Air Programme, 2019)** — city-level particulate reduction targets; **GRAP** — graded emergency actions as the AQI worsens in Delhi-NCR.
- **IDSP** (Integrated Disease Surveillance Programme) — the reporting channel for suspected water-borne outbreaks.

#### How to use this page in the exam
- Water answer → IS 10500:2012 + Jal Jeevan Mission surveillance line.
- Air answer → Air Act 1981 + EPA 1986 + NCAP/GRAP line.
- Waste answers → BMW Rules 2016 / SWM Rules 2016 + Swachh Bharat line.
- Noise answer → Noise Rules 2000 table; Radiation → AERB-style limits + ALARA.
- Quote only the instruments relevant to the question — one precise closing line beats a dumped list.

> Exam pearl: Examiners reward "name + year + one use". Three precise citations in an LAQ read as scholarship; ten dumped names read as noise.`,
    },
  ],

  // ───────────────────────────── QUESTIONS ─────────────────────────────
  questions: [
    {
      id: "environment-q01",
      marks: 10,
      text: "Describe the methods of purification of water on a large scale (community water supply).",
      answer: `1. **Introduction**: large-scale (community) purification treats a municipal supply in a chain — **storage/plain sedimentation → filtration → disinfection**; surface water needs the full chain, ground water often only disinfection plus salt correction. Draw the flow diagram. (1 m)
2. **Storage / plain sedimentation**: 24-hour storage; approx **50-70% of suspended impurities** settle; roughly half the bacteria removed (values vary — hedge). For rapid systems add **coagulation with alum** (approx 5-50 mg/L) forming aluminium hydroxide floc, flocculation, then primary sedimentation. (1.5 m)
3. **Filtration — the scoring core**:
   - **Slow sand filter**: biological — the **vital layer (schmutzdecke)** ripens in 1-2 weeks and consumes pathogens; rate 0.1-0.4 cu.m/hr; cleaned by scraping the top 1-2 cm; excellent bacteriological quality (approx 99% bacteria removed).
   - **Rapid sand filter**: needs coagulation + sedimentation first; rate **3000-6000 L/hr/sq.m**; cleaned by **backwashing**; compact, high output, needs skill.
   - **Comparison table (8-10 rows)**: rate, pre-treatment, vital layer, effective size (0.2-0.35 vs 0.45-0.7 mm), cleaning, space, cost, skill, bacteriological quality, best use. (3 m)
4. **Chlorination**: mechanism — **HOCl** penetrates the cell wall and inactivates SH enzymes (approx 80x stronger than OCl-); **contact 30 minutes**; define **chlorine demand**; ideal **residual 0.2-0.5 mg/L**; types (plain, pre, post, double, superchlorination + dechlorination, breakpoint); testing by **chloroscope/Horrock's apparatus**. (3 m)
5. **Close — supplementary + surveillance**: aeration, softening, defluoridation where indicated; final check against **IS 10500:2012** (E. coli nil per 100 mL) at the consumer's end. (0.5-1 m)
6. **Memory hooks to close**: HOCl approx 80x stronger than OCl-; the schmutzdecke is the biological heart of the slow sand filter; residual chlorine is the only protection inside the pipes; E. coli nil per 100 mL decides potability.

**Presentation**: treatment-chain flow diagram on top, sand-filter table in the centre, chlorination values bolded. This is the most repeated LAQ of the unit.`,
      mapId: "environment-m01",
      tag: "classic LAQ, repeatedly asked",
    },
    {
      id: "environment-q02",
      marks: 10,
      text: "Describe the methods of disposal of solid waste with their merits and demerits.",
      answer: `1. **Introduction**: define refuse (garbage, rubbish, ashes, street sweepings, industrial, construction, e-waste); Indian composition — organic fraction approx 40-60%; collection with **source segregation (wet/dry/hazardous) under SWM Rules 2016**. (1.5 m)
2. **Sanitary landfill**: engineered trench, compaction in layers, **daily cover of 15-30 cm soil**, liner + leachate collection + gas vents, final capping and reclamation. Merits: economical for large volumes, no residue, methane harvestable. Demerits: land need, leachate/methane risk if unlined, skilled operation. (2 m)
3. **Open dumping**: cheapest but **unacceptable** — flies, rodents, odour, fires, water pollution. (1 m)
4. **Incineration**: approx **900-1000 C**; merits — **75-90% volume reduction**, hygienic, energy recovery, best for pathological waste and land-scarce cities; demerits — cost, **dioxins from chlorinated plastics**, ash disposal. (2 m)
5. **Composting**: **Bangalore method** (anaerobic trenches, alternate layers with soil, approx 6-8 months) vs **mechanical/aerobic** (turned/aerated, approx 4-6 weeks) + vermicomposting; merits — manure, suits organic-rich Indian refuse; demerits — space, odour/flies if mismanaged, needs market. (2 m)
6. **Burial and pyrolysis**: burial for small communities; pyrolysis = oxygen-free heating yielding gas, tar and char. (1 m)
7. **3R / recycling**: reduce, reuse, recycle; EPR; close — "no single method suits all wastes; combine methods". (0.5 m)
8. **Hierarchy line to close**: segregate at source → compost the organic fraction → recycle the dry fraction → landfill only the residual → incinerate the pathological — the modern Indian ordering.

**Presentation**: one compact method-principle-merits-demerits table carries the marks; bold temperatures and time periods.`,
      mapId: "environment-m02",
      tag: "classic LAQ",
    },
    {
      id: "environment-q03",
      marks: 10,
      text: "Define biomedical waste. Describe its classification, colour-coded segregation and treatment as per the Bio-medical Waste Management Rules, 2016.",
      answer: `1. **Definition + law**: waste generated during diagnosis, treatment or immunization of humans/animals, research, production/testing of biologicals; governed by **BMW Management Rules 2016 (MoEFCC)** — 4 colour categories replacing the earlier 10. (1 m)
2. **Colour coding table — the heart of the answer** (5 m):
   - **YELLOW**: human/animal anatomical waste, **placenta**, soiled dressings/bandages/cotton, **cytotoxic waste**, discarded/expired medicines, contaminated linen → **incineration** / deep burial (where CBWTF unavailable).
   - **RED**: contaminated **recyclable plastics** — IV tubing/sets, catheters, urine bags, bottles, syringes without needles → **autoclave/microwave/hydroclave → shredding/mutilation → recycling**.
   - **WHITE translucent puncture-proof**: **sharps** — needles, blades, lancets, syringes with fixed needles → autoclave/dry heat → mutilation/**encapsulation**.
   - **BLUE**: **glassware** (vials, ampoules) and **metallic implants** → disinfection → recycling.
3. **Segregation and labelling**: at the point of generation; biohazard symbol; **bar-code tracking** (2018 amendment); never mix streams. (1 m)
4. **Storage and transport**: untreated waste max **48 hours**; dedicated covered vehicles; **CBWTF**. (1 m)
5. **Treatment standards**: incinerator primary approx **800 ± 100 C**, secondary approx **1050 ± 50 C**; autoclave approx **121 C, 15 psi**. (0.5 m)
6. **Safety rules**: **no chlorinated plastic bags** (dioxins); PPE + **HBV immunization**; needle-stick prevention; **annual report (Form IV) to SPCB**. (0.5 m)
7. **Extra half-mark lines**: liquid BMW goes to the ETP after chemical disinfection; mercury spill kits; bins at the point of generation with foot-pedal lids; fill bags to three-quarters.

**Presentation**: reproduce Schedule I as a 3-column table (bin — contents — treatment); end with the one-line memory: yellow burn, red autoclave-shred, white sharps, blue glass-metal.`,
      mapId: "environment-m03",
      tag: "classic LAQ",
    },
    {
      id: "environment-q04",
      marks: 10,
      text: "Classify radiation. Describe its units, sources, health effects and the principles of protection.",
      answer: `1. **Types** (2 m): **ionizing** — alpha (least penetrating, most damaging inhaled — radon), beta (aluminium stops it), gamma/X-rays (most penetrating; lead/concrete shield), neutrons; **non-ionizing** — UV (skin cancer, cataract), infrared (heat), microwaves/radiofrequency (thermal effects). One hazard line each.
2. **Units — table** (2 m): **Roentgen** = exposure; **rad/Gray = absorbed dose (1 Gy = 100 rad)**; **rem/Sievert = dose equivalent (1 Sv = 100 rem)**; quality factor weighting (alpha approx 20).
3. **Sources** (1.5 m): natural background approx **2.4 mSv/year** — cosmic approx 0.4, terrestrial approx 0.5, internal (K-40 + **radon**) approx 1.3, ingestion approx 0.3; man-made — **medical exposure largest**, then nuclear industry, fallout, occupational.
4. **Health effects** (2.5 m):
   - **Deterministic** (threshold, severity rises): **acute radiation syndrome** — haematopoietic (approx 1-10 Gy), GI (approx 10-30 Gy), CNS (>approx 30 Gy); skin burns, cataract, sterility; LD50 approx 3.5-4.5 Gy.
   - **Stochastic** (no threshold, probability rises): **cancer** — leukaemia earliest (A-bomb survivors); thyroid cancer post-Chernobyl.
   - **Genetic**: hereditary mutations (proven in animals, not in humans).
5. **Protection** (2 m): **ALARA** — minimize **time**, maximize **distance** (inverse square law: double distance = quarter dose), **shielding** (lead/concrete/water); film badge/TLD monitoring; **radon** control (ventilation, seal cracks) as the indoor pollutant.
6. **Memory hooks**: 1 Gy = 100 rad; 1 Sv = 100 rem; alpha = least penetrating, worst inhaled; radon = second cause of lung cancer; LD50 approx 3.5-4.5 Gy; medical exposure = largest man-made source.

**Presentation**: 4 headed sections; units table; ARS sub-table; end with the ALARA mnemonic line.`,
      mapId: "environment-m04",
      tag: "classic LAQ",
    },
    {
      id: "environment-q05",
      marks: 6,
      text: "Compare the slow sand filter and the rapid sand filter.",
      answer: `1. **Intro line**: both are community filtration methods; slow sand purifies **biologically** (vital layer), rapid sand largely **physically** (straining + adsorption). (0.5 m)
2. **Comparison table — the whole answer** (5 m):

| Feature | Slow sand | Rapid sand |
|---|---|---|
| Rate | 0.1-0.4 cu.m/hr | 3000-6000 L/hr/sq.m |
| Pre-treatment | None | Coagulation + sedimentation |
| Vital layer (schmutzdecke) | Present | Absent |
| Effective sand size | 0.2-0.35 mm | 0.45-0.7 mm |
| Cleaning | Scrape top 1-2 cm | Backwashing (water + air) |
| Space | Large | Compact |
| Initial cost | Low | High |
| Skill needed | Minimal | Essential |
| Bacteriological quality | Excellent (approx 99%) | Good |
| Best use | Small towns, clear water | Cities, turbid water |

3. **Close**: slow sand for small clear-water towns; rapid sand for large/turbid city supplies. (0.5 m)
4. **Principle row** (write it as the first row of the table): slow sand = **biological** (vital layer predation); rapid sand = **physical** (straining + adsorption).`,
      mapId: "environment-m05",
    },
    {
      id: "environment-q06",
      marks: 6,
      text: "Define breakpoint chlorination and explain the breakpoint phenomenon with its significance.",
      answer: `1. **Definition**: the stage at which the **chlorine demand** of the water is fully satisfied; beyond it, further chlorine appears as **free residual chlorine in direct proportion to the dose added**. (1.5 m)
2. **Draw the breakpoint curve** — residual (y-axis) vs applied chlorine (x-axis) (2.5 m):
   - Phase 1: residual **rises** as combined chlorine (chloramines) forms.
   - Phase 2: residual **falls** as chloramines are destroyed and ammonia/organics are oxidized; the trough = the **breakpoint**.
   - Phase 3: residual **rises again 1:1** as free chlorine.
3. **Significance**: guarantees ammonia and oxidizable organics are destroyed; yields a predictable **free residual 0.2-0.5 mg/L**; free chlorine tastes/odours less than combined chlorine; basis of superchlorination-dechlorination practice. (2 m)
4. **Verification**: after the breakpoint, confirm the free residual by chloroscope — nil residual means the demand was underestimated.`,
      mapId: "environment-m06",
    },
    {
      id: "environment-q07",
      marks: 6,
      text: "Classify water-related diseases according to Bradley with suitable examples.",
      answer: `1. **Intro**: Bradley (WHO) classification describes four routes linking water and disease. (0.5 m)
2. **Waterborne** — pathogen ingested with water: **cholera, typhoid** (also hepatitis A/E, giardiasis, polio). (1.2 m)
3. **Water-washed (water-scarce)** — insufficient water for hygiene: **trachoma, scabies** (also skin sepsis, louse-borne typhus). (1.2 m)
4. **Water-based** — aquatic host in the parasite's life cycle: **schistosomiasis** (snail), **guinea worm** (copepod). (1.2 m)
5. **Water-related insect vectors** — insects breeding in/near water: **malaria** (Anopheles), **dengue/filariasis** (Aedes/Culex); onchocerciasis. (1.2 m)
6. **Use**: control differs by class — purify water / provide more water / avoid contact / control vectors. (0.7 m)
7. **Exam trap line**: schistosomiasis is water-BASED (snail host), not waterborne — and guinea worm used the copepod, which is why cloth filtration broke its chain.`,
      mapId: "environment-m07",
    },
    {
      id: "environment-q08",
      marks: 6,
      text: "Describe the effects of noise on health and the recommended noise limits.",
      answer: `1. **Decibel line**: logarithmic unit (10 x log of intensity ratio); conversation **60-65 dB**; **pain threshold 130-140 dB**. (1 m)
2. **Auditory effects**: **temporary threshold shift**; **noise-induced hearing loss** — permanent, starts in high frequencies (**4K dip at 4000 Hz**), seen in weavers/boilermakers and increasingly from earphone "social noise". (2 m)
3. **Non-auditory effects**: **annoyance**, **sleep disturbance**, **hypertension/cardiovascular risk**, reduced work efficiency and accidents, impaired learning in children. (1.5 m)
4. **Limits (Noise Rules 2000, CPCB) — table**: industrial **75/70**, commercial **65/55**, **residential 55/45**, silence zone **50/40 dB** (day/night); horns banned in silence zones; loudspeakers need permission. (1.5 m)
5. **Control line**: legislation + engineering (silencers, enclosures) + zoning/green belts + personal protection + audiometry of workers.`,
      mapId: "environment-m08",
    },
    {
      id: "environment-q09",
      marks: 6,
      text: "Write a note on the Air Quality Index (AQI) of India.",
      answer: `1. **Definition**: colour-coded single-number index by **CPCB (2015)**; based on **8 pollutants** (PM2.5, PM10, NO2, SO2, CO, O3, NH3, Pb); overall AQI = **worst sub-index** ("one out, all out"). (1.5 m)
2. **Six categories — table** (3 m):

| AQI | Category | Health statement |
|---|---|---|
| 0-50 | Good | Minimal impact |
| 51-100 | Satisfactory | Minor discomfort to sensitive people |
| 101-200 | Moderately polluted | Discomfort to lung/heart patients, children, elderly |
| 201-300 | Poor | Discomfort to most on prolonged exposure |
| 301-400 | Very poor | Respiratory illness on prolonged exposure |
| 401-500 | Severe | Affects even healthy people |

3. **Uses**: public advisories; **GRAP** emergency actions in Delhi-NCR; media/research; close by linking PM2.5 to mortality. (1.5 m)
4. **Extra lines**: AQI caps at 500 and never goes negative; always report the **dominant pollutant** alongside the number; NCAP uses AQI trends to target cities.`,
      mapId: "environment-m09",
    },
    {
      id: "environment-q10",
      marks: 6,
      text: "Describe the colour coding of biomedical waste bins and their contents under BMW Rules 2016.",
      answer: `1. **Intro**: BMW Management Rules 2016 — **four colour categories**; segregation **at the point of generation**; bags must be non-chlorinated. (1 m)
2. **Table — bin / contents / treatment** (4.5 m):

| Bin | Contents | Treatment |
|---|---|---|
| **YELLOW** | Anatomical waste, placenta, soiled dressings, cytotoxic, discarded medicines | Incineration / deep burial |
| **RED** | Contaminated recyclable plastics (IV tubing, catheters, bottles, syringes without needle) | Autoclave/microwave → shred → recycle |
| **WHITE** (translucent, puncture-proof) | Sharps — needles, blades, syringes with fixed needles | Autoclave/dry heat → mutilate/encapsulate |
| **BLUE** | Glassware (vials, ampoules), metallic implants | Disinfect → recycle |

3. **Close**: 48-hour storage limit for untreated waste; transport to **CBWTF**; bar-code labels; **no chlorinated bags**. (0.5 m)
4. **Trap lines**: needles = WHITE puncture-proof container; **syringes WITHOUT the needle = RED**; contaminated gloves = RED, but grossly soiled linen = YELLOW.`,
      mapId: "environment-m10",
    },
    {
      id: "environment-q11",
      marks: 6,
      text: "Describe sanitary landfill as a method of solid waste disposal, with its merits and demerits.",
      answer: `1. **Definition**: an engineered burial in which refuse is compacted in layers and **covered daily with 15-30 cm of soil** — "sanitary" because flies, odour and pollution are controlled. (1 m)
2. **Method (draw cross-section)**: trench; refuse compacted in thin layers; **daily soil cover**; **liner + leachate collection** system; **gas vents** (methane + CO2); final capping; land reclaimed for parks/playgrounds. (2.5 m)
3. **Merits**: economical for large volumes; no open residue to handle; **methane harvestable** as fuel; land reclamation; accepted long-term option. (1.5 m)
4. **Demerits**: needs large land; **methane explosion** and **leachate pollution** risk if unlined; requires skilled operation and monitoring; unsuitable siting near wells/streams. (1 m)
5. **Engineering line**: liner + leachate collection + gas vents + daily cover are exactly what distinguish a sanitary landfill from an open dump.`,
      mapId: "environment-m11",
    },
    {
      id: "environment-q12",
      marks: 6,
      text: "Describe the working of a septic tank and its essential requirements.",
      answer: `1. **Definition/use**: underground water-tight tank for **water-carriage excreta disposal** in small groups — individual houses, hostels, hospitals — where sewers are absent. (1 m)
2. **Parts and working (draw diagram)**: inlet, settling/digestion chamber, outlet baffle, **vent pipe**; solids settle to the bottom; **sludge digested anaerobically**; clarified effluent flows out. (2 m)
3. **Essential requirements**: **retention approx 24 hours**; capacity includes sludge storage; **effluent → soak pit** or subsurface dispersion trench (never a stream); **desludging every approx 6 months-2 years**; venting for gases; siting away from wells. (2 m)
4. **Merits/demerits**: simple, odourless when maintained, no sewerage needed vs needs water supply, space, periodic cleaning; faulty soak pit can pollute ground water. (1 m)
5. **Sizing line**: capacity = daily flow x retention (approx 24 h) + sludge storage (accumulation over approx 6 months-2 years) — undersizing is the commonest failure.`,
      mapId: "environment-m12",
    },
    {
      id: "environment-q13",
      marks: 6,
      text: "Explain the mechanism of the oxidation pond in sewage treatment, with its merits and demerits.",
      answer: `1. **Definition**: an oxidation (waste stabilization) pond is a **shallow pond** in which sewage is treated naturally by **algae-bacteria symbiosis**. (1 m)
2. **Mechanism (draw diagram)** (2.5 m):
   - Aerobic bacteria oxidize dissolved organic matter → CO2 + nutrients.
   - **Algae use CO2 + sunlight → photosynthesis → release oxygen** back to the bacteria.
   - The **facultative lower layer** anaerobically digests settled sludge.
3. **Design essentials**: depth **1-1.5 m**; long **retention approx 2-6 weeks**; low organic loading. (0.5 m)
4. **Merits**: cheap and simple; ideal for warm sunny climates (India); good **pathogen kill by sunlight**; nutrient-rich effluent usable for irrigation. (1 m)
5. **Demerits**: needs large land; odour and **mosquito breeding** if overloaded; efficiency depends on sunlight/climate. (1 m)
6. **Variants line**: oxidation ditch (loop channel with paddle aerators) for small towns; maturation ponds after the pond add pathogen kill.`,
      mapId: "environment-m13",
    },
    {
      id: "environment-q14",
      marks: 6,
      text: "Describe self-purification of streams and the zones involved.",
      answer: `1. **Concept**: after sewage is discharged, natural physical, chemical and biological processes **restore stream quality** downstream — the basis of siting water intakes. (1 m)
2. **Four zones — draw the longitudinal stream diagram** (3 m):
   - **Zone of degradation**: turbid water; DO starts falling; settable solids deposit.
   - **Zone of active decomposition**: heaviest pollution; DO very low (may reach zero); anaerobic decay, sludge-gas bubbles; **fish die**.
   - **Zone of recovery**: DO rises toward normal; water clears; fish return.
   - **Zone of cleaner water**: near-natural quality restored.
3. **Helping factors**: reaeration (turbulence), sunlight (photosynthesis), dilution, sedimentation, biological oxidation, temperature and flow velocity. (1.5 m)
4. **Practical use**: keep the **water intake upstream** and the sewage outfall downstream of a town. (0.5 m)
5. **Indicator line**: fish die in decomposition, return in recovery, thrive in clean water — a memorable biological scale of pollution.`,
      mapId: "environment-m14",
    },
    {
      id: "environment-q15",
      marks: 4,
      text: "Write a short note on residual chlorine.",
      answer: `1. **Definition**: the chlorine remaining in water after the **chlorine demand** is satisfied; the **free residual** is the disinfecting fraction that guards against recontamination in pipes. (1.5 m)
2. **Ideal value**: **0.2-0.5 mg/L** free residual after a **contact period of approx 30 minutes** (IS 10500:2012 minimum 0.2 mg/L). (1 m)
3. **Testing**: **chloroscope / Horrock's apparatus** — orthotolidine colour comparison, read in mg/L; OTA is being replaced by the **DPD method**. (0.75 m)
4. **Significance**: proof of adequate chlorination; excess causes taste/odour complaints; nil residual means demand was unmet or water recontaminated. (0.75 m)
5. **One-line extra**: the residual is FREE chlorine (combined chlorine is weaker); it must persist to the farthest tap.`,
      mapId: "environment-m15",
    },
    {
      id: "environment-q16",
      marks: 4,
      text: "Write a short note on fluoride in drinking water.",
      answer: `1. **Ideal level**: **0.5-0.8 mg/L** (K Park); IS 10500:2012 — acceptable 1.0 mg/L, permissible 1.5 mg/L. (1 m)
2. **Deficiency** (below approx 0.5 mg/L): **dental caries**. (0.5 m)
3. **Excess**: **dental fluorosis** (mottled enamel, from approx 1.5-2 mg/L in childhood) and, with years of higher intake, **skeletal fluorosis** (stiff joints, deformities). Endemic in Rajasthan, Telangana, AP, Gujarat, MP, Haryana. (1.5 m)
4. **Control**: **Nalgonda technique** (alum + bleaching powder + lime; NEERI), activated alumina filters. (1 m)
5. **Closing line**: fluorosis is irreversible — prevention is the only cure.`,
      mapId: "environment-m16",
    },
    {
      id: "environment-q17",
      marks: 4,
      text: "Describe the pour-flush water-seal latrine.",
      answer: `1. **Parts**: squatting **pan** connected to a steep **water-seal trap** discharging into a pit; the **twin-pit pour-flush** version is the Swachh Bharat standard (alternate pits, in-situ composting). (1.5 m)
2. **Water seal**: approx **1.5-2.5 cm deep**; flushing needs only **1-2 L of water** (vs 10-15 L for a cistern flush). (1 m)
3. **Merits**: odourless, **fly-proof** (seal blocks the fly route), cheap, culturally acceptable; pits compost excreta safely. (1 m)
4. **Requirement**: assured water supply close to the latrine. (0.5 m)
5. **Extra line**: the water seal is what makes the latrine odourless and fly-proof — it must never be allowed to run dry.`,
      mapId: "environment-m17",
    },
    {
      id: "environment-q18",
      marks: 4,
      text: "Describe the methods of small-scale (household) purification of water.",
      answer: `1. **Boiling**: vigorous rolling boil **5-10 minutes** — kills bacteria, viruses, ova, spores; demerits: fuel cost, altered taste, **no residual protection**. (1 m)
2. **Chemical**: **bleaching powder** (calcium hypochlorite, approx **33% available chlorine**; well "pot method" for wells); **chloramine** (stable residual, suits long pipelines); iodine for travellers. (1.5 m)
3. **Filters**: ceramic **candle filters** — clean regularly or Pseudomonas grows; no residual. (0.75 m)
4. **Solar disinfection (SODIS)**: clear PET bottle, clear water, sunlight **approx 6 hours** (2 days cloudy). (0.75 m)
5. **Closing line**: only chlorination leaves a residual — store treated water in a narrow-mouthed covered container with a tap.`,
      mapId: "environment-m18",
    },
    {
      id: "environment-q19",
      marks: 4,
      text: "Explain the decibel scale with everyday examples.",
      answer: `1. **Definition**: the decibel is one-tenth of a bel; **dB = 10 x log10 (sound intensity / reference intensity)** — a logarithmic scale, so +10 dB approximates a ten-fold intensity rise. (1.5 m)
2. **Everyday landmarks**: **0 dB** threshold of hearing; **30 dB** whisper; **60-65 dB** conversation; **80-90 dB** heavy traffic/loud music; **90 dB(A)** occupational 8-hour limit; **130-140 dB** pain threshold. (2 m)
3. **Relevance**: risk of hearing damage rises with prolonged exposure above approx 85 dB; residential night limit is 45 dB. (0.5 m)
4. **Extra line**: +10 dB approximates a ten-fold intensity jump — the scale is logarithmic, so small number changes are big physical changes.`,
      mapId: "environment-m19",
    },
    {
      id: "environment-q20",
      marks: 4,
      text: "Write a short note on radon.",
      answer: `1. **What it is**: **radon-222**, an invisible, odourless **radioactive gas (alpha emitter)** formed by uranium decay in soil and rock. (1 m)
2. **How humans are exposed**: seeps through foundation cracks and drains; accumulates in **closed, poorly ventilated houses** (basements, ground floors). (1 m)
3. **Health effect**: **lung cancer — the second leading cause after smoking**; synergistic with smoking; IARC Group 1. (1 m)
4. **Control**: ventilation, sealing cracks and floors, sub-slab depressurization; reference level approx **148 Bq/m3 (4 pCi/L)**. (1 m)
5. **Extra line**: radon + smoking multiply the lung cancer risk — the two act synergistically, not additively.`,
      mapId: "environment-m20",
    },
    {
      id: "environment-q21",
      marks: 4,
      text: "Differentiate between the activated sludge process and the trickling filter.",
      answer: `1. **Principle**: activated sludge = **suspended growth** — sewage aerated with a microbial **floc** in a tank; trickling filter = **attached growth** — sewage sprayed over media carrying a **biological (zoogleal) film**. (1.5 m)
2. **BOD removal**: approx **85-95%** vs approx **60-85%**. (1 m)
3. **Cost/operation**: activated sludge needs power (blowers) + skilled operators; trickling filter is simpler and tolerant of shock loads but needs more land and attracts Psychoda flies. (1 m)
4. **Sludge handling**: activated sludge recycles part of settled sludge back (**return sludge**); trickling filter sludge is simply removed. (0.5 m)
5. **Extra line**: trickling filter nuisance = **Psychoda flies**; activated sludge nuisance = none if aeration is kept up.`,
      mapId: "environment-m21",
    },
    {
      id: "environment-q22",
      marks: 4,
      text: "Write a short note on the 3R principle of waste management.",
      answer: `1. **Reduce**: generate less waste — refuse excess packaging, buy durable goods, e-billing; the cheapest waste is the one never created. (1.3 m)
2. **Reuse**: lengthen product life — refill bottles, repair, donate usable items. (1.3 m)
3. **Recycle**: segregate dry recyclables (paper, glass, metal, plastic) for reprocessing and **compost wet waste**; operationalized by **SWM Rules 2016 source segregation** and **Extended Producer Responsibility (EPR)**. (1.4 m)
4. **Hierarchy line**: reduce beats reuse, reuse beats recycle — recycling is the last resort, not the first plan.`,
      mapId: "environment-m22",
    },
    {
      id: "environment-q23",
      marks: 2,
      text: "Define breakpoint chlorination.",
      answer: `The stage at which the **chlorine demand** of the water is fully satisfied; beyond this point further added chlorine appears as **free residual chlorine in direct proportion to the dose**. It confirms that ammonia and oxidizable organics have been destroyed.`,
      mapId: "environment-m23",
    },
    {
      id: "environment-q24",
      marks: 2,
      text: "What is the ideal residual chlorine in drinking water?",
      answer: `**0.2-0.5 mg/L of free residual chlorine**, present after a contact period of approx **30 minutes**. IS 10500:2012 requires a minimum of 0.2 mg/L; tested by chloroscope (orthotolidine/DPD) or Horrock's apparatus.`,
      mapId: "environment-m24",
    },
    {
      id: "environment-q25",
      marks: 2,
      text: "What is the pain threshold of noise in decibels?",
      answer: `Approx **130-140 dB** — above this level sound is perceived as pain. Context: normal conversation is 60-65 dB and hearing damage begins with prolonged exposure around 85 dB.`,
      mapId: "environment-m25",
    },
    {
      id: "environment-q26",
      marks: 2,
      text: "What is ALARA?",
      answer: `**A**s **L**ow **A**s **R**easonably **A**chievable — the radiation protection doctrine that every exposure be kept as low as reasonably achievable by minimizing **time**, maximizing **distance** (inverse square law) and using **shielding** (lead, concrete, water).`,
      mapId: "environment-m26",
    },
    {
      id: "environment-q27",
      marks: 2,
      text: "Give four examples of waste that goes into the yellow bin.",
      answer: `Any four: human/animal **anatomical waste** (organs, tissues), **placenta**, **soiled dressings/bandages/cotton**, **cytotoxic waste**, **discarded medicines**, contaminated linen — treated by **incineration** or deep burial.`,
      mapId: "environment-m27",
    },
    {
      id: "environment-q28",
      marks: 2,
      text: "Name the zones of self-purification of a stream.",
      answer: `In downstream order: 1. Zone of **degradation**, 2. Zone of **active decomposition**, 3. Zone of **recovery**, 4. Zone of **cleaner water**.`,
      mapId: "environment-m28",
    },
    {
      id: "environment-q29",
      marks: 2,
      text: "Define Air Quality Index (AQI).",
      answer: `A **colour-coded, single-number index** (CPCB, 2015) summarizing daily air pollution from **8 pollutants** (PM2.5, PM10, NO2, SO2, CO, O3, NH3, Pb); the overall AQI equals the **worst pollutant's sub-index**, graded from Good (0-50) to Severe (401-500).`,
      mapId: "environment-m29",
    },
  ],

  // ───────────────────────────── MAPS ─────────────────────────────
  maps: [
    {
      id: "environment-m01",
      qId: "environment-q01",
      title: "Large-scale Water Purification",
      marks: 10,
      tree: `LARGE-SCALE WATER PURIFICATION (10M)
├── 1. Intro: community treatment chain (flow diagram)
│   └── source → storage → filtration → disinfection → supply
├── 2. Storage / plain sedimentation (24 h)
│   ├── approx 50-70% suspended matter settles
│   └── roughly half the bacteria removed; alum coagulation
│       forms floc before rapid filters
├── 3. Filtration — two methods
│   ├── Slow sand filter
│   │   ├── vital (schmutzdecke) layer = biological action
│   │   └── rate 0.1-0.4 cu.m/hr; scrape-clean; excellent quality
│   └── Rapid sand filter (coagulation + sedimentation first)
│       ├── rate 3000-6000 L/hr/sq.m
│       └── cleaned by backwashing; compact, skilled running
├── 4. Chlorination
│   ├── mechanism: HOCl inactivates SH enzymes (80x vs OCl-)
│   ├── chlorine demand; contact 30 min; residual 0.2-0.5 mg/L
│   └── types: plain, pre, post, double, super + breakpoint
├── 5. Supplementary: aeration, softening, defluoridation
└── 6. Close: final check vs IS 10500 (E. coli nil per 100 mL)`,
      strategy: "~9 min. Flow diagram on top, slow-vs-rapid table in the centre, chlorination values bolded. Two full pages.",
    },
    {
      id: "environment-m02",
      qId: "environment-q02",
      title: "Solid Waste Disposal Methods",
      marks: 10,
      tree: `SOLID WASTE DISPOSAL METHODS (10M)
├── 1. Intro: refuse types + SWM Rules 2016 segregation
│   └── wet (biodegradable) / dry (recyclable) / hazardous
├── 2. Sanitary landfill
│   ├── trench, compaction, daily 15-30 cm soil cover
│   ├── merits: cheap, large volumes, land reclamation, gas
│   └── demerits: land need, leachate, methane risk
├── 3. Open dumping — unacceptable (flies, odour, pollution)
├── 4. Incineration (approx 900-1000 C)
│   ├── merits: 75-90% volume cut, hygienic, energy
│   └── demerits: costly, dioxins (chlorinated plastic), ash
├── 5. Composting
│   ├── Bangalore method (anaerobic trenches, 6-8 months)
│   └── mechanical/aerobic (4-6 weeks); vermicomposting
├── 6. Burial — small communities and institutions
├── 7. Pyrolysis — oxygen-free; gas + tar + char
└── 8. 3R: reduce, reuse, recycle; EPR; combine methods`,
      strategy: "~9 min. One method-principle-merits-demerits table is the scoring engine; bold temperatures and durations.",
    },
    {
      id: "environment-m03",
      qId: "environment-q03",
      title: "Biomedical Waste Management",
      marks: 10,
      tree: `BIOMEDICAL WASTE MANAGEMENT (10M)
├── 1. Definition + BMW Rules 2016 (MoEFCC); 4 categories
├── 2. Colour coding table (heart of the answer)
│   ├── YELLOW: anatomical, placenta, soiled dressings,
│   │   cytotoxic, discarded medicines → incineration /
│   │   deep burial (where CBWTF unavailable)
│   ├── RED: contaminated recyclable plastics (IV sets,
│   │   catheters) → autoclave, shred, recycle
│   ├── WHITE (translucent, puncture-proof): sharps
│   │   → autoclave/dry heat, mutilate, encapsulate
│   └── BLUE: glassware, metallic implants → disinfect,
│       recycle
├── 3. Segregation at source; biohazard label; bar-code
├── 4. Storage: untreated waste max 48 h; dedicated transport
├── 5. CBWTF — common treatment facility
├── 6. Standards: incinerator 800/1050 C; autoclave 121 C
└── 7. Safety: no chlorinated bags; HBV vaccine; annual report`,
      strategy: "~9 min. Reproduce Schedule I as a 3-column table (bin — contents — treatment); quote the 48 h rule and temperatures.",
    },
    {
      id: "environment-m04",
      qId: "environment-q04",
      title: "Radiation: Effects and Protection",
      marks: 10,
      tree: `RADIATION: EFFECTS AND PROTECTION (10M)
├── 1. Types
│   ├── ionizing: alpha, beta, gamma, X-rays
│   │   ├── alpha: least penetrating; worst inhaled (radon)
│   │   └── gamma/X: most penetrating; lead/concrete shield
│   └── non-ionizing: UV, infrared, microwaves
├── 2. Units table
│   ├── Roentgen = exposure
│   ├── rad / Gray = absorbed (1 Gy = 100 rad)
│   └── rem / Sievert = equivalent (1 Sv = 100 rem)
├── 3. Sources: natural approx 2.4 mSv/yr (cosmic 0.4,
│   terrestrial 0.5, internal+radon 1.3, food 0.3);
│   man-made: medical largest
├── 4. Health effects
│   ├── deterministic (threshold): acute radiation syndrome
│   │   ├── haematopoietic / GI / CNS forms
│   │   └── burns, cataract, sterility; LD50 3.5-4.5 Gy
│   ├── stochastic (no threshold): cancer, leukaemia
│   └── genetic: hereditary mutations
├── 5. Protection: ALARA — time, distance (inverse square),
│   shielding; film badge/TLD monitoring
└── 6. Radon: indoor radioactive gas → lung cancer; ventilate`,
      strategy: "~9 min. Four headed sections; the units table and the ARS sub-table carry the marks; end with ALARA.",
    },
    {
      id: "environment-m05",
      qId: "environment-q05",
      title: "Slow vs Rapid Sand Filter",
      marks: 6,
      tree: `SLOW vs RAPID SAND FILTER (6M)
├── 1. Draw full comparison table (core of the answer)
│   ├── rate: 0.1-0.4 cu.m/hr vs 3000-6000 L/hr/sq.m
│   ├── pre-treatment: raw storage vs coagulation +
│   │   sedimentation (alum)
│   ├── vital (schmutzdecke) layer: present vs absent
│   ├── effective sand size: 0.2-0.35 mm vs 0.45-0.7 mm
│   ├── cleaning: scrape top 1-2 cm vs backwash + air scour
│   ├── space: large vs small
│   ├── cost/skill: low vs high
│   └── bacteriological quality: excellent (approx 99%) vs good
└── 2. Use: slow = small towns, clear water; rapid = cities,
    turbid water, large output`,
      strategy: "~4.5 min. Pure table answer; 8-10 rows minimum; end with the one-line use difference.",
    },
    {
      id: "environment-m06",
      qId: "environment-q06",
      title: "Breakpoint Chlorination",
      marks: 6,
      tree: `BREAKPOINT CHLORINATION (6M)
├── 1. Define: chlorine demand fully met; free residual
│   appears in proportion to dose
├── 2. Draw the breakpoint curve (3 phases)
│   ├── rise: residual = combined chlorine (chloramines)
│   ├── fall: chloramines + organics oxidized/destroyed;
│   │   trough = the breakpoint
│   └── rise again: free residual proportional (1:1)
├── 3. Significance
│   ├── ammonia + oxidizable organics destroyed
│   └── predictable free residual 0.2-0.5 mg/L
└── 4. Related: superchlorination, dechlorination`,
      strategy: "~4.5 min. The labelled curve is half the marks; definition box + 3 significance lines.",
    },
    {
      id: "environment-m07",
      qId: "environment-q07",
      title: "Bradley Classification",
      marks: 6,
      tree: `BRADLEY CLASSIFICATION (6M)
├── 1. Intro: four routes linking water and disease
├── 2. Waterborne: ingest pathogen in water
│   └── cholera, typhoid; hepatitis A/E, giardiasis
├── 3. Water-washed (water-scarce): poor hygiene
│   └── trachoma, scabies; skin sepsis, louse typhus
├── 4. Water-based: aquatic host in life cycle
│   └── schistosomiasis (snail), guinea worm (copepod)
├── 5. Water-related insect vectors: breed in water
│   └── malaria (Anopheles), dengue/filariasis (Aedes/Culex)
└── 6. Use: purify water / more water / avoid contact /
    vector control — matching control to class`,
      strategy: "~4 min. 4 mini-headings with 2 examples each; end with the control-mapping line.",
    },
    {
      id: "environment-m08",
      qId: "environment-q08",
      title: "Noise: Effects and Limits",
      marks: 6,
      tree: `NOISE: EFFECTS AND LIMITS (6M)
├── 1. Decibel: 10 x log (I/I0); conversation 60-65 dB;
│   pain threshold 130-140 dB
├── 2. Auditory effects
│   ├── temporary threshold shift
│   └── noise-induced hearing loss (4K dip), occupational
│       and social (earphones)
├── 3. Non-auditory: annoyance, sleep disturbance,
│   hypertension, reduced efficiency, accidents
├── 4. CPCB limits (day/night): industrial 75/70, commercial
│   65/55, residential 55/45, silence zone 50/40
└── 5. Control: legislation, silencers, zoning, ear protection`,
      strategy: "~4 min. Effects split auditory vs non-auditory; reproduce the 4-row limits table.",
    },
    {
      id: "environment-m09",
      qId: "environment-q09",
      title: "Air Quality Index (CPCB)",
      marks: 6,
      tree: `AIR QUALITY INDEX (CPCB) (6M)
├── 1. Define: colour-coded index, worst of 8 pollutants
│   (PM2.5, PM10, NO2, SO2, CO, O3, NH3, Pb); CPCB 2015
├── 2. Six-category table (must draw)
│   ├── Good 0-50 — minimal impact
│   ├── Satisfactory 51-100 — minor discomfort (sensitive)
│   ├── Moderate 101-200 — discomfort (lung/heart disease)
│   ├── Poor 201-300 — discomfort to most (prolonged)
│   ├── Very poor 301-400 — respiratory illness
│   └── Severe 401-500 — affects healthy people too
├── 3. One-out-all-out rule; caps at 500
└── 4. Uses: advisories, GRAP actions, media reporting`,
      strategy: "~4.5 min. The 6-band table with ranges + one health statement each is the whole answer.",
    },
    {
      id: "environment-m10",
      qId: "environment-q10",
      title: "BMW Colour Coding",
      marks: 6,
      tree: `BMW COLOUR CODING (2016 RULES) (6M)
├── 1. Segregation at source into 4 colour-coded streams
├── 2. YELLOW: human/animal anatomical waste, placenta,
│   soiled dressings, cytotoxic, discarded medicines
│   └── treatment: incineration / deep burial
├── 3. RED: contaminated recyclable plastics (IV tubing,
│   catheters, bottles, syringes without needle)
│   └── autoclave/microwave → shred → recycle
├── 4. WHITE (translucent, puncture-proof): sharps —
│   needles, blades, syringes with fixed needles
│   └── autoclave/dry heat → mutilate/encapsulate
└── 5. BLUE: glassware, metallic implants
    └── disinfect → recycle`,
      strategy: "~4.5 min. Bin — contents — treatment table exactly as in Schedule I; mention non-chlorinated bags.",
    },
    {
      id: "environment-m11",
      qId: "environment-q11",
      title: "Sanitary Landfill",
      marks: 6,
      tree: `SANITARY LANDFILL (6M)
├── 1. Define: engineered burial — daily compaction + soil
│   cover ("sanitary" = fly/odour/pollution controlled)
├── 2. Method (draw cross-section)
│   ├── trench; refuse compacted in thin layers
│   ├── daily cover 15-30 cm earth
│   ├── liner + leachate collection; gas vents
│   └── final capping; land reclaimed for parks
├── 3. Merits: cheap for large volumes; no residue;
│   methane harvestable; reclamation
└── 4. Demerits: land need; methane explosion; leachate if
    unlined; skilled operation`,
      strategy: "~4 min. Labelled trench cross-section + two bullet blocks of merits/demerits.",
    },
    {
      id: "environment-m12",
      qId: "environment-q12",
      title: "Septic Tank",
      marks: 6,
      tree: `SEPTIC TANK (6M)
├── 1. Definition: underground water-carriage tank for
│   small groups where sewers are absent
├── 2. Parts + working (draw diagram)
│   ├── inlet, settling chamber, outlet baffle, vent pipe
│   ├── solids settle; sludge digested anaerobically
│   └── clarified effluent flows out
├── 3. Essentials: retention approx 24 h; sludge storage
│   capacity; desludge every 6 months-2 years
├── 4. Effluent → soak pit / dispersion trench (never stream)
└── 5. Merits/demerits: simple, odourless vs water + space +
    periodic cleaning; soak pit failure pollutes ground water`,
      strategy: "~4 min. Draw the tank with inlet/baffle/vent/soak pit; quote retention and desludging intervals.",
    },
    {
      id: "environment-m13",
      qId: "environment-q13",
      title: "Oxidation Pond",
      marks: 6,
      tree: `OXIDATION POND (6M)
├── 1. Definition: shallow stabilization pond — sewage
│   treated naturally by algae-bacteria symbiosis
├── 2. Mechanism (draw diagram)
│   ├── aerobic bacteria oxidize organics → CO2 + nutrients
│   ├── algae use CO2 + sunlight → photosynthesis → O2
│   └── facultative bottom layer digests settled sludge
├── 3. Design: depth 1-1.5 m; retention approx 2-6 weeks
├── 4. Merits: cheap, simple, suits sunny India, sunlight
│   kills pathogens, nutrient-rich effluent
└── 5. Demerits: large land, odour/mosquitoes if overloaded,
    sunlight and climate dependent`,
      strategy: "~4 min. Draw the pond with sun + algae + bacteria + sludge zones labelled; then 2-line merits/demerits.",
    },
    {
      id: "environment-m14",
      qId: "environment-q14",
      title: "Self-purification of Streams",
      marks: 6,
      tree: `SELF-PURIFICATION OF STREAMS (6M)
├── 1. Concept: natural recovery after sewage discharge
├── 2. Four zones downstream (draw longitudinal diagram)
│   ├── 1. Degradation: turbid, DO falls, solids settle
│   ├── 2. Active decomposition: DO near zero, anaerobic,
│   │   sludge gas bubbles, fish die
│   ├── 3. Recovery: DO rises, water clears, fish return
│   └── 4. Cleaner water: near-natural quality
├── 3. Factors: reaeration, sunlight, dilution, sedimentation,
│   biological oxidation, temperature, flow
└── 4. Use: water intake upstream, sewage outfall downstream`,
      strategy: "~4 min. The longitudinal stream diagram with 4 labelled zones is half the answer; then factors.",
    },
    {
      id: "environment-m15",
      qId: "environment-q15",
      title: "Residual Chlorine",
      marks: 4,
      tree: `RESIDUAL CHLORINE (4M)
├── 1. Definition: chlorine remaining after the chlorine
│   demand is satisfied (free residual = disinfecting part)
├── 2. Ideal value: 0.2-0.5 mg/L after approx 30 min
│   contact (IS 10500 minimum 0.2 mg/L)
├── 3. Testing: chloroscope / Horrock's apparatus
│   (orthotolidine; DPD now preferred)
└── 4. Value: guards against recontamination in pipes;
    excess → taste/odour complaints`,
      strategy: "~2.5 min. Definition + value + testing + one significance line.",
    },
    {
      id: "environment-m16",
      qId: "environment-q16",
      title: "Fluoride in Drinking Water",
      marks: 4,
      tree: `FLUORIDE IN DRINKING WATER (4M)
├── 1. Ideal: 0.5-0.8 mg/L (IS 10500: 1.0 acceptable,
│   1.5 permissible)
├── 2. Deficiency: dental caries
├── 3. Excess: dental fluorosis (approx 1.5-2 mg/L, childhood)
│   → skeletal fluorosis (years of high intake);
│   endemic: Rajasthan, Telangana, AP, Gujarat, MP
└── 4. Control: Nalgonda technique (alum + bleaching powder
    + lime), activated alumina`,
      strategy: "~2.5 min. Table of level vs effect, then defluoridation line.",
    },
    {
      id: "environment-m17",
      qId: "environment-q17",
      title: "Pour-flush Water-seal Latrine",
      marks: 4,
      tree: `POUR-FLUSH WATER-SEAL LATRINE (4M)
├── 1. Parts: pan + steep water-seal trap + pit;
│   twin-pit version = Swachh Bharat standard
├── 2. Water seal approx 1.5-2.5 cm deep; needs only
│   1-2 L per flush (vs 10-15 L cistern flush)
├── 3. Merits: odourless, fly-proof, cheap, accepted;
│   pits compost excreta in situ
└── 4. Requirement: assured water supply nearby`,
      strategy: "~2.5 min. Simple labelled sketch of pan + seal + pit, then 3 merit lines.",
    },
    {
      id: "environment-m18",
      qId: "environment-q18",
      title: "Small-scale Water Purification",
      marks: 4,
      tree: `SMALL-SCALE WATER PURIFICATION (4M)
├── 1. Boiling: rolling boil 5-10 min; kills all pathogens;
│   demerits — fuel, taste, no residual
├── 2. Chemical: bleaching powder (33% available chlorine;
│   well pot method), chloramine (stable residual),
│   iodine for travellers
├── 3. Filters: candle (ceramic) — clean regularly or
│   Pseudomonas grows; no residual
└── 4. SODIS: clear PET bottle, sunlight approx 6 h`,
      strategy: "~2.5 min. Four bolded headings, one-two lines each; state the common demerit (no residual protection).",
    },
    {
      id: "environment-m19",
      qId: "environment-q19",
      title: "Decibel Scale",
      marks: 4,
      tree: `DECIBEL SCALE (4M)
├── 1. dB = 10 x log10 (intensity / reference intensity);
│   logarithmic — +10 dB approx 10x intensity
├── 2. Landmarks
│   ├── 0 dB hearing threshold; 30 dB whisper
│   ├── 60-65 dB conversation
│   ├── 80-90 dB heavy traffic; 90 dB(A) occupational limit
│   └── 130-140 dB pain threshold
└── 3. Use: damage risk rises above approx 85 dB prolonged`,
      strategy: "~2.5 min. Formula + level table; quote at least 5 landmarks.",
    },
    {
      id: "environment-m20",
      qId: "environment-q20",
      title: "Radon",
      marks: 4,
      tree: `RADON (4M)
├── 1. What: radon-222 — invisible, odourless radioactive
│   gas (alpha emitter) from uranium decay in soil/rock
├── 2. Exposure: seeps through foundation cracks; accumulates
│   in closed, poorly ventilated houses and basements
├── 3. Health: lung cancer — 2nd leading cause after smoking;
│   synergistic with smoking; IARC Group 1
└── 4. Control: ventilation, seal cracks, sub-slab suction;
    action level approx 148 Bq/m3 (4 pCi/L)`,
      strategy: "~2.5 min. Four one-two line blocks.",
    },
    {
      id: "environment-m21",
      qId: "environment-q21",
      title: "Activated Sludge vs Trickling Filter",
      marks: 4,
      tree: `ACTIVATED SLUDGE vs TRICKLING FILTER (4M)
├── 1. Principle: suspended growth (aeration tank with
│   microbial floc + return sludge) vs attached growth
│   (zoogleal film on media)
├── 2. BOD removal: approx 85-95% vs approx 60-85%
├── 3. Cost/skill: high power + skilled vs simpler;
│   land: compact vs larger; flies: none vs Psychoda
└── 4. Shock loads: sensitive vs tolerant`,
      strategy: "~2.5 min. Four-row mini table; principle line first.",
    },
    {
      id: "environment-m22",
      qId: "environment-q22",
      title: "3R of Waste Management",
      marks: 4,
      tree: `3R OF WASTE MANAGEMENT (4M)
├── 1. Reduce: generate less — refuse packaging, durable
│   goods, e-billing
├── 2. Reuse: refill, repair, donate; longer product life
├── 3. Recycle: segregate dry recyclables (paper, glass,
│   metal, plastic); compost wet waste
└── 4. Support: SWM Rules 2016 source segregation + EPR`,
      strategy: "~2.5 min. One example line each; close with the Rules link.",
    },
    {
      id: "environment-m23",
      qId: "environment-q23",
      title: "Define Breakpoint Chlorination",
      marks: 2,
      tree: `BREAKPOINT CHLORINATION (2M)
├── definition: stage at which the chlorine demand is fully
│   satisfied; beyond it free residual chlorine appears in
│   direct proportion to the dose added
└── significance: ammonia + oxidizable organics destroyed`,
      strategy: "~1 min. Definition + one significance line.",
    },
    {
      id: "environment-m24",
      qId: "environment-q24",
      title: "Ideal Residual Chlorine",
      marks: 2,
      tree: `IDEAL RESIDUAL CHLORINE (2M)
├── 0.2-0.5 mg/L free residual chlorine
├── after a contact period of approx 30 minutes
└── tested by chloroscope (orthotolidine / DPD)`,
      strategy: "~45 sec. Value + contact time + test.",
    },
    {
      id: "environment-m25",
      qId: "environment-q25",
      title: "Pain Threshold of Noise",
      marks: 2,
      tree: `PAIN THRESHOLD OF NOISE (2M)
├── approx 130-140 dB — sound felt as pain
├── context: conversation 60-65 dB; damage risk begins
│   with prolonged approx 85 dB exposure
└── scale is logarithmic (dB)`,
      strategy: "~45 sec. Value + one context line.",
    },
    {
      id: "environment-m26",
      qId: "environment-q26",
      title: "ALARA",
      marks: 2,
      tree: `ALARA (2M)
├── As Low As Reasonably Achievable — radiation safety
│   doctrine
└── tools: minimize time, maximize distance (inverse square
    law), use shielding (lead, concrete, water)`,
      strategy: "~45 sec. Expand the acronym + 3 tools.",
    },
    {
      id: "environment-m27",
      qId: "environment-q27",
      title: "Yellow Bin Examples",
      marks: 2,
      tree: `YELLOW BIN (2M)
├── human/animal anatomical waste; placenta
├── soiled dressings, bandages, cotton
├── cytotoxic waste; discarded medicines
└── treatment: incineration / deep burial`,
      strategy: "~45 sec. List 4-6 items + treatment line.",
    },
    {
      id: "environment-m28",
      qId: "environment-q28",
      title: "Zones of Self-purification",
      marks: 2,
      tree: `ZONES OF SELF-PURIFICATION (2M)
├── 1. zone of degradation
├── 2. zone of active decomposition
├── 3. zone of recovery
└── 4. zone of cleaner water`,
      strategy: "~45 sec. Four names in downstream order.",
    },
    {
      id: "environment-m29",
      qId: "environment-q29",
      title: "Define AQI",
      marks: 2,
      tree: `AQI DEFINITION (2M)
├── colour-coded single-number index; CPCB 2015; 8 pollutants
│   (PM2.5, PM10, NO2, SO2, CO, O3, NH3, Pb)
└── overall AQI = worst sub-index; scale 0-500 in 6 bands:
    Good 0-50 ... Severe 401-500`,
      strategy: "~1 min. Definition + band extremes.",
    },
  ],

  // ───────────────────────────── MCQs ─────────────────────────────
  mcqs: [
    { id: "environment-c01", q: "The recommended free residual chlorine in drinking water at the consumer's end is:", options: ["0.02-0.05 mg/L", "0.2-0.5 mg/L", "2-5 mg/L", "Nil — no residual should remain"], answer: 1, expl: "Standard practice (K Park, IS 10500 minimum 0.2 mg/L) is 0.2-0.5 mg/L after 30 min contact — enough germicidal action without taste complaints. 0.02-0.05 is ten-fold too weak; 2-5 mg/L is superchlorination territory and unacceptable to consumers.", kind: "numerical" },
    { id: "environment-c02", q: "1 Gray (Gy) equals:", options: ["10 rad", "100 rad", "1000 rad", "10 rem"], answer: 1, expl: "1 Gy = 100 rad (1 Gy = 1 J/kg; 1 rad = 100 erg/g). '10 rem' is a dose-equivalent unit, not absorbed dose — the classic mixed-up distractor.", kind: "numerical" },
    { id: "environment-c03", q: "1 Sievert (Sv) equals:", options: ["10 rem", "100 rem", "1 rad", "100 rad"], answer: 1, expl: "Dose equivalent: 1 Sv = 100 rem. rad/Gray measure absorbed dose, not biological weighting — options C and D confuse the two families of units.", kind: "numerical" },
    { id: "environment-c04", q: "The pain threshold of noise is approximately:", options: ["90-100 dB", "110-120 dB", "130-140 dB", "150-160 dB"], answer: 2, expl: "Sound is felt as pain at approx 130-140 dB (K Park). 90-100 dB is around the occupational 8-hour limit; 110-120 dB (close thunder) is unpleasant but below the pain threshold.", kind: "numerical" },
    { id: "environment-c05", q: "As per IS 10500:2012, the bacteriological standard for drinking water is:", options: ["E. coli nil in any 100 mL sample", "10 coliforms per 100 mL", "100 coliforms per 100 mL", "1 E. coli per 10 mL"], answer: 0, expl: "E. coli/thermotolerant coliform shall NOT be detectable in any 100 mL sample — any detectable count indicates faecal contamination and failure. The higher 'allowable coliform' options belong to old recreational-water style criteria, not drinking water.", kind: "theory" },
    { id: "environment-c06", q: "The acceptable pH range of drinking water (IS 10500:2012) is:", options: ["5.5-7.5", "6.5-8.5", "7.0-9.0", "6.0-9.5"], answer: 1, expl: "pH 6.5-8.5 with no relaxation. Low pH corrodes pipes; high pH gives bitter taste and scaling — but the notified acceptable band is 6.5-8.5, not the wider WHO-style 6.5-9.5.", kind: "theory" },
    { id: "environment-c07", q: "Which of the following goes into the YELLOW bin under BMW Rules 2016?", options: ["IV tubing sets", "Needles and blades", "Human anatomical waste and soiled dressings", "Glass ampoules"], answer: 2, expl: "Yellow = anatomical waste, placenta, soiled dressings, cytotoxic and discarded medicines — incinerated. IV tubing is RED (recyclable plastic), needles/blades are WHITE (sharps), ampoules are BLUE (glassware).", kind: "theory" },
    { id: "environment-c08", q: "Discarded needles, lancets and blades must be discarded in:", options: ["Yellow bag", "Red bag", "White translucent puncture-proof container", "Blue cardboard box"], answer: 2, expl: "Sharps go only into the white translucent puncture-proof container to prevent needle-stick injuries; a yellow bag invites cuts to waste handlers and cannot be puncture-proofed.", kind: "theory" },
    { id: "environment-c09", q: "The gas responsible for the Bhopal gas tragedy (1984) was:", options: ["Sulphur dioxide", "Methyl isocyanate", "Phosgene", "Hydrogen sulphide"], answer: 1, expl: "Methyl isocyanate (MIC) leaked from the Union Carbide plant on the night of 2-3 December 1984, causing massive pulmonary oedema. SO2 was the London smog; phosgene is a WWI war gas; H2S is sewer gas.", kind: "theory" },
    { id: "environment-c10", q: "The classic London smog of December 1952 was chiefly due to:", options: ["Photochemical ozone", "Smoke and fog with high SO2 from coal burning", "Methyl isocyanate release", "Radon accumulation in houses"], answer: 1, expl: "It was a REDUCING smog — coal smoke + fog, rich in SO2 and particulates, causing approx 4,000 excess deaths. Photochemical (oxidizing) smog with ozone is the Los Angeles type, driven by sunlight and vehicles.", kind: "theory" },
    { id: "environment-c11", q: "In Bradley's classification, schistosomiasis is best described as:", options: ["Waterborne", "Water-washed", "Water-based", "Water-related insect vector disease"], answer: 2, expl: "Water-based: an aquatic organism (snail intermediate host) is part of the parasite life cycle and infection follows water contact. The tempting 'waterborne' applies to ingestion diseases like cholera and typhoid.", kind: "theory" },
    { id: "environment-c12", q: "Trachoma and scabies are examples of:", options: ["Waterborne diseases", "Water-washed (water-scarce) diseases", "Water-based diseases", "Water-related vector diseases"], answer: 1, expl: "Water-washed diseases follow insufficient water for washing; increasing water QUANTITY controls them. Cholera is waterborne; schistosomiasis water-based; malaria vector-related.", kind: "theory" },
    { id: "environment-c13", q: "The vital layer (schmutzdecke) is characteristic of:", options: ["Rapid sand filter", "Slow sand filter", "Oxidation pond", "Grit chamber"], answer: 1, expl: "The schmutzdecke is the biological film on a slow sand filter that consumes bacteria — it ripens in 1-2 weeks. Rapid sand filters have no vital layer (they are washed clean by backwashing) and rely on straining/adsorption.", kind: "theory" },
    { id: "environment-c14", q: "Horrock's apparatus is used to measure:", options: ["Residual chlorine", "Turbidity", "Fluoride", "Dissolved oxygen"], answer: 0, expl: "Horrock's apparatus does a drop-by-drop orthotolidine test for residual chlorine. Turbidity needs a nephelometer/turbidity rod, fluoride an ion-selective electrode or SPADNS method, DO the Winkler method.", kind: "theory" },
    { id: "environment-c15", q: "The Nalgonda technique is used for:", options: ["Defluoridation of water", "Chlorination of wells", "Desalination", "Sludge digestion"], answer: 0, expl: "Nalgonda (NEERI) = alum + bleaching powder + lime adsorption-flocculation to remove excess fluoride. Chlorination of wells uses the pot method; desalination needs RO/distillation.", kind: "theory" },
    { id: "environment-c16", q: "Radon is an important indoor pollutant because it:", options: ["Causes asbestosis", "Is the second leading cause of lung cancer", "Causes carbon monoxide poisoning", "Depletes the ozone layer"], answer: 1, expl: "Radon-222 (alpha emitter from uranium in soil) accumulating in poorly ventilated houses is the second leading cause of lung cancer after smoking. Asbestosis needs asbestos fibres; CO comes from combustion.", kind: "theory" },
    { id: "environment-c17", q: "The CPCB AQI category 'Very poor' corresponds to the range:", options: ["201-300", "301-400", "401-500", "101-200"], answer: 1, expl: "Very poor = 301-400 (respiratory illness on prolonged exposure). 401-500 is Severe; 201-300 is Poor; 101-200 is Moderately polluted.", kind: "theory" },
    { id: "environment-c18", q: "The CPCB noise limit for residential areas during daytime (6 am-10 pm) is:", options: ["45 dB", "55 dB", "65 dB", "75 dB"], answer: 1, expl: "Residential: 55 dB day / 45 dB night. 45 dB is the residential NIGHT limit; 65 dB is commercial daytime; 75 dB is industrial daytime.", kind: "theory" },
    { id: "environment-c19", q: "The correct downstream order of zones in self-purification of a polluted stream is:", options: ["Decomposition → degradation → recovery → clean", "Degradation → active decomposition → recovery → cleaner water", "Recovery → degradation → decomposition → clean", "Cleaner water → recovery → decomposition → degradation"], answer: 1, expl: "DO first falls (degradation), then collapses with anaerobic decay (active decomposition), then recovers, finally approaching natural quality. Any other order reverses the DO curve.", kind: "theory" },
    { id: "environment-c20", q: "The average natural background radiation dose to humans is about:", options: ["0.24 mSv per year", "2.4 mSv per year", "24 mSv per year", "240 mSv per year"], answer: 1, expl: "Approx 2.4 mSv/year (UNSCEAR) — cosmic approx 0.4, terrestrial approx 0.5, internal/radon approx 1.3, ingestion approx 0.3. The 0.24 option is the ten-fold-too-low distractor.", kind: "theory" },
    { id: "environment-c21", q: "In the activated sludge process, 'return sludge' refers to:", options: ["Digested sludge sold as manure", "Part of the settled sludge recycled back into the aeration tank", "Sludge dumped into the sea", "Grit collected in the grit chamber"], answer: 1, expl: "Return sludge keeps the microbial floc concentration high in the aeration tank; excess sludge goes to anaerobic digestion (methane). Sea dumping is illegal and grit is inorganic, non-biological material.", kind: "theory" },
    { id: "environment-c22", q: "The algae-bacteria symbiosis is the working principle of:", options: ["Imhoff tank", "Oxidation pond", "Grit chamber", "Slow sand filter"], answer: 1, expl: "In an oxidation pond, aerobic bacteria release CO2 which algae use for photosynthesis, releasing oxygen back for the bacteria. The slow sand filter works by a biological FILM (schmutzdecke), not algae-bacteria symbiosis in open water.", kind: "theory" },
    { id: "environment-c23", q: "Bleaching powder contains approximately how much available chlorine?", options: ["5-10 percent", "15-20 percent", "33 percent (approx 33-35)", "100 percent"], answer: 2, expl: "Bleaching powder (calcium hypochlorite) carries approx 33 percent available chlorine; 5-10 percent matches liquid sodium hypochlorite; 100 percent is chlorine gas. Loss on storage lowers the figure further — hence 'approx'.", kind: "theory" },
  ],

  // ───────────────────────────── VIVA ─────────────────────────────
  viva: [
    { id: "environment-v01", q: "SPOTTING: Identify this instrument (chloroscope) and state its use.", points: ["Chloroscope — comparator kit with orthotolidine (OTA) reagent and colour discs", "Measures free residual chlorine in a water sample in mg/L", "Target reading: 0.2-0.5 mg/L after 30 min contact", "OTA is a suspected carcinogen — DPD reagent is the modern replacement", "Same principle as Horrock's drop test (field method)"], tag: "spotting" },
    { id: "environment-v02", q: "SPOTTING: Identify this powder (bleaching powder) and its use.", points: ["Calcium hypochlorite — white powder with chlorine smell", "Contains approx 33% (33-35%) available chlorine", "Chlorinating agent for water, wells and surfaces", "Loses strength on exposure to air/moisture — store airtight, cool, dark", "Well disinfection uses the perforated earthen 'pot method'"], tag: "spotting" },
    { id: "environment-v03", q: "SPOTTING: Identify these colour-coded bins and state what goes into each.", points: ["YELLOW: anatomical waste, placenta, soiled dressings, cytotoxic, discarded medicines — incineration/deep burial", "RED: contaminated recyclable plastics (IV sets, catheters) — autoclave, shred, recycle", "WHITE translucent puncture-proof: sharps — sterilize, mutilate/encapsulate", "BLUE: glassware, metallic implants — disinfect, recycle", "Rules: BMW Rules 2016; segregation at source; no chlorinated bags; 48 h storage limit"], tag: "spotting" },
    { id: "environment-v04", q: "SPOTTING: Identify this equipment (incinerator) and state its standards.", points: ["Double-chamber incinerator for yellow-category BMW", "Primary chamber approx 800 ± 100 C; secondary approx 1050 ± 50 C (BMW Rules standards)", "Volume reduction approx 75-90%; ash to landfill", "Never burn chlorinated plastics (PVC) — dioxins", "Needs stack-height norms, skilled operation, energy option (waste-to-energy)"], tag: "spotting" },
    { id: "environment-v05", q: "SPOTTING: Identify this model (septic tank) and explain its working.", points: ["Underground water-tight tank: inlet, settling chamber, outlet baffle, vent pipe", "Solids settle; sludge digested anaerobically; retention approx 24 h", "Effluent must go to a soak pit / dispersion trench — never a stream", "Desludge every approx 6 months-2 years; vent for gases", "Used where sewerage is absent; needs assured water supply"], tag: "spotting" },
    { id: "environment-v06", q: "SPOTTING: Identify this kit (field water testing kit) and its uses.", points: ["Portable FTK for rapid field water quality checks", "Tests residual chlorine (DPD), pH, turbidity", "Bacteriological screen: H2S strip / presence-absence vial", "Used by health workers for water surveillance (Jal Jeevan Mission)", "Result guides correction of chlorination dose"], tag: "spotting" },
    { id: "environment-v07", q: "State the Bradley classification of water-related diseases with examples.", points: ["Waterborne (ingested): cholera, typhoid", "Water-washed (scarcity): trachoma, scabies", "Water-based (aquatic host): schistosomiasis, guinea worm", "Water-related insect vectors: malaria, dengue/filariasis", "Each class has a different control: purify / more water / avoid contact / vector control"], tag: "viva" },
    { id: "environment-v08", q: "Define chlorine demand and breakpoint chlorination.", points: ["Chlorine demand = dose applied MINUS residual after contact time", "Breakpoint = dose at which demand is fully met", "Beyond breakpoint, free residual rises proportionally with dose", "Curve: rise (chloramines) → fall (oxidation) → 1:1 rise (free chlorine)", "Goal: predictable free residual 0.2-0.5 mg/L"], tag: "viva" },
    { id: "environment-v09", q: "Give three key differences between slow and rapid sand filters.", points: ["Vital layer (schmutzdecke): present vs absent — biological vs physical action", "Rate: 0.1-0.4 cu.m/hr vs 3000-6000 L/hr/sq.m", "Cleaning: scrape top sand vs backwashing", "Bonus rows: pre-treatment (none vs coagulation), space, cost, bacteriological quality"], tag: "viva" },
    { id: "environment-v10", q: "Name the radiation units and their conversions.", points: ["Roentgen — unit of EXPOSURE (ionization in air)", "rad and Gray — absorbed dose; 1 Gy = 100 rad", "rem and Sievert — dose equivalent; 1 Sv = 100 rem", "Quality factor weights biological damage (alpha approx 20)"], tag: "viva" },
    { id: "environment-v11", q: "State the principles of radiation protection.", points: ["ALARA — As Low As Reasonably Achievable", "Time: minimize exposure duration", "Distance: inverse square law — double distance = quarter dose", "Shielding: lead, concrete, water", "Occupational: film badge/TLD monitoring, protect pregnancy"], tag: "viva" },
    { id: "environment-v12", q: "Quote the CPCB noise limits.", points: ["Industrial 75 day / 70 night", "Commercial 65 / 55", "Residential 55 / 45", "Silence zone 50 / 40 dB", "Day = 6 am-10 pm; night = 10 pm-6 am (Noise Rules 2000)"], tag: "viva" },
    { id: "environment-v13", q: "Name the zones of self-purification of a stream.", points: ["Zone of degradation (DO starts falling)", "Zone of active decomposition (DO near zero, anaerobic, fish die)", "Zone of recovery (DO rises, fish return)", "Zone of cleaner water (near-natural)", "Helpers: reaeration, sunlight, dilution, sedimentation"], tag: "viva" },
    { id: "environment-v14", q: "Recite the six AQI categories with ranges.", points: ["Good 0-50; Satisfactory 51-100", "Moderately polluted 101-200; Poor 201-300", "Very poor 301-400; Severe 401-500", "Based on 8 pollutants; worst sub-index decides AQI", "CPCB, launched 2015"], tag: "viva" },
    { id: "environment-v15", q: "Explain the 3R principle of waste management.", points: ["Reduce — generate less waste (durable goods, less packaging)", "Reuse — refill, repair, donate", "Recycle — segregate dry recyclables; compost wet waste", "Support: SWM Rules 2016 source segregation + Extended Producer Responsibility"], tag: "viva" },
    { id: "environment-v16", q: "What is a CBWTF and how is biomedical waste treated?", points: ["Common Bio-medical Waste Treatment Facility — shared regional plant", "Receives segregated colour-coded waste in dedicated vehicles (bar-code tracked)", "Methods: incineration, autoclave, microwave, hydroclave, shredding, encapsulation", "Deep burial only where CBWTF is unavailable (rural/remote)", "Annual report (Form IV) to SPCB; no chlorinated plastic bags"], tag: "viva" },
    { id: "environment-v17", q: "How would you investigate a suspected water-borne outbreak in a village?", points: ["Verify diagnosis; define a case (time/place/person)", "Draw the epidemic curve and spot map — point-source vs propagated", "Sanitary inspection of the supply + water samples (bacteriology, residual chlorine)", "Control: repair, superchlorinate, boil-or-chlorinate advisory, ORS logistics", "Notify via IDSP; retest until two consecutive samples are clear"], tag: "viva" },
  ],
};







