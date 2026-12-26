# UN Sustainable Development Goals & Circularity Impact (`docs/SDG-IMPACT.md`)

> **Verification Honesty Rule:** All calculated numbers emitted by firmware, Python tools, and the web simulator are **modeled engineering estimates** (`"verified": false` in `sdg-impact-v1`). They are NOT certified carbon credits, USDA NOP inspections, or laboratory food-safety certifications.

---

## 1. SDG Alignment Matrix

| UN SDG | Target | Module Contribution | Modeled Indicator (`sdg-impact-v1`) |
| :--- | :--- | :--- | :--- |
| **SDG 2 — Zero Hunger** | `2.3`, `2.4` | Module 1 preserves **30–50% of smallholder harvests** & keeps heirloom seed germination intact (`≤ 38 °C`); Module 3 builds chemical-free living compost fertility | `crop_mass_preserved_kg`, `compost_batch_kg` |
| **SDG 12 — Responsible Consumption & Production** | `12.3`, `12.5` | Cuts post-harvest mold/aflatoxin spoilage and upcycles woody farm/orchard pruning waste into biochar & fungal compost | `post_harvest_loss_avoided_kg`, `biomass_upcycled_kg` |
| **SDG 15 — Life on Land** | `15.1`, `15.2`, `15.3` | Module 2 unlocks local agroforestry, food-forest, and silvopasture tree seedling supply (closing the **60–70% nursery deficit**) | `seedlings_hardened_count`, `soil_organic_amendment_kg` |
| **SDG 13 — Climate Action** | `13.1`, `13.2` | Replaces diesel crop dryers and open-field crop-residue burning; aerobic ASP compost avoids anaerobic methane (`CH4`); Kon-Tiki biochar locks recalcitrant carbon | `modeled_co2e_avoided_kg` (`verified: false`) |
| **SDG 6 — Clean Water** | `6.4` | VPD-driven 5–15 s mist bursts cut nursery irrigation water use by **50–75%** vs. overhead sprinklers | `nursery_water_saved_l` |
| **SDG 7 — Clean Energy** | `7.1`, `7.2` | 100% off-grid 12 V solar power across all 3 modules | `solar_wh_used` |

---

## 2. Transparent Modeled Equations (`verified: false`)

- **Module 1 (Crop Preservation):** `post_harvest_loss_avoided_kg = fresh_batch_kg × 0.30` (conservative baseline vs. FAO 30–50% open-sun drying spoilage range).
- **Module 2 (Nursery Water & Trees):** `seedlings_propagated = bench_m2 × 180` rooted cuttings/cycle; `water_saved_l` compares precision mist pulse volume vs. conventional 15 min/day overhead spray.
- **Module 3 (Compost & Biochar):**
  - Aerobic ASP compost methane-avoidance estimate: `0.18 kg CO2e / kg wet organic waste` diverted from anaerobic dump/pile (conservative IPCC Tier 1 proxy).
  - Kon-Tiki biochar stable-carbon proxy: `char_kg × 0.72 (C fraction) × 0.75 (recalcitrance) × 3.667 (CO2/C) ≈ 1.98 kg CO2e / kg dry biochar` — **strictly tagged `"verified": false`** until lab H:Corg analysis!
