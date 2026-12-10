# Part II: Group Project — Team Magenta (IIT Delhi Makerspace FDP 2.0)

**Project Title:** Portable Multi-Food Quality Analyser (*Fruitfull* platform)  
**Group:** Team Magenta  
**Mentor:** Prasanna  
**Team Members:** B Srinu · Kiran Wakchaure · Mahesh Makena · N Sangeetha · V V K Lakshmi  
**Programme:** Design as Problem Solving — [IIT Delhi Makerspace](https://makerspace.iitd.ac.in/About.html) FDP 2.0 (5–11 December 2026)  

---

## 1. Project Summary & Scope Evolution

Team Magenta is building a portable, non-destructive multispectral optical quality analyser. Early deliverables framed artificial mango ripening; the active platform expands into a modular multi-food analyser (exploring fruits, vegetables, grains, and dairy), featuring an active **Waveshare `ESP32-S3-Touch-LCD-2.8` + 3D-printed cyan tri-LED `AS7341` pod (White + 890 nm NIR + 395 nm UV) + laser-cut MDF light enclosure**, calibrated with white-LED optical ratios (`630/555` and `590/555`) and live-verified across Green (`0`), Medium (`62`), and Ripe (`100`) guavas.

| Stage | Scope | Status |
| :--- | :--- | :--- |
| Original workshop brief | Fruit ripening at point of purchase | Documented framing |
| Spiral 1 | Colour and odour IoT concept (`MQ-135` + `TCS3200`) | Planned BOM |
| Spiral 2 ideation proposal | Handheld visible/NIR mango-quality prototype (`AS7343` + OLED) | Proposal + NIR literature review |
| **Day 6 Makerspace Build & Guava Calibration** | **Waveshare `ESP32-S3-Touch-LCD-2.8` + `AS7341` tri-LED pod + laser-cut MDF enclosure** (live calibrated guava `0–100` classification; apple/banana specimens staged) | **Guava optical model & TFT UI verified; chemistry ref & other foods pending** |

---

## 2. User & Problem Framing

**Working Problem Statement (Multi-Food):** How might we help shoppers assess selected quality attributes of different foods at the point of purchase when appearance and seller information leave them uncertain?

- **Working Primary User:** Quality-conscious retail shopper balancing speed, non-destructive checks, and unclear seller assurances under variable market lighting.
- **Analytical Distinctions:** Organic certification is a separate supply-chain claim; present quality/ripeness depends on the food matrix; ripening-history or safety claims require separate reference studies.

### Early Mango Design Artefact *(Requires Field Confirmation)*
- **Persona:** Priya Sharma (29, IT professional, Urban India; shops after work; doubts vendor claims despite attractive fruit colour).
- **Journey:** Need → Discover → Inspect (colour/firmness/smell) → Ask vendor → Decide with uncertainty.
- **Key Insight:** *"She needs confidence, not technical expertise."* Plain-language states (including empty-chamber and confidence flags) matter more than raw sensor numbers.

---

## 3. Systems Analysis (Day 5 Workbook)

Root issue identified by the team workbook (compiled by Mahesh Makena): **information asymmetry and limited point-of-sale traceability**.

- **Reinforcing Loop (R1):** Demand for uniformly ripe fruit drives accelerated ripening practices, raising buyer expectations for uniform appearance.
- **Proposed Balancing Loop (B1):** Accessible screening + credible lab confirmation increases accountability.
- **Delays:** Markers fade across transport and storage lag—false negatives must not be treated as proof of natural ripening.
- **Iceberg Model:** Events (attractive fruit, zero point-of-sale checks) → Patterns (seasonal rapid turnover) → Structures (fragmented chains, speed incentives) → Mental Models ("yellow equals ripe/safe").
- **Humanity-Centered Guardrail:** Include explicit confidence / `NO FRUIT DETECTED` / `Beyond calibration` safeguards and avoid overstating uncalibrated claims.

---

## 4. Concept Evolution & Mango NIR Literature Benchmarks

1. **Spiral 1:** Acrylic box + `MQ-135` + `TCS3200` + `ESP32-CAM` + `5 kg` load cell (`HX711`) + `16×2 LCD`.
2. **Spiral 2 Plan:** 3D-printed handheld housing + `AS7343` + `850 nm` LED + `ESP32` + `0.96"` OLED.
3. **Active Day 6 Hardware Platform:** `Waveshare ESP32-S3-Touch-LCD-2.8` (`240×320 Pixels Rev1.1`, `72.50 mm` width) wired via I²C (`SDA 11 / SCL 10`) to an `AS7341` breakout in a cyan 3D-printed tri-LED pod (`White`, `IR 890 nm GPIO 43`, `UV 395 nm GPIO 44`, `Button GPIO 6`), paired with a finger-jointed `3 mm` dark laminated MDF chamber.

**Published Mango NIR Literature Benchmarks *(Reference Only)*:**
- Marques et al. (2016 — Tommy Atkins mango): TSS `R² = 0.92, RMSEP = 0.55 °Brix`; Dry Matter `R² = 0.67`; Titratable Acidity `R² = 0.50`; Firmness `R² = 0.72`.
- Rungpichayapichet et al. (2016): TSS `R² = 0.90`; Firmness `R² = 0.82`; TA `R² = 0.74`.
- Related references: Munawar et al. (2016), Lakade et al. (2019 — NIR calcium carbide screening), Chaudhary et al. (2025).

---

## 5. Project Flowchart, Firmware Suite & Makerspace Build

### End-to-End Hardware & Dual-Firmware Flowchart

The codebase includes [`files/code/final code.docx`](files/code/final%20code.docx) (raw multi-source spectral acquisition & Serial table logger) and [`files/code/training data code.txt`](files/code/training%20data%20code.txt) (real-time calibrated guava ripeness estimator & 4-page LCD interface).

```mermaid
flowchart TD
    HW["Waveshare ESP32-S3 Touch LCD 2.8 V2\nSPI ST7789 (CS 42, DC 41, RST 39, BL 5)\nAS7341 I2C (SDA 11, SCL 10, 281 ms)\nWhite LED (8x) + IR 890nm GPIO 43 (32x) + UV 395nm GPIO 44 (256x)"] --> P1
    P1["Phase 1: Dataset Capture (final code.docx)\nButton GPIO 6 -> Sequential White / IR / UV (5 reads each)\nPlot 10-ch Bars + Export Tab-Separated Serial Table"] --> FEAT
    FEAT["Offline Spectral Analysis (guava_spectral_ripeness.png)\nIdentify Orientation-Invariant White-LED Ratios:\nr630 = 630/555 (0.499 -> 0.789) & r590 = 590/555 (0.785 -> 1.017)"] --> P2
    P2["Phase 2: Live Inference (training data code.txt)\nShort Press -> 4-Step ~15s Scan:\n1. Ambient Dark (8x) -> 2. White -> 3. NIR 890nm -> 4. UV 395nm"] --> GATE
    GATE{"Safety & Signal Gates\n555 < 300? >= 65000?\ndark/white > 5%?"}
    GATE -->|"555 >= 65000"| ERR1["SENSOR SATURATED"]
    GATE -->|"555 < 300"| ERR2["NO FRUIT DETECTED"]
    GATE -->|"Signal Valid"| SCORE["Compute r630, r590 -> s630, s590\nscore = 0.5*(s630 + s590)\nCheck |s630 - s590| <= 25"]
    SCORE -->|"score < 25"| G1["GREEN (0-24)"]
    SCORE -->|"25 <= score < 75"| G2["MEDIUM (25-74)"]
    SCORE -->|"75 <= score <= 110"| G3["RIPE (75-110)"]
    SCORE -->|"score > 110"| G4["OVER-RIPE? (Outside cal)"]
    G1 & G2 & G3 & G4 --> OUT["Draw LCD Ripeness Gauge + CSV Log RESULT,...\nLong Press >= 700ms Cycles White / NIR / UV Spectra Pages"]
```

![Design, Ideation and Prototyping Infographic](assets/design-ideation-prototyping.jpg)

### Laser-Cut MDF Chamber & Electronics Workbench
![CO2 laser cutter honeycomb bed with finger-jointed MDF chamber panels](images/WhatsApp%20Image%202026-12-10%20at%203.17.24%20PM%20%281%29.jpeg)
![Team members fitting laser-cut MDF chamber panels](images/WhatsApp%20Image%202026-12-10%20at%203.17.25%20PM.jpeg)
![Assembled dark wood-laminate chamber showing sensing aperture](images/WhatsApp%20Image%202026-12-10%20at%203.17.22%20PM.jpeg)
![Exterior chamber prototype beside ideation sketches and paper cube](images/WhatsApp%20Image%202026-12-10%20at%203.17.21%20PM.jpeg)
![Rear PCB silkscreen Waveshare ESP32-S3-Touch-LCD-2.8 with AS7341 breakout](images/WhatsApp%20Image%202026-12-10%20at%203.17.24%20PM%20%283%29.jpeg)
![I2C JST wiring close-up between AS7341 breakout and ESP32-S3 LCD](images/WhatsApp%20Image%202026-12-10%20at%203.17.23%20PM%20%281%29.jpeg)
![Live AS7341 SPECTRUM display 415-680 nm with 72.50 mm digital caliper check](images/WhatsApp%20Image%202026-12-10%20at%203.17.23%20PM%20%282%29.jpeg)

### 3D-Printed Tri-LED Optical Pod & 4-Step Scanning Sequence (Photos 1–4)
- **Photo 1 (`images/1.jpeg`):** Stage 2 — Ambient dark check complete (`✓`), White LED active.
- **Photo 2 (`images/2.jpeg`):** Stage 3 — NIR 890 nm LED active (`32×` gain).
- **Photo 3 (`images/3.jpeg`):** Stage 4 — Purple UV 395 nm LED illuminated inside cyan pod (`256×` gain).
- **Photo 4 (`images/4.jpeg`):** `Scan #2` safety guard inside dark MDF box displaying `NO FRUIT DETECTED` (`555 nm signal: 18 counts`).

---

## 6. Spectral Calibration Plot, Live Guava Demo (Photos 5–11) & Produce Bench

![Guava Spectral Ripeness Plot (Panels a-f)](images/guava_spectral_ripeness.png)

**Plot Findings (`images/guava_spectral_ripeness.png`):**
- **Panels a, c, d (White LED):** Normalized reflectance at `590/555` (`0.785 → ~0.915 → 1.017`) and `630/555` (`0.499 → ~0.64 → 0.789`) rises monotonically from Green to Medium to Ripe with tight agreement across both orientations.
- **Panel e (`NIR / visible`):** Decreases consistently from Green (~2.65) to Medium (~1.18) to Ripe (~0.82).
- **Panels b & f (UV 395 nm):** Shows no consistent monotonic separation, justifying exclusion from the linear guava scorer.

### Live Classification Sequence on Fresh Guavas (Photos 5–11)
- **Photo 5 (`images/5.jpeg`, Scan #6):** Fresh green guava → **`0 / 100 · GREEN`** (`r630 = 0.458`, `r590 = 0.753`, Room light `OK 0%`).
- **Photos 6–7 (`images/6.jpeg`, `images/7.jpeg`):** Medium-ripe guava under White LED and UV 395 nm scan steps.
- **Photo 8 (`images/8.jpeg`, Scan #7):** Medium-ripe guava → **`62 / 100 · MEDIUM`** (`Confidence: GOOD`, `r630 = 0.663`, `r590 = 0.941`, Room light `OK 0%`).
- **Photos 9–10 (`images/9.jpeg`, `images/10.jpeg`):** Yellow ripe guava under White LED and NIR 890 nm scan steps.
- **Photo 11 (`images/11.jpeg`, Scan #9):** Ripe yellow guava → **`100 / 100 · RIPE`** (`Confidence: GOOD`, `r630 = 0.814`, `r590 = 1.025`, Room light `OK 0%`).

### Additional Exploratory Produce Bench Specimens
![Active AS7341 spectrum acquisition alongside three guavas](images/WhatsApp%20Image%202026-12-10%20at%203.17.22%20PM%20%282%29.jpeg)
![Green and blushed red-yellow apples staged for optical testing](images/WhatsApp%20Image%202026-12-10%20at%203.17.22%20PM%20%281%29.jpeg)
![Yellow vs overripe spotted bananas staged on workbench](images/WhatsApp%20Image%202026-12-10%20at%203.17.23%20PM.jpeg)

---

## 7. Open Items & Next Steps
- Add laser-cut DXF and 3D-printed pod CAD geometry files to the repository.
- Correlate optical scores against destructive laboratory reference chemistry (°Brix, titratable acidity, firmness).
- Extend dedicated calibration datasets to apples, bananas, mangoes, vegetables, grains, and dairy, plus formal shopper usability testing at the Exhibition.
