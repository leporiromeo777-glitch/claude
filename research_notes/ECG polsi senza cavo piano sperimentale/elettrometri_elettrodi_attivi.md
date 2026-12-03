# Electrometer-grade active electrodes, capacitive/non-contact electrodes and electric potential sensors, applied to a floating single-electrode wrist unit (design review of the MCP602 + 1 GΩ plan)

Scope note. These notes cover the electronics of the input node: bias, leakage, guarding, noise, bootstrapping, op-amp choice and safety, for a battery unit that measures the body's potential against its own floating ground through ONE electrode. Electrode electrochemistry is covered in the sibling file `elettrochimica_materiali.md`. Solutions with a cable between the wrist units are excluded.

Project data used (from the assignment, Dec 2026): XIAO ESP32S3 + ADS1292R per wrist, IN+ = wrist electrode, IN− = mid-supply from RLD. Observed: input at the bottom rail (≈ −1.55 V differential), 4–6 mV rms uncorrelated 1–5 Hz noise per unit, distorted mains harmonics. Ordered fix: MCP602 unity buffer, 1 GΩ (Ohmite SM104031007FE) to mid-supply, 1 MΩ series safety resistor, solderless breadboard.

All numbers marked "computed" come from a Python check of the formulas cited (k = 1.38e-23 J/K, T = 310 K, band 1–40 Hz unless stated). They are inferences, not measurements.

Fetch limits: The Sussex 2002/2003 papers (IOP), the ADA4530-1 PDF and several other datasheets could not be fetched in this session. For those parts, the facts come from abstracts or search-engine snippets, and are flagged.

## Q1. Sussex Electric Potential Sensor (Prance, Harland, Clark) and Plessey EPIC: how TΩ / sub-pF is reached, what was measured, noise, single-ended ECG, availability in 2026

### Takeaway
The Sussex EPS reaches its ~10^18 Ω / ~10^-15 F specs (not all at once) with classic electrometer techniques:
- guarding, bootstrapping and neutralisation of the input capacitance;
- a separate proprietary DC-bias stabiliser;
- switched-capacitor mains notches inside the feedback loop.

The commercial Plessey EPIC parts are far more modest: 20 GΩ effective input resistance, 15 pF input capacitance, 0.2 Hz lower corner, and a bipolar ±2.4 to ±5.5 V supply. They are meant to be used as a differential pair.

Wrist-mounted EPS ECG (one sensor per wrist) was published in 2003. Nothing found shows it was done with two independent, floating, wireless units. EPIC availability in 2026 could not be confirmed.

### Cited Findings
**Sussex EPS: specifications and techniques**
- Prance (SPIE Newsroom, 17 Dec 2008), typical generic EPS specs:
  - input impedance ~10^18 Ω;
  - input capacitance ~10^-15 F, with stable operation at an effective 10^-16 F unshielded when bandwidth is limited to ~10 kHz;
  - frequency range from quasi-DC (<1 mHz) to ~200 MHz, but "not all attainable in one sensor at once".
  — [SPIE Newsroom, Prance 2008](https://spie.org/news/1386-novel-sensor-enables-remote-biometric-data-acquisition)
- Same source, on technique:
  - guarding, bootstrapping and neutralisation, borrowed from laboratory electrometers, "alone are insufficient";
  - an additional mechanism provides a stable input bias current without compromising performance (no further detail given);
  - frequency-selective switched-capacitor filters in the feedback loop reject the mains fundamental and the first three harmonics, giving up to 50 dB of improvement in noisy labs.
  — [SPIE Newsroom, Prance 2008](https://spie.org/news/1386-novel-sensor-enables-remote-biometric-data-acquisition)
- Same source, measurement geometry:
  - a 2 cm electrode had an estimated sensor-to-skin coupling of ~10^-13 F;
  - ECG-type signals were recorded with a chair-mounted sensor 10 cm from the subject's back (with a movement component) and 40 cm in front of the chest;
  - all of this was in a lab near 50 Hz equipment and computers.
  The article does not describe the reference/grounding arrangement. — [SPIE Newsroom, Prance 2008](https://spie.org/news/1386-novel-sensor-enables-remote-biometric-data-acquisition)

**Wrist-mounted EPS ECG**
- Harland, Clark and Prance, Meas. Sci. Technol. 14 (2003) 923–928: "a high resolution ECG can be acquired using two of these sensors mounted wristwatch style, one on each wrist".
  - The sensors were used without electrical contact.
  - The noise floor was low enough to see a peak timed like His-bundle depolarisation.
  - The full text is not public on the Sussex repository; the abstract does not say whether the two wrist sensors shared a wired reference.
  — [Sussex figshare record](https://sussex.figshare.com/articles/journal_contribution/High_Resolution_Ambulatory_Electrocardiographic_Monitoring_using_Wrist_Mounted_Electric_Potential_Sensors/23378543)
- The related patent describes the wristwatch EPS as housing "the first stage sensing and amplification electronics" for "the I-lead electrocardiogram". — [US7885700B2](https://patents.google.com/patent/US7885700B2/en)
- Spinelli & Haberman summarise the Sussex bias tricks:
  - Prance et al. (2000) ran an INA116 (i_BIAS = 100 fA) for hours with no lumped bias resistor, the PCB insulation leakage providing the path;
  - Clippingdale et al. (1994) and Clark et al. (2003) used low-frequency negative feedback to stabilise the DC point.
  — [Spinelli & Haberman, Physiol. Meas. 31 (2010) S183](https://ri.conicet.gov.ar/bitstreams/de7603d4-c76a-4268-ad03-2155e510fa15/download)
- Chi et al. describe Prance's 1994 heart-imaging array:
  - 3 mm spacing from the body;
  - "a low-leakage biasing circuit using a bootstrapped reverse diode, combined with positive feedback to neutralize the parasitic input capacitance".
  — [Chi, Jung & Cauwenberghs, IEEE RBME 3 (2010)](https://isn.ucsd.edu/pub/papers/rbme10.pdf)

**Commercialisation**
- Plessey received an exclusive manufacturing licence in December 2010.
- The first IC version was ready for design-in by September 2011, and a second sales licence followed in June 2012.
- It was marketed as the Electric Potential Integrated Circuit (EPIC). Royalties began in 2013.
- There was an EU project with Philips Healthcare and Plessey in 2012–2016, worth over £20 M.
— [University of Sussex impact case study, Feb 2015](https://www.sussex.ac.uk/research/documents/rcs-prance.pdf)

**Plessey EPIC parts**
- PS25255 (ECG, contact), typical values:
  - effective input resistance 20 GΩ;
  - effective input capacitance 15 pF;
  - gain 10;
  - coupling to skin 250 pF;
  - lower −3 dB at 0.20 Hz, "set by internal DC signal rejection network – coupling capacitor 250pF";
  - upper −3 dB at 20 kHz;
  - supply 1.4 mA from a bipolar ±2.4 to ±5.5 V supply;
  - noise listed as "tbd".
  It "uses active feedback techniques to both lower the effective input capacitance … and boost the input resistance". The package diagram shows a Guard around the electrode and a Bias block. — [PS25255 datasheet (Mouser)](https://www.mouser.com/datasheet/2/613/ps25255-epic-qfn-sensor-electrophysiology-low-gain-1387253.pdf)
- PS25255 application note: "the EPIC sensor's internal electrometer can be used in differential mode". The figures show a pair of sensors producing V_diff. — [PS25255 datasheet](https://www.mouser.com/datasheet/2/613/ps25255-epic-qfn-sensor-electrophysiology-low-gain-1387253.pdf)
- PS25454 (non-contact): typical effective input resistance 20 GΩ, effective input capacitance 15 pF, upper −3 dB at 20 kHz, bipolar supply (from the search snippet of the datasheet). — [PS25454 datasheet (Mouser)](https://www.mouser.com/datasheet/2/613/ps25454-epic-qfn-sensor-non-contact-low-gain-datas-1387286.pdf)
- Press coverage of the EPIC chip quoted an input impedance of "tens of gigaohms" (via search summary). — [IEEE Spectrum](https://spectrum.ieee.org/new-biosensor-chip-picks-up-heart-signals-remotely)

**Availability**
- A Tindie reseller listing (FyberLabs) offers PS25251 (50× gain), PS25253 (10×, indoor with 50/60 Hz filter) and PS25255 (10×, lower current) at $43.45.
- The page says "This seller is taking a break", and its file paths date to 2015-07-01. — [Tindie listing](https://www.tindie.com/products/fyberlabs/plessey-epic-contact-sensors)
- A web search found no end-of-life notice, but also no current stock. — search, no primary source

### Inferences
- What matters for our project is not the 10^18 Ω headline. It is the combination of:
  1. a driven guard around the input and electrode;
  2. a controlled DC operating point (servo or bias stabiliser);
  3. very high resistance only inside the signal band.

  EPIC does exactly this at only 20 GΩ / 15 pF.
- The PS25255's 0.2 Hz corner with 250 pF + 15 pF implies an effective DC-rejection resistance of about 1/(2π·0.2·265 pF) ≈ 3 GΩ (computed). So a GΩ-class bias at the input is what the commercial ECG part effectively uses.
- EPIC needs a ±2.4 V or larger bipolar supply. The XIAO's single 3.3 V rail would need a charge pump or rail splitter. Given the unclear 2026 availability, EPIC is not a practical drop-in.
- The 40 cm off-body ECG (Prance 2008) is a single-ended measurement against the instrument's own reference. Nothing found says whether that reference was an earthed lab instrument or a floating battery unit. It is therefore not evidence that a floating wrist unit sees lead-I-sized signals.

### Gaps
- Full texts of Harland 2002/2003 (IOP) and Prance APL 2008 could not be fetched. Their exact noise floors (nV/√Hz) and grounding/reference arrangement (wired pair vs floating) are unverified.
- No primary source gives EPIC stock or end-of-life status in 2026.
- No published EPS noise figure for a battery-floating single sensor on a wrist was found.

## Q2. Capacitive / non-contact ECG electrode front ends (Chi & Cauwenberghs, Spinelli, Lim/Park, Sirtoli/Gagnon): bias strategies, bootstrap resonance, guarding, motion and charge artifacts, achieved noise

### Takeaway
Every successful design has three things:
1. a unity-gain CMOS/JFET buffer with fA–pA bias current right at the electrode;
2. a driven guard/active shield;
3. a DC path whose effective resistance is GΩ–TΩ.

The DC path is built from real resistors, leakage, diodes, a reset switch, a low-frequency servo or bootstrapping. Bootstrapping raises resistance but creates under-damped 2nd-order high-pass responses (peaks of 3.5–11 dB measured or simulated) that depend on the source capacitance. The resistor's noise is not reduced.

Achieved in-band noise is 3.8–14 µV rms. Motion, friction and slow settling, not intrinsic noise, are the unresolved problems.

### Cited Findings
**Spinelli & Haberman 2010: noise theory and bias limits** — [Spinelli & Haberman, Physiol. Meas. 2010](https://ri.conicet.gov.ar/bitstreams/de7603d4-c76a-4268-ad03-2155e510fa15/download)
- Output noise of a buffer with bias resistor R_B and source capacitance C_S:

  e_o² = e_R²/(1+(f/f_N)²) + i_n²R_B²/(1+(f/f_N)²) + e_n², with f_N = 1/(2πR_B C_S).

  Integrated: E_o² ≈ kT/((πC_S)² R_B f_1) + i_n²/((2πC_S)² f_1) + E_n².

  So noise depends on the low corner f_1, not on the bandwidth.
- Resistor noise equals amplifier current noise at R_B,C = 4kT/i_n² ≈ 17 GΩ for i_n = 1 fA/√Hz. Below tens of GΩ the resistor dominates.
- Maximum bias resistor for a rail-to-rail amplifier: R_B,MAX < V_CC/i_BIAS (example: 1 pA at ±5 V allows 5 TΩ). The I_B·R_B offset "may be of a few volts" unless removed by band-limiting or low-frequency negative feedback.
- With OPA129 (0.1 fA/√Hz), R_B = 10 TΩ and C_S = 10 pF, predicted noise is ~200 nV/√Hz at 10 Hz.
- Other bias strategies reviewed:
  - "High value resistors can be 'simulated' by positive feedback (bootstrapping), but their noise is greater than that of a real resistor of the same value (Lanyi 2001)";
  - SMD resistors up to 1 TΩ exist;
  - reverse-biased signal diodes (Richardson & Lopez 1970; Chi/Yu 2009);
  - a "reset" switch instead of R_B (Sullivan 2007);
  - PCB insulation leakage (Prance 2000).
- Low R_B of a few GΩ (Lim et al. 2006 chair ECG and others) gives a low cut-off "of several hertz" and a gain that "becomes strongly dependent on the coupling capacitance". These electrodes "recover quickly from artifacts, but introduce low frequency distortion".
- Guarding: driving a guard at the input potential removes stray C and resistive leakage paths, but amplifies the op-amp voltage noise as e_o = e_n·C_SH/C_S. A unity-gain front end is required for guarding.
- Neutralisation (positive feedback through C_C = C_in/δ) removes C_in but amplifies e_n (eq. 13–14). Power-supply bootstrapping compensates the op-amp C_in but not the capacitance of R_B.
- Interference: a mismatch of coupling capacitances converts the common-mode voltage V_CM into a differential voltage, V_D = V_CM·2(C_in/C_S)(ΔC_S/C_S). The front end must sit in the electrode ("active electrode … is mandatory for capacitive electrodes").

**Spinelli & Haberman 2010: their prototype**
- Built with a TLC2274 (50 nV/√Hz at 10 Hz, 0.6 fA/√Hz, 1 pA bias).
- R_B ≈ 3 TΩ made from insulation leakage: a few turns of insulated wire wrapped on the non-inverting pin, with the pin not soldered to the board. A low-frequency DC feedback, guarding and neutralisation were added.
- Coupling capacitance was 240 pF on skin and 20 pF through 350 µm cotton.
- Measured noise was about 1.2 µV/√Hz at 1 Hz and 0.25 µV/√Hz at 10 Hz for C_S = 100 pF, and about 110 µV/√Hz at 1 Hz for 10 pF. These values are read from a figure and are approximate.
- The measured noise exceeded theory, attributed to "another hidden noise source".
- AAMI frequency response was met even at 10 pF. Breathing artifact through a T-shirt was ~2 mV.

**Chi & Cauwenberghs BSN 2009** — [Chi, Deiss & Cauwenberghs, BSN 2009](https://isn.ucsd.edu/pub/papers/bsn09.pdf)
- Built around an LT6078 FET op-amp.
- Bias: two back-to-back diodes to V_bias through 100 kΩ (110 kΩ in the figure). The diodes are bootstrapped by 2.2 µF above 1/(2πR_bC_b) to mask their conductance and capacitance.
- Diode leakage was ~6 pA, giving ~1 fA/√Hz of current noise.
- Measured in-band noise was ~14 µV rms at 0.18–0.9 mm gap. The electrode area was 228 mm², with an active shield driven by a second op-amp. Supply was 285 µA at 3.3 V.
- ECG was recorded with "signal ground … floating with respect to the body". However, all electrodes share a wired common line V_cm (two-electrode differencing).
- The authors note that, "where the sensor ground is floating, the ability to handle large common mode signals at the front-end is crucial".

**Chi & Cauwenberghs BSN 2010 (wireless non-contact)** — [Chi & Cauwenberghs, BSN 2010](https://isn.ucsd.edu/pub/papers/bsn10.pdf)
- The front end is an INA116 (0.1 fA/√Hz). With no external bias network, the input "would reliably charge a floating input to a point inside the allowable input range shortly after power-up purely through leakage currents".
- DC removal: a low-passed copy of the input guard drives the INA's inverting input. This acts as AC coupling without lowering input impedance; the corner is 0.7 Hz.
- The same "bias-free" approach works with rail-to-rail op-amps (LMC6081, LMP7702) in unity gain, AC-coupled afterwards.
- In-band noise was 3.8 µV rms, and "noise pickup from external sources is as problematic, if not more so, as the intrinsic noise".
- This is not a set of independent floating electrodes: the units are daisy-chained with a wired V_cm, and the subject has a ground contact. An adhesive electrode is driven at −100×V_cm, though "even a simple passive dry contact to the system ground is sufficient, since the wireless system is battery powered and floating".
- Capacitance neutralisation "is not needed since the system is wireless with a floating ground".

**Chi, Jung & Cauwenberghs, IEEE RBME 2010** — [Chi, Jung & Cauwenberghs, IEEE RBME 2010](https://isn.ucsd.edu/pub/papers/rbme10.pdf)
- Source noise goes to zero in two limits: infinite coupling conductance (low-resistance contact) or infinite resistance (pure capacitive). Intermediate cases (cotton, which is "mostly resistive", or dry contacts) are worst.
- Gel Ag/AgCl electrodes showed 1/f-like low-frequency drift above the model.
- Motion causes coupling-admittance changes that act "similar to the signal arising due to membrane deflections in a microphone". Friction induces triboelectric current, and its effect is reduced by low skin–electrode impedance. "There is no known solution to friction-induced artifacts."
- Settling: with a 0.05 Hz corner, the input took more than 15 s to recover after a lead disruption. "All known noncontact sensor designs deliberately limit the high-pass corner frequency to at least around 0.5 to 1 Hz."
- Their active electrode uses a unity-gain LMP7702 (5 pF input capacitance) with a unity-gain active shield.

**Sirtoli, Granata, Gagnon & Cowan, IEEE Sensors J. 2023: bootstrapping and peaking** — [Sirtoli et al., IEEE Sensors J. 2023 (accepted manuscript)](https://espace2.etsmtl.ca/28253/1/Gagnon-G-2023-28253.pdf)
- Requirements:
  - electrode capacitance ranges from 1 pF to 1 nF;
  - a diagnostic 0.05 Hz corner with 1 pF needs 3.2 TΩ;
  - with 1 nF and 320 GΩ, τ = 320 s, and "a large MA can saturate the amplifier's input … for a long period".
- Fast-discharge options are a controlled switch or diode clipping.
- The bootstrap/neutralisation network "behaves as an inductor. This apparent inductance interacts with Ce and may cause peaks in the frequency response and also oscillation". Variations in Ce change the damping factor ζ.
- Simulated peaks:
  - with Ce = 1 nF: 10.8 dB at 2.3 mHz, 10.9 dB at 7.2 mHz, and 4.8 dB at 24.8 mHz;
  - with Ce = 1 pF and R5 = 1 MΩ: 3.5 dB at 0.82 Hz.
  The poles are real only when the zero (R5C1) is pushed far away (R5 = 10–100 MΩ with 1 pF).
- Measured on the board:
  - about 8 dB of peaking at full Ce;
  - baseline board leakage Rleak‖Rin,op = 2.82 GΩ with an LMP7701;
  - the boosted circuit reached ~106 GΩ apparent resistance (48×);
  - "to achieve impedance boosting over 100 times, G_VGA must be extremely accurate";
  - the integrated design's noise rose 7.5% at maximum boost;
  - simulated noise was 6.12 µV rms over 0.5–100 Hz with 220 pF.
- Their bias uses Schottky diodes with a parallel resistor, clipping at −0.28 V, to discharge after large motion artifacts. The circuit ran from ±5 V.

### Inferences
- For our wrist case, the intrinsic electronic noise of any of these front ends (4–14 µV rms) is 300–1000× below the 4–6 mV rms the units show. The dominant per-unit noise is therefore not amplifier or resistor noise (see Q3 diagnosis).
- Chi's "bias-free" trick (self-biasing by leakage plus AC coupling) only works with rail-to-rail-input parts. The MCP602's input range stops at V_DD−1.2 V (Q3), so leakage that drifts upward would push it out of range. With MCP602 a defined DC path (R_B or a servo) is required.
- The bootstrap resonance problem is driven by the source capacitance. In our floating configuration that capacitance is the unit-to-body/room capacitance, which changes with posture and strap tension. A bootstrapped bias would turn those changes into time-varying low-frequency gain and peaking. That is undesirable when the analysis relies on calibrating L/R gain ratios.

### Gaps
- Lim/Park chair and bed papers, Imec designs and Chi's 2011 JETCAS integrated amplifier were not read in full. Their exact bias values and noise are taken only from Spinelli's summary ("few GΩ, several Hz").
- No paper found quantifies triboelectric current (A/√Hz) for a wrist strap.

## Q3. Our circuit: R_B vs corner frequency, bias current, breadboard/PCB leakage, guarding for a beginner, 1 GΩ adequacy, bootstrapping and resonance, MCP602 vs LMC6482/LMP7721/OPA129/ADA4530-1, MCP602 noise; plus a diagnosis of the observed symptoms

### Takeaway
1 GΩ is workable but marginal:
- with 10–100 pF between unit and body/room, the high-pass corner is 1.6–16 Hz (computed), so QRS survives but T and P are lost;
- 10 GΩ (0.16–1.6 Hz) is the better target.

The MCP602's bias current (1 pA typ at 25 °C, ~1.7 pA est. at skin temperature) is not the limit. The limits are:
- its input common-mode ceiling, V_DD−1.2 V ≈ 2.1 V, which leaves only +0.45 V of headroom above a 1.65 V bias;
- breadboard leakage: vendor insulation spec 500 MΩ, the same order as R_B.

Three changes help most:
1. take the input node off the breadboard (air-wired, guarded with the buffer output);
2. bias at ~0.9 V, or use a rail-to-rail-input op-amp such as the LMC6482;
3. avoid AC-coupled bootstrapping. Prefer a real 10 GΩ, a DC-coupled ×10 partial bootstrap, or a slow DC servo with τ_servo ≥ 2·R_B·C_max.

### Cited Findings
**Op-amp specifications**
- MCP601/2/3/4 datasheet (DS21314G):
  - V_DD 2.7–6.0 V;
  - I_B 1 pA typ at 25 °C, 20 pA typ / 60 pA max at 85 °C, 450 pA typ / 5000 pA max at 125 °C;
  - common-mode input impedance 10^13 Ω‖6 pF, differential 10^13 Ω‖3 pF;
  - input common-mode range V_SS−0.3 V to V_DD−1.2 V;
  - V_OS ±0.7 mV typ, ±2 mV max;
  - A_OL 115 dB typ;
  - linear output swing V_SS+100 mV to V_DD−100 mV;
  - noise 7 µVp-p (0.1–10 Hz), 29 nV/√Hz at 1 kHz, 0.6 fA/√Hz at 1 kHz;
  - 230 µA per amplifier;
  - GBW 2.8 MHz, phase margin 50° at G = +1 with C_L = 50 pF;
  - absolute-maximum input range V_SS−1 V to V_DD+1 V, ±2 mA at the input pins.
  — [Microchip MCP601/2/3/4 datasheet](https://ww1.microchip.com/downloads/en/DeviceDoc/21314g.pdf)
- LMP7721 datasheet:
  - supply 1.8–5.5 V (0–125 °C) or 2.0–5.5 V (−40 to 125 °C);
  - I_B ±3 fA typ, ±20 fA max at 25 °C, ±900 fA max at −40 to 85 °C;
  - input common-mode range −0.3 V to 4 V at 5 V, and −0.3 V to 1.5 V at 2.5 V;
  - 6.5 nV/√Hz at 1 kHz;
  - 1.3 mA supply current.
  — [TI LMP7721 specifications](https://www.ti.com/document-viewer/LMP7721/datasheet/specifications)
- LMP7721 layout guidance:
  - guard traces should "completely encircle the input connections" on both sides of the PCB;
  - no solder mask over the input/guard area;
  - "the guard potential may be taken from the inverting input (summing node) in noninverting and buffer applications";
  - the N/C pins can be tied to the guard.
  — [TI LMP7721 layout section](https://www.ti.com/document-viewer/LMP7721/datasheet/layout)
- ADA4530-1 (via search summary of the product page and datasheet):
  - supply 4.5–16 V (±2.25 to ±8 V);
  - I_B ±20 fA max at 25 °C, specified at RH < 50%, and ±250 fA max at −40 to 125 °C;
  - integrated guard buffer with 100 µV max offset;
  - rail-to-rail output.
  — [ADI ADA4530-1 product page](https://www.analog.com/en/products/ada4530-1.html)
- LMC6482 (via search summary): I_B ±0.02 pA typ and ±4 pA over −40 to 85 °C; supply 3–15.5 V; rail-to-rail input and output; 37 nV/√Hz at 1 kHz. — [TI LMC6482 product page](https://www.ti.com/product/LMC6482)
- OPA129 (via search summary): rated at ±15 V, derated range ±5 to ±18 V; I_B ±30 fA typ, ±100 fA max for the best grade; bias current doubles every 10 °C; pins 1 and 4 are left free for a guard ring tied to pin 8 and driven at input potential. — [Burr-Brown/TI OPA129 datasheet copy](https://www-f9.ijs.si/~sstanic/electronics/components/BBOPA129U.pdf)

**Leakage and guarding**
- Solderless breadboard vendor specs give insulation resistance of 500 MΩ at 500 V DC (rated 300 V, 3–5 A). — [Talmir breadboard sheet](https://www.talmir.co.il/gallery/1521053633.pdf); [RS Components breadboard datasheet](https://docs.rs-online.com/1cc0/A700000011109944.pdf) (both via search summary)
- FR4 insulation resistance is "typically … 10⁹–10¹² Ω under ideal conditions" and decreases with contamination and moisture. This is a PCB fabricator blog, not a measurement. — [ProtoExpress](https://www.protoexpress.com/blog/what-causes-high-leakage-current-in-pcbs-how-to-prevent-it/)
- A real unguarded board measured 2.82 GΩ (Rleak‖Rin,op) in Sirtoli et al. Prance's careful PCB and Spinelli's air-wired pin reached ~TΩ. — [Sirtoli et al. 2023](https://espace2.etsmtl.ca/28253/1/Gagnon-G-2023-28253.pdf); [Spinelli & Haberman 2010](https://ri.conicet.gov.ar/bitstreams/de7603d4-c76a-4268-ad03-2155e510fa15/download)

**Literature rules that apply here**
- R_B,MAX < V/I_B.
- Bootstrapped resistors are noisier than real ones of the same value.
- Boost above ~100× needs extremely accurate gain.
- An AC-coupled bootstrap acts as an apparent inductance that peaks with the source capacitance.
— [Spinelli & Haberman 2010](https://ri.conicet.gov.ar/bitstreams/de7603d4-c76a-4268-ad03-2155e510fa15/download); [Sirtoli et al. 2023](https://espace2.etsmtl.ca/28253/1/Gagnon-G-2023-28253.pdf)

### Inferences

**1. Corner frequency, computed as f_c = 1/(2π·R_B·C).**

C is the effective body↔unit capacitance in parallel with the unit↔room capacitance. It replaces C_S, because with a galvanic electrode the input node is the body.

| R_B | C = 10 pF | C = 30 pF | C = 100 pF |
|---|---|---|---|
| 1 GΩ | 15.9 Hz | 5.3 Hz | 1.6 Hz |
| 10 GΩ | 1.6 Hz | 0.53 Hz | 0.16 Hz |
| 100 GΩ | 0.16 Hz | 0.053 Hz | 0.016 Hz |

- The project's earlier estimate of ~13 pF gives ≈ 12 Hz with 1 GΩ. QRS (main energy ~10–20 Hz) is partly attenuated, and T and P are lost.
- The "1–2 Hz high-pass" that is acceptable for heart-rate electrodes (Spinelli/Chi: ≥0.5–1 Hz in all non-contact designs) needs about 10 GΩ at 10–100 pF.

**2. DC offset I_B·R_B, computed.**
- MCP602 I_B doubles every ~13.9 °C (from the 1 pA at 25 °C to 20 pA at 85 °C typical values). That gives ≈1.65 pA typ at 35 °C.
- Offsets:
  - 1 GΩ: 1.7 mV typ, 60 mV at the 85 °C max;
  - 10 GΩ: 17 mV typ, 200 mV at the 85 °C typ;
  - 100 GΩ: 170 mV typ, which exceeds the +0.45 V headroom at worst case.
- LMP7721 (20 fA max at 25 °C) allows 1 TΩ with 20 mV offset.
- Conclusion: MCP602 is adequate up to ~10–30 GΩ. Beyond that, a fA part or a DC servo is needed.

**3. Headroom, the real MCP602 weakness.**
- The common-mode ceiling V_DD−1.2 V is 2.10 V at 3.3 V and 1.92 V at the measured 3.12 V.
- Biased at mid-supply (1.65 or 1.56 V), the headroom is only +0.45 V or +0.36 V above and −1.9 V below.
- Mains hum at the wrist was 5–36 mV normally, but 160–330 mV while the user held a charging phone. Together with offset and motion transients, the upper limit can be crossed. The input stage then loses gain and rectifies, reproducing the distortion problem.
- Options:
  - (a) bias the buffer at ~0.9 V, which gives ±1.2 V symmetric headroom (computed). This needs R_B returned to a separate stiff ~0.9 V node instead of RLD/IN−. The ADS then sees a fixed ≈ −0.75 V DC at gain 1, inside its ±2.42 V range at gain 1 (VREF 2.42 V; check the PGA common-mode limits in the ADS1292R datasheet).
  - (b) use a rail-to-rail-input part: LMC6482 (3–15.5 V supply, 20 fA typ) or LMP7721 (fA, but its range also stops ≈1 V below V+ by extrapolation from the 2.5 V/5 V specs, so it does not solve headroom).
- ADA4530-1 (≥4.5 V) and OPA129 (≥±5 V) cannot run from the 3.3 V rail without a boost or split supply. They are not recommended for this build.

**4. Breadboard leakage.**
- A 500 MΩ insulation spec is of the same order as R_B = 1 GΩ. A leak from the input row to a 3.3 V row would move the node (computed, 1 GΩ to 1.65 V):
  - by +1.1 V if R_leak = 500 MΩ;
  - by +150 mV at 10 GΩ;
  - by +16 mV at 100 GΩ.
- Leakage paths are also humidity-dependent and noisy. On the DIP-8 the input (pin 3) sits next to V_SS (pin 4).
- Beginner-level fixes:
  1. Bend pin 3 of the MCP602 out so it does not enter the breadboard. Solder the 1 GΩ, the 1 MΩ and the electrode lead to it in mid-air: a star joint, as Spinelli did with an unsoldered pin.
  2. Wrap a bare guard wire around that joint without touching it, or put the joint on a small PTFE standoff or PTFE tape. Connect the guard to pin 1/2 (the follower's output = inverting input), as the LMP7721 and OPA129 guidance recommends.
  3. Clean flux with isopropyl alcohol, handle the 1 GΩ resistor only by its leads, and keep it dry.
  4. Return the cold end of R_B with a short wire to the bias node.

**5. Noise budget, computed for the 1–40 Hz band.**
- Thermal noise of R_B (unbootstrapped):
  - 1 GΩ: 17.5, 10.7 and 5.1 µV rms for C = 10, 30 and 100 pF;
  - 10 GΩ: 16.3, 6.6 and 2.1 µV rms.
- MCP602 voltage noise: from 7 µVp-p (0.1–10 Hz), the 1/f model gives ≈0.49 µV/√Hz at 1 Hz and 0.16 µV/√Hz at 10 Hz, so ≈1.0 µV rms in 1–40 Hz.
- MCP602 current noise 0.6 fA/√Hz into 1 GΩ‖30 pF: ≈1.5 µV rms.
- 1 MΩ series resistor: 131 nV/√Hz, so 0.8 µV rms.
- Total: about 6–20 µV rms, i.e. 200–1000× below the observed 4–6 mV rms. The electronics can therefore resolve an ECG of tens of µV. The observed noise has another origin (point 8).

**6. Bootstrapping.**
- A fully AC-bootstrapped 1 GΩ would push the corner far below 1 Hz. However, the resistor's current noise (4.1 fA/√Hz) then flows into 1/(jωC) instead of being shunted by R_B, giving 65, 22 and 6.5 µV rms for C = 10, 30 and 100 pF (computed). That is worse than a real 10 GΩ (16, 6.6 and 2 µV rms), consistent with Spinelli/Lanyi.
- AC-coupled bootstraps create C-dependent complex poles. Sirtoli measured or simulated peaks of 3.5–11 dB. In a wrist unit, C changes with strap pressure and posture, so the low-frequency gain and phase would change with motion.
- Safer variant, a DC-coupled partial bootstrap: return R_B (1 GΩ) to a divider tapping a fraction a of the buffer output (for example a ≈ 0.9). Then R_eff = R_B/(1−a) ≈ 10 GΩ at all frequencies. The response stays first order, with no capacitor and therefore no resonance.
  - The DC error is (I_B·R_B + a·V_OS)/(1−a). With MCP602 V_OS ±2 mV and I_B 1.7 pA, that is ≈ 35 mV at a = 0.9. At a = 0.99 it is ≈ 0.37 V, so ×10–×20 is the practical limit with this op-amp, in line with Sirtoli's "extremely accurate gain" warning above 100×.

**7. DC servo (Spinelli/Prance "low-frequency negative feedback").**
- The spare half of the MCP602 can be an integrator. It drives the cold end of R_B so that the buffer output sits at the chosen bias. This removes the I_B·R_B and leakage offsets, so R_B can be 10–100 GΩ without offset problems.
- Signal response (my derivation): v/v_src = s²τ1τ_i/(s²τ1τ_i + sτ_i + 1), with τ1 = R_B·C and τ_i the integrator time constant. So Q = √(τ1/τ_i).
- No peaking (Q ≤ 0.707) requires τ_i ≥ 2·R_B·C_max. Example: R_B = 10 GΩ and C_max = 100 pF give τ_i ≥ 2 s, e.g. 10 MΩ × 0.22 µF.
- Smaller C gives lower Q (over-damped), which is safe.
- A simpler alternative to the servo is to use the ADS differential input. Feed IN− from an RC low-pass of the buffer output (for example 10 MΩ × 100 nF, τ = 1 s) instead of RLD. The ADC then sees only the AC part. This does not stabilise the op-amp input node itself.

**8. Diagnosis of the observed symptoms (inference).**
- −1.55 V at IN+: the input sits ≈0.1 V above AVSS, outside the PGA's linear common-mode range. Hum is then clipped or compressed, which matches the "harmonic distortion of mains hum" and the inconsistent L/R ratios per harmonic.
- A nonlinear input also demodulates any slow change of hum amplitude (strap micro-motion, breathing) into 1–5 Hz components.
- Second mechanism: the condenser-microphone effect described by Chi et al. Charge on the floating node is conserved, so ΔV = V_DC·ΔC/C (computed):
  - with V_DC = 1.55 V, ΔC/C of 0.1%, 0.3% and 1% gives 1.6, 4.7 and 16 mV;
  - this matches the 4–6 mV rms scale and is independent per unit;
  - V_DC here can be the input-to-unit DC voltage, or any body↔unit/room static potential (triboelectric charge).
- Both mechanisms shrink if:
  - (a) the node is held in its linear range by R_B or a servo;
  - (b) the DC voltage across the capacitance that moves is near zero. This argues for a buffer-driven guard facing the arm (Q5) rather than a unit-ground plate facing the arm.
- Drift-rate check: I = C·dV/dt. The drift of tens of mV/s implies ~1 pA net into 30 pF, or ~200 pA into ~5 nF. If the copper GND plates sit against the forearm through thin card (≈0.4 nF for 45 cm² through 0.3 mm with εr ≈ 3, computed), C_body-unit is nF-class.
  - The 200 pA figure is then consistent.
  - With 1 GΩ the corner would be 0.3–1.6 Hz.
  - But see Q4/Q7: the unit then follows the local forearm, and the ECG is strongly attenuated.

**9. Op-amp choice summary.**
- MCP602 is adequate for bias current up to ~10–30 GΩ. Its noise (~1 µV rms) is fine, but its input range is the weak point at 3.3 V.
- LMC6482 is the best drop-in when it ships: rail-to-rail input, 20 fA, DIP. Microchip's own rail-to-rail-input 1 pA parts (e.g. MCP6042) may also fit, but were not verified in this session.
- LMP7721 has the lowest bias (fA) but is SOIC-only, needs an adapter, and has the same range limitation.
- ADA4530-1 and OPA129 need supplies of 4.5 V or more, or ±5 V.

### Gaps
- No measured insulation resistance of solderless breadboards at low voltage (1–3 V) or versus humidity was found. Only the 500 MΩ at 500 V minimum spec is available. A home test is advised: measure the node drift with no R_B.
- The ADS1292R PGA common-mode limits at gain 1 were not re-checked in this session.
- The unit-to-body and unit-to-room capacitances of the actual bracelets are unknown. They are the key parameters for the corner frequency and the attenuation, and could be measured by injecting a known square wave through a small capacitor.
- The Ohmite SM104031007FE voltage coefficient and humidity behaviour were not checked.

## Q4. Gel (resistive) electrode vs capacitive (insulated) electrode for the floating single-ended measurement; effect of electrode–skin impedance and its fluctuations at TΩ input

### Takeaway
At TΩ-class input, the electrode impedance does not attenuate the signal:
- gel: ~10–100 kΩ;
- dry: ~MΩ;
- capacitive on skin: 240–250 pF, i.e. ~60 MΩ at 10 Hz.

A wet/gel galvanic contact is preferable for this build. It is lowest-noise (Chi's "zero-resistance" limit), adds no second high-pass, and is least sensitive to friction. Its DC half-cell offset does not matter in a floating single-electrode loop (no DC current flows), but its fluctuations do: skin-stretch potentials are 5–10 mV, reducible by abrasion.

Capacitive electrodes remove electrochemistry but add a second floating node that needs its own bias, triboelectric/friction artifacts, and long settling. Neither choice fixes the dominant floating-unit problems.

### Cited Findings
- Coupling capacitance on skin is 240 pF (Spinelli prototype), 250 pF for EPIC PS25255, and 300 pF to several nF for insulated electrodes (Chi RBME). — [Spinelli & Haberman 2010](https://ri.conicet.gov.ar/bitstreams/de7603d4-c76a-4268-ad03-2155e510fa15/download); [PS25255 datasheet](https://www.mouser.com/datasheet/2/613/ps25255-epic-qfn-sensor-electrophysiology-low-gain-1387253.pdf); [Chi et al. RBME 2010](https://isn.ucsd.edu/pub/papers/rbme10.pdf)
- Noise is lowest in the two limits, zero coupling resistance or infinite (pure capacitive). Friction artifacts are reduced by "low skin-electrode impedance (either … low coupling resistance, or high coupling capacitance)". Wet Ag/AgCl shows 1/f-like low-frequency drift from half-cell mismatch. — [Chi et al. RBME 2010](https://isn.ucsd.edu/pub/papers/rbme10.pdf)
- Wet electrodes: "dc offset voltages up to hundreds of millivolts appear in the metal/electrolyte interface". Capacitive electrodes "are … intrinsically safe, because no real charge transfer occurs". With 100 pF coupling and present-day op-amps, noise is similar to wet electrodes. — [Spinelli & Haberman 2010](https://ri.conicet.gov.ar/bitstreams/de7603d4-c76a-4268-ad03-2155e510fa15/download)
- With capacitive electrodes on skin, Spinelli saw ECG equal to simultaneous wet electrodes and "good rejection to motion artifacts" when tapping. Through a T-shirt, breathing artifacts were ~2 mV. — [Spinelli & Haberman 2010](https://ri.conicet.gov.ar/bitstreams/de7603d4-c76a-4268-ad03-2155e510fa15/download)
- Burbank & Webster (1978): skin abrasion reduces skin-potential motion artefact by "resistively loading the high-impedance transcutaneous potential generator". Ten 0.5 mm skin punctures reduced the artefact from 5–10 mV (via abstract/snippet). — [Burbank & Webster, MBEC 16:31–38](https://link.springer.com/article/10.1007/BF02442929)
- Capacitive electrodes recover slowly: more than 15 s with a 0.05 Hz corner. Large motion artifacts can saturate the input for long periods (τ = 320 s in the 1 nF/320 GΩ example). — [Chi et al. RBME 2010](https://isn.ucsd.edu/pub/papers/rbme10.pdf); [Sirtoli et al. 2023](https://espace2.etsmtl.ca/28253/1/Gagnon-G-2023-28253.pdf)

### Inferences
- In the floating single-electrode loop (body → electrode → buffer input → R_B → unit), no DC current flows apart from I_B. The electrode's DC half-cell potential is therefore absorbed by the floating body potential and does not appear at the input. Only its changes appear, high-passed by R_B·C. This is unlike a wired 2-electrode amplifier, where the offset difference appears directly.
- With a galvanic contact, the relevant time constant is R_B × (body↔unit + unit↔room capacitance). With a capacitive electrode there is a second time constant, R_B × (C_e + C_in), ≈ 0.26 s (0.6 Hz) for 1 GΩ and 256 pF (computed). The two corners stack, and the input divider C_e/(C_e+C_in) ≈ 250/256 = 0.98 becomes motion-dependent.
- Electrode-impedance fluctuations matter only through:
  - the divider with the input impedance, which is negligible at ≥10 GΩ for any contact below 100 MΩ;
  - mains current injected through the electrode impedance (Q5).

  Example: with 1 MΩ dry contact and 36 nA of induced mains current, the hum is 36 mV. A 10% change in contact impedance then modulates the hum by 3.6 mV, which the hum-removal model must track. Here a wet contact (≤100 kΩ) is 10× better.
- Recommendation for the experiment: use a gel electrode (Ag/AgCl) or a well-wetted sponge on a stable metal, with light abrasion, on the wrist. Do not use a capacitive electrode at this stage.

### Gaps
- No study was found that compares gel vs capacitive electrodes specifically for a battery-floating single-electrode unit.
- The wrist skin-stretch potential amplitude during typical arm motion was not found (only the 5–10 mV chest/forearm literature figures).

## Q5. Driven shields / active shielding of the electrode lead; does lead length matter when the electrode is resistive? Guarding the unit itself

### Takeaway
With a resistive contact, the lead is a low-impedance node (equal to the electrode impedance). Lead length matters mostly through mains current injected into the electrode impedance: hum ≈ 2π·50·C_lead·230 V·R_e. Shielding is therefore cheaper than for capacitive electrodes. Still, the buffer belongs at or next to the electrode (the "active electrode" rule).

A shield driven by the buffer output removes lead leakage and capacitance at a noise cost of e_n·C_SH/C_S, which is negligible here.

A potentially important extension (my derivation, untested): a driven guard layer between the unit's electronics and the arm. It would stop the unit's own ground from "seeing" the local arm, and so raise the signal-coupling factor.

### Cited Findings
- Active guarding avoids stray capacitance and leakage at the input but amplifies e_n by C_SH/C_S. The front end must sit in the electrode. — [Spinelli & Haberman 2010](https://ri.conicet.gov.ar/bitstreams/de7603d4-c76a-4268-ad03-2155e510fa15/download)
- An "active shield driven by a buffered version of the input signal has been shown to be effective … without introducing additional loading". — [Chi et al. BSN 2009](https://isn.ucsd.edu/pub/papers/bsn09.pdf)
- Noise pickup from external sources was "as problematic, if not more so, as the intrinsic noise sources … even with the active shield layer". — [Chi & Cauwenberghs BSN 2010](https://isn.ucsd.edu/pub/papers/bsn10.pdf)
- EPIC packages show a guard around the electrode. — [PS25255 datasheet](https://www.mouser.com/datasheet/2/613/ps25255-epic-qfn-sensor-electrophysiology-low-gain-1387253.pdf)
- MCP602 phase margin is 50° at G = +1 with a 50 pF load. — [MCP602 datasheet](https://ww1.microchip.com/downloads/en/DeviceDoc/21314g.pdf)

### Inferences
**Mains pickup on the lead (computed for 230 V, 50 Hz)**
- Each 0.1 pF of lead-to-mains-wiring capacitance injects 7.2 nA. 0.5 pF gives 36 nA.
- This produces 0.07, 0.72, 7.2 and 72 mV across R_e = 10 kΩ, 100 kΩ, 1 MΩ and 10 MΩ respectively.
- For a gel contact (≤100 kΩ) a 10–20 cm unshielded lead is acceptable (≤ a few mV). For a dry 1–10 MΩ contact it is not.
- Practical layout: put the MCP602 at the electrode (≤3–5 cm lead) and run the low-impedance buffer output to the ADS.

**Driven shield on the lead**
- A coax or shielded wire with the shield tied to the buffer output removes the lead's capacitance to unit ground, and with it the condenser-microphone term from lead motion.
- Add 100 Ω–1 kΩ in series with the buffer output before the shield, because the MCP602 is specified at 50 pF load. Shield capacitance of 100 pF/m or more could ring.

**Guarding the unit itself (derivation)**
- Without a guard, charge conservation on the floating unit gives:

  V_meas = (V_arm − V_room)·C_UE/(C_UE + C_BU)

  C_UE is the unit↔room capacitance and C_BU the unit↔local-arm capacitance.
- Typical values: about 1.5 pF for C_UE (return-path estimate from body-channel-communication work) and 10–100 pF for C_BU. This gives k = 0.015–0.13 (computed), so a lead-I-sized difference is attenuated 8–70×.
- If the face of the unit toward the arm is a conductor driven by the buffer output (insulated from skin), the arm sees a surface at its own potential. The coupling then becomes k = (C_UE + C_GE)/(C_UE + C_BU,residual), where C_GE is the guard↔room capacitance. This could raise k several-fold.
- Do NOT tie a copper plate to unit GND facing the arm: that maximises C_BU and minimises k.

This is a novel, untested inference. It must be checked on the bench (inject a known signal into a saline/arm phantom and measure k with and without the guard).

### Gaps
- No published floating-unit active-guard experiment was found.
- The C_UE figure (~1.5 pF) is one measurement from body-channel-communication work, not a wrist-ECG measurement. — [Maity et al., arXiv 1805.05200 (via search summary)](https://arxiv.org/pdf/1805.05200)
- No quantitative triboelectric data for shielded vs unshielded short leads on a wrist was found.

## Q6. Safety (IEC 60601-1 patient leakage, battery-powered unit)

### Takeaway
IEC 60601-1:2005 sets these limits for every applied-part type (B, BF, CF):
- d.c. patient leakage and patient auxiliary current: 10 µA in normal condition, 50 µA in single fault;
- a.c.: 100/500 µA for B/BF, 10/50 µA for CF.

The 1 MΩ series resistor limits the worst-case DC current from the 3.3 V or 5 V rails to 3.3–5 µA, inside the normal-condition limit. In a floating one-electrode unit there is no galvanic return path at all, so the real risk is charging from mains while worn.

### Cited Findings
- IEC 60601-1:2005, Table 3:
  - patient auxiliary current, and patient leakage from patient connection to earth: d.c. 10 µA NC / 50 µA SFC for type B, BF and CF; a.c. 100/500 µA for B and BF, 10/50 µA for CF;
  - total patient leakage with applied parts connected together: d.c. 50/100 µA; a.c. 500/1000 µA (B/BF) and 50/100 µA (CF);
  - a.c. limits apply to frequencies ≥0.1 Hz.
  — [IEC 60601-1:2005 excerpt (URI course copy)](https://www.ele.uri.edu/Courses/bme484/iec60601-1ed3.0_parts.pdf)
- Touch current is 100 µA NC / 500 µA SFC. — [IEC 60601-1:2005 excerpt](https://www.ele.uri.edu/Courses/bme484/iec60601-1ed3.0_parts.pdf); consistent with [Delta, Leakage Current Considerations (Ed. 3.2 summary)](https://psu.deltaww.com/uploads_delta/698ec66eab1a4LeakageCurrentConsiderationsforMedicalPowerSupplies.pdf)
- Delta notes that 50 mA hand-to-foot for ≥2 s can cause ventricular fibrillation. — [Delta](https://psu.deltaww.com/uploads_delta/698ec66eab1a4LeakageCurrentConsiderationsforMedicalPowerSupplies.pdf)
- MCP602 absolute maximum: inputs V_SS−1.0 V to V_DD+1.0 V, ±2 mA input-pin current, ESD ≥3 kV HBM. — [MCP602 datasheet](https://ww1.microchip.com/downloads/en/DeviceDoc/21314g.pdf)

### Inferences
- Worst-case DC through the electrode is V/1 MΩ = 3.3 µA (3.3 V) or 5 µA (5 V power-bank rail) (computed). That is below 10 µA NC, so the 1 MΩ also covers single faults inside the unit.
- The 1 MΩ also limits current into the op-amp pin: a 2 kV static discharge from the body gives ≤2 mA, the pin's absolute maximum.
- The ADS1292R AC lead-off pilot (6 nA) and the op-amp I_B (pA) are negligible.
- Rules:
  - never wear a unit while its power bank is charging from mains;
  - never connect the unit by USB to a mains-powered computer while the electrode is on skin. A laptop on its own battery is safer, but it adds a capacitive and galvanic path, which the project already saw as a "hidden lead".
- The 1 MΩ adds only 0.8 µV rms of noise (1–40 Hz, computed) and forms no relevant pole with ≤10 pF input capacitance (≥16 kHz).

### Gaps
- IEC 60601-1 rules for a non-medical DIY device are not binding. The table is used only as an engineering benchmark.
- The amendment 2 (Ed. 3.2) text was not checked line by line. The secondary summary is consistent with the 2005 Table 3 values.

## Q7. Is there any published lead-I ECG from two independent floating units with one high-impedance electrode each? Any noise floor that makes it impossible?

### Takeaway
None was found in this literature set. Every capacitive/EPS ECG system reviewed has at least one of:
- a wired common reference between electrodes (Chi's V_cm daisy-chain);
- a body ground or reference electrode (Chi BSN 2010, Spinelli);
- a differential pair (EPIC).

The 2003 wrist-EPS paper used one sensor per wrist, but its reference arrangement is not stated in the abstract. The intrinsic electronic noise floor (≈5–20 µV rms with MCP602 and 1–10 GΩ) does not make it impossible. The barriers are physical:
- the capacitive attenuation k = C_UE/(C_UE + C_BU) ≈ 0.015–0.13;
- conversion of static and mains potentials into noise by capacitance fluctuations;
- the need for k_L/k_R to match closely.

### Cited Findings
- Chi BSN 2009: electrodes share a wired V_cm common line, and the "signal ground was floating with respect to the body". — [Chi et al. BSN 2009](https://isn.ucsd.edu/pub/papers/bsn09.pdf)
- Chi BSN 2010: the wireless system is battery-floating but uses a daisy chain with V_cm and a subject ground contact (driven or passive). — [Chi & Cauwenberghs BSN 2010](https://isn.ucsd.edu/pub/papers/bsn10.pdf)
- Spinelli: reducing V_CM requires "connecting the patient to the amplifier ground by means of a low impedance path" (plate capacitor, wet electrode or DRL). — [Spinelli & Haberman 2010](https://ri.conicet.gov.ar/bitstreams/de7603d4-c76a-4268-ad03-2155e510fa15/download)
- EPIC PS25255 is used differentially in pairs for ECG. — [PS25255 datasheet](https://www.mouser.com/datasheet/2/613/ps25255-epic-qfn-sensor-electrophysiology-low-gain-1387253.pdf)
- Harland et al. 2003: two wristwatch EPS, one per wrist, high-resolution ECG. The reference/wiring is not stated in the abstract. — [Sussex figshare](https://sussex.figshare.com/articles/journal_contribution/High_Resolution_Ambulatory_Electrocardiographic_Monitoring_using_Wrist_Mounted_Electric_Potential_Sensors/23378543)
- The return-path capacitance of a floating wearable to earth was estimated at ~1.5 pF in body-channel-communication work (via search summary). — [arXiv 1805.05200](https://arxiv.org/pdf/1805.05200)
- Achieved intrinsic noise of wired capacitive front ends: 3.8 µV rms (Chi 2010) and 14 µV rms (Chi 2009). The simulation in Sirtoli 2023 gives 6.1 µV rms. — [Chi BSN 2010](https://isn.ucsd.edu/pub/papers/bsn10.pdf); [Chi BSN 2009](https://isn.ucsd.edu/pub/papers/bsn09.pdf); [Sirtoli et al. 2023](https://espace2.etsmtl.ca/28253/1/Gagnon-G-2023-28253.pdf)

### Inferences
- The expected single-ended ECG per unit is ≈ k × (V_arm − capacitance-weighted body potential). With lead I ≈ 1 mV and k = 0.05–0.15 (C_BU 10–30 pF, C_UE 1.5–5 pF, computed), the L−R difference is ≈ 50–150 µV. This is above a ~10 µV electronic floor, so electronics noise does not forbid it.
- What does forbid it is the following. Static or slowly varying body↔room potentials (V-scale) and mains (tens–hundreds of mV after k) enter as k_i(t)·V. A 0.3% independent change in k per unit turns 1.5 V into 4.7 mV (computed), the same scale as the observed per-unit noise.
- Raising k (unit-side driven guard, Q5) and reducing the static voltage across moving capacitances are the levers that circuit design can pull.
- A copper plate at unit GND pressed on the forearm makes k ≈ 0.003–0.015 (if C_BU ≈ 0.1–0.5 nF, computed). The measurement then becomes "wrist vs the same forearm", ≈ 0 ECG, consistent with the project's same-arm results. Check the orientation and purpose of the plates in the current bracelets.

### Gaps
- No primary-source measurement of k (unit-to-room vs unit-to-arm capacitance) for a wrist-worn unit was found.
- The full Harland 2003 text, which might clarify whether the two wrist EPS were independent, was not accessible.
- Marcucci et al., Sensors 2026, the only known direct test (separate grounds, "not reliably detectable"), was found in the earlier research round and was not re-read here.
