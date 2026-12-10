# Team Magenta Case Study — Portable Multi-Food Quality Analyser

**Programme:** *Design as Problem Solving* (FDP 2.0, 5–11 December 2026) · IIT Delhi Makerspace & Maker Bhavan Foundation  
**Status as of:** 10 December 2026 (`Asia/Kolkata`)  
**Team:** Team Magenta (working name in early material: *Fruitfull* `[P-S1]`; systems workbook contributor: Mahesh `[P-S3]`)  
**Mentor:** Prasanna `[P-S1]`  
**Members (from poster `[P-S9]`):** B Srinu · Kiran Wakchaure · Mahesh Makena · N Sangeetha · V V K Lakshmi  

---

## 1. Project Summary and Current Scope

Team Magenta is designing a portable, non-destructive optical quality analyser `[P-S2, P-S7]`. The project evolved across four documented stages:

| Stage | Scope | Evidence Status | Sources |
|---|---|---|---|
| Original workshop brief | Fruit ripening at point of purchase | Documented discussion | `P-C1, P-S1, P-S8, P-S9` |
| Spiral 1 | Colour and odour IoT concept using simple sensing | Documented component plan | `P-S1, P-C2` |
| Spiral 2 & ideation proposal | Handheld visible/NIR mango-quality research prototype | Documented proposal | `P-S1, P-S2, P-S4` |
| **Current direction** | **Portable analyser for a variety of foods** (poster lists fruits, vegetables, grains, dairy as examples to explore) | Confirmed direction; category support & metrics unverified | `P-C1, P-S7` |

Mango remains documented as the earlier development proposal and a candidate pilot if confirmed by the team.

---

## 2. User and Problem Framing

- **Working Problem Statement:** *How might we help shoppers assess selected quality attributes of different foods at the point of purchase when appearance and seller information leave them uncertain?*
- **Working Persona (*synthetic pending user research*):** Quality-conscious retail shopper wanting quick purchase decisions, plain-language quality/ripeness cues, and non-destructive comparison under time, record, lighting, and vendor-cooperation constraints.
- **Analytical Distinctions (`P-C1`):**
  1. Organic production/certification is a separate claim.
  2. Present quality, freshness, and ripeness depend on the food and target measured.
  3. Ripening history requires verified process records and a dedicated validation study.
  4. Health/safety claims require separately validated evidence and reference methods.

### Historical Mango Design Artefact (`P-S8, P-S9` — *requires field confirmation*)
- **Persona:** Priya Sharma, 29, IT professional, Urban India, health-conscious and family-oriented.
- **5-Stage Journey:** Need (Interested) → Discover (Curious) → Inspect (Confused: colour/firmness/smell cues limited) → Ask vendor (Doubtful: cannot verify claims) → Decide (Uncertain: buys with low confidence).
- **Key User Insight:** *"She needs confidence, not technical expertise."*

---

## 3. Systems Analysis (`P-S3`)

- **Root Issue:** Information asymmetry and limited traceability reduce a shopper's ability to judge quality and interpret supply-chain claims.
- **Stakeholders:** Consumers/buyers, farmers/growers, wholesalers/traders, ripening facility operators, retail vendors, food safety authorities/regulators, and testing labs/researchers.
- **Feedback Loops:**
  - **R1 (Reinforcing):** Demand for uniformly ripe fruit → pressure for fast supply → accelerated ripening → easier uniform supply → stronger expectation of uniform appearance.
  - **B1 (Proposed Balancing):** Accessible screening + credible verification → increased accountability → reduced incentive for improper practices.
- **Delays:** Lag between harvest/treatment, transport, sale, and testing may cause treatment markers to fade, creating false-negative risks.
- **Iceberg Model:** Events (attractive fruit, uncertain history) → Patterns (seasonal rush, appearance-driven trade) → Structures (fragmented chains, limited point-of-sale testing) → Mental Models (*"yellow colour means ripe"* — to be verified via interviews).
- **Leverage & Humanity-Centered Lens:** Current prototype acts at **Level 4 (Parameters)**. Higher leverage requires linking screening to confirmatory lab testing and batch traceability, avoiding misleading "safe/unsafe" labels from unvalidated readings, and distinguishing approved ethylene ripening from unsafe practices.

---

## 4. Concept Evolution and Selection

- **Spiral 1 (`P-S1`):** Acrylic enclosure with MQ-135 gas sensor, TCS3200 colour sensor, ESP32-CAM, 5 kg load cell + HX711, and 16×2 LCD.
- **Alternatives Discussed (`P-C2, P-S2`):** AS7265x multispectral sensing, BME688 VOC sensing, simple colour/odour sensing, and traceability/consumer-info interventions. *(Note: `P-C2` wrote "calcium carbonate", whereas earlier project discussions named "calcium carbide" as the ripening-agent concern; preserve the distinction.)*
- **Published Mango Literature Benchmarks (`P-S2` — *research references only, NOT measured prototype performance*):**
  - Marques et al. (2016): TSS `R²=0.92, RMSEP=0.55 °Brix`; Dry matter `R²=0.67, RMSEP=0.51%`; Acidity `R²=0.50, RMSEP=0.17%`; Firmness `R²=0.72, RMSEP=12.2 N`.
  - Rungpichayapichet et al. (2016): TSS `R²=0.90, SEP=1.2`; Firmness `R²=0.82, SEP=4.22 N`; Acidity `R²=0.74, SEP=0.38%`.
  - Also cited: Munawar et al. (2016), Lakade et al. (2019), Chaudhary et al. (2025).

---

## 5. Prototype Design and Component Lists (*Planned / Unverified Assembly*)

![Design, Ideation and Prototyping — Multi-Food Quality Analyser](assets/design-ideation-prototyping.jpg)

*Concept visual:* Depicts the 3-step progression (concept sketches → CAD-modelled 3D-printed thermometer-style enclosure → ESP32 + 2.8″ Touch LCD + AS7341 11-channel spectral sensor + White/UV/IR triple-light illumination). Note that the workshop Makerspace BOMs below specify the Spiral 1 and Spiral 2 component lists (`P-S1, P-S2`), and physical build verification remains pending.

- **Spiral 2 Hardware Plan (`P-S1, P-S2, P-S4`):** AS7343 spectral sensor breakout (₹1,603 indicative), ESP32 board + cable (₹375 indicative), 0.96″ I²C OLED (₹144 indicative), 850 nm LED, 2–3 push buttons (₹45 indicative), protoboard/jumpers (₹200–250 indicative), and 3D-printed light-shielding enclosure.
- **Design Notes (`P-S4`):** Verify AS7343 optical response and illumination before making wavelength claims; ensure consistent sample positioning, shielding, and reference checks.
- **Candidate Software Flow:** Select food profile → Align sample → Trigger scan → Check acquisition quality → Display status/validated estimate → Log metadata.

---

## 6. Validation and Usability

- **Proposed Sequence (`P-S4 / L-S2`):**
  1. Establish stable acquisition and repeatability (same point + after reseating).
  2. Test shopper usability (positioning, scanning, understanding *"Scan complete"* / *"Reposition and rescan"*).
  3. Calibrate **one food + one target** first (e.g., °Brix with a reference refractometer).
  4. Log sample ID, variety, batch, position, settings, ambient conditions, and reference values.
  5. Keep sample repeats together across splits; hold out independent batches for testing.
  6. Use PCA + PLS regression/classification vs. baseline and report held-out bias & error.
  7. Expand per-food/per-target only with separate calibration and verified treatment-history studies.
- **Verified Test Results:** None recorded yet (`verified_test_results: []`). Any displayed estimate in a workshop demo is illustrative only.

---

## 7. Poster and Demo

- **Current Feature Infographic (`P-S7`):** *Multi-Food Analyzer Features Infographic* — lists 10 proposed features (multi-food analysis, rapid results, non-destructive testing, one-touch operation, Vis+NIR multispectral sensing, portable/lightweight, multi-parameter estimation, AI-powered assessment, IoT data management, sustainable & scalable) with caption *"Proposed capabilities. Food-specific calibration and validation are pending."*
- **Earlier Assets:** `P-S5` (*Fruitfull* mango poster), `P-S6` (Smart Mango Testing infographic), `P-S9` (Team Magenta user research poster).

---

## 8. Open Decisions, Missing Evidence, and Source Register

**Missing Evidence:** Prototype build photos & wiring; firmware & enclosure CAD; calibration dataset & reference measurements; user test observations; costed BOM & actual spend; Day 7 presentation, panel feedback, and outcomes.

| Source ID | File / Record | Coverage |
|---|---|---|
| `P-C1, P-C2` | Chat records | Initial brief, multi-food pivot, DIY sensor exploration |
| `P-S1` | `Pasted markdown.md` | Spiral 1 & 2 BOM extract, mentor & early name |
| `P-S2` (dup `P-S10`) | `Team Magenta Ideation.pdf` | Mango NIR proposal, benchmarks, indicative BOM |
| `P-S3` (dup `P-S11`) | `Systems_Thinking_Mango_Project.docx` | Stakeholders, CLD, Iceberg, Leverage, Humanity lens |
| `P-S4` | `Day_6_IIT_Delhi_Prototyping_Notes.md` | Repeatability & calibration test sequence |
| `P-S5, P-S6, P-S7` | Posters / feature infographics | Mango-only to multi-food capability visuals |
| `P-S8, P-S9` | `Magenta slides.pptx.pdf` & `Poster_Team Magenta.pdf` | Priya Sharma persona, journey, empathy map, roster |
