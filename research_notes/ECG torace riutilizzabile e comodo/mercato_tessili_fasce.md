# Commercial reusable (no-consumable) torso ECG garments and chest bands — market inventory, specs, validation, failures, design tricks (state as of 2026-12-04)

Research note for the report writer. Sources: FDA 510(k) letters/summaries (read in full where marked), manufacturer pages, PMC/arXiv papers (read in full where marked), trade press. Firecrawl credits ran out mid-research; the rest was done with WebSearch/WebFetch, and some facts come only from search-result summaries (flagged "per search summary"). Nothing about the user was used in any query.

---

## 1. Which products exist (and which died)? Medical-grade vs consumer

### Takeaway
About fifteen product families record ECG from the torso through reusable dry or textile electrodes. Only a few are medical-cleared and still sold in Dec 2026: Hexoskin Medical System (FDA, Nov 2025), Nuubo Smart (FDA 2023 / CE), Nanowear SimpleSense (FDA), Chronolife Keesense (CE IIa), Myant SKIIN (Health Canada), Frontier X Plus (FDA, Rx strap), Movesense MD (CE MDR IIa) and Zephyr BioHarness (FDA). OMsignal is dead (2019). Qardio's company and cloud collapsed in 2025, which in practice killed QardioCore. Athos was EMG-based (not ECG) and is a cautionary tale about price.

### Cited Findings

**Status table (medical = cleared or certified somewhere; consumer = sports/wellness)**

| Product | Form factor | Regulatory status | Market status Dec 2026 |
|---|---|---|---|
| Hexoskin Medical System (Carré Technologies, Montreal) | Shirt with textile electrodes + recorder | FDA 510(k) K243981, cleared 18 Nov 2025, product code DXH, Rx — [FDA summary](https://www.accessdata.fda.gov/cdrh_docs/pdf24/K243981.pdf); [innolitics](https://fda.innolitics.com/device/K243981) | Sold; consumer "Hexoskin Pro" kits also sold — [Hexoskin](https://hexoskin.com/blogs/news/a-breakthrough-in-remote-care-hexoskin-medical-system-receives-fda-510k-clearance-for-long-term-ecg-and-respiratory-monitoring) |
| Nuubo Smart / Nuubo System (Smart Solutions Technologies SL, Madrid) | Textile chest band "Nuubo30" + recorder | FDA K231620 (1 Aug 2023), predicate K173461; Class II, Rx — [FDA letter+summary](https://www.accessdata.fda.gov/cdrh_docs/pdf23/K231620.pdf) | Marketed for mid/long-term monitoring — [Nuubo](https://www.nuubo.com/en-us) |
| Nanowear SimpleSense / SimpleSENSE (Brooklyn, NY) | Cloth-based "undergarment" (vest/belt) with nanosensors | Several FDA 510(k)s: SimpliECG (earlier undergarment clearance) — [MobiHealthNews](https://www.mobihealthnews.com/news/nanowear-gets-fda-clearance-cardiac-monitoring-clothing); SimpleSENSE K201669 (cited as predicate in Hexoskin summary — [FDA](https://www.accessdata.fda.gov/cdrh_docs/pdf24/K243981.pdf)); platform K212160 — [FDA db](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K212160); SimpleSense-BP K232053 (Jan 2024, "fourth FDA 510(k)") — [Nanowear](https://www.nanowearinc.com/releasejan2024) | Marketed in US hospital-at-home / RPM |
| Chronolife Keesense (France) | Machine-washable T-shirt, electronics integrated | CE Class IIa under old directive (2020) — [BioWorld](https://www.bioworld.com/articles/434753-chronolife-scores-win-in-europe-with-keesense-remote-health-monitoring-platform); v2 "undergoing certification" under MDR 2017/745 (Nov 2023 note) — [Chronolife](https://chronolife.net/products/keesense/). Expected FDA clearance "by 2021" — [Servier PR](https://servier.com/wp-content/uploads/2022/10/PR_Servier-Chronolife.pdf); no FDA clearance found | RPM service in France/EU |
| Myant SKIIN (Toronto) | Knitted textile chest bands + pod | Health Canada Class II (licence 106352); platform licence 109776 — [Myant Health](https://myanthealth.com/connected-care/); first HC clearance July 2021, FDA "pending" then — [Textile World](https://www.textileworld.com/textile-world/nonwovens-technical-textiles/2021/07/myants-skiin-connected-underwear-family-of-products-receives-health-canada-clearance-to-revolutionize-healthcare/) | Sold in Canada (CAD 499.99); no FDA clearance found |
| Fourth Frontier X2 / X Plus (India/US) | Chest strap + pod | X Plus: FDA K240794, letter 8 Nov 2024, single-channel ambulatory ECG with analysis, Rx — [FDA db](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K240794); [PR Newswire](https://prnewswire.com/news-releases/revolutionizing-heart-health-frontier-x-plus-gains-fda-clearance-302303935.html). X2 = consumer | Both sold |
| Movesense MD (Movesense/Amer Sports spin-off, Finland) | 9.4 g pod on snap chest strap | CE Class IIa under EU MDR 2017/745, ISO 13485; no FDA mention — [Movesense](https://www.movesense.com/movesense-md-wearable-ecg-sensor/) | Sold, also white-label |
| Zephyr BioHarness 3 (Medtronic/Zephyr) | Chest strap with module | FDA K113045 — [innolitics](https://fda.innolitics.com/device/K113045) | Research/military/first-responder use |
| HealthWatch Master Caution (Israel/US) | Textile "12/15-lead" T-shirt with dry electrodes | FDA K142476 (Class II, DXH) for the device that conditions the ECG from 10 electrodes for 12-lead — [innolitics](https://fda.innolitics.com/device/K142476); [PRWeb](https://www.prweb.com/releases/healthwatch_mastercaution_device_receives_fda_clearance_for_12_lead_ecg_and_vital_sign_telemonitoring/prweb12919675.htm). Garment class reported inconsistently (Class I per [MobiHealthNews](https://www.mobihealthnews.com/news/healthwatch-seeks-fda-clearance-its-12-lead-ecg-tshirt) vs Class II per press) | Current availability not verified |
| BioSerenity Cardioskin (France) | 12-lead T-shirt, 13 silver-yarn electrodes | FDA K173248 (reference device in Hexoskin summary) — [FDA](https://www.accessdata.fda.gov/cdrh_docs/pdf24/K243981.pdf) | Current availability not verified |
| hitoe Garment ECG (Toray, Japan) | Shirt with PEDOT:PSS textile electrodes + EV-301 recorder | Used clinically in Japan in a 2023 RCT — [Machino 2023, PLoS One](https://pmc.ncbi.nlm.nih.gov/articles/PMC9955627/) | Japan |
| YouCare (AccYouRate, L'Aquila, Italy) | Crop-top / chest-belt garment, polymer electrodes | Research use; regulatory status not found — [PMC11129969](https://pmc.ncbi.nlm.nih.gov/articles/PMC11129969) | Not verified |
| Smartex WWS (Pisa area, Italy) | T-shirt, 2 woven electrodes, 1-lead ECG + respiration | Research equipment, from the EU WEALTHY project — [PoliMi](https://www.deib.polimi.it/eng/equipment/details/176); [CinC 2005](https://www.cinc.org/old/Proceedings/2005/pdf/0615.pdf) | Commercial status not verified |
| Polar H10 | Textile chest strap | Consumer | Sold — [Polar](https://www.polar.com/us-en/sensors/h10-heart-rate-sensor) |
| Polar Team Pro Shirt | Shirt with textile electrodes + Team Pro sensor | Consumer/team sport | Shown "sold out", no discontinuation notice found (per search summary) — [Polar support](https://support.polar.com/en/polar-team-pro-shirt) |
| Garmin HRM-Fit | Pod that clips onto a sports bra (no strap) | Consumer | Sold since CES 2024 — [Tom's Guide](https://www.tomsguide.com/news/garmins-new-hrm-fit-heart-rate-monitor-for-women-has-already-stolen-ces-2024-for-me) |
| QardioCore | "Patchless" chest strap, 3-channel | CE Aug 2017; FDA 510(k) K201644 (Feb 2021) — [FDA](https://www.accessdata.fda.gov/cdrh_docs/pdf20/K201644.pdf); [Wikipedia](https://en.wikipedia.org/wiki/Qardio) | **Effectively dead in 2025**: Qardio cloud/app stopped working, Dutch subsidiary bankrupt, qardio.com domain sold 2 Nov 2025 (see Q4) |
| OMsignal (OMbra, Ralph Lauren PoloTech shirt) | Bra/shirt with textile electrodes | Consumer | **Out of business** in 2019 (date conflict: Feb 2019 per [MobiHealthNews](https://www.mobihealthnews.com/news/early-smart-clothing-firm-omsignal-out-business) vs Dec 2019 per [CB Insights](https://www.cbinsights.com/company/omsignal)) |
| Athos | EMG (muscle) garments + "core" pod | Consumer/sport | Website still live — [Athos](https://www.liveathos.com/). Strictly EMG, not an ECG product — [Smart Clothing Lab](https://smartclothinglab.com/brands/athos-apparel/) |

- The 2020 smart-shirt scoping review found 16 shirt types validated in the literature. Only 3 were commercially available, including Hexoskin — [Khundaqji 2020, JMIR / Bond Univ.](https://research.bond.edu.au/files/36266349/Smart_Shirts_for_Monitoring_Physiological_Parameters.pdf)

### Inferences
- Truly consumable-free and medical-grade options are rare. Nuubo ships an "ECG conductive cream" in the box, and each textile is rated for 30 days (see Q2). Cardioskin uses hydrogel pads (see Q2). Hexoskin, Keesense, SKIIN, hitoe, Polar H10 and Movesense are dry-textile designs, although straps still wear out (Movesense says replace its strap every 100 h of use).
- The medical-grade garment field is consolidating around RPM and clinical-trial business models (Hexoskin, Nanowear, Myant, Chronolife) rather than retail. Retail consumer ECG garments (OMsignal) have failed.

### Gaps
- Wahoo TICKR, Sensoria, HeartIn (Brazil) and Xsensio were not researched before the credits ran out. Xsensio is a sweat/biochemical sensing company, so it is likely not an ECG garment (unverified). Wahoo and Garmin HRM straps are believed to output HR/RR only, not raw ECG (unverified; no source fetched).
- Current commercial availability of HealthWatch, Cardioskin, Smartex WWS and YouCare was not confirmed.

---

## 2. Per-product facts: electrodes, leads, attachment, battery, washing, price, regulatory, raw ECG vs HR, real-time link

### Takeaway
Two groups emerge. FDA-cleared garments (Hexoskin HMS, SimpleSENSE, Nuubo Smart) are explicitly **not for real-time monitoring**: they record and upload later. Consumer straps and pods (Polar H10, Movesense, Frontier X2, consumer Hexoskin, Zephyr) do stream raw ECG over BLE. For 24/7 streaming on a coin cell, Movesense (about 7 days of ECG streaming at 256 Hz) is the standout. Rechargeable pods sit at about 24–30 h (Frontier X2, Hexoskin, QardioCore).

### Cited Findings

**Hexoskin (medical HMS and consumer Pro)**
- HMS indication: 3 leads of ECG, HR, respiratory rate (RIP) and activity, at home or in a facility, Rx. "The device does not produce alarms and is not intended for active patient monitoring (real-time)." Not for use with a pacemaker — [FDA K243981 summary](https://www.accessdata.fda.gov/cdrh_docs/pdf24/K243981.pdf) (read in full)
- HMS ECG sensor: **silver-coated nylon** textile electrodes, 3-lead. HR range 30–220 bpm, ±5 bpm. Li-ion rechargeable battery. Non-removable microSD. "Bluetooth will be used only for software maintenance; data transfer is achieved via USB" — [FDA K243981](https://www.accessdata.fda.gov/cdrh_docs/pdf24/K243981.pdf)
- HMS predicate: Nanowear SimpleSENSE K201669 (2 leads, "intended to be used by patients at rest and not performing any activities or movements", also not real-time). Reference device: Cardioskin K173248 ("textile-based ECG electrode made of silver yarns") — [FDA K243981](https://www.accessdata.fda.gov/cdrh_docs/pdf24/K243981.pdf)
- Consumer prices: Hexoskin Pro kit (shirt + recorder) USD 899; Pro shirt alone USD 249 (men's and women's versions) — [Hexoskin shop listing on blog page](https://hexoskin.com/blogs/news/a-breakthrough-in-remote-care-hexoskin-medical-system-receives-fda-510k-clearance-for-long-term-ecg-and-respiratory-monitoring)
- Consumer battery: "Hexoskin Smart Device battery life is 30 hours; Classic device 12 hours" — [Hexoskin user guide 2019 (Univ. Arizona copy), per search summary](https://sensorlab.arizona.edu/sites/default/files/2022-06/Hexoskin_Userguide_09-05-2019.pdf)
- Older "Hexoskin X" spec (2014 prototype sheet): 3-lead ECG at 256 Hz, 6.5 µV resolution. On-board quality channels (disconnection, 50/60 Hz noise, saturation, movement artifact, RR reliability). Li-ion 1000 mAh, ~24 h autonomy, ~140 h recording memory (1 GB). Device <100 g, garment <90 g. "Sensors are washable using normal washing machines". iOS app for real-time monitoring — [Hexoskin X spec PDF](https://cdn.shopify.com/s/files/1/0284/7802/files/Hexoskin_Model_X-_Product_Specifications.pdf?11199) (text extracted; dated 2014)

**Nuubo (nECG textile)**
- Nuubo Smart: Nuubo30 wearable box = one textile unit + **"ECG conductive cream"** + instructions + **washing bag**. "Each textile can be used for 30 days." NuuboREC recorder records **2 ECG leads** continuously up to 30 days, plus a 3-axis accelerometer, to microSD. A home dock (a locked smartphone) charges the recorder and uploads via cellular "when the patient recharges the device". Arrhythmia detection runs at the end of each day. "No real time alarms or events" — [FDA K231620](https://www.accessdata.fda.gov/cdrh_docs/pdf23/K231620.pdf) (read in full)
- Electrode type "Textile electrode"; textile-vs-wet Ag/AgCl equivalence was established in the earlier Nuubo System 510(k) (K173461/K173561). Algorithm QRS sensitivity/PPV >99% on MIT-BIH, >97% on AHA database — [FDA K231620](https://www.accessdata.fda.gov/cdrh_docs/pdf23/K231620.pdf)

**Nanowear SimpleSense**
- "Cloth-based" undergarment, "gender-neutral and size adjustable". Claims >100 million data points per patient per day. Class II 510(k) announced 11 Nov 2020 (2nd clearance) — [MedTech Innovator](https://medtechinnovator.org/cohortnews/nanowear-receives-fda-510k-clearance-for-simplesense-a-cloth-based-wearable-remote-diagnostic-monitoring-platform)
- Markets "85+ biomarkers", including multi-channel ECG, and claims to replace stethoscope, Holter, BP line and spirometer — [Nanowear Jan 2024](https://www.nanowearinc.com/releasejan2024). FDA-cleared indication (K201669): 2-lead ECG, at rest only, not real-time — [FDA K243981 predicate table](https://www.accessdata.fda.gov/cdrh_docs/pdf24/K243981.pdf)

**Chronolife Keesense**
- T-shirt measuring ECG, thoracic impedance, temperature, thoracic + abdominal respiration and activity. "Machine washable just as an everyday t-shirt – without the need to remove any electronic component." Bluetooth to a smartphone app, then to a web platform. The patient sees only step count. Raw data plus pre-processed indicators go to RPM partners — [Chronolife](https://chronolife.net/products/keesense/)
- Electrode material, lead count, battery life and wash-cycle rating: **not published** (the public user-notice page says the information will be available after MDR CE marking) — [Chronolife notice](https://chronolife.net/keesense/usernotice2.html)

**Myant SKIIN**
- "Medical-grade ECG knitted into soft textile chest bands." Each kit has **two textile chest bands**, the SKIIN Pod, a charger and a **washing bag**. CAD 499.99, with optional doctor-ordered 14-day Holter screening — [Myant Health](https://myanthealth.com/connected-care/)
- SKIIN 2 (CES Innovation Awards honoree page): "medical-grade 3D textile wearable" with continuous 3-lead ECG, respiration, temperature and motion — [CES](https://www.ces.tech/ces-innovation-awards/2027/myant-skiin-2/) (per search summary)
- Ongoing 14-day chest-band ECG study (sponsor Myant Medical Corp.) — [NCT06870175](https://clinicaltrials.gov/study/NCT06870175)

**QardioCore**
- Spec: 3 ECG channels, 600 sps, 16-bit, 0.05–40 Hz. Continuous recording. Li-ion "continual working time up to a day". IP65. 130 g. Module 193×102×10 mm on a strap. Chest sizes Regular 70–109 cm, XL 106–152 cm. BLE 5.0. Later "Livestream ECG" to clinicians with 3-lead full disclosure. "No skin preparation, wires, gels or patches" — [Qardio page (archived 2024)](https://www.qardio.com/qardiomd-qardiocore-ecg/)
- FDA K201644 describes a QardioCore sensor plus a **chest strap** — [FDA](https://www.accessdata.fda.gov/cdrh_docs/pdf20/K201644.pdf) (search snippet). It is "patchless", not strapless.

**Fourth Frontier X2 / X Plus**
- X2: "24 hours of ECG, recharges in 45 minutes". Live ECG link sharing. PDF export of 3-hour or long ECG strips. Price confusion (RRP USD/GBP 579, also USD 428 listed). Cons include "fit challenges for some body types", manual start, micro-USB, IP67 — [the5krunner review](https://the5krunner.com/2024/01/25/fourth-frontier-x2-review-discount/)
- X Plus: single-lead ECG approximating V5. Company claims AF sensitivity 98.1% / specificity 97.9% vs 12-lead in 832 patients (manufacturer data) — [the5krunner specs](https://the5krunner.com/specs/fourth-frontier/x-plus/); [PR Newswire](https://prnewswire.com/news-releases/revolutionizing-heart-health-frontier-x-plus-gains-fda-clearance-302303935.html) (per search summary)

**Movesense MD / Flash**
- MD: 1-channel ECG plus HR/RR, 9-axis IMU, BLE, user-replaceable **CR2025** coin cell, 9.4 g, CE MDR Class IIa, edge computing for custom algorithms — [Movesense](https://www.movesense.com/movesense-md-wearable-ecg-sensor/)
- Battery: about **7 days of continuous ECG streaming at 256 Hz**; ~400 h HR-only — [Movesense FAQ](https://www.movesense.com/faq/); [Movesense care](https://www.movesense.com/care/). Flash sensor: ~300 h at 125 Hz and ~200 h at 256 Hz (firmware 2.1.5) — [Flash spec sheet](https://www.movesense.com/wp-content/uploads/2023/10/Movesense-Flash-Sensor-Spec-Sheet-2023-10.pdf) (per search summary)
- **The chest strap is a consumable: replace every 100 h of use** or when performance drops — [Movesense care](https://www.movesense.com/care/) (per search summary). Strap size S fits 56–82 cm chest — [Movesense shop](https://www.movesense.com/shop/)

**Polar H10 (strap) and Polar Team Pro Shirt**
- H10: CR2025 coin cell, ~400 h — [Polar](https://www.polar.com/us-en/sensors/h10-heart-rate-sensor)
- SDK online streaming: HR + RR (1 Hz), **raw ECG at 130 Hz in µV**, accelerometer at 25–200 Hz. Offline recording is HR-only, one recording at a time — [Polar BLE SDK, PolarH10.md](https://github.com/polarofficial/polar-ble-sdk/blob/master/documentation/products/PolarH10.md)
- A developer notes the H10 ECG "doesn't really resemble an actual ECG" (non-standard lead) but is still workable — [polar-ble-sdk issue #251](https://github.com/polarofficial/polar-ble-sdk/issues/251)
- Team Pro Shirt: shirt must "fit fairly tight" so the electrodes stay on the skin, otherwise HR may not be detected. Do not bend the electrode areas when washing — [Polar support](https://support.polar.com/en/polar-team-pro-shirt); [Polar washing](https://support.polar.com/uk-en/washing-and-maintenance-instructions) (per search summary)

**Garmin HRM-Fit**
- Clips to a medium/high-support sports bra (no strap). Longline, front-zip and light-support bras are not recommended. CR2032, up to 1 year. USD 149.99 at launch — [Tom's Guide](https://www.tomsguide.com/news/garmins-new-hrm-fit-heart-rate-monitor-for-women-has-already-stolen-ces-2024-for-me); [Lowe's listing](https://www.lowes.com/pd/-/5015684139); [road.cc review](https://road.cc/content/review/garmin-hrm-fit-311727) (per search summary)
- Unpadded low-impact bras made the unit gape. The reviewer advises clipping it on after the bra is already on — [road.cc](https://road.cc/content/review/garmin-hrm-fit-311727) (per search summary)

**Zephyr BioHarness 3**
- FDA K113045. Stores >140 h of ECG. Transfer via USB or **real-time Bluetooth**. Rechargeable battery — [innolitics K113045](https://fda.innolitics.com/device/K113045) (per search summary)
- A manufacturer datasheet excerpt lists ECG sampling of 1000 Hz, but the extraction was garbled. Unverified — [MedicalExpo datasheet](https://pdf.medicalexpo.com/pdf/zephyr/zephyr-bioharness/83995-97427-_4.html)

**HealthWatch Master Caution**
- Dry textile electrodes detect "true 3-to-15 lead ECG at rest and in motion" (company claim). The cleared device connects to 10 standard electrodes for 12-lead acquisition and transmits over Bluetooth — [PRWeb 2015](https://www.prweb.com/releases/healthwatch_mastercaution_device_receives_fda_clearance_for_12_lead_ecg_and_vital_sign_telemonitoring/prweb12919675.htm); [innolitics K142476](https://fda.innolitics.com/device/K142476); [NCT01913561](https://clinicaltrials.gov/study/NCT01913561) (per search summary)

**Cardioskin (BioSerenity)**
- 13 **silver-yarn** textile electrodes with **hydrogel pads that release water vapour to moisten the skin**. 12 leads recorded (posterior leads disabled), battery, wireless recorder — [Fouassier 2019, PMC7050501](https://pmc.ncbi.nlm.nih.gov/articles/PMC7050501) (read)

**hitoe (Toray)**
- **PEDOT:PSS** conductive polymer impregnated in a polyester nanofiber textile, sewn into stretch fabric. EV-301 recorder. Not waterproof, so it is removed for bathing. Washable — [Machino 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC9955627/) (read)

**YouCare (AccYouRate, Italy)**
- 3 **polymer-based** electrodes: two below the pectorals near the diaphragm, and a **right-leg reference on the back of the belt** to reduce noise. 1 lead at 246 Hz. Cotton/ceramic crop-top. Sex-specific designs with custom sizing. Bluetooth to phone — [PMC11129969](https://pmc.ncbi.nlm.nih.gov/articles/PMC11129969) (read)

**Smartex WWS**
- Two woven fabric electrodes giving 1-lead ECG, plus a respiration sensor and accelerometer — [PoliMi equipment page](https://www.deib.polimi.it/eng/equipment/details/176) (per search summary)

### Inferences
- **Real-time remote monitoring and medical clearance rarely coincide in garments.** All three FDA-cleared textile systems checked (Hexoskin HMS, SimpleSENSE, Nuubo Smart) are explicitly labelled not for real-time monitoring. That looks like a regulatory choice (avoiding alarm/telemetry claims), not a technical limit: the consumer Hexoskin, QardioCore Livestream, Zephyr and Keesense all transmit over BLE.
- For a DIY 24/7 streaming target, published battery numbers bracket the design space: coin-cell single-lead BLE streaming ≈ 7 days at 256 Hz (Movesense), against ~1 day for 3-channel rechargeable devices (QardioCore, Frontier X2, Hexoskin Classic) and ~30 h for the Hexoskin Smart device.
- "Two bands per kit plus a washing bag" (SKIIN, Nuubo) is the industry pattern for 24/7 wear with washing: one garment worn while the other is washed and dried.

### Gaps
- Wash-cycle ratings and garment lifetimes are almost never published. Only Nuubo ("30 days per textile") and Movesense ("strap 100 h") give numbers. Hexoskin, Keesense and SKIIN publish none that I found.
- Electrode materials for Keesense and SKIIN (silver yarn vs carbon vs polymer) were not found in public sources.
- Exact Polar H10 lead geometry and ECG resolution, the Garmin/Wahoo raw-ECG absence, and the BioHarness sampling rate were not confirmed from primary docs.
- I found no published 2026 retail price for Nuubo, Keesense, SimpleSense or HMS (RPM/Rx business models).

---

## 3. Published validation: % analysable time, quality vs Holter / Ag/AgCl, sleep vs activity, multi-day wear

### Takeaway
At rest, textile/dry garments match Holter quality. Over multi-day wear they lose roughly 10–20% of time: hitoe 82.4% acquisition over 2 weeks; YouCare 82% good-or-acceptable over 24 h vs 100% Holter; OMsignal 84% vs 93% expert rating. Losses come mainly from removal (bathing), electrode shift with movement, and posture/sleep position. That loss is offset by far longer total monitoring and higher arrhythmia yield (hitoe found AF recurrence 18% vs 6% for 24-h Holter). Walking degrades textile baseline stability more than gel.

### Cited Findings
- **hitoe garment vs 24-h Holter, RCT crossover, 67 post-AF-ablation patients:** ECG acquisition rate 82.4% (IQR 71.1–91.0) for the garment vs 100% for Holter. Median analysable time 11.0 vs 1.0 days. AF recurrence detected in 12/67 (18%) vs 4/67 (6%), p=0.008. Five of eight asymptomatic recurrences were seen only by the garment. Data loss came from removal for bathing (not waterproof), electrode shift with movement, and MRI. Skin redness in 2 patients (3%). 79% rated it better than a prior Holter. 43% felt 2 weeks was fine — [Machino et al. 2023, PLoS One](https://pmc.ncbi.nlm.nih.gov/articles/PMC9955627/) (read)
- **YouCare garment vs SEER 1000 Holter, 30 ambulatory patients, 24 h simultaneous:** YouCare 70% "good", 12% "acceptable", 18% "not readable" vs Holter 99/1/0%. Bluetooth disconnections caused additional, separate data loss. R-wave timing agreed within 8 ms in 99.4% of beats. Causes of poor signal: intermittent electrode-skin contact loss ("usability vs comfort trade-off"), activities, sleep positions, interference from the co-worn Holter cables. Comfort: 22/23 responders rated YouCare comfortable or very comfortable vs 5/23 for Holter — [PMC11129969 (2024)](https://pmc.ncbi.nlm.nih.gov/articles/PMC11129969) (read)
- **OMsignal garment vs 3-lead Holter, 15 healthy, 24 h:** blinded electrophysiologists rated signal quality 84% vs 93% (p=0.06, not significant). Mean HR difference 2.5 bpm. One author was an OMsignal employee — [Steinberg et al. 2019, Biosensors](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6468449/) (per search summary)
- **Cardioskin 12-lead T-shirt vs 12-lead Holter, 30 healthy, 3 min per posture:** at rest, rhythm identifiable in 100% and isoelectric line stable in 99.9% (T-shirt) vs 96.7% (Holter). Walking: rhythm identifiable 46.7% vs 53.3% (ns). Stable isoelectric line 6.7% vs 36.7% (p=0.01, textile worse). R-peaks detectable 86.7% vs 83.3%. No skin irritation — [Fouassier 2019, PMC7050501](https://pmc.ncbi.nlm.nih.gov/articles/PMC7050501) (read)
- **Hexoskin HMS FDA clinical study:** 52 adults (29 F/23 M, mean age 54.7, BMI 29.1) with suspected or known arrhythmia wore HMS plus a reference Holter for 5-minute and 24-hour sessions. The summary reports "agreement" for ECG intervals and HR but gives **no % analysable figure** — [FDA K243981](https://www.accessdata.fda.gov/cdrh_docs/pdf24/K243981.pdf) (read)
- **Hexoskin in children with heart disease:** 31/36 Hexoskin ECG recordings correctly classified (5 unclassifiable). Good HR accuracy and higher comfort than the reference — [Hardon et al. 2025, JMIR](https://www.sciencedirect.com/org/science/article/pii/S2561326X25006699); [PubMed 41027030](https://pubmed.ncbi.nlm.nih.gov/41027030/) (abstract snippet)
- **Hexoskin walking validation:** valid and reliable HR/RR/minute ventilation during walking — [Montes 2018, PMC6179424](https://pmc.ncbi.nlm.nih.gov/articles/PMC6179424/) (snippet); Waterloo study "low variability, good agreement" — [Hexoskin blog](https://hexoskin.com/blogs/news/40169987-university-of-waterloo-study-validates-accuracy-of-hexoskin-smart-shirt) (vendor)
- **Nuubo multi-day studies (vendor summary):** CRYPTO-AF (Pagola 2017/2018), post-cryptogenic stroke, 30 days total: AF detected in 21.9%, comfort 4.2/5, >90% completed the expected wear time. Locati 2017, HCN4 family, 40 people, 14 days: "ECG quality >90% of monitoring time" with full compliance. plusONE post-ablation registry, 30-day windows: 35% recurrence — [Nuubo scientific evidence page](https://www.nuubo.com/en-us/health-professionals/scientific-evidence) (vendor page; underlying numbers not independently checked)
- **Fraunhofer textile garment (silver-plated tricot + conductive silicone), 30 healthy (15 F/15 M), rest-to-running protocol:** lead II R-peak hit rate 0.95 (F and M) vs Bittium Faros (wet Ag/AgCl) 0.96–0.97. HR mean difference −0.38 bpm vs BTL Holter. 94.1% of R-peaks detected by all devices; ~2.2% missed by textile only. Lead I performed worse in women (attributed to RA/LA placement) — [arXiv 2508.21554 (2025)](https://arxiv.org/html/2508.21554v1) (read)
- **Zephyr BioHarness 3:** "strong performance during all dynamic conditions" vs 12-lead in a 20-min rest/walk protocol — [Sensors 2025, PMC12568089](https://pmc.ncbi.nlm.nih.gov/articles/PMC12568089) (per search summary). A 2018 systematic review tabulates small HR bias vs 12-lead on treadmill — [BMC Sports Sci Med Rehabil 2018](https://bmcsportsscimedrehabil.biomedcentral.com/articles/10.1186/s13102-018-0094-4/tables/5)
- **EASI-lead e-textile vest:** no significant difference in signal quality vs clinical standard (small study) — [Frontiers Cardiovasc Med 2021](https://www.frontiersin.org/articles/10.3389/fcvm.2021.806726/full) (per search summary)
- **Nanofiber textile single-lead electrodes:** usable for continuous daily-life monitoring **except during vigorous trunk movement** — [Heart Vessels 2019](https://link.springer.com/doi/10.1007/s00380-019-01347-8) (per search summary)
- **Smartex/WEALTHY shirt:** feasibility in 5 male patients vs standard equipment — [CinC 2005](https://www.cinc.org/old/Proceedings/2005/pdf/0615.pdf) (per search summary)

### Inferences
- A realistic target for a reusable chest garment is **about 80–90% analysable time over days**, against about 99–100% for gel Holter over 24 h. The gap closes in hours of good signal because the garment is worn for weeks.
- Signal loss clusters in (a) motion with electrode sliding, (b) particular sleep positions, (c) removal for showering and washing, and (d) wireless link drops. These are distinct problems with distinct fixes: grip/compression, a second electrode set, waterproofing and spare garments, and local buffering.
- Rest and sleep quality is close to gel. Walking and trunk movement hurt textile baseline stability more than gel (Cardioskin, nanofiber study).

### Gaps
- I found no independent, peer-reviewed % analysable time for Hexoskin HMS, Keesense, SKIIN or Nanowear over multi-day wear. The FDA summaries do not report it.
- I found no study separating sleep-only from activity-only analysable percentages for any garment.
- The full text of the Nuubo CRYPTO-AF and Locati papers was not read, so the vendor-reported figures are not verified.
- I found no head-to-head comparison of the textile garments against an adhesive patch (Zio-type). All comparisons are against Holter.

---

## 4. Why did some fail commercially (OMsignal, Athos, QardioCore)? Lessons

### Takeaway
None of the failures traces to "textile ECG doesn't work". OMsignal's garment matched Holter reasonably well. The failures were commercial: high price plus a separate pod, a small niche, washing durability, fit across body shapes, apparel-design inexperience, litigation, and a cloud dependency. When Qardio's servers died in 2025, working hardware became useless.

### Cited Findings
- **OMsignal:** went out of business in 2019 and sold some patents to Honeywell, which acquired the patents only — [MobiHealthNews](https://www.mobihealthnews.com/news/early-smart-clothing-firm-omsignal-out-business) (per search summary). CB Insights dates the end to Dec 2019 — [CB Insights](https://www.cbinsights.com/company/omsignal). Faced a Jan 2015 patent-infringement suit from Sarvint Technology — [Smart Clothing Lab](https://smartclothinglab.com/brands/what-happened-to-omsignal/) (snippet). "A lack of experience in clothing design hampered the company's progress" on the OMbra — [Engadget 2016](https://www.engadget.com/2016-01-04-omsignals-biometric-sports-bra-hits-stores-this-spring.html) (snippet). OMsignal and Hexoskin were former partners and later in litigation (per search summary of trade press).
- **Athos:** EMG/muscle-activity garments, not ECG — [Smart Clothing Lab](https://smartclothinglab.com/brands/athos-apparel/). 2015 coverage reported USD 99 per garment plus a USD 199 pod (per search summary of 2015 press, e.g. [NPR 2015](https://www.npr.org/sections/health-shots/2015/04/03/397108232/will-smart-clothing-amp-up-your-workout); exact outlet not individually verified). An opinion blog calls it a failure despite ~USD 50 M raised — [Kenneth Hurley blog](https://www.kennethhurley.com/blog/the-failure-of-athos-wearable-technology) (opinion, low reliability). The website is still online — [Athos](https://www.liveathos.com/).
- **QardioCore / Qardio:** CE 2017, FDA 2021, pivot to professional RPM under a new CEO in 2021 — [Wikipedia](https://en.wikipedia.org/wiki/Qardio) (partly "citation needed"). In 2025 the devices "began to lose functionality as access to the software and services that supported them was lost". A trustee report says Qardio Netherlands B.V. filed for bankruptcy after funding from Qardio Inc. stopped, amid declining sales and competition — [longform.social article](https://longform.social/post/did:plc:r6wd44ykivsom67rysktxcfb/3mm7h4qvkk6j2) (per search summary). Users report the app disappeared and the servers were unreachable — [Apple Community](https://discussions-cn-prz.apple.com/en/thread/255768352?page=3). Domain qardio.com sold 2 Nov 2025 — [Wikipedia](https://en.wikipedia.org/wiki/Qardio). No formal QardioCore discontinuation notice was found.
- **Category-level lessons:** smart clothing "requires numerous smart garments for daily use and will fail after a number of wash cycles" — [CCS Insight](https://www.ccsinsight.com/?p=4336) (per search summary). Smart clothing for the masses "hasn't happened" and it is "a lot more difficult to make great smart clothing than expected" — [Wareable](https://www.wareable.com/smart-clothing/where-are-our-smart-clothes); [Wareable](https://www.wareable.com/smart-clothing/smart-clothing-is-still-crying-out-a-hero-launch-to-take-it-mainstream) (per search summary). "We all wear different clothing" (Spire Health CEO, arguing against garments) — per search summary of trade press.
- **Fit problems in survivors:** Frontier X2 review lists "fit challenges for some body types" — [the5krunner](https://the5krunner.com/2024/01/25/fourth-frontier-x2-review-discount/). Garmin HRM-Fit accuracy "depends on having the right sports bra" — [REI reviews / road.cc](https://road.cc/content/review/garmin-hrm-fit-311727) (per search summary). Polar shirt fails to detect HR if loose — [Polar support](https://support.polar.com/en/polar-team-pro-shirt).
- **Adherence evidence is favourable when the garment works:** hitoe 79% preferred over Holter; Nuubo CRYPTO-AF >90% completed wear; YouCare 22/23 comfortable vs Holter 5/23 (sources in Q3).

### Inferences
- Lessons for a DIY build: (1) avoid cloud lock-in, own the data path (the Qardio lesson); (2) plan for at least 2 garments/bands and for electrode wear as a known lifetime item (Movesense strap 100 h, Nuubo 30 days); (3) sizing and anatomy, especially female anatomy, is the main comfort and contact risk; (4) a separate expensive pod plus a garment that wears out is a bad economic combination for consumers but fine for a single DIY user.

### Gaps
- No primary post-mortem (founder interview or financial filing) was read for OMsignal or Athos. The reasons come from secondary press.
- Exact QardioCore sales-stop date is not established.

---

## 5. Design tricks worth copying

### Takeaway
Working designs pair a **conductive layer** (silver yarn or silver-plated knit, PEDOT:PSS, conductive polymer or silicone) with **local pressure** (tight fit, adjustable closure, compression) and some **moisture management** (hydrogel pads, conductive cream, or relying on sweat). They place electrodes under or below the pectorals or near the diaphragm, use a back/side reference electrode, and attach electronics by snap or clip to a removable pod. Strapless approaches exist: the bra clip (Garmin HRM-Fit) and the full shirt (Hexoskin, Keesense, hitoe).

### Cited Findings
- **Electrode stack:** silver-plated polyamide/elastane stretch-tricot (26.9% Ag) **topped with a conductive silicone sheet**, 4 electrodes (RA/LA at 45° to the axillary line, LL/RL at the 5th intercostal space on the anterior axillary line) — [Fraunhofer arXiv 2508.21554](https://arxiv.org/html/2508.21554v1)
- **Silver-coated nylon** (Hexoskin HMS) and **silver yarns** (Cardioskin) are FDA-accepted textile electrode materials — [FDA K243981](https://www.accessdata.fda.gov/cdrh_docs/pdf24/K243981.pdf)
- **PEDOT:PSS on nanofiber** sewn into stretch fabric (hitoe) — [Machino 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC9955627/)
- **Moisture tricks:** hydrogel pads releasing water vapour over silver-yarn electrodes (Cardioskin) — [PMC7050501](https://pmc.ncbi.nlm.nih.gov/articles/PMC7050501). A conductive cream supplied with the textile (Nuubo) — [FDA K231620](https://www.accessdata.fda.gov/cdrh_docs/pdf23/K231620.pdf). Both are semi-consumables, a trade-off against the "nothing to rebuy" goal.
- **Placement and reference:** two polymer electrodes below the pectoral muscles near the diaphragm, plus a **right-leg-drive reference on the back** of the chest belt to reduce noise (YouCare) — [PMC11129969](https://pmc.ncbi.nlm.nih.gov/articles/PMC11129969). Frontier X Plus approximates lead V5 — [the5krunner specs](https://the5krunner.com/specs/fourth-frontier/x-plus/)
- **Fit and sizing:** adjustable **hook-and-loop fasteners** for a tight fit, sizes XS–XXL. Authors recommend sex-specific electrode placement because women showed lower lead-I R-peak detection — [arXiv 2508.21554](https://arxiv.org/html/2508.21554v1). Sex-specific designs and custom sizing, "proper fit necessary for continuous skin contact" (YouCare) — [PMC11129969](https://pmc.ncbi.nlm.nih.gov/articles/PMC11129969). Gender-neutral, size-adjustable garment (Nanowear) — [MedTech Innovator](https://medtechinnovator.org/cohortnews/nanowear-receives-fda-510k-clearance-for-simplesense-a-cloth-based-wearable-remote-diagnostic-monitoring-platform). Two strap sizes covering 70–152 cm chest (QardioCore) — [Qardio](https://www.qardio.com/qardiomd-qardiocore-ecg/). Shirts must be "fairly tight" (Polar) — [Polar support](https://support.polar.com/en/polar-team-pro-shirt)
- **Strapless for women:** pod clips onto medium/high-support sports bras; attach after the bra is on; unpadded low-impact bras gape — [road.cc](https://road.cc/content/review/garmin-hrm-fit-311727); [Lowe's listing](https://www.lowes.com/pd/-/5015684139) (per search summary)
- **Washable integrated electronics:** Keesense machine-washes "without the need to remove any electronic component" — [Chronolife](https://chronolife.net/products/keesense/). Others use a removable pod plus a **washing bag** (Nuubo, SKIIN) — [FDA K231620](https://www.accessdata.fda.gov/cdrh_docs/pdf23/K231620.pdf); [Myant](https://myanthealth.com/connected-care/). Polar: don't bend the electrode areas — [Polar washing](https://support.polar.com/uk-en/washing-and-maintenance-instructions)
- **On-board signal-quality channels:** lead-off/disconnection, 50/60 Hz noise, saturation, motion artifact and RR-reliability flags computed in the device (Hexoskin) — [Hexoskin X spec](https://cdn.shopify.com/s/files/1/0284/7802/files/Hexoskin_Model_X-_Product_Specifications.pdf?11199)
- **Robust data path:** local storage (microSD) plus later upload, as the medical devices do (Hexoskin HMS USB, Nuubo dock upload) — [FDA K243981](https://www.accessdata.fda.gov/cdrh_docs/pdf24/K243981.pdf); [FDA K231620](https://www.accessdata.fda.gov/cdrh_docs/pdf23/K231620.pdf). The YouCare study shows that relying on BLE alone loses data — [PMC11129969](https://pmc.ncbi.nlm.nih.gov/articles/PMC11129969)
- **Pod and battery:** coin-cell pod (Movesense CR2025, 9.4 g, ~7 days ECG streaming) vs rechargeable pods (~24–30 h) — sources in Q2.

### Inferences
- For a DIY "as comfortable as a patch, nothing to rebuy" target, the most transferable recipe from these sources is:
  - a soft compression undershirt or bra band with silver-knit electrodes faced with conductive silicone, placed under the pectorals / at V5-like positions;
  - a back or side reference electrode;
  - an adjustable closure;
  - a snap-on BLE pod with local buffering and lead-off detection;
  - two garments in rotation.
- Moisture aids (hydrogel, cream) improve the first minutes and dry skin, but reintroduce consumables.
- Silicone anti-slip lines and compression-zone engineering are plausible but **no source found here quantifies their effect** (see gap).

### Gaps
- No source found that quantifies the benefit of silicone anti-slip lines, specific compression pressures (mmHg), or moisture-retaining electrode pads on % analysable time.
- No published wash-cycle durability curves (impedance vs number of washes) for any commercial product were found in this pass.
- The details of Myant's knitted electrode construction and Keesense's electrode material are not public in the sources reached.
