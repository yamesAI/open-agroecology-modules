# Mandatory Safety & Food-Hygiene Rules (`SAFETY.md`)

> **Disclaimer:** `open-agroecology-modules` provides open-source educational plans, firmware, and simulations (**NOT** UL, CE, FCC, USDA NOP, FDA, or carbon-credit certified). You assume full responsibility for safe construction, food hygiene, and fire prevention.

---

## 1. 12 V Solar & Battery Electrical Safety (All Modules)

- **🔴 Mandatory 10 A Fuse on RED (+) Wire:** Install a **10 A inline blade fuse** within **15 cm (6 inches)** of the battery positive (`+`) terminal. Even a 12 V battery can melt thin wires and start a fire if shorted!
- **🔴 Low-Voltage DC Only (12 V):** Never connect household wall AC power (`120 V / 230 V`) to the MOSFET boards, pumps, or enclosure. Stay strictly on **12 V DC solar/battery** power.
- **🟡 Flyback Diode Protection:** Always install a `1N5408` diode across every 12 V pump, solenoid valve, or blower motor (**silver stripe facing `+12 V`**) so voltage spikes do not destroy the \$5 controller.
- **🟢 Keep Water Out of Electronics:** Mount the IP65 box with all cable glands pointing **downward** and add a U-shaped drip loop to every cable before it enters the box.

---

## 2. Module 1 — Solar Dryer Food & Seed Safety (Aflatoxin & Mold Guard)

- **⚠️ Aflatoxin Danger (Grains, Maize, Peanuts, Cacao, Coffee):** Incomplete drying or sealing warm/damp crops in plastic bags breeds *Aspergillus* mold, which produces invisible, heat-stable **aflatoxins** (liver carcinogen).
  - Never seal dried crops while still warm; let them cool in dry air first.
  - Confirm dryness with a pinch/snap test or a cheap grain moisture meter (**< 12% moisture for grains/coffee; < 8% for cacao/nuts/seeds**) before airtight storage.
- **🟢 Food-Safe Cabinet Materials Only:** Use **untreated wood**, food-grade stainless steel mesh trays, and clean glass/UV greenhouse plastic. **NEVER** use pressure-treated lumber, painted scrap wood, galvanized zinc mesh (leaches with acidic fruits like tomatoes/mangoes), or `MB` (methyl-bromide) pallets! Look only for `HT` (heat-treated) stamps.
- **🟢 Seed Viability Ceiling:** Keep heirloom saving seeds **≤ 38 °C (100 °F)**; temperatures above 43 °C rapidly destroy germination.

---

## 3. Module 2 — Agroforestry Nursery Mist Safety

- **🟢 Clean Water Source Only:** Use rainwater filtered through a **120-mesh strainer** (or Kit 05 UV-treated rainwater). Untreated pond/sewage water aerosolized as fine mist can carry *Legionella* bacteria — avoid breathing dense mist directly.
- **🟢 Never Run Pump Dry:** Always mount a float switch or check reservoir water before continuous operation; dry-running diaphragm pumps overheats seals.
- **🟡 Pressure Relief:** Keep mist tubing rated ≥ 120 PSI and never point nozzles toward electrical boxes.

---

## 4. Module 3 — Compost & Kon-Tiki Biochar Kiln Safety

- **🔴 Compost Pathogen-Kill Honesty:** Logging **≥ 55 °C (131 °F) for 72+ hours** is a strong thermophilic indicator (modeled after USDA NOP PFRP rules), **not** an official laboratory or organic-certifier audit. Never use raw carnivore/human waste in food-crop compost without certified sanitation protocols.
- **🔴 Spontaneous Combustion Guard:** Large dry compost piles exceeding **75–80 °C** can smolder and ignite! Our firmware triggers an **OVER-TEMP ALARM** at `70 °C` and forces cooling aeration — if a pile ever exceeds `75 °C`, wet and spread it immediately.
- **🔴 Biochar Kiln Fire, Burn & Carbon Monoxide (CO) Safety:**
  - Operate Kon-Tiki / flame-curtain biochar kilns **strictly outdoors**, at least **10 m (33 ft)** from buildings, dry brush, overhanging trees, and fuel, on bare mineral soil, with a **water hose / 200 L quench drum** ready BEFORE lighting.
  - **NEVER** breathe kiln smoke or run any pyrolysis kiln indoors (lethal **carbon monoxide** risk).
  - Keep the plastic electronics box at least **1.5 m away** from the hot steel kiln wall (only the stainless braided K-type probe touches the outer kiln clamp).
  - Quench biochar thoroughly from the bottom up until zero steam/red embers remain; never store freshly quenched biochar indoors for 48 hours (re-ignition risk).
