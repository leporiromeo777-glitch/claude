# Band form factors for a MEASURED 24/7 ECG (no cable between body-worn parts) and the 24/7 power/system budget

Scope note: research done 2026-12-03 through Firecrawl (PubMed abstracts, PMC full text where licensed, datasheets/vendor pages). Several key papers (Lázaro 2020 TBME, Bashar 2021, Rachim & Chung 2016, Veeturi 2024) were available as abstracts only, so electrode geometry details for those are partly missing (see Gaps). Project context (the user's own test numbers) comes from the project's memory notes, not from the web, and is labelled "[project notes]".

## 1. Upper-arm / axillary / single-arm ECG armbands: placement, amplitude, SNR, analysable time, AF performance, commercial products

### Takeaway
A single upper-arm band CAN record a genuinely measured ECG, but the signal is small (about 70 µV p-p on the left upper arm, versus about 0.7-2.3 mV for chest bipolar leads), it works best with the electrode pair at axilla level and oriented in the chest (frontal) plane, and in real daily life only about 54-75% of awake/active time is usable (95-98% in bed). Arrhythmia (AF) detection on the usable segments is very accurate, and one commercial upper-arm single-lead ECG (Warfighter Monitor, Tiger Tech) has a 931-person validation for HR/HRV.

### Cited Findings
- Lázaro et al. 2020 (IEEE TBME 67(12)): armband records 3 ECG channels + 1 EMG channel + tri-axial accelerometer with dry electrodes (no hydrogel), "do not cause skin irritation even after a few days"; PCA + NLMS adaptive filtering used to remove EMG; SVM artifact detector and optimal-channel selector. 24-h recordings in 16 volunteers vs a commercial Holter, 10-s segments — [PubMed 32305891](https://pubmed.ncbi.nlm.nih.gov/32305891/)
- Lázaro 2020: usable data (mean HR within 10% of Holter) in 75.25% (median; IQR 11.02%) of segments when the user was NOT in bed and 98.49% (IQR 0.79%) of in-bed segments; the automatic artifact detector accepted 53.85% (IQR 17.09%) of non-bed data and 95.00% (IQR 2.35%) of in-bed data; HRV parameters (SDNN, RMSSD, LF, HF) relative error vs Holter ≤1.37% — [PubMed 32305891](https://pubmed.ncbi.nlm.nih.gov/32305891/)
- Same group (Chon lab): a follow-up collected simultaneous 24-hour ECG with the armband and a Holter in 10 subjects to train a deep convolutional denoising encoder-decoder for R-peak detection — [PubMed 36085851 (EMBC 2022)](https://pubmed.ncbi.nlm.nih.gov/36085851/); an earlier R-CED denoising study used one male wearing the armband on the upper LEFT arm for 24 h with three ECG channels — [Sensors 2020, PMC7472132](https://doi.org/10.3390/s20164611)
- Armband ECG-derived respiration: three ECG channels from three pairs of dry electrodes, described as convenient for "long-term (months-years) monitoring" — [PubMed 32746038, IEEE TBME 2021](https://doi.org/10.1109/TBME.2020.3004730)
- Bashar et al. 2021 (Cardiovasc Digit Health J): AF detection on the armband ECG of 12 subjects (model trained on 30 MIMIC-III subjects) gave sensitivity 99.89%, specificity 99.99%, accuracy 99.98%, F1 0.9989; also separates PAC/PVC from AF using Poincaré-plot image features + SVM — [PubMed 35265907](https://pubmed.ncbi.nlm.nih.gov/35265907/)
- WASTCArD left-arm ECG mapping (Sensors 2022, 18 subjects, BMI 24.9±0.43, MUAC 28.6 cm): "The ECG signal recorded from the upper left arm has a low amplitude (about 70 µV p-p) and is corrupted with ... movement artefact, muscle generated electromyographic noise and mains interference" — [Sensors 22:7240, PMC9572383](https://doi.org/10.3390/s22197240)
- WASTCArD electrode set-up: BIS-Quatro strip, 4 gelled Ag/AgCl electrodes on an 18 cm strip wrapped around the upper arm, with channel Ch10 "systematically placed at the axilla point"; recordings up to 8 min at rest, lying or sitting — [PMC9572383](https://doi.org/10.3390/s22197240)
- WASTCArD orientation result: the bipolar pair whose axis is at 0° (co-planar with the chest plane) was best: QRS detection sensitivity median 93.3%, PPV 99.6%, HRV-RMS correlation with the chest lead ρ=0.97 (R²=0.95); QRS best seen for axes between −30° and +30°; P-waves best for axes between −60° and −120° (roughly orthogonal); the −60°/−90° axes (Lead-3, Lead-4) were worst for QRS — [PMC9572383](https://doi.org/10.3390/s22197240)
- Sensors 2023 "Signal Quality Analysis of Single-Arm ECG" (30 young males, three electrodes on the left upper arm near the shoulder, lead I as reference): SNR 26.1±5.9 dB at rest, 23.0±7.4 dB Valsalva, 23.5±7.4 dB palm clenching, down to 12.5±5.1 dB when raising/lowering the arm (z-axis) and 13.1±3.8 dB moving the arm horizontally; RR-interval correlation with lead I R=0.9942, Bland-Altman limits ±11.8 ms (95.3% within); QRS duration correlation only R=0.2201 — [Sensors 23:5818, PMC10346735](https://doi.org/10.3390/s23135818)
- Same paper: deltoid contraction couples large EMG into the single-arm ECG; electrode positions had to be adjusted per subject (arm length, muscle size, circumference) to recover a clear R wave; front-end used a high-resistance averaged neutral/shield and >40 Hz high-order low-pass — [PMC10346735](https://doi.org/10.3390/s23135818)
- A 2024 system for "weak ECG" in ear-worn and armband devices used multi-channel signal superposition, reached CMRR up to 100 dB and input-referred noise below 1 µV, and SNR over 20 dB — [Sensors 24:1088, PMC10892199](https://doi.org/10.3390/s24041088)
- Rachim & Chung 2016 (IEEE TBCAS): armband with capacitive-coupled (non-contact) electrodes, BLE transmission, real-time heartbeat detection and filtering for body-movement noise; reliability "achieved by the careful placement of sensors in the armband" — [PubMed 27214910](https://pubmed.ncbi.nlm.nih.gov/27214910/)
- Single-arm ECG + PPG band for cuff-less BP/HR (2017): "weak single-arm-ECG", motion-artifact sensitive, needed a machine-learning heartbeat-identification framework — [BioMed Eng OnLine, PMC5294811](https://doi.org/10.1186/s12938-017-0317-z)
- Other recent upper-arm work: 2026 IEEE TBME contrastive multitask framework for dynamic cardiac event detection from single-channel arm-ECG ("higher noise and distinct morphology compared to standard" ECG) — [PubMed 41525618](https://doi.org/10.1109/TBME.2026.3651455); 2026 Ann Biomed Eng "12-lead associated ECG" from multi-orientation electrodes on the left upper arm — [PubMed 42799948](https://doi.org/10.1007/s10439-026-04390-5); 2025 upper-arm multimodal device (multi-wavelength PPG + single-sided ECG + BioZ + IMU, 16 subjects) found a trade-off between accuracy and robustness when choosing modality for HR — [Biosensors 15:493, PMC12384275](https://doi.org/10.3390/bios15080493); 2025 knitted silver-yarn upper-arm sleeve with ECG + impedance plethysmography — [PMC12647701](https://doi.org/10.1038/s41378-025-01088-x); 2026 inkjet-printed graphene plastic armband benchmarked vs Ag/AgCl over 1-h recordings in 5 participants — [PMC12960339](https://doi.org/10.1007/s10916-026-02357-6)
- Commercial: Warfighter Monitor (Tiger Tech Solutions, Miami), single-limb single-lead ECG on the upper arm ("ECG-Bicep"); 931 adults (17-99 y, 61.2% with cardiovascular disease), 5-7 min simultaneous with chest lead I: HR/HRV correlations 0.995-0.997, mean differences −0.02 to 0.05 bpm or ms — [J Electrocardiol 2026, PubMed 41719913](https://pubmed.ncbi.nlm.nih.gov/41719913/)

### Inferences
- The best published armband result for daily life (Lázaro 2020) means: if worn 24 h, roughly 8 h in bed at ~95-98% usable + 16 h awake at ~54-75% usable ≈ 68-83% of the day with usable ECG. Gaps cluster during arm activity, which is also when some arrhythmias happen.
- AF accuracy of 99.9% (Bashar 2021) applies to analysable segments from 12 subjects; it is not a 24/7 sensitivity figure and has not been validated in a large patient cohort (no such study found).
- The user's own "test 7" [project notes: biceps front / triceps back on the left upper arm, 2026-11-30, not detected, ±10 mV artifacts] used an anterior-posterior axis (perpendicular to the chest plane, ≈ ±90°). WASTCArD found this orientation among the worst for QRS (Lead-4 at −90°). It was also not stated to be at axilla level. So that negative result does NOT rule out an armband; a re-test with a pair in the frontal plane (inner arm facing the chest vs outer arm), as high as the axilla, is the logical next experiment.
- With ~70 µV p-p signal and ADS1292R noise of 8 µVpp (datasheet, section 4), the electronics are adequate; the limiting factor is EMG/motion (deltoid, biceps), as all armband papers report.

### Gaps
- Exact electrode geometry (inter-electrode distances, positions) of the Lázaro/Chon armband and its QRS amplitude in µV: full text not accessible (paywalled IEEE).
- Rachim & Chung 2016 amplitude/SNR numbers: abstract does not state them.
- Warfighter Monitor: regulatory status (FDA clearance) and continuous-wear duration not found; the validation was 5-7 min at rest only.
- No large, published 24/7 arrhythmia-detection validation of any armband against a Holter/patch was found (only 10-16 subject 24-h studies).
- The Sensors 2023 table showing "Mean ± SD 0.240 ± 0.118" near the R-wave amplitude section may be the single-arm R amplitude in mV, but units/meaning could not be confirmed from the passage.

## 2. Other band-like sites: chest strap, neck, around-the-ear, wrist-to-finger on-demand, biceps/triceps — amplitude vs continuity

### Takeaway
A chest strap is the only "band" that gives mV-level, Holter-comparable continuous ECG (chest bipolar QRS 0.7-2.3 mV; Polar H10 99.6% correct RR vs 94.6% for a medical Holter; Frontier X2 records 24 h continuous and has an FDA 510(k)). Ear/neck sites are weak (tens of µV class, SNR ~18-20 dB at rest). Wrist-to-finger (Apple/Kardia style) gives good lead-I but only on demand, which the user rejected.

### Cited Findings
- Chest bipolar leads (36 patients, 16 precordial electrodes, 120 BLs): QRS amplitude 0.7-2.33 mV, strongly correlated with inter-electrode distance (r=0.78); best short pair: 1.9 mV at 8.7 cm on a heart-aligned axis over the left ventricle; P-wave 0.07-0.18 mV (the abstract also says 0.98 mV for the best P-wave pair, which is inconsistent with the stated range — likely a typo); f-wave power 0.55-2.12 mV²/s, best 1.45 mV²/s at 8 cm — [Nedios et al., J Electrocardiol 2014, PubMed 24857184](https://pubmed.ncbi.nlm.nih.gov/24857184/)
- Polar H10 chest strap vs medilog AR12plus Holter (10 healthy adults, low- to high-intensity activities): RR signal quality 99.6% (H10) vs 94.6% (Holter) overall; at high intensity 99.4% vs 89.8%; r=0.997; authors suggest the H10 as gold standard for RR during strong body movement — [Gilgen-Ammann et al., Eur J Appl Physiol 2019, PubMed 31004219](https://pubmed.ncbi.nlm.nih.gov/31004219/)
- Polar H10 battery: CR2025 coin cell, about 400 hours of use — [Polar](https://www.polar.com/us-en/sensors/h10-heart-rate-sensor)
- Secondary source: H10 ICC 1.00 for RR and HR vs 12-lead ECG at rest and during exercise (Schaffarczyk 2022, n=25), weaker DFA-a1 agreement at high intensity; H10 "stores RR intervals rather than a raw ECG" internally — [Welltory summary](https://welltory.com/blog/polar-h10-hrv) (aggregator; primary is PMC9459793)
- Frontier X2 (Fourth Frontier) chest strap: "up to 24 hours when recording data continuously and 14 days if used for an average of 1 hr/day" — [Fourth Frontier](https://fourthfrontier.com/pages/why-frontier-x2); FDA 510(k) K240794 letter to Fourth Frontier Technologies dated 8 Nov 2024 — [FDA K240794](https://www.accessdata.fda.gov/cdrh_docs/pdf24/K240794.pdf); successor X3 reportedly drops the ECG trace (secondary) — [askvora](https://askvora.com/blog/frontier-x3-vs-frontier-x2)
- Waistband ECG: textile electrodes on an elastic band in the lining of trousers in a "modified limb lead configuration", designed to avoid chest compression — [JMIR 2021, PMC8150414](https://doi.org/10.2196/26469)
- Ear: around-the-ear ECG in a wireless ear-worn device reached SNR 18 dB — [Sensors 2019, PMC6480663](https://doi.org/10.3390/s19071616); in-ear ECG "often suffer[s] from significant noise due to their small amplitude" and EEG contamination — [arXiv 2409.05891](https://arxiv.org/abs/2409.05891); single-ear real-time ECG reconstruction reached HR error 0.49 bpm and HRV error 25.82 ms with deep learning — [arXiv 2505.01738](https://arxiv.org/abs/2505.01738); arm/ear electrodes give "weak but distinguishable ECG waveforms" — [Ann Biomed Eng 2017, PubMed 29030801](https://doi.org/10.1007/s10439-017-1944-z)
- Wrist on-demand: Apple/Google smartwatch ECG requires a finger on the crown; "may not be comfortable or user-friendly for long-term monitoring" — [PMC10346735](https://doi.org/10.3390/s23135818); ECG WATCH records single-lead ECG "in just 10 s, anytime" (on demand) — [Sensors 2021, PMC8473282](https://doi.org/10.3390/s21186036)
- Armband + glove with a fingertip exploring electrode gives multi-lead ECG only on demand (touch-and-measure) — [Wearable Technologies 2025, PMC12056423](https://doi.org/10.1017/wtc.2025.11)
- Same arm, biceps/triceps [project notes, 2026-11-30]: not detected; raw ±10 mV artifacts; −28/+20 µV beat-locked feature judged mechanical, not cardiac. Same wrist, 4 cm: ~±7 µV average, not detected; electronics floor ~±1 µV. Wrist-to-wrist (lead I, wired): QRS ~700 µV p-p.

### Inferences
- Rough amplitude ladder (from the sources above): chest bipolar 8-9 cm ≈ 1-2 mV > wrist-to-wrist lead I ≈ 0.7 mV [project notes] > upper arm at axilla ≈ 0.07 mV > ear/neck (low tens of µV, inferred from "small amplitude" statements, no number found) > same forearm/wrist (<7 µV, not detectable).
- A chest strap gives 10-30× the armband amplitude; this ratio directly sets how much EMG/motion can be tolerated, which is why chest straps reach ~99% RR quality during exercise while armbands drop to ~54-75% usable when active.
- A chest strap meets the user's constraints literally: it is a reusable band, one unit, no cable between separated parts.

### Gaps
- Numerical ear-ECG and neck-ECG QRS amplitudes (µV) were not retrieved.
- Polar H10 raw ECG streaming specs (sample rate, resolution via Polar SDK) were not confirmed from a primary source in this session.
- Continuous multi-day wear comfort/skin data for chest straps (24/7 for a week) was not found.

## 3. How close to the heart/axilla must electrodes be for >100 µV QRS?

### Takeaway
No source gives a continuous "QRS amplitude vs position along the arm" curve, but the available points say: on the upper arm even with an electrode at the axilla the bipolar signal is ~70 µV p-p (<100 µV), while any pair that straddles part of the torso (chest, or arm-to-chest) gives hundreds of µV to mV. So >100 µV in a band essentially requires at least one electrode on the trunk (chest strap, or an armband whose inner electrode touches the lateral chest wall/axilla).

### Cited Findings
- Upper left arm bipolar, with one electrode at the axilla point: about 70 µV p-p — [PMC9572383](https://doi.org/10.3390/s22197240)
- Amplitude grows with inter-electrode distance on the chest (r=0.78), 1.9 mV at 8.7 cm when heart-aligned — [PubMed 24857184](https://pubmed.ncbi.nlm.nih.gov/24857184/)
- Arm-ECG is a "far-field" signal; rotational positioning around the arm "can significantly increase the chances of recording better quality ECG" — [PMC9572383](https://doi.org/10.3390/s22197240)
- Computational study of 35 bipolar electrode pairs (48 scenarios) shows amplitude and waveform depend on body morphology, heart size/orientation and electrode misalignment — [Biosensors 2024, PMC10968092](https://doi.org/10.3390/bios14030153)
- Proximal limb lead positions (Mason-Likar type) change QRS amplitude and morphology versus standard limb leads — [PubMed 1731468](https://doi.org/10.1016/0002-9149(92)91315-u); [PubMed 7365351](https://doi.org/10.1016/s0022-0736(80)80040-9)

### Inferences
- Physics: the arm is a volume conductor hanging off the torso; below the shoulder its potential is nearly uniform (it carries the "left arm" limb-lead potential), so two electrodes both on the arm see only the small gradient left near the shoulder/axilla. That is consistent with ~70 µV at the axilla and <7 µV at the wrist [project notes].
- Practical target: the band's inner electrode should touch the lateral chest wall in the armpit (below the axilla fold) and the outer one the lateral upper arm or the back of the shoulder; then the pair partly spans torso→arm. No paper quantifying this exact "axillary strap" geometry was found.

### Gaps
- No measured curve of QRS amplitude versus distance down the arm (shoulder → elbow → wrist) was found.
- No published "axillary band" (strap passing under the armpit around the shoulder) ECG study was found.

## 4. 24/7 system budget: AFE, MCU + radio, battery for 24 h and 7 days, compression/event upload, gateway, data rates

### Takeaway
The analog front-end is a negligible load (0.1-0.7 mW). The radio choice decides everything: an ESP32-S3 kept on Wi-Fi/ESP-NOW (as in the current firmware, Wi-Fi sleep off) draws on the order of 30-100 mA, i.e. ~0.7-2.4 Ah per day — impossible for a 7-day band. A BLE SoC (nRF52840/nRF54L15, ~3.4-4.8 mA only while the radio is on) streaming 6-12 kbit/s to a phone gateway can average roughly 0.3-1 mA, i.e. ~10-25 mAh/day and ~70-170 mAh/week.

### Cited Findings
- TI ADS1292R: 335 µW/channel; input-referred noise 8 µVpp (150 Hz BW, G=6); input bias current 200 pA; data rate 125 SPS to 8 kSPS — [ADS1292 datasheet (alldatasheet mirror)](https://www.alldatasheet.es/datasheet-pdf/pdf/2214698/TI2/ADS1292.html)
- ADI/Maxim MAX30003: 85 µW at 1.1 V supply; shutdown 0.5 µA; ECG gain 20-160 V/V; on-chip R-to-R detection — [Analog Devices product page](https://www.analog.com/en/products/max30003.html); [datasheet summary](https://www.manuallib.com/file/analog-devices-max30003-datasheet/)
- ESP32-S3 (Espressif datasheet): modem-sleep (Wi-Fi clock-gated) 27.6 mA at 160 MHz idle (WAITI), 32.9 mA at 240 MHz idle, up to 66.7 mA dual-core busy at 160 MHz; light-sleep 240 µA; deep-sleep 7-8 µA — [Espressif ESP32-S3 datasheet](https://documentation.espressif.com/esp32-s3_datasheet_en.pdf)
- Measured on the Seeed XIAO ESP32-S3 board: modem-sleep 28.1 mA, light-sleep 692 µA (datasheet 2 mA), deep-sleep 13.4 µA — [Qoitech 2026](https://www.qoitech.com/blog/esp32-s3-c3-c6-sleep-power-consumption/)
- ESP32 (classic, Espressif typical figures as summarized): Wi-Fi TX ~240 mA (802.11b, +19.5 dBm), Wi-Fi RX/listening 95-100 mA — [JLCPCB summary of Espressif data](https://jlcpcb.com/blog/esp32-power-consumption-explained)
- Nordic nRF54L15: radio 3.4 mA RX and 4.8 mA TX at 0 dBm (3 V) — [Nordic nRF54L15](https://www.nordicsemi.com/Products/nRF54L15); nRF52840 about 4.6 mA TX at 0 dBm (secondary) — [Hubble comparison](https://hubble.com/community/comparisons/nrf54l15-vs-nrf52840-what-changes-in-power-and-architecture-and-tooling/)
- nRF52 average current is the duty-weighted sum of sleep, CPU and radio states; e.g. 1.2 ms of TX per second at 4.8 mA ≈ 5.8 µA — [Embedwise calculator](https://embedwise.com/calculators/nrf52-power-profiler/)
- Published low-power remote ECG system: overall <300 µA using deep-sleep modes, >20 days on a 150 mAh battery — [arXiv 1903.08835](https://arxiv.org/abs/1903.08835)
- Bandage-type ECG sensor with continuous real-time monitoring over 24 h at 1 mW total — [EMBC 2013, PubMed 24109977](https://doi.org/10.1109/EMBC.2013.6609790); wireless ECG body-node (biosignal processor + transmitter) at 587 µW — [EMBC 2013, PubMed 24110903](https://doi.org/10.1109/EMBC.2013.6610716); very long-term ECG patch reaching up to 40 days — [EMBC 2014, PubMed 25571355](https://doi.org/10.1109/EMBC.2014.6944987); counter-example of an unoptimized multi-lead sensor at 9.87 mA (2.1 V) — [Sensors 2019, PMC6891589](https://doi.org/10.3390/s19224996)
- Commercial reference points: Polar H10 ~400 h on a CR2025 coin cell [Polar](https://www.polar.com/us-en/sensors/h10-heart-rate-sensor); Frontier X2 24 h of continuous ECG recording per charge [Fourth Frontier](https://fourthfrontier.com/pages/why-frontier-x2)

### Inferences (calculations; not from a single source)
- Data rates (raw): 250 SPS × 24 bit = 6 kbit/s = 64.8 MB/day; 500 SPS × 24 bit = 12 kbit/s = 129.6 MB/day; 500 SPS × 16 bit = 8 kbit/s = 86.4 MB/day; 7 days at 250 SPS × 24 bit ≈ 454 MB. All are far below BLE capacity (hundreds of kbit/s app throughput), so radio duty cycle can be ~1-3%.
- AFE: ADS1292R 2 channels ≈ 0.67 mW ≈ 0.22 mA at 3 V; MAX30003 ≈ 0.085 mW (≈0.03 mA-equivalent at 3 V). One channel is enough for a single-lead band, so MAX30003 or ADS1291/ADS1292R with one channel powered down.
- BLE option (nRF52840/nRF54L15): radio ~4.8 mA × ~2-3% duty ≈ 0.1-0.15 mA + AFE 0.03-0.22 mA + MCU wake-ups/regulator ~0.1-0.3 mA ⇒ ~0.3-0.7 mA, call it ≤1 mA with margin. Battery: 24 h ≈ 7-24 mAh; 7 days ≈ 50-170 mAh. A ~200-300 mAh LiPo gives a full week with margin; consistent with the published <300 µA / 20 days / 150 mAh system and with Polar H10's 400 h on a coin cell.
- ESP32-S3 option as built now (Wi-Fi or ESP-NOW with radio always listening, WiFi.setSleep(false) [project notes]): ~95-100 mA listening ⇒ ~2.3-2.4 Ah/day, ~16-17 Ah/week. Even pure modem-sleep with no radio (28 mA on the XIAO) is ~0.67 Ah/day. So: fine for bench tests from a power bank; not viable for a 7-day band.
- ESP32-S3 store-and-forward compromise: log to flash and burst-upload over Wi-Fi every 5-15 min. But the CPU must service DRDY every 2 ms at 500 SPS, which prevents deep light-sleep unless the AFE has a FIFO (MAX30003 has one; ADS1292R does not). Expected average still tens of mA ⇒ daily charging with a ~1000 mAh cell. Inference only; not measured.
- Recommended remote architecture: band (BLE) → phone app as gateway (buffer, on-phone beat/AF detection, alarms) → cloud (the existing Supabase backend) with (a) low-rate vitals/events in real time and (b) raw ECG uploaded in compressed chunks every few minutes. Lossless delta+entropy coding typically cuts raw ECG ~2-3× (typical figure, not sourced here).

### Gaps
- No primary measurement found for "average BLE current when streaming 250-500 SPS ECG" on nRF52/nRF54 (only component currents and system-level figures).
- AD8233 supply current not retrieved in this session.
- MAX30003 FIFO depth not confirmed from the datasheet in this session.
- ESP32-S3-specific (not classic ESP32) Wi-Fi TX/RX current table rows and ESP-NOW average current were not retrieved; the 95-240 mA figures are for the classic ESP32.

## 5. Regulatory and clinical expectations; armband single-lead vs chest patches in published validations

### Takeaway
Ambulatory ECG recorders fall under IEC 60601-2-47 (recognized by FDA as ANSI/AAMI/IEC 60601-2-47:2012/(R)2016), which covers basic safety plus essential performance including frequency response and arrhythmia-algorithm database testing; IEC 60601-2-25/-27/-47 share CMRR testing with a 51 kΩ electrode imbalance and ~1 mV test signals. No armband has a published head-to-head 24/7 arrhythmia validation against a chest patch comparable to chest-strap/patch evidence.

### Cited Findings
- IEC 60601-2-47:2012 concerns the basic safety and essential performance of ambulatory electrocardiographic systems — [IECEE](https://www.iecee.org/certification/iec-standards/iec-60601-2-472012); the ANSI/AAMI version covers "algorithm database testing, frequency response, and ..." — [ANSI webstore preview](https://webstore.ansi.org/preview-pages/AAMI/preview_ANSI+AAMI+IEC+60601-2-47-2012+(R2016).pdf); listed among FDA-recognized consensus standards — [FDA recognized standards](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfStandards/results.cfm?start_search=1&productcode=&category=&title=&supportingdocsyn=off&ascapilotyn=off&organization=&referencenumber=60601&regulationnumber=&recognitionnumber=&effectivedatefrom=&effectivedateto=&pagenum=50&sortcolumn=rtd); ANSI/AAMI EC38 is the older US ambulatory-ECG performance standard — [Eurolab](https://www.eurolab.net/en/testler/medikal-cihaz-testleri/ansi-aami-ec38-ayakta-elektrokardiyografiler/)
- ECG standard tests use test signals of the order of 1 mV, so "noise of just 10 µV is significant"; CMRR testing in IEC 60601-2-25/-27/-47 uses a 51 kΩ imbalance (input-impedance test 620 kΩ) — [MEDTEQ](https://www.medteq.net/article/ecg-input-impedance-and-noise); [MEDTEQ CMRR article referenced therein](https://www.medteq.net/article/cmrr-testing-iec-60601-2-25-2-27-2-47)
- Holter vs chest strap: a medical Holter (medilog AR12plus) reached 94.6% overall / 89.8% high-intensity RR quality, the Polar H10 99.6% / 99.4% — [PubMed 31004219](https://pubmed.ncbi.nlm.nih.gov/31004219/)
- Armband vs Holter (24 h): 75% / 98% usable (awake / in bed); HRV error ≤1.37% — [PubMed 32305891](https://pubmed.ncbi.nlm.nih.gov/32305891/)
- Upper-arm commercial device vs chest lead I: HR/HRV r=0.995-0.997 in 931 adults, 5-7 min — [PubMed 41719913](https://pubmed.ncbi.nlm.nih.gov/41719913/)
- Garment single-lead ECG (OMsignal) vs 3-lead Holter in a 24-h phase-1 trial, judged by blinded electrophysiologists for P-QRS-T distinction and R-R coverage — [Biosensors 2019, PMC6468449](https://doi.org/10.3390/bios9010017)
- Scoping review (12 studies) of multi-channel wearable ECG devices: chest belts (2), wrist bands (2), adhesive chest strips (2), smart textiles (4); challenges include accuracy, noise and long-term safety — [Sensors 2024, PMC10893166](https://doi.org/10.3390/s24041318)

### Inferences
- For a DIY research device, the practical "clinical-grade" bar is: QRS SNR comfortably above noise (armband papers report ~20-26 dB at rest, ~12-13 dB with arm movement), automatic signal-quality flagging (as in Lázaro's SVM detector), and reporting "% analysable time" honestly — not regulatory compliance.
- An armband's ~70 µV signal is ~14× below a 1 mV test signal, so its effective noise margin under standard-like conditions is much smaller than a chest device's.

### Gaps
- Exact IEC 60601-2-47 numeric limits (noise µV p-p, low/high cut-off, minimum recording duration, QRS sensitivity/PPV thresholds) could not be retrieved (standard is paywalled; only previews/summaries accessible). From prior knowledge, unverified here: ambulatory ECG noise limit around 50 µV p-p and a 0.67-40 Hz rhythm bandwidth (0.05 Hz for ST analysis) — treat as unconfirmed.
- No published head-to-head armband vs adhesive patch (Zio/VitalPatch) 24/7 study was found.
- FDA clearance status of any upper-arm ECG band was not found.

## 6. Recommendation: which band form factor gives the best chance of a measured 24/7 ECG

### Takeaway
Ranked by probability of success with the user's parts and skills: (1) a chest strap with two dry/textile electrodes ~8-10 cm apart (mV-level signal, ~99% beat capture during activity, proven 24 h continuous products); (2) a left upper-arm band at axilla height with the electrode pair in the chest plane, accepting ~70 µV signals and ~54-75% usable awake time; (3) any arm/forearm/wrist-only or two-wrist-unit design, which the literature and the user's tests indicate will not give a reliable measured ECG. For 24/7 remote use, move the radio from ESP32 Wi-Fi/ESP-NOW to BLE (nRF52840/nRF54L15) with a phone as gateway.

### Cited Findings
- Chest bipolar 1.9 mV at 8.7 cm — [PubMed 24857184](https://pubmed.ncbi.nlm.nih.gov/24857184/); Polar H10 99.6%/99.4% RR quality — [PubMed 31004219](https://pubmed.ncbi.nlm.nih.gov/31004219/); Frontier X2 24 h continuous recording, FDA 510(k) K240794 — [Fourth Frontier](https://fourthfrontier.com/pages/why-frontier-x2), [FDA](https://www.accessdata.fda.gov/cdrh_docs/pdf24/K240794.pdf)
- Upper-arm band: ~70 µV p-p; 0° (chest-plane) axis best, QRS Se 93.3%/PPV 99.6% at rest — [PMC9572383](https://doi.org/10.3390/s22197240); 24 h daily life 75.25% (awake) / 98.49% (bed) usable — [PubMed 32305891](https://pubmed.ncbi.nlm.nih.gov/32305891/); AF Se/Sp 99.89%/99.99% on armband data — [PubMed 35265907](https://pubmed.ncbi.nlm.nih.gov/35265907/)
- BLE radio 3.4-4.8 mA only while active — [Nordic](https://www.nordicsemi.com/Products/nRF54L15); XIAO ESP32-S3 28.1 mA in modem-sleep — [Qoitech](https://www.qoitech.com/blog/esp32-s3-c3-c6-sleep-power-consumption/); MAX30003 85 µW — [ADI](https://www.analog.com/en/products/max30003.html)

### Inferences
- Concrete build path with existing hardware (inference): (a) Chest strap prototype: ADS1292R (one channel) + XIAO ESP32-S3 in a sweatband/elastic chest strap with the copper plates [project notes: 9×5 cm copper-on-card plates already made] placed ~8-10 cm apart along the heart axis (left lower sternal border → left anterior axillary line); expect QRS of several hundred µV to mV with the existing firmware/analysis chain; validate against the wired wrist lead I. (b) Armband re-test: same electronics on the left upper arm, pair at axilla level, inner electrode facing/touching the lateral chest wall, outer electrode on the lateral arm (chest-plane axis), third (RLD) on the arm; compare with the failed biceps/triceps orientation.
- Expected numbers to judge success: chest strap QRS >500 µV and ≥95% analysable time at rest/walking; armband QRS 50-150 µV, ≥90% analysable lying/sitting, 50-75% when active.
- Energy plan: ESP32-S3 + power bank for experiments; for the "product" a BLE SoC (e.g., nRF52840 or nRF54L15 board) + MAX30003 (or ADS1291) + 150-300 mAh LiPo ⇒ ~7 days per charge streaming 250 SPS to a phone; phone forwards to the existing cloud dashboard.
- A chest strap is still a reusable "band" and requires no cable between separate parts; it trades wrist convenience for signal quality. If the user insists on the arm, the axilla-level armband is the only arm site with peer-reviewed 24-h evidence.

### Gaps
- No study directly compares a chest strap and an upper-arm band in the same subjects over 24/7 wear.
- Skin tolerance of dry electrodes for 7 continuous days on the chest vs arm was not quantified in the retrieved sources (Lázaro notes "no skin irritation even after a few days" for the armband).
