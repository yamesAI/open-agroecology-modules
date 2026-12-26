# Open Agroecology & Regenerative Farming Modules (`open-agroecology-modules`)

**Three high-demand, zero-subscription off-grid farming modules running on ONE \$5 `ESP32` / `Raspberry Pi Pico 2` brain + 12 V solar power bus.**

Built specifically for the **top 3 underserved bottlenecks** identified in our 2026 Demand-vs-Supply audit (where commercial gear costs **\$450–\$4,000+** and GitHub has 0–7 beginner-ready repos):

| Module | What It Solves | Commercial Equivalent | Open BOM Add-On | UN SDGs |
| :--- | :--- | :--- | :--- | :--- |
| **Module 1: Solar Crop, Coffee, Cacao & Seed Dehydrator** | Stops **30–50% post-harvest & aflatoxin loss**; prevents overheating (>38–42 °C kills heirloom seed germination) and night dew re-wetting via automated servo damper + dual SHT40 humidity balance | \$600–\$3,500+ | ~\$48–\$85 (electronics + fans + local wood/poly cabinet) | SDG 2, 7, 12, 1 |
| **Module 2: Agroforestry & Syntropic Tree Nursery Mist / VPD Controller** | Fixes the **60–70% quality tree-seedling shortage**; fires precision 5–15 s cooling mist bursts driven by **Vapor Pressure Deficit (VPD)** + light + artificial leaf wetness, with 14-day outplanting hardening | \$450–\$2,200+ | ~\$55–\$95 (12 V diaphragm pump + nozzles + SHT40 + BH1750) | SDG 15, 13, 2, 6 |
| **Module 3: Thermophilic Compost (ASP / Johnson-Su) & Biochar Kiln Controller** | Eliminates manual pile turning with solar ASP blower control; logs **USDA-style ≥55 °C (131 °F) pathogen-kill hours** while capping <68 °C to protect beneficial fungi; tracks **Kon-Tiki biochar kiln** 450–650 °C pyrolysis + quench | \$800–\$4,000+ | ~\$52–\$90 (1 m stainless DS18B20 + 12 V blower + K-type MAX6675) | SDG 13, 15, 12, 2 |

> **Honest Open-Source Notice:** These are free, MIT-licensed educational and experimental hardware plans, firmware, and physics simulators (**NOT certified** under USDA NOP inspection, UL, CE, FCC, or commercial food-safety/carbon-credit standards). Always test seed germination, verify dried-crop moisture before sealed storage, keep children/flammables clear of biochar kilns, and treat all modeled SDG telemetry as **`"verified": false`**.

---

## Start Here (No Engineering Background Required!)

- **Live Interactive 3-Module Simulator Lab:** `https://open-agroecology-modules.yamesai.workers.dev/`
- **Complete Beginner Quick-Start (Zero Jargon):** [START-HERE.md](START-HERE.md)
- **Printable EN / ES / FR "Show This to the Shopkeeper" Cards:** [SHOPPING-GUIDE.md](SHOPPING-GUIDE.md)
- **Mandatory Safety Rules (12 V Solar, Food Hygiene, Biochar Fire & CO):** [SAFETY.md](SAFETY.md)
- **Step-by-Step Build & Wiring Guide:** [BUILD-GUIDE.md](BUILD-GUIDE.md) · [docs/WIRING.md](docs/WIRING.md)
- **Telemetry & UN SDG Impact Schema (`sdg-impact-v1`):** [docs/TELEMETRY.md](docs/TELEMETRY.md) · [docs/SDG-IMPACT.md](docs/SDG-IMPACT.md)
- **15-Column Circularity Bill of Materials:** [BOM.csv](BOM.csv)
- **Unified Ecosystem Hub (1-Click Browser Firmware Flasher):** `https://open-alternative-energy.yamesai.workers.dev/`

---

## Visual Beginner Posters

| 3 Modules on One \$5 Brain | Step-by-Step Safe Wiring & Setup |
| :---: | :---: |
| ![Open Agroecology Modules Overview](docs/images/agro-3-modules-overview.jpg) | ![Open Agroecology Step-by-Step Build Guide](docs/images/agro-step-by-step-guide.jpg) |

---

## Repository Layout

```text
open-agroecology-modules/
├── BOM.csv                  # 15-column circularity BOM (shared core + Modules 1, 2 & 3)
├── START-HERE.md            # Zero-jargon 10-minute first win + skill badges + photo check
├── SHOPPING-GUIDE.md        # Printable EN / ES / FR "Show This to the Shopkeeper" cards
├── SAFETY.md                # Food safety/aflatoxin, 12 V fuse, nursery pressure, biochar fire/CO
├── BUILD-GUIDE.md           # iFixit-style modular build steps for all 3 modules
├── docs/
│   ├── WIRING.md            # Shared pinout + per-module wiring + MOSFET flyback protection
│   ├── TELEMETRY.md         # $AEM,1 CSV telemetry spec + sdg-impact-v1 mapping
│   ├── SDG-IMPACT.md        # Honest SDG 2, 6, 7, 12, 13, 15 equations (verified: false)
│   └── images/              # Polarity-verified 16:9 IKEA/iFixit posters + OG social card
├── cad/
│   └── agro_mounts.scad     # Parametric OpenSCAD: IP65 rail, SHT40 radiation shield, leaf-pad clip, probe cap
├── firmware/                # Shared C++11 core (agro_core) + Unity native tests + ESP32/Pico 2
├── dashboard/               # Python $AEM,1 CSV logger + sdg-impact-v1 JSON exporter + pytest suite
└── sim/                     # Interactive 3-Module Regenerative Physics Lab (Vite + TS + live SVGs)
```

---

## Quick Verification (Developers)

```bash
# 1. Native C++11 firmware unit tests (all 3 modules + fail-safe guards)
cd firmware && pio test -e native

# 2. Python telemetry parser & SDG-impact exporter tests
PYTHONPATH=dashboard pytest dashboard

# 3. Interactive 3-Module Web Simulator physics tests & build
cd sim && npm install && npm test && npm run build
```

## License

MIT — free to build, adapt, teach, localize, and sell hardware kits forever.
