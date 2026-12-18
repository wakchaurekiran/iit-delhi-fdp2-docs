# Part II: Group Project — Team Magenta (IIT Delhi Makerspace FDP 2.0)

**Project Title:** FRUITFULL — Portable Multi-Food Quality Analyser (*Scan Smart. Choose with Confidence.*)  
**Group:** Team Magenta  
**Mentor:** Prasanna  
**Team Members:** B Srinu · Kiran Wakchaure · Mahesh Makena · N Sangeetha · V V K Lakshmi  
**Algorithm Status:** Multispectral sensing, embedded signal processing, and experimentally derived rule-based conditional logic (**no AI or machine learning is implemented**). Guava is the documented preliminary calibration example within the broader multi-food platform roadmap.  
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

## 5. Project Flowchart, Pinout, Firmware Suite & Makerspace Build

### Verified Hardware Pin Mapping & Optical Settings

| Peripheral / Pin | GPIO | Firmware Optical Settings (`AS7341` + `ESP32-S3-Touch-LCD-2.8 V2`) | Value |
| :--- | :---: | :--- | :--- |
| LCD SCK / MOSI / MISO | `40 / 45 / 46` | Channels recorded | `415, 445, 480, 515, 555, 590, 630, 680 nm, CLR, NIR` (flicker unused) |
| LCD CS / DC / RST / BL | `42 / 41 / 39 / 5` | Integration time | `ATIME = 100`, `ASTEP = 999` (~281 ms/integration) |
| AS7341 I²C (`SDA / SCL`) | `11 / 10` | White / IR / UV Gain | `8×` (current `10`) / `32×` (PWM `200`) / `256×` (PWM `220`) |
| IR LED / UV LED / Button | `43 / 44 / 6` | Averaging & Serial | `5` readings/mode · `115200` baud USB Serial |

> **Engineering Notes:** Touch input and Wi-Fi/Bluetooth are hardware capabilities of the Waveshare board, **not** implemented in active software (scanning uses physical `GPIO 6`). Because `GPIO 43/44` double as default `UART0` pins, USB CDC serial must be active when external LEDs run PWM, and proper LED current-limiting drivers plus UV eye shielding/interlocks are required for enclosure hardening.

### End-to-End System Flowchart (Implemented vs. Proposed Scope)

The codebase includes [`files/code/final code.docx`](files/code/final%20code.docx) (spectral visualisation & raw Serial table logger) and [`files/code/training data code.txt`](files/code/training%20data%20code.txt) (guava white-light ratio classification & 4-page LCD interface; **no AI/ML active**).

```mermaid
flowchart TD
    START([Start: Boot ESP32-S3]) --> INIT["Initialize SPI ST7789 LCD, I2C AS7341\nATIME 100 / ASTEP 999 (~281ms), PWM IR/UV, Button GPIO 6"]
    INIT --> POS["Position Food Sample & Press Button GPIO 6 (>= 30 ms)"]
    POS --> ILLUM["Sequential Illumination Cycle (~15 s)\n1. Ambient Dark (8x) -> 2. White LED (8x)\n3. NIR 890nm GPIO 43 (32x) -> 4. UV 395nm GPIO 44 (256x)"]
    ILLUM --> ACQ["Multispectral Acquisition & Averaging\n10 Channels (415-680, CLR, NIR) x 5 reads per mode"]
    ACQ --> GATE{"Signal & Ambient Checks\nWhite 555 < 300?\n555/590/630 >= 65000?"}
    GATE -->|"Invalid / Saturated"| ERR["Display Error: NO FRUIT DETECTED or SENSOR SATURATED\n(555 nm signal count prompt)"]
    ERR -.->|"Reposition & Rescan Loop"| POS
    GATE -->|"Valid Signal (Check dark/white > 5% Room Light Warn)"| FEAT["White-Light Raw Ratio Extraction (not dark-subtracted)\nR630 = I630 / I555 · R590 = I590 / I555"]
    FEAT --> THRESH["Compare with Guava Reference Thresholds\nR630 [0.499 -> 0.789] · R590 [0.785 -> 1.017]\nRaw Score = (S630 + S590)/2 · Warn if |S630 - S590| > 25"]
    THRESH --> RULES["Deterministic IF / ELSE Classification (No AI/ML)\n< 25: GREEN | 25-74: MEDIUM | 75-110: RIPE | > 110: OVER-RIPE?\nOutside cal if < -10 or > 110; Display Score clamped 0-100"]
    RULES --> LCD["LCD Food Condition Screen & Spectral Plots\n(Long press GPIO 6 >= 700ms cycles White / NIR / UV pages)"]
    RULES --> SER["Parallel USB Serial Export (115200 baud)\nTab-separated tables & RESULT CSV line (raw score retained)"]
    LCD --> DEC["Informed Consumer Decision\n(Non-destructive quality check — not food safety certification)"]
    PROP["PROPOSED FUTURE SCOPE (Not Active):\nGain-matched dark correction · Multi-food libraries (Apple/Banana/Mango/Grains/Dairy)\nTouch UI · Wi-Fi/BLE logging · Optical chamber interlocks"]
    style PROP stroke-dasharray: 5 5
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

### Team Photo, Exhibition Poster & Showcase Video
- ![Team Magenta Group Photo](images/group%20photo.jpeg)
- ![Team Magenta FDP 2.0 Exhibition Poster](images/poster.jpeg)
- **Project Showcase Video:** [`images/team magenta_new_with logo.mp4`](images/team%20magenta_new_with%20logo.mp4)
- **Scientific Literature & References:** See [`documentation/literature-review.md`](documentation/literature-review.md), [`documentation/scientific-foundation.md`](documentation/scientific-foundation.md), [`documentation/references.md`](documentation/references.md), and [`references/references.bib`](references/references.bib).

### Additional Exploratory Produce Bench Specimens
![Active AS7341 spectrum acquisition alongside three guavas](images/WhatsApp%20Image%202026-12-10%20at%203.17.22%20PM%20%282%29.jpeg)
![Green and blushed red-yellow apples staged for optical testing](images/WhatsApp%20Image%202026-12-10%20at%203.17.22%20PM%20%281%29.jpeg)
![Yellow vs overripe spotted bananas staged on workbench](images/WhatsApp%20Image%202026-12-10%20at%203.17.23%20PM.jpeg)

---

## 7. Scientific Limitations & Roadmap
- **Limitations:** Current rule thresholds apply solely to the preliminary guava reference set (using white-light raw ratios, not dark-subtracted); agreement checking (`|S630 - S590| <= 25`) is heuristic rather than statistical confidence; ratio invariance to probe angle/distance requires mechanical geometry control; the `AS7341` is a 10-channel point sensor rather than a full laboratory NIR spectrometer; and optical sensing does not certify food safety or prove prior chemical treatment history without validated chemical lab studies.
- **Next Steps:**
  - Archive laser-cut DXF, 3D-printed pod CAD files, and printable `.ino` sketches alongside preserved firmware archives.
  - Perform destructive chemistry reference correlations (°Brix refractometry, acidity, firmness) and extend calibration datasets across apples, bananas, mangoes, vegetables, grains, and dairy.
  - Harden LED current drivers, UV shielding interlocks, fixed sample standoff geometry, gain-matched dark subtraction, and capacitive Touch UI / wireless logging if justified by testing.
