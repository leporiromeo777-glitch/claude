# DIY reusable, gel-free chest ECG (smart shirt / strap / reusable patch) around an ADS1292R + XIAO ESP32-S3: materials, parts, suppliers, open projects, construction and front-end tips

Research date: 2026-12-04. Prices are as shown on the cited pages or search snippets on that date. Many came from search-result excerpts, because Firecrawl credits ran out midway and some pages returned HTTP 503. Treat every price as "check before buying".

## 1. Electrode materials (conductive fabrics, thread, conductive silicone/rubber, dry electrodes): prices, links, skin safety

### Takeaway
A beginner can make textile electrodes from silver-plated stretch knit fabric. The cheapest UK source found is Adafruit's 20×20 cm silver knit at The Pi Hut, £9.80, but it was sold out on 2026-12-04. Shieldex Med-tex P130/P180 is the research-grade equivalent and is sold mostly by US/EU resellers. Stainless conductive thread is easy to buy in the UK for about £8–10. Ready-made reusable dry snap electrodes exist (BIOPAC ELDRY, about $30 each via a reseller), and conductive-silicone TENS pads are a cheap experiment. The research literature says silver textiles work but need pressure and some moisture.

### Cited Findings
**Silver-plated conductive knit fabric (UK)**
- Adafruit "Knit Conductive Fabric – Silver 20cm square" (ADA1167) at The Pi Hut: £9.80 incl. VAT, **sold out** on 2026-12-04 ("Notify me"). Specs: real silver plating, <1 Ω per foot in any direction, natural stretch from the knit — [The Pi Hut](https://thepihut.com/products/knit-conductive-fabric-silver-20cm-square)
- Same product on Adafruit's own store: $9.95, "In Stock" — [Adafruit Learn product page](https://learn.adafruit.com/products/1167/guides); [Adafruit](https://www.adafruit.com/product/1167)
- Composition according to a reseller: about 17% silver fibre by weight, 83% nylon — [eBay listing](https://www.ebay.com/itm/226434131549)

**Shieldex Med-tex (the material used in many research ECG shirts)**
- Shieldex Med-tex P130: knitted, silver-metallised, stretchable, 22% elastomer, **OEKO-TEX STANDARD 100 certified** — [Shieldex](https://www.shieldex.de/en-us/products/shieldex-med-tex-p130/)
- Med-tex P130 at EMRSS (US): $59.00 (unit/size not given in snippet) — [EMRSS](https://www.emrss.com/products/emf-med-tex)
- Med-Tex P130X at Woremor: $155.00 (unit not given) — [Woremor](https://www.woremor.com/collections/fabric-copy)
- "MedTex130" 12"×13" sheet: silver-plated nylon, stretchy in both directions, <1 Ω/sq — [CanaKit](https://www.canakit.com/conductive-fabric-12-x13-medtex130-dev-10070.html); DFRobot has **retired** this product — [DFRobot](https://www.dfrobot.com/product-727.html)
- "MedTex180" 12"×13": CanaKit $25.60; Lee's Electronic CA$25.50 (out of stock); SparkFun "cannot be ordered at this time"; Little Bird no longer stocks it; a Tindie listing is no longer for sale — [CanaKit](https://www.canakit.com/conductive-fabric-12-x13-medtex180-dev-10055.html); [Lee's](https://leeselectronic.com/en/product/10447-conductive-fabric-12x13-medtex-180.html); [SparkFun](https://sparkfun.com/products/10055); [Little Bird](https://littlebirdelectronics.com.au/products/conductive-fabric-12x13-medtexx180)
- An EU (Poland) shop lists "electrically conductive material 330×305 mm medtex180" (price not captured) — [Botland](https://botland.store/5393-electrically-conductive-material-330x305mm-medtex180.html)
- LessEMF's medical-grade silver stretch fabric (92% nylon, 8% Dorlastan) had no public price in the results; the MaterialDistrict listing requires sign-in to contact LessEMF — [MaterialDistrict](https://materialdistrict.com/material/conductive-stretch-fabric/)
- A 12-lead ECG T-shirt (Yu et al., 2017) used 10 dry textile patches of **Shieldex Medtex P180** with active electrodes. Per-lead usable signal coverage was 20.9–56.3%, rising to 81.9% after combining all leads — [JMIR Cardio scoping review 2026](https://cardio.jmir.org/2026/1/e74261)

**Conductive thread (UK)**
- Adafruit Stainless Medium Conductive Thread, 3-ply, 18 m (ADA641): £9.60 at The Pi Hut, about 12 left — [The Pi Hut](https://thepihut.com/collections/adafruit/products/stainless-medium-conductive-thread-3-ply-18-meter-60-ft)
- DFRobot Conductive Stainless Thread (FIT0743), "Resistance: 30-40 Ω": £7.60 at The Pi Hut, about 4 left — [The Pi Hut](https://thepihut.com/products/conductive-stainless-thread)
- Adafruit Stainless Thin Conductive Thread, 2-ply, 23 m (product 640): $6.95 at Adafruit; also listed by DigiKey UK — [Adafruit](https://www.adafruit.com/products/640); [DigiKey UK](https://www.digikey.co.uk/en/products/detail/adafruit-industries-llc/640/5356752)
- Pimoroni (UK) wholesale lists the Adafruit 3-ply stainless thread — [Pimoroni wholesale](https://wholesale.pimoroni.com/products/adafruit-stainless-medium-conductive-thread-3-ply-18-meter-60-ft)
- Adafruit's stainless thread is made entirely of **316L stainless steel** — [Adafruit Learn: Conductive Thread](https://learn.adafruit.com/conductive-thread/overview)

**Reusable dry electrodes with snap studs**
- BIOPAC ELDRY-SP-FLAT ("SoftPulse Flat"): a reusable flat soft dry electrode with a snap-fit stud, for ECG from non-hairy regions — [BIOPAC](https://www.biopac.com/product/reusable-dry-electrode-flat/)
- BIOPAC soft dry electrode variants (Dome, Brush Legs, Ear) are listed at **$30.00 per electrode** by a reseller (Scientific Measuring Systems). The listings describe "highly electrically conductive rubber compounds and silver-based coating" and compatibility with industry-standard snap leads. These are reseller and possibly cached prices — [reseller listing, Dome](https://sync1.ndic.com/product/reusable-dry-electrode-dome)
- IDUN Dryode Alpha Kit (Swiss start-up, soft dry electrode for ECG/EMG/EEG): the OpenBCI shop still shows "From $224.99" (with a "Sold out" variant) — [OpenBCI shop](https://shop.openbci.com/products/idun-dryode-kit). **Conflict:** OpenBCI's own docs say "The Dryode™ has been discontinued and is no longer available for sale" — [OpenBCI docs](https://docs.openbci.com/Deprecated/DeprecatedDryode/). Treat it as discontinued.
- OpenBCI Snap Electrode Cables (EMG/ECG/EEG): from $54.99 — [OpenBCI shop](https://shop.openbci.com/collections/electrodes-and-cables)
- RobotShop lists a "Non-Gelled Reusable Electrode Ag/AgCl w/ Velcro" (price not captured) — [RobotShop](https://ca.robotshop.com/products/non-gelled-reusable-electrode-ag-agcl-velcro)

**Conductive silicone / carbon rubber**
- Uni-Patch carbon rubber electrodes: reusable, non-adhesive electrotherapy electrodes for TENS/EMS — [Balego](https://www.balego.com/products/carbon-rubber-electrodes)
- Amazon (US) sells "Lifetime-Reusable Conductive Silicone Electrode Pads – Washable, Universal 2.0 mm Connector" — [Amazon search](https://www.amazon.com/rubber-electrodes/s?k=rubber+electrodes)
- A Chinese manufacturer (Jinke, ISO 13485) sells "Dry ECG Electrode pads with button snap" made from conductive silicone — [Jinke](https://www.jinkesilicone.com/conductive-silicone-rubber-products/)
- UK reusable TENS pads are mostly gel-adhesive types with the "industry standard 3.5 mm snap" — [eBay listing](https://www.ebay.com/itm/261074784998). Kegel8 reusable silicone pads, 50×40 mm: £17.99 (sold for pelvic-floor stimulators) — [Kegel8](https://www.kegel8.co.uk/products/kegel8-reusable-silicone-electrode-pads)
- A DIY composite electrode of silicone rubber with graphite and carbon-black filler gave resistances of 67.8 Ω and 392 Ω (two formulations) — [Nasiri et al. 2025, J. Sensors](https://onlinelibrary.wiley.com/doi/10.1155/js/6861399)
- A study compared a conductive-silicone dry electrode coated with silver glass against a commercial conductive-elastomer electrode with Ag–AgCl coating — [PMC12011699](https://pmc.ncbi.nlm.nih.gov/articles/PMC12011699/)
- A research textile ECG shirt used silver-plated stretch fabric (78% polyamide, 22% elastomer) **topped with a conductive silicone sheet** as its electrode — [arXiv 2508.21554](https://arxiv.org/html/2508.21554v1)

**How the materials behave (pressure, moisture, washing)**
- Textile electrodes "required light external pressure to achieve a clean signal" — [Arquilla et al. 2020, PMC7070603](https://pmc.ncbi.nlm.nih.gov/articles/PMC7070603/)
- Silver textile electrodes often need moisture to avoid motion artifacts; adding water is impractical long-term because they dry out after a few hours — [Springer, J. Mater. Sci.: Mater. Electron. 2019](https://link.springer.com/10.1007/s10854-019-02047-9)
- After synthetic perspiration and 24 h drying, several e-textile electrodes rose more than 30% in impedance. A knit electrode and two embroidered designs were best for impedance, moisture retention and ECG quality — [NSF PAR](https://par.nsf.gov/servlets/purl/10464739)
- Washable silver-printed cotton/polyester electrodes gave signal quality comparable to standard electrodes at 15 mmHg pressure, and acceptable quality after 10 wash cycles — [PMC7663435](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7663435/)
- Pressure strongly affects motion-artifact levels, and padding behind the electrode matters — [BioMed Eng OnLine 2013](https://biomedical-engineering-online.biomedcentral.com/track/pdf/10.1186/1475-925X-12-26)
- In another dry-textile study, pressure changes had little effect on impedance, and impedance alone did not predict ECG quality — [PMC8274056](https://pmc.ncbi.nlm.nih.gov/articles/PMC8274056)
- Embroidered silver/titanium electrodes gave stable ECG in low humidity; the authors stress keeping electrode water content low for good signal during movement. This conflicts in emphasis with the "needs moisture" finding above — [PMC4327101](https://pmc.ncbi.nlm.nih.gov/articles/PMC4327101)
- In a 66-adult validation of a smart garment, P, QRS and T waves were comparable between textile and conventional electrodes — [PMC6556171](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6556171/)

### Inferences
- For a first prototype the most accessible stack is: silver stretch knit (Adafruit ADA1167 or a Med-tex sheet) sewn or ironed onto a compression garment or elastic band, plus a metal snap stud through it. A conductive-silicone top layer (as in arXiv 2508.21554) is a later upgrade for skin feel and stability.
- Because the ADA1167 is sold out at The Pi Hut, alternatives are: Adafruit direct (US shipping/import to CH or UK), a Med-tex sheet from an EU shop (Botland, Poland), or a ready-made textile strap (section 2), which avoids buying fabric at all.
- Skin safety, partly evidenced: Shieldex P130 has OEKO-TEX 100 certification, and Adafruit's thread is 316L stainless steel, an alloy commonly used against skin. Cheap unbranded silver fabrics or nickel-plated snaps have no such documentation.

### Gaps
- No UK or Swiss price found for Shieldex Med-tex by the metre, LessEMF fabrics (prices hidden behind sign-in), or silver-plated sewing thread (e.g. Madeira HC, Shieldex yarn). Kitronik, RS Components and Distrelec were not checked because of the tool-credit limit.
- No source on silver or nickel skin-allergy risk for long-term wear of silver textiles or metal snaps.
- BIOPAC prices come only from a third-party reseller and may be outdated.
- Amazon UK listings for carbon-rubber dry pads with a 3.5–4 mm snap stud were not confirmed.

## 2. Ready-made reusable textile ECG straps/shirts with snap connectors that a DIY device could clip onto

### Takeaway
Ordinary HR chest straps (Polar Pro/Soft strap and Garmin/Wahoo-compatible clones) are cheap, washable textile two-electrode carriers. Their two snap studs sit about **44.5 mm (1.75 in) apart**, centre to centre. A DIY front end can connect to them, as shown by the open-source OpenHRStrap (AD8232 + XIAO ESP32-S3) and by an experimental Shimmer adapter. They give only two electrodes; a third RLD/reference electrode has to be added, for example by sewing an extra button onto the strap. Movesense sells bare straps at €25. Hexoskin-type ECG shirts exist, but no price was found.

### Cited Findings
- Polar Pro Strap: soft textile, "slip-preventing silicone dots", secure buckle, works with all Polar HR sensors — [Polar](https://www.polar.com/us-en/products/accessories/polar_pro_strap)
- Polar Pro Strap material: 80% nylon, 20% spandex, stretches to 61" — [Amazon](https://www.amazon.com/clp/B0BDG7PYB3)
- Polar Soft Strap: $29.99 on Polar US — [Polar straps](https://www.polar.com/us-en/accessories-straps)
- UK: genuine "Polar Pro Sensor Chest Strap – Red Beat (M-XXL) – Strap Only" £44.95 at First Class Watches (price may be stale) — [First Class Watches](https://firstclasswatches.co.uk/polar-pro-sensor-chest-strap-red-beat-m-xxl-strap-only-910106247-p-104299). Full Polar H10 (sensor plus Pro strap) is £86.50 on Polar UK — [Polar UK](https://www.polar.com/uk-en/products/accessories/h10_heart_rate_sensor)
- Third-party replacement strap (fitspur) at about £14.03, "compatible with Polar H10/H9/H7, Garmin Dual, Wahoo Tickr & more" — [Desertcart UK](https://www.desertcart.co.uk/products/715364780-polar-h10-h9-h7-chest-strap-replacement-adjustable-soft-hrm.md)
- Powr Labs replacement chest strap: $17.99, soft, washable, for Powr Labs, Garmin, Polar and Wahoo sensors "with raised **1.75 in** snap connectors" — [Powr Labs](https://www.powr-labs.com/products/chest-heart-rate-monitor-replacement-strap)
- Omegawave ECG chest strap technical specification: "Snap distance **44,5 ± 0,5**" (mm) — [Omegawave spec PDF](https://www.omegawave.com/wp-content/uploads/2021/10/Omegawave-ECG-chest-strap-technical-specification-compressed.pdf)
- A forum recommendation: generic Magene strap about $25, about a third of the official Polar price — [TrainerRoad forum](https://www.trainerroad.com/forum/t/generic-or-official-polar-hr-strap/95592)
- Polar's wearing guidance: strap tight but comfortable, just below the chest muscles; moisten the electrode area — [Polar support](https://support.polar.com/us-en/wearing-the-heart-rate-sensor)
- Movesense chest straps: S (56–82 cm), M (70–110 cm), L (96–160 cm), each **€25.00** (VAT 0% shown), "soft fabrics". Compatibility with other brands and washing are not stated — [Movesense straps](https://www.movesense.com/product-category/straps/). The Movesense HR2 sensor plus strap bundle records 1-lead ECG — [Movesense bundle](https://www.movesense.com/product/movesense-ecg-heart-rate-monitor/)
- Shimmer's "Experimental ECG Electrode-to-Chest Strap Connector": two stick-on ECG electrodes stuck together as a "male-to-male" adapter, so its ECG unit plugs into a standard HR chest strap. It gave a "discernible ECG signal" comparable to standard electrodes in a limited test, and still worked 30 days after assembly. Strap model and snap spacing are not given — [Shimmer](https://www.shimmersensing.com/experimental-ecg-electrode-to-chest-strap-connector/)
- Hexoskin garment: textile electrodes record a single-lead ECG (plus breathing) — [Hexoskin](https://hexoskin.com/)
- Elitac makes dry ECG electrodes integrated into textile garments (e.g. continuous ECG for fighter pilots); B2B — [Elitac](https://elitacwearables.com/electrodes-for-wearables/)

### Inferences
- The 44.5 mm centre spacing is consistent across Powr Labs (1.75 in = 44.45 mm, "Garmin/Polar/Wahoo") and Omegawave, so it is very likely the de facto standard. The builder can make a small pod with two matching female snap sockets 44.5 mm apart, wired to IN1P/IN1N (or IN2P/IN2N) of the ADS1292R.
- A strap gives a chest bipolar lead, roughly a modified lead I/CM5 across the lower sternum, with only 2 electrodes. Using the ADS1292R's RLD needs a third contact. OpenHRStrap's sewn-on extra button (section 3) is a proven low-tech fix. Otherwise a 2-electrode bias scheme is needed (section 5).
- An HR strap is probably the fastest gel-free chest prototype for this builder: about £14–45 in the UK, washable, no sewing of electrodes, and already tuned for pressure and slip (silicone dots).

### Gaps
- No source gave the snap **stud diameter** of HR straps, or confirmed that standard ECG lead-wire snap clips (e.g. the DFRobot/SparkFun 3.5 mm cables' snap ends) fit them. Measure with calipers or test-fit.
- Garmin HRM-Pro/Dual strap snap spacing was not separately confirmed, beyond the Powr Labs and fitspur compatibility claims.
- Hexoskin and other ECG shirt prices and availability in CH/UK were not found.
- Movesense strap compatibility with Polar/Garmin snaps is not stated by Movesense.

## 3. Open-source / maker projects (ADS1292R, ADS1293, AD8232, MAX30003): what worked, what failed

### Takeaway
The closest reusable project is **OpenHRStrap** (MIT licence). It uses an AD8232 and a Seeed XIAO ESP32-S3 on a commercial textile HR strap with steel push-buttons, plus a sewn-on reference button. It worked at rest but was unreliable for heart rate while running. The best-documented research garment (arXiv 2508.21554) uses an ADS1293 + nRF52840 with silver-fabric electrodes under a conductive silicone layer, and matched reference beat detection (hit rate 0.95 vs 0.96–0.97). ProtoCentral's ADS1292R boards are open hardware (OSHWA) but are used with disposable snap electrodes; no ADS1292R textile-shirt maker build was found.

### Cited Findings
- **OpenHRStrap** (Milos Rasic), covered by Hackaday on 2026-09-14: an open-source Bluetooth chest HR monitor using an **AD8232** and a **Seeed XIAO ESP32** (S3 in V1), a single 3.7 V cell with a boost converter to 5 V, no charge controller, and Arduino IDE code — [Hackaday](https://hackaday.com/2026/09/14/an-open-heart-rate-monitor/); [GitHub](https://github.com/MilosRasic98/OpenHRStrap)
- OpenHRStrap README details: the author **sewed an extra button on the back of the strap as a reference electrode** and **soldered wires to "steel push buttons"** to connect to the strap. The enclosure is 3D-printed in PLA and TPU; the licence is **MIT** — [GitHub](https://github.com/MilosRasic98/OpenHRStrap)
- OpenHRStrap results: in a 5 km run against a PPG smartwatch it matched at the start but diverged as heart rate rose, often reading lower and sometimes "way off". On static recorded data the Pan-Tompkins detector worked well, with one missed R peak around 80 s. V1 had no data logging. V2 plans a custom PCB, logging and an upgraded AFE — [GitHub](https://github.com/MilosRasic98/OpenHRStrap)
- A Hackaday commenter (unverified) notes a Polar H10 runs about 400 h on a coin cell, and suggests nRF52 for lower power — [Hackaday comments](https://hackaday.com/2026/09/14/an-open-heart-rate-monitor/)
- **Research textile ECG garment** (arXiv 2508.21554, 2025):
  - Hardware: ADS1293 AFE, nRF52840 MCU, SD-card storage, Bluetooth live view during setup.
  - Electrodes: four (LA, RA, LL, RL/neutral) made of silver-plated stretch fabric topped with conductive silicone. Upper electrodes sit at 45° to the axillary line.
  - Fit and wiring: shirt sizes XS–XXL with hook-and-loop adjusters; cables run through the textile to a hub with button connectors at the back of the neck.
  - Results: beat detection hit rate 0.95 (textile) vs 0.96/0.97 (Faros reference, female/male). HR mean difference −0.38 bpm and RMSSD −0.93 ms vs a BTL reference. Comfort mostly 3–4 out of 5.
  - Lessons: electrode placement affected signal quality more than artifacts did; morphology quality dropped most during walking and running.
  — [arXiv 2508.21554](https://arxiv.org/html/2508.21554v1)
- 12-lead ECG T-shirt with 10 Shieldex Medtex P180 patches and **active electrodes**: per-lead coverage 20.9–56.3%, fused coverage up to 81.9%, a 3-stage artifact detector for 50 Hz and motion — [JMIR Cardio review](https://cardio.jmir.org/2026/1/e74261)
- Wearable 12-lead **non-contact** dry electrodes in an elastic chest vest attached with Velcro: quality similar to gel at rest, and good while walking (Hsu et al. 2019) — [JMIR Cardio review](https://cardio.jmir.org/2026/1/e74261)
- An open-source low-cost non-contact ECG system with **active dry electrodes** "reliably acquires ECG signals through light to moderate clothing" — [ResearchGate](https://www.researchgate.net/publication/396975909_Open-source_low-cost_non-contact_ECG_monitoring_system_using_active_dry_electrodes)
- Rice University carbon-nanotube-fibre shirt: ECG better than a standard chest strap in their tests. Lead author: "The shirt has to be snug against the chest" — [Rice News 2021](https://news.rice.edu/news/2021/smart-shirt-keeps-tabs-heart)
- Imperial College ECG shirt (training project): first tried screen-printed conductive carbon on cotton, then **carbon-fibre fabric** (flexible, low-cost, easy to incorporate) — [Imperial College](https://imperial.ac.uk/chemical-biology/cdt/training/boost/ecg-shirt)
- University of Twente thesis: optimal skin–electrode contact depends on adequate pressure and placement; shirts with different elastane-to-nylon ratios were tested — [UTwente](https://essay.utwente.nl/fileshare/file/96853/Kok_MA_EmergingTechnologyPublic_summary.pdf)
- HELIX 2018 (Univ. Minho) cycling skinsuit with e-textile electrodes: in one version the conductive fabrics were sewn onto an elastic band; a knitted version attached them with adhesive — [UMinho repository](https://repositorium.sdum.uminho.pt/bitstream/1822/55459/1/HELIX%202018_paper_PostPrint.pdf)
- e-Textile Wearables "Wearable ECG T-Shirt" prototype: skin-contact electrode pads, textile-compatible signal pathways and an electronics module — [etextilewearables.com](https://www.etextilewearables.com/wearable-ecg-t-shirt)
- **ProtoCentral ADS1292R** ECG/respiration breakout: its cable takes two ECG electrodes plus one DRL electrode, with a 3.5 mm connector and standard snaps at the electrode end. It is OSHWA-certified open hardware — [Tindie](https://www.tindie.com/products/protocentral/ads1292r-ecgrespiration-breakout-kit/); [OSHWA IN000001](https://certification.oshwa.org/in000001.html); [ProtoCentral docs](https://docs.protocentral.com/getting-started-with-ADS1292R)
- HealthyPi v3 (ADS1292R Raspberry Pi HAT) ships with a three-electrode cable and 20 disposable Covidien Medi-Trace electrodes. No textile option is mentioned — [HealthyPi overview PDF](https://www.mouser.com/pdfDocs/ProductOverview_CrowdSupply_HealthyPi.pdf)
- Upside Down Labs also publishes an open ADS1292R breakout — [GitHub](https://www.github.com/upsidedownlabs/ADS1292R-Breakout)

### Inferences
- OpenHRStrap uses the same MCU family the builder owns (XIAO ESP32-S3). Its mechanical approach (steel push-buttons on a commercial strap, a sewn extra reference button, a TPU/PLA pod) can be copied directly, with the CJMCU-1292 ADS1292R in place of the AD8232. OpenHRStrap's running problems likely came from its AD8232 + real-time detector without logging, so logging raw data, as the builder already does, is the right approach.
- The research garment shows that four contacts (two pairs plus a neutral) with a conductive-silicone face, and a hub-style connector, give near-reference beat detection in healthy people, including during movement.

### Gaps
- No Instructables or Hackaday.io step-by-step "ECG smart shirt with ADS1292R/MAX30003" build was found in the searches made. No HardwareX textile-ECG paper was found either.
- OpenHRStrap's exact strap model and snap spacing are not stated in its README.

## 4. Construction tips: attaching electrodes, wires to fabric, washability, keeping contact, moisture, strain relief, waterproof pod

### Takeaway
What works in the projects and papers: keep the garment or strap **snug** (compression, silicone grip dots), back each electrode with **padding**, and use **metal snaps or push-buttons** as the fabric-to-wire interface. Cover snaps on the skin side with fabric, attach electrodes by sewing (elastic band) or adhesive/knit, and expect silver textiles to need some moisture. Printed or embroidered silver electrodes survived about 10 washes acceptably in one study.

### Cited Findings
- Snaps as the textile-to-device connector are standard. In one textile-electrode patent the snaps sit at the end of the conductive path and are covered by a piece of fabric so they do not touch the skin — [USPTO patent "Textile-based electrode"](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/8214008) (the search summary did not say exactly which of several listed patents this came from; treat the patent number as approximate)
- OpenHRStrap: wires soldered to steel push-buttons; an extra button sewn onto the strap as a reference electrode; pod 3D-printed in PLA plus flexible TPU — [GitHub](https://github.com/MilosRasic98/OpenHRStrap)
- Research garment: cables routed **through the textile** to a central hub with button connectors at the back of the neck; hook-and-loop adjusters set the fit — [arXiv 2508.21554](https://arxiv.org/html/2508.21554v1)
- Attachment methods: conductive fabric sewn onto an elastic band, or bonded with adhesive in a knitted version — [HELIX 2018, UMinho](https://repositorium.sdum.uminho.pt/bitstream/1822/55459/1/HELIX%202018_paper_PostPrint.pdf)
- Keeping contact: light external pressure is needed — [PMC7070603](https://pmc.ncbi.nlm.nih.gov/articles/PMC7070603/). Pressure strongly affects motion artifacts and padding matters — [BioMed Eng OnLine 2013](https://biomedical-engineering-online.biomedcentral.com/track/pdf/10.1186/1475-925X-12-26). Comparable quality at 15 mmHg — [PMC7663435](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7663435/). "The shirt has to be snug against the chest" — [Rice News](https://news.rice.edu/news/2021/smart-shirt-keeps-tabs-heart). Contact depends on pressure and placement; elastane/nylon ratio matters — [UTwente](https://essay.utwente.nl/fileshare/file/96853/Kok_MA_EmergingTechnologyPublic_summary.pdf)
- Grip: the Polar Pro strap uses silicone dots to prevent slipping — [Polar](https://www.polar.com/us-en/products/accessories/polar_pro_strap)
- Moisture: silver electrodes need moisture against motion artifacts but dry out within hours — [Springer 2019](https://link.springer.com/10.1007/s10854-019-02047-9). Polar advises moistening the electrode area before wearing — [Polar support](https://support.polar.com/us-en/wearing-the-heart-rate-sensor). Sweat residue that dries can raise impedance by more than 30%; knit and embroidered electrodes coped best — [NSF PAR](https://par.nsf.gov/servlets/purl/10464739)
- Washability: silver-printed textile electrodes were still acceptable after 10 wash cycles — [PMC7663435](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7663435/). Powr Labs markets its replacement strap as washable — [Powr Labs](https://www.powr-labs.com/products/chest-heart-rate-monitor-replacement-strap)
- Durability of a snap adapter made from two glued ECG electrodes: still working after 30 days — [Shimmer](https://www.shimmersensing.com/experimental-ecg-electrode-to-chest-strap-connector/)
- Comfort: participants rated a 4-electrode research shirt mostly 3–4 out of 5 — [arXiv 2508.21554](https://arxiv.org/html/2508.21554v1)

### Inferences
- Suggested beginner build order: (1) clip a pod onto a commercial strap (no sewing); (2) add a third reference contact by sewing a snap plus a fabric patch onto the strap (OpenHRStrap method); (3) only then sew silver-knit electrodes into a compression shirt, using snaps as connectors, foam padding behind the electrodes and a removable pod.
- Use flexible multi-strand wire or the existing 3.5 mm snap lead cable, anchored with a stitch or tape loop near each snap (strain relief), with the pod removable so the textile can be washed. This is a common-sense inference; no source quantified strain-relief methods.
- A pod 3D-printed in TPU or PLA (as OpenHRStrap) or a small IP-rated project box can hold the XIAO, CJMCU-1292 and LiPo.

### Gaps
- No source found on conductive epoxy or crimp connections to silver fabric, or on how heat-press/iron-on bonding affects conductivity.
- No source on waterproofing a DIY pod (gaskets, potting) or on LiPo safety in a chest pod.
- No data on how long DIY sewn silver-knit electrodes last in washing.

## 5. Front-end tips for dry textile electrodes with ADS1292R or similar (RLD, lead-off, input protection/series resistors, active buffers, filtering)

### Takeaway
Dry electrodes start with very high, drifting impedance. The front end needs high input impedance, a defined DC bias path, and continuous lead-off/contact monitoring. With only two electrodes (an HR strap), use lead-bias resistors as the MAX30003/MAX30004 do. With three or more, use the ADS1292R's built-in RLD. Active buffer electrodes with pA-level bias current (e.g. MAX40023/24) are the upgrade path, and research shirts used them. Add EMI/series filtering at the inputs and keep traces short. On the ADS1292R, ECG must go on channel 2 if channel 1 is used for respiration.

### Cited Findings
- Analog Devices chest-strap tutorial (from search excerpts; the full page returned HTTP 503):
  - Dry electrodes are convenient but "present a very high impedance when initially placed on the body", and motion makes the signal noisy.
  - Preserving a high input impedance is "essential to ensure good dry-start performance".
  - The MAX30003's selectable lead-bias resistors help dry starts and improve CMRR, typically up to 115 dB. The figure text shows 5 MΩ and 15 MΩ options (garbled in extraction; verify in the datasheet).
  - The two electrodes connect through an external EMI filter to ECGP and ECGN.
  - For dry electrodes, ADI suggests a high-impedance, low-bias-current buffer such as the MAX40023/MAX40024 (5 pA maximum input bias) in front of the AFE.
  — [ADI technical article](https://www.analog.com/en/resources/technical-articles/how-to-measure-biopotential-ecg-using-a-chest-straps.html); [ADI design note on op amps for dry electrodes](https://www.analog.com/en/resources/design-notes/highimpedance-and-lownoise-op-amps-enable-dry-electrodes-in-medical-systems.html)
- MAX30004 is ADI's chest-strap AFE, with internal lead biasing, DC lead-off detection and ultra-low-power leads-on detection in standby — [ADI MAX30004](https://www.analog.com/en/products/max30004.html)
- TI ADS1291/2/2R datasheet (SBAS502C), from search summaries:
  - Electrode impedances decay over time, so connections should be monitored continuously ("lead-off" detection).
  - Lead-off current is selectable from about 6 nA to 22 µA, with ±10 mV comparator accuracy. The protection resistor must keep patient current within IEC 60601 limits.
  - The RLD amplifier is built in, with an RLD sense-selection register.
  - With respiration enabled, channel 1 cannot be used for ECG, so put ECG on channel 2.
  - Layout: 0.1 µF bypass capacitors at each supply pin; short input traces kept away from supply and output traces.
  — [TI ADS1292R datasheet](https://www.ti.com/document-viewer/lit/html/sbas502); [lead-off section](https://www.ti.com/document-viewer/ADS1292/datasheet/lead-off-detection-sbas4596835); [layout guidelines](https://www.ti.com/document-viewer/ADS1292/datasheet/layout-guidelines-x4744)
- ProtoCentral's ADS1292R cable uses two ECG electrodes plus one DRL electrode "for common mode noise reduction" — [Tindie ProtoCentral](https://www.tindie.com/products/protocentral/ads1292r-ecgrespiration-breakout-kit/)
- Research textile shirts used **active electrodes** (12-lead Medtex P180 shirt) and an artifact detector for 50 Hz and motion — [JMIR Cardio review](https://cardio.jmir.org/2026/1/e74261). Active dry electrodes even work through light clothing — [ResearchGate](https://www.researchgate.net/publication/396975909_Open-source_low-cost_non-contact_ECG_monitoring_system_using_active_dry_electrodes)
- Impedance alone did not predict ECG quality with dry textile electrodes, so signal-quality metrics are needed as well — [PMC8274056](https://pmc.ncbi.nlm.nih.gov/articles/PMC8274056)
- The research shirt with ADS1293 used 4 electrodes, including a neutral one, and quality indices such as QRS power, RR regularity, kurtosis and detector agreement — [arXiv 2508.21554](https://arxiv.org/html/2508.21554v1)

### Inferences
- With a 3-contact strap or shirt (two sensing plus one reference), use the ADS1292R's RLD on the third contact, placed away from the sensing pair (e.g. the side or back of the strap, as OpenHRStrap did).
- With only two strap snaps, the ADS1292R has no built-in MAX30003-style lead-bias resistors. One option is high-value resistors (around 10 MΩ, by analogy with MAX30003's 5–15 MΩ) from each input to mid-supply (RLDREF/RLD output). This should be checked against the datasheet and the CJMCU-1292 schematic before trying. The builder's project memory says the CJMCU-1292 routes RLDIN.
- The ADS1292R's AC lead-off (already used in the builder's firmware) doubles as a contact-quality monitor for textile electrodes. That is useful because dry-textile impedance drifts with sweat and pressure.
- Input protection: series resistors with small capacitors (EMI filter) at each input are standard ADI/TI practice. No source in this round gave exact values for the ADS1292R.
- Filtering: use a software high-pass around 0.5 Hz, a 50 Hz notch or harmonic removal, and quality gating. This matches what the builder's analysis already does; no new source quantified it.

### Gaps
- The ADI chest-strap article and its PDF returned HTTP 503, so the exact bias-resistor values, EMI filter values and filter corners could not be read.
- No source with recommended series-resistor/capacitor values specific to the ADS1292R with dry electrodes; TI ECG reference designs were not reached.
- No hobbyist-available active-electrode board for ECG was found with a price (OpenBCI/IDUN items are EEG-oriented or discontinued).
