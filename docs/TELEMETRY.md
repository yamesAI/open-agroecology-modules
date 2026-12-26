# Open Telemetry Protocol (`$AEM,1` — All 6 Modules / 7 Modes)

Every `open-agroecology-modules` controller streams plain-text CSV lines over USB Serial (`115200 baud`) once per second — zero cloud lock-in, directly compatible with `dashboard/agro_logger.py`, `farmOS`, and `OpenTEAM`.

```text
$AEM,1,<ms>,<mode>,<batt_v>,<t1_c>,<rh1_pct>,<t2_c>,<rh2_pct>,<metric_a>,<metric_b>,<ch1_pct>,<ch2_on>,<damper_deg>,<fault_mask>
```

## Supported Modes (`M0`–`M6` over USB Serial or 3-bit DIP Switch)

| Cmd | Mode | `t1_c` | `rh1_pct` | `metric_a` | `metric_b` | `ch1_pct` | `ch2_on` |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `M0` | `DRYER` | Inlet °C | Inlet RH % | Abs Hum Delta `g/m³` | Est Crop MC % | Exhaust Fan % | Overtemp Dump |
| `M1` | `NURSERY` | Canopy °C | Canopy RH % | Canopy VPD `kPa` | Leaf Wetness % | Mist Pump % | NC Solenoid |
| `M2` | `COMPOST` | Core °C | `0.0` | PFRP Hours `≥55 °C` | O₂ Blower Duty % | ASP Blower % | `≥72 °C` Alarm |
| `M3` | `BIOCHAR` | Kiln Wall °C | `0.0` | Pyrolysis `min` | Est Biochar `kg` | `0` (Passive) | `≥750 °C` Alert |
| `M4` | `SOIL_FLUX` | Chamber °C | Chamber RH % | CO₂ Efflux `µmol/m²/s` | Infiltration `mm/hr` | Mix Fan % | Collar Ready |
| `M5` | `SILVOPASTURE` | Ambient °C | Trough Level % | Fence Proxy `kV` | Paddock Rest `days` | `0` | Fault/LoRa Siren |
| `M6` | `IPM_TRAP` | Trap °C | Trap RH % | Daily Pest Count | Cumulative GDD | LED Ring % | Bio-Action Alert |

## Fault Bitmask (`fault_mask`)
- `0` = `OK`
- `1` (`1<<0`) = `LOW_BATT` (`< 11.4 V`, recovers at `12.0 V`)
- `2` (`1<<1`) = `SENSOR_FAULT` (NaN / out-of-range)
- `4` (`1<<2`) = `OVER_TEMP` (Seed cap / Compost ≥68 °C / Kiln ≥750 °C / Nursery heatwave)
- `8` (`1<<3`) = `DEW_LOCK` (Dryer night humidity lock)
- `16` (`1<<4`) = `DRY_TANK` (Nursery reservoir empty OR Silvopasture trough < 25%)
- `32` (`1<<5`) = `FENCE_SHORT` (Silvopasture fence < 3.5 kV or missing pulse > 4 s)
- `64` (`1<<6`) = `PEST_THRESHOLD` (IPM trap daily count ≥ Economic Action Threshold)
