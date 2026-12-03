# Electrode–skin electrochemistry, motion artifacts and electrode materials for 24/7 single-electrode (floating) wrist ECG

Scope note: these notes cover the electrode–skin interface only. They judge how much of the observed per-unit noise (4–6 mV rms, mostly 1–5 Hz, uncorrelated between two units 3–4 cm apart, subject at rest) could come from the interface. Assignment context used as "user data": with a standard wired amplifier, two Ag/AgCl gel electrodes 4 cm apart on the same wrist showed raw noise of about ±1 mV, and no ECG (< ~7 µV) after averaging 312 beats. Solutions using a cable between the wrist units are excluded throughout.

## Q1. Electrode–skin interface physics and chemistry (half-cell potentials, offset drift, polarisation, skin potential, EDA, intrinsic noise wet vs dry)

### Takeaway
The interface carries large DC terms: a half-cell potential of hundreds of mV, a skin "barrier" potential of about 30 mV, and pair offsets up to 100 mV allowed by AAMI EC12. Its intrinsic noise at rest, however, is microvolt-scale: 1–20 µV rms per electrode pair over 0.5–500 Hz for gel electrodes, with a 1/f^α spectrum (α ≈ 1.5–2). Dry metal electrodes are tens to a few hundred µV peak-to-peak. That is 2–3 orders of magnitude below the 4–6 mV rms seen per floating unit.

### Cited Findings
**Half-cell potentials and stabilisation**
- Standard reduction potentials (V vs SHE, 25 °C, unit activity), which set the scale of electrode half-cell potentials:

  | Couple | E° (V) |
  |---|---|
  | AgCl/Ag | +0.22233 |
  | Ag⁺/Ag | +0.7996 |
  | Au⁺/Au | +1.83 |
  | Au³⁺/Au | +1.52 |
  | Pt²⁺/Pt | +1.188 |
  | Cu²⁺/Cu | +0.337 |
  | Sn²⁺/Sn | −0.13 |
  | Ni²⁺/Ni | −0.257 |
  | Fe²⁺/Fe | −0.44 |
  | Cr³⁺/Cr | −0.74 |
  | Zn²⁺/Zn | −0.7618 |
  | Ti²⁺/Ti | −1.63 |
  | Al³⁺/Al | −1.662 |

  Stainless steel, titanium, gold and carbon are passive or "polarisable" in practice. They take an ill-defined mixed potential, not the tabulated value. — [Wikipedia, Standard electrode potential data page](https://en.wikipedia.org/wiki/Standard_electrode_potential_(data_page))
- Ag/AgCl's half-cell potential is about 0.22 V, and about 0.20 V in saturated electrolyte. With two matched Ag/AgCl electrodes the half-cell potentials cancel in a differential loop. — [lecture/secondary summary of Neuman (Webster, Medical Instrumentation, ch. 5)](https://www.uomus.edu.iq/img/lectures21/MUCLecture_2023_101522372.pdf) (secondary source; Neuman's original chapter could not be retrieved)
- When electrolyte is first applied to a bare metal, the contact potential is "initially unstable" and its noise decays roughly exponentially. Times to reach amplifier-level noise:
  - Ag–AgCl: within 1 min (the only metal tested that was stable this fast);
  - plain silver: about 1 h;
  - stainless steel: about 3 h.

  Once stabilised, electrodes of different metals placed face to face showed < 1 µV rms (0.5–500 Hz), and different metals with the same gel showed no noise difference on skin. — [Huigen, Peper & Grimbergen 2002, Med Biol Eng Comput 40:332–338](https://www.biosemi.com/publications/pdf/ElectrodesMBEC.pdf)

**Offset, drift, polarisation**
- AAMI EC12 limits for disposable ECG electrodes (pair, gel-to-gel), as reported by secondary sources:
  - DC offset ≤ 100 mV;
  - 10 Hz impedance: mean ≤ 2 kΩ, no single pair > 3 kΩ;
  - combined offset instability and internal noise ≤ 150 µV p-p. Sources disagree on the window: one says over 5 min, a patent says after 1 min stabilisation;
  - defibrillation overload recovery: ≤ 100 mV at 5 s, with a slope < 1 mV/s.
  — [CASRAI telemetry electrode guide](https://casrai.org/guides/what-are-telemetry-electrodes); [US patent 12655331 citing ANSI/AAMI EC12:2000/(R)2015](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/12655331). Not verified against the standard text.
- In 1-hour recordings, wet Ag/AgCl was the only electrode type whose low-frequency noise exceeded the thermal noise of its coupling impedance, because of "1/f-like low-frequency drifts of the Ag/AgCl offset (half potential mismatch)". — [Chi, Jung & Cauwenberghs 2010, IEEE Rev Biomed Eng 3:106](https://isn.ucsd.edu/pub/papers//rbme10.pdf)
- Electrode offset voltages "can reach the hundred-mV scale". CMOS/JFET bias currents (pA) give only about 10 µV of DC across tens of MΩ, provided a resistive DC path exists. — [Joutsen et al. 2024, Sci Rep 2024 (PMC11024137)](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)

**Skin potential**
- The epidermal barrier layer generates a potential, with the outside negative. It is typically about 30 mV. Stretching the skin lowers it to about 25 mV, and this roughly 5 mV change is the motion artifact (Webster 1984; Tam & Webster 1977). — [Liu 2007 PhD thesis, Univ. Maryland, §2.2.1](https://drum.lib.umd.edu/bitstreams/02ac3525-ca33-4a93-8beb-db8050982e69/download)
- Skin potential change and skin impedance change both grow logarithmically with stretching force (de Talhouet & Webster 1996). — [Liu 2007](https://drum.lib.umd.edu/bitstreams/02ac3525-ca33-4a93-8beb-db8050982e69/download)

**Electrodermal (sweat-gland) activity**
- EDA spectral power rises mainly in 0.045–0.15 Hz, with little power above about 0.25 Hz. Another study reports 0.03–0.5 Hz under mental workload. — [Posada-Quintero et al. 2016, Ann Biomed Eng](https://biosignal.uconn.edu/wp-content/uploads/sites/2503/2018/09/09_Posada_2016_AnnalsBME.pdf) (attribution from search summary; not read in full)
- Skin potential is the endosomatic EDA measure: a voltage between two electrodes with no applied current. — [Wikipedia, Electrodermal activity](https://Www.Wikipedia.org/wiki/Skin_conductance)
- Hydrogel electrodes "tend to dry the skin", which makes them "more dependent on sweat gland activity and, consequently, on psychological influences". — [Huigen 2002](https://www.biosemi.com/publications/pdf/ElectrodesMBEC.pdf)

**Intrinsic noise, wet (gel) electrodes: Huigen 2002** — [source](https://www.biosemi.com/publications/pdf/ElectrodesMBEC.pdf)
- Noise per electrode pair on the inner forearm: 1–20 µV rms over 0.5–500 Hz, depending on skin treatment, across 15 subjects. The skin was lightly abraded (20 strokes of fine sandpaper) and cleaned with alcohol.
- The spectrum is 1/f^α below 30 Hz, with 1.5 ≤ α ≤ 2.0. It falls to the 1 µV/√Hz level somewhere between 10 and 100 Hz.
- The noise is "much higher" than the thermal noise of the electrode impedance. It originates mainly at the electrolyte–skin interface and the upper skin layers.
- Wet-gel electrodes (3M Red Dot 2255) were quieter than hydrogels (Red Dot 2330, Blue Sensor). Wet-gel noise fell to a stable value after about 20 min. Hydrogels showed a one-decade spread between subjects and did not decline over time.
- Noise scales as 1/√(area).
- At rest, EMG was negligible against the 1/f electrode noise; EMG matters only above about 10 Hz with muscle tension.

**Intrinsic noise, dry metal and polymer electrodes: Joutsen 2024** — [source](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)
- Setup: 20 mm diameter dry electrodes, two of them 120 mm apart on the medial forearm.
- Peak-to-peak noise: stainless steel 166 µV; silver 197 µV; platinum 219 µV; silver fabric 264 µV; conductive polymer 408 µV. The amplifier alone was 6.98 µV.
- Fitted interface parameters at 10 min:

  | Electrode | Rd | Cd |
  |---|---|---|
  | Stainless steel | 0.122 MΩ | 60.5 nF |
  | Silver | 0.593 MΩ | 59.3 nF |
  | Platinum | 0.418 MΩ | 5.44 µF |
  | Conductive polymer | 2.02 MΩ | 4.64 nF |
  | Fabric | 7–9 MΩ | 0.4–0.7 nF |

**Dry and capacitive electrodes: noise model (Chi 2010)** — [source](https://isn.ucsd.edu/pub/papers//rbme10.pdf)
- Noise has two parts. The amplifier voltage noise is scaled up by the coupling impedance. The "typically more significant" part is the net current noise (amplifier current noise plus the thermal noise of the coupling conductance) flowing into the coupling impedance.
- Through cotton, capacitive electrodes are dominated by the resistive, noisy cotton layer.
- Searle & Kirkup 2000 compared wet, dry and insulating electrodes:
  - dry and insulating electrodes picked up 40 dB and 34 dB less interference than wet ones;
  - they started with more motion artifact, but by the end of the trials had 8.2 dB and 6.8 dB less artifact than wet electrodes;
  - dry-pair impedance fell roughly exponentially and levelled off after about 200 s.
  — [Searle & Kirkup 2000, Physiol Meas 21:271 (abstract)](https://www.deepdyve.com/lp/iop-publishing/a-direct-comparison-of-wet-dry-and-insulating-bioelectric-recording-srG6foDFCZ)

### Inferences
- In a floating single-electrode unit, the input sees the sum of:
  - the electrode half-cell potential;
  - the gel–skin junction;
  - the roughly 30 mV epidermal potential;
  - the body's potential relative to the unit's own ground.

  Only the first three are electrochemical. Their DC values are irrelevant to the noise (they are constants). Their fluctuations are the 1/f noise above (µV) and stretch-induced skin-potential changes (mV, Q2).
- The 1/f^α shape (α 1.5–2) matches the observed concentration of noise at 1–5 Hz. But integrating even the worst case (20 µV rms per pair over 0.5–500 Hz) gives at most about 14 µV per electrode in the 1–5 Hz band. That is ≥ 280× below the observed 3.9–5.8 mV rms, i.e. < 0.002 % of the noise power.
- Observed drift: the memory notes say the units drifted at tens of mV/s to a rail. Electrochemical offsets drift by mV over minutes to hours (Chi 2010; Huigen's stabilisation over 1–3 h for non-AgCl metals). So the observed drift rate is not electrochemical. It fits an input with no DC path being charged by amplifier bias current.

### Gaps
- No primary source retrieved for quantitative Ag/AgCl offset drift (mV/h) on skin. Chi 2010 describes it only qualitatively; EC12's "offset instability" limit (150 µV p-p) is the closest number.
- No retrieved value for the half-cell or open-circuit potential of carbon or conductive rubber electrodes.
- Skin-potential-response amplitudes in mV at the wrist (as opposed to conductance in µS) were not found.
- IEC 60601-2-47 electrode clauses could not be retrieved.
- TIGA-MED electrode details (gel type, gel area) were not found. Huigen's data suggest that if they are solid hydrogel, their noise sits at the high end of 1–20 µV.

## Q2. Motion artifacts: mechanisms, magnitudes, frequency band, mitigation; correlation between wrists; floating vs single-ended

### Takeaway
The dominant motion artifact is the skin itself: stretch or pressure changes the roughly 30 mV epidermal potential by 5–10 mV, up to 17 mV at 6 % strain. Its energy sits at 0–5 Hz, overlapping the ECG band. It is produced locally under each electrode, so it is essentially uncorrelated between two wrists, and between two sites 3–4 cm apart, unless the movement is common to both. Mitigations (abrasion, puncture, pressure, padding, adaptive filtering) give factors of about 2 to about 25, but not a reduction to µV in daily life. A floating-ground architecture adds a different, non-electrochemical artifact path: changes in body electrostatic potential and in stray capacitance. A body-referenced measurement suppresses that path, but on a single wrist it also removes the ECG.

### Cited Findings
**Skin-stretch mechanism and magnitudes** — [Liu 2007 thesis](https://drum.lib.umd.edu/bitstreams/02ac3525-ca33-4a93-8beb-db8050982e69/download), unless noted
- Tam & Webster 1977 (IEEE TBME 24(2):134–139, [Wikidata](https://www.wikidata.org/wiki/Q43775368)) found the change in skin potential to be the major source of motion artifact.
- Ödman & Öberg 1982: potentials generated by skin deformation beneath the electrode dominate. Gel movement and impedance variation are not the main cause.
- Webster 1984 concluded the major artifact "arises from the skin and not the electrode".
- Skin stretch can change the skin potential by "5–10 mV compared to the 1 or 2 mV ECG signal". — [An et al. 2022, Sensors 22:5493](https://pure.hw.ac.uk/ws/portalfiles/portal/55495353/sensors_22_05493.pdf), quoting Tam & Webster.
- Burbank & Webster 1978: the artifact "can reach up to 17 mV when the skin strain is 6%".
- The main spectral range of motion artifacts targeted for suppression is 0–5 Hz. — [An et al. 2022](https://pure.hw.ac.uk/ws/portalfiles/portal/55495353/sensors_22_05493.pdf)
- Electrode movement (relative motion and lateral friction) is a separate mechanism. Transversal motion changes the coupling impedance (a microphone-like effect). Friction induces triboelectric charge, a current into the amplifier input that becomes voltage via the coupling impedance. Lower coupling impedance directly reduces the friction effect. — [Chi 2010](https://isn.ucsd.edu/pub/papers//rbme10.pdf)

**Mitigations**
- Abrasion: about 20 strokes of fine sandpaper reduce the skin-potential artifact from 5 mV to a negligible value. But the skin regrows in 24 h and the artifact returns, and a mild gel is needed against irritation. — [Liu 2007](https://drum.lib.umd.edu/bitstreams/02ac3525-ca33-4a93-8beb-db8050982e69/download)
- Puncture: 10 skin punctures of 0.5 mm cut the artifact from 5–10 mV to < 0.2 mV, with reddening and occasional blood droplets (Burbank & Webster 1978). — [Liu 2007](https://drum.lib.umd.edu/bitstreams/02ac3525-ca33-4a93-8beb-db8050982e69/download)
- Adaptive filtering: An et al. used an RLS adaptive filter with an impedance-pneumography reference (ADS1292R, 32 kHz carrier, same electrode pair). The reference was low-passed at 5 Hz. Its correlation with the artifact was |r| > 0.6 for five body motions, and the method suppressed artifacts with minimal ECG distortion. — [An et al. 2022](https://pure.hw.ac.uk/ws/portalfiles/portal/55495353/sensors_22_05493.pdf)
- Dry electrodes under motion: with a servo moving one forearm electrode 4 mm at 2 Hz, median SNR dropped:
  - solid metals: from 34–44 dB stationary to 26–31 dB;
  - conductive polymer: from 29–37 dB to 11–18 dB;
  - silver fabric: down to −2 to 8 dB.

  Post-R undershoot artifacts were 163–305 µV, above IEC 60601-2-25's 100 µV / 300 µV/s limits. — [Joutsen 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)
- Pressure, padding and support structure reduce dry/textile artifact (see Q4). — [Cömert et al. 2013, BioMed Eng OnLine 12:26](https://doi.org/10.1186/1475-925X-12-26); [support-structure study, BioMed Eng OnLine 2015](https://doi.org/10.1186/s12938-015-0044-2)

**Body electrostatic potential (relevant to the floating architecture)**
- The body is a good conductor, so a potential change caused by one body segment is detectable elsewhere on the body. Daily activities such as walking and standing up from or sitting down on a chair change body potential. — [electrostatic gait-sensing study, PubMed 29843414](https://pubmed.ncbi.nlm.nih.gov/29843414/)
- Body potential rose by more than 100 V after about 10 s of walking (DGIST study). — [ScienceDaily 2022](https://sciencedaily.com/releases/2022/11/221116133857.htm)
- Passive sensing exploits body-potential changes due to both triboelectric charging and body capacitance changes. — [Platypus passive electric-field sensing paper, 2016](https://www.winlab.rutgers.edu/~gruteser/papers/grosse2016platypus.pdf)

### Inferences
**Correlation between the two units' artifacts**
- Interface 1/f noise (Huigen) is generated independently at each interface, so it is uncorrelated by construction.
- Skin-stretch artifacts depend on local strain under each electrode (Ödman & Öberg). They will be largely uncorrelated between two wrists, and only partially correlated even 3–4 cm apart on the same forearm, e.g. during flexor-tendon movement under the inner wrist.
- EDA bursts are systemic (sympathetic), so they are time-correlated across sites but with site-dependent amplitude. Their energy (< 0.25–0.5 Hz) lies mostly below the 1–5 Hz band where the observed noise sits.
- So the observed low coherence (~0.15) is consistent with local interface or skin sources. Their known magnitude at rest (µV), however, is not.

**Floating vs single-ended**
- What each unit measures:
  - In a body-referenced measurement (a second skin electrode or an RLD electrode on the same unit), the input sees the difference between two skin sites: two interfaces (√2 more interface noise), with the body common-mode potential rejected.
  - In the floating scheme, the reference is the unit's ground, tied to body and room only by stray capacitances of a few to tens of pF. The return impedance is therefore GΩ at 1–5 Hz (e.g. 20 pF at 2 Hz ≈ 4 GΩ).
- Chi's model makes the current-noise × coupling-impedance term dominant in that regime. Any change in body electrostatic potential, or in a unit's stray capacitances (micro-movement, clothing, the hand nearby), couples in with a gain set by each unit's own capacitive divider, which differs between units and changes with movement.
- So the floating measurement has the same electrode–skin artifact sensitivity but is much more sensitive to electrostatic and capacitive disturbances.
- A body-referenced local measurement is quieter, but on one wrist it records the same-wrist ECG. The assignment's wired test found that < ~7 µV.
- This is the core dilemma: the low-impedance body reference that makes the unit quiet is exactly what removes the wrist-to-wrist signal.

**Size of skin-stretch artifacts at rest**
- Skin-stretch artifacts are of the right magnitude (5–17 mV) to explain mV noise during movement, but require strain. Sitting still, strains are small.
- The project memory notes say beat-locked pulse/mechanical deflections at the wrist and upper arm were only about 20–30 µV in earlier averaged tests. That suggests pulse-driven skin strain contributes µV, not mV, at rest.

### Gaps
- Tam & Webster 1977 original text was not retrieved. The 5 mV / 20-stroke and 24-h regrowth figures come via a thesis (Liu 2007).
- No source quantifies triboelectric cable or electrode artifacts in mV for wrist wear. The cited 1980s–2000s paper "Motion artifact from electrodes and cables" (Simakov & Webster) could not be downloaded.
- No published measurement of skin-stretch artifact specifically at the inner wrist, or during typing, gripping or finger flexion, was found.
- No published value for body-potential fluctuations (V) of a seated, still person in the 1–5 Hz band was found. This is needed to quantify the floating-ground path.

## Q3. Long-term (24–72 h to weeks) electrode options for the wrist, and what commercial wrist ECGs use

### Takeaway
- Clinical Ag/AgCl hydrogel works for 1–4 days but dries, irritates and must be replaced.
- Solid dry metals (stainless steel, platinum, silver) give the best dry SNR and the lowest dry motion artifact. Their impedance falls over hours of wear (sweat occlusion) to about 20 kΩ.
- Porous and textile electrodes are worse under motion.
- Emerging materials claim equal or better impedance and SNR than Ag/AgCl, mostly in short lab tests on the chest or forearm, not 24/7 wrist wear: graphene tattoos (days with a liquid bandage), PEDOT:PSS sponges and hydrogels, PPy hydrogels, liquid-metal patches (7 days).
- Every commercial wrist ECG (Apple, Withings, Samsung) is on-demand, about 30 s, closing the loop through a finger of the other hand. None records continuously from the wrist alone.

### Cited Findings
**Hydrogel Ag/AgCl**
- Event-monitor patch electrodes "are typically changed every three to four days" (Charuvastra 1998). — [Liu 2007](https://drum.lib.umd.edu/bitstreams/02ac3525-ca33-4a93-8beb-db8050982e69/download)
- One group states clinical recording with conventional electrodes is "typically limited to less than 1 h due to the drying of the conductive hydrogel". — [Lo et al. 2022, ACS Nano (PMC9413418)](https://pmc.ncbi.nlm.nih.gov/articles/PMC9413418/). This conflicts with routine 24–48 h Holter use and 3–4-day patch replacement, so it is likely an overstatement.
- Irritation:
  - Ag/AgCl wet-gel electrodes (3M) caused clear skin irritation after long-term wear, whereas a PPy-hydrogel patch did not. That patch improved SNR from 22.16 dB (Ag/AgCl) to 33.55 dB and was reusable after 2 months' storage. — [Tessier, Zhuo & Kabiri Ameri 2024, Biosensors 14:405](https://pmc.ncbi.nlm.nih.gov/articles/PMC11352425/)
  - Commercial electrodes' "acrylate adhesives and an occlusive backing … disrupt the stratum corneum and trap moisture, causing irritation" over 1–7 days. — [Lee et al. 2025, Adv Sci (PMC12767012)](https://pmc.ncbi.nlm.nih.gov/articles/PMC12767012/)
  - Ag/AgCl caused redness and minor irritation on hairy and shaven skin. — [Alsaafeen et al. 2026, Adv Sci (PMC13067809)](https://pmc.ncbi.nlm.nih.gov/articles/PMC13067809/)
- Hydrogel noise is higher and more variable than wet gel, by a one-decade spread. — [Huigen 2002](https://www.biosemi.com/publications/pdf/ElectrodesMBEC.pdf)

**Dry metal and polymer electrodes over 48 h: Joutsen 2024** — [source](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)
- Setup: 20 mm discs, 0.5–1.5 N mounting force.
- Impedance (1–100 Hz):
  - solid electrodes: about 3 MΩ in the first minute, then about 0.2 MΩ after 10 min, falling over 48 h from 100 kΩ to 20 kΩ;
  - porous electrodes: about 30 MΩ in the first minute, about 3 MΩ after 10 min, and 3–5 MΩ at 48 h.
- Median SNR at 0 / 24 / 48 h:

  | Material | Stationary | Movement |
  |---|---|---|
  | Stainless steel | 36.2 / 43.8 / 40.9 dB | 29.4 / 27.7 / 26.5 dB |
  | Platinum | 34.3 / 40.5 / 39.0 dB | 29.7 / 31.0 / 31.6 dB |
  | Silver | 36.2 / 38.5 / 36.5 dB | 30.0 / 20.4 / 24.2 dB |
  | Conductive polymer | 28.7 / 33.2 / 36.5 dB | 10.7 / 16.0 / 18.2 dB |
  | Silver fabric | 17–28 dB | −1.9 to 8.2 dB |

- Settling takes about 3–5 min. Impedance and SNR correlate at ρ ≈ −0.6.
- Dry electrodes need an input impedance above about 3 GΩ (up to about 7 GΩ for fabric) to avoid distortion.

**Textile electrodes**
- Silver-printed cotton/polyester electrodes on an elastic wrist strap gave ECG comparable to Ag/AgCl, but 6–9 mmHg was too little pressure. — [Sensors 2020, 20:6233](https://doi.org/10.3390/s20216233)
- An embroidered PET electrode with silver plus an ultrathin titanium passivation layer, moistened by water vapour from a reservoir, enabled long-term chest-belt ECG at rest and in motion. — [Weder et al. 2015, Sensors 15:1750 (PMC4327101)](https://pmc.ncbi.nlm.nih.gov/articles/PMC4327101/)
- Wet (sweaty) textile electrodes outperform dry ones, which drift and move. — [Front Cardiovasc Med 2021, EASI e-textile](https://doi.org/10.3389/fcvm.2021.806726)

**Capacitive / insulated electrodes**
- They need > GΩ inputs and unity-gain active shielding. Chi's active electrode used an LMP7702 with 5 pF input capacitance.
- They work through cotton, but motion and friction artifacts are the main barrier to ambulatory use. Wet sensors showed reduced but not eliminated artifacts compared with noncontact ones during activity.
— [Chi 2010](https://isn.ucsd.edu/pub/papers//rbme10.pdf)

**Graphene electronic tattoo: Kabiri Ameri et al. 2017, ACS Nano 11:7634** — [source](https://sites.utexas.edu/nanshulu/wp-content/uploads/sites/6035/2021/08/57.pdf)
- 463 ± 30 nm thick, about 85 % transparent, > 40 % stretchable.
- Its impedance (42 Hz–2 kHz) is "on par" with Ag/AgCl gel even though its area is about 0.245 cm² against the gel's 2.6 cm². A 13 µm graphene-on-PI version was more than 10× higher.
- ECG SNR was 15.22 dB against 11 dB for the gel. Motion artifacts were comparable to the gel's.
- Bare, it lasts "several hours"; with a liquid bandage it lasts "up to several days".

**Other emerging electrodes**
- PEDOT:PSS-coated PDMS sponge: impedance 6.7× lower than Ag/AgCl, and the ECG stayed visible under motion when Ag/AgCl's did not. — [Lo et al. 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9413418/)
- Self-adhesive liquid-metal (Galinstan) patch:
  - 7.35 kΩ·cm² at 10 Hz, more than 5× lower than Ag/AgCl;
  - 20.23 dB against 9.03 dB under motion;
  - more than 2.4× better adhesion after 7 days.
  — [Lee et al. 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12767012/)
- PEDOT:PSS hydrogel (PPHG), tested in 39 participants: fewer motion artifacts and higher SNR than Ag/AgCl. — [Alsaafeen et al. 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC13067809/)
- A 2026 review notes that thermosensitive adhesive electrodes completed 7-day ECG in small groups (TRL 5), and that irritation screening is often limited to cell assays. — [Zhang et al. 2026, Sensors 26:4998 (PMC13469190)](https://pmc.ncbi.nlm.nih.gov/articles/PMC13469190/)
- Microneedles: see the Burbank & Webster puncture result in Q2.

**Commercial wrist ECG devices**
- Apple Watch Series 4–6 have a titanium electrode in the Digital Crown and an "ultrathin chromium silicon carbon nitride layer" on the sapphire back crystal. A finger on the crown closes the circuit. — [Apple, Using Apple Watch for Arrhythmia Detection, Dec 2020](https://www.apple.com/healthcare/docs/site/Apple_Watch_Arrhythmia_Detection.pdf)
- Withings ScanWatch: the user keeps an index finger on the "stainless steel ring on the top case" continuously for 30 s, giving a single-lead ECG. — [Clinical validation study, PMC9384135](https://pmc.ncbi.nlm.nih.gov/articles/PMC9384135/); [Withings ScanWatch 2](https://www.withings.com/en-us/collections/scanwatch-2)
- Samsung Galaxy Watch: single-lead ECG uses the back sensor plus an electrode on the side button touched by a finger. — [consumer guide, thewatchesgeek](https://thewatchesgeek.com/best-smartwatches-with-ecg/) (low-quality secondary source; material not stated)

### Inferences
- For a 24/7 wrist band, dry solid metal (stainless steel, Pt, or Ti-passivated silver) at adequate pressure is the best-documented practical choice. It reaches about 20 kΩ after sweat accumulates, and its noise is around 100–200 µV p-p for a pair.
- Hydrogel Ag/AgCl gives a lower noise floor but needs replacement every 1–4 days and irritates the skin. That makes it suitable for experiments, not for a 24/7 product.
- The commercial devices' universal choice of on-demand finger closure confirms that no manufacturer records continuous ECG from one wrist. The physics in Q2 explains why.

### Gaps
- KardiaBand electrode material and the Fitbit electrode metal were not confirmed.
- No 24/7 wrist-specific (as opposed to chest or forearm) multi-day comparison of dry electrodes was found.
- Ionic-liquid gel electrodes and "self-adhesive dry" conductive-polymer electrodes were found only as abstracts without numbers.
- The parylene microneedle (5 N insertion), MWCNT/PDMS and CVD-graphene-on-Ag/AgCl (78 % lower impedance) results were seen only in an index without citable URLs, so they are not used here.

## Q4. Wrist band worn 24/7: sweat, hair, skin temperature, band pressure, recommended pressure and contact area, cleaning and reuse

### Takeaway
For dry or textile electrodes the literature converges on 15–20 mmHg (about 2–2.7 kPa) contact pressure. Below about 7–10 mmHg (about 1 kPa), motion artifacts rise sharply. Electrode noise scales as 1/√area, so larger areas are better. Sweat under an occlusive dry electrode lowers impedance over hours, and hair raises irritation and contact problems. No sources were found on cleaning or reuse protocols.

### Cited Findings
- Recommended pressure:
  - 15–20 mmHg for the most stable interface. Comfortable chest-strap pressure measured in 15 volunteers had a median of 14 mmHg (range 7–36). — [Joutsen 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/), citing [Cömert et al. 2013](https://doi.org/10.1186/1475-925X-12-26)
  - 15 mmHg is "required to avoid excessive motion artifacts"; too much tightness causes discomfort and affects circulation. — [Wearable smart textiles review, Sensors 2021, 21:4174](https://doi.org/10.3390/s21124174)
  - 10 / 20 / 30 mmHg corresponds to about 1.33 / 2.66 / 3.99 kPa. — [Evaluation of dry textile electrodes, BioMed Eng OnLine 2021](https://doi.org/10.1186/s12938-021-00905-4)
- Low-pressure thresholds:
  - flocked textile electrodes showed motion artifacts at 200 and 500 Pa, but not at 1000–4000 Pa during rest and deep breathing — [Sci Rep 2019 (s41598-019-42027-x)](https://doi.org/10.1038/s41598-019-42027-x);
  - the follow-up cubic flocked electrode reduced respiration artifacts at about 500 Pa — [Sci Rep 2022](https://doi.org/10.1038/s41598-022-24043-6);
  - silver-printed wrist electrodes at 6–9 mmHg gave fluctuating R amplitude — [Sensors 2020](https://doi.org/10.3390/s20216233);
  - fabric electrodes at 2–5 kPa: twill and satin weaves had lower, more stable impedance than plain weave — [Micromachines 2025, 16:821](https://doi.org/10.3390/mi16070821).
- Padding and support: inserting foam padding between the applied pressure and the electrode, or structures that restrict skin deformation around the electrode, changes motion artifact. — [Cömert et al. 2013](https://doi.org/10.1186/1475-925X-12-26); [support-structure study 2015](https://doi.org/10.1186/s12938-015-0044-2)
- Area: noise ∝ 1/√area, and large-area electrodes should be used if spatial resolution allows. — [Huigen 2002](https://www.biosemi.com/publications/pdf/ElectrodesMBEC.pdf)
- Sweat and hydration: solid dry electrode impedance falls from 100–200 kΩ to about 20 kΩ over 48 h of wear. — [Joutsen 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/). Wet gels hydrate the stratum corneum, whereas hydrogels dry it and increase dependence on sweat-gland activity. — [Huigen 2002](https://www.biosemi.com/publications/pdf/ElectrodesMBEC.pdf)
- Hair: Ag/AgCl adhesive electrodes caused redness on hairy and shaven skin. — [Alsaafeen 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC13067809/)
- Biocompatibility requirements for long-term electrodes include ISO 10993-10 (irritation) and ISO 10993-5 (cytotoxicity), washing fastness, reuse and no skin preparation. — [Weder et al. 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4327101/)

### Inferences
- A wrist band at 15–20 mmHg applied continuously is near the limit of 24/7 comfort, since venous pressures are about 10–20 mmHg. A small, locally padded electrode boss that concentrates pressure only under the electrode is the usual compromise. This is inferred from the textile literature, not tested at the wrist.
- Sweat under an occlusive metal electrode helps impedance but also creates an electrolyte film. Its slow changes in composition and thickness are a plausible source of mV-level baseline drift and of "wet-electrode-like" skin-stretch artifacts.

### Gaps
- No source found on skin-temperature effects on electrode offset or noise at the wrist.
- No source found on cleaning or disinfection and reuse between patients for dry wrist electrodes.
- No source found on wrist-specific hair effects for dry electrodes.
- No source found on recommended contact area for wrist bands specifically.

## Q5. Can chemistry or materials reduce per-unit uncorrelated noise from ~5 mV to tens of µV? Realistic best-case floor; how much of the observed noise is interface?

### Takeaway
At rest, the electrode–skin interface itself is already at the µV to tens-of-µV level for any decent electrode:
- Ag/AgCl gel pair: 1–20 µV rms;
- dry metal pair: about 170–220 µV p-p, roughly 30–40 µV rms.

So it can explain at most about 0.3–1 % of the observed 4–6 mV rms in amplitude, and far less in power. The user's own wired same-wrist test, with the same electrode type and skin, bounds the interface plus physiological noise of two electrodes at about ±1 mV peak. That leaves ≥ ~95 % of the floating-unit noise amplitude, and ≥ 99 % of its power, to non-electrochemical causes in the floating front-end. Material changes therefore cannot fix the observed 5 mV. During daily-life movement, however, skin-stretch artifacts of 5–17 mV per electrode are real, local and uncorrelated between the wrists. No material brings them reliably to tens of µV; documented mitigations give roughly 6–30 dB.

### Cited Findings
- Interface noise at rest:
  - gel electrodes: 1–20 µV rms per pair (0.5–500 Hz), 1/f^α with α 1.5–2, ∝ 1/√area — [Huigen 2002](https://www.biosemi.com/publications/pdf/ElectrodesMBEC.pdf);
  - dry electrodes: 166–408 µV p-p per pair (20 mm, forearm), against 7 µV for the amplifier — [Joutsen 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/).
- Movement artifacts: 5–10 mV for skin stretch, up to 17 mV at 6 % strain. Abrasion makes them "negligible" and puncture brings them below 0.2 mV, but the effect regresses within 24 h. — [Liu 2007](https://drum.lib.umd.edu/bitstreams/02ac3525-ca33-4a93-8beb-db8050982e69/download); [An et al. 2022](https://pure.hw.ac.uk/ws/portalfiles/portal/55495353/sensors_22_05493.pdf)
- After settling, dry and insulating electrodes had 8.2 dB and 6.8 dB less motion artifact than wet ones. — [Searle & Kirkup 2000](https://www.deepdyve.com/lp/iop-publishing/a-direct-comparison-of-wet-dry-and-insulating-bioelectric-recording-srG6foDFCZ)
- With solid dry metals, a 4 mm, 2 Hz electrode motion costs about 5–15 dB of SNR. — [Joutsen 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)
- For high-impedance (dry, capacitive) coupling, the dominant noise is current noise times coupling impedance. Low coupling impedance directly reduces friction (triboelectric) artifacts. — [Chi 2010](https://isn.ucsd.edu/pub/papers//rbme10.pdf)
- Assignment data:
  - floating units 3–4 cm apart on one forearm, at rest: 4–6 mV rms, mostly 1–5 Hz, uncorrelated;
  - wired amplifier with two gel electrodes 4 cm apart on one wrist: raw about ±1 mV, ECG < ~7 µV after 312 beats.

### Inferences
**Noise budget per unit, rest, 1–5 Hz band (order-of-magnitude)**

| Source | Expected per electrode | Basis |
|---|---|---|
| Electrode–electrolyte (Ag/AgCl, stabilised) | < 1 µV | Huigen face-to-face |
| Electrolyte–skin 1/f noise (gel or hydrogel) | ~1–14 µV rms | Huigen 1–20 µV per pair ÷ √2, mostly < 5 Hz |
| Same with dry metal | ~20–30 µV rms | Joutsen 166–219 µV p-p per pair, assuming rms ≈ p-p/6, ÷ √2 |
| EMG at rest | negligible below 10 Hz | Huigen |
| EDA / skin potential response | mostly < 0.25–0.5 Hz | Posada 2016; small in band |
| Skin-stretch, sitting still (pulse, tendons, breathing) | likely µV to tens of µV | project memory: beat-locked mechanical deflections of about 20–30 µV in averages |
| Interface + EMG + local artifacts, wired same-wrist test | ≤ ~0.2–0.3 mV rms per electrode | assignment: ±1 mV raw for a pair; ±1 mV ≈ 3σ, ÷ √2 |
| Observed floating unit | 3.9–5.8 mV rms | assignment / project notes |

- Even the generous upper bound (0.3 mV per electrode, which includes everything present in the wired test) explains ≤ ~5–8 % of the observed amplitude and ≤ ~0.5 % of the power.
- Caveats:
  - the wired test was at the wrist, while the floating test was on the forearm;
  - its bandwidth is unknown;
  - "±1 mV" is approximate.

  Even allowing a factor of 3 error, the interface share stays < ~25 % of amplitude.
- The remainder must arise in the floating architecture. Candidates:
  - amplifier bias and current noise into a GΩ capacitive return path;
  - the input walking to the rail and non-linearity (the project notes record L at the bottom rail 70 % of the time, with harmonic distortion of the hum);
  - body electrostatic potential and stray-capacitance changes coupling with a different gain into each unit.

  These are consistent with Chi's current-noise × coupling-impedance model and with the electrostatics literature, but a quantitative attribution needs a bench test, e.g. with the electrode replaced by an Ag/AgCl pair in saline, or a resistor to a "body" phantom.
- Realistic best-case single wrist electrode:
  - At rest: about 1–15 µV rms (fresh hydrogel or wet gel, ideally on lightly abraded skin) to about 20–40 µV rms (dry stainless steel or Pt after 10+ min of settling, at 15–20 mmHg), measured against a low-impedance body reference.
  - During daily-life movement: 0.1–10 mV transients. Representative values are the hundreds of µV post-R undershoots and 5–17 mV skin-stretch events. These are local and uncorrelated between wrists, so they will not cancel in an L−R difference.
  - Mitigations: dry metal with padding and pressure (~6–10 dB), adaptive filtering with impedance or accelerometer references (partial, |r| ≈ 0.6 references), and abrasion or puncture (not compatible with 24/7). Together they plausibly reach a factor of about 3–30. That is not enough to reach tens of µV during movement.
- Consequence for the project: for the wireless two-wrist concept, chemistry or material choices are not the limiting factor at rest. The front-end and reference architecture is. In motion, skin-potential artifacts (5–17 mV, local, uncorrelated) are a hard physiological floor about 100× above the needed tens of µV. An ECG of about 0.5–1 mV wrist-to-wrist can only be read beat-to-beat during quiet periods. Movement-heavy periods would have to be flagged and excluded, as commercial devices do implicitly by recording on demand at rest.

### Gaps
- No direct published measurement of the noise of a single floating electrode against its own floating ground at the wrist. The attribution above is by elimination.
- The bandwidth and exact rms of the user's wired same-wrist "±1 mV" raw noise are not known. A re-analysis of that file in 1–5 Hz would tighten the bound.
- No published 24/7 wrist data quantify the fraction of daily time "still enough" (artifact < 50 µV) for wrist-to-wrist ECG.
