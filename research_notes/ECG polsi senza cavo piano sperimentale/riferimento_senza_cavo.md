# Cable-free common reference for two floating wrist biopotential units: methods, physics limits and ranking (survey, Dec 2026)

Scope: how two battery-powered wrist units, each with ONE gel electrode and no conductor between them, could jointly measure lead I (φ_L − φ_R). This builds on, and does not repeat, `reports/ECG tra due polsi senza cavo.md` and `research_notes/ECG tra due polsi senza cavo/` (Jung 2021, Marcucci 2026, RBS sync, AC lead-off pilot, torso "artificial mains" node). Tags: **[calc]** = computed here from simple physics (script in the session scratchpad, not a published value); **[project data]** = the user's own recordings of 30 Nov–3 Dec 2026 (from the task brief and the project memory notes), not a publication; **[snippet]** = taken from a search-engine summary, full text not read. Firecrawl was out of credits during this session. MDPI, PubMed and arXiv pages were reached only partly; the PDFs read in full were Cohn 2012, Chi 2009, Chi 2010 and Ding 2025.

## 1. Distributed / "wireless-electrode" biopotential systems with independent floating grounds: how do they handle the reference, and what SNR do they reach?

### Takeaway
No published wireless-electrode system takes a difference across two nodes whose only galvanic contacts are separate. The groups split into three camps:
- **Local reference in each node.** The node has a second electrode a few cm away and records a local bipolar lead: KU Leuven EEG-Linx, Marcucci 2026, Hsieh 2019/2020.
- **A conductor in disguise.** A conductive fabric sheet serves as the common reference line (UCSD's "fully wireless" concept), or a common wire.
- **Explicit rejection of the floating option.** UCSD measured that a "purely parasitic" floating ground "is not suitable for any serious measurements".

The user's topology (one contact per unit, measured against the unit's own floating ground) does appear in the literature, but as a **body-motion sensor** (Cohn et al., UbiComp 2012). That paper is the best available description of what the bracelets actually record when no ECG is present.

### Cited Findings
- **KU Leuven EEG-Linx** (Ding, Hovine, Callemeyn, Kraft, Bertrand; IEEE Sensors J. 2025):
  - The nodes are "galvanically isolated from each other" (2 × 3 cm, ADS1299, nRF52833 BLE, 250 Hz, 250 mAh).
  - Each node "measures EEG signals relative to a local reference electrode (REF)" 3 cm away. A multi-node set-up is therefore "more akin to a bipolar montage".
  - "A common reference montage across nodes would require to connect the REF pins of all nodes to the same electrode."
  - The nodes have no DRL or ground electrode; the common mode is instead handled through the bias resistors, which lower the effective common-mode input impedance.
  - ADS1299 noise is below 1 µV rms. A synthetic 10 µV, 10 Hz sine was fed to 3 nodes for 2 h.
  - With 50 ppm oscillators at 2.048 MHz, the expected maximum phase drift is 2.57 × 10⁻³ rad/s without sync; it was reduced to "near-zero slopes" with a PTP-like protocol.
  - Source: [Ding et al. 2025 PDF](https://homes.esat.kuleuven.be/~abertran/reports/Ding_IEEESensors2025.pdf)
- **Same group, two behind-the-ear nodes.** Each has its own local reference "since there is no wire between the nodes", with PTP-like sync. — [bioRxiv 2025.03.15.643275](https://www.biorxiv.org/content/10.1101/2025.03.15.643275v1)
- **UCSD "fully wireless" sensor network** (Chi, Deiss, Cauwenberghs, BSN 2009):
  - The concept is a set of non-contact sensors "embedded in conductive fabric, serving as active signal reference". A "conductive sheet ... serves as a common-mode signal reference for all sensing nodes, actively driven to the average of each sensor node". The version actually built was a wired daisy chain.
  - On the floating case: "where the sensor ground is floating, the ability to handle large common mode signals at the front-end is crucial."
  - The noise figures relevant to a floating high-Z input:
    - a bias resistor bootstrapped to keep its current noise low needs "an impossibly high value (> 1 TΩ)";
    - their input diodes leak 6 pA;
    - in-band input noise is ~14 µV rms.
  - Source: [Chi et al. BSN 2009](https://isn.ucsd.edu/pub/papers/bsn09.pdf)
- **UCSD grounding comparison** (Chi, Ng, Kang, Kang, Fang, Cauwenberghs, Wireless Health 2010):
  - A capacitive "dummy" ground electrode "offers only a weak coupling, rendering the system susceptible to interference". Driving it with the common mode at gain −100 adds 40 dB of CMRR, and the driven capacitive ground "is as effective as a driven dry ground contact".
  - "A floating (purely parasitic) ground may also be used, but suffers from large 60Hz and other low frequency artifacts, and is not suitable for any serious measurements."
  - All electrodes in this system were wired to one base unit.
  - Source: [Chi et al. WH 2010](https://isn.ucsd.edu/pub/papers/wh2010.pdf)
- **Cohn et al., "An Ultra-Low-Power Human Body Motion Sensor Using Static Electric Field Sensing"** (UbiComp 2012; Microsoft Research / UW). This is the same circuit topology as the user's bracelet.
  - The sensor measures "the voltage across a capacitor (C_S) in which one side ... is connected to the body, and the other side ... is a small local ground plane on the sensor board". "Both the body and the local ground plane are capacitively coupled to the environment" through C_B and C_R.
  - Any change in charge or capacitance on either side shows up in V_S. They deliberately put DC charge on C_S with a bias current; triboelectric charge was found to be smaller than that.
  - A wrist unit (fabric strap contact, 4.4 × 4.4 cm) detects arm waving, walking, jogging, and even leg motion while the sensor itself is still.
  - Normal actions needed only 3–43× gain to swing rail to rail on 3 V, implying raw V_S of roughly 70 mV to 1 V (derived from their gain statement).
  - It works "indoors, outdoors, in a Faraday cage, and in a large open field at least 0.6 km from the nearest power lines". So these signals are electrostatic, not mains.
  - Source: [Cohn et al. 2012](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/11/CohnUbicomp2012_SEF.pdf)
- **Wrist-worn "human body capacitance" sensing (DFKI).**
  - A wrist-worn electrostatic unit can track leg exercises "even when the wrist is absolutely static" [snippet]. — [arXiv 2503.06311](https://arxiv.org/html/2503.06311v1)
  - Body capacitance to ground is "around 100 pF". — [Bian et al. survey, arXiv 2401.06000](https://arxiv.org/html/2401.06000v1)
- **Two-unit ECG without a shared ground (prior notes).** These designs give each unit two contacts:
  - Hsieh 2019 (two electrode pairs, independent grounds) — [PubMed 31779454](https://pubmed.ncbi.nlm.nih.gov/31779454/)
  - Hsieh 2020 (AM radio, lead I "clear with acceptable SNR") — [JINST 15 P08011](https://iopscience.iop.org/article/10.1088/1748-0221/15/08/P08011)
  - Marcucci et al. 2026, PPSNR (QRS peak-to-peak over noise peak-to-peak):
    - chest–chest: 19.7 ± 3.1 dB, R wave 0.35 mV;
    - chest–wrist: 15.3 ± 1.6 dB, R wave 0.24 mV;
    - wrist–wrist: 0.1 ± 0.9 dB, "not detectable".
    - Source: [MDPI Sensors 26(19):6039](https://www.mdpi.com/1424-8220/26/19/6039)
- **Hearing-aid binaural-EEG patents.** These are the closest "two separate ear units" analogue.
  - Each side's reference voltage can be sent wirelessly and used to reference the other side's EEG. — [US 9700261](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/9700261)
  - Another adds an optional reference terminal on the head's midline. — [US 9313585](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/9313585)
  - A third injects a bias signal from the other earpiece. — [US 12274561](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/12274561)
  - No validation data was found for any of the three [snippet-level].
- **Lead-wire-free 3-node UWB ECG** (Lv et al., Measurement 2026): inter-node error below 10 µs. It cites an earlier "independently powered electrodes ... human body as a common reference" scheme that is still unidentified. — [ScienceDirect](https://www.sciencedirect.com/science/article/abs/pii/S0263224126017537)

### Inferences
- **The literature shows a clean split.** Every working multi-node system either keeps a local reference per node or reintroduces a conductor; the KU Leuven paper states this outright. The single-contact/floating-ground topology has been published only as a motion and electrostatic sensor.
  - Cohn's own physics says the user's bracelets are first of all excellent **body-motion and charge sensors**: V_S responds to any change in C_B, C_R, C_S or charge.
  - The ECG has to be dug out from under that signal.
  - This matches the project data: 4–6 mV rms of 1–5 Hz "noise" per unit that is uncorrelated between units, plus a beat-locked feature at +290 ms that looks mechanical [project data].
- **Wireless transfer of "the reference voltage" adds nothing physical.** The hearing-aid patents (and Jung 2021, Marcucci's DSB-SC test, Hsieh's AM) send a **measured value**. That value is still each unit's own electrode measured against its own floating ground, so radio cannot remove the floating-ground ambiguity (see §3).
- **The SNR benchmarks that exist all come from units with two contacts each**: Marcucci 15–20 dB when one pair is on the chest; KU Leuven µV-level EEG with 3 cm local pairs. None exists for one contact per unit.

### Gaps
- The study Lv et al. cite ("independently powered electrodes ... human body as a common reference") could not be identified.
- No validation data was found for the hearing-aid binaural-reference patents.
- No paper reports the in-band (0.5–40 Hz) voltage spectrum of a wrist-worn single-contact unit at rest. Cohn reports only gains and qualitative traces.

## 2. Physics of a single floating electrode, and common-mode control without a shared wire (capacitive/driven ground planes, capacitive DRL, injected signals)

### Takeaway
For a floating single-electrode unit the measured voltage is v_i ≈ k_i·(φ_i − V_room) + E_hc,i + (unit-specific coupling terms):
- **E_hc** is the electrode–skin potential and its noise, and it enters with **gain ≈ 1**.
- The ECG enters only with **gain k ≈ 0.05–0.2**.
- Electrode noise and motion artifacts are therefore 5–20× (14–26 dB) more harmful than in a normal two-electrode ECG.
- Only the term k_i·ΔV_body is common to both wrists. Coupling changes multiplied by DC voltages (V_dc·δC/C, V_body,static·δk) are **unit-specific and cannot be cancelled by any L/R calibration**.

Active common-mode control (driven ground, capacitive DRL) works only against a large capacitance: 40–80 dB of loop gain in published systems, all using a wired common electrode or a large seat/bed textile. A wrist unit has only ~2–5 pF to the room against the body's 100–300 pF. It can therefore move the body by just ~1–5% of its drive voltage, and a "wireless DRL" between two wrist units is physically ineffective.

### Cited Findings
- **Body capacitance to the environment:**
  - ~100 pF — [arXiv 2401.06000](https://arxiv.org/html/2401.06000v1)
  - ~150 pF in the Purdue models — [arXiv 2011.00300](https://arxiv.org/pdf/2011.00300)
- **Capacitive-electrode motion artifacts come from the combined effect of DC voltages and coupling-capacitance changes.** An injected signal can track the capacitance changes and correct for them. — [Serteyn et al.](https://typeset.io/pdf/motion-artifacts-in-capacitive-ecg-measurements-reducing-the-2gtxe64md3.pdf); [ResearchGate](https://www.researchgate.net/publication/264902415_Motion_Artifacts_in_Capacitive_ECG_Measurements_Reducing_the_Combined_Effect_of_DC_Voltages_and_Capacitance_Changes_Using_an_Injection_Signal)
- **Triboelectric charges can couple ballistocardiographically (heartbeat-driven micro-motion) into capacitive ECG**, producing a beat-locked artifact (title-level). — [Uguz et al., METU](https://avesis.metu.edu.tr/yayin/fd27db77-c052-4989-80f1-b0ee6d0920a9/ballistocardiographic-coupling-of-triboelectric-charges-into-capacitive-ecg)
- **Electrode noise.** Surface (wet) electrode noise on subjects is **1–20 µV rms** depending on skin treatment. It originates mainly at the electrolyte–skin interface, scales as 1/√(area), and exceeds the electrode impedance's thermal noise. — [Huigen, Peper, Grimbergen 2002](https://link.springer.com/doi/10.1007/BF02344216) [abstract]
- **UCSD capacitive ground:**
  - driven capacitive ground at gain −100 gives +40 dB CMRR, as good as a driven dry contact;
  - a floating parasitic ground "suffers from large 60Hz and other low frequency artifacts".
  - Source: [Chi et al. 2010](https://isn.ucsd.edu/pub/papers/wh2010.pdf)
- **Fully capacitive DRL** (Haberman, Spinelli et al., 2015): Monte Carlo worst-case analysis allows a CDRL loop gain of **70–80 dB** while staying stable, with good recordings even from single-ended amplifiers. — [Inderscience](https://inderscience.com/offers.php?id=68051); [SEDICI](https://sedici.unlp.edu.ar/handle/10915/127572)
- **DRL loops have stability limits** that cap the CMRR gain (Guermandi et al., TBioCAS 2016). — [UniBo PDF](https://cris.unibo.it/retrieve/handle/11585/551032/e1dcb339-b036-7715-e053-1705fe0a6cc9/PP%20A_Driving_Right_Leg_Circuit_DgRL.pdf)
- **Large capacitive grounds in furniture:**
  - **Bed** (Lim & Park, 2005): a large conductive textile under the mattress was the "indirect-skin-contact ground", with lower quality and more motion/static artifacts than direct contact. — [KoreaScience](https://koreascience.kr/article/CFKO200533239334757.page?lang=ko)
  - **Chair:** a 35 cm² textile at 0.12 mm gives an estimated 258 pF of coupling. — [Su et al. 2021, PMC8225447](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8225447/)
  - **Car seat** with a driven seat textile: clothing "strongly influences the capacitive coupling". — [Chamadiya et al. 2011](https://www.scitepress.org/Papers/2011/31945)
- **Body static voltage.**
  - Lifting the foot during walking charges the body. The ESD standard ANSI/ESD S20.20 requires the floor-plus-footwear system to keep walking body voltage **below 100 V**.
  - Combinations above **350 V** have been reported, as has a case with body-to-ground resistance above 1 GΩ and walking voltage "well over 100 V".
  - Sources: [In Compliance 2026](https://incompliancemag.com/walking-the-line-the-interaction-of-flooring-and-footwear-in-walking-body-voltage-generation/); [ESDA](https://www.esda.org/news/understanding-footwear-and-flooring-in-esd-control/); [In Compliance tag page](https://incompliancemag.com/tag/walking-body-voltage/)
- **MCP602** (the user's new buffer op-amp): I_B 1 pA typical at 25 °C (20–60 pA at 85 °C); i_n 0.6 fA/√Hz; e_n 7 µVpp in 0.1–10 Hz; 29 nV/√Hz at 1 kHz. — [Microchip datasheet](https://www.farnell.com/datasheets/7390.pdf) [snippet-level]
- **ADS1292R** input bias current: ±200 pA at 25 °C, up to ±1 nA over temperature. — [TI](https://www.ti.com/document-viewer/lit/html/SBAS502C/electrical-characteristics-sbas459528)
- **A single DRL-free floating unit** with its own two contacts can show < 1.2 µVpp of interference if it is small (< 40 × 20 mm). — [Spinelli](https://www.researchgate.net/publication/357547481_Size_Constraint_to_Limit_Interference_in_DRL-Free_Single-Ended_Biopotential_Measurements)

### Inferences
**Lumped model [calc].** Unit i has an electrode (series EMF E_hc), a ground node coupled to the body (C_gb, tens of pF), to the room (C_ge, a few pF) and to mains wiring (C_gm, ~0.01–0.1 pF), and a bias resistor R between input and ground. Charge balance gives:

v_i = φ_b·C_ge/(C_ge + C_gb + C_in + 1/jωR) + E_hc·(C_gb + C_ge)/(ΣC) − V_mains·C_gm/ΣC + Q_i/ΣC

So:
- **Signal:** gain k_i(f) = k_i∞ · jωτ_i/(1 + jωτ_i), where τ_i = R·ΣC_i.
- **Electrode/skin EMF:** gain ≈ 1.
- **Unit-specific terms:** direct mains/E-field pickup (β_i = C_gm/ΣC) and charge/capacitance changes.

Referred to lead I, electrode noise is multiplied by 1/k ≈ 5–20. Huigen's 1–20 µV rms becomes 5–400 µV rms of lead-I-equivalent noise. At rest with good skin preparation and large electrodes that is acceptable against a 700 µV QRS; in motion, skin-stretch artifacts (mV) are hopeless.

**A ceiling on k from geometry [calc].** The space potential around an arm of radius 3 cm, with the room about 1 m away, falls off logarithmically. A plate 1–2 cm off the skin sits at 0.85–0.92 φ_b, so k_max ≈ 0.08–0.15; at 7 cm off the skin, about 0.34. A wrist-worn unit cannot get past ~0.1–0.2 without a protruding "antenna" or a shared surface (§4). The expected k·QRS is therefore 35–140 µVpp for the user's 700 µV QRS.

**The two mechanisms that most likely explain the measured noise [calc + project data].** Both scale with a DC voltage across a coupling that moves.
- **(a) Unit DC voltage × gap changes:** V_dc·δC/C. With the input at the rail (~1.5 V), δC/C of 1e-3 to 3e-3 (pulse, tremor, breathing changing the strap gap by µm) gives 1.5–4.5 mV. That matches the 3.9–5.8 mV rms per unit seen on the same forearm, with r = 0.18 [project data].
- **(b) Static body charge × coupling changes:** V_body,static·δk. 10 V × δk 1e-4 gives 1 mV; 100 V (walking) × 1e-3 gives 100 mV.

Both are unit-specific. With correlation r = 0.01–0.18 between units, even a perfect L/R calibration removes at most 1 − (1 − r²) ≈ 0.01–3% of the variance (≤ 0.14 dB) [calc]. **Calibration accuracy is currently irrelevant; the unit-specific noise has to fall by ~50 dB first** (from 4–6 mV to ~10 µV).

**Fixes that act on (a):**
- Re-centre the input. The active electrode with fA-class bias that is now on order does this [project data].
- Put a **body-facing guard plane driven by the buffer output**, so that no DC voltage sits across the skin–bracelet gap. Rigid internal capacitances do not matter.
- Keep the power bank's 5 V conductors away from the skin.
- After re-centring, the effective V_dc is set by the mix of conductors at 0–5 V that face the skin. A guard can bring the gap voltage down to the ~0.1–0.3 V of the electrode offset: 0.1–0.9 mV for δC/C of 1e-3 to 3e-3, and 10–30 µV for 1e-4 [calc].

**Bias network noise and offset [calc] (node C = 20–50 pF, band 1–40 Hz):**

| R | Corner f_c | Thermal noise | MCP602 i_n (0.6 fA/√Hz) | Offset at I_B 1 pA (typ) / 20 pA (hot) |
|---|---|---|---|---|
| 1 GΩ | 3.2–8 Hz | 8–13 µV rms | 1.2–1.9 µV | 1 mV / 20 mV |
| 10 GΩ | 0.3–0.8 Hz | 4–9 µV | 2–4 µV | 10 mV / 0.2 V |
| 100 GΩ (bootstrapped) | 0.03–0.08 Hz | 1.3–3.2 µV | 1.9–4.7 µV | 0.1 V / 2 V |

- 1 GΩ (the user's current design) keeps the QRS but cuts the T wave. It also makes the high-pass mismatch between units a large error (§4).
- With 100 GΩ (bootstrapped), the op-amp current noise starts to dominate.
- All of these terms enter with gain 1 against the k-scaled signal.

**Common-mode control authority of a wrist unit [calc].** A unit with 2–5 pF to the room, driving its electrode against its own ground, shifts the body (100–300 pF) by only 0.7–5% of the drive: 22–160 mV for 3.3 V.
- That cannot null volt-level mains or static body potentials.
- Two such loops (one per wrist) would fight.
- A local DRL against the unit's own ground drives φ_b toward the unit ground and nulls exactly the voltage that carries the signal (also in the prior report).
- A capacitive DRL therefore needs a capacitance to the environment of at least hundreds of pF, i.e. a seat, bed or desk textile (Su: 258 pF from 35 cm² at 0.12 mm). That is the "shared surface" compromise in §4.

**Direct pickup contaminates the mains as a calibrator [calc + project data].** The mains seen by unit i is V_m·(α·k_i − β_i):
- α = C_body-mains/C_body,total ≈ 3e-3 to 3e-2;
- β_i = C_gm,i/ΣC_i ≈ 3e-4 to 3e-3.
- So α·k_i (≈ 1e-3 for k = 0.1) and β_i are of the **same order**, and each mains harmonic, coming from a different source and direction, gives a different apparent L/R ratio.

This fits the measured per-harmonic ratios:
- two wrists: ×1.86 at 50 Hz, ×0.42 at 100 Hz, ×0.39 at 150 Hz;
- same arm: ×0.91 / ×0.07 / ×0.96 [project data].

Rail clipping adds harmonic distortion on top. The mains ratio is not a valid estimate of k_L/k_R until (i) the inputs are linear and (ii) the per-harmonic ratios agree to ≲ 1%.

**"Dual" configuration, a candidate not found in the literature [calc].**
- **Wiring:** tie the unit ground to the wrist through the electrode, and use an outward-facing guarded plate as the high-Z input.
- **What it changes:** the measurement becomes −k_p(φ_b + E_hc). Electrode noise is now k-scaled like the signal, a 1/k (14–26 dB) gain on that term.
- **The cost:** a 1–3 pF source capacitance instead of 20–50 pF. With MCP602's 0.6 fA/√Hz that gives ~48 µV/√Hz at 1 Hz, ~47 µV rms in 1–40 Hz, unless an electrometer amplifier with ≤ 0.1 fA/√Hz and > 1 TΩ bias is used. The plate is also a proximity sensor, so anything moving nearby changes C_pe.
- **Verdict:** worth testing only if electrode noise turns out to dominate after the fixes.

### Gaps
- No measured value was found for δC/C of a wrist strap at rest (from pulse or breathing), nor for a person's static body voltage while sitting or lying. These two numbers decide mechanisms (a) and (b).
- No measured k (or C_ge, C_gb) for any wrist-worn device was found.
- Huigen's bandwidth for 1–20 µV rms was not verified; only the abstract was read.
- Measured CDRL improvement in dB for seat/bed textiles was not found in the snippets: Kim 2005, Lim 2006 and the Su 2021 measurement section were not read.

## 3. Can one unit transmit its electrode potential to the other through the body (galvanic or capacitive body-channel, analog AM/FM carriers)? Channel attenuation and noise at ECG bandwidth

### Takeaway
No. A body channel (or radio, AM/FM, DSB-SC) can carry **a number**: unit L's own measurement k_L(φ_L − room) + E_L, or a timing mark. It cannot make unit R measure "relative to unit L's ground".
- **Galvanic injection** between two electrodes on the left wrist is a local dipole with zero net charge, inside a dead-end limb. It produces essentially nothing at the right wrist, either differential or single-ended against the room.
- **Capacitive (EQS) injection** from L's electrode against L's floating ground swings the whole body against the room by ~1–5% of the drive. R then sees it scaled by k_R. That is exactly the "cross pilot" of the prior report: it measures a **product of couplings**, not a shared potential.

The published channel losses are 40–75 dB capacitive (wearable to wearable), −83 dB heart to wrist, and ≈6.7 dB/cm simulated galvanic along an arm, with ±5–12 dB swings from joints and posture. Analog transmission of the electrode signal is therefore strictly worse than the digital ESP-NOW link already in place.

### Cited Findings
- **EQS-HBC (capacitive) loss:**
  - −43 dB (13 pF termination) and −47 dB (79 pF); the loss is "dominated by the return path". — [Maity et al., arXiv 1805.05200](https://arxiv.org/abs/1805.05200v1)
  - ~40 dB, up to ~70 dB depending on device size, location and posture. — [BodyWire, ACM IMWUT](https://dl.acm.org/doi/fullHtml/10.1145/3406238)
  - Fully wearable to wearable: 69–75 dB. — [Purdue, Frontiers](https://engineering.purdue.edu/~shreyas/SparcLab/static/pdfs/j/DY_Frontiers_IHBS.pdf)
  - Heart implant to wrist: about −83 dB (range −67 to −93). — [PMC13667299](https://pmc.ncbi.nlm.nih.gov/articles/PMC13667299)
- **Early KAIST body-channel work** (Cho, Yoo et al., IEEE TMTT 2007) describes the body as a band-pass channel at 100 kHz–100 MHz with loss "as high as 90 dB at 100 kHz" [secondhand summary; original not reachable]. — [KAIST dspace](https://dspace.kaist.ac.kr/bitstream/10203/6248/1/000246488400031.pdf)
- **Galvanic coupling, digital twin and in-vivo campaign** (Mura, Cavigliano, Marcucci, Savazzi, Vizziello, Magarini, arXiv 2026; same Pavia group as Marcucci 2026):
  - simulated normalized path loss ≈ 6.7 dB/cm longitudinal and ≈ 5.3 dB/cm radial (10 kHz–1 MHz; 10 cm longitudinal spacing);
  - twin vs. measurement error ≈ 6 dB RMSE;
  - "galvanic coupling systems typically operate in the 10 kHz–1 MHz range"; no values below 10 kHz.
  - Source: [arXiv 2603.12899](https://arxiv.org/html/2603.12899v1)
- **Galvanic channel on the upper limb (measured, 1 kHz–1 MHz):**
  - the passband peaks near 20 kHz;
  - crossing the elbow adds about 5 dB (at 45°) to 10 dB (at 180°); joint angle changes the gain by 1.09–11.70 dB; the knee adds more than 3 dB;
  - day-to-day SD is below 3–4 dB;
  - below 4 kHz the channel is more variable;
  - citing Callejón: muscle carries over 90% of the current below 1 MHz.
  - Source: ["Effects of human limb gestures on galvanic coupling IBC", PMC4882836](https://pmc.ncbi.nlm.nih.gov/articles/PMC4882836/)
- **Thorax galvanic attenuation** averages 55 dB; extremities and joints transmit worse (ETH thesis, prior notes). — [ETH](https://www.research-collection.ethz.ch/mapping/eserv/eth:29911/eth-29911-02.pdf)
- **ECG carried through the body as data:**
  - in rats, the ECG was sent through the body with > 99% correlation to conventional wireless and 50× lower power (Sriram, Sen et al.). — [Sci Rep 2021](https://doi.org/10.1038/s41598-021-81108-8); [Purdue dissertation](https://docs.lib.purdue.edu/dissertations/AAI30504718)
  - in humans, > 96% vs Bluetooth (prior notes). — [Purdue thesis](https://hammer.purdue.edu/articles/thesis/Electro_-_Quasistatic_Body_Communication_for_Biopotential_Applications/14119697/1)
- **Frequency separation:** biopotentials are typically ≤ 100 kHz, while HBC works from above 100 kHz up to 100 MHz. — [Polachan, Sen et al., Nanomaterials 2021](https://engineering.purdue.edu/~shreyas/SparcLab/static/pdfs/j/KP_Human%20Body-Electrode.pdf)
- **Analog-carrier precedents:**
  - Hsieh 2020: two AM carriers plus a difference amplifier; lead I clear, II/III QRS only. — [JINST](https://iopscience.iop.org/article/10.1088/1748-0221/15/08/P08011)
  - Marcucci 2026: real radio (1 MHz DSB-SC) tested only with a pre-recorded ECG; correlation 0.95 / SNR 13.5 dB on the QRS, 0.77 / 3.6 dB overall. — [MDPI](https://www.mdpi.com/1424-8220/26/19/6039)

### Inferences
**Why galvanic transfer cannot create a reference [calc].**
- A current I injected between two electrodes ~4 cm apart on the left wrist closes locally in the forearm. It deposits no net charge, so the body's potential against the room does not change to first order.
- The right arm is a dead-end conductor at the potential of the right shoulder, which a left-wrist dipole barely touches. The received differential signal at the right wrist is therefore far below the on-limb losses: on-limb is ~55–67 dB over ~10 cm, and arm to arm should be much more [inference; no measured arm-to-arm value found].
- At ECG frequencies (< 40 Hz) an injected galvanic signal would be indistinguishable from, and add to, the ECG itself, the only galvanic signal we want.
- IEC 60601-1 limits patient auxiliary current to 10–100 µA (prior notes; [XP Power](https://www.xppower.com/resources/blog/overcoming-patient-leakage-current-issues)), so there is no headroom to overcome 60–100+ dB of loss in-band.

**Why capacitive transfer is just a pilot [calc].** L drives its electrode against its own ground; the body moves by (C_Le/(C_Le + C_be)) × V_drive ≈ 1–5% (§2), and R reads k_R times that.
- The received amplitude carries k_R × L's return-path fraction, both unknown and posture-dependent (±10 dB per BodyWire).
- It can serve as a **coupling monitor** (prior report: ~0.25 mV cross-pilot from 6 nA AC lead-off), never as a reference.

**Analog FM/AM of v_L (through the body or by radio) only adds error.** It transmits the same information as digital radio, plus an unknown and varying channel gain. The 24-bit ADC plus ESP-NOW is strictly better. It is useful only if one insists on an analog subtraction (Marcucci), which needs per-unit local references and therefore fails at the wrists.

**Mutual capacitance between the two wrist units [calc].** For ~2 cm units 0.3–1 m apart it is ≈ 0.04–0.15 pF, against ~2 pF each to the room and tens of pF each to the body. Their direct capacitive "link" carries ≤ 0.3–4% of the coupling, and the body sits in between, so there is no usable direct path.

### Gaps
- No measured wrist-to-wrist or hand-to-hand galvanic attenuation was found. The Callejón (2012–2013) and Wegmüller (ETH) full texts were not read.
- KAIST's original TMTT 2007 distance curves could not be fetched (host unreachable).

## 4. A third reference (shared conductive surface, third node on torso or leg, mains field): required gain/phase matching against common-mode amplitude; multi-tone pilots, LMS/Kalman, theoretical limits

### Takeaway
**Required ratio accuracy.** δ ≲ residual target / in-band common mode at the unit input [calc]. For a 10 µV residual:

| In-band common mode | Maximum δ |
|---|---|
| 1 mV | 1e-2 |
| 10 mV | 1e-3 |
| 100 mV | 1e-4 |
| 1 V | 1e-5 |

The frequency dependence of k is a separate requirement. With 1 GΩ bias (f_c ≈ 3–8 Hz), a 3 vs 4 Hz corner mismatch alone limits in-band rejection to −12 to −26 dB. The bias corners must either be modelled per unit (τ_i from the AC lead-off pilot) or pushed to ≤ 0.05 Hz, where a 10% mismatch gives −46 dB at 1 Hz and −66 dB at 10 Hz.

**The three calibrators:**
- **Mains:** contaminated by unit-specific direct pickup (§2).
- **A torso pilot node** driving the body against the room: excites exactly the body-potential path that matters. Its noise-limited tracking floor is δ ≈ e_n·√B/(k·V_pilot,body) ≈ 1e-4 to 2e-3 for a 3.3 V node.
- **A shared conductive surface** (desk mat, bed sheet, seat): the most powerful. It raises k to ~0.4–0.7, stabilises it, and can be driven, CDRL-style, for 40–80 dB of common-mode suppression. Two caveats: it works only while the forearms rest on it, and it is a compromise (a shared conductor in the environment).

**Adaptive filtering:** wideband LMS between the two units is forbidden because it cancels the ECG. LMS/Kalman is useful only on the pilot and mains bins.

### Cited Findings
- **Chest node instead of a wrist** (Marcucci config 2, local reference per unit): PPSNR 15.3 ± 1.6 dB, R wave 0.24 ± 0.02 mV, correlation 0.64 with lead I. — [MDPI](https://www.mdpi.com/1424-8220/26/19/6039)
- **Capacitive DRL** loop gain 70–80 dB stable in worst-case Monte Carlo. — [Haberman et al. 2015](https://inderscience.com/offers.php?id=68051)
- **Capacitive driven ground:** +40 dB CMRR at gain −100. — [Chi et al. 2010](https://isn.ucsd.edu/pub/papers/wh2010.pdf)
- **Textile coupling:** 35 cm² at 0.12 mm ≈ 258 pF estimated. — [Su et al. 2021](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8225447/)
- **Furniture and clothing:** bed capacitive ground under the mattress — [Lim & Park](https://koreascience.kr/article/CFKO200533239334757.page?lang=ko); car-seat driven textile, coupling strongly affected by clothing — [Chamadiya 2011](https://www.scitepress.org/Papers/2011/31945)
- **Injection signal** tracks coupling-capacitance changes and corrects the combined DC-voltage × ΔC artifact in capacitive ECG. — [Serteyn et al.](https://www.researchgate.net/publication/264902415_Motion_Artifacts_in_Capacitive_ECG_Measurements_Reducing_the_Combined_Effect_of_DC_Voltages_and_Capacitance_Changes_Using_an_Injection_Signal)
- **ADS1292R AC lead-off:** 6 or 22 nA at f_DR/4, usable during acquisition. — [TI](https://www.ti.com/document-viewer/lit/html/SBAS502C/ac-lead-off-sbas4591313)
- **Mains-induced skin potentials** are synchronous across one wearer (TouchSync: < 3 ms sync). — [arXiv 1709.08296](https://arxiv.org/abs/1709.08296v1)
- **Prior project analysis:** a 1 s window + Kalman tracker "could not follow 0.3–3 Hz coupling changes" in simulation, so an envelope-ratio tracker at 20 ms was used [project memory, simulation only].

### Inferences
**Error model [calc].** Reconstructed lead I = (v_L − r̂·v_R)/k_L, where r̂ estimates k_L(f)/k_R(f). The residual is:
- δ·k_L·ΔV_body,in-band (the common part),
- plus (n_L − r̂·n_R)/k_L (the unit-specific part: electrode, V_dc·δC, V_static·δk, bias noise).

Only the first term depends on calibration. The second sets the floor whatever the calibrator.

**A. Mains as calibrator (current).**
- Strengths: amplitude 5–36 mV at the units [project data], so the statistical precision is excellent (prior estimate about −106 dB per 4 s).
- Weakness: the systematic error from direct pickup (β_i) and from harmonic-dependent sources is O(10–100%) today (×0.07–×1.86 across harmonics [project data]).
- After the bias fix, test whether the ratios at 50/100/150/250 Hz agree. If they differ by more than ~1e-2, the mains cannot calibrate below −40 dB, whatever the estimator.
- Another failure mode: mains amplitude changes (the user handling a charging phone gave 160–330 mV [project data]) are confounded with coupling changes, as Serteyn noted for capacitive ECG.

**B. Torso pilot node ("artificial mains", a third wireless device; compromise).**
- A 3.3 V tone between an abdominal electrode and a node with 2–5 pF to the room swings the body by 22–160 mV (C_body 100–300 pF). Each wrist unit sees k × that: 1–30 mV for k = 0.05–0.2 [calc].
- The CRLB-type tracking floor is δ ≈ e_n√B/(k·V_p) [calc]:
  - e_n = 1 µV/√Hz, k·V_p = 1.6 mV: δ ≈ 6e-4 at B = 1 Hz, 2e-3 at 10 Hz;
  - k·V_p = 10 mV: δ ≈ 1e-4 at 1 Hz, 3e-4 at 10 Hz.
- Reaching 1e-4 while tracking motion-band changes (B ≥ 3 Hz) needs k·V_p ≳ 20 mV: a node with ≥ 20 pF to the room, e.g. a large outer plate, or a node lying on a mattress or seat.
- The pilot also gives each k_i(t), so the V_static·δk_i artifact can be regressed out, Serteyn-style (artifact ∝ δk_i(t) × an unknown, slowly varying V_static).
- Use 2–3 tones above the ECG band (e.g. 60–70, 173, 191 Hz, avoiding mains harmonics) and fit k_i(f) = k_i∞·HP(τ_i) [calc].
- Safety: tens of µA at most through ≥ 1 MΩ plus a series capacitor keeps the current under the IEC 60601-1 patient current limits (prior notes).

**C. Shared conductive surface (compromise; only when the forearms rest on it).**
- The unit's outer ground plate pressed on a mat or sheet: 10–45 cm² at 0.2–1 mm gives ~9–45 pF (45 cm² at 1 mm ≈ 40 pF) [calc].
- Against 20–50 pF to the body, k' = C_unit-mat/(C_unit-mat + C_unit-body) ≈ 0.3–0.7: **3–10× the free-air k, i.e. +10–20 dB on every gain-1 noise term**. The mat potential itself cancels as common mode [calc].
- k' is set by a pressed geometry, so it is more stable than free-air coupling [inference].
- If a third node (or one unit) drives the mat with the averaged common mode (CDRL), body common mode can be suppressed by 40–80 dB [from Chi 2010 / Haberman, transferred to this geometry].
- Typical uses: a conductive bed sheet for sleep, an anti-static desk mat at work. These are environment conductors, not a cable between the units, but they must be flagged as a compromise. Galvanic contact of both units with the mat makes it literally a shared wire.

**D. A third node with its own electrodes on the torso.** This becomes a chest lead (Marcucci config 2), not lead I. The wrist unit then contributes almost nothing, since its local bipolar signal is ≈ 0, so the system degenerates into a chest patch. It is a valid fallback, but not "wrists only".

**Adaptive filters.**
- Wideband LMS/RLS with one unit as the reference for the other converges toward cancelling **everything** correlated, including the ECG (the two wrists carry opposite halves of lead I). Adaptation has to be restricted to known pilot and mains bins, or the filter output must be constrained (prior report).
- Blind 2×2 unmixing (ICA/SOBI) is in principle identifiable (body common mode and lead I are independent and non-Gaussian). It cannot remove the unit-specific noise, which dominates today, and it turns calibration into a statistical estimate. Low priority.

**Theoretical bottom line.**
- With perfect calibration, the floor is the unit-specific noise referred to lead I: √(n_L² + n_R²)/k.
- For a single-beat QRS with SNR ≥ 3, it needs n ≲ 10 µV rms per unit at k ≈ 0.1. Expected contributions at rest after the fixes:
  - electrode 1–20 µV;
  - bias 2–9 µV;
  - V_dc·δC: 10–300 µV depending on the guard and on δC/C;
  - V_static·δk: 10–100 µV [calc].
- Hence **borderline at rest and infeasible in motion**. Averaging would take ~38–86 h to bring today's 4–6 mV down to 10 µV, so it is no rescue [calc].

### Gaps
- No published work has measured the k_L/k_R stability of wrist devices with posture, or compared mains-derived and pilot-derived coupling ratios.
- No source was found with measured e_n of the ADS1292R at gain 1 near 100–200 Hz; 0.5–1 µV/√Hz was assumed.
- No published two-unit design using a shared mat or sheet as the reference for separately powered units was found (UCSD BSN09 used a fabric sheet, but wired).

## 5. Is synchronisation (0.4 µs achieved) still a limitation?

### Takeaway
No. At 0.41 µs the timing residual is −78 dB at 50 Hz and −92 dB at 10 Hz. On the measured 10 mV of hum that is 1.3 µV, and 0.13 µV on 5 mV of in-band common mode at 10 Hz. Both are far below the 35–140 µV k-scaled QRS, and below every other noise term. Even 10 µs would be acceptable in-band (3 µV at 10 Hz on 5 mV) once the hum is removed per unit first. Timing has ≥ 2 orders of magnitude of margin; the bottleneck is elsewhere (§2, §4).

### Cited Findings
- **Free-running clocks:** KU Leuven computed a maximum free-running drift of 2.57 × 10⁻³ rad/s (50 ppm oscillators) and observed near-zero drift slopes with PTP-like sync on a 10 Hz test sine. — [Ding et al. 2025](https://homes.esat.kuleuven.be/~abertran/reports/Ding_IEEESensors2025.pdf)
- **UWB benchmark:** a UWB-synchronised 3-node ECG reaches < 10 µs inter-node error. — [Lv et al. 2026](https://www.sciencedirect.com/science/article/abs/pii/S0263224126017537)
- **The project's own sync:** 0.41 µs over 5863 common beacons [project data].

### Inferences
**Residual 2π·f·Δt·A [calc]:**

| Δt | 50 Hz, 10 mV | 50 Hz, 330 mV (phone nearby) | 10 Hz, 5 mV |
|---|---|---|---|
| 0.41 µs | 1.3 µV | 42 µV (removed by the per-unit harmonic model anyway) | 0.13 µV |
| 10 µs | 31 µV | 1.0 mV | 3.1 µV |
| 100 µs | 314 µV | — | 31 µV |

- What still matters is **within-window clock stability** (the ADS1292R's internal oscillator). The complex-ratio calibration absorbs a constant offset but not drift within a window. Locking the ADC clock to the ESP32 crystal (prior report) removes this.
- Also apply the calibration phase as a **delay**, not as a constant phase rotation.

### Gaps
- None material. The ADS1292R internal-oscillator stability within a window (ppm per 4 s) has not been measured on these boards.

## 6. Non-electrical routes (magnetic/OPM/magnetoresistive, optical, ultrasonic, mechanical): any genuine measured lead I at the wrists without cable?

### Takeaway
None.
- **Magnetic:** the cardiac magnetic field at the wrist is fT-scale. The arms are dead-end conductors carrying almost no cardiac current, and wrist motion in Earth's field is ~10⁷× larger.
- **Optical, ultrasonic, mechanical (PPG, SCG/BCG):** they measure non-electrical quantities. Any "ECG" from them is **estimated**, not measured.
- **Electro-optic voltage sensing:** still needs a reference electrode, so it inherits the same problem. An optical fibre between the wrists is a cable, even though it is non-conductive.

Mechanical signals do matter in one way: as **artifacts**. Heartbeat-driven micro-motion modulates the coupling capacitances (§2) and can create beat-locked fake features.

### Cited Findings
- **Magnetic field magnitudes and sensors** (prior notes):
  - cardiac magnetic field 10–100 pT at ~3 cm from the chest — [Sensors 2024](https://www.mdpi.com/1424-8220/24/18/6017)
  - best optical magnetometers 10–20 fT/√Hz, only in near-zero field — [Adv. Opt. Technol.](https://www.frontiersin.org/articles/10.1515/aot-2020-0027/pdf)
  - diamond NV sensors at the chest still average hundreds to thousands of beats — [arXiv 2601.18843](https://arxiv.org/abs/2601.18843)
- **PPG-to-ECG networks** produce estimated signals. — [review, arXiv 2401.12783](https://arxiv.org/pdf/2401.12783)
- **Triboelectric charges coupled by heartbeat-driven micro-motion** create beat-locked artifacts in capacitive ECG (title-level). — [Uguz et al.](https://avesis.metu.edu.tr/yayin/fd27db77-c052-4989-80f1-b0ee6d0920a9/ballistocardiographic-coupling-of-triboelectric-charges-into-capacitive-ecg)
- **Sussex electric-potential sensors** at the wrists (2003) still measured an electric potential, with the same reference question (prior notes). — [IOP 2003](https://iopscience.iop.org/article/10.1088/0957-0233/14/7/305)

### Inferences
- **Dipole falloff [calc]:** the heart's dipole field falls as 1/r³. At ~50 cm from the heart, against 3 cm at the chest, the factor is ≈ 2e-4, giving 2–20 fT, far below wearable sensor noise in Earth's field.
- **The +290 ms beat-locked feature** in the user's two-wrist recording [project data] is the expected signature of pulse-wave modulation of C_gb × V_dc, or of the triboelectric/heartbeat micro-motion coupling. It should shrink once V_dc across the strap gap is removed (guard / re-centred input). That is a useful diagnostic for the fix.

### Gaps
- No 2024–2026 wrist-level magnetocardiography or magnetoresistive cardiac-field result was found in this session (not searched again; see prior notes).

## 7. Ranking of cable-free architectures by physical feasibility for a DIY wrist system, with the deciding numbers

### Takeaway
Physics allows exactly two kinds of shared reference without a conductor between the wrists:
- **(i) the environment (room or a shared surface)**, seen through per-unit couplings k_i(f, t) that must be tracked;
- **(ii) a different body region (the torso)**, which requires a third device and gives a chest lead.

Radio, body-channel links, analog carriers, magnetic and optical routes transfer data or time only.

Most feasible first:
1. Floating units **plus a shared conductive surface**, at rest only.
2. Floating units **plus a torso pilot node**, with guard and bootstrapped bias.
3. Floating units **with mains calibration alone** (the current set-up).

The deciding numbers:
- unit-specific in-band noise: must reach ≲ 10 µV rms, from 4–6 mV today (~50 dB);
- k: 0.05–0.2 free, 0.3–0.7 on a surface;
- ratio accuracy: 1e-2 to 1e-4 depending on the common mode;
- bias-corner matching: ≤ 0.05 Hz corners, or modelled.

### Cited Findings
- **Floating-ground and single-contact precedents:**
  - floating parasitic ground "not suitable for any serious measurements" — [Chi et al. 2010](https://isn.ucsd.edu/pub/papers/wh2010.pdf)
  - single-contact floating units behave as motion/electrostatic sensors — [Cohn et al. 2012](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/11/CohnUbicomp2012_SEF.pdf)
- **Benchmarks with local references:** wrist–wrist not detectable (PPSNR 0.1 dB); chest–wrist PPSNR 15.3 dB. — [Marcucci 2026](https://www.mdpi.com/1424-8220/26/19/6039)
- **Capacitive DRL / driven ground** gives 40–80 dB with a large capacitance. — [Haberman 2015](https://inderscience.com/offers.php?id=68051); [Chi 2010](https://isn.ucsd.edu/pub/papers/wh2010.pdf)
- **Body-channel losses** 40–75 dB capacitive, ≈ 6.7 dB/cm galvanic simulated. — [BodyWire](https://dl.acm.org/doi/fullHtml/10.1145/3406238); [Mura et al. 2026](https://arxiv.org/html/2603.12899v1)
- **Galvanically isolated wireless nodes need a local reference.** — [Ding et al. 2025](https://homes.esat.kuleuven.be/~abertran/reports/Ding_IEEESensors2025.pdf)
- **Single-limb fallback:** an upper-arm band gave a usable QRS more than 75% of the time over 24 h (prior notes). — [Lázaro 2019](https://diec.unizar.es/~laguna/personal/publicaciones/LazaroEMBS2019.pdf)

### Inferences
**Ranking table [calc / inference]:**

| # | Architecture (no cable between wrists) | Signal type | Deciding numbers | Physical feasibility (DIY) | Constraint status |
|---|---|---|---|---|---|
| 1 | Two floating units + **shared conductive surface** under the forearms (passive mat/sheet, optionally driven by a 3rd node as CDRL) | Measured lead I (k'-scaled) | k' ≈ 0.3–0.7 (pressed plate 9–45 pF vs 20–50 pF to the body); CDRL 40–80 dB | **Highest**, but only while the arms rest on it (sleep, desk) | Compromise: shared environmental conductor; never let both units touch it galvanically |
| 2 | Two floating units + **torso pilot node** (3.3 V tone, 2–3 frequencies > 40 Hz) + guard at body potential + bias ≥ 10–100 GΩ | Measured lead I (k-scaled) | Unit noise must go from 4–6 mV to ≲ 10 µV (~50 dB); δ floor ≈ 1e-4–2e-3 (k·V_p 1.6–10 mV, B 1–10 Hz); k 0.05–0.2 | **Medium at rest, very low in motion** | Compromise: third wireless device on the torso |
| 3 | Two floating units, **mains-only calibration** (current) | Measured lead I (k-scaled) | Per-harmonic ratio must agree ≲ 1e-2 (today ×0.07–×1.86); needs a linear input and mains present | **Low**; untestable until the bias fix | Fully compliant |
| 4 | Units with a **local reference** at each wrist (Marcucci, Hsieh) | Measured, but local bipolar ≈ 0 | PPSNR 0.1 dB wrist–wrist | Fails physically | Compliant but useless |
| 5 | **Chest node** + wrist unit (or a chest patch alone) | Measured chest lead, not lead I | PPSNR 15.3 dB, R 0.24 mV | **High** | Violates "two wrists" |
| 6 | **"Dual" configuration** (ground tied to the wrist, outward guarded electrometer plate as input) | Measured (k-scaled), electrode noise also k-scaled | Plate 1–3 pF needs ≤ 0.1 fA/√Hz and > 1 TΩ; MCP602 would give ~47 µV rms; proximity artifacts | Low; speculative; no literature | Compliant |
| 7 | **Body-channel or radio analog transmission** (AM/FM/DSB-SC, galvanic or capacitive) of the electrode potential | Data only | 40–75 dB capacitive loss, ±10 dB with posture; galvanic ≈ 6.7 dB/cm | Works as data; **adds no reference** | Compliant but pointless (ESP-NOW is better) |
| 8 | **Galvanic "potential transfer"** L→R / virtual ground by injection | — | Zero net charge, dead-end arms: no first-order effect at R | **Not physically possible** | — |
| 9 | **Wireless capacitive DRL** from the wrist units (no surface) | — | Authority 0.7–5% of drive (2–5 pF vs 100–300 pF); a local DRL nulls the signal | **Not effective** | — |
| 10 | Magnetic (OPM/TMR), optical, ultrasonic, mechanical | Magnetic: fT; others not electrical; PPG-ECG = estimated | 2–20 fT at the wrist vs µT motion artifacts | **Impossible / excluded** | — |
| ✗ | Conductive garment/textile line, UCSD conductive-sheet reference, optical fibre between wrists | — | — | Works (it is a wire) | **Excluded: a cable in disguise** |

**What would decide between 1–3 with the current hardware, in order:**
1. **After the MCP602 active-electrode fix**, repeat the same-forearm test.
   - The decisive numbers are the per-unit 1–40 Hz rms and the L–R coherence.
   - Expect a large drop if the rail/V_dc mechanism dominated.
   - Then add a buffer-driven guard foil facing the skin and see whether the rms and the +290 ms beat-locked feature fall further.
2. **Check per-harmonic consistency** of the L/R ratio at 50/100/150/250 Hz. Agreement within ≲ 1e-2 is the minimum for mains calibration.
3. **Measure δk and V_static.** With the own-unit AC lead-off, measure δ(C_total)/C at rest and in each posture. A brief contact with an earthed object (touching a radiator) steps the static body voltage; how much the trace jumps shows the size of the V_static·δk term.
4. **Desk-mat test (architecture 1).**
   - Forearms on a large foil or anti-static mat, each unit's outer ground plate pressed on it through thin fabric.
   - Compare the hum, the k-scaled QRS (against a touch lead I) and the unit noise with free air.
   - Expected k improvement: 3–10×.
5. **Only if 1–4 look promising:** build the torso pilot node (architecture 2).

**The single most important new insight versus the prior report.** The project's limiting factor is no longer the L/R ratio or the sync. It is the **unit-specific, gain-1 terms of a single floating electrode**:
- electrode EMF,
- V_dc·δC/C,
- V_static·δk.

These are exactly what makes such a device a motion sensor (Cohn 2012), and no calibration can remove them.

### Gaps
- None of the quantities that decide architectures 1–3 has been measured or published for wrist-worn devices: k, δk at rest, the strap gap's δC/C, and the static body voltage at rest.
- The ranking of 1 vs 2 depends on them.
- No 2024–2026 publication was found that attempts architecture 1 or 2 with separately powered wrist units. If one of them works, it would be new.
