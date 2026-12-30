# Local Cooperative & Micro-Enterprise Workshop Blueprint (`SDG 2, 4, 8, 12, 13, 15`)

> **Open-Plans Model:** All hardware schematics, firmware, CAD, simulators, and documentation in this repository are MIT-licensed and free to build. Farming cooperatives, rural youth maker hubs, agroforestry nurseries, and local solar technicians can earn sustainable livelihoods by running **shared drying, seedling, compost/biochar, soil-testing, pasture-monitoring, and local kit-assembly services**—without SaaS subscriptions or vendor lock-in.

---

## 1. Shared Cooperative & Micro-Enterprise Hub Model

Because all 6 agroecology modules run on the **same \$5 `ESP32` / `Raspberry Pi Pico 2` brain + 12 V solar bus**, a single rural cooperative or village agri-tech workshop can deploy modular shared infrastructure serving 15–80 smallholder households:

1. **Units of cooperative service (all 6 modules):**
   - **Module 1 (Solar Crop, Coffee, Cacao & Seed Dryer):** Pay-per-tray or pay-per-kilogram cooperative drying service priced well below the 30–50% open-sun spoilage and aflatoxin rejection loss; separate heirloom seed batches capped at `≤ 38 °C`.
   - **Module 2 (Community Agroforestry & Syntropic Tree Nursery):** Shared VPD mist propagation bench supplying drought-hardened fruit, nut, and native timber saplings to member farms and regional reforestation projects.
   - **Module 3 (Village Compost ASP & Kon-Tiki Biochar Soil Hub):** Turns market/crop residues and woody prunings into pathogen-checked (`≥ 55 °C` PFRP-logged) compost and quenched biochar-compost blends sold locally by the sack.
   - **Module 4 (Shared Open FluxBox Soil CO₂ & Infiltration Kit):** One portable ~\$80–\$125 PVC chamber rotated across member farms every season to benchmark soil biological activity and water infiltration (`mm/hr`) as cover crops and compost take hold.
   - **Module 5 (Silvopasture Fence & Trough Guardian):** Shared rotational-grazing monitor watching *existing IEC-certified* fence energizers and livestock water troughs over fee-free LoRa (`3–8 km`), protecting young agroforestry trees and grazing herds.
   - **Module 6 (Community Zero-Pesticide Pheromone IPM Network):** Orchard/valley early-warning network tracking daily pest trap counts and Growing Degree Days (`GDD`) so neighbors time *Bt*, *Trichogramma* wasps, or neem together instead of calendar spraying.
2. **Role of open telemetry (`$AEM,1` & `sdg-impact-v1`):**
   - Every controller streams plain-text `$AEM,1` CSV telemetry over USB Serial (`115200 baud`) compatible with [dashboard/agro_logger.py](../dashboard/agro_logger.py), `farmOS`, and `OpenTEAM` (see [TELEMETRY.md](TELEMETRY.md)).
   - Aggregated `sdg-impact-v1` logs give buyers, agricultural cooperatives, and grant programs transparent records of drying logs, PFRP compost hours, nursery uptime, and soil benchmarks—always honestly marked **`"verified": false`** (not certified carbon credits or lab food-safety certificates; see [SDG-IMPACT.md](SDG-IMPACT.md)).
3. **Preventive maintenance schedule (local technician job):**
   - **Weekly:** Brush dust off solar panels; inspect 12 V battery voltage and `10 A` inline fuse; clean dryer intake mesh and check night-dew flap; flush nursery `120-mesh` strainer; check livestock trough physically during hot weather; swap IPM sticky cards and inspect lure placement.
   - **Monthly:** Check IP65 bottom cable glands, drip loops, and screw-terminal tightness; wipe nursery leaf-wetness pad and soak clogged `0.2 mm` brass mist nozzles in vinegar; clear perforated PVC compost aeration holes between piles; inspect FluxBox EPDM lid gasket and verify `~420 ppm` outdoor zero; verify Silvopasture non-contact pickup insulation (`≥ 10 mm` clearance / insulated sleeve intact) with commercial energizer **OFF**.
   - **Seasonally:** Verify compost `DS18B20` probe in ice water (`0.0 °C`) and boiling water (`100 °C`); inspect `MAX6675` braided K-type thermocouple sheath and test kiln quench drum/hose readiness; replace torn UV greenhouse poly film on dryer cabinet; inspect `1N5408` flyback diodes and battery health; back up seasonal CSV logs before archiving.

---

## 2. Two-Day Local Build Workshop Outline (`SDG 2, 4, 8, 12, 13, 15`)

- **Day 1 (Safety, Shared Core Box & Bench Dry-Run):**
  - Review [SAFETY.md](../SAFETY.md) ([Español](../SAFETY.es.md) · [Français](../SAFETY.fr.md)): `10 A` fuse within `15 cm` of battery `+`, strictly `12 V DC` (never mains AC), food-safe wood/aflatoxin moisture limits, outdoor `≥ 10 m` biochar kiln & CO safety, and **never** building a DIY electric fence energizer (`IEC 60335-2-76`).
  - Assemble the **Stage 0 Shared Core Box** (bottom PG9/PG11 glands, `10 A` fuse, `12 V → 5 V` buck verified at `5.0 V ± 0.1 V` *before* connecting the MCU, `1N5408` flyback diodes with silver stripe on `+12 V`).
  - Flash the `ESP32` (1-click WebSerial flasher) or `Raspberry Pi Pico 2` (`.uf2` drag-and-drop), verify live `$AEM,1` telemetry and mode switching (`M0`–`M6`), and complete the Phone Photo Safety Check in [START-HERE.md](../START-HERE.md) before connecting any 12 V battery.
- **Day 2 (Field Module Assembly & Commissioning Checks):**
  - Split participants into module teams (Dryer `M0`, Nursery Mist `M1`, Compost ASP `M2` / Biochar `M3`, Open FluxBox `M4`, Silvopasture Guardian `M5`, Pheromone IPM Trap `M6`) following [BUILD-GUIDE.md](../BUILD-GUIDE.md).
  - Run mandatory Stop-and-Check commissioning tests for each built module:
    - **Dryer (`M0`):** Breathe on intake `SHT40 #1` → confirm servo closes (`DEW LOCK`).
    - **Nursery (`M1`):** Confirm fine fog plume, zero leaks, and dry-tank float stops pump immediately.
    - **Compost/Biochar (`M2`/`M3`):** Ice-water `0 °C` check on `DS18B20`; warm-tip test on `MAX6675` K-type probe; confirm `200 L` quench water ready before any outdoor kiln lighting.
    - **Open FluxBox (`M4`):** 3-minute outdoor `~420 ppm` zero check + 120-second linear-slope run + paired `150 mm` single-ring water infiltration test.
    - **Silvopasture (`M5`):** With certified commercial energizer **OFF**, inspect non-contact sleeve + `10 MΩ` / `3.3 V` TVS isolation; power energizer ON, verify `> 5 kV` proxy, and trigger `FAULT_FENCE_SHORT` within 5 s via grounded insulated test probe.
    - **IPM Trap (`M6`):** Confirm crisp dawn/dusk sticky-card photo at `16 cm` focus with warm-white diffused LED (no UV) and species-specific pheromone lure mounted.
  - Hand over the printed [SHOPPING-GUIDE.md](../SHOPPING-GUIDE.md) and Weekly/Monthly maintenance checklist to the cooperative's designated local technician.
