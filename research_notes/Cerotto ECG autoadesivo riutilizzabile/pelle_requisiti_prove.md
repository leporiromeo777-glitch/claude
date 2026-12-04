# Skin, comfort, safety and test requirements for a reusable, glue-free, self-adhesive ECG chest patch worn 24/7 (as of December 2026)

Scope note. Sources include FDA 510(k) documents, manufacturer IFUs, peer-reviewed papers, standards summaries and the TI ADS1292R datasheet. Many standards (ASTM D3330, D3654, AAMI EC12, ISO 10993) are paywalled, so their numbers come from secondary summaries and are flagged. Some device facts are reused from this repository's earlier notes (`research_notes/ECG torace riutilizzabile e comodo/`); each carries its original source link. "Search summary" means the fact came from a search-engine summary and the page itself was not opened. In this cloud session, 3M PDFs (multimedia.3m.com) and eprints.soton.ac.uk returned HTTP 403. Firecrawl credits were exhausted. No manufacturer publishes a peel value in N/cm for its long-term chest ECG patch.

Conversion used throughout: 1 N/mm = 10 N/cm = 1000 N/m; 1 N/25 mm = 0.4 N/cm; 100 g-force ≈ 0.98 N.

---

## 1. How much adhesion do commercial long-term chest ECG patches use, what masses do they hold, and what peel strength do the adhesive families reach on skin?

### Takeaway
None of the commercial long-term patches (Zio, VitalPatch, ePatch, Bittium, Movesense, VivaLNK) publishes a peel or shear spec. What they do publish is a light device (7.5–27 g) spread over a large adhesive area (Zio: 10.0 g on about 44 cm², i.e. about 0.23 g/cm²), 3–14 days of wear, and hydrocolloid, acrylic or hydrogel chemistry. Independent in-vivo skin peel data put soft silicone gels at about 0.3–0.65 N/cm and hydrocolloids at about 0.7–1.9 N/cm, with acrylics in the 2 N/cm class. A silicone gel of about 0.5 N/cm skin peel still held 80–93% of its area for 7 days on the forearm.

### Cited Findings
**Commercial devices: mass, size, adhesive, wear time** (manufacturer or FDA data unless marked)
- Zio monitor (iRhythm, 510(k) K243650, Aug 2025): 10.0 g; about 140×56×10 mm; adhesive surface about 6.85 in² (about 44 cm²). Primary adhesive hydrocolloid, border adhesive acrylic, polyethylene/polyurethane construct. Up to 14 days of wear; IPx7. The predicate Zio AT patch is 24.7 g (IP24) — [FDA K243650](https://www.accessdata.fda.gov/cdrh_docs/pdf24/K243650.pdf) (via earlier repo notes); the FDA listing confirms the "hydrocolloid/acrylic adhesive" and 14-day wear — [Innolitics K243650](https://fda.innolitics.com/device/K243650)
- Zio AT (K240177): the submission states "No clinical testing was performed in support of this premarket notification" — [Innolitics K240177](https://510k.innolitics.com/device/K240177) (search summary)
- VitalPatch (VitalConnect, now iRhythm). Mass conflicts by source: 11 g on the current VitalConnect site; "only 10 grams and only 6 mm thick" in an older HospiMedica article; 13 g in the FAQ/GUDID per the earlier repo notes. Wear went from 5 days (120 h) to 7 days (168 h) under K190916, "based on benchtop testing with no clinical data". The company claims skin irritation below 1%. An optional overlay can be applied over the patch "to help it adhere for the duration of the wear period" — [VitalConnect RPM page](https://vitalconnect.com/remote-patient-monitoring/); [HospiMedica](https://mobile.hospimedica.com/health-it/articles/294754856/adhesive-biosensor-transmits-core-health-biometrics.html); [Innolitics K190916](https://fda.innolitics.com/device/K190916); [VitalConnect FAQ](https://vitalconnect.com/patients/faqs-hidden-2/) (search summaries)
- VitalPatch electrodes are two hydrogel Ag/AgCl electrodes 7.8 cm apart — [VitalConnect FAQ](https://vitalconnect.com/patients/faqs-hidden-2/) (via earlier repo notes, search summary)
- VivaLNK VV330: reusable pod 7.5 g, 90×28×7.9 mm. The single-use adhesive is 110×48×0.9 mm and uses "disposable adhesive … and a hydrogel" for contact. Wear was 3 days in the 2020 510(k) and is 7 days with the 2025 adhesive — [FDA K191870](https://www.accessdata.fda.gov/cdrh_docs/pdf19/K191870.pdf); [VivaLNK blog 2025](https://www.vivalink.com/blog/vivalink-introduces-new-adhesive-for-wearable-ecg-to-enhance-ambulatory-cardiac-monitoring-and-clinical-research) (via earlier repo notes)
- Philips ePatch (ex-BioTel/Braemar): sensor 20 g, 40×49×12 mm. The single-use gel electrode patch must be "replaced after 5 days of wear". "Activities that result in excessive sweating might loosen the Patch or cause gel to leak out" — [Philips ePatch IFU](https://www.documents.philips.com/assets/Instruction%20for%20Use/20240111/c50efb67fa6e458e875fb0f401565746.pdf?feed=ifu_docs_feed) (via earlier repo notes)
- Movesense MD: 9.4 g with battery, Ø36.6 mm, 8 mm thick. Uses a glue-on Ag/AgCl patch whose wear time is not stated — [Movesense MD](https://www.movesense.com/product/movesense-medical-mdr/) (via earlier repo notes)
- Bittium Faros 180: no verified sensor mass found. One reseller lists "0,5000 kg", which probably refers to the kit. The EasyFlex one-lead patch is rated for up to 7 days — [Mindfield reseller](https://mindfield-shop.com/en/product/faros-180/); [Bittium electrodes](https://www.bittium.com/medical/bittium-ecg-electrodes/) (via earlier repo notes)
- Zywie Z3 (K252839, Jun 2026): 27 g reusable sensor with a disposable hydrogel adhesive. Its predicate, the Medicalgorithmics Q Patch, is 25 g and worn 15 days — [Innolitics K252839](https://fda.innolitics.com/device/K252839) (via earlier repo notes)
- The FDA risk list for VitalPatch includes "failure to adhere to the skin for the expected duration" and "skin irritation due to the medical adhesive" — [FDA VitalPatch fact sheet](https://fda.gov/media/137399/download) (search summary)

**Peel strength of skin-adhesive families**
- Human forearm, in-vivo 90° peel at 2 mm/s after 6 h of wear (Dyson et al., *ACS Appl Bio Mater* 2024; 5–7 subjects). Peak / steady-state values:
  - silicone Sil2: 0.044 ± 0.035 / 0.033 ± 0.019 N/mm, i.e. 0.44 / 0.33 N/cm;
  - silicone-coated foam (Mepilex Border Lite): 0.075 / 0.058 N/mm, i.e. 0.75 / 0.58 N/cm;
  - hydrocolloid Salts 0303: steady state 0.070 N/mm (0.70 N/cm); its peak, 0.0064 N/mm, looks like a reporting error in the paper;
  - hydrocolloid Eurotec Varimate: 0.190 ± 0.074 / 0.098 ± 0.006 N/mm, i.e. 1.9 / 0.98 N/cm.
  — [Dyson et al. 2024, PMC10792606](https://pmc.ncbi.nlm.nih.gov/articles/PMC10792606)
- Wacker SILPURAN 2100 soft silicone gel, peel on human skin: 51 N/m (0.51 N/cm) at the first peel after 10 min, then 52 N/m and 64 N/m on second peels after 30 and 60 min. On steel the same test gave 46, 42 and 43 N/m. The point Wacker makes is "constant adhesion after repositioning" — [Wacker white paper, Gröer & Bogner, May 2022](https://www.wacker.com/h/medias/7933-EN.pdf)
- Wacker silicone gel peel on steel rises with coating thickness. SILPURAN 2100: 132 / 105 / 74 N/m at 115 / 57 / 28 µm. SILPURAN 2122: 233 / 193 / 159 N/m. In the study table, SILPURAN 2100 gives 110 N/m peel and 54 N tack; 2114 gives 140 N/m and 66 N — [Wacker 2022](https://www.wacker.com/h/medias/7933-EN.pdf)
- Wacker cell-stripping comparison: an acrylic adhesive at 210 N/m (2.1 N/cm) stripped skin-cell layers, while SILPURAN 2122 at 160 N/m (1.6 N/cm) caused "no skin damage" — [Wacker 2022](https://www.wacker.com/h/medias/7933-EN.pdf)
- Wacker 7-day wear study: 15 volunteers wore 7.5×7.5 cm foam dressings with 150 g/m² silicone on the forearm, calf and lower back. Average daily water contact was 75%, including showers, swimming and sweaty sport. After 7 days the high-adhesion SILPURAN 2114 kept 93% of its area on the forearm, against 80% for standard 2100. Lower-back dressings detached faster "due to mechanical stress from clothes, sports equipment". A subgroup whose dressing was removed and repositioned showed "no significant deviation" in wear time — [Wacker 2022](https://www.wacker.com/h/medias/7933-EN.pdf)
- Typical medical-dressing PSAs: "20 to 300 g/cm as measured from stainless steel", roughly 0.2–3 N/cm, measured on steel and not on skin — [US patent 11013667](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11013667) (search summary)
- Colostomy skin model: hydrocolloid strips 3.4–4.4 N against 2.1–2.6 N for the Strata adhesive. Strip width is not reported, so N/cm cannot be computed — [NCT01918085](https://clinicaltrials.gov/study/NCT01918085) (search summary)
- 3M: a silicone and an acrylic dressing showed peel forces at removal that "did not significantly differ", yet pain was higher for the acrylate — [3M perception-science paper](https://multimedia.3m.com/mws/media/1763611O/3m-medical-materials-technologies-applying-perception-science-to-medical-tape-design.pdf) (search summary; PDF returned 403)
- Skin preparation with water and alcohol cleansing before application increased peel strength — [Univ. of Southampton, doi 10.1016/j.jmbbm.2023.106168](https://eprints.soton.ac.uk/483464/) (search summary; page returned 403)
- "Evaluation of skin adhesives does not have clear international standards at this point in time" — [Dyson et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC10792606) (search summary)
- Henkel's long-wear acrylic programme defines "long-wear" as "longer than 1 week", with targets up to 3 weeks. "Medium- to high-peel" acrylics performed best. Higher MVTR did not correlate with longer wear. No numbers are given — [Krejsa, Adhesives & Sealants Industry, May 2019](https://www.adhesivesmag.com/articles/96897-designing-adhesives-for-long-wear-skin-contact-applications)

**Glue-free / reusable lab interfaces** (earlier repo notes)
- Reusable dry-adhesive prototypes report pull-off of about 1 kPa to more than 60 kPa. One commercial hydrogel fell from 47.7 to 24.7 kPa by dehydration over days. The strongest prototype (S-LMC) lost a 100 g load in 30 min when pulled straight off (normal load) but held it more than 10 h in lateral shear — [Lee et al., Adv Sci 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC12767012/)

### Inferences
- Gravity is not the limiting load. Zio's 10 g on 44 cm² is about 0.1 N on 44 cm², roughly 22 Pa. VivaLNK's 7.5 g pod on a 110×48 mm adhesive is about 0.14 g/cm². Patches fail by edge peel driven by skin stretch, clothing friction, bed contact and moisture. Peel and edge design (thin, tapered, flexible border) therefore matter more than raw holding force.
- Proposed pass targets for a reusable, glue-free self-adhesive layer, inferred from Wacker and Dyson:
  - in-vivo 90° skin peel of at least about 0.3–0.5 N/cm at the start, with at least 70–80% of that retained after re-application;
  - total device mass of about 10 g or less (about 0.25 g/cm² or less of adhesive footprint);
  - at least 80% of the area still attached after 24 h of real wear including one shower, then after 3 and 7 days;
  - peel no higher than about 1.5–2 N/cm, to stay below the acrylic level (2.1 N/cm) that stripped skin cells.
- A soft silicone gel is the only adhesive family with published re-application data (Wacker) in the right range. Dry micro-structured ("gecko") interfaces hold well in shear but poorly in normal pull. A low-profile pod with no lever arm and the cable or weight in-plane will help.

### Gaps
- No manufacturer of a long-term chest ECG patch publishes peel in N/cm, shear holding time or a minimum adhesion requirement. The 510(k) summaries rely on wear-time bench or clinical tests rather than peel specs.
- No hydrogel ECG-electrode skin peel value (N/25 mm) was found.
- No in-vivo chest (as opposed to forearm) peel data were found for any adhesive family.
- The Bittium Faros sensor mass is unverified.

---

## 2. Skin effects of continuous occlusive wear, MARSI, site rotation, sensitising materials, ISO 10993 and what a hobbyist can do

### Takeaway
Occlusive adhesives worn for days cause four recognised kinds of skin injury: mechanical stripping or tears, irritant and allergic dermatitis, maceration from trapped sweat, and folliculitis on hairy skin. Hydrocolloid is measurably harsher than silicone. After 24 h it gave about 300% versus 80% rise in water loss (TEWL), 70% versus 17% erythema, and much more protein stripping. Known sensitisers in ECG electrodes are (meth)acrylates (including acrylic acid impurity in hydrogel), colophony, PTBP-formaldehyde resin, propylene glycol and nickel. Silicone adhesives have essentially no confirmed allergy cases in the sources found. ISO 10993 for an intact-skin device requires only cytotoxicity, sensitisation and irritation, at every contact duration. A hobbyist cannot replicate those tests, but can do a graded forearm wear test with daily scoring.

### Cited Findings
**MARSI definitions and types**
- MARSI: "any alteration in skin integrity characterized by erythema and/or other skin damage including skin tears, erosion, bulla, or vesicle that persists for 30 minutes or more after removal" of an adhesive device — [review via search summary, PMC6519893](https://pmc.ncbi.nlm.nih.gov/articles/PMC6519893)
- The 2013 consensus panel (23 members) set statements on assessment, prevention and treatment of MARSI — [PubMed 24022422](https://pubmed.ncbi.nlm.nih.gov/24022422/) (search summary)
- Types, from the 2019 peristomal consensus glossary (LeBlanc, McNichol, Gray et al., JWOCN 2019;46(2):125–136):
  - mechanical: epidermal stripping ("suspected most common"), skin tear, and tension blister "from shearing forces when skin under an inflexible barrier is stretched";
  - irritant and allergic contact dermatitis;
  - maceration: skin "soft, pale, and wrinkled" from moisture, including sweat, trapped under adhesive;
  - folliculitis: "inflamed hair follicles, caused by trapped bacteria or traumatic hair removal".
  — [LeBlanc et al. 2019, PMC6519893](https://pmc.ncbi.nlm.nih.gov/articles/PMC6519893)
- Prevalence: reported MARSI prevalence "varies from 3.8–37.2%" by setting, with 16% in adult inpatients and 25% community incidence. Most data concern vascular access devices, electrodes and tubes — [J Wound Care 2026](https://www.magonlinelibrary.com/doi/10.12968/jowc.2026.0427) (search summary)
- A systematic review of 45 studies found a median of 28.0% (range 0.85–70.21%) — [Huddersfield record](https://pure.hud.ac.uk/en/publications/medical-adhesive-related-skin-injury-prevalence-risk-factors-prev/) (search summary; attribution not verified). Farris et al. report a median patient prevalence of 13% (3.4–25%) — [LeBlanc et al. 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6519893)

**Silicone vs hydrocolloid on skin** (Dyson et al. 2024; 31–32 people; forearm and lower torso; 6 h or 24 h wear)
- After 24 h of wear, TEWL rose about 80% under silicone and about 300% under hydrocolloid. Baseline was 6.5 ± 0.96 g m⁻² h⁻¹.
- Erythema occurred at 70% of hydrocolloid sites against 17% of silicone sites.
- Protein stripping (Coomassie) measured 66.1 ± 19.9 for hydrocolloid against 7.2 ± 16.4 for silicone (P < 0.001).
- Removal pain was 3.0 ± 1.0 against 1.7 ± 0.7 on a 1–5 scale.
- 223 of 248 patches stayed on, and 20 participants reported some lifting.
— [Dyson et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC10792606)

**Irritation rates with ECG devices**
- SCREEN-AF RCT (Gladstone et al., JAMA Cardiol 2021): 37.9% of patch users reported adverse skin reactions and 1.2% stopped for intolerable side effects. A case of allergic contact dermatitis (ACD) from a 14-day Zio arose within 24 h — [Jo et al., Cureus 2025, PMC12478979](https://pmc.ncbi.nlm.nih.gov/articles/PMC12478979/)
- ACD typically appears 24–72 h after exposure, and general-population ACD prevalence is about 20% — [Jo et al. 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12478979/)
- iRhythm company data: skin irritation 0.47% with the new Zio monitor against 1.35% with Zio XT; mean wear 12.6 ± 2.7 days of 14 — [EP Lab Digest](https://hmpgloballearningnetwork.com/site/eplab/news/irhythm-unveils-data-demonstrating-superior-real-world-performance-next-generation) (company-reported, via earlier repo notes)
- Over 24 h, Holter gel electrodes irritated 47% of subjects against 7% for silicone-based garment sensors — [Steinberg et al. 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6468449/) (via earlier repo notes)
- Dry stainless steel, silver, platinum, polymer and fabric 20 mm discs worn 48 h caused no irritation; the only slight erythema was under the fixing tape — [Joutsen et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/) (via earlier repo notes)
- The Zio IFU states:
  - contraindicated with "known allergic reaction to adhesives or hydrogels or with family history of adhesive skin allergies";
  - "It is expected for your skin to feel slightly irritated after removing";
  - the remover contains limonene; baby oil or petroleum jelly are the alternative.
  — [Zio monitor IFU LB10117](https://go.irhythmtech.com/hubfs/LB10117.01%20-%20ZIO%20MONITOR%20INSTRUCTIONS%20FOR%20USE%2c%20PRINTED%20(2).pdf)

**Sensitising materials**
- Acrylic acid impurity in electrode hydrogel caused ACD. Patch tests were positive to acrylic acid, with cross-reactions to 2-HEMA, 2-HPMA and EGDMA — [Contact Dermatitis 2015, PubMed 25645530](https://pubmed.ncbi.nlm.nih.gov/25645530/)
- (Meth)acrylates in Holter electrodes caused ACD at the electrode sites — [Univ. Ferrara case report](https://iris.unife.it/retrieve/a40bfcec-7548-4cf9-b167-68fec2f7b5fc/cod.13570.pdf); (meth)acrylates or acrylic acid are the usual culprits in ECG-electrode ACD — [van Amerongen et al. 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6899871/) (via earlier repo notes)
- Colophonium and glyceryl rosinate in self-adhesive ECG electrodes caused ACD in an infant (2013) — [Lund Univ. record](https://lup.lub.lu.se/record/4197895). A colophonium ACD outbreak occurred in 26 conscripts after continuous use of medical tape — [PubMed 38059803](https://pubmed.ncbi.nlm.nih.gov/38059803/)
- p-tert-butylphenol-formaldehyde resin in electrode adhesive and gel, and propylene glycol in gel, have also been reported — [PubMed 12694215](https://pubmed.ncbi.nlm.nih.gov/12694215); [core.ac.uk](https://core.ac.uk/download/43800353.pdf) (search summaries)
- Diabetes-device ACD (IBOA acrylate) was most often managed by switching to hydrocolloid and/or silicone-based adhesives — [search summary, PMC8251888](https://pmc.ncbi.nlm.nih.gov/articles/PMC8251888)
- Silicone: no case was found in which a silicone skin adhesive itself was the confirmed allergen — (negative search result, see Gaps)
- PEDOT:PSS: no standardised ISO 10993 sensitisation or irritation data were found for skin electrodes. Live-skin reports show "no irritation" but "were limited to surface observations" — [J Mater Chem B 2025](https://pubs.rsc.org/en/content/articlehtml/2025/tb/d4tb02281e). One gelatin/PEDOT:PSS patch irritated less than adhesive electrodes, with the irritation attributed to the chemical adhesive layer — [PMC7601183](https://pmc.ncbi.nlm.nih.gov/articles/PMC7601183) (search summary). On PEDOT tattoo electrodes, "a steady sweat layer results in skin irritation and itching" — [Galliani et al. 2025](https://www.iris.sssup.it/bitstream/11382/578992/1/galliani-et-al-2025-on-the-breathability-of-epidermal-polymeric-printed-tattoo-electrodes.pdf) (search summary)
- Nickel:
  - EU REACH limit 0.5 µg Ni/cm²/week for prolonged skin contact, tested by EN 1811 (1 week in artificial sweat) — [ECHA](https://echa.europa.eu/documents/10162/13641/nickel_restriction_prolonged_contact_skin_en.pdf/b6f35357-da40-4a04-8085-fe42f6f543ab); [Danish EPA](https://eng.mst.dk/chemicals/chemicals-in-products/chemical-legislation/fact-sheets-on-legislation/fact-sheet-nickel);
  - under EN 1811:2023 the measured value is compliant at ≤0.88 µg/cm²/week — [Intertek 2023](https://www.intertek.com/products-retail/insight-bulletins/2023/en-1811-2023-new-nickel-release-standard-published/);
  - resulphurised free-machining stainless steels (0.15–0.30% S) release nickel "close to, or above" the limit — [EUROFER](https://www.EUROFER.eu/assets/Uploads/2016-SIS.pdf);
  - low-sulphur 304/316L released <0.03 µg/cm²/week (1997 study) — [Haudrechy et al. 1997](https://pubmed.ncbi.nlm.nih.gov/9330816) (via earlier repo notes);
  - nickel sensitisation affects 8–18% of Europeans — (earlier repo notes, search summaries).
- Bare silver can leach Ag⁺. A 2 nm TiO₂ layer cut release about 100-fold and passed ISO 10993-5 — [Weder et al. 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4327101/) (via earlier repo notes)

**Replacement interval and site rotation**
- Soft-silicone scar dressing (Mepiform): wear 24 h/day, remove once a day to wash the skin, reapply, and change "every 3–7 days" — [Mepiform IFU](https://intecorporate.molnlycke.com/fr-ch/SysSiteAssets/master-and-local-markets/documents/master/wound-care-documents/dermatologyscar-mgmt--compression/mepiform-instructions-for-use.pdf) (via earlier repo notes)
- Commercial replacement intervals: ePatch 5 days; VivaLNK 3–7 days; VitalPatch 7 days; Zio 14 days (sources above).
- Epidermal turnover forces adhesives to be "frequently replaced" and limits chronic operation — [Materials Horizons 2025](https://pubs.rsc.org/en/Content/ArticleLanding/2025/MH/D5MH00758E) (search summary; no day count given)
- The AHA published ECG-monitoring practice standards in 2004 and updated them in 2017 — [PubMed 15505110](https://pubmed.ncbi.nlm.nih.gov/15505110/); [PubMed 28974521](https://pubmed.ncbi.nlm.nih.gov/28974521/) (search summaries). Their electrode-replacement interval could not be confirmed. A 2013 evidence-based-practice paper, Cvach et al., "Daily electrode change and effect on cardiac monitor alarms", exists (title from a search summary; no URL or results obtained).

**ISO 10993 / FDA biocompatibility for a skin-surface device**
- For a surface device on intact skin, FDA's endpoint tables list cytotoxicity, sensitisation and irritation (or intracutaneous reactivity) for limited (≤24 h), prolonged (>24 h to 30 days) and long-term (>30 days) contact. Devices made of "common materials" listed in Attachment G may not need these tests — [FDA endpoints by contact duration](https://www.fda.gov/medical-devices/biocompatibility-assessment-resource-center/biocompatibility-evaluation-endpoints-contact-duration-periods)
- FDA's ISO 10993-1 guidance dated 8 Sep 2023 supersedes the 2016 guidance. A revised ISO 10993-1 simplifying contact categories was "under publication" (status not confirmed) — [FDA Basics](https://www.fda.gov/medical-devices/biocompatibility-assessment-resource-center/basics-biocompatibility-information-needed-assessment-fda); [Labcorp](https://www.labcorp.com/content/labcorp/us/en/education-events/articles/iso.html) (search summaries)
- Long-term electrodes: ISO 10993-10 (sensitisation/irritation) and ISO 10993-5 (cytotoxicity) are cited as requirements — [Weder et al. 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4327101/)

**Grading scales usable at home**
- 3M wear studies use 15-day human wear with erythema and edema scored 0–4 (0 none, 4 extreme) and residue scored 0–5 — [3M white paper 70-2011-6902-9](https://multimedia.3m.com/mws/media/1411545O/70-2011-6902-9-white-paper.pdf) (search summary; PDF 403)
- iRhythm's SHASTA II protocol measures "clinically significant skin irritation through 30 days" on a graded reaction scale — [NCT07205367](https://cdn.clinicaltrials.gov/large-docs/67/NCT07205367/Prot_002.pdf) (search summary)

### Inferences
- Pass/fail skin requirements for a 24/7 reusable patch:
  - MARSI grade 0–1 (erythema score ≤1 on 0–4, no edema, vesicles or stripping) 30 min after each removal;
  - no itching building over 24–72 h (the ACD window);
  - no maceration (pale, wrinkled skin) and no pustules at hair follicles;
  - every skin-contact material known: no acrylate, colophony or PTBP resin; low-sulphur 316L or Ti-passivated silver if metal; medical silicone if adhesive.
- Wear-and-rest routine, inferred from Mepiform, ePatch and the TEWL data: remove daily, or at least every 3–5 days, to wash and dry the skin. Alternate between at least 2–3 sites on the chest, e.g. left upper chest, sternum and right upper chest, so each site rests at least 24–48 h. Never re-stick on red or wet skin.
- Hobbyist "biocompatibility" testing can only screen, not certify. A practical screen: stick a 2×2 cm piece of every skin-contact material to the inner forearm for 48 h. Score erythema and edema 0–4 at removal, at +30 min and at +48–72 h. Repeat 3 times on the same site; repeated exposure is what reveals sensitisation. Stop at any vesicle or spreading itch. This is not ISO 10993, and anyone with known adhesive or acrylate allergy should see a dermatologist for formal patch testing.

### Gaps
- No peer-reviewed day-by-day erythema incidence over 7–14 days for Zio, VitalPatch or ePatch was found. The Griffith MSc thesis on adhesive skin reactions in wearable ECG could not be read — [Griffith thesis](https://go.griffith.ie/bitstreams/2b89bddc-e0cc-459d-a015-5403221b2612/download)
- The 2013 MARSI consensus prevention statements (hair clipping vs shaving, barrier film, "low and slow" removal) were not readable: the 3M reprint returned 403, and the 2019 paper holds them in an image box.
- No source gives a specific recommended rest interval between re-applications on the same chest site.
- No confirmed silicone-adhesive ACD case and no ISO 10993 data for PEDOT:PSS skin electrodes were found.
- Whether cumulative repeated daily use moves a reusable patch into FDA's "long-term (>30 days)" category was not confirmed from the FDA page text.

---

## 3. Effect of chest hair, sweat, showering and sleep position on adhesion and ECG quality; usable-ECG time for patches vs straps over 24 h

### Takeaway
Manufacturers manage hair by mandatory shaving: Zio says to shave all genders even without visible hair, then exfoliate with 40 strokes and wipe with alcohol; VitalPatch requires shaving for men. Clinical guidelines prefer clipping over shaving. Rigid electrodes on hair leave air gaps of hundreds of µm, while soft conductive foam on hairy skin performs nearly like rigid metal on hairless skin. Sweat and showers are the main wear-time killers. Zio bans showers and sweat for the first 24 h and asks for brief showers with the back to the water after that. Adhesive patches give about 88–98% usable ECG over days, against about 70–82% for straps and garments over 24 h. No sleep-position data for patches were found.

### Cited Findings
**Hair**
- Zio skin preparation:
  - "Shave chest area … (all genders, including those with no visible hair)" — "Shaving is necessary whether hair is visible or not visible";
  - exfoliate "40 strokes in total";
  - alcohol wipe, then let dry "at least 1 minute for proper adhesion";
  - massage the adhesive wings "firmly for 2 minutes", and again "for another 2 minutes".
  — [Zio monitor IFU](https://go.irhythmtech.com/hubfs/LB10117.01%20-%20ZIO%20MONITOR%20INSTRUCTIONS%20FOR%20USE%2c%20PRINTED%20(2).pdf)
- VitalPatch: "Shaving for men is required for optimizing biosensor adhesion, maximizing signal quality and avoiding discomfort during removal" — [VitalConnect FAQ](https://vitalconnect.com/patients/faqs-hidden-2/) (search summary)
- One hospital standard of care says to trim hair and wash and dry the skin, and not to shave or use alcohol or detergents — [LHSC continuous ECG monitoring](https://www.lhsc.on.ca/critical-care-trauma-centre/continuous-ecg-monitoring). 3M: "Hair prevents the electrodes from sticking to the skin and prevents the electrode gel from reaching the skin"; clip excess hair — [3M skin prep white paper](https://multimedia.3m.com/mws/media/358372O/proper-skin-prep-ecg-trace-quality-white-paper.pdf) (search summaries)
- Shaving risks listed in a clinical protocol: cuts, abrasions, bleeding, infection, razor burn, rash, itching and ingrown hairs — [Masimo protocol NCT05462886](https://cdn.clinicaltrials.gov/large-docs/86/NCT05462886/Prot_SAP_000.pdf) (search summary)
- Gruetzmann et al. 2007 (Physiol Meas 28:1375):
  - "On hairy skin, air gaps hundreds of micrometers wide can occur between the electrode and the skin"; rigid electrodes "fail even at loose occlusion";
  - a soft Ag-coated foam (2 cm diameter, E103/XAC) on hairy skin under slight pressure is "nearly as good as … rigid electrodes on hairless skin", with impedance "comparable to that of Ag/AgCl gel electrodes", so shaving and abrading "can be avoided".
  — [Gruetzmann et al. 2007 PDF](https://people.ece.cornell.edu/land/courses/ece5030/labs/s2014/Gruetzmann_PhysMea_2007.pdf)
- A vendor blog (not peer-reviewed) says hair-related failures happen "within 0–12 hours, edge-first lift on the side facing the densest hair growth" — [Linket blog](https://med-linket-corp.com/blogs/ecg-electrodes/why-ecg-electrodes-fall-off) (secondary)
- Folliculitis is a MARSI type caused by trapped bacteria or "traumatic hair removal" — [LeBlanc et al. 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6519893)

**Sweat, water, showering**
- Zio, first 24 h: no shower or bath, avoid activities that cause sweating, no submersion, no soap or lotion near the patch. After 24 h: "brief showers with your back to the water"; light exercise only, "avoid excess sweating (intense exercise, sauna)"; hold the monitor while towel-drying. "Excessive sweating may decrease wear duration" — [Zio monitor IFU](https://go.irhythmtech.com/hubfs/LB10117.01%20-%20ZIO%20MONITOR%20INSTRUCTIONS%20FOR%20USE%2c%20PRINTED%20(2).pdf)
- ePatch: face away from the shower head, then inspect; sweating "might loosen the Patch or cause gel to leak out" — [Philips ePatch IFU](https://www.documents.philips.com/assets/Instruction%20for%20Use/20240111/c50efb67fa6e458e875fb0f401565746.pdf?feed=ifu_docs_feed) (via earlier repo notes)
- VitalPatch is water-resistant for showers but must not be submerged or used in a sauna — [VitalConnect FAQ](https://vitalconnect.com/patients/faqs-hidden/) (search summary)
- Silicone gel adhesion is limited "as soon as the [wound] environment is moist". Sensitisation raises skin moisture and lowers adhesion. Patient factors that limit wear include "type and frequency of showering/bathing" and friction "from clothing or sport" — [Wacker 2022](https://www.wacker.com/h/medias/7933-EN.pdf)
- Moist skin is hard to adhere to, and moisture causes maceration — [Krejsa 2019](https://www.adhesivesmag.com/articles/96897-designing-adhesives-for-long-wear-skin-contact-applications)

**Sleep**
- In a 2024 dry-strap study, removal events were bathing 677 (93%), sleep disturbance 31 (1 patient), discomfort 7 and skin irritation 11 (2 patients) — [Saggu et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11480840/) (via earlier repo notes)
- No study of patch adhesion or ECG quality by sleep position was found (see Gaps).

**Usable ECG time: patches vs straps and garments**
- As cited in Saggu 2024: adhesive patches have 2–12% noisy signal and 6–7% of patients report discomfort; Holter has <2% unanalysable recordings; smartwatches cover 25–58% of 24 h — [Saggu et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11480840/) (via earlier repo notes)
- Dry-electrode strap: about 18–24% of time lost to motion or displacement in one strap study — (earlier repo notes, [Saggu et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11480840/))
- YouCare garment vs Holter over 24 h (n=30): garment 70% Good, 12% Acceptable, 18% Not readable; Holter 99% Good, 0% Not readable — [Neri et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11129969/) (via earlier repo notes)
- Garment heart-rate agreement: 90% of recording time usable — [Steinberg et al. 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6468449/)
- Patch wear: Zio vs Holter, median 11.1 d vs 1 d; 94% vs 52% found the device comfortable (Barrett 2014, industry-linked). The new Zio patch averages 12.6 ± 2.7 d of 14, with early termination 1.1% vs 2.8% — (earlier repo notes; [EP Lab Digest](https://hmpgloballearningnetwork.com/site/eplab/news/irhythm-unveils-data-demonstrating-superior-real-world-performance-next-generation))
- Dyson 2024: 20 of about 31 participants reported some lifting within 6–24 h on the forearm and lower torso — [Dyson et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC10792606)

### Inferences
- A glue-free reusable patch on an unshaved male chest is the hardest case. The literature's tools are: (a) clip hair short, avoiding razor folliculitis; (b) soft, compliant conductive contact (foam, gel-like silicone) rather than a rigid disc; (c) a wider adhesive margin around the electrodes.
- Target performance, inferred from patch benchmarks: at least 90% usable 10 s windows over 24 h at rest and in sleep, at least 80% including daily activity, and no detachment after a 5-minute shower. Anything near 70–80% is no better than a strap.
- Night sweats and lying on the patch (prone or left-side sleeping) are the plausible night-time failure modes. They must be tested directly; see Q5.

### Gaps
- No controlled study on shaving vs clipping vs unshaved skin for multi-day chest patch adhesion was found.
- No data on patch adhesion or ECG quality vs sleep position or night sweating were found.
- No independent 24 h head-to-head study of usable-ECG percentage for an adhesive patch vs a strap in the same subjects was found. Patch figures come from multi-day noise rates; strap and garment figures come from 24 h Holter comparisons.

---

## 4. Electrode contact for an ADS1292R front end: electrode size, skin-electrode impedance, how dry-electrode impedance evolves in the first 10–30 min, and continuous contact monitoring

### Takeaway
Gel electrodes must meet AAMI EC12 limits: about 2–3 kΩ AC impedance at 10 Hz (sources disagree), DC offset ≤100 mV and noise <150 µVpp. Dry electrodes start at hundreds of kΩ to MΩ and then fall about 77–88% within 10 minutes (to one-quarter or one-fifth of the start value after 20 min in an older metal-electrode study) as sweat builds. The ADS1292R has 0.5–1 GΩ DC input impedance, 20 pF, ±200 pA bias and 120 dB CMRR. That suits electrodes of several cm² (≈2 cm discs) of up to about 1 MΩ, if the two electrodes are matched and RLD is used. The literature recommends >3 GΩ (up to 7 GΩ) input impedance for high-impedance fabric. AC lead-off (6 nA at fDR/4) runs during ECG and is the continuous contact monitor.

### Cited Findings
**Standards for gel electrodes** (ANSI/AAMI EC12; full text paywalled)
- AC impedance at 10 Hz: 2 kΩ per a patent summary — [US patent 12655331](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/12655331); <3 kΩ (and DC resistance <2 kΩ) in a clinical paper's table — [Tsukada et al. 2019, Table 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC6556171/table/Tab2). The two conflict.
- DC offset: <100 mV; bias tolerance: under 200 nA the voltage must stay <100 mV; noise: <150 µVpp after 1 min stabilisation; defibrillation recovery: <100 mV 5 s after 4 discharges, drift ≤1 mV/s — patent summaries of EC12:2000/(R)2015 — [US patent 5779632](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/5779632); [US patent 7620439](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/7620439); [ANSI preview](https://webstore.ansi.org/preview-pages/aami/preview_ansi%252Baami%252Bec12-2000%252B%28r2020%29.pdf) (search summaries)

**ADS1292R datasheet** (SBAS502C, Apr 2020; 3 V, gain 6, 500 SPS)
- DC input impedance: 1000 MΩ with no lead-off source; 500 MΩ with nA lead-off; 100 MΩ with µA lead-off. Input capacitance 20 pF. Bias current ±200 pA at 25 °C, ±1 nA over −40…+85 °C — [TI datasheet, Electrical Characteristics](https://www.ti.com/document-viewer/lit/html/SBAS502C/electrical-characteristics-sbas459528)
- CMRR at 50/60 Hz: 105 dB min, 120 dB typ. Input noise 8 µVpp (11 µVpp max over 256 points) — [TI datasheet](https://www.ti.com/document-viewer/lit/html/SBAS502C/electrical-characteristics-sbas459528)
- Lead-off currents 6 nA, 22 nA, 6 µA and 22 µA (±10%); frequency "0 or fDR/4"; comparator threshold accuracy ±10 mV. RLD: 1.4 µVrms noise, 1.1 mA short-circuit current, internal 200 kΩ matched to 0.1% — [TI datasheet](https://www.ti.com/document-viewer/lit/html/SBAS502C/electrical-characteristics-sbas459528)
- AC lead-off: "an out-of-band ac signal is used for excitation … generated by alternatively providing an internal current source and current sink … The excitation frequency is … fDR / 4 … By measuring the magnitude of the excitation signal at the output spectrum, the lead-off status can be calculated … simultaneously with the ECG signal acquisition" — [TI datasheet, AC lead-off](https://www.ti.com/document-viewer/lit/html/SBAS502C/ac-lead-off-sbas4591313)
- Lead-off works per channel via LOFF_SENS, and the excitation can be disabled leaving only sensing. RLD lead-off works only at power-up. The excitation resistor must keep patient current within IEC 60601 limits — [TI datasheet, lead-off](https://www.ti.com/document-viewer/ADS1292/datasheet/lead-off-detection-sbas4596835); [RLD lead-off](https://www.ti.com/document-viewer/lit/html/SBAS502C/rld-lead-off-x8521) (search summaries)
- The datasheet notes that patient electrode impedances "decay over time" and need continuous monitoring. The respiration channel measures 2–10 kΩ at 32/64 kHz — [TI ADS1292R datasheet PDF](https://www.ti.com/lit/ds/symlink/ads1292r.pdf) (via earlier repo notes)

**Dry-electrode impedance and its evolution**
- Literature ranges for dry interfaces: Rd 78.8 kΩ–4 MΩ, Cd 7–52.7 nF; fabric Rd 7–9 MΩ, Cd 0.4–0.7 nF — [Joutsen et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/) (via earlier repo notes)
- In a 10-min settling test, impedance fell about 88% for solid and about 77% for porous electrodes. Stationary SNR for stainless steel was 36.2 / 43.8 / 40.9 dB at 0 / 24 / 48 h. Skin impedance "is reduced in minutes even with no skin preparation" — [Joutsen et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)
- Older metal-electrode study: "the average 20-min impedance was between one-fourth and one-fifth of the initial impedance for all three metals" (year not confirmed) — [Springer BF02407675](https://link.springer.com/article/10.1007/BF02407675) (search summary)
- |Zse| of 500 kΩ–1 MΩ at 1–100 Hz with no sweat, falling to "few kiloohms" with artificial sweat; ECG trace quality stayed similar, with dry AgCl best — [Springer chapter 978-981-10-9023-3_157 (2018)](https://link.springer.com/chapter/10.1007/978-981-10-9023-3_157) (search summary)
- Sweat accumulating under a dry electrode "may provide an electrolytic connection", making impedance fall gradually. Skin shedding also changes it — [US patent 7245961](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/7245961) (search summary)
- Counterpoint: after controlled drying, some e-textile electrodes rose more than 30% in impedance. In a bench test, impedance after 24 h of drying ended above the dry baseline — [PMC8348734](https://pmc.ncbi.nlm.nih.gov/articles/PMC8348734) (search summary); [Ravichandran et al. 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10377293/) (via earlier repo notes)
- At 10 Hz on 74 volunteers: 135 ± 35 kΩ for pre-wetted textile vs 219 ± 17 kΩ for gel electrodes — [Tsukada et al. 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6556171/) (via earlier repo notes)
- A self-adhesive reusable PEDOT:PSS electrode measured 53 kΩ·cm² at 10 Hz on wet skin and still gave reliable ECG after 50 attach/detach cycles — [Bae et al., Micromachines 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC13609114/) (via earlier repo notes)

**Size, pressure, input impedance, mismatch**
- Joutsen used 20 mm discs at 0.5–1.5 N mounting force, matched to a measured strap pressure of median 14 mmHg (range 7–36). Optimal textile pressure is 15–20 mmHg; below about 1000 Pa (≈7.5 mmHg) the signal is noisy — [Joutsen et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)
- Gruetzmann used 2 cm diameter dry Ag and foam electrodes; varying capacitive electrode area between 1 and 4 cm² "showed no significant impact". Measurements started 5 min after application — [Gruetzmann et al. 2007](https://people.ece.cornell.edu/land/courses/ece5030/labs/s2014/Gruetzmann_PhysMea_2007.pdf)
- Amplifier input impedance above 3 GΩ is recommended for dry electrodes (Maji & Burke), extrapolating to about 7 GΩ for fabric. A 2 MΩ input (Biopac MP35) was "clearly too low" — [Joutsen et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)
- Electrode impedance mismatch degrades CMRR roughly as ΔZE/ZC and "may be the major CMRR-lowering factor in dry electrode recordings" — [Joutsen et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/). Higher impedances increase power-line susceptibility through mismatch — [arXiv 1806.03045](https://arxiv.org/pdf/1806.03045) (search summary)
- Typical impedance: 1–20 kΩ for gel electrodes, a few hundred kΩ for dry textile — [MDPI paper](https://www.mdpi.com/1614246) (search summary)

### Inferences (own calculations, not from a single source)
- Requirements for the reusable patch electrodes with the ADS1292R:
  - contact area of at least about 3 cm² each (≈20 mm disc, as in Joutsen and Gruetzmann), soft or compliant enough to conform over clipped hair;
  - |Z| at 10–50 Hz of 1 MΩ or less after a 10–15 min settle, ideally ≤200 kΩ;
  - the two sensing electrodes within about ±20–30% of each other, i.e. the same material, size and contact pressure;
  - a third RLD/reference contact to the body;
  - DC offset between electrodes well inside the ±403 mV input range at gain 6 (2.42 V / 6).
- Mismatch arithmetic. At 50 Hz the 20 pF input gives |Zcm| ≈ 159 MΩ. With ΔZ = 100 kΩ the effective rejection is about 159 MΩ / 100 kΩ ≈ 1600 (64 dB), so 10 mV of body hum becomes about 6 µV of differential noise, which is acceptable. With ΔZ = 1 MΩ the rejection falls to about 44 dB (60 µV per 10 mV of hum), which is borderline. Above 1–2 MΩ an active (buffered) electrode is needed.
- Bias-current offset: 200 pA × 1 MΩ = 0.2 mV, negligible. Using DC lead-off at 22 nA × 1 MΩ = 22 mV, and on a 9 MΩ fabric about 0.2 V, which eats input range. Use 6 nA, or AC lead-off.
- AC lead-off as an ohmmeter. The tone at fDR/4 (125 Hz at 500 SPS) has an amplitude of roughly I_exc × Z_electrode, so 6 nA through 1 MΩ gives about 6 mV and through 100 kΩ about 0.6 mV. Tracking that amplitude every few seconds gives a continuous per-electrode contact index. Pass criteria: stable within ±20% of its 10-min settled value; a jump above 20% or a drift above 50% flags lift-off. From project memory: the project's bracelet firmware already enables LOFF at 6 nA, fDR/4, and analizza_duo already estimates the pilot amplitude, so the same code can serve the patch.
- Expect the first 10–30 min after application to be unrepresentative for dry or glue-free contacts. Judge contact quality from minute 15 onward, and log the settling curve as a test result in its own right.

### Gaps
- The exact EC12 AC-impedance limit (2 kΩ vs 3 kΩ) could not be confirmed from the paywalled standard.
- No TI application note giving a formula from AC lead-off tone amplitude to ohms was found; the datasheet gives only qualitative instructions.
- Few human data on the 10–30 min settling curve for specific glue-free self-adhesive materials (silicone-carbon, PEDOT composites) were found beyond Joutsen's 10-min figures.

---

## 5. Simple home tests: peel with a luggage or kitchen scale, hold time with a hanging weight, contact impedance with a multimeter or the ADS1292R, and documented DIY protocols

### Takeaway
No published DIY or luggage-scale peel protocol was found. The standard methods give the parameters to imitate:
- ASTM D3330 / ISO 29862 / FINAT FTM1: 180° or 90° peel of a 25 mm strip at constant speed, FINAT at 300 mm/min;
- the in-vivo skin version (Dyson): 90° peel at 2 mm/s after 6 h of wear;
- ASTM D3654: static shear "time to failure" with a hanging mass on 12×12 or 24×24 mm;
- the Wacker and 3M wear-grading scales.

A multimeter in ohms mode is a poor skin-impedance meter, and AAMI specifies AC impedance at 10 Hz. The ADS1292R's own AC lead-off is the better home "impedance meter".

### Cited Findings
**Peel standards**
- ASTM D3330 has six methods; Methods A–E use a 180° peel. Method A is for single-coated tape applied to a standard panel under controlled pressure, then peeled at 180° at a specified rate. The search found no confirmation that D3330 itself specifies 300 mm/min — [Instron, ASTM D3330](https://www.instron.com/en/testing-solutions/astm-standards/astm-d3330/) (search summary)
- FINAT FTM1: 180° peel of self-adhesive tapes at 300 mm per minute — [Mecmesin 180° peel](https://www.mecmesin.com/test-type/180-degree-peel) (search summary)
- ISO 29862:2007 (JIS Z 0237) covers both 180° and 90° peel of adhesive tapes — [Shimadzu 180°](https://shimadzu.com/an/industries/chemicals/adhesive/180-peeling-test-for-adhesive/index.html); [Shimadzu 90°](https://ssi.shimadzu.com/industries/automotive-materials-testing/adhesives/90-peeling-test-for-adhesive-tapes/index.html)
- In-vivo skin peel template (Dyson 2024): 90° peel on the forearm after 6 h of wear, crosshead 2 mm/s (120 mm/min), maximum displacement 80 mm, reporting peak and steady-state force per width — [Dyson et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC10792606)
- Wacker's skin re-peel test: first peel 10 min after application, second peel after 30 and 60 min, on steel and on skin — [Wacker 2022](https://www.wacker.com/h/medias/7933-EN.pdf)
- Hand-held force gauges give only rough, comparative numbers, because a constant speed is hard to hold by hand. Results are useful for side-by-side comparison, not as standard values — [Xometry peel-tester overview](https://www.xometry.com/resources/materials/peel-tester/) (search summary; the hand-pull caveat came from the search tool's general knowledge, not from a cited page)
- A University of Akron K-12 outreach lesson plan on adhesive testing exists — [Akron adhesive lesson](https://uakron.edu/polymer/agpa-k12outreach/lesson-plans/pdf/adhesive-lesson.pdf) (not opened)

**Shear / holding (hanging weight)**
- ASTM D3654/D3654M-06 (R24), Procedure A: tape on a vertical standard steel panel, "a standard mass is attached to the free end of the tape and the time to failure is recorded", reported in minutes. Specimen 12×12 mm, or 24×24 mm if specified. The mass is not confirmed in the sources (often quoted as 1 kg). Procedure H runs at elevated temperature after a 10-min dwell — [ASTM store](https://store.astm.org/d3654_d3654m-06r24.html); [Scribd copy of D3654](https://www.scribd.com/document/653356547/D-3654-Shear-Test) (search summaries)
- Lab prototype reference: 100 g held >10 h in lateral shear but only 30 min in normal pull — [Lee et al., Adv Sci 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC12767012/) (via earlier repo notes)

**Wear grading scales (in-vivo, daily)**
- Wacker detachment scale: edge lift-off = 5%, rim = 10%, ⅓ flat = 33%, ⅔ flat = 67%, full = 100%; daily checks for up to 7 days; residue scored separately; pain on the Wong-Baker FACES scale — [Wacker 2022](https://www.wacker.com/h/medias/7933-EN.pdf)
- 3M: erythema and edema 0–4, residue 0–5, 15-day wear — [3M white paper](https://multimedia.3m.com/mws/media/1411545O/70-2011-6902-9-white-paper.pdf) (search summary)
- Henkel clinical panel: 1×3 in strips, reviewed at days 0, 4, 7, 11, 14, 17 and 21 — [Krejsa 2019](https://www.adhesivesmag.com/articles/96897-designing-adhesives-for-long-wear-skin-contact-applications)

**Impedance at home**
- AAMI EC12 specifies electrode AC impedance at 10 Hz, not DC resistance — [US patent 12655331](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/12655331); [Tsukada 2019 table](https://pmc.ncbi.nlm.nih.gov/articles/PMC6556171/table/Tab2)
- Metal dry electrodes polarise, with skin potential varying ±10 mV between trials and offsets of hundreds of mV possible — [Joutsen et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/) (via earlier repo notes)
- The ADS1292R AC lead-off measures the excitation-tone magnitude during ECG acquisition — [TI datasheet](https://www.ti.com/document-viewer/lit/html/SBAS502C/ac-lead-off-sbas4591313)

### Inferences: proposed home protocols (designed here, not taken from a published DIY source)
1. **90° skin peel with a luggage scale (fast screen, n ≥ 3 per material).**
   - Cut 25 mm × 100 mm strips of the patch material with a tab of paper tape at one end. Apply to clean, dry, clipped skin (forearm first, then chest) with 2 minutes of firm thumb pressure, as in the Zio IFU.
   - Wait 10 min, and also test after 6 h of wear (Dyson's timing).
   - Hook a digital luggage scale (resolution 5–10 g) to the tab. Pull perpendicular to the skin at about 2 mm/s, i.e. about 2 cm every 10 s using a metronome or phone timer, for at least 5 cm.
   - Video the display and take the median reading of the steady part. Peel (N/cm) = reading in kg × 9.81 / 2.5 cm, or the reading in g / 255.
   - Pass: at least 0.3 N/cm (about 75 g on 25 mm) at first application, and at least 70–80% of that on the 5th and 20th re-application after washing.
   - Fail: above about 1.5 N/cm (about 380 g) with redness at +30 min, which means too aggressive.
2. **180° bench peel with a kitchen scale (repeatable, no skin needed).** Stick the strip to a clean glass or steel plate taped onto a kitchen scale and tare. Peel the tail back on itself (180°) slowly upward by hand. The scale shows a negative reading (lift), whose magnitude is the peel force. Use it to track loss of tack over washing cycles, as Wacker did with steel. Absolute values are not comparable to skin values.
3. **Hanging-weight shear hold (ASTM D3654 idea).** Bond a 24×24 mm square to a vertical clean glass or acrylic plate, then on the forearm. Hang the pod's own mass ×3 (e.g. 30 g for a 10 g pod), then 100 g, from the free end. Record minutes to failure; stop at 24 h.
   - Pass: at least 24 h at 3× pod mass.
   - Repeat with a normal-pull (90°) hang of 1× pod mass. The Lee 2026 data show normal pull fails far sooner than shear.
4. **Real-wear test (the decisive one).**
   - Wear the full patch for 24 h, then 3 days, then 7 days, including normal showers, one 30-min sweaty walk and two nights in your own sleep positions.
   - Score twice a day with the Wacker scale (edge 5%, rim 10%, ⅓ 33%, ⅔ 67%, full 100%).
   - At each removal, and 30 min after, score skin erythema and edema 0–4, note itch, pustules and pale wrinkled (macerated) skin, and photograph against a ruler.
   - Pass: at least 90% attached at 24 h, at least 80% at day 3, and skin score ≤1 at +30 min.
5. **Contact impedance.**
   - (a) Prefer the ADS1292R AC lead-off: 6 nA at fDR/4. Log the tone amplitude per electrode every 1–5 s from application to 30 min (the settling curve), then continuously. Convert to approximate |Z| = V_tone / 6 nA.
   - Calibrate once by putting known resistors (100 kΩ, 470 kΩ, 1 MΩ) between each input and the reference instead of skin.
   - Pass: |Z| ≤ 1 MΩ after 15 min, L/R mismatch ≤ 30%, and stable within ±20% while still.
   - (b) A multimeter in Ω mode between two electrodes on skin gives only a rough DC figure, because it injects DC, polarises the contact and drifts. Use it only as a go/no-go continuity check: a reading in the tens of MΩ or "OL" means no contact. Do not use it as a pass criterion. Never use a multimeter on the skin while the ECG circuit is connected to mains-powered equipment.
6. **ECG quality test.** Record 30 min seated, 10 min walking and a whole night. Compute the fraction of 10-s windows with detectable QRS (the "readable windows" script the main session already plans for analizza_duo, per project memory).
   - Pass: at least 90% of windows readable at rest or sleep, and at least 80% while walking, against a gel-electrode reference run at the same sites.

### Gaps
- No peer-reviewed or community DIY protocol for luggage-scale or kitchen-scale skin peel testing was found.
- The ASTM D3654 mass (1 kg?) and the D3330 peel speed could not be confirmed from the standards.
- The "ASTM D2861" named in the brief could not be verified as a peel or skin-adhesion standard, and no summary of it was found; it may be a mistaken designation.
- No validated conversion from ADS1292R AC lead-off tone amplitude to ohms was found. The V/I estimate above is an approximation that ignores the electrode's capacitive phase, the PGA gain and the square-wave harmonic content, so it must be calibrated with known resistors.
