# Part II: Group Project — Team Magenta (IIT Delhi Makerspace FDP 2.0)

**Project Title:** Portable Multi-Food Quality Analyser (*Fruitfull* platform)  
**Group:** Team Magenta  
**Mentor:** Prasanna  
**Team Members:** B Srinu · Kiran Wakchaure · Mahesh Makena · N Sangeetha · V V K Lakshmi  
**Programme:** Design as Problem Solving — [IIT Delhi Makerspace](https://makerspace.iitd.ac.in/About.html) FDP 2.0 (5–11 December 2026)  

---

## 1. Project Summary & Scope Evolution

Team Magenta is building a portable, non-destructive multispectral optical quality analyser. Early deliverables framed artificial mango ripening; the active direction broadens the hardware into a modular multi-food analyser (exploring fruits, vegetables, grains, and dairy), backed on Day 6 (10 Dec 2026) by an active workbench prototype running an ESP32-S3 Touch LCD + AS7341 spectral sensor inside a laser-cut MDF chamber.

| Stage | Scope | Status |
| :--- | :--- | :--- |
| Original workshop brief | Fruit ripening at point of purchase | Documented framing |
| Spiral 1 | Colour and odour IoT concept (`MQ-135` + `TCS3200`) | Planned BOM |
| Spiral 2 ideation proposal | Handheld visible/NIR mango-quality prototype (`AS7343` + OLED) | Proposal + NIR literature review |
| **Day 6 Makerspace Bench Build** | **Waveshare `ESP32-S3-Touch-LCD-2.8` + `AS7341` 11-channel sensor + laser-cut MDF enclosure** (tested on guavas, apples, bananas) | **Bench hardware running; quantitative calibration pending** |

---

## 2. User & Problem Framing

**Working Problem Statement (Multi-Food):** How might we help shoppers assess selected quality attributes of different foods at the point of purchase when appearance and seller information leave them uncertain?

- **Working Primary User:** Quality-conscious retail shopper balancing speed, non-destructive checks, and unclear seller assurances under variable market lighting.
- **Analytical Distinctions:** Organic certification is a separate supply-chain claim; present quality/ripeness depends on the food matrix; ripening-history or safety claims require separate reference studies.

### Early Mango Design Artefact *(Requires Field Confirmation)*
- **Persona:** Priya Sharma (29, IT professional, Urban India; shops after work; doubts vendor claims despite attractive fruit colour).
- **Journey:** Need → Discover → Inspect (colour/firmness/smell) → Ask vendor → Decide with uncertainty.
- **Key Insight:** *"She needs confidence, not technical expertise."* Plain-language states (including *inconclusive*) matter more than raw technical figures.

---

## 3. Systems Analysis (Day 5 Workbook)

Root issue identified by the team workbook (compiled by Mahesh Makena): **information asymmetry and limited point-of-sale traceability**.

- **Reinforcing Loop (R1):** Demand for uniformly ripe fruit drives accelerated ripening practices, raising buyer expectations for uniform appearance.
- **Proposed Balancing Loop (B1):** Accessible screening + credible lab confirmation increases accountability.
- **Delays:** Markers fade across transport and storage lag—false negatives must not be treated as proof of natural ripening.
- **Iceberg Model:** Events (attractive fruit, zero point-of-sale checks) → Patterns (seasonal rapid turnover) → Structures (fragmented chains, speed incentives) → Mental Models ("yellow equals ripe/safe").
- **Humanity-Centered Guardrail:** Include an explicit *inconclusive* status and never label uncalibrated readings "safe" or "unsafe".

---

## 4. Concept Evolution & Mango NIR Literature Benchmarks

1. **Spiral 1:** Acrylic box + `MQ-135` + `TCS3200` + `ESP32-CAM` + `5 kg` load cell (`HX711`) + `16×2 LCD`.
2. **Spiral 2 Plan:** 3D-printed handheld housing + `AS7343` + `850 nm` LED + `ESP32` + `0.96"` OLED.
3. **Day 6 Active Bench Prototype:** `Waveshare ESP32-S3-Touch-LCD-2.8` (`240×320 Pixels Rev1.1`, `72.50 mm` board width) wired via I²C to an `AS7341` 11-channel spectral breakout inside a finger-jointed `3 mm` dark laminated MDF enclosure.

**Published Literature Benchmarks *(Reference Only — Not Measured Prototype Performance)*:**
- Marques et al. (2016 — Tommy Atkins mango): TSS `R² = 0.92, RMSEP = 0.55 °Brix`; Dry Matter `R² = 0.67`; Titratable Acidity `R² = 0.50`; Firmness `R² = 0.72`.
- Rungpichayapichet et al. (2016): TSS `R² = 0.90`; Firmness `R² = 0.82`; TA `R² = 0.74`.
- Related references: Munawar et al. (2016), Lakade et al. (2019 — NIR calcium carbide screening), Chaudhary et al. (2025).

---

## 5. Prototype Visuals, Makerspace Enclosure & Optical Bench

![Design, Ideation and Prototyping Infographic](assets/design-ideation-prototyping.jpg)

### Laser-Cut Optical Enclosure Fabrication
![CO2 laser cutter honeycomb bed with finger-jointed MDF chamber panels](images/WhatsApp%20Image%202026-12-10%20at%203.17.24%20PM%20%281%29.jpeg)
![Team members fitting laser-cut MDF chamber panels](images/WhatsApp%20Image%202026-12-10%20at%203.17.25%20PM.jpeg)
![Assembled dark wood-laminate chamber showing sensing aperture](images/WhatsApp%20Image%202026-12-10%20at%203.17.22%20PM.jpeg)
![Exterior chamber prototype beside ideation sketches and paper cube](images/WhatsApp%20Image%202026-12-10%20at%203.17.21%20PM.jpeg)

### Electronics & Live AS7341 Spectrum Bench
![Rear PCB silkscreen Waveshare ESP32-S3-Touch-LCD-2.8 with AS7341 breakout](images/WhatsApp%20Image%202026-12-10%20at%203.17.24%20PM%20%283%29.jpeg)
![I2C JST wiring close-up between AS7341 breakout and ESP32-S3 LCD](images/WhatsApp%20Image%202026-12-10%20at%203.17.23%20PM%20%281%29.jpeg)
![Live AS7341 SPECTRUM display 415-680 nm with 72.50 mm digital caliper check](images/WhatsApp%20Image%202026-12-10%20at%203.17.23%20PM%20%282%29.jpeg)

---

## 6. Multi-Fruit Bench Specimens & Validation Plan

On Day 6, raw spectral acquisition (`415–680 nm` visible channels) was staged on the optical bench using produce samples across visible ripeness stages:

![Active AS7341 spectrum acquisition alongside three guavas](images/WhatsApp%20Image%202026-12-10%20at%203.17.22%20PM%20%282%29.jpeg)
![Green and blushed red-yellow apples staged for optical testing](images/WhatsApp%20Image%202026-12-10%20at%203.17.22%20PM%20%281%29.jpeg)
![Yellow vs overripe spotted bananas staged on workbench](images/WhatsApp%20Image%202026-12-10%20at%203.17.23%20PM.jpeg)

### Calibration & Usability Roadmap
1. Quantify optical repeatability (same-spot vs. reseated scans inside shaded MDF chamber).
2. Run shopper usability trials on the 2.8″ touch UI (*"Scan complete"* vs. *"Reposition and rescan"*).
3. Calibrate **one food + one target parameter** first (e.g., °Brix via refractometer), logging variety, batch, orientation, and lighting reference.
4. Keep repeated fruit scans grouped across splits and hold out independent purchase batches before reporting PCA/PLS errors.

---

## 7. Open Items Pending Day 7 Exhibition
- Exported ESP32-S3 firmware source and laser-cut DXF / 3D CAD enclosure files in repository.
- Paired spectral dataset with destructive laboratory reference values.
- Formal shopper usability logs, final reconciled BOM cost, and Day 7 Exhibition feedback.
