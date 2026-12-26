# Step-by-Step Modular Build Guide (`BUILD-GUIDE.md`)

Build the **Shared Core Box** once (30 minutes), then plug in **Module 1 (Dryer)**, **Module 2 (Nursery Mist)**, or **Module 3 (Compost / Biochar)** — or swap between them anytime with the 3-way mode switch!

---

## Stage 0 — Shared Core Box (Required for All 3 Modules) 🟢

**Tools:** Phillips screwdriver, wire stripper, multimeter.  
**Parts:** IP65 enclosure, ESP32 or Pico 2, 12 V→5 V buck converter, 2× 12 V MOSFET switch boards, 0.96" OLED, 10 A inline fuse.

1. **Drill cable glands on the BOTTOM edge only:** Install 6× PG9/PG11 waterproof cable glands along the bottom wall of the IP65 box so rainwater can never drip inside.
2. **Mount and verify 5 V power FIRST:** Wire the `12 V→5 V` buck input to the solar charge controller's `LOAD` terminals (with a **10 A inline blade fuse** on the red battery `+` wire). Check the buck output with a multimeter — confirm **`5.0 V ± 0.1 V`** *before* connecting the \$5 brain!
3. **Wire the 2 MOSFET power channels:** Connect `CH1` (`GPIO 25` on ESP32 / `GP14` on Pico 2) and `CH2` (`GPIO 26` / `GP15`) to the two MOSFET boards, and place a `1N5408` flyback diode across each output (`silver stripe` on `+12 V`).
4. **Stop-and-Check Tug Test:** Gently tug every screw-terminal wire. Take a phone photo and run the **Safety Photo Check** in [START-HERE.md](START-HERE.md) before attaching the battery!

---

## Module 1 — Solar Crop, Coffee, Cacao & Seed Dehydrator 🟢

**Tools:** Saw, drill, staple gun, screwdriver.  
**Parts:** Untreated wood cabinet, UV greenhouse film, black absorber sheet + dark stones/bricks, stainless trays, 2× `SHT40` waterproof probes, 2× 12 V fans, 1× `MG996R` servo damper.

1. **Build the two-zone collector + drying box:** Place a black-painted absorber tray lined with 4–6 cm of dark river stones or clay bricks underneath the clear UV glazing (facing south in Northern Hemisphere, north in Southern Hemisphere, tilted at your latitude angle).
2. **Mount intake & exhaust sensors:** Clip `SHT40 #1` (shaded from direct sun) at the cool outside air intake and `SHT40 #2` inside the top exhaust chimney above the food-grade stainless trays.
3. **Install exhaust fans & night-dew damper:** Bolt the two 12 V fans onto the exhaust vent (`MOSFET CH1`) and hinge a lightweight plywood flap connected to the `MG996R` servo (`GPIO 27` / `GP16`) over the intake.
4. **Stop-and-Check Dry Test:** Flip the mode switch to **1 (DRYER)** and breathe gently on `SHT40 #1` (simulating humid night dew). Confirm the servo flap **closes** and the OLED shows `DEW LOCK`.

---

## Module 2 — Agroforestry & Syntropic Tree Nursery Mist Controller 🟢

**Tools:** Scissors/hose cutter, wrench, Teflon plumber's tape.  
**Parts:** 12 V diaphragm pump, 120-mesh inline strainer, 12 V NC solenoid valve, 0.2 mm brass mist nozzles, `SHT40` canopy probe, `BH1750` lux sensor, leaf-wetness pad.

1. **Plumb the clean-water mist line:** Connect `Clean Rainwater Tank → 120-Mesh Strainer → 12 V Diaphragm Pump → 12 V NC Solenoid Valve → Overhead Mist Line with 0.2 mm Brass Nozzles`.
2. **Place canopy sensors at leaf height:** Hang the `SHT40` inside our 3D-printed radiation shield (`cad/agro_mounts.scad`) and mount the `BH1750` + artificial leaf-wetness pad right beside the young tree cuttings (so it catches the same mist and sun!).
3. **Wire pump & NC solenoid together on `CH1` / `CH2`:** Pump on `CH1`, NC solenoid on `CH2` (both with `1N5408` flyback diodes; solenoid opens 0.5 s before pump starts to avoid pressure hammer).
4. **Stop-and-Check 5-Second Mist Test:** Flip the mode switch to **2 (NURSERY)** and confirm a clean, fog-like mist plume with zero dripping connectors.

---

## Module 3 — Compost (ASP / Johnson-Su) & Biochar Kiln Controller 🟡

**Tools:** Drill with 6 mm bit, hose clamps, metal clamp (for kiln).  
**Parts:** 1 m stainless `DS18B20` core probe, 12 V inline duct blower + 50 mm PVC pipe, K-type thermocouple + `MAX6675` amplifier.

### Part 3A: Aerated Static Pile (ASP) Compost
1. **Drill the aeration pipe:** Drill two rows of `6 mm` holes spaced `10 cm` apart along `1.5–2 m` of `50 mm` PVC pipe; cap the far end and lay it on the ground facing holes **downward** (prevents compost clogging) under a 15 cm bed of coarse woodchips.
2. **Attach the 12 V solar blower:** Clamp the 12 V bilge/inline blower to the protruding pipe end (`MOSFET CH1`) with a rain hood over the intake.
3. **Insert the 1 m stainless `DS18B20` probe:** Push it diagonally into the center of the pile. Before inserting, verify it reads `~0 °C` in ice water!
4. **Watch the PFRP Pathogen-Kill Timer:** Flip the mode switch to **3 (COMPOST)**. The firmware pulses fresh air to hold **55–65 °C**, counts cumulative hours ≥ 55 °C, and forces full-speed cooling if core temperature exceeds `68 °C`.

### Part 3B: Kon-Tiki Biochar Kiln Sensor (Outdoor Only!) 🔴
1. **Clamp the K-type probe OUTSIDE the steel wall:** Keep the IP65 plastic electronics box at least **1.5 m away** on the ground; clamp only the stainless-sheathed K-type probe tip tightly against the outer steel wall (mid-height) of the Kon-Tiki cone.
2. **Verify polarity before lighting:** Warm the tip briefly with a lighter or hot mug — temperature on the OLED MUST rise (if it falls, swap the two K-type wires on `MAX6675`).
3. **Log pyrolysis & quench safely:** Feed dry woody brush only after the flame curtain forms (`450–650 °C` band). When finished, quench thoroughly from the bottom up until the readout drops below **60 °C** and zero steam remains.
