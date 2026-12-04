# Science of dry (gel-free) and reusable ECG electrodes for long-term chest/torso monitoring

Scope note for the report writer: the notes compare dry, textile, polymer, metal, microneedle, capacitive and "semi-dry" electrodes with wet Ag/AgCl gel electrodes on the torso, then look at what this means for a DIY ADS1292R + ESP32-S3 chest device. Results measured only on agar/skin phantoms or on the bench are labelled **[BENCH]**. Scalp/EEG-only results are labelled **[EEG, not torso]**. All other results come from human-skin recordings. Figures I worked out myself are marked "(own calculation)" in the Inferences sections.

## 1. Electrode families: which are reusable and washable, and for how many cycles?

### Takeaway
Reusable, consumable-free options for the chest fall into four groups: (a) solid metal plates (stainless steel, silver, platinum, titanium-passivated silver), (b) textile electrodes (silver-plated knit or embroidered yarn, PEDOT:PSS-coated fabric such as Toray "hitoe", carbon/CNT-coated fabric), (c) conductive elastomers (carbon-black or CNT in PDMS/silicone/EPDM/polyurethane), and (d) semi-dry electrodes with a small built-in moisture reservoir. Published washability is about 10–50 machine washes for silver or PEDOT:PSS textiles. Microneedle and capacitive electrodes work, but are less suited to an everyday reusable chest strap.

### Cited Findings
**Overview and taxonomy**
- Wet Ag/AgCl gel electrodes have known long-term problems: inconvenience, instability, and infection risk from the gel. Reviews group gel-free alternatives as contact dry electrodes (metal, polymer, textile), microneedle (penetrating) electrodes and non-contact capacitive electrodes — [Fu et al. 2020, Sensors review](https://pmc.ncbi.nlm.nih.gov/articles/PMC7374322/)
- Taxonomy table of reported dry-electrode impedances in the 20–1000 Hz range, high to low **[mixed, mostly BENCH]**:
  - PEDOT:PSS inkjet film (36 mm): 500→250 kΩ
  - laser-patterned graphene (24 mm): 13.8 kΩ→445 Ω
  - woven silver-polymer yarn (10 mm square): 200 kΩ→3 kΩ
  - embroidered silver-plated nylon (20 mm): 400 kΩ→800 Ω
  - knitted silver-polymer yarn (45 mm): 5 kΩ→400 Ω
  - [Ravichandran et al. 2023, Sensors](https://pmc.ncbi.nlm.nih.gov/articles/PMC10377293/)

**Solid metals vs porous materials** (Joutsen et al. 2024; human skin, 48 h, 20 mm discs)
- Electrodes tested: carbon-black polyurethane, silver-metallised spandex knit (with and without a moisture-retaining membrane), stainless steel AISI 304 (0.7 mm), silver 925 (0.3 mm), and electrolytic platinum on gold-plated flex PCB — [Joutsen et al. 2024, Sci Rep](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)
- Solid metals (stainless steel, silver, platinum) gave higher SNR and lower impedance than porous materials (conductive polymer, fabric) — [Joutsen et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)
- Ranking when stationary: stainless steel, platinum, silver, conductive polymer, conductive fabric. During movement: platinum, stainless steel, silver, polymer, fabric — [Joutsen et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)

**Textile: PEDOT:PSS (hitoe)**
- PEDOT:PSS-coated polyester nanofibre fabric (hitoe, 4×8 cm pads in a compression shirt) kept its conductivity for up to 50 gentle machine washes in a mesh laundry bag (JIS #105, 30 °C). Without the bag, under harder washing (JIS #103, 40 °C), resistance rose sharply. Washes were continued past 150 cycles — [Tsukada et al. 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6556171/)
- hitoe pads met the ANSI/AAMI criteria for disposable electrodes **[BENCH]**: DC resistance <0.1 kΩ, AC impedance 1.26 ± 0.18 kΩ at 10 Hz, internal noise 1–3 µV, DC offset 0.0028 mV, defibrillation recovery OK — [Tsukada et al. 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6556171/)
- Caveat: in that study the textile pads were pre-wetted 1 h before use with 500 µL of 30 % glycerol/0.9 % NaCl. Without electrolyte pre-treatment, sheet resistance exceeded 500 Ω and the ECG degraded when the skin dried. hitoe is therefore not strictly "dry" in practice — [Tsukada et al. 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6556171/)

**Textile: silver-based fabrics and embroidery** (washing)
- Silver-based fabric showed the least change in resistance after 10 wash cycles. Silver-coated electrodes performed stably after 50 wash cycles — [Zaman et al. 2020 (PMC search snippet)](https://pmc.ncbi.nlm.nih.gov/articles/PMC7085793/)
- In a related e-textile study, ECG was still acceptable after 50 washes, but SNR fell from 39.41 dB before washing to 21.27 dB after 50 washes — [Zaman et al. 2020, IOP Conf. Ser.](https://iopscience.iop.org/article/10.1088/1757-899X/827/1/012025/pdf)
- Silver-printed knitted cotton/polyester electrodes gave acceptable ECG after 10 wash cycles — [Nigusse et al. 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7663435/)
- After 5 washes, the specific/sheet resistance of textile electrodes rose from about 20–30 to about 25–40 Ω (units garbled in the snippet; probably Ω/sq). An earlier study cited there saw a clear resistance increase over 8 washes for sewn silver-coated threads — [Doci et al. 2023, Coatings (ResearchGate abstract)](https://www.researchgate.net/publication/373953238_Washing_and_Abrasion_Resistance_of_Textile_Electrodes_for_ECG_Measurements); [MDPI version](https://www.mdpi.com/2079-6412/13/9/1624)

**Textile: coated fabrics with lab ageing** **[BENCH impedance on agar skin model, 20 mmHg]**
- Screen-printed dry textile electrodes coated with PEDOT:PSS + PDMS + 1 % CNT reached about 50 Ω, comparable to gel. Carbon + ionic-liquid coatings were about 1500 Ω. One formulation rose about 75 % in impedance over 30 days — [Alizadeh-Meghrazi et al. 2021, BioMed Eng OnLine](https://pmc.ncbi.nlm.nih.gov/articles/PMC8274056/)
- The authors quote ≤10 kΩ as an "acceptable impedance range" for dry electrodes — [Alizadeh-Meghrazi et al. 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8274056/)

**Conductive elastomers**
- A flexible MWCNT/PDMS electrode at 5.5 wt % CNT had lower skin–electrode impedance than Ag/AgCl below 100 Hz. It handled motion artifact better than Ag/AgCl in daily ECG, and after 7 days of wear the ECG had not degraded and there was no redness or swelling — [Chi et al. 2019, Materials](https://pmc.ncbi.nlm.nih.gov/articles/PMC6470748/)
- EPDM-rubber polymer dry electrodes had skin impedance only about 10× that of gel electrodes after optimisation, enough for ECG without an active circuit. EEG needed active buffering — [Chen et al. 2014, Sensors](https://pmc.ncbi.nlm.nih.gov/articles/PMC4299086/)

**Semi-dry: moisture reservoir** (Weder et al. 2015)
- Electrodes: 2×7 cm embroidered PET yarn, sputtered with 100 nm silver plus a 4–7 nm titanium topcoat, set into a chest belt. A 30 mL water reservoir behind a vapour-permeable membrane releases about 1–2 g of water per day — [Weder et al. 2015, Sensors](https://pmc.ncbi.nlm.nih.gov/articles/PMC4327101/)
- The reservoir lasts 5–10 days without refilling, and signal quality was the same at 1 h and 72 h — [Weder et al. 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4327101/)
- Dry Ag/Ti gave "no signal" in motion. Humidified Ag/Ti was "excellent" at rest and in motion. Silver-only yarn showed about 0.8 mV baseline oscillation — [Weder et al. 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4327101/)
- The belt is hand-washable once the logger is removed — [Weder et al. 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4327101/)
- **[EEG, not torso]** A semi-dry double-layer hydrogel electrode stayed below 0.4 kΩ for 12 h and was reusable over 7-day tests. A wet electrode reached 10 kΩ in 4 h and became open-circuit after about 5 h as it dried out — [Xue et al. 2023, Microsyst Nanoeng](https://pmc.ncbi.nlm.nih.gov/articles/PMC10258200/)
- Superporous-hydrogel semi-dry electrodes release electrolyte by capillary action to keep impedance stable — [Shen et al. 2024, Sensors](https://pmc.ncbi.nlm.nih.gov/articles/PMC11244496/)

**Microneedle**
- A polyimide flexible microneedle array reached 0.98 kΩ·cm² at 1 kHz and 1.50 kΩ·cm² at 10 Hz, about 1/250 of standard clinical electrodes. It was used in 44 polysomnography nights of more than 8 h each — [Li et al. 2022, Nano-Micro Lett](https://pmc.ncbi.nlm.nih.gov/articles/PMC9198145/)
- A rigid parylene-coated microneedle array penetrated skin at 5 N and survived 16 N without mechanical failure — [Satti et al. 2020, Sensors](https://pmc.ncbi.nlm.nih.gov/articles/PMC7570911/)
- One review argues penetrating electrodes have poor mechanical stability and comfort for long-term ECG — [Chi et al. 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6470748/)

**Capacitive (non-contact)**
- Capacitive electrodes are reusable, durable and sterilisable, and have minimal leakage current — [Ullah et al. 2022 review](https://pmc.ncbi.nlm.nih.gov/articles/PMC9406032/)
- A flexible FPC non-contact electrode with active shielding correlated 99.70 ± 0.30 % with wet electrodes at rest and 97.53 ± 1.80 % during exercise. It still worked while walking at 7 km/h — [Wang et al. 2022, Front Neurosci](https://pmc.ncbi.nlm.nih.gov/articles/PMC9209699/)

### Inferences
- For a reusable chest strap without consumables, the strongest evidence points to solid metal contacts of reasonable area: stainless steel (low-sulphur 304/316L), silver or Ag/AgCl, or Ti-passivated silver. Next best are soft carbon/CNT-silicone pads or silver/PEDOT textiles held at controlled pressure. A small moisture reservoir is the only "consumable-free-ish" way found to get near-gel performance in motion.
- Textile electrodes should be expected to degrade over tens of washes (about 10–50 documented). A 24/7 user washing daily would hit that limit within 1–2 months. Detachable metal or silicone pads that can be wiped clean may last longer than conductive fabric (an inference, not directly tested).

### Gaps
- No head-to-head washing study longer than about 50–150 cycles, and no data on conductive-silicone durability over months of daily wear.
- Microneedle ECG on the torso for multi-day continuous wear (rather than overnight PSG) was not found.

## 2. Skin–electrode impedance (vs frequency and time), noise, polarisation/DC offset, and dependence on pressure and area

### Takeaway
Dry electrodes start with high, mostly capacitive impedance. Low-frequency impedance is much higher than high-frequency impedance, and the equivalent circuit spans Rd ≈ 79 kΩ – 9 MΩ and Cd ≈ 0.4–53 nF. Impedance then falls quickly as sweat builds up: in Joutsen's study, by about 77–88 % in 10 minutes, with SNR still rising at 24–48 h. Pressure of about 10–20 mmHg (1.3–2.7 kPa) and a larger contact area are the main levers. Metal dry electrodes polarise much more than Ag/AgCl, and their DC offset can reach hundreds of mV.

### Cited Findings
**Impedance and equivalent circuit**
- Literature values for the dry-electrode interface components: Rs 16.7 Ω–100 kΩ, Rd 78.8 kΩ–4 MΩ, Cd 7–52.7 nF. Conductive-fabric test electrodes measured Rd = 7–9 MΩ with Cd = 0.4–0.7 nF — [Joutsen et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)
- Sweat containing Na⁺, Cl⁻ and K⁺ forms a conductive path, fills the "valleys" of rough materials and lowers stratum-corneum impedance over time. It also stabilises the half-cell potential. Without moisture the electrode works "more in a capacitive mode" and is more prone to motion artifact — [Joutsen et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)
- Impedance and SNR were negatively correlated (Spearman ρ = −0.61 stationary, −0.64 with movement) — [Joutsen et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)

**Time after donning (human skin)**
- In a 10-min settling test, impedance fell by about 88 % for solid electrodes and about 77 % for porous ones — [Joutsen et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)
- Median SNR in dB over 48 h (0 h / 24 h / 48 h), stationary:
  - stainless steel: 36.2 / 43.8 / 40.9
  - silver: 36.2 / 38.5 / 36.5
  - platinum: 34.3 / 40.5 / 39.0
  - conductive polymer: 28.7 / 33.2 / 36.5
  - fabric without membrane: 24.3 / 24.4 / 17.4 (declining)
  - [Joutsen et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)
- Skin impedance drops within minutes even without skin preparation. Abrasion matters less for multi-day recordings because the skin fully regrows in 1–2 days — [Joutsen et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)
- Skin potential varied by ±10 mV between trials even on the same subject and site — [Joutsen et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)

**Perspiration** **[BENCH, agar phantom]**
- Synthetic sweat (ISO 105-E04, pH 8) sharply lowered impedance at first. After 24 h of drying, impedance was higher than the dry baseline, attributed to oxidation of metallised yarns and residue buildup — [Ravichandran et al. 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10377293/)
- A 40 mm knit silver-nylon electrode (Medtex 180) averaged below 120 Ω, lower than the gel electrode on the same phantom. Test forces were 0.035–0.525 N — [Ravichandran et al. 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10377293/)

**Human comparison against gel** (Tsukada et al. 2019)
- With 74 volunteers at 10 Hz, impedance was 135 ± 35 kΩ for the pre-wetted textile vs 219 ± 17 kΩ for conventional gel electrodes — [Tsukada et al. 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6556171/)

**Pressure**
- Optimal pressure under textile ECG electrodes is 15–20 mmHg (Cömert et al.). Li et al. found the best SNR at 1297 ± 102 Pa (≈9.7 mmHg). Takeshita et al. report that below 1000 Pa (≈7.5 mmHg) signals are noisy with baseline drift. Too much pressure reduces quality and comfort — [summarised in Joutsen et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)
- Measured pressure under a commercial elastic chest-strap electrode adjusted "comfortable but snug": median 14 mmHg (range 7–36) in 15 volunteers. A mounting force of 0.5–1.5 N on a 20 mm disc was chosen to match — [Joutsen et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)
- 20 mmHg (~2.66 kPa) via a compression band is "typically used" and reported as giving the best ECG fidelity. 10, 20 and 30 mmHg were tested — [Alizadeh-Meghrazi et al. 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8274056/)
- **[BENCH, agar]** For knitted electrodes, pressure was the dominant impedance factor below about 1 kHz (the ECG band), while construction dominated above 1 kHz. The impedance reduction with pressure was non-linear and approached a limit — [Euler et al. 2021, Sensors](https://pmc.ncbi.nlm.nih.gov/articles/PMC7956463/)
- In tests on human forearm skin, pressure did not significantly reduce impedance *variation* — [Euler et al. 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC7956463/)
- Increasing mounting force reduced motion artifact up to about 1000 g of applied force — [Cömert & Hyttinen 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4432977/)

**Area and surface**
- A larger skin–electrode area gives higher SNR. Solid plates press their whole surface on the skin, while rough or porous ones contact only at their "peaks" — [Joutsen et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)
- Bigger knitted electrodes, higher yarn density and a square shape with rounded corners lowered impedance (tested sizes 17.4–35.6 cm²) — [Euler et al. 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC7956463/)
- Plain jacquard knits had lower impedance and higher SNR than honeycomb knits, whose concave cells do not touch the skin — [Wu et al., cited in Joutsen et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)
- Embroidered electrodes beat knitted ones in a garment wearer trial — [Fink/Sayem et al. 2021 (search snippet)](https://e-space.mmu.ac.uk/627553/)
- A lower impedance alone did not guarantee better ECG: a ~50 Ω PEDOT/CNT textile had lower SNR than a ~1500 Ω carbon textile — [Alizadeh-Meghrazi et al. 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8274056/)

**Polarisation, DC offset and noise**
- Electrode offset voltages can be in the hundred-mV range. By contrast, amplifier bias currents of pA through tens of MΩ give only about 10 µV — [Joutsen et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)
- **[BENCH]** Ag/AgCl-coated yarn electrodes drifted 1.22 mV/min vs 3.79 mV/min for Ag-coated yarn. Stainless-steel/polyester textile electrodes drift 2–16 mV/min (Rattfalt et al.). Ag/AgCl yarn impedance was below 2 MΩ (0.1–150 Hz) — [Le et al. 2023, Sci Rep](https://pmc.ncbi.nlm.nih.gov/articles/PMC10692073/)
- Comparison table: sintered Ag/AgCl has very low offset/polarisation and low noise. Stainless steel has very high offset/polarisation and medium noise — [Krachunov & Casson 2016](https://pmc.ncbi.nlm.nih.gov/articles/PMC5087423/)
- Ag/AgCl is non-polarisable and lower-impedance than stainless steel, which performed worst on Rd/Cd **[BENCH]** — [Albulbul 2016](https://pmc.ncbi.nlm.nih.gov/articles/PMC5597189/)
- In a toilet-seat dry-electrode ECG, titanium gave better signal than stainless steel. Proposed mechanism: the permittivity of the native oxide enhances capacitive coupling on dry skin — [Goyal et al. 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9656728/)
- Note the apparent conflict with the Joutsen human data, where stainless steel ranked best: the outcome depends on metric, configuration and time worn.

### Inferences
- Design target from these sources: about 10–20 mmHg (1.3–2.7 kPa) contact pressure and contact areas of several cm² per electrode. Published garments used 2×7 cm (Weder), 4×8 cm (hitoe) and 40–45 mm discs. Allow a 5–10 min settling period before trusting ECG morphology. SNR keeps improving for hours as sweat accumulates.
- Because offsets of metal dry electrodes can be hundreds of mV, the DC/very-low-frequency path matters more than the ADS1292R's µV-level noise (see Q5).

### Gaps
- Quantitative skin–electrode *noise* spectra (µV/√Hz) for dry chest electrodes on humans were not found in this round. Only AAMI-style bench "internal noise" (1–3 µV, hitoe) and SNR figures were found.
- Sleep-specific pressure data (lying on the electrode vs on the back) were not found.

## 3. Motion artifact: magnitude vs Ag/AgCl, mechanisms, and mitigations

### Takeaway
In motion, dry/textile electrodes are consistently worse than adhesive gel electrodes. Torso twisting is the worst case: signal-to-artifact ratio (SAR) was 2.5 vs 9.8 for gel, and P waves were detectable in only 17 % of twist recordings. The mechanisms are electrode sliding (triboelectric charge), skin stretch changing the skin potential, and pressure or impedance changes. Mitigations with evidence:
- compression at 10–20 mmHg
- larger electrodes with a skin-stabilising support wider than the contact area
- solid or moistened contact surfaces
- active electrodes
- RLD
- adaptive filtering with a reference signal: accelerometer, impedance-pneumography/electrode–tissue impedance, or a dedicated sensing layer

### Cited Findings
**Magnitude vs gel** (Tsukada et al. 2019; 66 subjects, PEDOT:PSS textile vs gel)
- SAR, textile vs gel: supine 14.0 vs 19.5, sitting 12.0 vs 16.6, twist 2.5 vs 9.8, stepping 9.3 vs 13.2 (all p ≤ 0.01) — [Tsukada et al. 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6556171/)
- Poor recordings were 33 % (textile) vs 19 % (gel). During twisting, noise appeared in 41 % of men's textile recordings vs 6 % with gel — [Tsukada et al. 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6556171/)
- Motion SNR in dB (0/24/48 h; Joutsen et al. 2024): stainless steel 29.4/27.7/26.5, platinum 29.7/31.0/31.6, silver 30.0/20.4/24.2, polymer 10.7/16.0/18.2, fabric 8.2/4.4/−1.9. Porous electrodes lost most of their SNR under movement; solid metals kept most of it — [Joutsen et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)

**Conflicting prior studies on dry vs gel in motion** (all as summarised in Joutsen et al. 2024)
- Searle et al.: stainless steel and insulating electrodes started with more artifact than wet, but ended *below* wet after about 15 min — [Joutsen et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)
- Bergey et al.: stainless steel had the fewest artifacts among Ag, Au, brass, stainless steel and anodised Al — [Joutsen et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)
- Meziane et al.: gel was best, then titanium, silver, stainless steel, rubber — [Joutsen et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)
- Gruetzmann et al.: silver-coated foam beat dry silver, which beat Ag/AgCl gel in walking — [Joutsen et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)

**Further human comparisons**
- The scoping review reports higher noise amplitude with textile electrodes than gel during walking (Trindade). Motion artifacts significantly affected signal quality in strenuous activity — [Schuch et al. 2026 scoping review](https://pmc.ncbi.nlm.nih.gov/articles/PMC12954708/)
- A garment with hitoe electrodes had SNR significantly different from Holter across four daily activities, with torso twisting least favourable — [cited in Neri et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11129969/)

**Mechanisms**
- Motion artifact is attributed to fluctuating electrode–body impedance and to triboelectric potentials from friction and separation. Transverse motion changes the coupling distance; lateral sliding generates triboelectricity — [Khalili et al. 2024, Med Biol Eng Comput review](https://pmc.ncbi.nlm.nih.gov/articles/PMC11568998/)
- The skin's own epidermal potential changes with lateral or rotational stretch and with vertical force, independently of impedance — [Khalili et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11568998/)
- During twisting, shirt fabric traction made electrodes "float" or deform, causing baseline shifts. EMG from trunk muscles also appeared — [Tsukada et al. 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6556171/)
- Artifact amplitude was linear with small electrode displacements and disproportionately larger for big ones. The artifact and the induced impedance change had the same frequency content as the motion — [Cömert & Hyttinen 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4432977/)

**Mitigation: mechanical**
- A support structure that spreads force and movement *beyond* the electrical contact area (skin-stabilising padding) reduced artifact compared with supports the same size as the electrode — [Cömert & Hyttinen 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4432977/)
- Compression bands and skin moisturising/humidification are among the mitigation strategies in the textile ECG literature — [Schuch et al. 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC12954708/)
- Humidified Ag/Ti electrodes stayed artifact-free even during large movements without sweating; the vapour prevents friction artifacts — [Weder et al. 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4327101/)
- Gel held in porous PEDOT:PSS/PDMS sponges acts as a buffer that mitigates motion artifact. These sponge electrodes had contact impedance 6.7× lower than Ag/AgCl — [Lo et al. 2022, ACS Nano](https://pmc.ncbi.nlm.nih.gov/articles/PMC9413418/)
- Microneedle arrays reduce movement artifacts compared with Ag/AgCl during dynamic behaviour — [Satti et al. 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7570911/)

**Mitigation: active electrodes**
- A unity-gain buffer at the electrode converts the dry electrode's high source impedance to low output impedance. This reduces 50 Hz pickup and cable-movement disturbance — [Chen et al. 2014](https://pmc.ncbi.nlm.nih.gov/articles/PMC4299086/)
- The low output impedance of active electrodes mitigates cable motion artifacts — [Xu et al. 2017, IEEE RBME (abstract)](https://pubmed.ncbi.nlm.nih.gov/28113349/)

**Mitigation: adaptive filtering with a reference signal**
- Impedance pneumography measured on the *same* electrode pair as the ECG correlated with motion artifact (|r| > 0.6 across 5 body motions). A 5 Hz low-pass IP reference fed to an RLS adaptive filter suppressed artifacts with minimal ECG distortion — [An et al. 2022, Sensors](https://pmc.ncbi.nlm.nih.gov/articles/PMC9332869/)
- An adaptive filter outperformed FIR, IIR, moving average/median, wavelet and EMD for artifact reduction, with IP as the reference — [An & Stylios 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7085712/)
- Accelerometer references have also been used, placed on the back, next to an electrode, or between electrodes. In Tong et al., accelerometers outperformed AMR sensors — [An et al. 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9332869/); [Ghaleb et al. 2018](https://pmc.ncbi.nlm.nih.gov/articles/PMC6245678/)
- IMUs on each electrode with NLMS reduced artifact in chest-movement tests, but performance varied, so the method needs scenario detection — [Beach et al. 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8450177/)
- A conductive-fabric electrode with an extra comb-shaped reference layer raised SNR by 14 dB during walking (non-contact ECG) — [Ding et al. 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC9863993/)
- Electrode–tissue impedance, measured by injecting an out-of-band AC current through the same electrodes, is described as a promising, low-power reference. However, its correlation with artifact "is not often strong and straightforward" — [Khalili et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11568998/)

**Capacitive-electrode front ends**
- Charge amplifiers are better with poor coupling (a few pF) and recover faster from triboelectric artifacts. Voltage followers are better with good coupling (hundreds of pF) — [Khalili et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11568998/)

### Inferences
- For a chest strap, the biggest practical wins are mechanical: snug compression at about 15 mmHg, a soft pad larger than the metal or textile contact, and a fixed position. Electronics come second.
- An accelerometer (already familiar from the user's wrist work) plus an impedance reference on the same electrodes is the literature-backed adaptive-filter route. The ADS1292R's built-in respiration (IP) channel maps directly onto the An et al. 2022 approach (see Q5).

### Gaps
- No study found that quantifies triboelectric vs skin-stretch contributions separately for dry *contact* electrodes on the chest.
- Few studies report artifact in µV for dry vs gel under identical motion. Most report SNR/SAR ratios.

## 4. Long-term studies: multi-day or 24 h chest recordings with dry/textile electrodes

### Takeaway
In 24 h head-to-head studies against Holter on the chest, textile/polymer garments give clean ECG for about 53–82 % of the time vs about 81–99 % for gel Holter. R-peak timing is near-identical when the signal is present, and skin irritation is much lower: 7 % vs 47 % in one study. Men in shirts do worse than women in bras because of fit. Dry metal discs were tolerated for 48 h without irritation, and humidified Ag/Ti belts gave the same signal at 72 h as at 1 h.

### Cited Findings
**YouCare garment** (Neri et al. 2024)
- Setup: 30 patients, 24 h, simultaneous 3-lead Holter. The cotton/ceramic crop top had polymer electrodes below the pectorals plus a back "right-leg" electrode — [Neri et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11129969/)
- Signal quality: garment "Good" 70 %, "Acceptable" (QRS visible) 12 %, "Not readable" 18 %. Holter: 99 % Good, 0 % Not readable — [Neri et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11129969/)
- R-wave agreement was within 8 ms for 99.4 % of beats in segments of acceptable quality — [Neri et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11129969/)
- Comfort: 22/23 rated the garment comfortable or very comfortable, vs 5/23 for Holter. Suspected causes of poor contact included sleep position and activities — [Neri et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11129969/)
- Data loss from Bluetooth was 1–10 h in 5 patients and 10–20 h in 8 patients, excluded from the quality analysis — [Neri et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11129969/)

**OMsignal garment** (Steinberg et al. 2019)
- Setup: 15 healthy adults, 24 h, with silicone-based sensors in a shirt or bra (modified V5) — [Steinberg et al. 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6468449/)
- Heart-rate agreement: 90 % of recording time was usable for beat-by-beat comparison, with mean HR difference 2 ± 5 bpm — [Steinberg et al. 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6468449/)
- Noise: median time with no or minimal noise was 69 % for the garment vs 81 % for Holter (women 78 %, men 53 %) — [Steinberg et al. 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6468449/)
- Morphology: accurate P-wave morphology in only 25 % of males — [Steinberg et al. 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6468449/)
- Skin irritation: 7 % for the garment vs 47 % for Holter electrodes (p = 0.03) — [Steinberg et al. 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6468449/)
- A separate 24 h OMshirt-vs-Holter trial reported about 60 % QRS-detection agreement and some intermittent noise in 47 % of recordings — [as summarised by Neri et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11129969/)

**Studies summarised in the scoping review** (Schuch et al. 2026)
- Yu et al. 2017: a 12-lead textile T-shirt with dry Medtex P180 electrodes and active electrodes had per-lead coverage of 20.9–56.3 %, rising to 81.9 % when leads were fused — [Schuch et al. 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC12954708/)
- Pagola et al. 2018: in 146 stroke patients, a 3-lead textile vest and a 1-lead chest band were similarly comfortable day and night. The vest gave longer compliance and analysed time, and less missed signal — [Schuch et al. 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC12954708/)
- Fukuma et al. 2019: a hitoe PEDOT:PSS T-shirt in 100 patients had AF-detection performance similar to other wearables — [Schuch et al. 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC12954708/)
- Pagola et al. 2023: a textile Holter detected paroxysmal AF in 35.37 % of 163 patients — [Schuch et al. 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC12954708/)

**Multi-day wear of dry electrodes**
- Dry stainless steel, silver, platinum, polymer and fabric discs (20 mm) were worn continuously for 48 h with no skin irritation. The only slight erythema was under the medical adhesive tape — [Joutsen et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)
- Humidified Ag/Ti embroidered chest belt: the same signal quality at 1 h and 72 h. Multi-day trials (up to 5–10 days of reservoir life) showed no skin irritation — [Weder et al. 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4327101/)
- MWCNT/PDMS electrodes: 7 days of wear with no ECG degradation and no redness — [Chi et al. 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6470748/)
- Gel electrodes are practically limited to 1–2 days because they dry out and irritate the skin — [Weder et al. 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4327101/)

**Sleep**
- Polyimide microneedle electrodes were used for 44 nights of polysomnography, more than 8 h each **[PSG incl. ECG; not a chest-strap study]** — [Li et al. 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9198145/)
- Textile vest and band were similarly comfortable day and night — [Pagola 2018 via Schuch et al. 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC12954708/)

### Inferences
- A realistic target for a well-fitted DIY dry chest strap is about 70–80 % "good" time over 24 h. Losses will cluster in men, active periods, twisting and certain sleep positions. QRS/R-R timing is reliable whenever the signal is present, but P-wave/ST morphology is much less reliable than with gel.
- A per-sample signal-quality index (lead-off/impedance plus noise) is essential so that unusable segments are flagged, not misinterpreted.

### Gaps
- Few studies give explicit QRS-detection sensitivity/PPV for dry textile chest ECG over 24 h; most give "% good" or HR agreement.
- Systematic sleep-position data for chest straps (prone or side lying) were not found.
- No study found beyond about 7 days of continuous wear with the same dry chest electrodes (except the 5–10-day reservoir claim).

## 5. Front-end implications for the ADS1292R (and active electrodes)

### Takeaway
The ADS1292R is reasonable for dry electrodes with low-to-moderate impedance: solid metal, moistened textile, or polymer of several cm² at proper pressure. Its DC input impedance is 1000 MΩ (500 MΩ with nA lead-off), with 20 pF input capacitance and 200 pA bias. That is below the >3 GΩ (up to about 7 GΩ) recommended in the literature for high-impedance porous fabric electrodes. Its ±(VREF/gain) input range (about ±400 mV at gain 6) can be stressed by the hundreds-of-mV offsets of metal dry electrodes. Electrode impedance mismatch, not chip CMRR, will limit 50 Hz rejection, so the RLD output is needed. AC lead-off and the respiration channel can double as impedance references for quality checks and adaptive filtering. Active (buffered) electrodes are recommended in the literature when impedance is high or cables are long.

### Cited Findings
**ADS1292R datasheet specs** (SBAS502C, rev. April 2020; 3 V, gain 6, 500 SPS)
- Input bias current ±200 pA at 25 °C (±1 nA over −40…+85 °C) — [TI ADS1292R datasheet](https://www.ti.com/lit/ds/symlink/ads1292r.pdf)
- Input capacitance 20 pF — [TI datasheet](https://www.ti.com/lit/ds/symlink/ads1292r.pdf)
- DC input impedance: 1000 MΩ with no lead-off source, 500 MΩ with nA lead-off current source, 100 MΩ with µA lead-off source — [TI datasheet](https://www.ti.com/lit/ds/symlink/ads1292r.pdf)
- CMRR 105 dB min / 120 dB typ at 50/60 Hz — [TI datasheet](https://www.ti.com/lit/ds/symlink/ads1292r.pdf)
- Input-referred noise 8 µVpp (gain 6, 150 Hz bandwidth); offset ±100 µV — [TI datasheet](https://www.ti.com/lit/ds/symlink/ads1292r.pdf)
- Full-scale differential input is ±VREF/gain. At 3 V with VREF 2.42 V and gain 6, this suits a differential signal of about 300 mV. For more range, use a 5 V supply with VREF 4.033 V — [TI datasheet](https://www.ti.com/lit/ds/symlink/ads1292r.pdf)
- Usable common-mode range example: at 3 V, gain 6 and 350 mV differential, 1.25 V < CM < 1.75 V — [TI datasheet](https://www.ti.com/lit/ds/symlink/ads1292r.pdf)
- Lead-off: DC current sources of 6 nA, 22 nA, 6 µA or 22 µA (±10 %), comparator accuracy ±10 mV, or external 10 MΩ pull-up/down. AC lead-off excitation runs at fDR/4 and can run *during* ECG acquisition. The datasheet notes that patient electrode impedances "decay over time" and need continuous monitoring — [TI datasheet](https://www.ti.com/lit/ds/symlink/ads1292r.pdf)
- RLD amplifier: integrated noise 1.4 µVrms (150 Hz bandwidth), GBP 100 kHz, short-circuit current 1.1 mA, internal 200 kΩ resistors matched to 0.1 % — [TI datasheet](https://www.ti.com/lit/ds/symlink/ads1292r.pdf)
- Respiration impedance channel (ADS1292R): 32/64 kHz excitation, impedance range 2–10 kΩ, noise 40 mΩpp — [TI datasheet](https://www.ti.com/lit/ds/symlink/ads1292r.pdf)
- On-chip RC EMI filter on channels 1 and 2 with about 3 MHz −3 dB bandwidth — [TI datasheet](https://www.ti.com/lit/ds/symlink/ads1292r.pdf)

**Literature requirements**
- Simulations and tests by Maji & Burke suggest an amplifier input impedance above 3 GΩ to avoid distorting ECG with dry electrodes (Rd up to 4 MΩ, Cd down to 7 nF). For fabric electrodes with Rd 7–9 MΩ and Cd 0.4–0.7 nF, the requirement extrapolates to about 7 GΩ — [Joutsen et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)
- A Biopac MP35 with 2 MΩ differential input impedance was "clearly too low", and its recordings violated the AAMI undershoot limit (100 µV) and recovery-slope limit (300 µV/s) after the R peak — [Joutsen et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)
- With electrode impedance mismatch, CMRR degrades roughly as ΔZE/ZC (electrode impedance difference over amplifier common-mode input impedance). This "may be the major CMRR-lowering factor in dry electrode recordings", and their raw data contained 50 Hz and 10 Hz common-mode peaks — [Joutsen et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)
- Low-impedance garments used a third electrode on the back as an RLD-type reference to reduce noise — [Neri et al. 2024 (YouCare)](https://pmc.ncbi.nlm.nih.gov/articles/PMC11129969/)
- Active-electrode buffering reduces 50 Hz pickup and cable-motion noise — [Chen et al. 2014](https://pmc.ncbi.nlm.nih.gov/articles/PMC4299086/); [Xu et al. 2017](https://pubmed.ncbi.nlm.nih.gov/28113349/)
- A two-wire bootstrapped active dry electrode reached 1.131 µVrms noise and 32.3 % lower input capacitance **[EEG]** — [Lee et al. 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6833060/)
- A textile 12-lead T-shirt used active electrodes with dry Medtex P180 patches — [Yu 2017 via Schuch et al. 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC12954708/)
- Same-electrode impedance pneumography as an adaptive-filter reference works for motion artifact (|r| > 0.6) — [An et al. 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9332869/)

### Inferences (own calculations from the datasheet and the papers above)
- **Bias-current offset:** 200 pA through a 9 MΩ fabric Rd gives about 1.8 mV, which is harmless. With DC lead-off at 22 nA, 22 nA × 9 MΩ is about 0.2 V per electrode, which can push the input toward the ±403 mV limit at gain 6 (2.42 V / 6). The 6 nA setting (about 54 mV) or AC lead-off is safer with dry electrodes.
- **Input impedance:** the chip's 0.5–1 GΩ DC and 20 pF (about 159 MΩ at 50 Hz) is roughly 3–15× below the 3–7 GΩ guideline for worst-case porous fabric. It is probably adequate for low-impedance solid metal or moistened electrodes of several cm². For bare dry textile, a unity-gain buffer per electrode is the conservative choice: a low-bias CMOS op-amp with a bootstrapped bias network at the electrode.
- **CMRR with imbalance:** with ΔZE = 1 MΩ and an effective common-mode input impedance of about 159 MΩ at 50 Hz, CMRR is about 44 dB, far below the chip's 120 dB. Driving RLD to the body (a third electrode, e.g. on the back or side) and keeping the two sensing electrodes identical in material, size and pressure therefore matters more than chip specifications.
- **Offset headroom:** because metal dry electrodes can show hundreds-of-mV offsets and mV/min drift, use a lower PGA gain (e.g. 3–4) or 5 V / 4.033 V VREF for headroom, with high-pass and baseline correction done digitally. AC-coupling the inputs is the alternative the TI E2E forum suggests for 2-electrode use without RLD — [TI E2E forum (search snippet)](https://e2e.ti.com/support/data-converters-group/data-converters/f/data-converters-forum/779139/ads1292-using-the-ads1292-without-rld-electrode)
- **Impedance references:** the ADS1292R's continuous AC lead-off at fDR/4 and its 32/64 kHz respiration channel provide built-in electrode-impedance references. These can feed an adaptive motion-artifact filter (An et al. 2022 approach) and a per-segment signal-quality flag without extra hardware.

### Gaps
- No published peer-reviewed design pairing the ADS1292R or ADS1293 specifically with dry/textile chest electrodes was found. A targeted search returned only generic textile-garment papers. ADS1293 was not covered.
- No TI application note specifically on dry-electrode interfacing was retrieved in this round. The Firecrawl scrape of ti.com failed for lack of credits; the datasheet PDF was obtained via WebFetch and parsed locally.

## 6. Safety of skin-contact materials for continuous wear (copper, nickel, silver, aluminium, stainless steel, conductive silicone; allergy and irritation)

### Takeaway
The main allergy risks in wearable ECG come from adhesive (meth)acrylates, which a gel-free strap avoids, and from nickel. Nickel sensitisation affects about 8–18 % of Europeans. Low-sulphur austenitic stainless steels (304/316L) release very little nickel in sweat and did not elicit reactions in nickel-allergic patients in older studies. Bare silver can leach Ag⁺; titanium passivation or encapsulation reduces this. Copper and nickel-plated parts should not touch skin. No good human data were found for aluminium or copper electrodes, or on argyria from silver textiles.

### Cited Findings
**Adhesives and acrylates**
- (Meth)acrylates or acrylic acid have been the culprit allergens in allergic contact dermatitis from ECG electrodes — [van Amerongen et al. 2019, Contact Dermatitis](https://pmc.ncbi.nlm.nih.gov/articles/PMC6899871/)
- Acrylates, methacrylates and colophonium are the most common allergens of wearable adhesive health devices. Isobornyl acrylate is the main culprit for glucose sensors — [Khatsenko et al. 2020 (abstract)](https://pubmed.ncbi.nlm.nih.gov/32209871/)
- Epoxy resin, colophonium and nickel were also identified. Occlusion and skin maceration contribute to lesions — [Cichoń et al. 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10341568/)
- Personal electronic devices commonly cause allergic contact dermatitis via (meth)acrylates, metals and rubber — [Hussain et al. 2025, Cutis (abstract)](https://pubmed.ncbi.nlm.nih.gov/41056118/)

**Irritation in practice**
- Holter electrodes irritated 47 % of subjects vs 7 % for silicone-based garment sensors over 24 h — [Steinberg et al. 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6468449/)
- No irritation from stainless steel, silver, platinum, carbon-polymer or silver fabric over 48 h; only the tape caused slight erythema. The authors caution about sensitive skin, prior sensitisation, large areas and longer exposure — [Joutsen et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)

**Nickel prevalence**
- In the EDEN general-population study, nickel sensitisation ranged from 8.3 % (Sweden) to 18.5 % (Portugal) — [EDEN study, PMC6001707 (via search summary)](https://pmc.ncbi.nlm.nih.gov/articles/PMC6001707/)
- EU studies from 2005–2016 put nickel allergy at 8–18 % of the general population. Among women aged 18–35 it fell after the EU Nickel Directive, from 19.8 % to 11.4 % — [Ahlström et al. (via search summary)](https://researchprofiles.ku.dk/en/publications/prevalence-of-nickel-allergy-in-europe-following-the-eu-nickel-di/)
- These two figures came from search-engine summaries, not full-text reads.

**Stainless steel**
- Low-sulphur grades (AISI 304, 316L, 430) released <0.03 µg Ni/cm²/week in acid artificial sweat and caused no reactions in sensitised patients. High-sulphur 303 should be avoided (14 % reacted vs 96 % to nickel-plated samples) — [Haudrechy et al. 1997 (PubMed)](https://pubmed.ncbi.nlm.nih.gov/9330816); [1994 study (QxMD)](https://read.qxmd.com/read/7842681/nickel-release-from-nickel-plated-metals-and-stainless-steels)
- These are small 1990s studies. Surface finish and electroplating (loss of the passivation layer) can raise nickel release — [search summary of EN 1811 work](https://www.mdpi.com/1996-1944/13/18/4187/htm)

**Silver**
- Non-encapsulated printed silver sensors leached 607.31 ppb Ag⁺. Silver ink reduced cell viability below 50 % above 2 mg/mL, while carbon ink had negligible effect. Encapsulation improved biocompatibility 2.5-fold **[in vitro]** — [Bhushan et al. 2022, Sci Rep](https://pmc.ncbi.nlm.nih.gov/articles/PMC9232592/)
- Pure silver in a low-humidity environment can locally create cytotoxic Ag⁺ concentrations. A 2 nm TiO₂ passivation layer cut silver-ion release about 100-fold and passed ISO 10993-5 cytotoxicity — [Weder et al. 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4327101/)
- Requirements listed for long-term electrodes: ISO 10993-10 (sensitisation/irritation) and ISO 10993-5 (cytotoxicity) — [Weder et al. 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4327101/)

**Conductive polymers and elastomers**
- Some conductive-polymer chest-belt electrodes contain "monomers and isocyanates" and, in the authors' view, should not be worn for long periods. This is an opinion from a competing-technology paper and should be treated with caution — [Weder et al. 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4327101/)
- MWCNT/PDMS caused no redness or swelling over 7 days — [Chi et al. 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6470748/)

**Copper**
- Patent background sections state that readily ionising copper can cause skin allergy in some users. These are not clinical data — [US patent background (Shin-Etsu bio-electrode family)](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/10726967)

### Inferences
- Safest DIY skin-contact choices from this evidence: low-sulphur 316L (or 304) stainless steel with an intact passivated surface (no nickel plating); titanium or Ti-passivated silver; Ag/AgCl; medical-grade carbon-filled silicone; or PEDOT/silver textiles with encapsulated edges. Avoid bare copper PCB pads, ENIG/nickel-plated contacts, 303 stainless steel and adhesive tapes on the skin.
- Moving the electrode position slightly from day to day and allowing skin breaks are common-sense measures. They are not tested in the retrieved sources.

### Gaps
- No human data found for aluminium electrodes (only "anodised Al" in a motion-artifact comparison) or for copper as a skin-contact ECG electrode.
- Argyria risk from long-term silver-textile skin contact was not addressed by any retrieved source.
- Long-term (weeks to months) irritation data for dry chest electrodes worn 24/7 were not found; studies stop at 24 h to 7 days.
