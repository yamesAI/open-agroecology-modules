# Start Here — Complete Beginner Guide (Zero Experience Needed!)

**Never wired electronics or written a line of code? You are in the right place.**

One **\$5 controller brain** runs **all 6 off-grid farming modules** (7 operating modes) on safe 12 V solar power. Build only the **1 module** your farm needs first, then add more later!

> **Safety First:** Read [SAFETY.md](SAFETY.md) ([Español](SAFETY.es.md) · [Français](SAFETY.fr.md)) before connecting a battery or lighting a kiln. These open plans are educational and **not certified**.

---

## Can I Build This With Zero Experience?

- **Time needed:** 30 minutes for the shared core box, plus 1–3 hours for your first module.
- **Coding or soldering required?** **No!** Flash the brain in 1 click from your web browser and connect wires with screw terminals.
- **Skill Honesty Badges used in every guide:**
  - 🟢 **Anyone Can Do This:** Simple hand tools and zero prior experience.
  - 🟡 **DIY with Care or Local Shop Help:** Ask a local carpenter, plumber, or solar shop for 15 minutes of help if unsure.
  - 🔴 **Never Improvise:** Never connect household wall AC (alternating current, `120 V / 230 V`) or skip the `10 A` fuse. Never light a biochar kiln indoors or build a DIY electric fence shock generator.

---

## Visual Tools List (Household Basics)

| Tool | What You Use It For | Need to Buy? |
| :--- | :--- | :--- |
| 🪛 **Small Phillips & flat screwdrivers** | Tightening screw terminals and box lids | Probably already at home |
| ✂️ **Wire strippers or strong scissors** | Trimming wire insulation and zip ties | \$5 at any hardware store |
| 📏 **Tape measure & marker** | Cutting wood, PVC (plastic water pipe), or Coroplast | Already at home |
| 🔌 **\$10 basic digital multimeter** | Checking `5.0 V` power before plugging in the brain | Borrow or buy once — saves \$5 brains! |
| 🔩 **Hand drill + `6 mm` / hole bits** | Drilling bottom cable glands and compost air holes | Borrow or ask local hardware shop |
| 📱 **Any phone or laptop + USB data cable** | 1-click brain install + Phone Photo Safety Check | Already in your pocket |

---

## What You Can Build (Pick 1 of 6 Modules to Start)

1. **Module 1 — Solar Crop, Coffee, Cacao & Seed Dryer** 🟢
   - Moves sun-warmed air over your harvest while blocking dust, rain, and insects.
   - Closes a night flap automatically so damp night air never re-wets dry crops.
   - Caps seed heat at `≤ 38 °C` so heirloom seeds still sprout.
2. **Module 2 — Tree Nursery Smart Mist Controller** 🟢
   - Watches **VPD** (Vapor Pressure Deficit — how thirsty the air feels) and fires gentle 5–15 second mist bursts.
   - Helps fruit, nut, and shade-tree cuttings root without rotting.
   - Automatically toughens young trees over 14 days before outdoor planting.
3. **Module 3 — Compost Blower & Biochar Kiln Monitor** 🟡 / 🔴
   - Runs **ASP** (Aerated Static Pile — blown-air compost) with a 12 V fan so you never shovel-turn heavy piles.
   - Logs hours above `55 °C` to kill weed seeds and bad germs while cooling piles before `68 °C`.
   - Clamps a high-heat wire onto the outside of an outdoor **Kon-Tiki biochar kiln** (`450–650 °C`).
4. **Module 4 — Open FluxBox Soil CO₂ & Water Infiltration Lab** 🟢
   - Uses a real **NDIR** (optical gas) sensor inside a `200 mm` PVC collar to measure soil **CO₂** (carbon dioxide gas).
   - Pairs with a simple water-ring timer to measure how fast rain soaks into your soil (`mm/hr`).
5. **Module 5 — Silvopasture Fence-Fault & Water-Trough Guardian** 🟡 / 🔴
   - Listens **without touching bare wire** to your *existing certified* commercial fence energizer (`IEC` safety-approved) to catch shorted wires fast.
   - Checks livestock water troughs with a dry ultrasonic sensor and sends **LoRa** (long-range farm radio, zero cell fees) alerts.
6. **Module 6 — Zero-Pesticide Solar Pheromone IPM Camera Trap** 🟢
   - Supports **IPM** (Integrated Pest Management — targeted non-toxic pest control) using species-specific scents, never bee-killing **UV** (ultraviolet) bug zappers.
   - Snaps dawn and dusk sticky-card photos and tracks **GDD** (heat-based pest calendar). Use this to time natural controls (*Bt*, wasps, neem).

---

## Visual Overview Posters (Print or Save to Phone)

| Modules 1–3 Overview | Modules 1–3 Safe 12 V Setup |
| :---: | :---: |
| ![Modules 1-3 Overview](docs/images/agro-3-modules-overview.jpg) | ![Modules 1-3 Safe Setup](docs/images/agro-step-by-step-guide.jpg) |

| Modules 4–6 Overview | Modules 4–6 Safe Field Setup |
| :---: | :---: |
| ![Modules 4-6 Overview](docs/images/agro-modules-4-5-6-overview.jpg) | ![Modules 4-6 Safe Setup](docs/images/agro-modules-4-5-6-safety-steps.jpg) |

---

## Step 1: Your 10-Minute First Win (No Coding, No Software Installs!) 🟢

**Parts needed right now:** 1× `ESP32` or `Raspberry Pi Pico 2` brain board, 1× **USB** (standard phone/laptop plug) data cable.
**Tools needed right now:** Any laptop or Android phone with Chrome or Edge browser.

1. Plug the \$5 brain board into your computer with a **data** USB cable (charge-only cables will not show up).
2. **Install the free brain software in 1 click:**
   - **ESP32:** Open Chrome or Edge → visit `https://open-alternative-energy.yamesai.workers.dev/#flasher` → pick **Agroecology Modules (v1.1.0)** → click **Install**.
   - **Pico 2:** Hold the tiny white `BOOTSEL` button while plugging in USB → drag-and-drop `open-agroecology-modules-pico2.uf2` onto the `RP2350` drive like copying a photo.
3. Optional: Plug in the 4-wire **OLED** (tiny glowing text screen), matching `+` to `3.3V` and `−` to `GND`.

> **✋ Stop-and-Check (30 seconds):**
> - Does the OLED screen (or USB Serial Monitor) print live `$AEM,1` numbers and switch modes `M0`–`M6`?
> - If yes, celebrate — your brain works! Unplug USB before wiring power.

---

## Step 2: Buy Local Parts Without Guessing 🟢

Open **[SHOPPING-GUIDE.md](SHOPPING-GUIDE.md)** on your phone or print it on plain paper.

- Every part is grouped by **real local store** (hardware/farm shop, solar/battery shop, electronics shop, 3D print shop).
- Each store card is written in **English, Español, and Français** with a **`❌ DO NOT BUY IF`** anti-mistake guard.
- Buy only the **Shared Core** items plus your chosen **1 module**.

---

## Step 3: Build the Rain-Tight Core Box (Battery UNPLUGGED!) 🟢 / 🟡

**🛑 ORDER GUARD:** Keep the 12 V battery **UNPLUGGED and across the room** until Step 4 passes!

**Parts needed right now:** **IP65** (rain-tight plastic) box, 6× cable glands, `10 A` inline fuse, `12 V→5 V` buck converter, **MOSFET** (electronic 12 V power switch) boards, `1N5408` diodes.
**Tools needed right now:** Hand drill, small screwdriver, wire strippers, \$10 multimeter.

1. Drill all 6 cable glands along the **bottom wall only** so rain drips off U-shaped cable loops, never inside the box.
2. Put the **`10 A` inline blade fuse** on the **RED (`+`)** battery wire within `15 cm` of the battery terminal.
3. Wire a `1N5408` diode across every 12 V fan, pump, valve, or blower with the **silver stripe touching the `+12 V` red wire**.

> **✋ Stop-and-Check (30 seconds):**
> - Gently tug every screw-terminal wire — zero wires should pull loose.
> - Check that **no stray copper hairs** poke out next to neighboring terminals.
> - Confirm you are using a sealed 12 V battery with a built-in **BMS** (Battery Safety Board) or sealed deep-cycle battery.

---

## Step 4: 📸 30-Second Phone Photo AI Safety Check (BEFORE Connecting Battery!)

Before touching the red wire to the 12 V battery, snap **one bright overhead photo** of your open control box. Show a local solar technician or paste it into Gemini / any vision AI with this exact prompt:

> *"I am a beginner building a 12 V solar off-grid farming controller (open-agroecology-modules) and have NOT connected the battery yet. Please inspect my wiring photo for dangerous mistakes: (1) Is there a 10 A inline fuse on the RED (+) wire within 15 cm of the battery? (2) Are any stray copper wire strands touching neighboring terminals? (3) Are RED (+) and BLACK (−) wires consistent across the solar controller, 12 V→5 V converter, and MOSFET switch boards? (4) Is the silver stripe on every 1N5408 diode facing the +12 V red side across any pump, fan, or valve? Reply PASS or list every fix in plain everyday English."*

---

## Step 5: Verify `5.0 V` First, Then Test Your Module 🟢 / 🟡

**Parts needed right now:** 12 V battery, your chosen module sensors/actuators.
**Tools needed right now:** \$10 multimeter, small screwdriver.

1. Connect the 12 V battery **with the \$5 brain unplugged** and measure the buck converter output — it **must read `5.0 V ± 0.1 V`**.
2. Disconnect power, plug in the \$5 brain and your module sensors following [BUILD-GUIDE.md](BUILD-GUIDE.md) ([ES](BUILD-GUIDE.es.md) · [FR](BUILD-GUIDE.fr.md)), then reconnect power.
3. Set the **DIP** (tiny mode-selector) switch or send `M0`–`M6` over USB to pick your module.

> **✋ Stop-and-Check (Pick Your Module's 30-Second Test):**
> - **Dryer (`M0`):** Breathe on outside sensor `SHT40 #1` → night flap closes (`DEW LOCK`).
> - **Nursery (`M1`):** Lift tank float switch → pump stops immediately; verify **NC** (Normally-Closed — shuts off on power loss) valve stops dripping.
> - **Compost/Biochar (`M2`/`M3`):** Dip compost probe in ice water → reads `~0 °C`. Keep biochar kiln outdoors `≥ 10 m` clear with `200 L` water ready.
> - **FluxBox (`M4`):** Hold lid outdoors 3 minutes → CO₂ settles near `~420 ppm` with gentle **PWM** (slow speed) fan spinning.
> - **Silvopasture (`M5`):** Keep the certified energizer **OFF** while clipping the insulated sleeve behind the `10 MΩ` resistor and **TVS** (surge-clamp) diode. Turn it ON and test a short alert with a grounded insulated probe.
> - **IPM Trap (`M6`):** Confirm a crisp sticky-card photo at `16 cm` focus under warm-white diffused **LED** (light-emitting diode) light.

---

## Plain-English Troubleshooting ("If Something Goes Wrong")

| What You See | Most Likely Cause | 1-Minute Fix |
| :--- | :--- | :--- |
| **Screen stays completely black** | Blown `10 A` fuse, loose `5 V` wire, or charge-only USB cable | Check the `10 A` fuse on the red wire; confirm `5.0 V` at buck output; swap to a USB **data** cable. |
| **Dryer fan runs, but crops stay damp overnight** | Night-dew flap stuck open or two sensors swapped | Put `SHT40 #1` outside in the shade and `SHT40 #2` inside the top exhaust. |
| **Nursery pump buzzes, but no mist comes out** | Clogged `0.2 mm` brass nozzle or empty water tank | Rinse the 120-mesh strainer and soak brass nozzles in household vinegar for 20 minutes. |
| **Compost probe reads `-127 °C` or `85 °C` forever** | Loose probe wire or missing `4.7 kΩ` resistor | Check the `4.7 kΩ` resistor between Data (`YELLOW`) and `3.3 V` (`RED`), then test in ice water (`0 °C`). |
| **Biochar kiln probe reads `NAN` or drops as fire heats** | K-type probe wires wired backward (`+` / `−`) | Swap the two thermocouple wires on the green `MAX6675` screw terminal block. |
| **FluxBox CO₂ reads flat or crazy numbers** | Bought a cheap smell-type `eCO2` chip or lid gasket leaks air | Use a true optical NDIR (`SCD41`/`MH-Z19B`), press the closed-cell rubber foam lid tight, and zero 3 min outdoors. |
| **Silvopasture shows `FAULT_FENCE_SHORT` constantly** | Pickup sleeve too loose, real fence weed short, or energizer OFF | Turn energizer OFF, check insulated sleeve snugness, clear weeds touching fence, re-check commercial energizer. |
| **IPM trap photos are dark, blurry, or empty** | Lens not at `16 cm` focus, LED off, or wrong pheromone | Measure `16 cm` lens-to-card distance, verify 5 V warm-white LED ring, match lure to local pest species. |

---

## Next Steps

1. Print or save **[SHOPPING-GUIDE.md](SHOPPING-GUIDE.md)** (English, Español, Français) before visiting local stores.
2. Read **[SAFETY.md](SAFETY.md)** ([Español](SAFETY.es.md) · [Français](SAFETY.fr.md)) — takes 3 minutes and prevents fires, spoiled harvests, and dead batteries.
3. Follow **[BUILD-GUIDE.md](BUILD-GUIDE.md)** ([Español](BUILD-GUIDE.es.md) · [Français](BUILD-GUIDE.fr.md)) or host a community workshop using **[docs/COOP-WORKSHOP.md](docs/COOP-WORKSHOP.md)**!
