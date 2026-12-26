# Step-by-Step Modular Build Guide (`BUILD-GUIDE.md` — Modules 1–6)

Build the **Shared Core Box (Stage 0)** once (30 minutes), then plug in any of the **6 modules** your farm needs — or swap modes anytime with the DIP switch or USB serial commands `M0`–`M6`!

---

## Stage 0 — Shared Core Box (Required for All 6 Modules) 🟢
1. **Bottom Cable Glands Only:** Drill 6× PG9/PG11 glands along the bottom wall of the IP65 box with U-shaped drip loops.
2. **10 A Fuse on RED (+) & Verify `5.0 V` First:** Wire `12 V Battery (+) → 10 A Inline Blade Fuse (<15 cm) → Solar Controller → 12 V→5 V Buck`. Verify `5.0 V ± 0.1 V` with a multimeter *before* attaching the \$5 brain.
3. **MOSFET Flyback Diodes:** Wire `1N5408` diodes across any 12 V motor/solenoid/siren (**silver stripe directly on `+12 V` red wire**).

---

## Module 1 — Solar Crop, Coffee, Cacao & Seed Dehydrator (`M0`) 🟢
1. Build an untreated-wood slanted-glazing cabinet with a 4–6 cm black stone/brick heat-storage bed and food-grade stainless trays.
2. Mount `SHT40 #1` (shaded outside intake), `SHT40 #2` (top exhaust), two 12 V exhaust fans (`CH1`), and the `MG996R` night-dew flap (`GPIO 27`/`GP16`).
3. **Check:** Breathe on intake `SHT40 #1` → confirm servo closes (`DEW LOCK`).

## Module 2 — Agroforestry Tree Nursery VPD Mist Controller (`M1`) 🟢
1. Plumb `Clean Tank → 120-Mesh Strainer → 12 V Diaphragm Pump (CH1) → 12 V NC Solenoid (CH2) → 0.2 mm Brass Mist Nozzles`.
2. Mount `SHT40` in our 3D-printed radiation shield (`cad/agro_mounts.scad`) plus `BH1750` lux + leaf-wetness pad at sapling height.
3. **Check:** Verify fine fog plume with zero dripping fittings and confirm dry-tank float stops pump immediately.

## Module 3 — Compost ASP Blower (`M2`) & Kon-Tiki Biochar Kiln (`M3`) 🟡 / 🔴
1. **Compost ASP:** Drill two rows of `6 mm` holes facing **down** along `1.5–2 m` of `50 mm` PVC under 15 cm woodchips; attach 12 V marine bilge blower (`CH1`); insert 1 m stainless `DS18B20` core probe (verify `0 °C` in ice water first).
2. **Biochar Kiln (OUTDOORS ≥ 10 m CLEAR ONLY):** Clamp stainless-braided K-type thermocouple (`MAX6675`) on the **outer steel cone wall**, keeping electronics `≥ 1.5 m` away. Verify temp rises when warmed; quench thoroughly from bottom up until `< 60 °C`.

---

## Module 4 — Open FluxBox Soil CO₂ & Infiltration Lab (`M4`) 🟢
1. **Cut & Seal PVC Collar:** Cut a `15 cm` length of `200 mm (8 in)` PVC pipe; bevel the bottom edge slightly so it presses `3 cm` into soil cleanly without disturbing roots (leaving `12 cm` headspace = `3.77 L`).
2. **Mount NDIR CO₂ + Mixing Fan in Lid:** Glue closed-cell EPDM foam tape around the lid rim; mount `SCD41` (or `MH-Z19B`), `BME280`, and a gentle 5 V 40 mm fan (`CH1` at 30% PWM — mixes air without blowing soil!).
3. **3-Minute Fresh-Air Zero:** Hold the lid open outdoors until CO₂ stabilizes around `~420 ppm`, then place lid on collar for a **120-second linear-slope run** (`µmol/m²/s`).
4. **Pair Single-Ring Infiltration:** Press a `150 mm` metal/PVC ring `5 cm` into adjacent soil, pour `25 mm` of water (`~442 mL`), and time until surface shine disappears (`mm/hr`).

## Module 5 — Silvopasture Fence-Fault & Trough Guardian (`M5`) 🟡 / 🔴
1. **Turn Certified Commercial Fence Energizer OFF First!** Never build a DIY shock generator.
2. **Clip Non-Contact Pickup Sleeve:** Wrap insulated copper tape cleanly over the insulated lead-out wire (maintaining dielectric insulation) wired through a `10 MΩ` resistor + `3.3 V` TVS clamp + optocoupler into `GPIO 34`/`GP26`.
3. **Mount Dry Trough Sensor & LoRa:** Clamp the IP67 `JSN-SR04T` ultrasonic probe dry above the livestock water trough rim; connect `SX1262`/`RFM95` LoRa + 12 V alert buzzer (`CH2`).
4. **Stop-and-Check Short Test:** Turn commercial energizer back ON, verify `> 5 kV` proxy reading, then touch a grounded insulated test probe to the fence — confirm `FAULT_FENCE_SHORT` fires within 5 seconds!

## Module 6 — Zero-Pesticide Solar Pheromone IPM Camera Trap (`M6`) 🟢
1. **Fold Coroplast Delta Trap:** Score and fold a recycled corrugated polypropylene sheet into a `28 × 20 × 18 cm` triangle roof with removable bottom sticky-card tray (`cad/agro_mounts.scad` camera bracket snaps to roof ridge).
2. **Mount ESP32-S3-CAM + Diffused LED Ring:** Aim lens downward (`16 cm` focus distance) onto the sticky card with 5 V diffused warm-white LED ring (`CH1`) so dawn & dusk photos have crisp uniform lighting (no harsh glare, no UV light that kills bees!).
3. **Hang Target Lure:** Clip species-specific pheromone septum inside the roof, hang at crop-canopy height on the windward orchard edge, and inspect daily counts against your crop's biological action threshold.
