# Time synchronisation and signal reconstruction for a differential ECG from two wireless single-ended wrist recordings (ADS1292R + ESP32-S3, no inter-device wire)

Research note, 2026-11-30. Scope: sync and calibration precision, the best methods for this class of hardware, and better separation algorithms.

Method caveat. Only WebSearch worked in this session. WebFetch could not resolve arxiv.org, biorxiv.org or ceca.pku.edu.cn, because they are outside the session's allowed network domains, so no full texts were read. Every cited figure comes from search-engine summaries of the linked pages. Each figure should be checked against the original paper before it is quoted as definitive. All formulas and numbers marked "computed" are my own derivations: they come from a Python calculation of the standard small-error expressions and are not taken from a paper.

---

## 1. Error budget: what timing, gain and phase errors do to residual hum and to the ECG

### Takeaway
To bring 300 mV of 50 Hz hum below 10 µV, the subtraction must match the two sides to −89.5 dB. That means less than 0.0033 % (33 ppm) gain error and less than 0.033 mrad phase error, which at 50 Hz is a timing error of 106 ns or less (35 ns for an equally strong 150 Hz harmonic). The pipeline recalibrates gain and phase from the hum in every window, so any constant offset is absorbed. What has to meet the ~100 ns budget is the timing that varies within a window: clock-rate error, wander of the ADS1292R's internal RC oscillator, and time-varying coupling. ECG morphology itself tolerates ~100 µs of misalignment.

### Cited Findings
- A time skew between two channels sampling the same 50 Hz common-mode signal leaves a residual of about 2π·50·Δt relative to the signal: about 3×10⁻⁴ (≈ −70 dB) at Δt = 1 µs. Skew alone can therefore cap 50 Hz rejection far below the 100+ dB datasheet CMRR figures unless it is removed. This is the search engine's synthesis, consistent with the standard formula; the multiplexed-ADC skew discussion is from the [Digilent Data Acquisition Handbook](https://files.digilent.com/reference/data-acquisition-handbook.pdf).
- Multiplexed acquisition introduces inter-channel time skew, and a good simultaneous sample-and-hold samples all channels within 100 ns of each other — [Digilent Data Acquisition Handbook](https://files.digilent.com/reference/data-acquisition-handbook.pdf).
- Biopotential AFEs avoid skew by sampling simultaneously. The ADS1293 lists 0 µs inter-channel skew for its multichip simultaneous-sampling architecture — [TI ADS1293 datasheet](https://www.ti.com/lit/ds/symlink/ads1293.pdf). The ADS1299 specifies CMRR of −110 dB typical (−120 dB) at 50/60 Hz — [TI ADS1299 datasheet](https://www.ti.com/lit/ds/symlink/ads1299.pdf). The ADS129x datasheet attributes CMRR loss to "common-mode to differential-mode conversion as a result of component mismatch, including antialiasing components" — [TI ADS1298 datasheet](https://www.ti.com/lit/ds/symlink/ads1298.pdf).
- For scale: a wired single-AFE ECG has 105–120 dB of CMRR. A wireless two-device subtraction has to reach a comparable figure in software — the datasheets above.
- Body potential context: if a floating body couples equally to mains and earth, it sits near half the mains voltage (110 V in TMSi's example) relative to earth. With a wired amplifier, the residual body-to-amplifier-ground "common mode" is typically only 0–100 mV at 50/60 Hz. Unequal coupling of the leads turns common-mode into differential interference — [TMSi, Mains interference](https://www.tmsi.artinis.com/blog/mains-interference).
- Typical stray capacitances: about 100 pF isolation capacitance and a few pF patient capacitance for mains-powered multichannel systems. For small battery devices these fall to about 30 pF and hundredths of pF. The worked example uses 220 V/50 Hz and 150 pF body-to-ground — [Estimation of stray coupling capacitances in biopotential measurements](https://www.researchgate.net/publication/51506452_Estimation_of_stray_coupling_capacitances_in_biopotential_measurements).

### Inferences (computed; standard small-signal algebra)
- **General residual formula.** Side 2 is corrected by a ratio with relative gain error ε and phase error φ. The residual is |1 − (1+ε)e^{jφ}| × A_hum ≈ √(ε² + φ²) × A_hum. A timing error gives φ = 2π·f·Δt at each harmonic f, so higher harmonics are more sensitive to the same Δt.
- **Target 300 mV → 10 µV** (ratio 3.33×10⁻⁵ = −89.5 dB):
  - gain error ≤ 33 ppm (0.0033 %);
  - phase error ≤ 0.033 mrad (0.0019°);
  - timing error ≤ 106 ns at 50 Hz;
  - for a harmonic of the same amplitude: ≤ 53 ns at 100 Hz, ≤ 35 ns at 150 Hz, ≤ 21 ns at 250 Hz;
  - for realistic weaker harmonics (30 mV at 150 Hz, 15 mV at 250 Hz): ≤ 354 ns and ≤ 424 ns.
- **Residual at 50 Hz for 300 mV of hum** versus uncorrected timing error:

  | Δt | Residual | Level |
  |---|---|---|
  | 1 ns | 0.09 µV | −130 dB |
  | 10 ns | 0.94 µV | −110 dB |
  | 100 ns | 9.4 µV | −90 dB |
  | 1 µs | 94 µV | −70 dB |
  | 10 µs | 0.94 mV | −50 dB |
  | 25 µs (typical Wi-Fi/ESP-NOW software sync, §2) | 2.4 mV | −42 dB |
  | 1 ms | 94 mV | −10 dB |

- **Clock-rate (skew) error left uncorrected inside a 4 s window.** The timing error grows linearly from the centre of the window. Keeping it within 106 ns at the window edges needs |Δf/f| ≤ 0.053 ppm (≤ 0.092 ppm on an RMS criterion). If the rate drifts inside the window, the error grows quadratically. For example, a 1 ppm rate change across 4 s gives about (1 ppm)·T²/8 ≈ 2 µs, which is ≈ −64 dB.
- **White per-sample timing jitter.** A residual of 10 µV RMS from 300 mV of hum needs σ_t ≤ 150 ns RMS. This applies only if real sample-instant jitter exists. Jitter in the timestamps alone does not count once timestamps are regularised to index × period, which the pipeline already does.
- **Noise in the calibration estimate itself.** This is the least-squares phasor over N = 2000 samples (4 s at 500 SPS). The relative error is σ_noise·√(2/N)/A:
  - 50 µV broadband noise: 5.3×10⁻⁶ (−106 dB);
  - 200 µV noise: 2.1×10⁻⁵ (−94 dB).

  So estimating the ratio from 300 mV of hum is not noise-limited. The window can be shortened to about 0.5–1 s to follow posture changes and still stay around −95 to −100 dB at 50 µV noise.
- **Constant errors cancel.** Because the complex ratio is re-estimated per window, constant offsets are absorbed: fixed clock offsets, RC anti-alias mismatch between the two modules, and digital-filter delay. Only errors that change within a window matter, plus the frequency dependence of the inter-side transfer (see §3). The sync requirement therefore splits:
  - (a) absolute offset: relaxed (microseconds are fine);
  - (b) rate and offset stability inside a window: ~100 ns (≈ 0.05 ppm over 4 s);
  - (c) for harmonics, a phase correction applied as a pure complex scalar at 50 Hz is right for harmonic n only if the inter-side phase is a pure delay. Otherwise each harmonic needs its own ratio.
- **ECG distortion from misalignment.** Each wrist's potential carries roughly half of the lead-I ECG. Taking a half-QRS slope of about 0.35 mV per 15 ms, a misalignment Δt adds an error of about Δt·dV/dt:
  - 10 µs → 0.23 µV;
  - 100 µs → 2.3 µV;
  - 1 ms → 23 µV.

  ECG shape and HRV therefore tolerate tens to hundreds of µs. Hum rejection, not ECG shape, drives the sub-µs requirement. Apply the phase found at 50 Hz as a fractional delay (Δt = φ/2πf), not as a constant phase rotation at all frequencies, because a constant phase rotation would distort the ECG.
- **Absolute ECG scale (important).** If each side reads v_i ≈ k_i·(V_wrist,i − V_env), the calibrated difference is k₁·(V_L − V_R). The recovered ECG is therefore scaled by the unknown coupling factor k₁, not by 1. A bracelet strapped to the wrist probably couples much more strongly to the body than to the environment, which would make k small, perhaps 0.03–0.3 (an assumption, not a measurement). The 0.7 mV lead-I ECG would then appear as only about 20–200 µV. The 10 µV target should be set against k₁·0.7 mV, not 0.7 mV. k cancels in the ratio, so the required rejection is (allowed ECG error)/(true body-to-environment hum). That makes −90 dB a minimum for single-beat ECG, not a comfortable figure.
- **Your simulation's −78 dB.** It leaves about 300 mV × 1.26×10⁻⁴ ≈ 38 µV of residual. Ensemble averaging over ~300 PPG-gated beats lowers non-phase-locked residual by √300 to about 2.2 µV, which is why detection worked. A continuous beat-by-beat ECG needs roughly a further 12–20 dB. The stationary line residual can also be removed again after subtraction by harmonic fitting. So the hard part is non-stationary common mode (hum amplitude modulation, switching transients, motion-induced body-potential changes), which only a frequency-flat, well-matched subtraction removes.

### Gaps
- I found no published measurement of the true 50 Hz body-to-environment potential at the wrist for a person in a home environment, nor of the coupling factor k for a wrist-worn floating device. Both should be measured, for example with the planned prova_un_filo test.
- I found no source quantifying low-frequency body-potential swings during walking (triboelectric/static) relative to earth. These could saturate a gain-1 single-ended input or limit rejection at ECG frequencies.
- I found no source for a temperature coefficient of the ADS1292R internal oscillator. The ~120 ppm/°C figure in §2 is only the spec band divided by the temperature range.

---

## 2. Best achievable time sync between two ESP32-class devices, and sample-clock alignment

### Takeaway
Software-timestamped Wi-Fi or ESP-NOW sync on ESP32 lands in the ~1–50 µs range. The best route on this hardware is reference-broadcast sync (RBS) with the radio's per-packet RX timestamp, plus long regression. That should reach well below 1 µs in offset and around 0.01 ppm in rate, which is enough given the per-window hum calibration. Wi-Fi FTM on ESP32 is metre-class ranging and gives no usable sync advantage. UWB (DW3000) reaches ~0.1–10 ns but is overkill. The bigger problem is that the ADS1292R runs on its own RC oscillator (±0.5 % at 25 °C, ±1.5 % over temperature). Its sample clock should be locked to the ESP32 crystal (CLKSEL = 0, external 500 kHz), or its DRDY edges should be hardware-timestamped and resampled with a time-varying model.

### Cited Findings
**ESP-NOW and Wi-Fi software sync**
- A two-way, four-timestamp exchange over ESP-NOW with ESP32 µs timers has a midpoint-offset uncertainty bounded at about 1 µs under an ideal quantisation model. That is a model bound, not a measurement; timestamps are taken at software send and receive points and forward/reverse delays are assumed symmetric. The search summary did not name its source clearly; the likely one is [Design and Experimental Validation of a Synchronized Multi-Rate Wireless Sensor Network for Multimodal Physiological and Biomechanical Data Acquisition (PMC)](https://pmc.ncbi.nlm.nih.gov/articles/PMC13765638/).
- An outdoor ESP-NOW field study reports large one-way delay jitter: a standard deviation of 2079 µs in one measurement, though what it measured is unclear from the summary. Many links had low delivery rates or significant jitter — [ESP-NOW Performance in Outdoor Environments, WONS 2025](https://dl.ifip.org/db/conf/wons/wons2025/1571077625.pdf).
- A community library claims "±10–50 µs" between devices over ESP-NOW. This is self-reported with no methodology — [jensb1/ESPNowTimeSync](https://github.com/jensb1/ESPNowTimeSync).
- OpenWiFiSync on ESP32 (Wi-Fi beacon frames): maximum observed error within ±25 µs — [Benchmarking OpenWiFiSync on ESP32 (arXiv 2511.14457)](https://arxiv.org/pdf/2511.14457).
- Wi-Fi TSF-based sync baseline averaging 32.8 µs error, versus 20.6 µs for the improved Hawk method — [Hawk (arXiv 2410.16293)](https://arxiv.org/pdf/2410.16293).

**Hardware RX timestamp on ESP32**
- ESP-IDF's `wifi_pkt_rx_ctrl_t.timestamp` is "the local time when this packet is received", in µs. It is "precise only if modem sleep or light sleep is not enabled".
- The ESP-NOW receive callback gets `esp_now_recv_info_t`, whose `rx_ctrl` pointer exposes this field. It is valid only inside the callback.
- Older IDF versions give a 32-bit field, which wraps every ~71 min.
- Sources: [ESP-IDF Wi-Fi API](https://docs.espressif.com/projects/esp-idf/en/v5.2.6/esp32s2/api-reference/network/esp_wifi.html) and [ESP-IDF ESP-NOW API](https://docs.espressif.com/projects/esp-idf/en/stable/esp32/api-reference/network/esp_now.html).

**Reference broadcast synchronisation (RBS)**
- Elson et al. (OSDI 2002) reported about 6.3 µs average error on commodity 802.11 hardware, compared against GPS-steered NTP — [Elson, Girod, Estrin, OSDI 2002](https://www.usenix.org/legacy/event/osdi02/tech/full_papers/elson/elson.pdf).
- Over 4 hops the average was 3.68 µs (σ 2.57 µs) — [Stanford copy of the paper](https://graphics.stanford.edu/courses/cs428-03-spring/Papers/readings/Location/estrin_broadcast-osdi.pdf).
- Under heavy traffic RBS held 8.44 µs while NTP degraded about 30-fold — [academia.edu copy](https://www.academia.edu/24404742/Fine_grained_network_time_synchronization_using_reference_broadcasts).
- A kernel-timestamp implementation reached 1.85 ± 1.28 µs — [MIT 6.885 lecture notes](https://courses.csail.mit.edu/6.885/spring06/notes/lect6.pdf).
- Figures differ between secondary summaries; the 11 µs on Berkeley motes versus 6 µs on commodity hardware is noted in the same academia.edu copy.

**Wi-Fi FTM (802.11mc) on ESP32**
- ESP32-S2 at 40 MHz: 90 % of distance errors below 2 m, mean absolute error about 1.5 m outdoors, worse indoors. Only 2.4 GHz, 20/40 MHz bandwidth, which limits accuracy — [Fine Time Measurement for the IoT: A Practical Approach Using ESP32 (arXiv 2401.16517)](https://arxiv.org/pdf/2401.16517).
- Another benchmark found 2–3 m error at true distances of 1–1.5 m, citing first-arrival correction errors and hardware timestamping delays — [ACM, Benchmarking and Security Considerations of Wi-Fi FTM](https://dl.acm.org/doi/fullHtml/10.1145/3576914.3587520).
- A blog claims sub-µs or sub-100 ns ESP32 FTM time sync. It is internally inconsistent: it also says the public API exposes timestamps at 1 µs resolution. Low-quality source, not relied on — [industrialmonitordirect blog](https://industrialmonitordirect.com/blogs/knowledgebase/esp32-s3-wi-fi-ftm-time-sync-sub-%c2%b5s-disciplined-timers).

**UWB**
- PTP over UWB with cheap commercial hardware: on the order of 10 ns accuracy — [Ultra Wideband-based wireless synchronization of IEEE 1588 clocks](https://real.mtak.hu/170222/).
- 0.14 ns synchronisation between nodes with commercial UWB transceivers (statistical methods) — [Comparison of statistical methods for time synchronization between UWB nodes](https://roderic.uv.es/items/b6f89883-527f-413d-b572-f7cc026304ad).
- Sub-ns clock sync with a cascaded wireless clock — [Univ. Reading, UWB cascaded wireless clock](https://centaur.reading.ac.uk/115866/1/IEEE_IOT_Journal_Manuscript_Clear.pdf).
- DWM3000 timestamps resolve fractions of a nanosecond. This is resolution, not end-to-end sync — [CircuitDigest ESP32 + DWM3000 guide](https://circuitdigest.com/microcontrollers-projects/diy-indoor-uwb-positioning-system-using-esp32-and-qorvo-dwm3000).
- None of these was measured on a DW3000 specifically.

**ADS1292R clock**
- Internal oscillator: 512 kHz nominal, ±0.5 % at 25 °C, ±1.5 % from −40 to +85 °C, trimmed at room temperature — ADS1292R datasheet ([Mouser copy](https://www.mouser.com/datasheet/2/405/1/ads1292r_pdf_3fts_3d1704264551660_26ref_url_3dhttp-3373654.pdf), [ic37 clock table](https://pdf.ic37.com/TI/ADS12_datasheet_12492240/ADS12_5.html)).
- CLKSEL = 0 selects an external clock; CLKSEL = 1 selects the internal oscillator, and CLK_EN can drive it out on the CLK pin. The external clock may be 512 kHz or 2.048 MHz; with CLK_DIV = 0 the allowed input range is 485–562.5 kHz — [ADS1292R datasheet (Mouser)](https://www.mouser.com/datasheet/2/405/1/ads1292r_pdf_3fts_3d1704264551660_26ref_url_3dhttp-3373654.pdf).
- TI E2E: the tolerance covers only the internal clock's frequency, not its jitter, and an external oscillator can improve accuracy — [TI E2E thread](https://e2e.ti.com/support/data-converters-group/data-converters/f/data-converters-forum/1413054/ads1292-how-to-reduce-the-clock-accuracy-range-of-ads1292).

### Inferences
**Synchronisation**
- **Beacon regression (computed).** Assume RX timestamps with white jitter σ:
  - σ = 1 µs, 10 Hz beacons, 60 s regression: offset error ≈ 41 ns, rate error ≈ 0.002 ppm;
  - σ = 1 µs, 4 s regression: offset error ≈ 158 ns, rate error ≈ 0.14 ppm;
  - σ = 20 µs (software timestamps), 60 s regression: offset error ≈ 0.8 µs, rate error ≈ 0.05 ppm.

  Constant offset is absorbed by the hum calibration, and the ESP32 crystals are stable over tens of seconds. So a long (30–120 s) Kalman or regression estimate of offset plus rate, fed by RX hardware timestamps, should meet the ≤ 0.05 ppm within-window requirement. The "faster half of beacons" filter is a cruder version of the same idea.
- **RBS on the existing beacons.** Each bracelet records `rx_ctrl.timestamp` for the same receiver beacon (same sequence number), and the two bracelets are compared directly. The receiver's send-time uncertainty (CSMA backoff, software queueing) then cancels, which is the core RBS advantage. The bracelets already send the "last beacon pair", so this needs only a firmware change: copy `rx_ctrl->timestamp` inside the callback, and disable power save with `esp_wifi_set_ps(WIFI_PS_NONE)`, since the timestamp is precise only without modem or light sleep. The beacon rate can rise to 20–50 Hz for more averaging.
- **Wi-Fi FTM is not useful here.** Its timestamps live in the Wi-Fi MAC domain. Its precision (metre-class ranging, so a few ns RTT error) is not exposed in a way that maps to the application timer, and per the blog the public API reports at 1 µs.
- **UWB is not needed.** The ~100 ns within-window requirement can be met by RBS. UWB would only help to separate real physical phase differences between wrists from clock offset, and it costs more hardware and power (DWM3000 module per bracelet, SPI, extra current).

**Sample-clock alignment (likely the dominant error today)**
- ±0.5 %/±1.5 % over 125 °C is an average of about 120 ppm/°C. This is only an upper-bound style figure; no tempco is specified.
- Wrist-temperature changes of 0.01 °C within a 4 s window could then shift the ADS rate by about 1 ppm. That gives a ~2 µs quadratic time error, ≈ −64 dB, if timestamps are regularised to a single index × period.
- Two remedies:
  - **(A) Clock the ADS1292R from the ESP32-S3.** Set CLKSEL = 0 and feed a 500 kHz square wave (80 MHz APB / 160, an exact integer division) from LEDC or MCPWM to the CLK pin. This is within the 485–562.5 kHz range. The data rate becomes 500 kHz/4/256 ≈ 488.28 SPS. ADC sampling then shares the ESP32's 40 MHz crystal, the same clock as the timestamps and the beacon regression, so index × period becomes exact up to crystal stability.
  - **(B) If the CLK pin is not reachable on the CJMCU-1292.** Timestamp every DRDY falling edge in the ISR (esp_timer), or better with a hardware capture peripheral (ESP32-S3 MCPWM capture runs from the 80 MHz APB, 12.5 ns ticks; to be verified in ESP-IDF docs). Then fit a smooth time-varying index→time model, such as a spline or Kalman over 1–4 s, instead of one global period. In the v3.3 design the DRDY interrupt wakes a FreeRTOS task. If micros() is read in the task rather than the ISR, scheduling latency (tens of µs) enters the timestamps.

### Gaps
- No full-text verification of the OpenWiFiSync and Hawk numbers (arxiv.org blocked here).
- No published, measured accuracy for ESP-NOW RBS using `rx_ctrl.timestamp`. The real jitter of that field, and which timer it counts on (esp_timer or the Wi-Fi MAC clock), must be measured. For example, log `esp_timer_get_time()` next to `rx_ctrl->timestamp` in the callback on both bracelets, and toggle a GPIO to an oscilloscope or logic analyser.
- No BLE (nRF52 or ESP32) sync accuracy figures were found in this session.
- Not checked: whether the CJMCU-1292 module brings the ADS1292R CLK pin to a pad or header. The module has a CLKSEL jumper per the user's notes.
- No published DW3000 sync numbers specifically, only numbers for other commercial UWB chips.

---

## 3. Using mains hum (or another environmental signal) as the common timing and scaling reference

### Takeaway
Using powerline radiation or mains-induced skin potentials as a shared reference is established. Published systems use it only for millisecond-to-sub-millisecond clock sync, not for the sub-µs phase matching needed here. As a per-window gain and phase calibrator, the 50 Hz hum is extremely well determined (−100 dB-class estimation noise), but it measures the inter-side transfer only at 50 Hz and its harmonics. Its limits are frequency dependence of the coupling, grid-frequency wander, amplitude modulation and transients, and true differential (non-common) mains between the wrists. For tracking, Kalman or state-space trackers beat LMS/RLS.

### Cited Findings
**Powerline and skin-potential clock sync**
- **TouchSync** (Yan, Tan et al.) syncs wearables using skin electric potentials induced by powerline radiation, through standard system calls only. With skin contact it gives sub-ms clock-offset errors at 20 of 28 test points. Other figures: about 3 ms without skin contact, and below 3 ms (same wearer) and 7 ms (different wearers) in one version.
  - A 720 µs average with 2 ppm drift appears in only one listing and is unverified.
  - Sources: [arXiv 1709.08296](https://arxiv.org/pdf/1709.08296); [TMC version (NTU)](https://personal.ntu.edu.sg/tanrui/pub/touchsync-TMC.pdf); [ResearchGate listing](https://www.researchgate.net/publication/329481923_Wearables_Clock_Synchronization_Using_Skin_Electric_Potentials).
- **Syntonistor** (Rowe et al., SenSys 2009): under 58 µW of hardware. Eight nodes in one building stayed synchronised to under 1 ms on average over an 11-day test, with no radio messages after initialisation — [CMU paper](https://www.contrib.andrew.cmu.edu/~agr/pubpg/sensys-09.pdf).
- **Grid Time Protocol**: sub-ms sync for two nodes 30 km apart using transformers and PC sound cards — [Exploiting Electrical Grid for Accurate and Secure Clock Synchronization](https://www.researchgate.net/publication/325436307_Exploiting_Electrical_Grid_for_Accurate_and_Secure_Clock_Synchronization).
- **Natural timestamping** from powerline EM radiation: median errors of about 50 ms on low-end motes, and 37–220 ms in field deployments. Nearby high-power appliances cause time-varying EM interference — [Li et al., IPSN 2017](https://people.sutd.edu.sg/~david_yau/publications/li2017ipsn.pdf).

**Adaptive powerline-interference cancellation**
- Comparisons of LMS, RLS, state-space RLS and Kalman filters for PLI: the Kalman framework is more stable and tracks PLI better under heavy noise, but that study considered only the fundamental, not harmonics — [Removal of PLI from ECG using decomposition methodologies and Kalman filter framework](https://www.iieta.org/journals/ts/paper/10.18280/ts.380334); [Performance comparison of adaptive PLI cancellers](https://www.semanticscholar.org/paper/Performance-Comparison-of-Adaptive-Power-Line-for-Tahir-Razzaq/035ec3b98e733ca2469d8f6b0733445d83d3be8b).
- An EKF canceller that models PLI frequency as a state follows a drifting interference frequency and outperforms SSRLS-based ANC in all four tested scenarios — [Extended Kalman Filter-Based PLI Canceller (Tahir et al.)](https://yu.ac.kr/~swon/pdf/2020/202202-BD.pdf).
- With unknown, time-varying amplitude, frequency and phase, Kalman algorithms beat NAENS — [EKF PLI model (Springer)](https://link.springer.com/chapter/10.1007/978-3-540-74471-9_26).
- The "subtraction procedure" (Levkov-type) almost totally removes PLI, and its theory, developed for the fundamental, also holds for the harmonics — [Removal of power-line interference from the ECG: a review of the subtraction procedure (PMC)](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC1232857/).

**Differential mains**
- Unequal coupling of the leads creates differential mains interference: current flows between electrodes, so the mains is not purely common-mode — [TMSi, Mains interference](https://www.tmsi.artinis.com/blog/mains-interference).

### Inferences
**What the hum calibration actually measures**
- The 50 Hz complex ratio lumps together several things: clock offset, the ratio of the coupling factors k₁/k₂ (which may be complex if the coupling has resistive parts, e.g. dry-electrode impedance against the input network), and any true differential mains between the wrists.
- None of these needs to be separated to cancel the 50 Hz line. It does matter for:
  - (i) harmonics: a phase from time delay scales as n·φ, while a phase from RC coupling does not;
  - (ii) ECG-band common mode: motion and static body-potential changes at 0.5–40 Hz cancel only if k₁(f)/k₂(f) is flat down to low frequency.
- **Improvement.** Estimate a separate complex ratio at each harmonic with usable SNR (50, 100, 150, 200, 250 Hz; the ADS1292R at 500 SPS has Nyquist 250 Hz). Then fit a low-order model, gain + delay + one RC pole, and check flatness. If flat, apply gain + fractional delay. If not, apply the fitted filter, extrapolated to ECG frequencies with caution.
- **Do not fit a broadband Wiener/FIR filter from side 2 to side 1 over the whole band.** The two wrists' ECG components are correlated (roughly opposite halves of lead I), so a broadband filter would partly cancel the ECG. Train only on hum frequencies.

**Tracking the ratio**
- Grid frequency is not exactly 50 Hz and wanders; that is the basis of the grid/ENF timing methods above. Both sides should therefore be fitted with a jointly estimated frequency, ideally a Kalman or EKF tracker of frequency plus per-harmonic phasors per side, not a fixed 50.000 Hz.
- An error of 0.05 Hz over a 4 s window rotates the phase by 2π·0.05·4 ≈ 1.26 rad. That smears a fixed-frequency fit, although it is common to both sides.
- With the noise levels in §1, ratio estimates are good to about −95 dB even with 0.5–1 s windows. Faster tracking (a Kalman filter on the complex ratio) should follow posture-driven changes in k_i better than independent 4 s blocks.

**Limits when the hum differs between wrists**
- The ratio nulls the whole 50 Hz difference, including any true differential mains. The ECG is then mis-scaled by roughly the relative size of that differential part, which is harmless for detection.
- More serious: nearby cables or appliances can give the two wrists different harmonic profiles and different amplitude modulation, so a single scalar ratio leaves residual sidebands. Per-harmonic ratios plus short windows mitigate this.

**Mains as a timing source**
- Using the hum as the timing reference (TouchSync-style) gives at best sub-ms clock sync in published work. It is useful only as a coarse cross-check or for recovery after radio dropouts, for example to re-align windows after a packet gap. It cannot replace RBS for rate tracking, because hum phase also moves when k_i changes.
- **Pilot tone (idea, no literature found).** Inject a controlled pilot tone (for example 37 Hz or 210 Hz, away from mains harmonics) galvanically or capacitively from one bracelet into the body, for example through the ADS1292R's RLD output on a second skin electrode. This would give a known common reference for gain and phase calibration at a frequency of your choice, and possibly near the ECG band. It is untested: injection changes the floating-ground coupling, and safety and current limits would need checking.

### Gaps
- No paper found that uses mains hum as a sub-µs phase/gain calibrator between two independent biopotential ADCs. The approach in your pipeline appears novel. Its limits must be established experimentally, for example by repeating the wired test 3 simultaneously with the two-device difference.
- No quantitative data found on how much the 50 Hz phase or amplitude differs between the left and right wrist for a floating person, or how it changes with posture or nearby cables.
- No data found on the frequency flatness of k for a single-electrode floating wrist device.

---

## 4. Blind source separation (ICA/CCA) with two single-ended channels, and extra channels per bracelet

### Takeaway
With only two single-ended channels and at least three or four sources (hum, harmonics, ECG, EMG/motion, electrode noise), plus delays and frequency-dependent coupling, which make the mixture convolutive, plain ICA is under-determined. The literature warns that too few leads yield non-physical components. A reference-regression or ANC approach, which you already use (hum-calibrated subtraction), is the right core. Extra channels are best used as additional regressors for the common mode. ICA or CCA would add risk of altering the ECG and still estimates rather than measures it.

### Cited Findings
- ICA often separates 50/60 Hz interference well because it is statistically independent of the ECG. But "given too few measured ECG leads as ICA input signals, this may render the components not directly related to the actual independent physical or physiological sources" — [Independent Component Analysis in ECG Signal Processing](https://www.researchgate.net/publication/221923129_Independent_Component_Analysis_in_ECG_Signal_Processing).
- ICA "needs multi-channel data", and single-channel ICA application to ECG had not been effectively shown — [Development of a new signal processing algorithm based on ICA for single channel ECG (IEEE EMBS 2004)](https://doi.org/10.1109/iembs.2004.1403132).
- A Holter single-lead ICA plus decision-tree method "sometimes fails in identification of noise components" — [ICA and Decision Trees for ECG Holter De-Noising (PLOS One / PMC)](https://pmc.ncbi.nlm.nih.gov/articles/PMC4048160/).
- ICA component order is arbitrary and component selection is often manual. Reference channels, extra channels that carry the interference, are an established alternative in EEG/MEG — [Interference suppression techniques for OPM-based MEG (arXiv 2110.02913)](https://arxiv.org/pdf/2110.02913).
- Bertrand's group notes that galvanic isolation between nodes complicates methods like CCA that assume network-wide covariance — [Somers & Bertrand 2016 (KU Leuven)](https://lirias.kuleuven.be/server/api/core/bitstreams/4cbe3754-bbf5-4fe9-aa60-5ae7338e8826/content).
- Floating wearable ECG nodes: whether a node is floating changes its right-leg-drive and CMRR requirements — [On the Interaction of Biopotential Sensing and Right Leg Drive (bioRxiv)](https://www.biorxiv.org/content/10.1101/2022.06.13.495999v3.full.pdf).
- An ETH cooperative-sensor architecture (master, reference and additional sensors) cancels common-mode voltage across the set — [ETH Library: Common-mode rejection in the measurement of wearable ECG](https://www.research-collection.ethz.ch/server/api/core/bitstreams/09cdb665-9936-4bd8-bf9f-93aee77e4053/content).
- A patent describes an extra electrode tied through an impedance to a common-mode amplifier, reducing the common-mode current fraction by an estimated additional 42 dB. A capacitive wearable design used a single conductive sheet as a body-wide common reference and reported better CMRR than a conventional reference electrode. Both claims come from search summaries. The exact patent behind the 42 dB figure was not identified; the result list included [US5309918A](https://patents.google.com/patent/US5309918A/en) and [US10405765 (modular ECG with differential limb leads)](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/10405765). Verify before citing.

### Inferences
- **Classify the approaches.**
  - Measured: the hum-calibrated subtraction is a deterministic linear combination of two measured signals with a physically calibrated coefficient. The output is a measured ECG up to an unknown scale k₁.
  - Estimation: ICA/BSS, template or ML denoising, and ensemble averaging (an average beat, not each beat) are estimation or statistical steps. Flag them when presenting results. Ensemble averaging is measured-but-averaged; ML reconstruction is estimated.
- **Second ADS1292R channel ideas** (untested; no literature found for this exact use):
  - (a) "Antenna" pad. CH2 senses a pad facing outward, insulated from the skin. It responds to the device-ground-to-environment potential, which drives the k_i variations. Use it as a regressor: v₁ − α·v₂ − β·pad₁ − γ·pad₂, with α, β, γ estimated on hum frequencies only. This could track posture-driven changes in k_i between calibration windows and add rejection of non-stationary common mode.
  - (b) Same electrode on both channels with different PGA gains or input filters. This gives headroom so CH1 stays linear when the common mode is large, and lets you detect clipping.
  - (c) A second skin electrode on the same wrist, a few cm away. Same-wrist differential ECG is essentially zero; the user's test 4 averaged below ±7 µV. CH2 then gives a local "noise and motion" reference to regress out electrode and motion artefacts without removing the ECG.
- **Multichannel regression or Wiener filtering on hum frequencies**, with 2–4 regressors and a known physical model, is better conditioned than ICA. It keeps the result a measurement: the coefficients are calibrated, not learned from ECG content.

### Gaps
- No paper found on using a capacitive environment pad as a common-mode regressor for a floating single-electrode wearable.
- No paper found on convolutive ICA for two asynchronous single-ended biopotential channels.

---

## 5. Literature: single-ended or floating-reference measurement, differential from two asynchronous ADCs, wireless electrode sync

### Takeaway
The closest prior art falls into three groups.
- Two-wrist ECG modules communicating over BLE (Jung et al. 2021). The reviewer flagged its sync method as unclear.
- A 2026 *Sensors* dual-unit "no shared ground" ECG. It emulates the wireless link with isolation amplifiers and analog transmission to a third unit with an instrumentation amplifier; it does not subtract digitally.
- KU Leuven's galvanically separated wireless EEG sensor networks. They achieve sample-wise wireless sync with a PTP-like protocol but deliberately use only within-node bipolar channels, because there is no shared electrical reference.

No paper found reports digitally subtracting two galvanically isolated single-ended recordings to recover a cross-body differential with a quantified CMRR.

### Cited Findings
- **Jung et al., Electronics 10(5):608 (2021)**, "Development of Wearable Wireless Electrocardiogram Detection System using Bluetooth Low Energy". Two modules, one per wrist, each collect a potential and communicate via BLE (master/slave), and the ECG is computed as the difference. The MDPI reviewer report notes "it is not clear how the modules are synchronized" — [doi:10.3390/electronics10050608](https://doi.org/10.3390/electronics10050608); [MDPI review report](https://www.mdpi.com/2079-9292/10/5/608/review_report).
- **Marcucci, Vizziello, Grassi, Baldi, Magenes et al., Sensors 26(19):6039 (published 23 Sep 2026)**, "Dual-Unit ECG Acquisition System Without Shared Ground: Design and Implementation":
  - two battery units with separate grounds (GND1, GND2) transmit the ECG potentials through isolation/modulation stages;
  - a third unit demodulates them and reconstructs the differential with an instrumentation amplifier;
  - the wireless link was first emulated with ISO122 isolation amplifiers, then antenna transmission was tested with independent ADALM2000 platforms;
  - built on breadboard; simulation used MIT-BIH data;
  - CMRR and residual figures were not visible in the search summaries.
  - Sources: [doi:10.3390/s26196039](https://doi.org/10.3390/s26196039); [PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC13667592/).
- **KU Leuven wireless EEG sensor networks (WESN)**:
  - nodes are galvanically isolated by design;
  - "a defining characteristic of such WESNs is the absence of a shared electrical reference through a wired connection between sensor nodes";
  - each node uses one of its own electrodes as a local reference (bipolar montage).
  - Sources: [Ding et al., wireless scalable modular EEG sensor network platform (IEEE Sensors 2025)](https://homes.esat.kuleuven.be/~abertran/reports/Ding_IEEESensors2025.pdf); [Somers & Bertrand 2016](https://lirias.kuleuven.be/server/api/core/bitstreams/4cbe3754-bbf5-4fe9-aa60-5ae7338e8826/content); [Distributed Signal Processing for Wireless EEG Sensor Networks (Bertrand, TNSRE 2015)](https://www.researchgate.net/publication/274374025_Distributed_Signal_Processing_for_Wireless_EEG_Sensor_Networks).
- **Ding et al., EMBC 2025, two behind-the-ear wireless EEG nodes**:
  - each node is 2 × 3 cm with a 4-channel amplifier and radio;
  - sync uses a PTP-like protocol that estimates link latency and compensates clock drift;
  - validated with 40 Hz ASSR: detection accuracy 89.9 % with both ears versus 70.4 % (left) and 89.3 % (right);
  - a related paper validated sync by the expected binaural 40 Hz phase difference;
  - no explicit µs error figure was found in summaries.
  - Sources: [Ding et al. EMBC 2025 (KU Leuven)](https://homes.esat.kuleuven.be/~abertran/reports/Ding_EMBC_2025.pdf); [bioRxiv 2025.03.15.643275](https://www.biorxiv.org/content/10.1101/2025.03.15.643275.full.pdf).
- **2026 two-node selective auditory attention decoding**: "sample-wise wireless synchronization of data from both nodes enables joint processing as an eight-channel EEG". Combining both ears beats single-ear setups — [bioRxiv 2026.02.17.706305](https://www.biorxiv.org/content/10.64898/2026.02.17.706305v1.full).
- **Wireless or non-contact ECG electrode nodes** exist, but the searches did not show how they solve cross-node referencing — [Wearable Wireless Biopotential Electrode for ECG Monitoring](https://www.researchgate.net/publication/226461693_Wearable_Wireless_Biopotential_Electrode_for_ECG_Monitoring); [Non-contact Low Power EEG/ECG Electrode for High Density Wearable Biopotential Sensor Networks](https://www.researchgate.net/publication/224585404_Non-contact_Low_Power_EEGECG_Electrode_for_High_Density_Wearable_Biopotential_Sensor_Networks).

### Inferences
- The WESN community, which has the best-engineered isolated wireless biopotential nodes, has avoided cross-node subtraction and kept within-node bipolar channels. That suggests the cross-node common-mode problem is regarded as hard.
- The 2026 *Sensors* paper's reliance on analog isolation amplifiers (ISO122) to emulate the link also suggests a digital wireless version had not been demonstrated with a reported CMRR. The ISO122's own CMR figure was not checked in this session.
- Your hum-calibrated digital subtraction would be a novel contribution if it reaches −90 dB or better. Quantify it against a simultaneous wired lead I.
- Sample-wise sync, the WESN standard, is far looser than needed for hum cancellation (it needs ~100 ns stability). EEG node sync is good enough for joint processing but says nothing about common-mode cancellation across nodes.

### Gaps
- No full text of Jung 2021 or Marcucci 2026 could be read, so their sync method, CMRR and residual-noise figures are unknown here. Both are open access (MDPI, PMC) and worth reading in full.
- Mihajlović et al. ("Wearable, wireless EEG solutions in daily life applications", IEEE TBME 2015) was not retrieved in this session.
- No literature found reporting "differential measurement from two asynchronous ADCs" with a quantified common-mode rejection.

---

## 6. Concrete improvements to the current pipeline, ranked by expected benefit ÷ difficulty

### Takeaway
The largest gains for the least effort are:
1. lock the ADS1292R sample clock to the ESP32 crystal, or hardware-timestamp DRDY and resample;
2. switch to RBS with the radio's RX timestamps and long-horizon Kalman sync;
3. per-harmonic, faster-tracking calibration with a jointly estimated grid frequency;
4. saturation and linearity gating;
5. a periodic absolute-scale calibration (a brief one-device lead I) so the output is an ECG in µV.

UWB and ICA are low priority.

### Cited Findings
- External ADS1292R clock: 485–562.5 kHz is allowed with CLK_DIV = 0, selected with CLKSEL = 0 — [ADS1292R datasheet](https://www.mouser.com/datasheet/2/405/1/ads1292r_pdf_3fts_3d1704264551660_26ref_url_3dhttp-3373654.pdf). An external oscillator can improve accuracy — [TI E2E](https://e2e.ti.com/support/data-converters-group/data-converters/f/data-converters-forum/1413054/ads1292-how-to-reduce-the-clock-accuracy-range-of-ads1292).
- `rx_ctrl.timestamp` is µs local RX time, precise only with modem/light sleep disabled — [ESP-IDF Wi-Fi API](https://docs.espressif.com/projects/esp-idf/en/v5.2.6/esp32s2/api-reference/network/esp_wifi.html).
- RBS removes sender-side uncertainty and reached 1.85–6.3 µs with 2002-era 802.11 software timestamps — [Elson et al. OSDI 2002](https://www.usenix.org/legacy/event/osdi02/tech/full_papers/elson/elson.pdf).
- Kalman or EKF PLI trackers handle drifting amplitude, phase and frequency better than LMS/RLS — [Tahir et al. EKF PLI canceller](https://yu.ac.kr/~swon/pdf/2020/202202-BD.pdf); [IIETA comparative study](https://www.iieta.org/journals/ts/paper/10.18280/ts.380334).

### Inferences: ranked list, with how to try each on ADS1292R + ESP32-S3

1. **Lock the ADC clock to the ESP32 crystal.** Benefit: very high; removes RC-oscillator wander, likely −60 dB-class error today. Difficulty: low–medium.
   - **How:** on each XIAO, generate 500 kHz with LEDC (`ledcAttach(pin, 500000, 1)` with 50 % duty, or MCPWM from the 80 MHz APB, divider 160) on a free GPIO. Wire it to the ADS1292R CLK pin and move the CLKSEL jumper to GND.
   - Data rate becomes 488.28 SPS. Update the period in `analizza_duo`.
   - **Check:** the DRDY period measured on the ESP32 should be exactly 2048 µs ± crystal ppm, with no wander.
   - **Fallback (B):** if CLK is not on a pad, timestamp DRDY edges in the ISR with `esp_timer_get_time()`, or with MCPWM capture (12.5 ns ticks; verify the ESP32-S3 API). Then replace "index × period" with a smoothing-spline or Kalman fit of index→time over 1–4 s.

2. **RBS with the radio's hardware RX timestamp.** Benefit: high; ~25 µs software sync becomes sub-µs offset and ~0.01 ppm rate. Difficulty: low (firmware only).
   - **How:**
     - In the ESP-NOW callback, copy `info->rx_ctrl->timestamp` for each beacon and its sequence number.
     - Call `esp_wifi_set_ps(WIFI_PS_NONE)` on all three boards.
     - Beacons at 20–50 Hz.
     - Offline, compute the bracelet-to-bracelet offset per beacon as the difference of the two RX timestamps for the same sequence number.
     - Fit offset + rate with a Kalman filter or 60 s robust regression (Huber, or the current fast-half selection).
   - First measure the field's jitter and timebase against `esp_timer_get_time()` in the same callback.

3. **Per-harmonic complex ratios, a jointly tracked grid frequency, and shorter or recursive windows.** Benefit: high for non-stationary hum, harmonics and posture changes. Difficulty: low (Python only).
   - **How:**
     - Estimate the frequency f₀ jointly from both sides; for example, maximise the summed harmonic power over f₀ ± 0.2 Hz per window, or use an EKF.
     - Estimate the complex ratio at n·f₀ for n = 1…5.
     - Fit gain + delay (+ RC pole) and apply it as a fractional-delay or IIR correction to side 2.
     - Track the ratio with a Kalman filter on 0.5–1 s blocks.
   - **Diagnostics:** report the ratio's phase vs n (a straight line means a pure delay) and the ratio's magnitude flatness.

4. **Linearity, saturation and quality gating.** Benefit: high in real life (motion, static); otherwise cancellation silently fails. Difficulty: low.
   - **How:**
     - Flag samples near ADC full scale (±VREF/gain) on either side, and windows where |ratio| or arg(ratio) jumps by more than a threshold between blocks.
     - Exclude them from the ECG output and count them as "no measurement" (they are not interpolated).
     - Keep PGA gain 1 for headroom; the ADS1292R is 24-bit, so resolution is not the issue.

5. **Absolute scale calibration (k₁).** Benefit: medium–high; turns "ECG shape in arbitrary units" into µV and lets you compare with a medical ECG. Difficulty: medium; needs a top electrode on one bracelet.
   - **How:** periodically, for example at startup and every few hours, the user touches a top electrode on the left bracelet with the right hand for 20–30 s. That bracelet then measures a true lead I (two electrodes, one ADC). Compare its averaged QRS with the simultaneous two-device difference to get k₁. Log k₁ over time.
   - This is a calibration of the measurement, not ML estimation.

6. **Second channel as a common-mode regressor** (antenna pad, or a second same-wrist electrode). Benefit: medium, uncertain. Difficulty: medium (hardware pad plus regression).
   - **How:**
     - Set CH2 to measure a copper-tape pad on the outer face of the bracelet (insulated) against the same reference.
     - Add it as a regressor, with coefficients fitted on hum harmonics only.
     - Compare residual hum and baseline wander with and without it.

7. **Validation protocol (essential for claiming "measured").** Benefit: high for credibility. Difficulty: low.
   - **How:** while the two bracelets record, also record a wired lead I with the original Baguette + ADS1292R, using separate electrodes next to the bracelet electrodes. Compute:
     - correlation of beats;
     - QRS amplitude ratio (gives k₁);
     - residual hum in µV and dB;
     - beat-by-beat RMS error.

   Report them per posture: sitting, standing, walking, near a laptop or cable.

8. **Continuous beat-by-beat output instead of PPG-gated ensemble averages.** Benefit: medium (the goal is a 24/7 ECG). Difficulty: medium.
   - **How:** after steps 1–4, apply a 0.5–40 Hz bandpass to the difference and detect R waves directly. Use the PPG only for verification. Ensemble averaging stays as a quality check, and it should be labelled as an average.

9. **UWB (DWM3000) sync.** Benefit: low here; ns-level sync is not the bottleneck once the hum calibration absorbs offsets. Difficulty: high (new modules, SPI driver, power).
   - Consider it only if step 3's diagnostics show that time-varying timing, not coupling, limits rejection.

10. **Wi-Fi FTM, TSF or BLE sync.** Benefit: none to low. FTM gives metre-class ranging on 2.4 GHz with 20/40 MHz bandwidth. TSF-based sync is about 20–33 µs. Skip.

11. **ICA/BSS on two channels.** Benefit: low; it is under-determined and would turn a measurement into an estimate. Skip, or keep only as an offline comparison clearly labelled "estimated".

- **Expected outcome (inference).** Steps 1–4 target within-window timing stability of about 100 ns and ratio tracking at about −95 dB. Together they should move rejection from −78 dB (simulation) towards −90 to −100 dB. The real-world limit will then probably be:
  - frequency dependence and fast variation of k₁/k₂ (posture, arm movement near the body);
  - saturation from large body-potential excursions;
  - the unknown small absolute scale k₁, which reduces the ECG at the ADC to perhaps tens of µV.

  Each of these must be measured; none could be sourced.

### Gaps
- No experimental or published data on the achievable rejection of non-stationary common mode (motion, static) for two floating wrist devices. This is the main unknown for 24/7 use.
- ISO122 CMR figure and DW3000 power consumption not verified in this session.
- ESP32-S3 MCPWM capture timer clock and resolution not verified against ESP-IDF docs in this session.
