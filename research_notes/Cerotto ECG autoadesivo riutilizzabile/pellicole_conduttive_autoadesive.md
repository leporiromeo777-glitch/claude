# Self-adhesive, reusable conductive electrode materials for a glue-free 24/7 chest ECG patch

Research date: 2026-12-04. Firecrawl had no credits, so these notes come from WebSearch/WebFetch, plus two PDFs read locally with pdftotext (Heraeus SDS, Reyes 2014). Several RSC pages (Materials Horizons, J. Mater. Chem. C) returned HTTP 403. Findings from those papers come only from search snippets and are marked "(snippet only)".

Everything below is a **lab result** unless it is marked **PRODUCT**.

---

## 1. PWS electrode (PEDOT:PSS + waterborne polyurethane + D-sorbitol), Zhang, Senthil Kumar et al., Nat. Commun. 2020, 11:4683

### Takeaway
PWS is a ~20 µm self-adhesive conductive polymer film. It sticks at about 0.4 N/cm and has lower skin impedance than gel Ag/AgCl. On one volunteer it gave ECG noise comparable to Ag/AgCl, but wear was shown for only 16 h on a wrist. Reuse was only shown for 10 attach/detach cycles, with isopropyl alcohol wiping to restore adhesion. I found no later paper (2021–2026) that ran multi-day chest wear, many reuse cycles, or night tests on the PWS recipe itself. The closest PEDOT:PSS follow-up (2024, maltitol) is **retracted**. The ingredients are mostly non-hazardous, but the PEDOT:PSS dispersion costs several hundred USD, and a suitable waterborne polyurethane is hard for a hobbyist to source.

### Cited Findings
**Recipe and fabrication (2020)**
- PEDOT:PSS was Clevios PH 1000 (Heraeus) at 1.3 wt% in water, with PSS:PEDOT about 2.5:1 by weight. — [Zhang et al. 2020, PMC7499260](https://pmc.ncbi.nlm.nih.gov/articles/PMC7499260/)
- WPU was WPU-3-505G (Taiwan PU Corp.), a nonionic 39.8 wt% dispersion, diluted to 10 wt% before mixing. D-sorbitol (97%) and ethylene glycol came from Sigma-Aldrich. The amount of ethylene glycol is **not reported**. — [PMC7499260](https://pmc.ncbi.nlm.nih.gov/articles/PMC7499260/)
- The optimal D-sorbitol loading is 38 wt% and the electrodes used 19 wt% PEDOT:PSS. The WPU mass fraction of the dry film is **not stated**. — [PMC7499260](https://pmc.ncbi.nlm.nih.gov/articles/PMC7499260/)
- Process: drop-cast in a petri dish, dry at 60 °C "for at least 2 h", cool, then peel off. Films were 20–22 µm thick (12, 27 and 55 µm were used for impedance tests). — [PMC7499260](https://pmc.ncbi.nlm.nih.gov/articles/PMC7499260/)
- Conductivity rises from 72 to 545 S/cm as PEDOT:PSS goes from 4 to 25 wt%. Elongation at break is 43% with 38 wt% D-sorbitol, against 28% without it. Resistance changes less than 5.5% at 30% strain. — [PMC7499260](https://pmc.ncbi.nlm.nih.gov/articles/PMC7499260/)
- Too much D-sorbitol "can cause remarkable moisture absorption, and make the PWS films volatile and hence susceptible to breaking". At 55 wt% D-sorbitol the paper reports adhesion of "0.2 N/m" (the unit is probably a typo for N/cm). — [PMC7499260](https://pmc.ncbi.nlm.nih.gov/articles/PMC7499260/)

**Adhesion (90° peel)**
- Pristine PWS on skin: 0.43 N/cm. At 30% strain: 0.46 N/cm. The adhesion section also gives 0.41 N/cm on skin and 1.44 N/cm on glass, and the paper does not reconcile 0.41 with 0.43. On wet skin: 0.56 N/cm. PW without sorbitol: 0.12 N/cm on skin. — [PMC7499260](https://pmc.ncbi.nlm.nih.gov/articles/PMC7499260/)
- Reuse: "After ten cycles of attaching/detaching", adhesion on glass "hardly decreases" and on dry skin "only decreases slightly". The loss is attributed to "dirt like sebum". Adhesion is restored by "wiping the skin and the PWS electrode with a clinical-grade isopropyl alcohol swab". **No test beyond 10 cycles is reported.** — [PMC7499260](https://pmc.ncbi.nlm.nih.gov/articles/PMC7499260/)

**Electrical performance and wear**
- Skin-contact impedance at 10 Hz: 82 kΩ·cm² for PWS against 148 kΩ·cm² for Ag/AgCl gel. It decreases slightly in the first 10 min, which the authors attribute to sweat. — [PMC7499260](https://pmc.ncbi.nlm.nih.gov/articles/PMC7499260/)
- ECG RMS noise: ~25 µV for PWS against 28 µV for Ag/AgCl. "This noise only increases to 27 μV after 1 week", against 32 µV for Ag/AgCl. Under vibration, noise stayed below 38 µV. QRS peak-to-peak was 1.84 mV. **No SNR in dB is reported.** — [PMC7499260](https://pmc.ncbi.nlm.nih.gov/articles/PMC7499260/)
- Wear: electrodes "could attach firmly to the skin of a wrist and then peeled off after 16 h", with "No skin irritation or visible redness". The **site was the wrist, not the chest**. — [PMC7499260](https://pmc.ncbi.nlm.nih.gov/articles/PMC7499260/)
- Signal quality held "throughout at least 1-month" (Supplementary Fig. S15, not seen). The text does not say whether the 1-week and 1-month results were continuous wear or repeated reapplication. — [PMC7499260](https://pmc.ncbi.nlm.nih.gov/articles/PMC7499260/)
- ECG worked on water-sprayed skin and with the electrodes immersed. Wrist bending of 30–90° did not affect the ECG. — [PMC7499260](https://pmc.ncbi.nlm.nih.gov/articles/PMC7499260/)
- Subjects: "a volunteer" for most tests and one atrial-fibrillation patient. **The total number of subjects is not given.** — [PMC7499260](https://pmc.ncbi.nlm.nih.gov/articles/PMC7499260/)

**Later work (2021–2026)**
- 2024, Interdisciplinary Materials 3(5):775–790, Lin, …, Ouyang, Sun: an "all-green" PEDOT:PSS + maltitol self-adhesive dry electrode with 0.46 N/cm skin adhesion, 62% stretchability, 102 S/cm and a 7 MPa modulus. Reuse cycles, wear duration and ECG noise are not reported in the abstract. **The journal page lists the article as RETRACTED**, with the retraction note updated to reflect disagreement statements from all authors. — [Interdisciplinary Materials, doi 10.1002/idm2.12198](https://journal.hep.com.cn/intermat/EN/10.1002/idm2.12198)
- 2022, Polymers 14:2586, Lee et al.: PEDOT:PSS/WPU/ethylene glycol at 6:1:2 on polyimide, with a CYTOP cover and a PEI adhesion layer. It is **not self-adhesive**: the electrodes were held on with a "medical sticker". The same electrode was reused over 2 weeks with weekly measurements and "detects biosignals without deterioration for over 2 weeks". No cycle count, SNR or impedance is given. It dissolves in 60 °C water within 140 min (~600 min at 22 °C). — [Lee et al. 2022, PMC9269162](https://pmc.ncbi.nlm.nih.gov/articles/PMC9269162/)
- 2026, Materials Horizons (d6mh00177g): PEDOT:PSS/polyurethane composites with "strong self-adhesion and stable performance under repeated deformation", plus recyclability. Numbers were not retrieved (403). (snippet only) — [RSC d6mh00177g](https://pubs.rsc.org/en/content/articlepdf/2026/mh/d6mh00177g)
- 2023, Materials 16:3499: a self-healing, self-adhesive, substrate-free "tattoo" electrode of PEDOT:PSS + glycerin + carboxymethyl cellulose, aimed at long-term ECG. Reuse data were not retrieved. (snippet only) — [MDPI Materials 16(9):3499](https://www.mdpi.com/1996-1944/16/9/3499/html)
- 2024, J. Mater. Chem. C (d3tc04230h): "Conducting polymer films and bioelectrodes combining high adhesion and electro-mechanical self-healing". Content was not retrieved (403). (title only) — [RSC d3tc04230h](https://pubs.rsc.org/en/content/articlehtml/2024/tc/d3tc04230h)

**Ingredient availability, cost and safety**
- Ossila lists "PH 1000 PEDOT:PSS" (CAS 155090-83-8) at "From $345" USD. The listing page does not state pack size. Products ship with temperature indicators, and storage at 5–10 °C is recommended. — [Ossila PEDOT:PSS](https://www.ossila.com/products/pedot-pss)
- Heraeus SDS for CLEVIOS PH 1000 (Heraeus Epurio GmbH, v9.3, revision 2025/12/18): "Not a hazardous substance or mixture", with no pictogram or H-statements. It is 1 to <3 % w/w PEDOT:PSS in water, pH 1.5–2.5 at 25 °C, storage class 12 (non-combustible liquid), and the recommended use is "Industrial use / Coatings". The product is "No skin irritation" (expert judgement), but a rabbit eye test on the polymer component gave "Severe irritation". Skin sensitisation is "Not classified due to lack of data". The SDS advises safety glasses with side shields and avoiding skin and eye contact. The SDS sells the product as a 1 kg pack ("1KG"). — [Heraeus SDS PDF](https://cdn.sciket.com/products/PG00001168-2.PDF)
- Ethylene glycol (CAS 107-21-1) has a harmonised classification of Acute Tox. 4, H302 (harmful if swallowed). Some notifiers self-classify it as STOT RE 2, H373 (kidney). — [INRS Fiche toxicologique 25](https://www.inrs.fr/publications/bdd/fichetox/fiche.html?refINRS=FICHETOX_25); [EC data sheet](https://ec.europa.eu/docsroom/documents/30861/attachments/31/translations/en/renditions/native)
- WPU: search found no small-pack, ready-to-use waterborne PU dispersion at Sigma-Aldrich. Sigma's 446084 is a "Polyurethane diol solution" (88 wt% in H2O), a precursor rather than a dispersion. Industrial dispersions such as Covestro Dispercoll U 2793/1 are sold through industrial channels. — [Sigma-Aldrich 446084](https://sigmaaldrich.com/KR/en/product/aldrich/446084); [Covestro Dispercoll U 2793/1](https://solutions.covestro.com/en/products/dispercoll/dispercoll-u-27931_86038218-20284138)

### Inferences
- If ethylene glycol evaporates during drying, the dry film would be roughly 19% PEDOT:PSS, 38% D-sorbitol and ~43% WPU (100 − 19 − 38). This is my arithmetic. The paper does not state it.
- Ingredient cost: one PEDOT:PSS pack is about USD 345 or more, plus D-sorbitol and ethylene glycol (cheap lab chemicals), plus a WPU dispersion that may require an industrial sample request. A first batch would probably cost USD 400–500 including shipping. A 1.3 wt% dispersion holds enough polymer for many 20 µm films. This is an estimate, not a sourced price.
- The PEDOT:PSS dispersion is strongly acidic (pH 1.5–2.5). Gloves and eye protection are sensible. Whether the finished film stays acidic against sweaty skin for weeks is unknown, because the only skin-tolerance data are from 16 h.
- Using the PWS recipe for a 24/7 chest patch rests on extrapolation: 16 h on a wrist, 10 reuse cycles, and a 1-month claim whose protocol is unseen. Chest hair, sebum build-up, sweat during sleep, and the mechanical stress of wearing it every day are untested. Because adhesion is only ~0.4 N/cm, a hobby build should probably also have a light strap or vest as backup.
- The retraction of the 2024 maltitol follow-up means the "improved PWS" line of work is not well established.

### Gaps
- The contents of Supplementary Fig. S15 (protocol for the "at least 1-month" result) were not retrieved.
- I found no paper reporting more than 10 reuse cycles, multi-day continuous chest wear, or overnight tests for PWS specifically.
- No independent replication of PWS adhesion or noise numbers was found.
- Ossila's PH 1000 pack sizes and prices in GBP/CHF, and whether Ossila sells to private individuals in the UK or Switzerland, were not confirmed. Sigma-Aldrich's PH 1000 listing and price were not checked.
- The D-sorbitol SDS was not checked. The WPU-3-505G SDS and its availability outside Taiwan were not checked.
- No hobbyist-grade substitute WPU, such as a water-based PU varnish, has been tested for this recipe. Varnishes contain additives of unknown composition.

---

## 2. Other self-adhesive dry electrodes for ECG (silicones/PDMS composites, mussel-inspired adhesives, others), 2014–2026

### Takeaway
The best-documented self-adhesive dry ECG electrode is still CNT in adhesive medical silicone (Lee 2014). It adhered at 1.1 N/cm², survived 30 reattachments without cleaning, was worn on the chest for 1 week without irritation, and is cleaned with methanol. Its skin impedance is about 3× higher than gel Ag/AgCl. Carbon-black PDMS made from ordinary Sylgard-type PDMS is not self-adhesive and needs tape or a band. Mussel-inspired adhesives stick far harder but are hydrogels and dry out. The one multi-day clinical test of a self-adhesive dry patch (TNO Holst, 5 days, 6 cardiac patients) used a disposable patch.

### Cited Findings
- **CNT/aPDMS (Lee et al., Sci. Rep. 2014, 4:6074; pre-2016 but foundational):**
  - Matrix: Dow MG 7-9850 two-part, platinum-cured adhesive PDMS. MWCNT loading was 1.0–2.5 wt%, reaching 16.4 S/m at 2.5 wt%. — [PMC4133715](https://pmc.ncbi.nlm.nih.gov/articles/PMC4133715/)
  - Adhesion: 1.1 N/cm² initially and 1.0 N/cm² after cleaning (the paper's unit). Adhesion "gradually decreased" with repeated cycles, so it was cleaned with methanol every 5 cycles. "Peeled off and reattached 30 times without cleaning" with no change in ECG waveform. — [PMC4133715](https://pmc.ncbi.nlm.nih.gov/articles/PMC4133715/)
  - Wear: attached to a subject's chest for one week with no itching or erythema. After a week, dead skin cells reduced ECG amplitude, and cleaning restored it. It was used in a bath and while moving around the house. The film is thin and "can fracture easily". — [PMC4133715](https://pmc.ncbi.nlm.nih.gov/articles/PMC4133715/)
  - Impedance at 40 Hz: ~241 kΩ for CNT/aPDMS against ~74.2 kΩ for gel Ag/AgCl and ~1.5 MΩ for a plain dry electrode. ECG correlation with reference for leads I/II/III: 0.998, 0.997, 0.998. Motion-artifact RMS: 4.7–49.9 mV for CNT/aPDMS against 2.0–61.4 mV for Ag/AgCl. — [PMC4133715](https://pmc.ncbi.nlm.nih.gov/articles/PMC4133715/)
- **MWCNT/PDMS (Materials, 2019):** "after seven days of wearing, ECG signals did not degrade and no skin side effects were observed". (snippet only) — [PMC6470748](https://pmc.ncbi.nlm.nih.gov/articles/PMC6470748)
- **CNT/PDMS loading study (J. Electron. Mater., 2024):** 6 wt% CNT gave the best correlation with Ag/AgCl (0.9729). (snippet only) — [Springer s11664-024-10919-y](https://link.springer.com/article/10.1007/s11664-024-10919-y)
- **Carbon black/PDMS (Reyes et al., IEEE EMBC 2014):** CB/PDMS discs 3 cm × 2 mm were "Kept in place with regular surgical tape (Transpore, 3M)" plus "an elastic compression band" (**not self-adhesive**). Skin impedance "decreased with" applied pressure. ECG was highly correlated with adhesive Ag/AgCl in dry, water-immersed and post-immersion conditions, and the same electrodes were "reused throughout the duration of all experiments". The authors call them "reusable" and economical. — [Reyes et al. 2014 PDF](https://biosignal.uconn.edu/wp-content/uploads/sites/2503/2018/09/01_Reyes_2014_EMBC.pdf)
- **Carbon black in Ecoflex** is described as a cost-effective filler for gel-free ECG electrodes. (snippet only) — [Chalmers](https://research.chalmers.se/publication/544925/file/544925_Fulltext.pdf)
- **Mussel-inspired (J. Mater. Chem. A 2024, 12:22859–22866):** a boronic-ester PVA hydrogel with polydopamine particles. Adhesion 121 kPa, self-healing within 10 s, used for EEG, EDA and ECG. The supporting information includes 50 paste/peel cycles, but retention numbers were not retrieved. (abstract/SI snippet) — [RSC d4ta04012k](https://pubs.rsc.org/en/content/articlelanding/2024/ta/d4ta04012k)
- A review of mussel-inspired conductive hydrogels says self-adhesion "may gradually weaken due to oxidation of the catechol group". (snippet only) — [Soft Matter review, doi 10.1039/D1SM00997D](https://www.doi.org/10.1039/D1SM00997D)
- **Self-adhesive dry ECG patch, multi-day (Sensors 2023, 23:2130, TNO Holst "Vital Signs patch"):**
  - Three self-adhesive dry electrodes on a screen-printed stretchable TPU substrate. The electrode adhesive composition is **not described**. — [PMC9965306](https://pmc.ncbi.nlm.nih.gov/articles/PMC9965306/)
  - Six male cardiac patients were asked to wear it "continuously for five days". Of 704 h expected, 627 h were analysable (~89%). Skin reactions are not reported. The materials are ISO 10993 certified. The sensing patch is "disposable" and the read-out module reusable. — [PMC9965306](https://pmc.ncbi.nlm.nih.gov/articles/PMC9965306/)
- **Reviews and context:**
  - A 2025 dry-electrode ECG review (J. Biomed. Mater. Res. A) finds a need for more validation on enough subjects and says cost and noise still hinder commercialisation. (snippet only) — [catalogue record](https://bvbvf1.bib-bvb.de/vufind/PrimoRecord/cdi_proquest_miscellaneous_3149542677)
  - A 2024 Sci. Rep. 48-hour study found that electrode movement "reduced the SNR markedly", and solid electrodes had higher SNR and lower impedance than porous ones. (snippet only) — [Sci. Rep. s41598-024-56595-0](https://link.springer.com/10.1038/s41598-024-56595-0)
- **Silver-nanowire network in adhesive silicone:** a Korean patent reports an adhesive transparent electrode performing close to a commercial gel electrode in ECG. — [USPTO 11653510](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11653510)

### Inferences
- The CNT/aPDMS recipe is the closest published analogue to a "silicone that sticks by itself and is cleaned and reused". Its weak points are higher impedance than gel (which needs a high-input-impedance front end), a fragile thin film, and a medical-grade adhesive silicone (Dow MG 7-9850) that is probably not sold in hobby quantities.
- A hobbyist mixing carbon black into ordinary craft or casting silicone (Sylgard 184, Ecoflex) would get a non-sticky electrode that needs a strap or tape. Reyes 2014 shows its contact depends on pressure.
- Handling dry CNT and carbon black powders at home raises an inhalation concern. No SDS for these was checked in this session, so this is flagged rather than sourced.
- Mussel-inspired and polydopamine adhesives are mostly hydrogels. They inherit the drying problem (section 3) and catechol oxidation, so they are not truly long-life for 24/7 wear.

### Gaps
- I found no source on "van der Waals" nanofilm dry electrodes for ECG with reuse or wear-time data.
- I found no source testing a commercial soft-skin silicone adhesive (e.g. Dow MG 7-9850, Silbione/Elkem soft-skin gels) loaded with carbon for ECG with a stated number of reuse cycles beyond Lee 2014's 30.
- Retention numbers for the 50 paste/peel cycles (J. Mater. Chem. A 2024) were not obtained.
- No commercial reusable self-adhesive dry ECG electrode for consumers was identified.

---

## 3. Reusable / rehydratable hydrogel electrodes (incl. TENS/EMS self-adhesive gel pads)

### Takeaway
**PRODUCT:** reusable TENS/EMS gel pads are rated for about 15–35 applications by most makers. Omron's "Long Life Pads" claim up to 150 uses or 5 months. They are refreshed by rinsing or wiping with water and are replaced when they stop sticking. Each rated "use" is a short therapy session, not 24 h of wear. I found no study validating TENS pads as ECG electrodes. In the lab, the best "rehydratable" ECG hydrogel was stored 2 months and revived with a drop of water, but it was worn for at most 24 h and its number of reuse cycles was not reported. Ultrathin hydrogels reach 8–12 days of single continuous wear.

### Cited Findings
**Commercial TENS/EMS pads (PRODUCTS)**
- Philips PulseRelief/TensRelief self-adhesive electrodes (PR3820): 4 per pack, "each are recommended for up to 20 uses". — [Philips PR3820](https://www.philips.com/c-p/PR3820_00/pulserelief-tensrelief-4-self-adhesive-electrodes)
- CVS Advanced TENS replacement pads: "up to 20 uses per pad". — [CVS](https://www.cvs.com/shop/cvs-advanced-tens-replacement-pads-4-ct-prodid-1070724)
- Omron Long Life Pads:
  - "Good for up 150 uses or 5 months based on daily usage", based on the maker's own lab testing. — [Omron Long Life Pads – Standard](https://omronhealthcare.com/products/long-life-pads-standard-pmllpad)
  - Care from Omron's FAQ: wash softly with fingertips "under slow running cold water for several seconds", up to 10 times, cleaning recommended after 15 uses, let them dry fully, and do not wipe with towels. The pads fit only specific Omron units. — [Omron FAQ](https://omronhealthcare.com/support/?spid=16673)
- Beurer:
  - EM 59 Heat / EM 89 Heat gel pads: replace after "at most 20 applications" or sooner if they lose stickiness. EM 49 adhesive electrodes have no fixed number. Clean with a damp lint-free cloth under lukewarm running water, pat dry, and store on the carrier foil. — [Beurer UK guide](https://www.beurer.com/uk/magazine/pain-relief/tens-for-pain-relief/cleaning-tens-pads-how-to-make-your-electrodes-last-longer/)
  - The German statutory health-insurance aids directory requires reusable electrodes to be usable "at least 15 times". Greasy creams wear pads out faster, shaving helps them last, and worn pads can cause skin irritation (during stimulation). — [Beurer UK guide](https://www.beurer.com/uk/magazine/pain-relief/tens-for-pain-relief/cleaning-tens-pads-how-to-make-your-electrodes-last-longer/)
- Third-party claims (lower reliability, from search summaries): "up to 30 uses" (McKesson Canada), up to 35 uses or "more than 30 times" (marketplace listings), and BioStim pads lasting "about 2 weeks" before replacement. — [McKesson Canada](https://public.mckesson.ca/web/hhcp/reusable-tens-electrodes1); [ibspot listing](https://ibspot.com/products/tens-unit-electrode-pads-nursal-20-pack-3-5mm-snap-ems-replacement-pads-for-electrotherapy-reuse-more-than-30-times-compatible-with-medvice-belifu-tens-machine)

**Hydrogels on skin: drying and irritation**
- One patent states gel electrodes "cannot be used for long-term measurements (maximum of three days)" because signal quality falls as water content drops. Another patent links irritation to the high salt concentrations needed for low impedance. — [USPTO 12655331 "Dry electrode adhesive"](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/12655331); [USPTO 12622621](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/12622621)

**Rehydratable hydrogel (Tessier, Zhuo, Kabiri Ameri, Biosensors 2024, 14:405)**
- Composition: gelatin 10 wt%, acrylamide 10 wt%, PEGDA 0.8 wt%, photoinitiator, ~79 wt% water, made conductive with polypyrrole (6.34 wt%). It is cast in an Ecoflex frame to retain water. — [PMC11352425](https://pmc.ncbi.nlm.nih.gov/articles/PMC11352425/)
- Adhesion on skin: 1.52 ± 0.2 kPa. The longest wear test was 24 h on the forearm. ECG SNR was 33.55 dB against 22.16 dB for Ag/AgCl. — [PMC11352425](https://pmc.ncbi.nlm.nih.gov/articles/PMC11352425/)
- After 2 months of ambient storage, one used sensor was rehydrated with "a drop of water" and "fully rehydrated in 15 min". Impedance at 1 kHz fell from 304.9 kΩ to 26.7 kΩ. **No reuse-cycle count was reported.** — [PMC11352425](https://pmc.ncbi.nlm.nih.gov/articles/PMC11352425/)
- There was no irritation or allergy after removal, whereas 3M Ag/AgCl wet-gel electrodes caused clear irritation. Resistance drifted by up to 40% over 800 strain cycles, which the authors attribute to drying. — [PMC11352425](https://pmc.ncbi.nlm.nih.gov/articles/PMC11352425/)

**Ultrathin gas-permeable hydrogel (Science Advances 2024, doi 10.1126/sciadv.adj5389)**
- A 10 µm hydrogel based on gelatin and reinforced with PU nanomesh. The abstract reports "continuous and high-quality electrophysiological monitoring for 8 days" under daily-life conditions, and a comparison table cites "anti-drying performance (12-day skin wear)". It is single-use in style. — [PMC10781413](https://pmc.ncbi.nlm.nih.gov/articles/PMC10781413)

**Other**
- A 2024 ACS AMI hydrogel whose "thermo-reversibility facilitates the repair of the hydrogel upon drying or cracking" outperformed commercial electrodes in ECG. Details were not retrieved. (snippet only) — [PMC11565476](https://pmc.ncbi.nlm.nih.gov/articles/PMC11565476/)

### Inferences
- A TENS pad's "20 uses" assumes sessions of roughly 20–60 min. Worn 24/7, a pad would see one "use" per day at best, and drying, sweat and sebum would act over far longer periods. Life in continuous wear would probably be days, not weeks. This is unverified.
- TENS pads are built for stimulation: low current density across a large area. The conductive layer under the gel is often carbon film rather than Ag/AgCl. That could mean higher offset and drift for ECG. This comes from general knowledge, not a source checked here, and should be tested by measurement.
- Rehydratable hydrogels currently remain consumables measured in days to weeks. "Months" figures refer to shelf life, not continuous wear.

### Gaps
- No study or manufacturer statement was found on using reusable TENS/EMS gel pads for ECG recording, or on their electrochemical behaviour (half-cell offset, drift).
- No data were found on skin reactions to TENS pads after all-day or multi-day continuous wear.
- No rehydratable or self-healing hydrogel ECG electrode with a documented multi-week or multi-month in-use lifetime (with repeated daily wear cycles) was found.
- The Drexel July 2026 news item on breathable graphene-hydrogel biosensors was not read. — [Drexel news](https://drexel.edu/news/archive/2026/July/breathable-graphene-hydrogel-biosensors)

---

## 4. Ionogels / eutectogels ("dry" ionic conductors that do not evaporate)

### Takeaway
Ionic-liquid gels and deep-eutectic-solvent (DES) gels avoid drying because their liquids have negligible vapour pressure. Reported ECG durations are 72 h for a cholinium ion gel (2015) and similar SNR after 14 days for a PEDOT:PSS eutectogel (2023). An OECT eutectogel was measured daily over 30 days. All are lab-only, adhesion and skin-safety data were not retrieved, and none is a product.

### Cited Findings
- **Cholinium-based ion gels (J. Mater. Chem. C, 2015):** tested as solid electrolytes for cutaneous electrodes. ECG recordings were stable for up to 72 h, and ionic liquids have "negligible vapor pressure", limiting evaporation. (snippet only; page 403) — [RSC C5TC01888A](https://pubs.rsc.org/en/Content/ArticleLanding/TC/2015/C5TC01888A)
- **Mixed ionic-electronic eutectogels (Materials Horizons, 2023, doi 10.1039/d3mh00310h):** PEDOT:PSS with DES, conductivity "up to 368 S cm−1". The hexagonal "Eutecta2" patterns gave higher SNR than Ag/AgCl for thumb-motion EMG. Forearm signals measured "after 14 days with similar values of SNR, demonstrating long-term stability and reusability". The material is 3D-printable. (snippet only; page 403) — [RSC d3mh00310h](https://pubs.rsc.org/en/content/articlehtml/2023/mh/d3mh00310h); [EHU repository record](https://addi.ehu.es/handle/10810/61069?show=full)
- **Eutectogel electrolyte in OECTs:** higher ECG amplitude and SNR than commercial hydrogel, with "daily measurements spanning 30 days". (snippet only) — [Princeton record](https://collaborate.princeton.edu/en/publications/eutectogels-as-a-semisolid-electrolyte-for-organic-electrochemica/)
- **PAA–DES gel (npj Flex. Electron., 2021):** anti-drying and anti-freezing, "higher stability than the hydrogels". (snippet only) — [npj s41528-021-00118-8](https://www.nature.com/articles/s41528-021-00118-8.pdf)
- **Hydrophobic DES eutectogel (Materials Horizons, 2025):** designed for long-term humidity resistance. No day count was seen. (snippet only) — [RSC d5mh01293g](https://pubs.rsc.org/en/content/articlepdf/2025/mh/d5mh01293g)
- A related eutectogel (Adv. Mater. Technol. 2022) is made of choline chloride/glycerol DES, PEDOT:lignin sulfonate and gelatin. (snippet only) — [search record](https://katalog.lib.cas.cz/KNAV/EdsRecord/edsair,edsair.doi.dedup.....21a27451a1baa758953d83a412adddae)

### Inferences
- Eutectogels are the most promising route to a gel-like contact that does not dry out. Choline chloride and glycerol are common, inexpensive chemicals, so a hobby DES gel is conceivable. However, no recipe with demonstrated self-adhesion and multi-week skin wear was found, so a home attempt would be experimental.
- DES and ionic-liquid gels are hygroscopic. On sweaty skin they may absorb water and swell or lose adhesion. The 2025 "hydrophobic eutectogel" work suggests the field sees this as a problem.

### Gaps
- Adhesion strength (N/cm), reuse-cycle counts, continuous-wear duration on the chest, and skin irritation data for ionogel and eutectogel ECG electrodes could not be retrieved (RSC full texts were blocked).
- Long-term skin toxicity of the specific ionic liquids was not researched. Cholinium-based ones are designed to be more biocompatible, but this is not quantified here.
- No commercial ionogel or eutectogel ECG electrode was found.

---

## 5. Does each option still count as a consumable? Expected lifetime

### Takeaway
None of the options has a documented in-use lifetime of months under 24/7 chest wear. The longest documented continuous single wears are 8 days (ultrathin hydrogel, ~12 days anti-drying), 1 week (CNT/aPDMS on the chest) and 5 days (TNO disposable dry patch). The longest documented reuse spans are 14 days (eutectogel), 2 weeks (PEDOT:PSS/WPU, not self-adhesive) and a claimed "at least 1 month" of signal for PWS with unknown protocol. Product pads are rated by number of sessions (15–150). Every option should be treated as a consumable, replaced every few days to a few weeks, until tested in-house.

### Cited Findings (summary table; all values from the sources cited in sections 1–4)
| Material | Lab/Product | Self-adhesive? | Adhesion | Reuse demonstrated | Continuous wear demonstrated | Lifetime claim |
|---|---|---|---|---|---|---|
| PWS (PEDOT:PSS/WPU/D-sorbitol), 2020 | Lab | Yes | 0.43 N/cm skin | 10 attach/detach cycles, IPA cleaning — [PMC7499260](https://pmc.ncbi.nlm.nih.gov/articles/PMC7499260/) | 16 h (wrist) | Signal "at least 1-month" (protocol not seen) |
| PEDOT:PSS + maltitol, 2024 | Lab, **retracted** | Yes | 0.46 N/cm | Not reported | Not reported | Not reported — [idm2.12198](https://journal.hep.com.cn/intermat/EN/10.1002/idm2.12198) |
| PEDOT:PSS/WPU/EG on PI, 2022 | Lab | No (PEI layer + medical sticker) | Not reported | Same electrode over 2 weeks | Not reported | ">2 weeks" — [PMC9269162](https://pmc.ncbi.nlm.nih.gov/articles/PMC9269162/) |
| CNT/adhesive PDMS, 2014 | Lab | Yes | 1.1 N/cm² (1.0 after cleaning) | 30 reattachments without cleaning; methanol cleaning — [PMC4133715](https://pmc.ncbi.nlm.nih.gov/articles/PMC4133715/) | 1 week on chest | Not reported (fragile) |
| CB/PDMS (Sylgard-type), 2014 | Lab | No (tape + compression band) | — | Reused across all experiments — [Reyes 2014](https://biosignal.uconn.edu/wp-content/uploads/sites/2503/2018/09/01_Reyes_2014_EMBC.pdf) | Short sessions | "Reusable", no number |
| TNO Vital Signs dry patch, 2023 | Research platform | Yes | Not reported | None (disposable) | 5 days, ~89% of hours analysable — [PMC9965306](https://pmc.ncbi.nlm.nih.gov/articles/PMC9965306/) | Disposable |
| TENS gel pads (Philips, CVS, Beurer) | **Product** | Yes | Not reported | 15–20 "uses" — [Philips](https://www.philips.com/c-p/PR3820_00/pulserelief-tensrelief-4-self-adhesive-electrodes); [Beurer](https://www.beurer.com/uk/magazine/pain-relief/tens-for-pain-relief/cleaning-tens-pads-how-to-make-your-electrodes-last-longer/) | Not rated for continuous wear | Replace when no longer sticky |
| Omron Long Life Pads | **Product** | Yes | Not reported | Up to 150 uses — [Omron](https://omronhealthcare.com/products/long-life-pads-standard-pmllpad) | Not rated for continuous wear | 5 months of daily sessions |
| PPy/gelatin hydrogel, rehydratable, 2024 | Lab | Yes | 1.52 kPa | Stored 2 months, then rehydrated once | 24 h | ">2 months" (storage) — [PMC11352425](https://pmc.ncbi.nlm.nih.gov/articles/PMC11352425/) |
| 10 µm nanomesh hydrogel, 2024 | Lab | Yes (conformal) | Not retrieved | Single use | 8 days | 12-day anti-drying — [PMC10781413](https://pmc.ncbi.nlm.nih.gov/articles/PMC10781413) |
| Cholinium ion gel, 2015 | Lab | Not retrieved | Not retrieved | Not retrieved | 72 h | — [RSC C5TC01888A](https://pubs.rsc.org/en/Content/ArticleLanding/TC/2015/C5TC01888A) |
| PEDOT:PSS eutectogel, 2023 | Lab | Not retrieved | Not retrieved | Similar SNR after 14 days | Not retrieved | — [RSC d3mh00310h](https://pubs.rsc.org/en/content/articlehtml/2023/mh/d3mh00310h) |

### Inferences
- Measured by documented evidence, the options for a reusable, glue-free chest electrode rank as follows: (1) CNT or carbon in adhesive silicone (Lee 2014), with the longest chest wear and the most reattachments, but hard to source; (2) PWS film, with the best noise data and an IPA-cleanable surface, but short wear evidence and costly, hard-to-source ingredients; (3) TENS gel pads, cheap and buyable now in the UK and Switzerland, but unvalidated for ECG and short-lived in continuous wear; (4) eutectogels, with promising non-drying behaviour but immature evidence.
- For a hobbyist, the realistic low-risk first experiment is commercial TENS/EMS gel pads or reusable gel ECG pads, with in-house measurement of impedance, noise and days-to-failure. A PWS or CNT-silicone build is a second-stage experiment requiring lab-grade ingredients and eye and skin protection, especially for the acidic PEDOT:PSS dispersion and for carbon powders.

### Gaps
- No source reports the expected replacement interval (N days) for any self-adhesive reusable electrode under 24/7 chest wear, including overnight wear and showering.
- No head-to-head comparison of these material classes on the same subject or protocol was found.
- CHF and GBP prices and hobbyist (non-business) purchase eligibility were not verified for any lab-grade ingredient.
