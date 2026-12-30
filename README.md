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

## Start Here & Quick Links

1. **New to electronics or hardware?** Start with **[START-HERE.md](START-HERE.md)** (zero-jargon guide for all 6 modules, household tools, 10-minute first win, and phone photo safety check).
2. **Read mandatory safety rules first:** [SAFETY.md](SAFETY.md) ([Español](SAFETY.es.md) · [Français](SAFETY.fr.md))
3. **Where to buy parts locally:** **[SHOPPING-GUIDE.md](SHOPPING-GUIDE.md)** (printable **EN / ES / FR "Show This to the Shopkeeper"** cards grouped by store + 21-item salvage checklist) or technical [BOM.csv](BOM.csv).
4. **Step-by-step build & wiring guides:** [BUILD-GUIDE.md](BUILD-GUIDE.md) ([Español](BUILD-GUIDE.es.md) · [Français](BUILD-GUIDE.fr.md)) · [docs/WIRING.md](docs/WIRING.md)
5. **Running a farm cooperative or 2-day local build workshop?** See **[docs/COOP-WORKSHOP.md](docs/COOP-WORKSHOP.md)** (shared 6-module hub model, maintenance schedule, and workshop outline).
6. **Live 6-Module Interactive Simulator Lab:** `https://open-agroecology-modules.yamesai.workers.dev/`
7. **Unified Ecosystem Hub (1-Click WebSerial Flasher):** `https://open-alternative-energy.yamesai.workers.dev/#flasher`

---

## Repository Map

| Path | What It Is |
| :--- | :--- |
| [START-HERE.md](START-HERE.md) | **Complete beginner's guide** (zero jargon, visual tools list, 10-min first win, iFixit steps, photo safety check, troubleshooting) |
| [SHOPPING-GUIDE.md](SHOPPING-GUIDE.md) | Printable **EN / ES / FR "Show This to the Shopkeeper"** store cards + 21-item BOM & salvage checklist |
| [SAFETY.md](SAFETY.md) | Mandatory 12 V solar, food-hygiene, biochar CO, HV fence isolation & pollinator rules ([ES](SAFETY.es.md) · [FR](SAFETY.fr.md)) |
| [BUILD-GUIDE.md](BUILD-GUIDE.md) | Step-by-step build guide for Stage 0 + Modules 1–6 ([ES](BUILD-GUIDE.es.md) · [FR](BUILD-GUIDE.fr.md)) |
| [BOM.csv](BOM.csv) | 15-column country-adaptable circularity bill of materials (`21 items`) |
| [docs/COOP-WORKSHOP.md](docs/COOP-WORKSHOP.md) | Cooperative & micro-enterprise 6-module hub model, preventive maintenance schedule & 2-day workshop outline |
| [docs/WIRING.md](docs/WIRING.md) | Pinouts and wiring diagrams for ESP32 and Raspberry Pi Pico 2 across all 6 modules |
| [docs/TELEMETRY.md](docs/TELEMETRY.md) | Open `$AEM,1` CSV telemetry protocol (`M0`–`M6`) and fault bitmask |
| [docs/SDG-IMPACT.md](docs/SDG-IMPACT.md) | Honest UN SDG mapping (`sdg-impact-v1`, `"verified": false`) |
| [firmware/](firmware/) | ESP32 / Pico 2 firmware (PlatformIO, C++11) + 10 native Unity unit tests |
| [dashboard/](dashboard/) | Python `$AEM,1` logger & `sdg-impact-v1` exporter ([`agro_logger.py`](dashboard/agro_logger.py)) + pytest suite |
| [cad/](cad/) | Parametric OpenSCAD mounts (`agro_mounts.scad`) for PETG/ASA printing |
| [sim/](sim/) | Browser 6-module physics simulator + Node physics tests |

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
