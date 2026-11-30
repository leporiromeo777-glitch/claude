# Alternative physical approaches for a measured, cable-free ECG from wrist-worn devices

Method note: WebFetch could not reach pmc.ncbi.nlm.nih.gov, www.sussex.ac.uk or quspin.com (the session's network allowlist blocks them), and Firecrawl had no credits. So every finding below comes from WebSearch abstracts and snippets, not from full texts. Figures marked "snippet" have not been checked against the original paper. Calculations and physical reasoning that are mine, not a source's, are kept in the "Inferences" subsections.

Context from the caller and the user's project notes (memory): wired wrist-to-wrist lead I QRS is about 700 µV p-p. Same wrist at 4 cm: not detected (average residual about ±7 µV after 312 beats; raw about ±1 mV). Biceps–triceps: not detected at QRS time (raw ±10 mV artefacts, 276 beats, a -28/+20 µV deflection 0–90 ms after the finger-pulse upstroke). Current plan: two bracelets, each measuring one electrode against its own floating ground, synchronised by radio (ESP-NOW) and calibrated with the 50 Hz hum.

## 1. Non-contact / ultra-high-impedance electric potential sensors (Sussex EPS, Plessey EPIC): can a wrist device measure body potential against free space, and can two be subtracted to give lead I?

### Takeaway
EPS/EPIC sensors are real and well documented. Sussex recorded off-body ECG at up to 1 m and a high-resolution ECG from two wrist-mounted sensors (2003). However, an EPS is still an electrode with very high input impedance: it measures a local potential against its own reference. On a wrist with no cable it meets the same problem as the user's current plan, which is a floating reference coupled to the room. It makes the electrode side better, not the reference side. Subtracting two such devices is physically the user's current plan, with very high-impedance front ends. It can work only if each device's coupling to the room is calibrated far more precisely than for 50 Hz alone, because body-movement charge signals are many orders of magnitude larger than the ECG.

### Cited Findings
- Sussex (Harland, Clark, Prance, Meas. Sci. Technol. 13:163, 2002) reports "remote, off-body, sensing of the electrical activity of the heart at distances of up to 1 m from the body" and high-resolution ECG — [ADS abstract](https://ui.adsabs.harvard.edu/abs/2002MeScT..13..163H/abstract); [Semantic Scholar](https://www.semanticscholar.org/paper/Electric-potential-probes-new-directions-in-the-of-Harland-Clark/046222f737b3d42a5473094f4e426f82e4cc7f8a)
- Harland, Clark & Prance, "High resolution ambulatory electrocardiographic monitoring using wrist-mounted electric potential sensors", Meas. Sci. Technol. 14:923–928 (2003). It used two sensors worn wristwatch-style, one on each wrist, "without a conductive current path and without electrical contact" with the subject. The sensitivity and low noise floor let them detect a peak timed to His-bundle depolarisation, which a normal surface ECG does not show. The abstract does NOT say whether the two wrist sensors were joined by a cable to a common amplifier (most likely they were) — [ADS](https://ui.adsabs.harvard.edu/abs/2003MeScT..14..923H/abstract); [Sussex repository](https://sro.sussex.ac.uk/id/eprint/31322); [ResearchGate](https://www.researchgate.net/publication/230927084_High_resolution_ambulatory_electrocardiographic_monitoring_using_wrist-mounted_electric_potential_sensors)
- Remote EEG with the same ultra-high input impedance sensors — [Harland et al., Appl. Phys. Lett. 81:3284 (2002), ADS](https://ui.adsabs.harvard.edu/abs/2002ApPhL..81.3284H/abstract)
- The Sussex EP sensor detects displacement current through capacitive coupling; with an air gap the coupling is weak. A 2008 paper got heart rate from a seated subject with sensors mounted in a chair, and detected body movement on the far side of a wall — [Harland, Prance & Prance 2008, Sussex repository](https://sro.sussex.ac.uk/id/eprint/31183/)
- Listed demonstrations include remote off-body ECG, ECG through clothing and electric-field imaging — [Prance et al., SPIE 2008](https://sro.sussex.ac.uk/id/eprint/24724/)
- One Sussex paper measured fields up to 40 cm from the body surface — [Sussex repository](https://sro.sussex.ac.uk/id/eprint/20386/)
- Noise figures conflict between generations:
  - The 2000 probe: 2 µV/√Hz at 1 Hz, falling to 0.1 µV/√Hz at 1 kHz — [Prance et al., Meas. Sci. Technol. 11 (2000)](https://iopscience.iop.org/article/10.1088/0957-0233/11/3/318)
  - A later Harland et al. paper (snippet; the exact paper is uncertain): minimum noise floor 30 nV/√Hz at 1 Hz, and an input impedance "typically 10^15 Ω" (the exponent is garbled in the snippet) — [ResearchGate, "Remote detection of human electrophysiological signals using electric potential sensors"](https://www.researchgate.net/publication/234945791_Remote_detection_of_human_electrophysiological_signals_using_electric_potential_sensors)
- An electrodynamic wrist-sensor patent from the same inventors reports about 70 nV/√Hz at 1 Hz and about 200 nV rms over 30 Hz bandwidth (snippet) — [US patent 8923956](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/8923956); related wrist-worn configuration in [US7885700B2](https://patents.google.com/patent/US7885700B2/en) and [US7485095B2](https://patents.google.com/patent/US7485095B2/en)
- A compact EP sensor array reconstructed a 7-lead ECG with no electrical charge contact with the skin. It is a chest array, not a wrist device — [ResearchGate](https://www.researchgate.net/publication/7458453_A_compact_electric_potential_sensor_array_for_the_acquisition_and_reconstruction_of_the_7-lead_electrocardiogram_without_electrical_charge_contact_with_the_skin)
- The Sussex sensor was commercialised by Plessey Semiconductors as the EPIC chip — [IEEE Spectrum](https://spectrum.ieee.org/new-biosensor-chip-picks-up-heart-signals-remotely); [Sussex PDF](https://www.sussex.ac.uk/research/documents/rcs-prance.pdf)
- Plessey EPIC datasheets (PS25201 / PS25203 / PS25251 / PS25255):
  - effective input resistance about 20 GΩ and effective input capacitance about 15 pF;
  - −3 dB band about 0.2 Hz to 4–20 kHz;
  - noise listed as "tbd";
  - body-to-sensor coupling about 250 pF in dry contact.
  — [PS25201](https://www.mouser.com/datasheet/2/613/PS25201-EPIC-sensor-electrophysiology-high-gain-Da-1387263.pdf); [PS25203](https://www.mouser.com/pdfdocs/ps25203-epic-sensor-electrophysiology-low-gain-datasheet.pdf); [PS25251](https://www.mouser.com/datasheet/2/613/ps25251-epic-qfn-sensor-electrophysiology-high-gai-1218582.pdf); [PS25255](https://www.saelig.com/supplier/plessey/PS25255.pdf)
- A master's thesis describes EPIC sensors in wrist-mounted ECG set-ups and models the path as having no ohmic connection to the input — [Kuronen, EPIC sensors in ECG measurement](https://core.ac.uk/download/pdf/38098176.pdf)
- The commercial availability material is old: the EPIC sample announcement is about 15 years old — [Electronics Specifier](https://www.electronicspecifier.com/products/sensors/ps25201-epic-sensors-plessey-epic-sensor-samples-now-available/)

### Inferences
- **What a single wrist EPS "sees".** The ECG is a current distribution confined inside the body, and the heartbeat creates no net charge. The potential of the whole body against the room (the common mode V_cm) is therefore set by the body's capacitance to the room (roughly 100–200 pF) and by its charge. That charge comes from triboelectric effects, mains coupling and posture. A sensor on the left wrist, referenced to "the room", sees V_cm(t) + φ_LA(t). Here φ_LA is the left-arm potential against a capacitance-weighted body average. It is a unipolar-like limb potential (comparable to aVL/VL), probably a few hundred µV, about half of lead I. The cardiac signal is therefore present in principle against a distant reference. It sits on top of V_cm, which includes 50 Hz (tens to hundreds of mV) and movement-induced swings in the 0.5–40 Hz ECG band. Those swings can be volts or more: the same physics lets Sussex detect a person moving through a wall.
- **Why two devices with no wire act as a capacitive divider.** A wrist device is not referenced to the room directly. Its own ground couples to the room through its small self-capacitance C_gr (probably a few pF to about 10 pF for a bracelet plus power bank). It couples to the body through C_gb (case and strap; likely larger, tens of pF). The voltage it measures is about k·(V_wrist − V_room), with k = C_gr/(C_gr + C_gb), plausibly 0.05–0.3.
  - Each bracelet has its own k1(t), k2(t), which change with arm posture and proximity to objects.
  - Lead I is recovered as V1/k1 − V2/k2. Any relative error ε in the k1/k2 ratio leaves a residual ε·V_cm.
  - Example: V_cm movement transients of 1 V in-band need ε < 10^-4 to keep the residual under 100 µV.
  - 50 Hz calibration measures the ratio only at 50 Hz and only for the mains-coupled field pattern. If the stray capacitances are mostly frequency-flat this extends down to 1–40 Hz, but body-movement charge does not follow the same coupling geometry as mains pickup.
  - This is the main physical risk of the current plan, more than timing synchronisation.
- **What an EPS front end helps with.** Its ultra-high input impedance (10^12–10^15 Ω, a few pF) helps with dry, insulated or through-cloth contact. It does not fix the reference ambiguity above, and a gel electrode into the ADS1292R already has low enough source impedance for the electrode side.
- **Off-body ECG at 1 m vs wrist.** It shows the external field of the body's ECG can be read without contact. It was probably done in controlled lab conditions with a still subject (unverified), and it is not a wrist-worn configuration.
- **DIY.** An EPS-like front end can be built from an electrometer-grade op-amp with bootstrapping, a driven guard and a guard ring. That is my suggestion, not from a source; candidate parts are fA-bias op-amps and the INA116 class. It is hard for a beginner: leakage, humidity and triboelectric charge on cables dominate. It is not needed with gel electrodes on skin.

### Gaps
- Full text of the 2003 wrist-EPS paper not read: unknown whether the two wrist sensors shared a cable or a ground, the noise in µV p-p, and the subject's activity.
- No source found that records lead I from two wrist devices with no shared ground and no cable, using EPS/EPIC.
- Unknown whether Plessey EPIC parts are still produced or stocked in 2026 (no source found in this session).
- Measurement conditions of the 1 m off-body ECG (shielding, averaging, whether the subject was grounded) not verified.

## 2. Capacitive / insulated / dry electrodes in wristbands: performance, motion artefacts, and effect on the two-bracelet idea

### Takeaway
Capacitive and dry electrodes give usable ECG in armbands and through fabric, without ground or right-leg drive, provided the amplifier has ultra-high input impedance and careful guarding. They are more sensitive to motion and triboelectric artefacts and give lower SNR than gel. For the cable-free two-bracelet idea they are likely to hurt: they raise the source impedance, so more of each bracelet's reading becomes stray-capacitance pickup.

### Cited Findings
- UCSD wireless non-contact EEG/ECG electrodes (Chi & Cauwenberghs, BSN 2010):
  - PCB electrodes work through fabric or insulation;
  - the floating-ground battery system showed no significant 50/60 Hz interference even with mismatched electrodes, so no neutralisation circuit was needed.
  — [UCSD paper](https://isn.ucsd.edu/pub/papers/bsn10.pdf); [ResearchGate](https://www.researchgate.net/publication/261340711_Wireless_Non-contact_EEGECG_Electrodes_for_Body_Sensor_Networks)
- Related UCSD work on non-contact, low-power, high-density biopotential electrodes and wireless dry-contact electrodes — [ResearchGate 224585404](https://www.researchgate.net/publication/224585404_Non-contact_Low_Power_EEGECG_Electrode_for_High_Density_Wearable_Biopotential_Sensor_Networks); [ResearchGate 254051920](https://www.researchgate.net/publication/254051920_Wireless_dry-contact_biopotential_electrode)
- A capacitively coupled ECG study found two isolated electrodes enough to measure ECG with or without a ground electrode (snippet; attribution to a Japanese group per the search summary) — [Wireless capacitive based ECG sensing, Univ. Pretoria repository](https://repository.up.ac.za/server/api/core/bitstreams/694ad042-dce5-428f-809a-7cb3763be853/content)
- Another wearable uses isolated capacitive electrodes with no galvanic contact and no right-leg drive, and reports performance comparable to conventional ECG. Coupling capacitances are picofarads, so ultra-high input impedance amplifiers, guarding and shielding are required — [ResearchGate 261347155](https://www.researchgate.net/publication/261347155_A_non-contact_wearable_wireless_body_sensor_network_for_multiple_vital_signal_detection)
- Rachim & Chung, "Wearable noncontact armband for mobile ECG monitoring system", IEEE TBioCAS 10(6):1112–1118 (2016): capacitively coupled electrodes in an upper-arm armband. Its reliability is attributed mainly to sensor placement (abstract only) — [researchr](https://researchr.org/publication/RachimC16/bibtex); [DOI via Unpaywall](https://unpaywall.org/10.1109%2FTBCAS.2016.2519523)
- Plessey EPIC dry-contact coupling is about 250 pF, read through ~20 GΩ ∥ 15 pF effective input — [PS25201 datasheet](https://www.mouser.com/datasheet/2/613/PS25201-EPIC-sensor-electrophysiology-high-gain-Da-1387263.pdf)
- Ulster arm-ECG study (wrist and upper arm, bipolar):
  - dry electrodes: average SNR about 42.6 on the upper arm vs about 13.1 at the wrist;
  - gelled: about 89.3 vs 5.2 (snippet; units/definition not confirmed).
  — [CinC 2017 PDF](https://www.cinc.org/archives/2017/pdf/071-458.pdf); [Ulster Pure](https://pure.ulster.ac.uk/en/publications/wrist-and-arm-body-surface-bipolar-ecg-leads-signal-and-sensor-st/)
- A 2025 PubMed entry evaluates dry electrodes and bioinstrumentation specifically for wearable arm ECG (abstract not retrieved) — [PubMed 41394319](https://pubmed.ncbi.nlm.nih.gov/41394319/)
- Capacitive textile ECG in a chair (non-contact through clothing) — [PMC8225447](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8225447/)

### Inferences
- **Source impedance.** A 250 pF capacitive electrode has a reactance of about 640 MΩ at 1 Hz and 64 MΩ at 10 Hz, against kΩ for gel.
  - In the floating two-bracelet scheme the electrode impedance sits in series with the divider formed by the bracelet's stray capacitances (pF-scale, i.e. GΩ at ECG frequencies). The calibration coefficient then becomes frequency- and contact-dependent.
  - Movement of a strap over skin changes the coupling capacitance, and that converts the large common-mode voltage into artefacts (ΔV = V·ΔC/C).
  - Gel electrodes (what the user has) are the better choice for this experiment.
- The UCSD finding that a floating battery system sees little mains is consistent with the divider picture: a small, isolated system follows the body's potential, so the common mode is mostly rejected. The rejection applies within one device, not across two separate devices.
- DIY: dry stainless or Ag/AgCl wrist plates are easy to test with the ADS1292R. True capacitive (insulated) electrodes need a separate electrometer buffer per electrode and are not beginner-friendly.

### Gaps
- No quantitative motion-artefact numbers (µV per mm of strap slip) for capacitive wrist electrodes were found.
- Rachim & Chung's amplitude and SNR figures not retrieved (abstract only).

## 3. Magnetic sensing: cardiac magnetic field at the wrist vs chest; wearable OPM, fluxgate, TMR/GMR, NV diamond

### Takeaway
The cardiac magnetic field is about 10–100 pT a few cm above the chest. Even an optimistic estimate for the wrist is about 0.01–0.1 pT, i.e. 10–100 fT. Only SERF-type OPMs or SQUIDs reach the needed noise (about 10–20 fT/√Hz), and only in near-zero field or shielding. A moving wrist sees the 48 µT Earth field change by µT per degree of rotation. Wrist magnetocardiography is not feasible now, and there is no sign it will be soon. It is not a DIY option.

### Cited Findings
- MCG amplitude above the chest is on the order of 50 pT, depending on distance — [The magnetocardiogram, review](https://pmc.ncbi.nlm.nih.gov/articles/PMC11139488/)
- Heart peak amplitudes are about 10–100 pT measured about 3 cm above the chest — [Sensors 24(18):6017 (2024)](https://www.mdpi.com/1424-8220/24/18/6017)
- QuSpin wearable OPM vest, one healthy volunteer (vendor page): R-wave up to about 96 pT, T-wave about 23 pT — [QuSpin MCG case study](https://quspin.com/case-studies/mcg/)
- Cardiac fields at the skin are about a million times smaller than the Earth's field (48 µT in Central Europe) — [PTB-affiliated OPM review, Adv. Opt. Technol. 2020](https://www.frontiersin.org/articles/10.1515/aot-2020-0027/pdf)
- OPMs reach SQUID-like sensitivity of 10–20 fT/√Hz — [same review](https://www.frontiersin.org/articles/10.1515/aot-2020-0027/pdf)
- A room-temperature gradiometer reaches about 1 pT/√Hz in 1–10 Hz (snippet; exact source among [He-4 MCG, Phys. Med. Biol. 2017](https://hal-cea.archives-ouvertes.fr/cea-01560997/file/MCG_He4magnetometer_2017_Phys._Med._Biol.pdf) and [Portable magnetometry in ambient environments, arXiv 2001.03534](https://arxiv.org/pdf/2001.03534) not confirmed)
- Distance falloff measured on an isolated guinea-pig heart with a room-temperature OPM:
  - QRS amplitude fits B ∝ x^−1.7(2);
  - 2.4 pT at 50 mm, about 40× smaller than at 6 mm.
  — [arXiv 1806.10954](https://arxiv.org/pdf/1806.10954); [PMC6212485](https://pmc.ncbi.nlm.nih.gov/articles/PMC6212485/)
- NV-diamond:
  - first direct non-contact human cardiac recordings (Jan 2026 preprint): sensors at about 6–26 pT/√Hz with active volume under 0.5 mm³, needing averaging over hundreds to thousands of beats; the authors say strong noise suppression is still needed — [arXiv 2601.18843](https://arxiv.org/abs/2601.18843); [INSPIRE](https://inspirehep.net/literature/3112130)
  - fiber-coupled NV reached 30 pT/√Hz unshielded — [arXiv 2211.09170](https://arxiv.org/pdf/2211.09170)
  - portable vector NV magnetometer for unshielded use — [arXiv 2609.16901](https://arxiv.org/pdf/2609.16901)
- Unshielded MCG review: TMR arrays proposed for unshielded multichannel MCG. One study targets 1.0 pT heart-field detectivity with improved TMR and noise cancellation; that is a goal, not a result — [Clinical magnetocardiography: the unshielded bet](https://www.researchgate.net/publication/373066759_Clinical_magnetocardiography_the_unshielded_bet-past_present_and_future)
- 2026 unshielded room-temperature OPM MCG signal-analysis framework; it also mentions a 2025 magnetoresistive MCG system tested outside a shielded room — [arXiv 2606.29285](https://arxiv.org/pdf/2606.29285)
- Other unshielded MCG attempts:
  - Cs CPT magnetometer — [arXiv 0705.1283](https://arxiv.org/pdf/0705.1283)
  - off-diagonal magnetoimpedance gradiometer — [AIP Advances 7:056644](https://pubs.aip.org/aip/adv/article/7/5/056644/1021383/Development-of-precise-off-diagonal)
  - SERF array — [arXiv 1106.4779](https://arxiv.org/pdf/1106.4779)
- Forearm-worn OPM has been demonstrated for muscle signals (magnetomyography): a wearable triaxial OPM on the forearm classified finger movements with ≥98% accuracy. Field amplitudes not in the snippet — [Dawson et al., Sci. Rep. 2026](https://umqt.phys.strath.ac.uk/publication/2026-dawson-lma/); [PDF](https://strathprints.strath.ac.uk/96310/7/Dawson-etal-SR-2026-Live-magnetomyography-and-robotic-hand-proxy-control.pdf)
- TMR sensors for clinical magnetomyography (Neuranics) — [Frontiers in Neuroscience 2023](https://neuranics.com/wp-content/uploads/2025/02/2023-05-Alignment-of-magnetic-sensing-and-clinical-magnetomyography.pdf)

### Inferences
- **Field at the wrist.** With the arm hanging, the wrist is about 50–70 cm from the heart, against about 5–10 cm for a chest sensor.
  - Dipole falloff (1/r³): 50 pT × (7/60)³ ≈ 0.08 pT ≈ 80 fT.
  - The measured near-field exponent of 1.7 gives 2.4 pT × (50/600)^1.7 ≈ 0.04 pT, from the guinea-pig data at 50 mm. That exponent is for a small heart at short range; at larger distances the falloff should steepen towards 1/r³.
  - The arm adds almost nothing of its own: it is a dead-end volume conductor with almost no cardiac current flowing in it.
  - Order of magnitude: 10–100 fT at the wrist.
- **Signal against noise.** That is 3–4 orders below unshielded NV (6–30 pT/√Hz) and TMR (≥1 pT target), and equal to or below the best SERF-OPM noise (10–20 fT/√Hz), which needs near-zero ambient field. Forearm muscle (MMG) fields, local and large, would also swamp it.
- **Motion.** A 1° wrist rotation in the 48 µT Earth field changes a field component by about 0.8 µT, roughly 10^7 times the wrist cardiac field. Even gradiometry cannot cope with a freely moving arm.
- Verdict: not physically plausible at the wrist for 24/7 use. DIY fluxgates or magnetoresistive breakouts are far too noisy (nT-level, my general knowledge; not verified by a source in this session).

### Gaps
- No published direct measurement of the cardiac magnetic field at the forearm or wrist was found. The wrist estimate above is my extrapolation.
- No source with noise figures for low-cost fluxgate, TMR or GMR breakout modules was retrieved.

## 4. Using the body or clothing as the connection; environment field coupling; ring/watch linked by body-channel communication

### Takeaway
A conductive garment that links the two arms is, electrically, a wire. It would meet the measurement need, but it breaks the user's constraint and must be flagged as a cable in disguise. Body-channel communication (BCC/HBC) can carry data or a time base through the body at MHz frequencies. It cannot provide a shared ECG-frequency reference, because the body is the ECG source: connecting both devices "through the body" just connects each to its own wrist potential. Coupling through the environment is what the current plan already uses, with the limits described in section 1. A ring on the other hand is equivalent to a second bracelet.

### Cited Findings
- HBC-based wearable ECG with capacitive coupling electrodes has been built and characterised (Sakuma et al., 2016). Details not retrieved — [Healthcare Technology Letters](https://ietresearch.onlinelibrary.wiley.com/doi/10.1049/htl.2016.0023)
- A floating-ground wireless electrode system showed no significant mains interference — [UCSD BSN 2010](https://isn.ucsd.edu/pub/papers/bsn10.pdf)
- The only ring-plus-watch wearable found (Wrist2Finger) uses an IMU ring and dry-electrode EMG on the watch, not ECG — [arXiv 2510.04122](https://arxiv.org/pdf/2510.04122)
- An on-demand design with a floating fingertip electrode tethered to an armband exists. It is touch-to-measure, not continuous, so it is excluded by the user's 24/7 requirement — [ResearchGate 391450029](https://www.researchgate.net/publication/391450029_Wearable_armband_with_a_floating_mobile_exploratory_electrode_at_fingertip_for_on-demand_touch-and-measure_multilead_electrocardiography)
- Sussex EPS sensors detect body potential changes from movement at a distance, even through a wall. This is evidence that the body's potential against the environment carries large movement-related signals — [Sussex 2008](https://sro.sussex.ac.uk/id/eprint/31183/)

### Inferences
- **Conductive textiles** (silver-plated shirt or sleeves joining the arms, conductive thread): an ohmic path between the arms that closes the measurement loop exactly like a cable. Flag it as "wire in disguise".
  - A middle option would be a capacitive link through a large conductive area in clothing, e.g. a vest panel coupling to one arm's device. That is still a physical conductor between the two sides. Flag it the same way.
- **BCC:** galvanic or capacitive HBC at 10–100 MHz can synchronise clocks (sub-µs), possibly better than ESP-NOW. It might also let one device measure the other's ground offset at the carrier frequency. It cannot provide a DC–40 Hz reference without itself becoming the ECG measurement path. I found no source attempting this.
- **Environment coupling:** a deliberate, large, fixed reference object would make the room reference better defined, e.g. a bed frame or desk plate connected to the bracelet by its own capacitance. That only works when the user is near it, so it suits sleep (a bedside "earth" plate), not 24/7 ambulatory use.
- A ring on the opposite hand is electrically identical to a bracelet on that wrist (same limb potential). It is not a new principle.

### Gaps
- No paper found that uses BCC or HBC to transfer an ECG reference potential between two limbs.
- No quantitative study found of the body-to-room potential (V_cm) spectrum during daily activities in the 0.5–40 Hz band. This is the number that would size the calibration accuracy the two-bracelet plan needs.

## 5. Single-limb / far-field / novel approaches (single-arm ECG, upper-arm bands, arrays, Laplacian, long averaging) and why the same-wrist and biceps–triceps tests failed

### Takeaway
The literature consistently shows the ECG gradient along one arm is tiny: tens of µV on the upper arm, falling to about 1 µV near the elbow, and roughly 0 dB SNR from about the elbow down to the wrist. Upper-arm bipolar bands work, at a few tens of µV, with SNR strongly dependent on lead orientation and EMG. Daily-life armbands deliver usable QRS more than 75% of the time (median), best during sleep. The user's same-wrist result (no signal above ±7 µV after 312 beats) is consistent with an expected same-wrist signal well below 1 µV. The biceps–triceps test was marginal rather than conclusive: the expected upper-arm signal is about 10–50 µV, and the artefact level was ±10 mV.

### Cited Findings
- Wearable single-arm electrocardiograph (Univ. Pavia):
  - amplitude in the upper arm decreases with distance from the heart but stays identifiable up to the elbow;
  - R-peaks are on the order of 10^-5 (upper arm), dropping to 10^-6 near the elbow (snippet; units probably volts, so ~10 µV to ~1 µV).
  — [IRIS Unipv](https://iris.unipv.it/handle/11571/1549613); [Unifind](https://unipv.unifind.cineca.it/resource/item/618231)
- Single-arm ECG study (2023, 30 subjects, lead I reference): R-wave amplitude and SNR compared with lead I; RR intervals correlated with lead I at R = 0.9942 — [PubMed 37447668](https://www.pubmed.gov/37447668/); [PMC10346735](https://pmc.ncbi.nlm.nih.gov/articles/PMC10346735)
- A wrist-ECG paper notes that a watch location makes ECG difficult because electrodes must sit on either side of the heart; its single-arm estimate drops to 0 dB SNR around the elbow (snippet) — [IEEE 8432430](https://ieeexplore.ieee.org/document/8432430/); [DTU Orbit PDF](https://orbit.dtu.dk/files/153509472/08432430.pdf)
- Ulster arm-ECG work (Escalona, Lynn, McEneaney):
  - 153-subject clinical study: bipolar arm-ECG SNR is consistently stronger on the upper arm with gelled electrodes — [Ulster Pure](https://pure.ulster.ac.uk/en/publications/wrist-and-arm-body-surface-bipolar-ecg-leads-signal-and-sensor-st/)
  - dry: upper arm 42.6 vs wrist 13.1; gelled: 89.3 vs 5.2 — [CinC 2017](https://www.cinc.org/archives/2017/pdf/071-458.pdf)
  - wireless arm band for long-term rhythm surveillance — [Ulster Pure](https://pure.ulster.ac.uk/en/publications/wireless-arm-wearable-sensor-band-for-long-term-heart-rhythms-sur/); [Arm-ECG wireless sensor system](https://www.researchgate.net/publication/337077386_Arm-ECG_Wireless_Sensor_System_for_Wearable_Long-Term_Surveillance_of_Heart_Arrhythmias)
  - six bipolar pairs around the upper-arm circumference at 30° steps (18 subjects) to find the best orientation around the mid-upper-arm-circumference (MUAC) line — [PMC9572383](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9572383/)
- Zaragoza armband (Lázaro et al.):
  - 3-channel dry-electrode upper-arm ECG with no obstructive leads (IEEE TBME 2020);
  - 24 h simultaneous recordings with a Holter in 10 subjects; suitable for daily heart-rate monitoring, especially in sleep and low motion;
  - usable QRS data in more than 75% (median) of daily-life recordings; EMG artefacts during movement;
  - the low amplitude makes upper-arm ECG highly susceptible to EMG.
  — [ResearchGate TBME](https://www.researchgate.net/publication/340643131_Wearable_Armband_Device_for_Daily_Life_Electrocardiogram_Monitoring); [EMBC 2019 PDF](https://diec.unizar.es/~laguna/personal/publicaciones/LazaroEMBS2019.pdf); [Zaguan](https://zaguan.unizar.es/record/89888?ln=en); [Nanbiosis](https://www.nanbiosis.es/wearable-armband-device-for-daily-life-electrocardiogram-monitoring/)
  - respiratory rate was also derived from the armband ECG — [TBME 68(3) 2021](https://diec.unizar.es/~laguna/personal/publicaciones/ResRateFromArmbBand.pdf)
- Capacitive upper-arm armband ECG — [Rachim & Chung 2016](https://researchr.org/publication/RachimC16/bibtex)
- Proximal limb-electrode placement study: wrist ECG average SNR 46 dB vs chest 55 dB. This is with standard limb leads (electrodes on both limbs), not single-wrist — [ResearchGate 23269745](https://www.researchgate.net/publication/23269745_Proximal_placement_of_limb_electrodes_a_potential_solution_for_acquiring_standard_electrocardiogram_waveforms_from_monitoring_electrode_positions)
- A patent exists for a single-arm ECG measurement device and method (content not retrieved) — [USPTO 12635927](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/12635927)

### Inferences
- **Why the same wrist fails.** Below the shoulder the arm is a dead-end volume conductor: almost no cardiac current enters it, so it is nearly equipotential with the shoulder junction. The along-arm gradient falls from about 10 µV-scale in the upper arm to about 1 µV at the elbow, and must be lower still across 4 cm at the wrist. The user's ±7 µV average residual (312 beats) is therefore about one order of magnitude too noisy.
  - Reaching ±0.3 µV residual would need about (7/0.3)² ≈ 540× more beats, about 170,000 beats or about 40 h.
  - Even then it would give only an average template, not a beat-by-beat ECG.
  - "Very long averaging" is therefore not a route to a continuous ECG.
- **Why the biceps–triceps test was inconclusive.**
  - The expected signal is about 10–50 µV, and it depends strongly on pair orientation around the arm (Ulster found orientation matters).
  - Artefacts were ±10 mV, which limits detection to tens of µV even after averaging.
  - Timing smearing: the reference was the finger PPG upstroke, and pulse arrival time jitters by about ±10–20 ms.
  - The -28/+20 µV deflection at 0–90 ms after the finger upstroke falls about 300–390 ms after the expected R wave, i.e. in the late-T-wave window. It could be a T wave rather than a mechanical artefact; worth re-checking with the wired lead I recorded at the same time.
  - A better test: gel electrodes 10–15 cm apart along the upper arm (shoulder/deltoid to mid-arm, medial side), several orientations, at rest, with a wired lead I as the timing reference.
- **High-density arrays / Laplacian.** Spatial Laplacian filtering amplifies local sources (EMG) and suppresses smooth far fields. At the wrist it would remove the very cardiac far field one wants. No source found reporting Laplacian ECG from a single wrist.
- **Upper-arm band.** This is the only measured, single-limb, cable-free continuous option with literature support: one device with all electrodes on the left upper arm. It is not a wrist device, and amplitude is ~10–50 µV against ~700 µV for lead I. It is DIY-feasible with the ADS1292R (2 channels), gel electrodes and the RLD electrode on the same band. It is plausible for heart rate and rhythm (AF) at rest and during sleep. The waveform is not equivalent to lead I.

### Gaps
- Exact µV amplitudes per position from the Pavia and 2023 single-arm studies (full texts blocked).
- No quantitative data found for 4 cm same-wrist spacing.
- No source found for high-density wrist arrays aimed at cardiac far-field.

## 6. ML reconstruction of ECG from PPG or from single-lead wrist signals (ESTIMATED, excluded by the user's requirement)

### Takeaway
A large literature reconstructs ECG waveforms from PPG with deep networks: CycleGAN/CardioGAN, P2E-WGAN, PPG2ECGps, lightweight networks of about 40k parameters, and diffusion/transformer models. The output is an estimate learned from paired data, not a measured cardiac electrical signal. It cannot reveal electrical events absent from the optical pulse (e.g. conduction abnormalities), so it is excluded by the user's requirement and must be flagged as such.

### Cited Findings
- Scoping review of deep learning for PPG (2024): ECG reconstruction from PPG is of growing interest, using CycleGAN with dual discriminators, diffusion-Transformer generators, and peak alignment between PPG and ECG R-peaks — [arXiv 2401.12783](https://arxiv.org/pdf/2401.12783)
- Lightweight PPG-to-ECG network of about 40k parameters, with diagnosis-oriented training and compression for wearables — [arXiv 2012.04949](https://arxiv.org/html/2012.04949v5)
- PPG2ECGps: a subject-specific W-Net that avoids pulse-arrival-time alignment — [PMC10295332](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10295332/)
- Guo et al. 2024 list the existing approaches (encoder-decoder, BiLSTM, PPG2ECGps, P2E-WGAN, CardioGAN, Performer, etc.) and propose reconstructing missing ECG segments — [PMC11048151](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11048151/)
- A wrist-focused 2024 paper identifies motion artefacts and pulse-transit-time misalignment as core difficulties — [Sensors 24(18):6046](https://mdpi.com/1424-8220/24/18/6046)
- Patent on ECG reconstruction from PPG — [USPTO 12539052](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/12539052)
- Related: 12-lead reconstruction from 3 leads with a VAE (also estimation) — [arXiv 2510.11442](https://arxiv.org/pdf/2510.11442)

### Inferences
- These methods are useful as a companion display (an "estimated ECG" label), but they fail the requirement. The user's MAX30101 already gives measured PPG and pulse timing. Anything reconstructed from it should be labelled estimated in the UI and in any doctor report.

### Gaps
- No 2025–2026 systematic review dedicated to wrist PPG-to-ECG was found in this session.

## 7. Overall verdict per approach (physics plausibility at the wrist, expected SNR, beginner feasibility, parts)

### Takeaway
No alternative principle beats a galvanic potential difference between the two arms. The only measured routes compatible with "no cable between the wrists" are:
- (a) the current two-floating-bracelet plan, which is physically possible but limited by calibrating each device's stray coupling to the room during movement;
- (b) a single upper-arm band, which is measured and continuous but not wrist-based, at about 10–50 µV.
Magnetic sensing, same-wrist bipolar leads and long averaging are not viable. ML reconstruction is estimation.

### Cited Findings
- Wrist EPS ECG with two sensors, one per wrist — [Harland et al. 2003](https://ui.adsabs.harvard.edu/abs/2003MeScT..14..923H/abstract)
- Upper-arm armband usable more than 75% of daily life (median) — [Lázaro EMBC 2019](https://diec.unizar.es/~laguna/personal/publicaciones/LazaroEMBS2019.pdf)
- Single-arm signal about 0 dB SNR near the elbow — [IEEE 8432430](https://ieeexplore.ieee.org/document/8432430/)
- MCG about 50 pT at the chest; best OPM 10–20 fT/√Hz — [PMC11139488](https://pmc.ncbi.nlm.nih.gov/articles/PMC11139488/); [Adv. Opt. Technol. review](https://www.frontiersin.org/articles/10.1515/aot-2020-0027/pdf)
- NV-diamond cardiac work needed hundreds to thousands of averaged beats even at the chest — [arXiv 2601.18843](https://arxiv.org/abs/2601.18843)

### Inferences
Verdict table (my synthesis):

| Approach | Physically plausible at wrist? | Expected signal / SNR | Maturity / evidence | DIY for a beginner (parts) |
|---|---|---|---|---|
| Two floating bracelets, one electrode each, room as reference, 50 Hz calibration (current plan) | Yes in principle: each wrist carries roughly ±0.3 mV (unipolar-limb scale) against a distant reference | ECG × k (k≈0.05–0.3) ⇒ ~20–100 µV per side on top of V_cm (50 Hz tens–hundreds of mV; movement transients up to V). Lead I recoverable only if the k1/k2 ratio is right to about 1e-4 during movement | Two-module wireless ECG reported (Jung et al. 2021, cited by the caller); calibration under movement not demonstrated in sources found | Feasible now with the parts in hand (ADS1292R ×2, XIAO ESP32-S3 ×2, gel). Test at rest and in sleep first |
| Same as above with EPS/EPIC or capacitive electrodes | Same reference problem; worse source impedance | Same or worse, more motion artefacts | Sussex wrist EPS 2003 (cable status unknown) | Hard: electrometer op-amps, guarding; EPIC parts availability unknown |
| Off-body EPS (bedside) | Not wrist-worn | Remote ECG up to 1 m reported | Lab demonstrations 2002–2008 | Hard; only for sleep/bedside |
| Wrist or forearm magnetocardiography (OPM, NV, TMR, fluxgate) | No | Est. 10–100 fT at the wrist vs ≥10 fT/√Hz (OPM, shielded) and ≥pT/√Hz (NV/TMR unshielded); µT motion pickup from Earth's field | Chest MCG only; NV still averaging thousands of beats | No |
| Same-wrist bipolar (4 cm), wrist arrays, Laplacian, long averaging | No for continuous ECG | ≪1 µV; ~40 h of averaging for a template | Literature: 0 dB SNR near elbow; user's own test negative | Already tried; stop |
| Upper-arm band (bipolar, 2–3 channels) | Not wrist, but one limb, no cable between arms, measured | ~10–50 µV, EMG-limited; best at rest and in sleep | Lázaro 24 h vs Holter; Ulster 153 subjects | Feasible: ADS1292R + 3 gel electrodes on a sweatband on the upper arm; try several orientations |
| Conductive garment linking arms | Yes (it is a wire) | Like lead I | Textile ECG common | Easy but VIOLATES the no-wire constraint, flag |
| BCC/HBC ring–watch link | Data/clock only, no ECG reference | n/a | No source for reference transfer | Not useful for the reference; may help sync |
| PPG→ECG ML | n/a (estimated) | n/a | Many papers | Excluded: estimated, not measured |

- Suggested next experiment for the current plan, to size the real risk: record both floating bracelets plus a wired lead I reference at the same time. Then quantify the residual V1/k1 − V2/k2 − leadI while sitting, then waving the arms, walking, and walking on carpet. The residual against movement is the number that decides feasibility.

### Gaps
- No source found that measures the stability of each wrist device's stray-capacitance ratio (k1/k2) during real movement; this is the key unknown for the user's design.
- Jung et al. (Electronics 2021) was not re-checked in this session; its handling of the reference and its motion performance should come from the researcher covering the standard two-module design.
