# Open Telemetry Protocol (`$AEM,1`) & `sdg-impact-v1` Mapping

Every `open-agroecology-modules` controller streams plain-text, human-readable CSV lines over USB Serial (`115200 baud`) once per second so any laptop, Raspberry Pi, Android phone, or `farmOS` / `OpenTEAM` bridge can log data offline without cloud subscriptions.

---

## 1. Line Format (`$AEM,1`)

```text
$AEM,1,<ms>,<mode>,<batt_v>,<t1_c>,<rh1_pct>,<t2_c>,<rh2_pct>,<metric_a>,<metric_b>,<ch1_pct>,<ch2_on>,<damper_deg>,<fault_mask>
```

| Field | Name | Description & Units |
| :---: | :--- | :--- |
| 0 | Header | Always `$AEM` |
| 1 | Version | Always `1` |
| 2 | `ms` | Uptime in milliseconds |
| 3 | `mode` | `DRYER`, `NURSERY`, `COMPOST`, or `BIOCHAR` |
| 4 | `batt_v` | 12 V solar battery voltage (`V`, e.g. `13.2`) |
| 5 | `t1_c` | Primary temp (`°C`): Dryer inlet / Nursery canopy / Compost core / Kiln wall |
| 6 | `rh1_pct` | Primary relative humidity (`%`): Dryer inlet / Nursery canopy (`0` for Compost/Biochar) |
| 7 | `t2_c` | Secondary temp (`°C`): Dryer exhaust / Ambient air |
| 8 | `rh2_pct` | Secondary RH (`%`): Dryer exhaust / Ambient RH |
| 9 | `metric_a` | Module metric A: Dryer `moisture_removal_g_kg` / Nursery `vpd_kpa` / Compost `pfrp_hours` / Biochar `pyrolysis_min` |
| 10 | `metric_b` | Module metric B: Dryer `est_crop_mc_pct` / Nursery `leaf_wet_pct` / Compost `o2_cycle_pct` / Biochar `est_char_kg` |
| 11 | `ch1_pct` | MOSFET CH1 duty cycle (`0–100%`: Fan / Mist Pump / Compost Blower) |
| 12 | `ch2_on` | MOSFET CH2 state (`0` or `1`: Aux / NC Solenoid / Alarm) |
| 13 | `damper_deg` | Servo intake damper angle (`0` = closed night-dew lock, `90` = open) |
| 14 | `fault_mask` | Bitmask (`0`=OK, `1`=LOW_BATT, `2`=SENSOR_FAULT, `4`=OVER_TEMP, `8`=DEW_LOCK, `16`=DRY_TANK) |

### Example Lines

```text
$AEM,1,12000,DRYER,13.3,31.2,48.0,39.8,34.5,2.45,14.8,75,0,90,0
$AEM,1,24000,NURSERY,13.1,28.5,62.0,28.5,62.0,1.48,18.0,100,1,0,0
$AEM,1,36000,COMPOST,12.9,61.4,0.0,22.0,55.0,42.5,30.0,45,0,0,0
$AEM,1,48000,BIOCHAR,13.0,542.0,0.0,24.0,50.0,38.0,14.2,0,0,0,0
```

---

## 2. Export to `sdg-impact-v1`

Run `dashboard/agro_logger.py` to convert any session log into a standard `sdg-impact-v1` JSON report with **`"verified": false`** (explicitly marking all climate/yield estimates as unverified modeled estimates until independently audited).
