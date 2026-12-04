# Tacky / medical silicone adhesives and hybrid "metal electrode + reusable silicone rim" designs for a glue-free DIY chest ECG patch

Research date: 2026-12-04. Labels used: **[lab]** = peer-reviewed or academic measurement; **[mfr]** = manufacturer claim or manufacturer-run study; **[retail]** = retailer or brand marketing; **[clinical]** = hospital/clinical leaflet or clinical study; **[snippet]** = seen only in a search-engine summary, page not opened. Years are given for older findings.

---

## 1. The ECG Necklace silicone rim (Xue et al., CHI 2025) and other "Ecoflex + oil/lotion/Slacker" tacky silicone recipes

### Takeaway
The ECG Necklace recipe is fully described only qualitatively: Ecoflex 00-10 base + curing agent + "simple body lotion" at 1:1:1. The paper reports "slightly adhesive", but gives no peel or tack number, no lotion brand, no reuse or cleaning data and no night or hairy-chest test. The closest quantified analogue is Smooth-On Ecoflex GEL used as a skin adhesive: peel 3.70 N/m on the forearm, about one-tenth to one-fifteenth of tattoo paper or double-sided tape, with no loss over 10 re-applications [lab, 2023]. Smooth-On's official way to make Ecoflex/Dragon Skin tacky is the Slacker additive. Smooth-On rates tack only qualitatively, and says Slacker should not be used with Ecoflex 00-10 or Ecoflex GEL.

### Cited Findings
**ECG Necklace electrode and rim (all [lab], CHI 2025)**
- Electrode: silver-coated flexible PCB, 15 mm diameter, 0.1 mm thick, laser-cut "swirl pattern" so it conforms to the skin. The lead wire is soldered on the back, with vias, "to avoid causing air gap" — [Xue et al., ECG Necklace, CHI 2025](https://ubicomplab.cs.washington.edu/pdfs/ecg_necklace.pdf)
- Exact recipe wording: "The silicone layer is produced using Smooth-On EcoFlex 00-10 … Inspired by silicone scar patch and silicone wrinkle patch, we mixed the silicone base liquid, its curing agent, and simple body lotion in a 1:1:1 ratio. By curing it at room temperature, a highly flexible and stretchable silicone rubber is formed. The addition of lotion makes the silicone patch slightly adhesive without the need for glue." The lotion brand or type, the rim thickness, the rim outer diameter and the mould method are not reported — [Xue et al. 2025](https://ubicomplab.cs.washington.edu/pdfs/ecg_necklace.pdf)
- The silicone is described as a "film layer as its substrate": it holds the electrode and creates "a moisturizing micro-environment" that traps transepidermal water and sweat, so sweat acts as the gel. Electrodes are "placed under the collarbone, with a thin piece of silicone to hold it onto the skin" — [Xue et al. 2025](https://ubicomplab.cs.washington.edu/pdfs/ecg_necklace.pdf)
- Weights: whole necklace about 5 g (pendant with battery 4 g, "the two silicone-covered electrodes weighing 1 gram"), 7 g with the 3D-printed decorative cover. The pendant's weight "applies a gentle and comfortable pressure" — [Xue et al. 2025](https://ubicomplab.cs.washington.edu/pdfs/ecg_necklace.pdf)
- Dry impedance (no added moisture): the 15, 20 and 25 mm electrodes were all below 50 kΩ at 10 Hz, but above a standard gel electrode. The 5 mm electrode measured 502 kΩ at 1 Hz, 58.7 kΩ at 10 Hz and 12 kΩ at 50 Hz. With about 2 µL of saline, the 15–25 mm electrodes matched gel electrodes; the 10 mm needed 3 µL. (Units for kΩ and µL are reconstructed from garbled PDF text.) — [Xue et al. 2025](https://ubicomplab.cs.washington.edu/pdfs/ecg_necklace.pdf)
- Sweat estimate in the paper: chest sweat about 105 g/m²/h at rest and 248 g/m²/h in exercise. For a 20 mm electrode this is about 0.55 mg/min, so about 6 min to make 3 µL "under ideal conditions" — [Xue et al. 2025](https://ubicomplab.cs.washington.edu/pdfs/ecg_necklace.pdf)
- Settling: in one 20-min example, SNR rose from 23 dB to 32 dB. The time to converge was 8–12 min for most participants. Converged SNR: 15 mm 28.88 ± 2.21 dB, 20 mm 29.67 ± 2.93 dB, 25 mm 29.63 ± 4.03 dB, against gel 29.47 ± 4.77 dB. 10 mm gave 22.10 ± 5.11 dB and 5 mm 17.10 ± 4.29 dB — [Xue et al. 2025](https://ubicomplab.cs.washington.edu/pdfs/ecg_necklace.pdf)
- Lab activities (12 people, 15 mm electrodes): valid ECG 87.96–92.65% for laptop, chat and phone use. Walking gave 58.7 ± 25.73% (range 18.36–95.05%). Shoulder movement "can alter skin-electrode contact" — [Xue et al. 2025](https://ubicomplab.cs.washington.edu/pdfs/ecg_necklace.pdf)
- In the wild (10 people, about 8 daytime hours): valid ECG 79.65 ± 18.3% against Polar H10 91.69 ± 5.6%. R-peak SNR was 21.23 ± 1.6 dB against 19.33 ± 2.6 dB. One participant had 26% (P9), and P2 dropped in the last two hours, "likely due to similar motion-induced detachment". The authors propose "adding a weighted pendant to the electrodes" — [Xue et al. 2025](https://ubicomplab.cs.washington.edu/pdfs/ecg_necklace.pdf)
- Skin and comfort: "Participants reported no discomfort from wearing the silicone electrodes, and none of them experienced any skin irritation" (electrode-size study). One user said: "Actually, the silicone stick-on tabs were very comfortable, it felt like a second skin." — [Xue et al. 2025](https://ubicomplab.cs.washington.edu/pdfs/ecg_necklace.pdf)
- Limitation stated by the authors: "Our study did not include participants with noticeable body hair". All tests were daytime; no sleep test. A full-text search of the paper found no reuse, cleaning, peel or tack data — [Xue et al. 2025](https://ubicomplab.cs.washington.edu/pdfs/ecg_necklace.pdf)

**Smooth-On materials (all [mfr])**
- Ecoflex 00-10: Shore 00-10, 1A:1B by weight or volume, pot life 30 min, cure 4 h, elongation 800%. "Ecoflex 00-10 cures with a 'tacky' surface." The product page shows no explicit skin-safe certification wording — [Smooth-On Ecoflex 00-10](https://www.smooth-on.com/products/ecoflex-00-10/)
- Ecoflex GEL: Shore 000-35, 1A:1B, pot life 15 min, demould about 2 h. Described as "very tacky when cured"; "In most cases, Ecoflex GEL should be encapsulated" (e.g., in a Dragon Skin FX-Pro skin). "Skin safe and is certified by an independent laboratory" (lab and standard not named) — [Smooth-On Ecoflex GEL](https://www.smooth-on.com/products/ecoflex-gel/)
- Slacker Tactile Mutator (technical bulletin, code 011524): a one-part fluid; "The amount of tackiness is in direct proportion to the amount of Slacker added". Pieces "will not exude silicone oil". Pre-mix Slacker with Part B, then add Part A, all by weight on a gram scale — [Slacker TB](https://www.smooth-on.com/tb/files/Slacker_Tactile_Mutator.pdf)
- Slacker chart (by weight, B + Slacker + A):
  - Dragon Skin 10: 100+100+100 → Shore 000-50, tack "Slight"; 100+200+100 → 000-7, "Very".
  - Dragon Skin FX-Pro: 100+50+100 → 00-20, "Slight"; 100+100+100 → 000-35, "Slight to Very"; 100+150+100 → 000-17, "Very".
  - Ecoflex 00-30: 100+50+100 → 000-40, "Slight to Very"; 100+100+100 → 000-20, "Very"; more Slacker "Not Recommended".
  - Ecoflex 00-20 and 00-50: up to 100+100+100 → "Slight to Very".
  - "Slacker should not be used with Ecoflex 00-10 or Ecoflex GEL."
  
  Tack is given only in words, with no N/cm value — [Slacker TB](https://www.smooth-on.com/tb/files/Slacker_Tactile_Mutator.pdf)
- Smooth-On does not present Slacker silicone as the skin adhesive: "Use Skin Tite or Dermatac to temporarily, but securely, adhere silicone appliances to the skin." It also advises a patch test on the back of the hand — [Slacker TB](https://www.smooth-on.com/tb/files/Slacker_Tactile_Mutator.pdf)

**Quantified tacky-silicone-on-skin data**
- Ecoflex GEL as the skin-adhesive layer of a strain sensor [lab, Nishikawa et al., Sensors 2023]:
  - Setup: 90° peel at 30 mm/min, inner forearm of one subject, rolled with a 1130 g roller, peeled after 1 min, 3 tests.
  - Ecoflex GEL peel strength 3.70 N/m (peel force 5.55 × 10⁻² N). Temporary-tattoo paper adhesive: 53.9 N/m. Substrate-less double-coated tape: 45.3 N/m.
  - 10 apply/peel cycles, with the gel wiped with ethanol and the skin with deionised water before each: "no decrease in adhesive strength".
  - Not tested: sweat, gel-layer thickness, skin irritation.
  
  — [Nishikawa et al. 2023, PMC9967902](https://pmc.ncbi.nlm.nih.gov/articles/PMC9967902/)
- Comparison from a 2023-era search result: a spray-on bandage gave 0.98 N adhesion force against 0.24 N for an Ecoflex "skin-like membrane" (test geometry unknown) [snippet] — [search result citing PMC10792606](https://pmc.ncbi.nlm.nih.gov/articles/PMC10792606)

### Inferences
- The necklace rim is a home-made, plasticised Ecoflex. Lotion, an oil-in-water emulsion, probably works like Slacker: a non-reactive diluent that softens the cured network and leaves a tacky surface. This is an inference; the paper gives no mechanism, and Smooth-On does not endorse lotion. Possible risks are not reported by anyone: lotion water or additives could inhibit platinum cure, and the fluid could weep out over time.
- The necklace electrodes weigh about 0.5 g each and are pressed by pendant weight. A 10–20 g chest pod is 20–40× heavier, so the necklace's "slightly adhesive" level of tack is very unlikely to hold a pod by itself (inference).
- The documented tack range spans more than 40×: Ecoflex GEL at 3.7 N/m, medical silicone gels at about 110–160 N/m on steel (section 3) and acrylic tapes at 45–210 N/m. A DIY Slacker/lotion silicone probably sits near the bottom of this range.
- A practical DIY recipe to test is Dragon Skin FX-Pro or Ecoflex 00-30 + Slacker at 100:100:100, as a thin skin-contact layer. It is officially supported; the 00-10 + lotion route is not.

### Gaps
- No peel or tack number exists for the necklace rim or for any Slacker-modified silicone on skin. No published Dragon Skin + Slacker peel test on skin was found.
- The lotion brand or type, rim dimensions and rim lifetime in the necklace are not reported. Authors could be contacted.
- No data were found on how many wash cycles an Ecoflex + lotion or Slacker layer survives, or whether the lotion leaches out.
- Smooth-On gives no reason why Slacker should not be used with Ecoflex 00-10 or GEL. Presumably they are already very soft or tacky, but this is not confirmed.

---

## 2. Silicone gel scar sheets (Cica-Care, Mepiform, ScarAway, generic) and silicone chest pads as wearable precedents

### Takeaway
Self-adhesive silicone scar sheets are designed for 12–24 h/day wear, with daily washing in mild soap and water and air drying. Manufacturers and clinics say a sheet lasts 3–7 days (Mepiform), 7–10 days (ScarAway) or 14–28 days (Cica-Care) before tack fails. Under 24 h occlusion, itching and maceration are the main problems: 13.3% in one trial, and much higher in a hot climate (2001). Overnight silicone chest-wrinkle pads, the closest "worn on the chest at night" analogue, claim 10–30 uses. No source shows a metal ECG electrode built into a scar sheet.

### Cited Findings
- Cica-Care (Smith+Nephew) [clinical]:
  - Wash the sheet at least daily in lukewarm water with mild soap. "Wash off any excess moisturiser as this will stop the gel from sticking." No creams, oils or gels under the sheet.
  - Replace about every 28 days.
  
  — [NHS Lancashire Teaching Hospitals leaflet](https://www.lancsteachinghospitals.nhs.uk/media/.leaflets/682de2b3d7dad5.45171484.pdf)
- Smith+Nephew [mfr]: replacement is needed when the sheet "begins to wear or cleaning is difficult", usually after 28 days. Other material gives 14–28 days, shorter over joints or "constant abrasion" [snippet]. Wear is 12 h/day, with 24 h/day optimal, starting from 4 h/day — [Smith+Nephew AU Cica-Care page](https://www.smith-nephew.com/en-AU/pharmacy/product-range/healthcare-in-the-home/cica-care); [Metro North OT Cica-Care leaflet](https://dev.metronorth.health.qld.gov.au/rbwh/wp-content/uploads/sites/2/2017/06/ot-scar-management-cica-care.pdf)
- Cica-Care [clinical]: pat dry and reapply to dry, cleansed skin — [CLWK Cica-Care resource](https://clwk.ca/get-resource/cica-care)
- Mepiform (Mölnlycke Safetac) [mfr, IFU 2005]:
  - Optimal wear is 24 h/day. Remove once a day to inspect and wash the skin, then reapply.
  - Change "every 3–7 days or when the adherent properties of the dressing are no longer sufficient".
  - Mölnlycke says Safetac "can be removed and reapplied without losing its adherent properties".
  
  — [Mepiform IFU](https://intecorporate.molnlycke.com/fr-ch/SysSiteAssets/master-and-local-markets/documents/master/wound-care-documents/dermatologyscar-mgmt--compression/mepiform-instructions-for-use.pdf); [Mölnlycke Mepiform page](https://corporate.molnlycke.com/products-solutions/mepiform)
- ScarAway [retail/mfr]:
  - Each sheet is "self-adhesive and water resistant, durable for up to 7-10 days". Wear at least 12 h/day, rising to as much as 23 h/day.
  - Wash the skin and both sides of the sheet daily with "a plain, basic soap and warm water". Air dry while showering, then reapply; discard after 7–10 days.
  
  — [Publix ScarAway listing](https://www.publix.com/pd/scaraway-clear-silicone-scar-sheets/RIO-PCI-598384); [CVS ScarAway kit](https://static-assets-reg.cvshealth.com/shop/scaraway-scar-treatment-kit-2-silicone-scar-sheets-and-100-silicone-scar-gel-0-35-oz-prodid-2480019). An older article claims up to 14 days — [TrendHunter](https://www.trendhunter.com/trends/silicone-scar-sheets) (conflicts with the 7–10 days on current packaging)
- Generic silicone-sheet instructions [mfr]: wear "8-10 hours at a time" on one area. Removal is needed "to allow the skin to breathe and decrease the risk of maceration" — [Silicone gel sheet instructions (BR General burn unit)](https://brgeneral.org/images/services/burn/Silicone-Gel-Sheets-Instructions.3).pdf)
- Adverse effects [clinical]:
  - Hot climate (Saudi Arabia, 25 patients, 2001): pruritus 80%, rash 28%, maceration 16%, skin breakdown 8%. Most resolved with breaks, more frequent washing of the sheet, better hygiene or a brand change — [PubMed 11451605](https://pubmed.ncbi.nlm.nih.gov/11451605/)
  - 24 h/day wear (Karagoz 2009, via a secondary summary): maceration and pruritus 13.3%. The same page also quotes 25% pruritus, so it is inconsistent; one patient's problem resolved on moving to 10 h/day — [acne.org summary](https://www.acne.org/treatment/topical-silicone-treatment/side-effects) [secondary]
- UK prices (December 2026, retrieved via search):
  - Cica-Care 15 × 12 cm: NHS dm+d indicative price "3134", presumably pence (≈ £31.34, undated) — [NHS dm+d](https://dmd-browser.nhsbsa.nhs.uk/amp/view/3100)
  - eBay UK listing for the same size: £17.49 — [eBay UK](https://www.ebay.co.uk/p/1705106577)
  - Cica-Care 12 × 6 cm: £24.35 — [Chemist Direct](https://chemistdirect.co.uk/cica-care-silicone-gel-sheet-12cm-x-6cm/prd-i23)
- Silicone chest ("décolleté") anti-wrinkle pads, worn overnight on the chest [retail, snippet]:
  - Booby Tape: "up to 30 uses", "20 - 30 uses" — [Beauty Brands](https://www.beautybrands.com/product/booby-tape-anti-wrinkle-silicone-chest-pad/27590.html); [Breakout Bras](https://www.breakoutbras.com/collections/ss20/products/booby-tape-anti-wrinkle-silicone-chest-pad)
  - Wrinkles Schminkles: pads "begin to lose their adhesiveness after 20-30 uses" (another FAQ: 10–30 uses), cleaned with a cleaning solution — [Adore Beauty](https://www.adorebeauty.com.au/wrinkles-schminkles/reviews.html)
  - One user review: around the third use the pad "would move during the night" — [Ulta review page](https://www.ulta.com/p/reusable-decollete-chest-wrinkle-patch-pimprod2056372?sku=2651297)
  - SiO ChestLift is marketed as comfortable to sleep in; no use count found — [Dermstore](https://dermstore.com/p/sio-beauty-chestlift-patch-1-pack/15082263)

### Inferences
- Scar sheets and chest pads show that soft-silicone gel adhesion on the chest overnight, with daily washing, is an established consumer routine. They also show the limits: days to about 4 weeks of life, sliding at night after a few uses for cheaper pads, and itch or maceration under continuous occlusion.
- A metal electrode could be placed in a punched hole in a scar sheet, the sheet acting as the "rim". Scar sheets are thin, often fabric-backed, with no rigid frame, so a 10–20 g pod would peel the sheet. The sheet would work only as a shear and anti-slip ring, or for very light electrodes connected by thin wire (inference).
- 24 h/day continuous wear on the same spot is where maceration and itch rise. Rotating sites or giving daily breaks (shower) matches what scar-care guidance already prescribes.

### Gaps
- No peel-strength numbers (N/cm) were found for Cica-Care, Mepiform or ScarAway sheets, and no independent count of reapplications before tack failure.
- No source shows any ECG electrode embedded in or framed by a scar sheet.
- Swiss and EU prices for Cica-Care or Mepiform were not retrieved.

---

## 3. Soft-silicone medical adhesives and tapes, consumer reusable silicone, and what a hobbyist can buy

### Takeaway
Industrial medical silicone gel adhesives are the best-documented "gentle and repositionable" class. Wacker SILPURAN measures about 110–160 N/m peel on steel (about 1.1–1.6 N/cm) and held foam dressings for 7 days at about 90% adhesion in a manufacturer study, including repositioning and daily showers. Wacker explicitly suggests a cleanable, reusable fixation element separate from the device. These raw gels (Wacker SILPURAN, Dow MG 7-98xx, Elkem Silbione) are sold to medical OEMs; no hobbyist retail channel was found. What a hobbyist can buy are Smooth-On's skin-safe platinum silicones: Skin Tite (about £34 in the UK), Ecoflex GEL, Ecoflex/Dragon Skin + Slacker. All have tack described only qualitatively. Medical silicone tapes (3M Kind Removal) are repositionable but labelled single-patient-use, with no public peel numbers found.

### Cited Findings
**Medical silicone gel adhesives (industrial raw materials)**
- Wacker SILPURAN brochure "Study regarding the wear time of wound dressings" [mfr]:
  - Peel on stainless steel: SILPURAN 2100 110 N/m, tack 54 N, penetration 205 (1/10 mm). SILPURAN 2114 140 N/m, tack 66 N.
  - Cell-stripping test: an acrylic adhesive at 210 N/m against SILPURAN 2122 at 160 N/m, with "no cell stripping" for the silicone.
  
  — [Wacker SILPURAN brochure 7933-EN](https://www.wacker.com/h/medias/7933-EN.pdf)
- Same brochure, wear study [mfr]:
  - Setup: perforated foam dressings 7.5 × 7.5 cm, silicone coating 150 g/m², on forearm, calf and lower back, observed up to 7 days. Participants had water contact (shower, bath, swimming, sweaty sport) on about 75–76% of days.
  - SILPURAN 2114: average adhesion level 90% after 7 days (forearm and calf). Forearm: 93% for 2114 against 80% for 2100.
  - The lower back detached faster because of waistbands and sports equipment.
  - Repositioned 2114 dressings showed no "significant deviation" in wear time. No or minimal residue in 100% of cases. 52% of removals painless, 97% "painless / little hurt".
  - "As soon as the wound environment is moist, adhesion with silicone adhesives is limited"; "Once water got into the foam layer of the dressing, adhesion became difficult".
  - The number of participants is not given in the text retrieved.
  
  — [Wacker 7933-EN](https://www.wacker.com/h/medias/7933-EN.pdf)
- Wacker product page [mfr]: SILPURAN gels keep their adhesion after a second removal. Wearables fixed with them "can be cleaned and reused", and Wacker recommends separating the fixation element from the device. SILPURAN 2114 and 2122 are the "strong" grades for longer wear — [Wacker medical silicone adhesives](https://www.wacker.com/cms/en-at/products/applications/health-baby-care/adhesives/medical-adhesives.html)
- A search summary reported SILPURAN 2130 (low-adhesion grade) at 1.8 N/2.5 cm with tack 55 N, against 2.7 N/2.5 cm for 2100. The 2100 figure is consistent with 110 N/m above [snippet, page not opened] — [Wacker medical adhesives](https://www.wacker.com/cms/en-at/products/applications/health-baby-care/adhesives/medical-adhesives.html)
- Elkem/Bluestar Silbione skin adhesives [mfr, snippet]: "may be washed and still retain outstanding tack properties when dried" and "may be repositioned for several applications" — [NS Medical Devices product page](https://www.nsmedicaldevices.com/products/skin__care__wound__management/)
- A 2017 study (abstract via Peeref) [lab, snippet]: Silbione RT Gel 4717 had "the highest peel strength" of three medical-grade silicone gels. It stayed highly sticky for 5 days in an ageing test, and the 4717 pad "was reusable in a one-week period" with washing. Numbers were not visible — [Peeref record](https://peeref.com/works/44179095)
- Dow MG 7-9850 (an adhesive PDMS) with 5 wt% CNT, used as a self-adhesive ECG electrode: 1.1 N/cm² normal adhesion on skin [lab, 2014] — [Lee et al., Sci Rep 2014](https://pmc.ncbi.nlm.nih.gov/articles/PMC4133715/) (details in section 4)

**Medical silicone tapes and wearable adhesives**
- 3M Kind Removal Silicone Tape (2770) [mfr]: listed as repositionable and tearable by hand; "adhesive level remains constant throughout wear time". Some rolls are labelled "Single Patient Use". No peel value was found in public listings — [3M India Kind Removal page](https://3mindia.in/3M/en_IN/p/d/b00042706); [3M Australia listing](https://3m.com.au/3M/en_AU/p/d/v000095346)
- 3M (now Solventum) 2480 Hi-Tack silicone tape for wearables [mfr, 2020]: "repositionable"; "up to a four-day wear time" in the press release (a trade article says 7 days, which conflicts) — [Solventum press release 2020](https://www.solventum.com/en-gb/home/our-company/newsroom/press-releases/2020-12-14-3ms-new-silicone-adhesive-helps-improve-lives-of-patients-using-wearable-medical-devices-needing-longer-wear/)
- A 2024 clinical study in healthy volunteers found silicone tapes less disruptive to the skin barrier than acrylate tapes, at the cost of lower adhesion [clinical, snippet] — [PubMed 38646282](https://www.pubmed.gov/38646282/)

**Consumer reusable silicone stuck to skin**
- Stick-on silicone bras [retail]: 10–30 uses, or 30–50 on a regional page of the same brand. Body oils, lotions and sweat degrade tack. Wash with mild unscented soap, air-dry adhesive side up, never towel-dry (lint sticks permanently) — [Honeylove](https://www.honeylove.com/answers/how-many-times-can-you-reuse-a-sticky-bra); [Coobie](https://shopcoobie.com/blogs/news/how-to-make-a-sticky-bra-sticky-again)
- Silicone chest-wrinkle pads: 10–30 uses (section 2).

**Hobbyist-available skin-safe silicones (Smooth-On) and prices**
- Skin Tite [mfr]:
  - Platinum silicone, 1A:1B, pot life 3 min, cures on skin in about 5 min. "Skin safe … certified by an independent laboratory", patch test advised.
  - Once cured it "stays tacky". Remove by peeling slowly, helped by baby oil or makeup remover.
  - A cast Skin Tite piece is "reusable", but reuse of the adhesive layer itself is not claimed.
  - Sizes: 4 oz, 8 oz, 2 lb trial, gallon.
  
  — [Smooth-On Skin Tite](https://www.smooth-on.com/products/skin-tite/)
- Skin Tite prices: UK £34.00 at Tilt Makeup (pack size not confirmed) — [Tilt Makeup](https://tiltmakeup.com/products/smooth-on-skin-tite). US 8 oz $42.19 — [Staples](https://www.staples.com/product_1720425). A 4 oz kit with Thi-Vex was seen at about $11.92 [snippet, retailer unclear] — [Smooth-On shop](https://shop.smooth-on.com/skin-tite)
- Ecoflex 00-10 trial unit (2 lb / 0.91 kg): $34.97 at the Smooth-On shop — [Smooth-On shop](https://shop.smooth-on.com/ecoflex-00-10). The EU distributor Formx lists Ecoflex 00-10, but only a bulk price (€1,130.07 for 36 kg) was seen — [Formx](https://www.formx.eu/p/product/ecoflex-0010/EF0010x). No UK £ price was found for a 00-10 trial kit.
- Smooth-On notes that its online shop is moving to Reynolds Advanced Materials, so listings may change [snippet] — [Smooth-On shop](https://shop.smooth-on.com/skin-tite)

### Inferences
- In tack, a hobbyist Slacker/Ecoflex GEL layer falls between "barely sticky" (Ecoflex GEL at 3.7 N/m on skin) and medical silicone gels (about 110–160 N/m on steel; skin values are usually lower). Using Skin Tite as a fresh adhesive each day would add a consumable and is not a reusable rim.
- Wacker's statements (adhesion kept after repositioning; separate, cleanable fixation element) are the strongest manufacturer support for a "washable silicone ring separate from the electronics" architecture. They come from a supplier marketing to OEMs, not from independent tests.
- Medical silicone tapes are single-use products. They fit as a cheap backup, not as a "nothing to rebuy" solution.

### Gaps
- No retail source was found where a hobbyist can buy raw two-part medical soft-skin silicone gel adhesive (SILPURAN 21xx, Dow MG 7-98xx, Silbione RT Gel 4717) in small quantities. Prices are unknown. These are typically sold to medical OEMs.
- No published peel values in N/cm were found for Mölnlycke Safetac or Mepitac, 3M Kind Removal 2770, or Leukoplast/Elastoplast silicone tapes.
- Silicone-based prosthetic adhesives beyond Skin Tite (e.g., Telesis, Factor II products) and their EU/Swiss availability were not researched within the time budget. Pros-Aide's chemistry was not verified.
- No reusable silicone adhesive covers for CGMs were found; the products located are single-use acrylic or silicone overpatches.

---

## 4. Hybrid designs: dry metal electrode held by a reusable silicone or gel ring (not hydrogel); ECG quality, impedance over time, motion; sweat and oils and tack recovery

### Takeaway
Only three documented examples were found:
1. The ECG Necklace: silver PCB electrode on a tacky Ecoflex + lotion film, helped by pendant weight. Valid ECG was 79.65% over 8 daytime hours, falling to 58.7% while walking.
2. A NimbleHeart patent (priority 2013, granted 2021) claiming a "fully reusable and removable annular self-adhesive part … comprises a silicone gel" around a spring-loaded dry steel sensor to constrain shear. No data are given.
3. Lee et al. 2014: the electrode itself is an adhesive silicone (Dow MG 7-9850) filled with CNT. It was worn 1 week on the chest, reattached 30 times, and recovered after cleaning.

No commercial ECG product using a reusable silicone-gel ring around a dry metal electrode was found. Sweat, moisture and skin debris reduce silicone tack; washing (soap and water, or alcohol wipe) restores it in the studies and manufacturer guides.

### Cited Findings
- ECG Necklace hybrid: see section 1. Key numbers are dry impedance below 50 kΩ at 10 Hz for 15–25 mm electrodes, SNR settling in 8–12 min to gel-like values, 58.7 ± 25.73% valid while walking, and 79.65 ± 18.3% valid over 8 h against Polar H10 91.69%. Detachment from motion is blamed for some losses — [Xue et al. 2025](https://ubicomplab.cs.washington.edu/pdfs/ecg_necklace.pdf)
- NimbleHeart patent US11033235B2, "Method and apparatus for motion artifact reduction in ECG harness" (priority 2013-06-19, granted 2021-06-15) [patent, no test data]:
  - Claim 1: "a fully reusable and removable annular self-adhesive part, with an inner diameter and an outer diameter". Its inner diameter matches the dry sensor, "constraining a shear force". Claim 2: the part "further comprises a silicone gel".
  - Normal force comes from a spring in the harness. Sensors are gold-plated stainless steel; brass or stainless are also mentioned. No cleaning or replacement procedure is described.
  
  — [Google Patents US11033235B2](https://patents.google.com/patent/US11033235B2/en)
- Self-adhesive conductive silicone electrode [lab, Lee et al., Sci Rep 2014]:
  - Material: Dow MG 7-9850 adhesive PDMS with 5 wt% multi-walled CNT, about 90 µm thick (patch 120 µm total).
  - Adhesion: 1.1 N/cm², recovering to 1.0 N/cm² after methanol cleaning (cleaned every 5 cycles; "the adhesion force gradually decreases"). Reattached 30 times without cleaning with no difference in ECG waveform.
  - Impedance at 40 Hz: about 241 kΩ, against 74.2 kΩ for Ag/AgCl gel and 1.5 MΩ for a dry electrode.
  - Motion artifact RMS on a 1–3 Hz shaker: 4.7–49.9 mV, against Ag/AgCl 2.0–61.4 mV and dry 7.7–222.9 mV.
  - "Fully waterproof"; worked underwater.
  - Worn 1 week on one subject's chest: "no itching or erythema". Shed dead skin lowered the ECG amplitude, which "was restored after a cleaning process".
  
  — [Lee et al. 2014, PMC4133715](https://pmc.ncbi.nlm.nih.gov/articles/PMC4133715/)
- Ecoflex GEL adhesive (strain sensor, not ECG): 10 re-applications with an ethanol wipe of the gel and a water wipe of the skin; no loss of peel strength [lab, 2023] — [Nishikawa et al. 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC9967902/)
- Silicone-based garment ECG sensors irritated 7% of subjects over 24 h, against 47% for Holter gel electrodes [lab, 2019] — [Steinberg et al. 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6468449/)
- Moisture and sweat reduce silicone adhesion:
  - Wacker: "As soon as the wound environment is moist, adhesion with silicone adhesives is limited" [mfr] — [Wacker 7933-EN](https://www.wacker.com/h/medias/7933-EN.pdf)
  - A DTU wound-care paper: "basic perspiration from the patient's skin can cause the dressing to lose its adhesive properties and eventually fall off", which motivated absorbent glycerol-silicone hybrids [lab, about 2020] — [DTU glycerol-silicone adhesive manuscript](https://backend.orbit.dtu.dk/ws/files/262412126/20200505_Track_changed_Glycerol_silicone_adhesives_with_excellent_fluid_handling_and_mechanical_properties_for_advanced_wound_care_applications.pdf)
- Oils and lotions: moisturiser "will stop the gel from sticking" (Cica-Care) [clinical] — [NHS Lancashire leaflet](https://www.lancsteachinghospitals.nhs.uk/media/.leaflets/682de2b3d7dad5.45171484.pdf). For consumer silicone, body oils, lotions and sweat build up on the adhesive, and grey colour or black specks mean embedded debris that washing will not remove [retail] — [Coobie](https://shopcoobie.com/blogs/news/how-to-make-a-sticky-bra-sticky-again)
- Restoring tack: wash with mild soap and lukewarm water and air dry (scar sheets, stick-on bras), or wipe with ethanol or methanol (lab studies). Silbione skin adhesives "may be washed and still retain outstanding tack properties when dried" [mfr, snippet] — [NS Medical Devices](https://www.nsmedicaldevices.com/products/skin__care__wound__management/); [Lee 2014](https://pmc.ncbi.nlm.nih.gov/articles/PMC4133715/); [Nishikawa 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC9967902/)

### Inferences
- The silicone does two jobs in the necklace design: retention, and an occlusive "sweat cup" that turns a dry electrode into a self-gelled one after about 10 min. A rim around a stainless or silver disc on the chest should give the same settling effect. The electrode should stay as flush with the silicone as possible, since the necklace authors avoided any air gap at the wire.
- The patent and the necklace's failure mode (motion detachment) point to the same rule: a silicone ring mainly resists shear and sliding, while normal force (weight, spring, light strap) keeps the metal pressed. Without normal force, a heavier pod is likely to lever the electrode off (inference).
- Lee 2014 shows that an alternative "electrode = tacky silicone" route exists, using conductive filler in an adhesive silicone, but it needs CNT and medical adhesive PDMS that hobbyists cannot easily source.
- Washing the ring daily is probably needed both to restore tack (sweat, sebum, skin cells) and for hygiene. Alcohol is used in labs; soap and water is the consumer and clinical standard. A ring made of Slacker or lotion silicone may lose its plasticiser to alcohol faster (untested).

### Gaps
- No study measured contact impedance over 24 h or several days for a dry metal electrode held by a silicone-gel ring.
- No quantitative data were found on tack loss per wear cycle from sebum or sweat for silicone gels, or on how fully washing restores it.
- No motion-artifact comparison was found between a silicone-ring dry electrode and the same electrode in a strap.
- The 2017 Silbione 4717 study (peel values, wash protocol) could not be opened.

---

## 5. Practical facts: adhesion needed for a 10–20 g pod, chest hair, occlusion and maceration with 24/7 silicone, washing routine, lifespan

### Takeaway
No source states the adhesion needed per gram of device. Rough physics suggests that a 10–20 g pod is within reach of medical-grade silicone gel over a few cm², but not of a "slightly tacky" DIY layer alone without support. Body hair is a documented failure point that no silicone study has tested. Continuous 24 h silicone occlusion causes itch and maceration in a minority of users, more in heat. Realistic lifespan before replacement is days to about 4 weeks for medical sheets, and 10–30 uses for consumer pads.

### Cited Findings
- Weight and adhesion: Wacker lists "the wear time and weight of the element to be attached to the skin" as design factors for tapes, but gives no rule [mfr] — [Wacker 7933-EN](https://www.wacker.com/h/medias/7933-EN.pdf). The ECG Necklace keeps electrodes at about 0.5 g each and the whole device at 5–7 g [lab] — [Xue et al. 2025](https://ubicomplab.cs.washington.edu/pdfs/ecg_necklace.pdf)
- Reference adhesion values for scaling:
  - Ecoflex GEL on skin: 3.70 N/m peel — [Nishikawa 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC9967902/)
  - SILPURAN 2100/2114/2122 on steel: 110/140/160 N/m peel — [Wacker 7933-EN](https://www.wacker.com/h/medias/7933-EN.pdf)
  - Adhesive PDMS + CNT on skin: 1.1 N/cm² normal adhesion — [Lee 2014](https://pmc.ncbi.nlm.nih.gov/articles/PMC4133715/)
- Chest hair:
  - "It is well-known that body hair can significantly degrade the quality of ECG signals, even with standard adhesive electrodes." The necklace study excluded hairy participants — [Xue et al. 2025](https://ubicomplab.cs.washington.edu/pdfs/ecg_necklace.pdf)
  - Silicone gels' "low surface adhesion … prevent the adhesive from tightly attaching to hair or skin cells", which is the reason for gentle removal [mfr/patent, snippet; exact document not confirmed] — [3M "Gentle to skin adhesive" patent US9017771](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/9017771)
- Occlusion and maceration:
  - The necklace authors claim the silicone keeps skin "adequate but not over-hydrated" (citing literature, untested over 24 h) [lab] — [Xue et al. 2025](https://ubicomplab.cs.washington.edu/pdfs/ecg_necklace.pdf)
  - Scar-sheet data: 24 h/day wear gave 13.3% maceration/pruritus (2009 trial, secondary source). In a hot climate, 80% pruritus, 28% rash and 16% maceration (2001). Guidance says remove every 8–10 h "to allow the skin to breathe" — [acne.org](https://www.acne.org/treatment/topical-silicone-treatment/side-effects); [PubMed 11451605](https://pubmed.ncbi.nlm.nih.gov/11451605/); [BR General instructions](https://brgeneral.org/images/services/burn/Silicone-Gel-Sheets-Instructions.3).pdf)
  - Mepiform: remove daily to wash the skin, then reapply — [Mepiform IFU](https://intecorporate.molnlycke.com/fr-ch/SysSiteAssets/master-and-local-markets/documents/master/wound-care-documents/dermatologyscar-mgmt--compression/mepiform-instructions-for-use.pdf)
- Washing and drying routine:
  - Daily wash of the sheet and the skin with plain or mild soap in lukewarm water. Air dry (dry while showering, then reapply) or pat dry. No moisturiser under the silicone — [CVS ScarAway kit](https://static-assets-reg.cvshealth.com/shop/scaraway-scar-treatment-kit-2-silicone-scar-sheets-and-100-silicone-scar-gel-0-35-oz-prodid-2480019); [NHS Lancashire leaflet](https://www.lancsteachinghospitals.nhs.uk/media/.leaflets/682de2b3d7dad5.45171484.pdf)
  - Never towel-dry consumer silicone adhesive; store it covered — [Coobie](https://shopcoobie.com/blogs/news/how-to-make-a-sticky-bra-sticky-again)
- Lifespan before replacement:
  - Mepiform 3–7 days — [IFU](https://intecorporate.molnlycke.com/fr-ch/SysSiteAssets/master-and-local-markets/documents/master/wound-care-documents/dermatologyscar-mgmt--compression/mepiform-instructions-for-use.pdf)
  - ScarAway 7–10 days — [Publix](https://www.publix.com/pd/scaraway-clear-silicone-scar-sheets/RIO-PCI-598384)
  - Cica-Care 14–28 days — [NHS Lancashire](https://www.lancsteachinghospitals.nhs.uk/media/.leaflets/682de2b3d7dad5.45171484.pdf)
  - Chest pads 10–30 uses — [Adore Beauty](https://www.adorebeauty.com.au/wrinkles-schminkles/reviews.html)
  - Stick-on bras 10–50 uses — [Honeylove](https://www.honeylove.com/answers/how-many-times-can-you-reuse-a-sticky-bra)
  - Lab: 10 re-applications (Ecoflex GEL) and 30 re-attachments (CNT/aPDMS) without loss — [Nishikawa 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC9967902/); [Lee 2014](https://pmc.ncbi.nlm.nih.gov/articles/PMC4133715/)

### Inferences
- Rough load, my own arithmetic. A 15 g pod weighs about 0.15 N. Assuming peak accelerations of 2–3 g during walking or turning in bed (an assumption, not sourced), the load is about 0.3–0.45 N, mostly shear and peel at the edge.
  - A medical silicone gel at about 1 N/cm peel, if skin values are of that order (not verified), along a 3–4 cm ring edge gives about 3–4 N of edge peel resistance. That is about 10× margin.
  - A DIY layer with Ecoflex GEL-like tack (0.037 N/cm) over the same edge gives about 0.1–0.15 N. That is less than the pod's weight under motion, so it would need help.
  - Practical conclusion: either use a medical-grade gel layer, keep the electrode pods very light (necklace style, about 1 g, with the 10–20 g electronics elsewhere or carried by a cord or clip), or add light mechanical support.
- Sleep: lying on the chest or side adds pressure and shear from bedding. The only night evidence is anecdotal chest-pad reviews ("moved during the night" by the third use). Night wear is the weakest-supported scenario.
- Maceration risk argues for a narrow silicone ring (small occluded area), a daily break for showering, and rotating the exact position by a few cm (inference consistent with scar-sheet guidance).
- Expect a DIY silicone rim to need remaking every few weeks: about 10–30 daily uses by analogy with consumer pads. Cheap Smooth-On material makes this low-cost, but it is still an occasional "consumable".

### Gaps
- No published rule or measurement links device mass to the silicone adhesive area needed on the chest.
- No data on silicone-gel adhesion on hairy chest skin; no comparison of shaved and unshaved skin for silicone adhesives.
- No 24/7 multi-day study of silicone-gel-retained electrodes on the chest, and no sleep study.
- No measured peak chest accelerations during sleep or walking were retrieved to firm up the load estimate.
