# UN Sustainable Development Goals & Circularity Impact (`docs/SDG-IMPACT.md` — Modules 1–6)

> **Verification Honesty Rule:** All modeled metrics across all 6 modules are **unverified engineering estimates (`"verified": false`)** for farmer learning and cooperative benchmarking — NOT certified carbon credits, USDA NOP inspections, or laboratory food-safety certifications.

| Module | UN SDGs | Modeled Indicator (`sdg-impact-v1`) | Transparent Conservative Basis (`verified: false`) |
| :--- | :--- | :--- | :--- |
| **1. Solar Crop & Seed Dryer** | SDG 2, 7, 12, 1 | `sdg2_harvest_saved_kg` | `fresh_batch_kg × 0.30` conservative spoilage avoidance vs. FAO 30–50% open-sun drying loss |
| **2. Tree Nursery VPD Mist** | SDG 15, 13, 2, 6 | `sdg6_nursery_water_saved_pct`, `sdg15_tree_saplings_per_cycle` | `0.2 mm` VPD pulse volume vs. `4.5 L/m²/day` overhead sprinkler baseline; `180` rooted cuttings/m²/cycle |
| **3. Compost ASP & Biochar** | SDG 13, 15, 12, 2 | `sdg13_compost_ch4_avoided_kg_co2e`, `sdg13_biochar_carbon_proxy_kg_co2e` | `0.18 kg CO₂e/kg` wet waste aerobic diversion; `1.98 kg CO₂e/kg` dry Kon-Tiki biochar proxy (unverified until H:Corg lab test) |
| **4. Open FluxBox Soil Lab** | SDG 15, 13, 2, 17 | `sdg15_soil_respiration_umol_m2_s`, `sdg15_infiltration_mm_hr` | Ideal-gas linear CO₂ accumulation slope + single-ring infiltration rate (tracks soil biology & flood resilience over seasons) |
| **5. Silvopasture Guardian** | SDG 15, 13, 2, 6 | `sdg15_pasture_recovery_factor`, `sdg15_trees_protected_count` | Strip/rotational grazing 30–60 d rest improves forage productivity & protects newly planted silvopasture trees |
| **6. Pheromone IPM Trap** | SDG 15, 2, 3 | `sdg15_synthetic_sprays_avoided` | Early pest-threshold detection replaces calendar synthetic insecticide sprays with timed biological controls (*Bt*, wasps, neem) |
