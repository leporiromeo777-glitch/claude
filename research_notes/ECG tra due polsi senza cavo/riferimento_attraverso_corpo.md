# Shared reference or calibration for two floating wrist ECG nodes, through the body or the environment

Scope: two battery-powered bracelets (ADS1292R + ESP32-S3), one gel electrode per wrist, no wire between them. Each measures its electrode against its own floating mid-supply, so each sees k x (body potential relative to the room), with k about 0.05-0.1. A PC scales one side by the 50 Hz hum ratio and subtracts.

Method note: WebFetch was blocked in this session for doi.org, sciencedirect.com and arxiv.org (host not in the allowed network list), and Firecrawl was out of credits. All cited findings below therefore come from search-result abstracts and snippets, not full texts. Numbers quoted from snippets should be checked against the papers before being relied on. Everything under "Inferences" is my own calculation or reasoning from a simple lumped-capacitance model (described in section 3), not a published result.

## 1. Human body communication (galvanic, capacitive, EQS-HBC, Wi-R, IEEE 802.15.6): path loss, frequencies, power, and whether it can carry a reference or a sub-µs clock

### Takeaway
A body link between the wrists is practical: EQS-HBC channel loss is roughly 40-75 dB, at 1-21 MHz carriers, with vendor-claimed energy below 100 pJ/bit. But it cannot carry a shared *potential*. Its channel gain is set by the same return-path capacitances (device-to-earth, body-to-earth) that set k. So a body link gives data and timing, or a second way to measure the coupling, never a common reference. For the timing the ECG needs (about 10 µs), ESP-NOW/BLE-class radio sync or the mains phase itself is already enough.

### Cited Findings
- **EQS-HBC channel loss is dominated by the return path and by termination.** Maity, Sen et al. (IEEE TBME, "Bio-Physical Modeling, Characterization and Optimization of EQS-HBC"):
  - Channel loss depends strongly on the receiver termination impedance.
  - Capacitive voltage-mode termination improves low-frequency loss by up to 50 dB compared with 50 Ω instruments, which give a pessimistic estimate.
  - Measured loss was -43 dB with 13 pF termination and -47 dB with 79 pF.
  - A wearable prototype showed about 9 dB more loss than an oscilloscope measurement.
  - The paper's conclusion is headed "Channel Loss dominated by Return Path".
  - Sources: [arXiv 1805.05200](https://arxiv.org/abs/1805.05200v1); [IEEE TBME DOI](https://doi.org/10.1109/tbme.2018.2879462)
- **BodyWire-HCI (Purdue).**
  - About 40 dB of loss for a 3.3 V transmitter. The loss depends on device size, body location and posture, and can reach about 70 dB. — [ACM IMWUT BodyWire-HCI](https://dl.acm.org/doi/fullHtml/10.1145/3406238)
  - Another version of the paper gives -45 to -55 dB across all users. — [NSF PAR copy](https://par.nsf.gov/servlets/purl/10222327)
- **Fully wearable to wearable EQS-HBC loss** was 69-75 dB (Purdue, Frontiers in Electronics, inter-human body communication). — [Frontiers / Purdue PDF](https://engineering.purdue.edu/~shreyas/SparcLab/static/pdfs/j/DY_Frontiers_IHBS.pdf)
- **Body capacitance and the receiver's ground.** An in-the-wild interference paper (Purdue) uses C_BODY of about 150 pF. It notes that increasing the receiver's ground-to-earth capacitance minimises channel loss through the body. — [arXiv 2011.00300](https://arxiv.org/pdf/2011.00300)
- **Heart-implant-to-wrist EQS-HBC (2026).**
  - Loss to the wrist was about -83 dB, with a range of -67 to -93 dB across body locations.
  - Single-ended reception beat differential reception by 2-4 dB.
  - Source: [PMC13667299](https://pmc.ncbi.nlm.nih.gov/articles/PMC13667299)
- **Body-resonance HBC (2024 preprint).** With the receiver fixed at the wrist, moving the transmitter along the opposite arm toward the shoulder reduces channel capacity. — [arXiv 2411.10905](https://arxiv.org/pdf/2411.10905)
- **IEEE 802.15.6 HBC.**
  - 21 MHz is the frequency the standard defines for HBC.
  - A Purdue study found a galvanic receiver had about 5 dB lower path loss than a capacitive receiver close to the transmitter. A capacitive receiver had about 15 dB lower loss at larger separation. This was an in-body to out-of-body study.
  - Source: [Purdue IMS paper](https://engineering.purdue.edu/~shreyas/SparcLab/static/pdfs/c/IMS_AD_Channel%20Modeling%20for%20Physically%20Secure.pdf)
- **Galvanic EQS-HBC** has its own biophysical model from the same group. Title only, not read. — [bioRxiv 2020.11.23.394395](https://www.biorxiv.org/content/10.1101/2020.11.23.394395.full.pdf)
- **Galvanic coupling IBC measurements (ETH thesis).**
  - Excitation was 1 mA peak over 10 kHz-1 MHz.
  - The thorax showed an average attenuation of 55 dB. Extremities and joints transmitted worse.
  - No arm-to-arm curve was found in the snippets.
  - Source: [ETH Research Collection thesis](https://www.research-collection.ethz.ch/mapping/eserv/eth:29911/eth-29911-02.pdf)
- **Galvanic channel electrode interface (2025 NanoCom paper).** Interface discontinuities add up to about 8 dB of nonlinear attenuation, and gel plus foam reduce attenuation. Attribution comes from the search summary. — [Politecnico di Milano repository](https://re.public.polimi.it/retrieve/ef33a590-92cf-4f26-b83b-18486353a5e0/3760544.3764132%20%281%29.pdf)
- **Ixana Wi-R (commercial EQS-HBC). All figures are vendor-reported.**
  - Energy below 0.1 nJ/bit, quoted as about 100x better than BLE at more than 15 nJ/bit.
  - The YR11 chip runs up to 1 Mbps with a 1-20 MHz centre frequency and about 0.2 mA peak current.
  - Range is about 2-5 m along a conductor and under about 10 cm off the body.
  - YR21 reaches 20 Mbps; YR22 at 4 Mbps was shown at CES 2024.
  - Sources: [CNX Software](https://www.cnx-software.com/2023/02/07/the-wi-r-protocol-relies-on-body-for-data-communication-consumes-up-to-100x-less-than-bluetooth/); [arXiv 2307.11213 "Can Wi-R enable perpetual IoB nodes?"](https://arxiv.org/pdf/2307.11213); [CES 2024 award listing](https://www.ces.tech/ces-innovation-awards/2024/ixanas-wi-r-100x-lower-power-4mbps-body-area-network-chip/)
- **Time sync from mains-induced skin potentials (TouchSync; Yan, Tan, Li, Huang, IEEE TMC 2019).**
  - 50/60 Hz skin potentials induced by powerline radiation are periodic and synchronous across one wearer and even between wearers.
  - Folded into an NTP-style exchange, they gave errors below 3 ms on the same wearer and below 7 ms between wearers 10 km apart.
  - That accuracy used only standard system calls, with no hardware timestamping.
  - Sources: [arXiv 1709.08296](https://arxiv.org/abs/1709.08296v1); [NTU PDF](https://personal.ntu.edu.sg/tanrui/pub/touchsync.pdf)
- **Radio sync benchmarks for multi-node biosignal systems:**
  - A 2026 cuff-less blood-pressure platform claims sub-µs synchronization over a proprietary 2.4 GHz protocol. — [IEEE JTEHM 2026](https://doi.org/10.1109/JTEHM.2026.3687981)
  - A UWB-synchronised 3-node ECG system reports inter-node error below 10 µs. — [Measurement 2026, Lv et al.](https://www.sciencedirect.com/science/article/abs/pii/S0263224126017537)
  - A 2025 paper titled "Methods for microsecond accuracy synchronization of WBANs ... using Bluetooth Low Energy" (title only, not read). — [Measurement 2025](https://www.sciencedirect.com/science/article/pii/S0263224125009947)
  - Enhanced ShockBurst gave sub-ms deterministic latency, suitable for 500-1000 Hz biosignals. — [arXiv 2509.06541](https://arxiv.org/pdf/2509.06541)
  - A wired wearable network achieved sub-µs clock skew. — [INESC TEC](https://repositorio.inesctec.pt/server/api/core/bitstreams/1e3afa44-78b1-4310-9bd6-a881a251531a/content)
- **No source was found that uses HBC itself to distribute a clock or a phase reference with sub-µs accuracy between wearables.** See Gaps.

### Inferences
- **Why HBC cannot provide a common reference.**
  - Each HBC receiver measures the arriving field against its own floating ground.
  - The received amplitude is (Tx voltage) x (a capacitive divider set by Tx-to-earth return capacitance, body-to-earth capacitance (~150 pF), and Rx-to-body and Rx-to-earth capacitances).
  - These are exactly the capacitances that set k for each bracelet (section 3).
  - So an HBC link can tell each node what the other measured (data), and when (timing). It can also measure a coupling-dependent gain that is mathematically the same as a "pilot tone" (section 2). It cannot transfer an absolute potential.
  - There is a deeper limit. The body is the signal source for a wrist-to-wrist lead, so the only reference both nodes can share without a wire lies outside the body: the room/earth, reached through each device's capacitance to earth.
- **Required timing.**
  - The user's analysis removes hum harmonics per side before subtraction (project memory). After that, misalignment only matters for in-band common-mode residue: residue ≈ 2π·f·Δt × CM amplitude.
  - With 10 mV of common mode at 10 Hz at the bracelet input and Δt = 100 µs, the residue is about 60 µV. That is larger than the k-scaled QRS (about 35-70 µVpp, see section 3).
  - So aim for Δt of 10 µs or better. This is reachable with per-sample micros timestamps plus ESP-NOW beacons (current design), or with UWB/proprietary 2.4 GHz.
  - The 50 Hz phase, measured simultaneously by both wrists (the body is quasi-equipotential at 50 Hz), is itself a shared time reference, as in TouchSync. The user's complex 50 Hz ratio per window already absorbs any constant offset.
  - An HBC link is not needed for timing.
- **DIY EQS-HBC with the existing parts is possible but adds nothing for the reference.**
  - The transmitter would be an ESP32-S3 LEDC square wave at 100 kHz-1 MHz into an insulated plate or the electrode, through about 1 MΩ.
  - The receiver would be a high-impedance amplifier plus comparator.
  - With 3.3 V and 50-75 dB of loss, the receiver sees about 0.6-10 mV.
  - It would be useful only as a coupling probe, and it would compete with the ECG input on the same electrode.
- **Ixana parts are vendor-claimed.** I found no evidence they are sold to hobbyists. Treat Wi-R as not available for this build.

### Gaps
- No arm-to-arm (wrist-to-wrist) EQS or galvanic path-loss curve was found in snippets. The full Maity/Sen TBME paper and the ETH thesis should contain body-segment data. Full texts were not reachable (network block).
- No published HBC-based clock distribution with a stated sub-µs accuracy was found.
- Wi-R availability, price and current datasheets were not verified. Figures are 2023-2024 vendor claims.

## 2. Active pilot tone: can one bracelet inject a known signal so the other estimates coupling gain and phase in real time? Prior art and safety limits

### Takeaway
Injecting a known signal to track electrode coupling in real time is established in capacitive-ECG work. The ADS1292R already contains two usable injectors:
- AC lead-off: a 6 or 22 nA square wave at f_DR/4, which is 125 Hz at 500 SPS.
- Respiration modulation at 32 or 64 kHz on channel 1.

In a lumped model, a bracelet's self-pilot measures its own total coupling capacitance. A cross pilot measures k_A·k_B. The 50 Hz ratio is still needed for k_A/k_B, unless a third body-worn "pilot beacon" modulates the body potential. These nA-µA currents are far below IEC 60601-1 limits (10 µA DC, 100 µA AC normal condition).

### Cited Findings
- **Injection signals for capacitive ECG.**
  - An injection signal can track coupling-capacitance variations in real time, and the resulting electrode-tissue impedance signal can feed adaptive filtering of motion artifacts.
  - Sources (Serteyn et al., capacitive ECG motion artifacts): [ResearchGate 257601878](https://www.researchgate.net/publication/257601878_Using_an_injection_signal_to_reduce_motion_artifacts_in_capacitive_ECG_measurements); [ResearchGate 264902415, TBME paper](https://www.researchgate.net/publication/264902415_Motion_Artifacts_in_Capacitive_ECG_Measurements_Reducing_the_Combined_Effect_of_DC_Voltages_and_Capacitance_Changes_Using_an_Injection_Signal)
  - The same literature, as summarised in search, notes two things:
    - Earlier adaptive schemes injected a *voltage* rather than a current.
    - Demodulating the power-line interference itself as a coupling reference picks up power-line *amplitude* variation as well as coupling changes. That is the weakness of a hum-only calibration on a single node.
    - Source: [ResearchGate 264902415](https://www.researchgate.net/publication/264902415_Motion_Artifacts_in_Capacitive_ECG_Measurements_Reducing_the_Combined_Effect_of_DC_Voltages_and_Capacitance_Changes_Using_an_Injection_Signal)
- **Patent: two injection signals to determine coupling quality.** A patent describes generating two injection signals to determine the quality of capacitive coupling, for example the coupling capacitance. The injection frequencies must be high enough to be removed from the ECG with a simple low-pass filter. — [US patent document 10588571](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/10588571)
- **ADS1292R lead-off sources.**
  - The LOFF register's ILEAD_OFF[1:0] bits select 6 nA, 22 nA, 6 µA or 22 µA, with ±10 % accuracy.
  - The FLIP1/FLIP2 bits swap source and sink.
  - Sources: [TI ADS1292R datasheet SBAS502C, electrical characteristics](https://www.ti.com/document-viewer/lit/html/SBAS502C/electrical-characteristics-sbas459528); [lead-off section](https://www.ti.com/document-viewer/ADS1292/datasheet/lead-off-sbas4593942)
- **ADS1292R AC lead-off.**
  - The device can source and sink current alternately at the input, creating an out-of-band AC excitation at f_DR/4. FLEAD_OFF (LOFF register 03h, bit 0) = 1 selects AC lead-off at f_DR/4.
  - The datasheet example is 500 Hz at 2 kSPS, so 125 Hz at 500 SPS.
  - AC lead-off can run during ECG acquisition.
  - Sources: [TI AC lead-off](https://www.ti.com/document-viewer/lit/html/SBAS502C/ac-lead-off-sbas4591313); [LOFF register](https://ti.com/document-viewer/lit/html/SBAS502C/loff-lead-off-control-register-address-03h-sbas4593848.html)
- **ADS1292R respiration circuit (R version only).**
  - Channel 1 modulation and demodulation (RESP_MOD_EN, RESP_DEMOD_EN1) run from an internal or external clock at 32 or 64 kHz.
  - The demodulation phase is programmable in 11.25° steps at 32 kHz and 22.5° steps at 64 kHz.
  - TI recommends gain 3-4 with 112.5-135° at 32 kHz, and gain 2-3 with 135-157° at 64 kHz.
  - Sources: [TI respiration](https://www.ti.com/document-viewer/ADS1291/datasheet/respiration-sbas4594706); [TI detailed design procedure](https://www.ti.com/document-viewer/lit/html/SBAS502C/detailed-design-procedure-x5999)
- **IEC 60601-1 limits (secondary sources; Table 3 not read directly).**
  - Patient leakage, normal condition (NC): 100 µA for types B and BF, 10 µA for CF.
  - Patient leakage, single fault (SFC): 500 µA for B and BF, 50 µA for CF.
  - Sources: [XP Power](https://www.xppower.com/resources/blog/overcoming-patient-leakage-current-issues); [Advanced Energy](https://advancedenergy.com/en-us/about/news/blog/safety-requirements-in-medical-equipment-designing-for-bf-and-cf-classifications)
  - Conflict on the AC/DC split: one source gives a BF patient leakage limit of 100 µA AC and 10 µA DC in normal condition. The others give 100 µA with no AC/DC split. — [MDDI leakage-current testing](https://www.mddionline.com/testing/leakage-current-testing-for-patient-monitoring-devices)
  - Patient auxiliary current is the current between patient connections that is not intended to produce a physiological effect. Its allowable values sit in Table 3 together with patient leakage. — [URI IEC 60601-1 ed.3 excerpt](https://www.ele.uri.edu/Courses/bme484/iec60601-1ed3.0_parts.pdf)
  - The IEC measuring device loads the source with about 1 kΩ and has its half-power point near 1 kHz. Its response falls above about 1 kHz, which is how higher-frequency currents are weighted.
  - Sources: [TDK-Lambda leakage note](https://emea.lambda.tdk.com/uk/KB/Understanding-leakage-currents-in-medical-applications.pdf); [MDDI "Leakage current standards simplified"](https://www.mddionline.com/components/leakage-current-standards-simplified)

### Inferences
These inferences use the lumped model of section 3. B is the body, E the earth/room, and D_i the circuit common of bracelet i. The capacitances are:
- C_b: body to earth, ~100-300 pF.
- C_de,i: device i to earth, a few pF (estimate).
- C_db,i: device i to body, through the case and strap, tens of pF (estimate).
- C_tot,i = C_db,i + C_de,i.
- k_i = C_de,i / C_tot,i.

- **Self-pilot (the node injects into its own electrode, current returning through its own coupling).**
  - The node measures V_self = I/(2π f C_tot,i). This tracks strap/contact changes in real time.
  - With the ADS1292R AC lead-off at 6 nA and 125 Hz, and C_tot = 30-50 pF, V_self is about 0.15-0.25 V peak. At 22 nA it is about 0.56-0.93 V peak.
  - These are large signals, so PGA gain 1 is needed. They sit at exactly f_s/4, so they are trivial to demodulate and to notch out.
  - At 500 SPS, all odd harmonics of the square wave alias back onto 125 Hz. Amplitude is still proportional to 1/C_tot, but the absolute scale needs a one-off check.
- **Cross-pilot (node A injects, node B listens).**
  - A's injection moves the body potential relative to earth by roughly V_self,A · C_de,A/(C_b + C_de,A), which is about 1-3 %.
  - B sees k_B times that: about 0.25 V × 0.02 × 0.05 ≈ 0.25 mV peak.
  - That is easily measurable by lock-in within about 1 s, against a noise floor of a few µV.
  - Algebra in this model:
    - T_AB = k_A·k_B·C_tot,A / C_b
    - T_BA = k_A·k_B·C_tot,B / C_b
    - So T_AB/T_BA = C_tot,A/C_tot,B. This is a consistency check against the two self-pilots.
    - The product gives k_A·k_B = T_AB·C_b/C_tot,A.
  - The pilots cannot give k_A/k_B by themselves, because the ratio of C_de values stays unknown.
  - Combined with the 50 Hz ratio r = k_A/k_B, they give the absolute values: k_A = sqrt(r·T_AB·C_b/C_tot,A) and k_B = k_A/r. Here C_b must be assumed (100-300 pF), so the absolute scale has roughly ±40 % uncertainty.
  - Practical value of the pilots:
    1. A real-time tracker of C_db changes (strap pressure, sweat) between hum updates.
    2. A sanity check on the hum ratio.
    3. Calibration that keeps working where mains is weak (outdoors, in a car) if C_de is assumed stable. That assumption is unverified.
- **"Artificial mains": a third body-worn pilot beacon is the clean way to get k_A/k_B without mains.**
  - A small third node (for example the existing ESP32 receiver worn on the belt) has one electrode on the torso or abdomen. It drives a known square or sine wave between that electrode and its own case.
  - This changes the whole-body potential relative to the room. Both bracelets then see k_L·ΔV and k_R·ΔV, exactly like mains hum but at a frequency the user chooses, for example 150-220 Hz at 500 SPS, away from 50 Hz harmonics and the ECG band.
  - Expected size: ±1.65 V × about 2 % ≈ 33 mV of body swing, giving about 1.6 mV at k = 0.05.
  - This needs no wire to either wrist. It is a third device, not a third wire.
  - Its weakness: k is frequency-independent only while every coupling is capacitive (above the bias corner, section 4), so check that the pilot-derived ratio matches the 50 Hz ratio.
- **Bracelet-only alternative.**
  - An ESP32-S3 LEDC PWM can serve as the pilot. Use a different frequency per bracelet (for example 173 Hz and 191 Hz) and inject through 100 nF in series with ≥1 MΩ into the bracelet's own electrode.
  - This gives the self-pilot and the cross-pilot simultaneously, without time-multiplexing the ADS lead-off.
  - Extra parts per bracelet: one 1-10 MΩ resistor and one 100 nF capacitor.
- **Respiration channel as a 32 kHz coupling meter (speculative).**
  - Channel 1 of the ADS1292R could measure the impedance between the wrist electrode and an insulated plate tied to the bracelet common. At 32 kHz, 30 pF is about 166 kΩ.
  - That gives C_tot continuously while channel 2 records the ECG.
  - It needs the external series capacitors and resistors of TI's respiration reference design. Whether it works with one skin electrode plus a capacitive plate was not found in any source.
- **Safety margins.**
  - 6-22 nA AC lead-off is about 1/5000 of the 100 µA AC limit.
  - An ESP32 pilot through ≥1 MΩ is limited to ≤3.3 µA even in a fault (GPIO stuck high), which is below the 10 µA DC limit. A series capacitor makes the DC current zero in normal use.
  - Avoid the ADS1292R 6 µA and 22 µA *DC* lead-off settings for continuous wear. The 22 µA DC setting exceeds the 10 µA DC normal-condition figure that the sources quote.
- **Local DRL is counter-productive with one electrode.** With only one electrode per bracelet, a driven-right-leg loop on that bracelet would drive the body toward the bracelet common. That nulls the very body-to-device voltage that carries the signal. RLD only helps if the bracelet has a real two-point lead.

### Gaps
- Not found: any paper that uses a cross-node pilot between two *separate floating* wearables to calibrate a wireless differential biopotential. The injection literature is single-device (capacitive electrode coupling).
- The IEC 60601-1 Table 3 patient auxiliary current values were not read directly.
  - The often-quoted rule for frequencies above 1 kHz (limit scaled with frequency, capped at 10 mA rms for non-frequency-weighted measurement) could not be verified from the sources reached.
  - The AC/DC split for BF patient leakage is contradictory across secondary sources.
- The exact amplitude and waveform of the ADS1292R AC lead-off excitation at the pin, and whether it can be enabled on channel 2 alone, need the datasheet LOFF_SENS table. Not read in full.

## 3. Physics of floating front ends: return path, capacitances, mains body potential, why single-ended needs a reference, and what sets k

### Takeaway
- The body sits at volts of 50 Hz relative to the room, through a capacitive divider:
  - ~1-3 pF to the wiring and ~100-300 pF to earth.
  - The displacement current is below 1 µA.
  - Body-to-earth impedance is about 20 MΩ at 50 Hz.
- A one-electrode floating bracelet measures k = C_de/(C_de + C_db) of the body-to-room voltage. The literature confirms the stray capacitances that make k vary with posture and with strap fit.
- The two biggest consequences are:
  1. A 1/k noise penalty, about 20-26 dB, for every amplifier and bias-resistor noise source.
  2. Any in-band common mode (motion, static charge) leaks through ratio errors and can saturate the input.

### Cited Findings
- **Patient-to-earth capacitance is 100-300 pF** (Haberman et al. 2011, cited in Spinelli's textbook chapter). Patients are coupled to the power line through electric and magnetic fields. Shielded leads divert displacement current away from the electrode impedances. — [Spinelli, "The Biological Amplifier" chapter](https://www.researchgate.net/profile/Enrique-Spinelli/publication/311920481_THE_BIOLOGICAL_AMPLIFIER_The_Road_to_Bioengineering/links/5ef0172da6fdcc73be942de2/THE-BIOLOGICAL-AMPLIFIER-The-Road-to-Bioengineering.pdf)
- **Other body capacitance figures:**
  - About 100 pF (PMC paper on charge exchange with ground). — [PMC4241473](https://pmc.ncbi.nlm.nih.gov/articles/PMC4241473/)
  - About 100 pF (2024 survey). — [arXiv 2401.06000](https://arxiv.org/pdf/2401.06000)
  - 100-200 pF to a distant ground (hobbyist measurement page). — [Extreme Electronics](https://www.extremeelectronics.co.uk/capacitance-of-a-human-body/)
  - About 150 pF (Purdue HBC work). — [arXiv 2011.00300](https://arxiv.org/pdf/2011.00300)
- **Displacement current and body-to-ground impedance (IMEKO 2009, dual-ground-electrode paper).**
  - The displacement current coupled to the body is below 1 µA.
  - Current through the reference electrode is below 1.6 % of it.
  - Body-to-ground impedance set by the stray capacitance C_b is about 20 MΩ.
  - Source: [IMEKO 2009 FP_214](http://www.imeko2009.it.pt/Papers/FP_214.pdf)
- **Metting van Rijn-type models.** Only displacement currents induced into the leads and the body need to be considered for power-line interference. Attribution from the search summary of the PLI-model literature. — [A comprehensive model for power-line interference in biopotential measurements](https://www.researchgate.net/publication/3806470_A_comprehensive_model_for_power-line_interference_in_biopotential_measurements)
- **Estimating stray capacitances from measurements** has been published: "Estimation of stray coupling capacitances in biopotential measurements". Title only. — [ResearchGate 51506452](https://www.researchgate.net/publication/51506452_Estimation_of_stray_coupling_capacitances_in_biopotential_measurements)
- **Induced body potential is a capacitive divider.** It is a fraction of the source voltage set by the ratio of the body-to-wiring and body-to-ground capacitances. With equal capacitors it is half the source. This is an idealised patent model, not a measured value. — [US patent document 11711882](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11711882)
- **Two-electrode (no ground electrode) amplifiers (Spinelli & Mayosky, IEEE TBME 2005).**
  - Power-line interference is significantly higher than with three electrodes.
  - Rejection becomes minimal at extreme values of the stray coupling impedance Z_C (null or infinite), depending on electrode-impedance unbalance.
  - A critical ΔZ_E, a function of CMRR and stray capacitances, decides the best configuration.
  - Source: [DOI 10.1109/tbme.2005.851488](https://doi.org/10.1109/tbme.2005.851488)
- **DRL-free single-ended amplifiers for small battery devices (Spinelli).**
  - The guideline is a device smaller than about 40 × 20 mm.
  - The prototype had power-line interference below 1.2 µVpp in an office.
  - This is for a device with its own local reference electrode. It shows that a small floating device "rides" the body potential when tied to it.
  - Source: [Size Constraint to Limit Interference in DRL-Free Single-Ended Biopotential Measurements](https://www.researchgate.net/publication/357547481_Size_Constraint_to_Limit_Interference_in_DRL-Free_Single-Ended_Biopotential_Measurements)
- **Capacitive grounding/DRL:**
  - Haberman et al. 2015 found that even large-area capacitors C_GND linking patient and amplifier leave significant common-mode voltages. They proposed a fully capacitive DRL (CDRL). — [Inderscience, "Capacitive driven-right-leg circuit design"](https://inderscience.com/offers.php?id=68051)
  - A capacitive right-leg (CRL) variant raised CMRR from 14.4 to 90.22 dB versus C-DRL under electrode-impedance mismatch. — [PMC7248718](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7248718/)
  - C-DRL struggles with interface-impedance mismatch, and Lim et al. built C-DRL into a chair seat. — [MDPI Electronics 9(2):293](https://www.mdpi.com/2079-9292/9/2/293)
  - Dry capacitive electrodes plus DRL have been built into a portable clothing-integrated ECG. — [Zompanti et al., Sensors 2021 (DOAJ)](https://doaj.org/article/9683195daf454beea355da9745b0bb5d)
- **A floating battery device needs only a weak tie to the body.** Chi & Cauwenberghs found that even a simple passive dry contact to system ground is sufficient, because the wireless system is battery-powered and floats close to the body. — [Chi & Cauwenberghs, BSN 2010](https://isn.ucsd.edu/pub/papers/bsn10.pdf)
- **Walking and static body charge.**
  - Triboelectric sole-floor charge transfer raises body voltage step by step.
  - ANSI/ESD S20.20 requires a footwear/flooring system to keep body voltage *below 100 V* (tested per ANSI/ESD STM97.2). So uncontrolled floors can exceed this.
  - Peak triboelectric currents of up to tens of µA were reported in a patent, mostly below 10 µA. Attribution from the search summary.
  - Sources: [RS DesignSpark, charge generation from flooring](https://www.rs-online.com/designspark/how-to-manage-charge-generation-from-flooring); [In Compliance, "Walking the Line"](https://incompliancemag.com/walking-the-line-the-interaction-of-flooring-and-footwear-in-walking-body-voltage-generation/); [US patent document 6762917](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/6762917)

### Inferences
**Lumped model of one bracelet (my derivation).**
- Electrode impedance Z_e (gel) is small compared with the capacitive impedances. For example, 30 pF is about 106 MΩ at 50 Hz.
- The bracelet common D couples to the body through C_db and to the room/earth through C_de.
- Above the bias corner (section 4), the input sees v = V_BD = k·(V_B − V_E) with k = C_de/(C_de + C_db).

**Numbers** (C_de and C_db are my estimates; no published wrist-band measurements were found):

| C_de | C_db | k |
|---|---|---|
| 2 pF | 20 pF | 0.09 |
| 2 pF | 50 pF | 0.04 |
| 3 pF | 50 pF | 0.057 |
| 5 pF | 20 pF | 0.20 |
| 5 pF | 100 pF | 0.048 |

The user's assumed k of 0.05-0.1 is consistent with this.

**Mains body potential.**
- V_B ≈ 230 V × C_pb/(C_pb + C_b).
- For C_pb = 1-3 pF and C_b = 100-300 pF, this gives 0.8-6.7 V rms.
- The matching displacement current at 230 V and 50 Hz is 0.07-0.22 µA, consistent with "<1 µA".
- The bracelet then sees about 40 mV to over 1 V rms of hum. The project's earlier simulation assumed "hundreds of mV".
- At gain 1 the ADS1292R differential range is about ±2.4 V (VREF 2.42 V, from memory of the datasheet). Gain must therefore stay at about 1-2 in strong fields. That raises the input-referred noise compared with gain 6-12.

**Why a single-ended input needs a reference, and what that reference is here.**
- A voltage is only defined between two nodes. With one electrode, the second node is the bracelet common.
- The common's potential is set only by capacitances to the body and to the room. So the "reference" of each measurement is really the room/earth, seen through C_de.
- For a wrist-to-wrist lead, the shared reference cannot be the body, because the body is the source. It must be the environment. This is why k exists and why it moves with posture: C_de changes when the arm lies on a table, hangs, or is under a blanket, and C_db changes with strap pressure.

**Recovered Lead I and the error budget.**
- The recovered lead is v_L − (k_L/k_R)·v_R = k_L·(φ_L − φ_R) + δ·k_L·V_CM. Here δ is the relative error of the ratio, and V_CM is any common-mode body potential in the ECG band (motion, triboelectric, static fields).
- A δ of 1 % with 100 mV of in-band common mode at the bracelet leaves 1 mV. That is larger than the scaled QRS.
- So the method can work only when in-band common mode is small (rest, sleep, seated). Walking-induced body-voltage steps of tens to hundreds of volts (k × 100 V = 5 V) would also saturate the input at gain 1 until the bias network recovers.

**The noise penalty is the central SNR problem.**
- The ECG appears at the input as k·Δφ: about 0.05-0.1 × 700 µVpp = 35-70 µVpp.
- Every input-referred noise source is effectively multiplied by 1/k (×10-20) when referred to the body.
- The ADS1292R's specified noise is about 8 µVpp at G = 6 in a 150 Hz bandwidth (as I recall from the datasheet front page; verify). At the G = 1-2 forced by hum it is higher.
- So single-beat detection is marginal. Ensemble averaging (as the user did) recovers morphology, but beat-to-beat QRS detection may fail.

**The 50 Hz hum may not be identical at both wrists**, for two reasons.
1. Differential-mode hum: displacement current flowing through the body's internal impedance. With <1 µA and a few hundred ohms of internal impedance (my estimate, not sourced), this is about 0.1-0.5 mV. Relative to volts of common mode it is a ratio bias of order 1e-4, which is negligible.
2. Direct device-to-mains coupling (a bracelet near a lamp cable) adds hum that is not proportional to k·V_B. This biases the ratio and is probably the larger error. Its magnitude is unknown.

**Design levers in the model.**
- In-band SNR from the bias resistor's noise scales as C_de·sqrt(R_bias) (derived in section 4).
- Increasing C_de raises both signal and hum. Hum saturation limits it.
- Decreasing C_db (for example, a guard between the electronics and the wrist, bootstrapped to the electrode) raises k toward 1. That brings the full volts of hum and needs a different front end, closer to an electric-potential sensor.

### Gaps
- No published measurement of device-to-earth or device-to-body capacitance for a wrist band was found. The 2-5 pF and 20-100 pF values above are my estimates. Measuring them (section 2 self-pilot) is the first experiment.
- No published typical indoor value (in volts) of mains-induced body potential was found. Only the capacitance ranges and the <1 µA displacement current were found.
- No typical walking body voltage on ordinary floors was found. Only the 100 V compliance threshold was found.
- The full equations of Spinelli & Mayosky 2005 and Metting van Rijn's papers could not be read (network block).

## 4. DC bias for a single-electrode input: high-value resistors, bootstrapping, pseudo-resistors, ADS1292R features, and the corner frequencies needed

### Takeaway
- With one electrode, the DC path is a resistor between the input and the bracelet's mid-supply. It forms a high-pass with the bracelet's total coupling capacitance: f_c = 1/(2π·R_bias·C_tot).
- For C_tot of 30 pF:
  - 1 GΩ gives about 5 Hz, which loses ST/T-wave content.
  - 10 GΩ gives about 0.5 Hz.
  - 100 GΩ gives about 0.05 Hz.
- The ADS1292R's own input bias current (±200 pA typical, ±1 nA over temperature) limits R_bias to about 1 GΩ: 0.2-1 V offset at 1 GΩ, 2-10 V at 10 GΩ.
- So a clinically usable corner needs an external femtoamp-bias buffer in front of the ADS1292R, plus a 10-100 GΩ resistor or a bootstrapped bias.
- The lead-off current sources cannot bias the input, because they need a return path.

### Cited Findings
- **ADS1292R input specs.**
  - Input bias current is ±200 pA at 25 °C (input at 1.5 V, PGA chop 8 kHz), and ±1 nA over -40 to +85 °C.
  - DC input impedance is 1000 MΩ with no lead-off current source, and 500 MΩ with the nA lead-off source.
  - Source: [TI SBAS502C electrical characteristics](https://www.ti.com/document-viewer/lit/html/SBAS502C/electrical-characteristics-sbas459528)
- **Capacitive/dry electrode front ends.**
  - The low cut-off is the RC of the electrode coupling capacitance and the input resistance, which is the bias resistor in parallel with the amplifier's own input resistance.
  - Discrete ultra-high resistors exist but are expensive and inaccurate.
  - Integrated designs use pseudo-resistors, which can sit inside a bootstrapped bias circuit.
  - Source: [Gagnon, ÉTS / IEEE Sensors J. 2023](https://espace2.etsmtl.ca/28253/1/Gagnon-G-2023-28253.pdf)
- **Bootstrapped bias (Chi et al., BSN 2009).** A 100 kΩ DC bias resistor with a bootstrapping capacitor is bootstrapped for frequencies above 1/(2π·R_b·C_b). This keeps a high input impedance with less noise than a huge physical resistor. — [Chi et al., BSN 2009](https://isn.ucsd.edu/pub/papers/bsn09.pdf)
- **Bootstrapping noise trade-off.** The bootstrapped equivalent R_bEq is noisier than a real resistor of the same value. Attribution from the search summary. — [MDPI Sensors 15(10):25139](https://www.mdpi.com/1424-8220/15/10/25139)
- **Pseudo-resistors.** A PVT-insensitive pseudo-resistor with embedded calibration lets a sub-Hz corner be tuned by an external clock (IEEE TCAS-II 2021). Attribution from the search summary. — [TCAS-II 2021 via Unpaywall](https://unpaywall.org/10.1109%2FTCSII.2021.3065973)
- **Ultra-high input-impedance buffers** for dry or non-contact ECG electrodes with reduced input capacitance (IEEE Access 2023). — [DOAJ record](https://doaj.org/article/fc58c2828c7248ef8a842930220bdc63)
- **Dry electrodes** need input impedance above a few GΩ and a high-pass corner below 1 Hz. Attribution from the search summary of the dry-electrode literature. — [Gagnon 2023](https://espace2.etsmtl.ca/28253/1/Gagnon-G-2023-28253.pdf)
- **ADS1292R lead-off currents** are 6 nA, 22 nA, 6 µA or 22 µA. The source and sink are on IN_P and IN_N, and the FLIP bits swap them. — [TI lead-off](https://www.ti.com/document-viewer/ADS1292/datasheet/lead-off-sbas4593942)

### Inferences
**High-pass model (my derivation).**
- Between the input and the bracelet common, the "source" is k·V_B behind an impedance 1/(jωC_tot). R_bias loads it.
- So the measured voltage is k·V_B × jωR·C_tot/(1 + jωR·C_tot), with f_c = 1/(2π·R·C_tot).

Corner frequency f_c:

| R_bias | C_tot = 20 pF | C_tot = 30 pF | C_tot = 50 pF | C_tot = 100 pF |
|---|---|---|---|---|
| 1 GΩ | 8.0 Hz | 5.3 Hz | 3.2 Hz | 1.6 Hz |
| 10 GΩ | 0.80 Hz | 0.53 Hz | 0.32 Hz | 0.16 Hz |
| 100 GΩ | 0.08 Hz | 0.05 Hz | 0.03 Hz | 0.016 Hz |

- A 1 nF deliberate coupling plate with 1 GΩ gives 0.16 Hz, but it cuts k by about 30x.
- **Corner targets.**
  - For monitoring-grade ECG (QRS detection, HR, arrhythmia), f_c ≤ 0.5 Hz.
  - For diagnostic ST-segment fidelity, the usual target is about 0.05 Hz (general ECG practice, not sourced here).
  - 50 Hz and any 150-220 Hz pilot sit far above every corner listed, so the hum and pilot calibrations are unaffected.

**Offset from the ADS1292R bias current.**

| R_bias | Offset at 200 pA | Offset at 1 nA |
|---|---|---|
| 0.1 GΩ | 0.02 V | 0.1 V |
| 1 GΩ | 0.2 V | 1 V |
| 10 GΩ | 2 V (saturates at G = 1) | 10 V (saturates at G = 1) |

- So with the ADS1292R input directly on the electrode, R_bias should be ≤1 GΩ, which forces f_c to about 3-8 Hz.
- To go lower, put an electrometer-grade op-amp buffer between the electrode and IN2P, with 10-100 GΩ to mid-supply and a guard ring. Example parts are the ADA4530-1 or LMP7721 class, with femtoamp bias currents (from memory; verify the datasheets).
- Extra parts: buffer op-amp, high-value resistor (glass or thick-film, 10-100 GΩ), PCB guard trace, and a clean, dry coating.

**Thermal noise of the bias resistor across C_tot (my calculation).**
- The total noise is sqrt(kT/C): about 11.7 µV rms at 30 pF, whatever R is.
- Integrated over 0.5-40 Hz:

| R_bias | Noise, 0.5-40 Hz, C_tot = 30 pF |
|---|---|
| 1 GΩ | about 10.9 µV rms |
| 10 GΩ | about 8.4 µV rms |
| 100 GΩ | about 3.0 µV rms |

- Compare the scaled QRS of 35-70 µVpp. This is another reason to prefer 100 GΩ or a bootstrapped equivalent.
- For f well above f_c, in-band noise density is sqrt(4kT/R)/(2πf·C_tot) and the signal is ∝ C_de/C_tot. So SNR ∝ C_de·sqrt(R): increase device-to-room coupling and R.

**Lead-off currents cannot bias the single input.**
- In DC mode, the source on IN2P pushes current into the body. It can only return through C_tot (no DC path), so the input runs to the rail. That is precisely how lead-off detection works.
- With R_bias present, the 6 nA DC source would add 6 nA × R_bias: 6 V at 1 GΩ.
- So keep DC lead-off off during recording. Use AC lead-off (section 2) only as a pilot, and only at gain 1.

**Where to return R_bias.**
- Return it to the ADS1292R's mid-supply: hold IN2N at (AVDD+AVSS)/2 with a divider plus capacitor, or with the RLD amplifier used only as a mid-supply buffer, its sense inputs disconnected.
- Using the RLD amplifier to drive the body through the same electrode would null the measurement (section 2).

**Ready-to-run test sequence with existing parts.**
1. Mode u as built. Log the DC level drift over 10 minutes with no bias resistor. This shows whether the ADS input wanders or saturates.
2. Add 1 GΩ (or 10 × 100 MΩ in series) from IN2P to the mid-supply node. Check the offset and the f_c, estimated from the step response after touching the bracelet case.
3. Enable AC lead-off at 6 nA for 2 s every 30 s at gain 1. Demodulate 125 Hz to obtain C_tot(t). Watch it change with strap tightness and arm posture.
4. Compare the k_L/k_R from 50 Hz with C_tot changes, to see whether k drift is driven by C_db.

### Gaps
- Not verified: whether the ADS1292R allows lead-off on a single channel input only, the exact AC excitation waveform, and the maximum data rate (believed to be 8 kSPS, which limits any directly sampled pilot to below 4 kHz). Full register tables were not read.
- No published single-electrode floating-wearable design with stated R_bias, C_tot and f_c was found. The numbers above are derived, not measured.

## 5. Published systems where two or more electrically isolated wearable nodes measured a differential biopotential (body or environment as common reference)

### Takeaway
There is a small, growing literature on ECG from units with *no shared ground*:
- the 2019 two-electrode-pair ECG and its 2020 wireless AM version;
- the 2026 dual-unit Sensors paper by Marcucci, Vizziello, Grassi et al.;
- 2026 UWB three-node systems.

But each node in these systems has *two* electrodes (a measuring electrode plus a local reference), not one floating electrode. None found uses the user's scheme: one electrode per wrist, k calibrated from mains. Their reported quality is moderate:
- SNR up to 19.7 dB in the 2026 dual-unit paper;
- Lead I clear, but only QRS detectable on Leads II/III, in the 2020 wireless two-pair work.

### Cited Findings
- **Dual-Unit ECG Acquisition System Without Shared Ground** (Sensors 2026, 26(19):6039; Marcucci, Vizziello, Grassi et al.; published 23 Sep 2026).
  - Architecture:
    - Two acquisition/transmission units, each on its own battery, with separate grounds GND1 and GND2.
    - Each unit has a measuring electrode and a local reference electrode; there is no shared reference electrode.
    - Signals pass through isolation/modulation stages to a receiver (Unit 3, GND3). The receiver demodulates them independently and uses an instrumentation amplifier, then high-pass and low-pass filtering, to rebuild the differential ECG.
  - Validation:
    - Simulation used MIT-BIH data. Real recordings were evaluated by SNR and RMSE, with SNR up to 19.7 dB.
    - The prototype was a breadboard. Isolation amplifiers emulated wireless independence. Wireless transmission was only checked in a preliminary test with separate ADALM2000 platforms.
  - Sources: [MDPI](https://www.mdpi.com/1424-8220/26/19/6039); [PMC13667592](https://pmc.ncbi.nlm.nih.gov/articles/PMC13667592/); [PubMed 42884239](https://pubmed.ncbi.nlm.nih.gov/42884239/)
- **Two-electrode-pair ECG with no common ground between the pairs (2019).**
  - The power supply and ground of the amplifiers for the two electrode pairs are independent.
  - Common electrodes replace the right-leg reference.
  - Lead I most resembled the conventional three-electrode waveform.
  - The authors propose it as a route to wireless, portable ECG.
  - Source: [PubMed 31779454](https://pubmed.ncbi.nlm.nih.gov/31779454/)
- **Wireless potential-difference ECG from two electrode pairs (JINST 2020, 15 P08011).**
  - It uses two analog AM transceivers at different carrier frequencies and one difference amplifier.
  - Lead I was clear at acceptable SNR. Only the QRS complexes of Leads II and III were detectable.
  - Source: [IOPscience](https://iopscience.iop.org/article/10.1088/1748-0221/15/08/P08011)
- **3-node UWB-synchronised wearable for lead-wire-free 12-lead ECG** (Lv, Yu, Liu, Yang; Measurement 2026).
  - Inter-node sync error is below 10 µs.
  - It cites an earlier "two-electrode sensing scheme utilizing independently powered electrodes and exploiting the human body as a common reference", and W3ECG, a three-node lead-wire-free system.
  - Source: [ScienceDirect S0263224126017537](https://www.sciencedirect.com/science/article/abs/pii/S0263224126017537)
- **Wireless non-contact electrodes (Chi & Cauwenberghs, BSN 2010).**
  - The built system was a daisy chain of non-contact electrodes on one common wire to a battery-powered wireless base.
  - A single adhesive or dry contact anywhere set the ground reference.
  - A "fully wireless" concept, with conductive fabric as an active signal reference, was described, but the snippets do not confirm it was built.
  - Sources: [Chi & Cauwenberghs, BSN 2010 PDF](https://isn.ucsd.edu/pub/papers/bsn10.pdf); [IEEE Xplore](https://ieeexplore.ieee.org/abstract/document/5504769/)
- **Jung et al. / "Development of Wearable Wireless Electrocardiogram Detection System using Bluetooth Low Energy"** (Electronics 2021, 10(5):608).
  - A wrist system with two modules communicating over BLE.
  - Sources conflict on synchronization. The MDPI text says the sampling rate was set above nominal and synchronization was not considered. The ResearchGate copy shows a synchronization-structure figure and says the main and sub-modules were synchronised wirelessly.
  - Sources: [MDPI DOI](https://doi.org/10.3390/electronics10050608); [ResearchGate](https://www.researchgate.net/publication/349855878_Development_of_Wearable_Wireless_Electrocardiogram_Detection_System_using_Bluetooth_Low_Energy)
- **Ground-free two-electrode ECG** dates back to Thakor & Webster (1980), who noted the safety gain of removing the ground electrode. — [Johns Hopkins record](https://pure.johnshopkins.edu/en/publications/ground-free-ecg-recording-with-two-electrodes-4/)
- **Removing the third electrode** is challenging because of higher interference and lower SNR (2020 review). — [PMC7219345](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7219345/)
- **Graphene-textile wristband on each wrist.** It gave a stronger QRS than a neckband because of the larger wrist-to-wrist potential difference, and filtering removed the 50 Hz. Whether the two wristbands were wired together was not stated in the snippet. — [PMC5424752](https://pmc.ncbi.nlm.nih.gov/articles/PMC5424752/)
- **Patents:**
  - Wireless ECG electrode assemblies, each self-powered and transmitting its own signal to a receiver. — [US5307818A](https://patents.google.com/patent/US5307818A/en)
  - The conventional wireless approach where electrodes are referenced to a common right-leg electrode. — [US7979111B2](https://patents.google.com/patent/US7979111)

### Inferences
- **Key difference from the user's plan.**
  - The published "no shared ground" systems give every node a resistive local reference: a second electrode on the body tied to that node's ground. That solves the DC bias problem and makes each node's gain known (k ≈ 1 for the potential between its two electrodes).
  - But it means each node measures a *local bipolar* potential. For two wrist nodes, each with both electrodes on its own wrist, that local signal is almost zero. The user's own same-wrist 4 cm test found no detectable ECG (project memory).
  - So these designs presumably place the local reference electrodes so that the two local references sit at similar potentials, for example both near a common body site. That needs lead wires from each node to that site. I could not confirm their electrode placement (full texts not read).
- **The user's one-electrode/k-scaling scheme is therefore closer to the environment-referenced (capacitive, earth-referenced) idea** than to the published two-pair systems. I found no peer-reviewed demonstration of it.
- **Lowest-risk way to validate it with existing parts:**
  1. Record both bracelets in mode u simultaneously with a short wired Lead I from a third ADS1292R channel (or the existing Baguette module) as ground truth, during calibration sessions only.
  2. Compare morphology and amplitude, and fit k_L.
  3. Then remove the ground truth and track k with the hum ratio plus the pilots (section 2).
- **A practical hybrid that keeps "measured, not estimated":** occasionally capture a true Lead I on demand (one bracelet with a top electrode touched by the other hand). Use it to re-anchor the absolute scale and check the polarity of the continuous wireless k-scaled lead. This is a calibration step, not an ML estimate.

### Gaps
- Not identified: the earlier study cited by Lv et al. 2026 ("independently powered electrodes ... human body as a common reference"), or W3ECG's details.
- Not read: the full-text electrode placement and the treatment of each node's reference in the 2019, 2020 and 2026 papers. The PMC/MDPI full texts exist, but fetching was blocked.
- Not found: any published system using exactly one floating electrode per wrist with gain calibration from mains hum or an injected pilot.
- Patent documents on a left/right "smart-band pair" feeding a differential amplifier appeared in search but were not identified or opened.
