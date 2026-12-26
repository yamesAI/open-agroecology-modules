# Open Agroecology & Regenerative Farming Modules (`open-agroecology-modules` v1.1.0)

**Six high-demand, zero-subscription off-grid farming modules (7 operating modes) running on ONE \$5 `ESP32` / `Raspberry Pi Pico 2` brain + 12 V solar power bus.**

Built directly from our 2026 Demand-vs-Supply audit targeting the **biggest unmet hardware bottlenecks** in regenerative farming, permaculture, agroforestry, and agroecology (replacing **\$450–\$25,000** commercial equipment):

| Module | What It Solves | Commercial Equivalent | Open BOM Add-On | UN SDGs |
| :--- | :--- | :--- | :--- | :--- |
| **1. Solar Crop, Coffee, Cacao & Seed Dehydrator** | Stops **30–50% post-harvest & aflatoxin loss**; protects heirloom seed germination (`≤ 38 °C`) & locks out night dew via servo damper | \$600–\$3,500+ | ~\$48–\$85 | SDG 2, 7, 12, 1 |
| **2. Agroforestry & Syntropic Tree Nursery Mist (VPD)** | Closes the **60–70% tree-seedling shortage**; fires daytime VPD-driven 5–15 s mist bursts with 14-day outplanting hardening | \$450–\$2,200+ | ~\$55–\$95 | SDG 15, 13, 2, 6 |
| **3. Thermophilic Compost (ASP) & Kon-Tiki Biochar Kiln** | Solar blower replaces manual turning & logs **≥ 55 °C pathogen-kill hours**; K-type probe tracks **450–650 °C** biochar pyrolysis & quench | \$800–\$4,000+ | ~\$52–\$90 | SDG 13, 15, 12, 2 |
| **4. Open FluxBox Soil CO₂ Respiration & Infiltration Lab** | Portable 200 mm PVC NDIR CO₂ chamber (`SCD41`/`MH-Z19B`) + single-ring water infiltration timer (peer-reviewed $R^2 = 0.98\text{–}0.99$ relative agreement) | \$15,000–\$25,000 (LI-COR) | ~\$78–\$125 | SDG 15, 13, 2, 17 |
| **5. Silvopasture Fence-Fault, Trough & Paddock Guardian** | Non-contact HV pulse sniffer (for *existing* certified energizers) + ultrasonic water-trough monitor + LoRa alert + 30–60 d paddock rest counter | \$400–\$1,500 + cell fees | ~\$45–\$80 | SDG 15, 13, 2, 6 |
| **6. Zero-Pesticide Solar Pheromone IPM Camera Trap** | Dawn/dusk `ESP32-S3-CAM` sticky-card capture + Growing Degree Days (GDD) pest threshold alerts to time biological controls (*Bt*, wasps, neem) | \$850–\$1,000 + SaaS | ~\$55–\$85 | SDG 15, 2, 3 |

> **Honest Open-Source Notice:** Free, MIT-licensed educational hardware plans, firmware, and physics simulators (**NOT certified** under UL, CE, FCC, USDA NOP, IEC 60335-2-76, or carbon-credit registries). Module 5 monitors *existing certified* electric fence energizers only—never build a DIY shock generator. All modeled SDG & soil-carbon metrics are strictly marked **`"verified": false`**.

---

## Quick Links

- **Live 6-Module Interactive Simulator Lab:** `https://open-agroecology-modules.yamesai.workers.dev/`
- **Beginner Quick-Start (Zero Jargon):** [START-HERE.md](START-HERE.md)
- **Printable `EN / ES / FR` Shopkeeper Cards (All 6 Modules):** [SHOPPING-GUIDE.md](SHOPPING-GUIDE.md)
- **Mandatory Safety Rules:** [SAFETY.md](SAFETY.md)
- **Step-by-Step Build & Wiring Guides:** [BUILD-GUIDE.md](BUILD-GUIDE.md) · [docs/WIRING.md](docs/WIRING.md)
- **Telemetry (`$AEM,1`) & Honest UN SDG Methodology:** [docs/TELEMETRY.md](docs/TELEMETRY.md) · [docs/SDG-IMPACT.md](docs/SDG-IMPACT.md)
- **15-Column Circularity BOM (`21 items`):** [BOM.csv](BOM.csv)
- **Unified Ecosystem Hub (1-Click WebSerial Flasher):** `https://open-alternative-energy.yamesai.workers.dev/#flasher`

---

## Verified 16:9 IKEA/iFixit Beginner Posters

| Modules 1–3 Overview (Dryer, Nursery, Compost/Biochar) | Modules 1–3 Safe 12 V Setup |
| :---: | :---: |
| ![Modules 1-3 Overview](docs/images/agro-3-modules-overview.jpg) | ![Modules 1-3 Safe Setup](docs/images/agro-step-by-step-guide.jpg) |

| Modules 4–6 Overview (FluxBox, Silvopasture, IPM Trap) | Modules 4–6 Safe Field Setup |
| :---: | :---: |
| ![Modules 4-6 Overview](docs/images/agro-modules-4-5-6-overview.jpg) | ![Modules 4-6 Safe Setup](docs/images/agro-modules-4-5-6-safety-steps.jpg) |

---

## Developer Quick Verification

```bash
cd firmware && pio test -e native      # 10 C++11 Unity tests across all 6 modules
PYTHONPATH=dashboard pytest dashboard  # Python $AEM,1 & sdg-impact-v1 tests
cd sim && npm ci && npm test && npm run build  # 7 Node physics tests + Vite build
```

## License
MIT — free to build, teach, localize, modify, and manufacture forever.
