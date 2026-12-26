// SPDX-License-Identifier: MIT
// Shared fail-safe control core for Open Agroecology Modules:
//   Module 1: Solar Crop, Coffee, Cacao & Seed Dehydrator
//   Module 2: Agroforestry Tree Nursery VPD / Mist Propagation Controller
//   Module 3: Thermophilic Compost (ASP/Johnson-Su) & Kon-Tiki Biochar Kiln Monitor

#ifndef AGRO_CORE_H
#define AGRO_CORE_H

#include <stddef.h>
#include <stdint.h>

namespace agro {

enum ModuleMode : uint8_t {
  MODE_DRYER = 0,
  MODE_NURSERY = 1,
  MODE_COMPOST = 2,
  MODE_BIOCHAR = 3
};

enum NurseryStage : uint8_t {
  STAGE_ROOTING = 0,
  STAGE_GROWTH = 1,
  STAGE_HARDENING = 2
};

enum FaultFlags : uint16_t {
  FAULT_NONE = 0,
  FAULT_LOW_BATT = 1u << 0,
  FAULT_SENSOR = 1u << 1,
  FAULT_OVER_TEMP = 1u << 2,
  FAULT_DEW_LOCK = 1u << 3,
  FAULT_DRY_TANK = 1u << 4
};

struct DryerConfig {
  float max_crop_temp_c;     // 38 C seeds, 42 C herbs, 48 C coffee/cacao, 55 C fruit
  float target_exhaust_rh;   // e.g. 32%
  float max_intake_rh_pct;   // Night-dew lock threshold (e.g. 80%)
  float low_batt_cutoff_v;   // 11.4 V LiFePO4 / SLA guard
};

struct NurseryConfig {
  NurseryStage stage;
  float leaf_wet_trigger_pct; // Fire mist only if artificial leaf wetness below this %
  float min_daylight_lux;     // Do not mist at night (prevents damping-off fungus)
  uint32_t mist_pulse_s;      // e.g. 10 s burst
  float low_batt_cutoff_v;
};

struct CompostConfig {
  float pfrp_min_temp_c;     // 55.0 C USDA-style thermophilic threshold
  float target_max_temp_c;   // 65.0 C upper ideal fungi-safe ceiling
  float overtemp_alarm_c;    // 68.0 C force full cooling aeration
  float low_batt_cutoff_v;
};

struct BiocharConfig {
  float pyro_min_c;          // 450.0 C clean flame-curtain pyrolysis floor
  float pyro_max_c;          // 650.0 C upper agronomic char target
  float overtemp_c;          // 750.0 C excessive ash-loss alert
  float quench_safe_c;       // 60.0 C safe quenched cooldown threshold
};

struct SensorFrame {
  uint32_t uptime_ms;
  ModuleMode mode;
  float batt_v;
  float t1_c;             // Inlet temp (Dryer) | Canopy temp (Nursery) | Core temp (Compost) | Kiln temp (Biochar)
  float rh1_pct;          // Inlet RH (Dryer) | Canopy RH (Nursery)
  float t2_c;             // Exhaust temp (Dryer) | Ambient temp (others)
  float rh2_pct;          // Exhaust RH (Dryer) | Ambient RH (others)
  float aux_a;            // Dryer: est_crop_mc_pct | Nursery: lux | Compost: elapsed_dt_s | Biochar: elapsed_dt_s
  float aux_b;            // Nursery: leaf_wet_pct | Compost: cycle_phase_s | Biochar: feed_kg
  uint32_t since_mist_s;  // Nursery: seconds since last mist burst
  bool tank_ok;           // Nursery: clean rainwater tank level switch
};

struct PersistentState {
  bool low_batt_latched;
  float compost_pfrp_hours;
  float biochar_pyro_min;
  float biochar_est_char_kg;
};

struct ControlOutput {
  uint8_t ch1_pct;        // MOSFET CH1 PWM 0..100% (Fan / Mist Pump / ASP Blower)
  bool ch2_on;            // MOSFET CH2 ON/OFF (Aux / NC Solenoid / Overtemp Alarm)
  uint8_t damper_deg;     // 0 = closed (dew lock), 90 = open
  uint16_t fault_mask;
  float metric_a;         // Dryer: abs_hum_delta g/m3 | Nursery: VPD kPa | Compost: PFRP h | Biochar: pyro min
  float metric_b;         // Dryer: crop_mc % | Nursery: leaf_wet % | Compost: O2 duty % | Biochar: est char kg
};

DryerConfig default_dryer_config();
NurseryConfig default_nursery_config();
CompostConfig default_compost_config();
BiocharConfig default_biochar_config();

float saturation_vapor_pressure_kpa(float temp_c);
float compute_vpd_kpa(float temp_c, float rh_pct);
float absolute_humidity_g_m3(float temp_c, float rh_pct);
const char* mode_name(ModuleMode mode);

ControlOutput evaluate_dryer(const SensorFrame& s, const DryerConfig& cfg, PersistentState& st);
ControlOutput evaluate_nursery(const SensorFrame& s, const NurseryConfig& cfg, PersistentState& st);
ControlOutput evaluate_compost(const SensorFrame& s, const CompostConfig& cfg, PersistentState& st);
ControlOutput evaluate_biochar(const SensorFrame& s, const BiocharConfig& cfg, PersistentState& st);

int format_aem_line(
    char* buf,
    size_t buf_len,
    const SensorFrame& s,
    const ControlOutput& out);

}  // namespace agro

#endif  // AGRO_CORE_H
