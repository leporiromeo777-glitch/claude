# State of the art: ECG from two or more physically separate, wirelessly connected electrode modules (no wire between them)

> **Research method and limits (read first).** Web *fetching* was blocked in this session. mdpi.com, www2.mdpi.com, scitepress.org, pubmed.ncbi.nlm.nih.gov and isn.ucsd.edu all failed DNS resolution (they are not in the session's allowed domains), and Firecrawl was out of credits. All facts below therefore come from **search-engine extracts** of the cited pages, not from reading the full texts. Numbers marked "(search extract)" should be checked against the full paper before they appear in a final report. To read the full Jung et al. 2021 and Marcucci/Vizziello 2026 papers, mdpi.com must be added to the session's network allowlist. Terminology: **"measured"** means a lead obtained as a real potential difference. **"Synthesized/derived"** means leads computed with a linear transform from other measured leads. **"Estimated (ML)"** means leads produced by a learned model.

---

## 1. Jung et al. 2021 (Electronics, MDPI): what exactly was built and how well it worked

### Takeaway
Jung et al. built two wrist modules on a Cypress PSoC 4 BLE chip with an integrated 12-bit ADC and op-amp. A "main" module (left wrist) received the "sub" module's (right wrist) samples over BLE and computed the difference. Sync was a per-sample flag/interrupt handshake. Validation was a qualitative comparison with a commercial kit on **one subject**, and reviewers called the idea not novel. No published correlation, SNR or R-peak-error numbers could be found, and no follow-up by the same group was found.

### Cited Findings
- Bibliographic: "Development of Wearable Wireless Electrocardiogram Detection System using Bluetooth Low Energy", *Electronics* 2021, 10(5), 608, published 5 March 2021, DOI 10.3390/electronics10050608. — [MDPI](https://www.mdpi.com/2079-9292/10/5/608); [DOI](https://doi.org/10.3390/electronics10050608); [ResearchGate](https://www.researchgate.net/publication/349855878_Development_of_Wearable_Wireless_Electrocardiogram_Detection_System_using_Bluetooth_Low_Energy)
- Architecture: two wearable modules, one per wrist. The sub-module (slave) measures the potential of the **right** wrist. The main module (master) measures the **left** wrist, compares its signal with the one sent by the sub-module, and then transmits the final result. "The sub-module and main module simultaneously measured the potential difference between each wrist, and both results were combined and calculated in the main module." — [MDPI](https://www.mdpi.com/2079-9292/10/5/608) (search extract)
- Hardware: the stated aim was miniaturization "without using separate integrated circuit chips, such as communication modules, analog-to-digital converters, or operation amplifiers". The MCU is a **Cypress CY8C4247LQI-BL493** (PSoC 4 BLE), which integrates the ADC, an op-amp and BLE. The specification table lists a **12-bit ADC**. — [MDPI](https://www.mdpi.com/2079-9292/10/5/608); [DOI page](https://doi.org/10.3390/electronics10050608) (search extract)
- Synchronization: "The main and sub-modules were synchronized using wireless communication". Delays and interrupts are used, and the operation is performed only when both received values are valid. The main module sends a **flag signal to the sub-module in every sampling period** ("Step 3"). Sub-module samples travel as a **6-byte BLE packet**. No sync-accuracy figure (ms/µs) appeared in any extract. — [MDPI](https://www.mdpi.com/2079-9292/10/5/608) (search extract)
- Reference/ground: the extracts mention a right-leg-drive (RLD) and an RA/LA configuration, and a setup "measuring wrist bio-signals using two amplifiers". It could not be determined whether each module had its own second (reference/RLD) electrode or used only one electrode against its internal ground. — [DOI page](https://doi.org/10.3390/electronics10050608) (search extract, ambiguous)
- Validation: the system was compared with a commercial device, the **"Bino-Kit"**, using "a Lead-I waveform using three electrodes" (i.e., the reference recording was a conventional three-electrode lead I). A **notch filter** was implemented in the PC monitoring program. The values were displayed simultaneously as a graph. — [MDPI](https://www.mdpi.com/2079-9292/10/5/608) (search extract)
- Peer-review record: one reviewer asked why testing on **only one subject** is sufficient, and another noted that this kind of system "is not novel". — [MDPI review report](https://www.mdpi.com/2079-9292/10/5/608/review_report) (search extract)

### Inferences
- The flag-per-sample handshake over a BLE connection can at best align samples to the BLE connection-event timing. Published BLE application-layer sync reaches tens to hundreds of µs (see Section 4), so Jung's design was almost certainly sync-limited for any subtraction of large common-mode (50 Hz) components. They used a PC notch filter, which suggests residual mains interference was present.
- With a 12-bit SAR ADC and no dedicated instrumentation amplifier, the input-referred resolution is coarse compared with the ADS1292R (24-bit). On the ADC side, the person's hardware is far more capable than Jung's.
- Because no quantitative validation was published (one subject, qualitative comparison), **Jung 2021 is not evidence that the one-electrode-per-wrist, no-common-reference principle works**. It shows only that a waveform resembling lead I was displayed in one session.

### Gaps
- Exact electrode count per module, the reference electrode of each module, sampling rate, sync accuracy, and any numerical comparison (correlation, SNR, R-peak error) could not be retrieved, because the MDPI full text was unreachable.
- No follow-up publication by the same group on two-module wrist ECG was found.
- Author list and affiliations were not confirmed by the extracts.

---

## 2. Other research on cable-less / wireless-electrode / distributed ECG: how the common reference and sync were obtained, and how well it worked

### Takeaway
Every peer-reviewed wire-free multi-node ECG found gives **each node at least two body contacts**: a sensing electrode plus a local reference/"common" electrode, or a close bipolar pair. The one exception uses a shared conductive sheet, which is itself a conductor between nodes. Such systems measure **local bipolar potentials**. They work well on the chest and fail or degrade on the wrists. The most directly comparable recent paper (Marcucci/Vizziello, *Sensors* 2026) reports that the ECG was **not reliably detectable when both units were on the wrists**. No peer-reviewed paper was found that validates a true wrist-to-wrist lead I from two galvanically separate units with one electrode each.

### Cited Findings

**A. Marcucci, Baldi, Grassi, Magenes, Vizziello, "Dual-Unit ECG Acquisition System Without Shared Ground: Design and Implementation", *Sensors* 26(19):6039, 23 Sept 2026 (the closest match)**
- Architecture: "two electrically independent acquisition units and a receiving unit, enabling differential ECG reconstruction without a shared ground reference". Each unit has its own battery and ground (GND1, GND2) and sends its potential through isolation/modulation stages. The receiver demodulates and **differences** the two signals. — [DOI](https://doi.org/10.3390/s26196039); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13667592/); [PubMed](https://pubmed.ncbi.nlm.nih.gov/42884239/)
- Electrodes: Unit 1 = electrodes **E1 + COM1**; Unit 2 = **E2 + COM2**. Each unit has its own sensing electrode **and its own common/reference electrode**. The target use case is Unit 1 on the chest and Unit 2 on the wrist. — [MDPI](https://www.mdpi.com/1424-8220/26/19/6039) (search extract)
- Implementation: a breadboard prototype with two analog front-end boards and one receiver board. It works **in the analog domain, without clock synchronization** between the two paths. ISO122 isolation amplifiers were used to emulate the wireless link. A wireless test used separate ADALM2000 platforms. — [DOI](https://doi.org/10.3390/s26196039); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13667592/) (search extracts)
- Numbers: simulated with MIT-BIH data, conventional AM gave SNR ≈ **20.47 dB** and DSB-SC ≈ **28.92 dB** (the DSB-SC figure assumes perfectly synchronized carriers). Experimental reconstruction gave SNR "up to **19.7 dB**" (isolation-amplifier link) and "up to **13.5 dB**" with the ADALM2000 wireless link. — [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13667592/); [PubMed](https://pubmed.ncbi.nlm.nih.gov/42884239/) (search extracts; 19.7 dB and 13.5 dB came from secondary summaries and need confirming)
- Placement results: the ECG was **clearly detectable with both pairs on the chest**. It was **still identifiable but with reduced amplitude** with one pair on the chest and one on the wrist. It was **not reliably detectable with both pairs on the wrists**: "the differential signal is substantially attenuated because of the greater distance from the heart and less favorable lead alignment". — [MDPI](https://www.mdpi.com/1424-8220/26/19/6039); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13667592/) (search extracts)
- Open data: a "Dual-Transmitter ECG Dataset" from the same author contains recordings for the three configurations (chest–chest, chest–wrist, wrist–wrist) sampled at **1 kHz**. — [Zenodo](https://zenodo.org/records/19253148)

**B. Hsieh, Luo, Ye, Tai: two-electrode-pair ECG with no common ground (Rev. Sci. Instrum. 90, 114703, 2019) and its wireless version (J. Instrum. 15 P08011, 2020)**
- 2019: the right-leg reference electrode is replaced by "common electrodes". "The power supply and the ground of the amplifier supplying the two electrode pairs are not connected and independent". Each pair feeds an isolation amplifier, and both feed an instrumentation amplifier. — [AIP](https://pubs.aip.org/aip/rsi/article/90/11/114703/602939/Two-electrode-pair-electrocardiogram-with-no); [PubMed](https://pubmed.ncbi.nlm.nih.gov/31779454/)
- 2020 wireless version: **two analog AM transceivers on different carrier frequencies**, two front-end amplifiers and one difference amplifier. "Lead I is clear with an acceptable signal-to-noise ratio", while for leads II and III **only the QRS complexes were detectable**. — [IOPscience](https://iopscience.iop.org/article/10.1088/1748-0221/15/08/P08011) (search extract; exact SNR not retrieved)

**C. Chi & Cauwenberghs (UCSD), wireless non-contact EEG/ECG electrodes for body sensor networks (BSN 2010; 2009 precursor). Contrast: not wire-free**
- "The sensor network utilizes a **single conductive sheet** to establish a common body wide reference line, eliminating the need for an explicit signal ground connection". The sheet is driven to the **average potential** of the sensors. The electrodes digitize locally but are connected along a **wired serial daisy chain** to a base unit, which then uses Bluetooth. The authors report no significant 50/60 Hz interference even with mismatched electrodes. — [ResearchGate](https://www.researchgate.net/publication/261340711_Wireless_Non-contact_EEGECG_Electrodes_for_Body_Sensor_Networks); [UCSD PDF](https://isn.ucsd.edu/pub/papers/bsn10.pdf); [IEEE 2009](https://ieeexplore.ieee.org/abstract/document/5226885/)
- In a related design, the common-mode signal drives an inverting amplifier with gain −100 ("an additional 40 dB of CMRR") whose output reaches the body through one adhesive electrode. — [UCSD EMBC09 PDF](https://isn.ucsd.edu/pub/papers/embc09_eeg.pdf) (search extract)

**D. Trobec et al. (Jožef Stefan Institute): wireless bipolar body electrodes and the commercial "Savvy" sensor. Leads beyond the measured ones are SYNTHESIZED**
- A wireless electrode "enables the measurement and transmission of only **local potential differences**, i.e. bipolar measurements, from **two closely placed skin electrodes**". Several of them form a body wireless sensor network with no wires. — [IJS PDF](https://e6.ijs.si/ParallelAndDistributedSystems/publications/24909607.pdf)
- Signals "sampled with local frequencies of different electrodes are synchronized to a global clock". A 12-channel ECG was synthesized from three such electrodes. — [WONS 2010 record](https://bvbvf1.bib-bvb.de/vufind/PrimoRecord/cdi_ieee_primary_5437118)
- 12-lead synthesis from three differential leads of proximal pairs: median correlation **> 0.954 for all 12 leads**. Three bipolar leads, each from electrodes **5 cm apart**, are reported to suffice. — [IJS PDF](https://e6.ijs.si/ParallelAndDistributedSystems/publications/24909607.pdf); [CROSBI](https://www.bib.irb.hr/557460)
- Savvy is certified as a class IIa medical device. It uses an internal clock and a **10-bit** ADC. — [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7146736)
- Figueiredo & Mendes built a three-node wireless prototype with TDMA polling by a coordinator. They flagged transmission reliability and inter-node synchronization as challenges, and stated that the impact of the wireless link on synthesis performance was **not analysed**. — [SciTePress](https://scitepress.org/Papers/2012/37712/pdf/index.html)

**E. UBC W3ECG wireless three-pad ECG (Cao, Li, Leung et al., ~2010–2012). Synthesized 12-lead**
- Challenges: latency and throughput for three pads, pad placement, and alignment of the sampling clocks across pads with **periodic re-synchronization**. — [scispace PDF](https://scispace.com/pdf/design-and-evaluation-of-a-novel-wireless-three-pad-ecg-1dd9th9fa8.pdf); [UBC BodyNets](https://people.ece.ubc.ca/~leos/pdf/ref/bodynet2k10.pdf)
- Results: **9 of 12** synthesized leads had cross-correlation > 0.75 against directly recorded leads. Placement was comparable to EASI. It was evaluated on 4 patients from an online database. — [IEEE](https://ieeexplore.ieee.org/document/6157410/)
- A related patent describes a master node that sends periodic sync signals so that samples of three ECG nodes fall within about **1–2 ms** of each other. — [US12053302](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/12053302)

**F. 3-node UWB-synchronized lead-wire-free 12-lead ECG (Measurement, 2026). Derived 12-lead**
- The standard 12-lead is derived from three wirelessly synchronized nodes, with **UWB-based synchronization and inter-node error < 10 µs**. — [ScienceDirect](https://www.sciencedirect.com/science/article/abs/pii/S0263224126017537) (abstract only)

**G. KU Leuven (Bertrand group): galvanically separated wireless EEG nodes (the closest analogue in EEG)**
- EEG-Linx: modular nodes with up to 4 channels each. **The DRL electrode was removed** and within-node spacing was reduced to **3 cm**. Each node has its own clock, and data are aligned using one node as the time reference. — [bioRxiv 2025](https://www.biorxiv.org/content/10.1101/2025.01.26.634908v1)
- "Synchronized EEG with two galvanically-separated miniature wireless behind-the-ear EEG sensors" (EMBC 2025): nodes of 2 × 3 cm, each with a 4-channel amplifier and its own radio, and a USB dongle. A **PTP-like protocol** compensates clock drift by estimating link latency and adjusting timestamps. — [bioRxiv](https://www.biorxiv.org/content/10.1101/2025.03.15.643275v1)
- Two-node attention decoding (2026): each node has 5 pre-gelled electrodes **including a local reference**. "Sample-wise wireless synchronization" allows joint 8-channel processing. — [bioRxiv 2026](https://www.biorxiv.org/content/10.64898/2026.02.17.706305v3)

**H. Purdue (Shreyas Sen): electro-quasistatic human-body communication (EQS-HBC) for biopotentials**
- ECG sent *through the body* correlated **> 96%** with the same data sent over Bluetooth, at very low power. The interaction between right-leg-drive and HBC was studied. — [Purdue thesis](https://hammer.purdue.edu/articles/thesis/Electro_-_Quasistatic_Body_Communication_for_Biopotential_Applications/14119697/1)
- HBC transmission did not corrupt the ECG measured by a custom single-lead node. — [bioRxiv](https://www.biorxiv.org/content/10.1101/2022.06.13.495999v3.full.pdf)
- A distributed "Internet-of-Bodies" vision with nodes interconnected through the body via EQS signals. — [DAC'24 paper](https://engineering.purdue.edu/~shreyas/SparcLab/static/pdfs/c/Datta_DAC.pdf)

**I. Sussex electric potential sensors (Harland, Clark, Prance, 2003). Contrast: wired**
- An ambulatory ECG from **wristwatch-style non-contact electric potential sensors on each wrist**, with **lead I derived from the difference** of the two wrist sensors. No resistive skin contact was used, and a feature attributed to His-bundle depolarization was resolved. — [IOPscience](https://iopscience.iop.org/article/10.1088/0957-0233/14/7/305); [US8923956](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/8923956)
- The same sensors recorded body signals **up to 40 cm** off-body, and ECG at **1 m**. They work by sensing displacement current. — [Sussex](https://www.sussex.ac.uk/research/documents/rcs-prance.pdf); [Sussex eprint](https://sro.sussex.ac.uk/id/eprint/31183/)

**J. Single-arm / same-limb amplitude (relevant to the person's negative tests)**
- Upper-arm ECG amplitude is "in the **µV range** and decreases as the distance from the heart increases", and stays roughly similar down to the elbow. — [TU/e](https://pure.tue.nl/ws/files/374828555/A_Wearable_Single-Arm_Electrocardiograph_System_Design_and_Experimental_Evaluation.pdf)
- Single-arm devices amplify potentials "usually less than **0.1 mV**" between two upper-arm electrodes. — [MDPI Sensors 23(13):5818](https://www.mdpi.com/1424-8220/23/13/5818)
- On the chest, bipolar QRS amplitude correlates with electrode spacing (r = 0.78). — [PubMed 24857184](https://pubmed.ncbi.nlm.nih.gov/24857184/)

**K. Smartwatch "multi-lead" (contrast: sequential, not simultaneous)**
- Smartwatches "cannot record the electrical activity of the heart simultaneously". 12-lead sets are built from **sequential** recordings aligned by RR-interval resampling, and the smartwatch signal is "only an approximation of conventional lead I". — [JMIR Cardio 2026 / PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13739267)
- A watch moved sequentially to different positions gave Einthoven I–III similar to the standard ECG. — [PMC 2020](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7571061/)

**L. ML-reconstruction work: ESTIMATED, not measured**
- Example: 12-lead reconstructed from 3 leads with a variational autoencoder. This is **estimated**, outside the scope of measured ECG. — [arXiv 2510.11442](https://arxiv.org/pdf/2510.11442)

### Inferences
- **Algebra of the "dual-unit" approach.** Each unit measures V_i = E_i − COM_i, and the receiver forms V_1 − V_2 = (E_1 − E_2) − (COM_1 − COM_2). This equals a true far-field lead only if COM_1 and COM_2 sit at about the same body potential. If each unit's COM is next to its E (same wrist), V_i is a short local bipolar on the wrist. That is µV-scale per Section J and the person's own 4 cm same-wrist test, and their difference is not lead I. This matches Marcucci/Vizziello's "both on wrists: not reliably detectable" and "chest + wrist: reduced amplitude" (the chest pair carries most of the signal).
- **The person's architecture differs from every validated system.** Each bracelet has **one** electrode measured against the ADS1292R's internal mid-supply, which is floating and has no galvanic body contact. In this case the only "return path" is capacitive: from the bracelet's electronics to the wrist it sits on, and to the environment/earth. The measured voltage is then roughly the wrist potential relative to the environment, scaled by a capacitive-divider factor. That factor is ≈ C_env / (C_env + C_wrist + input admittance), it depends on frequency, and it changes with posture and nearby objects. In principle this is the same physical quantity the Sussex electric potential sensors measure (body potential relative to the surroundings). It explains why 50 Hz dominates each stream and why a per-window complex scaling factor is needed. No published wire-free two-device system was found that uses this principle with contact electrodes, so the person's experiment would be novel rather than a replication.
- **The 50 Hz complex-ratio method has a conceptual precedent** in adaptive impedance balancing, where the extracted power-line amplitude is used as a calibration signal (Section 4). The capacitive divider is frequency-dependent, though: the input impedance is partly resistive, so the corner frequency of each bracelet's transfer function can differ. The gain/phase ratio measured at 50 Hz may then **not** equal the ratio at 1–40 Hz, where the ECG energy lies. Leaked low-frequency common mode (motion, triboelectric charge) would then appear as baseline wander and artifacts in the reconstructed lead.
- **Chest placement helps strongly.** If the person could accept one module on the chest (sternum or left chest) instead of the right wrist, the literature (Marcucci/Vizziello) suggests a detectable signal, though still with local-reference electrodes.
- **For the person's hardware (feasibility).** The ADS1292R can easily resolve 700 µV QRS. The bottleneck is not ADC resolution but (a) the absence of a common reference, (b) common-mode-to-differential conversion by gain/phase mismatch, and (c) timing (Section 4). The Zenodo dual-transmitter dataset (1 kHz, three placements) could be used to test the PC-side alignment/subtraction pipeline offline before more hardware work.

### Gaps
- No peer-reviewed paper was found that measured **wrist-to-wrist lead I from two galvanically separate modules with one contact electrode each**. Whether this is an untried idea or a published negative result is unknown.
- The placement of the common electrodes in the Hsieh/Tai 2020 wireless "Lead I is clear" experiment was not retrieved. This appears to conflict with Marcucci/Vizziello's wrist–wrist failure, but the conflict cannot be resolved without the full texts.
- No IMEC, KAIST, UCLA, TU Delft, ETH or Fraunhofer publication on **electrode-level wireless ECG with separate references** was found in the searches. Searches did not surface any, which does not prove none exist.
- Whether the Sussex 2003 wrist sensors shared a ground or amplifier wire is not confirmed (most likely wired). No wireless version was found.
- No published multi-node EQS-HBC system that uses the body channel to carry a **common reference or sync** was found.

---

## 3. Patents and industry attempts at two-device ECG without a connecting wire

### Takeaway
Patents openly name the **common-reference problem** as *the* main obstacle. Solutions are: (a) put back a wire (GE), (b) use self-contained "dipolar"/local-bipolar units (Segalowitz, Trobec-style), (c) give each band its own ground/RLD electrode and "fuse" the data (The Access Technologies "Leadless ECG monitor", the only two-wrist-band patent family found, with no validation data found), or (d) wirelessly synchronize physically isolated sensor assemblies with beacons (Freedom Cardio). No shipping product from Apple, Samsung, Philips, Medtronic, Biotricity, Movano or Oura measures ECG between two wire-free devices. Samsung explicitly keeps ECG on the watch only.

### Cited Findings
- **GE, US10588529B2 "ECG monitoring system and method"** (priority 2016-07-08, published 2020-03-17). The inventors recognized that "a major challenge to developing such a wireless ECG system is providing a **common reference point** for the measurement from each of the various wireless ECG electrodes". The claimed solution has each active electrode with a common connection port, and a **common connector (a wire) attached after placement** creates a comparator signal. This is a contrast: it re-introduces a wire. — [Google Patents](https://patents.google.com/patent/US10588529); [USPTO PDF](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/10588529)
- **Freedom Cardio LLC (inventors J. E. Ott, J. Barron), US20200037877A1 → US11172819B2 "Single point wireless biopotential monitoring systems and methods"** (application US16/179,474, published 6 Feb 2020). The independent claims start with **transmitting a synchronization beacon** from the monitoring system to several biopotential sensor assemblies over a wireless channel. Dependent claims of the granted patent (8 claims) cover assemblies **physically isolated from each other**. Its background states that conventional wireless ECG needs a common reference point, which **adds an electrode, reduces signal quality**, and is incompatible with defibrillators. — [US20200037877A1](https://patents.google.com/patent/US20200037877A1/en); [US11172819B2](https://patents.google.com/patent/US11172819B2/en)
- **The Access Technologies: "Leadless ECG monitor" family**: US10463302B1 (issued 5 Nov 2019), US10582868B1 "…via fusion of DSP and analog signal conditioning techniques" (priority 2019-03-08, published 2020-03-10), US10694966B1 "…via electrode switching" (CIP), and CA3132984C.
  - A primary and a secondary smart band, one per wrist. The secondary band acquires biopotential data from its wrist and **sends it wirelessly** to the primary band. — [CIPO CA3132984](https://www.ic.gc.ca/opic-cipo/cpd/eng/patent/3132984/summary.html); [CA3132984C](https://patents.google.com/patent/CA3132984C/en)
  - Each band has **three ECG strip electrodes** on its underside (dry, reusable), its own amplifier/conditioning, MCU, transceiver and battery. — [CIPO](https://www.ic.gc.ca/opic-cipo/cpd/eng/patent/3132984/summary.html)
  - A changeover switch converts each band's **third strip/reference electrode into either a ground or an RLD electrode**. — [US10694966B1](https://patents.google.com/patent/US10694966B1/en)
  - The primary band "processes biopotential data via digital and analog signal conditioning and fuses information to acquire high-fidelity ECG data as per **Einthoven's law** without the need for physically completing a circuit via leads". — [US10694966B1](https://patents.google.com/patent/US10694966B1); [US10582868B1](https://patents.google.com/patent/US10582868B1/); [US10463302B1](https://patents.google.com/patent/US10463302B1/en)
- **Segalowitz, US5307818A** (wireless ECG with "dipolar" electrode assemblies). It avoids running a wire from each limb electrode to a right-leg reference, and signals are measured against **different reference points without reconstructing a common reference signal**. — [Google Patents](https://patents.google.com/patent/US5307818A/en)
- **"Wireless electrode arrangement and method for patient monitoring via electrocardiography"** (US9101264; same title as US7979111). The use of a **common potential** removes contributions due to the lack of a common ground. Other systems drive the measuring electrodes to a common terminal ground potential instead of using a ground wire. — [US9101264 PDF](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/9101264); [US7979111](https://patents.google.com/patent/US7979111) (search extract; claim text not read)
- **US11564609, "Method, apparatus and computer program for synchronizing biopotential signals"**: aligns signals from capacitive electrodes by comparing them with reference signals stored in a database. — [USPTO PDF](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11564609) (search extract)
- **Programmable wireless electrode system, US6987965B2**: transceivers snapped onto conventional patch electrodes. — [Google Patents](https://patents.google.com/patent/US6987965B2/en)
- **WO2016199122A1 / US20160360986A1 "Wearable Device Electrocardiogram"**: a watch/ring/bracelet with an optional second identical device (e.g., worn while the other charges). Data are exchanged via the cloud, with **no cross-device ECG lead**. — [Google Patents](https://patents.google.com/patent/WO2016199122A1/en)
- **Apple, US 12,758,110** (reported Oct 2026): fuses **heart rate** from watch, earbuds, ring and other devices by reliability scoring. It is **not** a cross-device ECG. — [the5krunner](https://the5krunner.com/2026/10/17/apple-patent-merges-heart-rate-from-watch-and-earbuds/); [tech-insider](https://tech-insider.org/apple-patent-multi-wearable-sensor-fusion-health-2026/) (secondary reports)
- **Samsung**: ECG is a **watch-only** function in Samsung Health Monitor. When Galaxy Ring and Watch are worn together, the watch is primary, some ring sensors switch off, and the only documented link is data sync in Samsung Health. — [Samsung US](https://www.samsung.com/us/support/answer/ANS10003609); [Samsung ECG](https://www.samsung.com/bd/support/mobile-devices/measure-your-ecg-with-the-galaxy-watch-series/); [Android Authority](https://androidauthority.com/samsung-galaxy-watch-ring-together-3465514)
- Samsung ECG watch-clasp patent US9844340: the electrodes are in the band/clasp of **one** device. — [Justia](https://patents.justia.com/patent/9844340)

### Inferences
- The Access Technologies patent family is the closest industrial match to the person's concept. Even so, it gives **each band three electrodes, including a ground/RLD electrode**. It does not rely on one electrode against a floating internal reference. No peer-reviewed validation or product based on it was found.
- The person's receiver-broadcast sync-beacon scheme is conceptually similar to what Freedom Cardio claims, namely beacons to physically isolated sensor assemblies. This matters only if the work were ever commercialized. Not legal advice.
- The repeated patent language ("major challenge… common reference point"; "adds an electrode and reduces signal quality") confirms that the reference problem is the central, known obstacle, not an implementation detail.

### Gaps
- No patent or product from Philips, Medtronic, Biotricity, Movano, Oura or AliveCor describing ECG between two wire-free devices was found. Searches did not surface any, which does not prove none exist.
- Claim texts of the Access Technologies and Freedom Cardio patents were not read in full (fetch blocked). It is unknown how they handle reference mismatch or what sync accuracy they specify.
- No earbud + watch cross-device ECG patent was found. The "Finger-to-Ear ECG" work ([arXiv 2609.24530](https://arxiv.org/pdf/2609.24530)) is a single device touched by a finger, i.e., a contrast.

---

## 4. Synchronization accuracy and common-mode rejection: what was reported as necessary or achieved

### Takeaway
Reported inter-node sync spans **~1–2 ms** (W3ECG-type master beacons), **69 ± 71 µs to 477 ± 490 µs** (BLE application-layer, with 95th percentile < 1.8 ms), "sample-level" (PTP-like, KU Leuven EEG) and **< 10 µs** (UWB, 3-node 12-lead). The analog dual-unit system avoids clock sync entirely by transmitting analog and differencing in hardware. ms-level sync is adequate for aligning *ECG features*. It is **not** adequate for cancelling a large 50 Hz common mode by sample subtraction, which needs µs-level alignment. No paper reported a CMRR figure for a wire-free two-node ECG.

### Cited Findings
- BLE application-layer sync between two independent peripherals: **69 ± 71 µs** (TI platform) and **477 ± 490 µs** (Nordic platform). The 95th-percentile absolute error was **< 1.8 ms** on both, "appropriate for use by most ECG, EEG and EMG applications". — [Sensors 23(8):3954 / PMC](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10144216/)
- Comparison of two alignment methods: interpolation-based LIDA gave lower error than SDA at every test frequency (p = 10⁻⁵). Lowest mean errors were ≈ **0.19 ms** (LIDA) vs **0.38 ms** (SDA). An earlier SDA result was 69 ± 71 µs, with 90th/95th percentiles of 180/190 µs. — [Sensors 23:2465 / PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10007376/) (snippet-level; verify)
- UWB-synchronized 3-node 12-lead system: inter-node error **< 10 µs**. — [ScienceDirect](https://www.sciencedirect.com/science/article/abs/pii/S0263224126017537)
- Master-node periodic sync for three ECG nodes: samples aligned within **~1–2 ms**. — [US12053302](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/12053302)
- KU Leuven galvanically separated EEG nodes: a PTP-like protocol estimates link latency and adjusts timestamps for "sample-wise" synchronization. No µs figure was found in the extracts. — [bioRxiv](https://www.biorxiv.org/content/10.1101/2025.03.15.643275v1); [bioRxiv 2026](https://www.biorxiv.org/content/10.64898/2026.02.17.706305v3)
- Dual-unit analog system: works "without clock synchronization". Its DSB-SC result (28.9 dB SNR) assumed **perfectly synchronized carriers**, while AM (no carrier sync needed) gave 20.5 dB in simulation. — [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13667592/)
- ESP-NOW: Espressif provides an internal time-sync module (an initiator broadcasts time and responders adjust) but **publishes no accuracy figure**. — [Espressif docs](https://docs.espressif.com/projects/esp-now/en/latest/esp32/api-reference/time/espnow_time.html)
- ESP-NOW hobbyist FTSP estimate: about **40 µs** error between 1 Hz beacons (from crystal ppm × interval) and gateway TX jitter "typically < 100 µs". These are **theoretical, not measured**. — [Hackaday.io](https://hackaday.io/project/190427/log/217809)
- An ESP32-S3 TDMA component warns that its "jitter" metric (packet arrival vs slot) **must not be quoted as clock-sync precision**. — [Espressif component registry](https://components.espressif.com/components/yangcong-bit/esp-now-tdma/versions/1.6.0/readme)
- A forum report gives **8 ms delay with 4 ms jitter** between two ESP32-S3 boards at application level, i.e., not hardware-timestamped. — [esp32.com](https://esp32.com/viewtopic.php?p=141198)
- Common-mode / mains rejection without a reference electrode:
  - Matching is possible only if the amplifier common-mode impedances are continuously adjusted to track electrode-impedance changes. — [ResearchGate: Adaptive CM impedance balance](https://www.researchgate.net/publication/258847959_Increased_Power-line_Interference_Rejection_by_Adaptive_Common_Mode_Impedance_Balance)
  - "High-quality biopotential acquisition without a reference electrode: power-line interference reduction by adaptive impedance balancing in a mixed analog–digital design" measures the imbalance, uses it to set an adaptive gain, and includes an all-digital AGC that keeps the **extracted power-line amplitude constant**. This is a precedent for using the mains component as a calibration signal. — [ResearchGate](https://www.researchgate.net/publication/360361578_High-quality_biopotential_acquisition_without_a_reference_electrode_power-line_interference_reduction_by_adaptive_impedance_balancing_in_a_mixed_analog-digital_design)
  - Electrode-impedance imbalance is identified as the main cause of higher interference in two-electrode vs three-electrode amplifiers. — (search extract; same research line as above, attribution to verify)
  - Offline calibration handles only static mismatch, while continuous calibration also handles time-varying mismatch. — [IET CDS 2020](https://ietresearch.onlinelibrary.wiley.com/doi/full/10.1049/iet-cds.2019.0409)
  - Chi & Cauwenberghs: a shared sheet driven to the average potential gave no significant 50/60 Hz even with mismatched electrodes. An extra inverting stage gave +40 dB CMRR. — [ResearchGate](https://www.researchgate.net/publication/261340711_Wireless_Non-contact_EEGECG_Electrodes_for_Body_Sensor_Networks); [UCSD EMBC09](https://isn.ucsd.edu/pub/papers/embc09_eeg.pdf)

### Inferences (calculations from first principles; not taken from a source)
- **Timing error converts common mode into a differential residual.** For a common-mode sinusoid of amplitude A at frequency f, a time misalignment Δt leaves a residual of about 2π·f·A·Δt. At 50 Hz:
  - Δt = 2 ms (one sample at 500 SPS) leaves ≈ 63% of A;
  - Δt = 100 µs leaves ≈ 3.1% of A;
  - Δt = 10 µs leaves ≈ 0.31% of A.
  
  If each bracelet sees, for example, 10 mV of 50 Hz, then 10 µs of error leaves ≈ 31 µV and 100 µs leaves ≈ 310 µV, comparable to half the measured 700 µV QRS. Sample-level alignment at 500 SPS is therefore far from sufficient for time-domain cancellation. **Sub-sample (fractional-delay) interpolation and µs-class timestamps are required**, or the subtraction must lean entirely on the per-window complex fit.
- **The complex ratio can absorb a constant delay at 50 Hz only.** A delay is a phase that grows linearly with frequency. If the 50 Hz phase is applied as one complex scalar to the whole band, a delay-induced phase is mis-corrected at ECG frequencies and at the 100/150 Hz harmonics. The time offset should first be removed as a true (fractional) delay, using beacon timestamps, and only the residual gain/phase mismatch fitted at 50 Hz.
- **Clock drift.** Each ADS1292R runs from its own clock. Any ppm mismatch accumulates: 20 ppm ≈ 72 ms/hour and 50 ppm ≈ 180 ms/hour. For 24/7 recording, continuous drift estimation and resampling are needed, as in the PTP-like and LIDA approaches. The 100 ms beacon interval of the person's design gives plenty of points for that estimation if receive timestamps are taken in the radio ISR, not at application level (cf. the 8 ms / 4 ms forum figures).
- **What "CMRR" means here.** For two separately referenced streams, the effective CMRR is set by how well the two transfer functions match across 0.5–40 Hz, not by the ADS1292R's internal CMRR. A 1% residual mismatch on a common-mode swing of hundreds of mV (motion/electrostatics) would leave mV-level artifacts, larger than the QRS. The common-mode swing magnitude is not sourced; see Gaps.

### Gaps
- No **measured** ESP-NOW timestamp-sync accuracy from a rigorous source was found. Only theoretical estimates and application-level forum numbers exist.
- No reported CMRR (dB) for any wire-free two-node ECG was found.
- No measured magnitude of body common-mode voltage (50 Hz or motion-induced) relative to a floating wrist device was found in the searches.
- ADS1292R oscillator tolerance and input impedance were not checked in this round (datasheet values needed for the error budget).

---

## 5. Failure modes and negative results reported

### Takeaway
Reported failures cluster around three things: wrist-only placement giving too little differential signal, mismatch between separately referenced channels converting common mode and mains into the signal, and motion/triboelectric artifacts in floating systems. Timing and packet loss are a further, often unanalysed, issue. The person's own negative results (same wrist at 4 cm and biceps–triceps: no detectable ECG) agree with the literature.

### Cited Findings
- **Wrist–wrist with separate units fails.** Both pairs on the wrists: "not reliably detectable", because the signal is attenuated by distance from the heart and lead alignment. Chest + wrist gave reduced amplitude. — [MDPI Sensors 26(19):6039](https://www.mdpi.com/1424-8220/26/19/6039); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13667592/)
- **Low SNR even when it works.** The dual-unit system reported experimental SNR up to 19.7 dB (wired isolation link) and 13.5 dB (wireless link). — [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13667592/) (search extracts)
- **Only QRS survives on weaker leads.** In the wireless two-pair system, leads II and III showed only the QRS complexes. — [IOPscience](https://iopscience.iop.org/article/10.1088/1748-0221/15/08/P08011)
- **Limb/arm-local signals are µV-scale.** Upper-arm signals are in the µV range and fall with distance from the heart. Single-arm signals are typically < 0.1 mV. — [TU/e](https://pure.tue.nl/ws/files/374828555/A_Wearable_Single-Arm_Electrocardiograph_System_Design_and_Experimental_Evaluation.pdf); [MDPI](https://www.mdpi.com/1424-8220/23/13/5818)
- **Ground-free measurements are noisy.** A review notes that the main issue with ground-free measurement is noise. — [PMC7219345](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7219345/) (search extract)
- **Synthesis quality is not uniform.** W3ECG: only 9 of 12 synthesized leads had r > 0.75. — [IEEE](https://ieeexplore.ieee.org/document/6157410/)
- **Wireless effects were left unanalysed.** In a three-node prototype, the impact of the wireless link (packet loss, sync) on the synthesis was explicitly not analysed. — [SciTePress](https://scitepress.org/Papers/2012/37712/pdf/index.html)
- **Triboelectric / electrostatic artifacts.** Rubbing between electrodes and clothing generates static charge, and "common mode electrostatic charge on the subject" is a problem. Changing electrode–body capacitance drives current through body, electrodes and earth, producing "a sizable common mode interference signal". The effect is worse in dry air. Mitigations include material choice, a discharge path, and DRL for high CMRR. — [US9037221](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/9037221); [Analog Devices](https://www.analog.com/en/technical-articles/common-mode-rejection.html)
- **Coupling variation causes CM gain errors** in capacitive/floating electrodes, which is why designs add active shielding and in-electrode CM rejection. — [UCSD BSN10](https://isn.ucsd.edu/pub/papers/bsn10.pdf); [ResearchGate](https://www.researchgate.net/publication/40451078_Micropower_Non-contact_EEG_Electrode_with_Active_Common-Mode_Noise_Suppression_and_Input_Capacitance_Cancellation) (search extracts)
- **Weak evidence base for the original inspiration.** Jung 2021 was tested on one subject, and a reviewer judged it not novel. — [MDPI review report](https://www.mdpi.com/2079-9292/10/5/608/review_report)
- **Smartwatch "lead I" is only an approximation**, and smartwatches cannot record several leads simultaneously. — [PMC13739267](https://pmc.ncbi.nlm.nih.gov/articles/PMC13739267)

### Inferences
- The person's measurements (wired wrist-to-wrist QRS ≈ 700 µV; nothing at 4 cm on the same wrist or biceps–triceps) match the literature exactly. **Lead I exists only between the two arms, and any local pair on one limb sees almost nothing.** Without a wire, the two bracelets can share only the **environment-referenced** (capacitive) potential, so the method lives or dies by how well the two capacitive transfer functions can be matched over time.
- The most likely failure modes for the planned ESP-NOW system, in order:
  1. Common-mode leakage from mismatched, time-varying capacitive coupling. This is worst during arm movement, near grounded objects and in dry air, and is 24/7-relevant.
  2. Frequency-dependent mismatch not captured by a single 50 Hz complex ratio, producing baseline wander.
  3. Sub-sample timing error and drift, leaving 50 Hz and harmonic residuals.
  4. Packet loss creating gaps that break the per-window fit.
  5. Low-mains environments (outdoors, battery-only surroundings), where the 50 Hz calibration tone itself becomes too weak to estimate the ratio reliably.
- A pragmatic test plan consistent with the literature:
  - (a) First validate offline with simultaneous wired lead I as ground truth: one bracelet's input also cabled to a third ADS1292R channel or to a reference recorder. Report correlation, R-peak timing error and SNR, the metrics missing from Jung 2021.
  - (b) Try the Zenodo dual-transmitter dataset to test the alignment pipeline.
  - (c) As a fallback, test chest + wrist placement, which the 2026 paper found workable.

### Gaps
- No published long-term (24/7) evaluation of any wire-free two-module ECG was found. All results are short bench or session recordings.
- No study was found that quantifies how capacitive coupling of a wrist device to the environment varies with posture or activity.
- No reported negative results from industry (e.g., why Samsung or Apple did not pursue cross-device ECG) were found.
