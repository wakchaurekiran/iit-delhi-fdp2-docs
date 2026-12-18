# Research Gap, Technical Integration & Scientific Limitations — FRUITFULL

## 1. Opportunity Identified Across Reviewed Literature
Peer-reviewed literature confirms the physics of pigment reflectance (Merzlyak et al., 2003; Ziosi et al., 2008), point Vis–NIR validation rules (Walsh et al., 2020), portable `AS7265x` instrumentation with ANN modeling (Noguera et al., 2023), and benchtop fluorescence/NIR chemometrics for guava (Pertiwi et al., 2023; Lin et al., 2025; Ahmad et al., 2018; Hartanto & Pertiwi, 2024). However, these high-accuracy benchmarks generally depend on expensive spectrometers, imaging dark-boxes, or laptop-hosted multivariate models rather than consumer-facing standalone handheld prototypes.

**FRUITFULL** explores bringing together eight practical engineering elements inside an accessible educational & point-of-use prototype:
1. Low-cost `AS7341` discrete multispectral sensing.
2. Sequential White, `890 nm` IR, and `395 nm` UV illumination inside one optical pod.
3. Compact standalone embedded compute (`Waveshare ESP32-S3-Touch-LCD-2.8 V2`) with no PC needed during inference.
4. Experimentally established two-ratio reference normalization.
5. Transparent deterministic `IF–ELSE` classification with **no AI/ML dependency**.
6. On-device live spectral graphs alongside consumer-friendly score gauges and safety checks.
7. Ergonomic handheld consumer vision (proposed future enclosure) plus fabricated laser-cut MDF chamber.
8. Modular expansion path across multiple food categories once independent calibration datasets are built.

## 2. Explicit Scientific Limitations
- Published studies establish physical principles, **not** independent validation of FRUITFULL’s exact hardware or rule thresholds.
- Guava-specific calibration ratios cannot transfer directly to mangoes, apples, bananas, vegetables, grains, or dairy.
- Larger sample counts, multi-batch sampling, repeatability metrics, and destructive reference chemistry (°Brix, firmness, moisture, acidity) remain pending.
- `AS7341` is a 10-band point multispectral sensor (~415–910 nm)—neither a hyperspectral imaging camera nor a full-range laboratory NIR spectrometer (lacking 1450–2250 nm chemical bands).
- The prototype **cannot** identify prior artificial ripening chemical treatments (such as calcium carbide vs. ethylene) or certify food safety, and publishes no unverified accuracy figures.
