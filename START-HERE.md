# Start Here — Complete Beginner Guide (Zero Engineering Experience Needed)

Welcome! You do **not** need to know how to code, solder circuit boards, or read engineering schematics to build these farming modules. One **\$5 controller brain** runs **all three modules** — you build only the module your farm or garden needs first, then expand later.

---

## What You Can Build (Pick 1 to Start)

1. **Module 1 — Solar Crop, Coffee, Cacao & Seed Dryer** 🟢
   - Keeps sun-warmed air moving over your harvest while blocking dust, rain, and insects.
   - Automatically **closes the air flap at night** so damp night air does not re-wet your seeds or herbs.
   - Stops overheating above **38–42 °C** so heirloom seeds still sprout and medicinal herbs keep their nutrients.
2. **Module 2 — Tree Nursery Smart Mist Controller** 🟢
   - Fires gentle **5 to 15 second mist bursts** only when the air gets dry and leaves finish drying.
   - Helps fruit, nut, and agroforestry tree cuttings grow roots without rotting from too much water.
   - Automatically toughens ("hardens") young trees over 14 days before planting them outdoors.
3. **Module 3 — Compost Blower & Biochar Kiln Monitor** 🟢 / 🟡
   - Pushes fresh air into a compost pile with a small 12 V fan so you **do not have to shovel-turn the pile**.
   - Counts consecutive hours above **55 °C (131 °F)** to kill weed seeds and bad germs, while cooling the pile if it nears **68 °C** so good soil fungi survive.
   - Clips a high-heat wire onto the outside of a **Kon-Tiki biochar kiln** to watch the **450–650 °C** char zone safely from a distance.

---

## Skill Honesty Badges Used Across Every Guide

- 🟢 **Anyone Can Do This:** Screwdriver, wire strippers, scissors, and a tape measure.
- 🟡 **DIY with Care or Local Shop Help:** Ask a local carpenter, plumber, or solar/electronics repair shop for 15 minutes of help if unsure.
- 🔴 **Never Improvise:** Never wire to household wall AC power (120 V/230 V), never run a biochar kiln indoors or near dry grass, and never skip the **10 A fuse** on the red battery wire.

---

## Visual Overview Posters

![3 Agroecology Modules on One $5 Brain](docs/images/agro-3-modules-overview.jpg)

![Step-by-Step Safe Assembly Guide](docs/images/agro-step-by-step-guide.jpg)

---

## Your 10-Minute First Win (No Coding, No Software Installs!)

Before buying pumps, fans, or wood, test your **\$5 controller brain** at the kitchen table:

1. **Plug in USB:** Connect your `ESP32` (or `Raspberry Pi Pico 2`) to any laptop or Android phone using a normal **data USB cable**.
2. **Install the free brain software in 1 click:**
   - **ESP32:** Open Chrome or Edge → visit `https://open-alternative-energy.yamesai.workers.dev/#flasher` → pick **Agroecology Modules (v1.0.0)** → click **Install**.
   - **Pico 2:** Hold the small white `BOOTSEL` button while plugging in USB → drag-and-drop `open-agroecology-modules-pico2.uf2` onto the `RP2350` drive just like copying a photo.
3. **Watch it come alive:** The OLED screen (or USB Serial monitor) immediately prints live readings and lets you flip between **DRYER**, **NURSERY**, and **COMPOST/BIOCHAR**.

---

## Stop-and-Check: Phone Photo Safety Check (Do Before Connecting Battery!)

Before you touch the red battery wire to the 12 V battery, snap **one clear photo** of your open control box and paste it into any AI assistant (or show a local electrician/solar technician) with this exact checklist prompt:

> *"I am building a 12 V solar off-grid farming controller (open-agroecology-modules). Please check my wiring photo BEFORE I connect the battery: (1) Is there a 10 A inline fuse on the RED (+) wire within 15 cm of the battery? (2) Are any stray copper strands touching neighboring screw terminals? (3) Are RED (+) and BLACK (-) polarities consistent across the solar charge controller, 12 V→5 V buck converter, and MOSFET switch boards? (4) Is the diode silver stripe facing the +12 V side across any pump, fan, or solenoid? Tell me PASS or list every fix in plain English."*

---

## Plain-English Troubleshooting ("If Something Goes Wrong")

| What You See | Most Likely Cause | 1-Minute Fix |
| :--- | :--- | :--- |
| Screen stays completely black | Loose USB/5 V wire or blown 10 A fuse | Check the 10 A fuse on the red battery wire; confirm 5 V buck converter outputs `5.0 V` before plugging in the brain. |
| Dryer fan runs, but crops stay damp overnight | Night-dew flap (damper) stuck open or sensors swapped | Verify `SHT40 #1` is on the **outside air intake** and `SHT40 #2` is inside the **exhaust chamber**. |
| Nursery mist pump buzzes but no mist comes out | Clogged 0.2 mm brass nozzle or empty tank | Rinse the 120-mesh inline strainer and soak brass nozzles in household vinegar for 20 minutes. |
| Compost probe reads `-127 °C` or `85 °C` forever | Loose probe wire or missing `4.7 kΩ` resistor | Check the `4.7 kΩ` resistor between probe Data (`YELLOW`) and `3.3 V` (`RED`), then test tip in ice water (must read ~`0 °C`). |
| Biochar kiln probe reads `NAN` or drops as fire heats up | K-type probe wires reversed (`+` / `-`) | Swap the two thermocouple wires at the `MAX6675` green screw terminal block. |

---

## Next Steps

1. Print or save [SHOPPING-GUIDE.md](SHOPPING-GUIDE.md) (English, Español, Français) to buy parts at local hardware, farm, and solar shops.
2. Read [SAFETY.md](SAFETY.md) (takes 3 minutes — prevents fires, spoiled food, and dead batteries).
3. Follow [BUILD-GUIDE.md](BUILD-GUIDE.md) step by step!
