# Scientific Foundation & Deterministic Algorithm Verification — FRUITFULL

## 1. Sensor Architecture (ams OSRAM AS7341)
From the manufacturer datasheet (`DS000504`), the `AS7341` measures **11 channels**: eight narrow visible bands (`415, 445, 480, 515, 555, 590, 630, 680 nm`), one unfiltered Clear channel, one Near-Infrared (`NIR`, ~900–910 nm) channel, and one Flicker channel (not recorded in active firmware). In FRUITFULL (`files/code/training data code.txt`), `ATIME = 100` and `ASTEP = 999` yield ~281 ms integration per reading, averaged across 5 reads per mode across four sequential illumination phases (`Ambient Dark 8×` → `White LED 8×` → `890 nm IR LED 32×` → `395 nm UV LED 256×`).

## 2. Exact Firmware Equations (`files/code/training data code.txt`)
Active classification operates strictly on **white-light raw counts (not dark-subtracted)** at fixed `8×` gain:

- `R630 = Intensity(630 nm) / Intensity(555 nm)`
- `R590 = Intensity(590 nm) / Intensity(555 nm)`

Preliminary experimental guava reference endpoints (Dec 2026 dataset):

| Parameter | Green Guava (`Score = 0`) | Ripe Guava (`Score = 100`) |
| :--- | ---: | ---: |
| `R630` (`630/555`) | `0.499` | `0.789` |
| `R590` (`590/555`) | `0.785` | `1.017` |

Scaled channel indices and combined score:
- `S630 = ((R630 - 0.499) / (0.789 - 0.499)) * 100`
- `S590 = ((R590 - 0.785) / (1.017 - 0.785)) * 100`
- `Ripeness Score = (S630 + S590) / 2`

Deterministic conditional classification (`IF–ELSE`, **no AI or ML**):
- `Score < 25` → **`GREEN`**
- `25 <= Score < 75` → **`MEDIUM`**
- `75 <= Score <= 110` → **`RIPE`**
- `Score > 110` → **`OVER-RIPE?`** *(outside calibrated range)*

Safety & diagnostic warnings verified in code:
- `White[555] < 300` → **`NO FRUIT DETECTED`**
- `White[555] >= 65000` or `590 >= 65000` or `630 >= 65000` → **`SENSOR SATURATED`**
- `Dark[555] / White[555] > 0.05` → High ambient room light warning (`> 5%`)
- `Score < -10` or `Score > 110` → Outside calibration flag
- `|S630 - S590| > 25` → Low agreement flag *(heuristic indicator, not statistical confidence)*

> **Origin Note:** These ratio endpoints, scale rules, and warning limits come from Team Magenta’s preliminary Dec 2026 guava hardware tests and source firmware—not directly from the cited peer-reviewed literature.
