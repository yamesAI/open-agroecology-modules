# Mandatory Safety, Food-Hygiene & Field Rules (`SAFETY.md` — Modules 1–6)

> **Disclaimer:** `open-agroecology-modules` provides free MIT educational hardware plans, firmware, and simulators (**NOT** UL, CE, FCC, USDA NOP, IEC 60335-2-76, or carbon-credit certified). You assume full responsibility for safe construction, electrical isolation, food hygiene, and fire prevention.

---

## 1. Shared 12 V Solar & Battery Safety (All 6 Modules)
- **🔴 Mandatory 10 A Fuse on RED (+) Wire:** Place a **10 A inline blade fuse** within **15 cm** of the battery positive (`+`) terminal before closing any circuit.
- **🔴 Strictly 12 V DC Off-Grid:** Never wire `120 V / 230 V` mains AC into these enclosures or MOSFET boards.
- **🟡 Flyback Diode Protection:** Wire a `1N5408` diode across every 12 V fan, pump, solenoid, blower, or siren (**silver stripe facing `+12 V`**).
- **🟢 Bottom Cable Glands & Drip Loops:** Enter IP65 boxes ONLY from the bottom with downward U-shaped drip loops.

---

## 2. Module 1 (Solar Dryer) — Aflatoxin & Food-Safe Materials
- **⚠️ Aflatoxin Prevention:** Never seal warm or damp grains/coffee/cacao/peanuts in airtight bags. Cool first and confirm safe dry moisture (`< 12%` grains/coffee, `< 8%` cacao/nuts/seeds) to prevent carcinogenic *Aspergillus* aflatoxin mold.
- **🟢 Untreated Food-Safe Materials Only:** Use untreated wood (`HT` heat-treated pallets only — NEVER `MB` chemical pallets, pressure-treated lumber, or galvanized zinc mesh with acidic fruit).
- **🟢 Seed Germination Cap:** Keep saving seeds `≤ 38 °C`.

## 3. Module 2 (Tree Nursery Mist) — Clean Water & Pump Guard
- **🟢 Clean Filtered Water Only:** Filter rainwater through a **120-mesh strainer** (or Kit 05 UV-C water). Never mist sewage/stagnant pond water (*Legionella* aerosol hazard).
- **🟢 Normally-Closed Valve & Float Switch:** Always use an NC solenoid + tank level switch so empty tanks never burn out the pump and power loss never floods saplings.

## 4. Module 3 (Compost ASP & Biochar Kiln) — Fire & CO Safety
- **🔴 Compost Spontaneous Combustion:** Our firmware triggers `100%` cooling at `68 °C` and alarm at `72 °C`. If a large pile ever exceeds `75 °C`, wet and spread it immediately.
- **🔴 Biochar Kiln Outdoor & Carbon Monoxide (CO) Rule:** Run Kon-Tiki kilns **strictly outdoors ≥ 10 m clear** of buildings, trees, and dry grass with a **200 L water quench drum / hose ready BEFORE lighting**. Never breathe smoke or run indoors (lethal CO). Keep electronics `≥ 1.5 m` from the hot cone and wait 48 hours after bottom-up quenching (`< 60 °C`) before storing char near structures.

---

## 5. Module 4 (Open FluxBox Soil CO₂ Lab) — Calibration & Honesty
- **🟢 Honest Scientific Boundaries:** Open FluxBox measures **relative biological soil respiration** ($\mu\text{mol}\,\text{m}^{-2}\,\text{s}^{-1}$) and **single-ring infiltration (`mm/hr`)** for farmer self-benchmarking (`"verified": false`). It is **NOT** a certified carbon-credit registry MRV audit.
- **🟢 Zero-Drift Check:** Let the NDIR CO₂ sensor run in clean outdoor air (`~420 ppm`) for 3 minutes before each plot session; never submerge the sensor lid in water.

## 6. Module 5 (Silvopasture Fence & Trough Guardian) — High-Voltage Isolation 🔴
- **🔴 NEVER BUILD A DIY ELECTRIC FENCE SHOCK ENERGIZER:** High-voltage livestock energizers are strictly safety-regulated (`IEC 60335-2-76` pulse duration & energy limits to prevent fatal electrocution). Always buy a **certified commercial solar energizer** and use Module 5 strictly as a **non-contact capacitive/inductive pulse monitor**!
- **🔴 Galvanic Isolation Required:** Never wire the fence conductor directly to an ESP32/Pico 2 pin. Clip the insulated pickup sleeve **over the insulated lead-out cable** (or maintain `≥ 10 mm` air-gap dielectric separation) behind a `10 MΩ` high-voltage resistor + `3.3 V` TVS diode clamp + optocoupler, and turn the commercial energizer **OFF** before clipping or servicing!
- **🟢 Livestock Welfare:** Never rely solely on remote alerts — physically check herd water troughs regularly during extreme heatwaves.

## 7. Module 6 (Zero-Pesticide Pheromone IPM Trap) — Pollinator Protection
- **🟢 Target-Specific Lures Only:** Use species-specific insect pheromones (e.g., Fall Armyworm, Codling Moth, Fruit Fly) and avoid bright UV bug-zapper lights that kill beneficial moths, lacewings, and pollinators.
- **🟢 Biological Control First:** When daily pest count crosses the Economic Action Threshold, deploy **biological controls** (*Bacillus thuringiensis*, *Trichogramma* wasps, neem/kaolin clay, hand-picking) at dusk after honeybees return to hives.
