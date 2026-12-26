# Open Agroecology Modules — Interactive 3-Module Physics Lab (`sim/`)

Browser-based off-grid physics simulator for all three regenerative farming & agroforestry modules sharing one \$5 `ESP32` / `Pico 2` controller:

1. **Module 1 — Solar Crop, Coffee, Cacao & Seed Dehydrator:** Simulates 48-hour moisture removal, gravel/brick thermal-mass storage, night-dew servo damper locking, and seed-viability over-temp protection (`≤ 38 °C`).
2. **Module 2 — Agroforestry & Syntropic Tree Nursery Mist (VPD):** Computes hourly Tetens Vapor Pressure Deficit (`VPD`), daytime-only mist pulses, 14-day outplanting hardening, water savings vs. overhead sprinklers, and seedling output.
3. **Module 3 — Thermophilic Compost (ASP / Johnson-Su) & Kon-Tiki Biochar Kiln:** Models 14-day aerobic core temperature curves, USDA-style `≥ 55 °C` PFRP pathogen-kill hours, `68 °C` cooling blower protection, and flame-curtain biochar pyrolysis (`450–650 °C`) + quench safety.

## Local Development & Verification

```bash
npm install
npm test       # Runs Node native physics tests (src/agroPhysics.test.ts)
npm run build  # TypeScript check + Vite production bundle
```

> All simulated yield, drying, and carbon figures are unverified educational engineering estimates (`"verified": false`).
