// SPDX-License-Identifier: MIT
// Shared fail-safe control core for Open Agroecology Modules v1.1.0 (6 Modules / 7 Modes):
//   M0: DRYER        (Module 1: Solar Crop, Coffee, Cacao & Seed Dehydrator)
//   M1: NURSERY      (Module 2: Agroforestry Tree Nursery VPD / Mist Controller)
//   M2: COMPOST      (Module 3A: Thermophilic ASP / Johnson-Su Compost Controller)
//   M3: BIOCHAR      (Module 3B: Kon-Tiki Biochar Kiln Thermal Monitor)
//   M4: SOIL_FLUX    (Module 4: Open FluxBox Soil CO2 Respiration & Infiltration Lab)
//   M5: SILVOPASTURE (Module 5: Non-Contact Fence-Fault, Trough & Paddock-Rest Guardian)
//   M6: IPM_TRAP     (Module 6: Zero-Pesticide Solar Pheromone IPM Camera Trap)

#ifndef AGRO_CORE_H
#define AGRO_CORE_H

#include <stddef.h>
#include <stdint.h>

namespace agro {

enum ModuleMode : uint8_t {
  MODE_DRYER = 0,
  MODE_NURSERY = 1,
  MODE_COMPOST = 2,
  MODE_BIOCHAR = 3,
  MODE_SOIL_FLUX = 4,
  MODE_SILVOPASTURE = 5,
  MODE_IPM_TRAP = 6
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
  FAULT_DRY_TANK = 1u << 4,
  FAULT_FENCE_SHORT = 1u << 5,
  FAULT_PEST_THRESHOLD = 1u << 6
};

struct DryerConfig {
  float max_crop_temp_c;
  float target_exhaust_rh;
  float max_intake_rh_pct;
  float low_batt_cutoff_v;
};

struct NurseryConfig {
  NurseryStage stage;
  float leaf_wet_trigger_pct;
  float min_daylight_lux;
  uint32_t mist_pulse_s;
  float low_batt_cutoff_v;
};

struct CompostConfig {
  float pfrp_min_temp_c;
  float target_max_temp_c;
  float overtemp_alarm_c;
  float low_batt_cutoff_v;
};

struct BiocharConfig {
  float pyro_min_c;
  float pyro_max_c;
  float overtemp_c;
  float quench_safe_c;
};

struct SoilFluxConfig {
  float chamber_volume_m3;   // Default 0.00377 m3 (r = 0.10 m, h = 0.12 m)
  float collar_area_m2;      // Default 0.031416 m2
  float pressure_pa;         // Default 101325 Pa
  float low_batt_cutoff_v;
};

struct SilvopastureConfig {
  float min_fence_kv;        // Default 3.5 kV proxy threshold
  uint32_t max_pulse_gap_s;  // Default 4 s missing-pulse fault
  float min_trough_pct;      // Default 25% low water alarm
  float target_rest_days;    // Default 40 days recovery target
  float low_batt_cutoff_v;
};

struct IpmTrapConfig {
  float action_threshold_day; // Daily pest catch count triggering bio-control alert
  float base_temp_c;          // GDD base temperature (e.g. 10.0 C)
  float low_batt_cutoff_v;
};

struct SensorFrame {
  uint32_t uptime_ms;
  ModuleMode mode;
  float batt_v;
  float t1_c;             // Primary temp (Inlet / Canopy / Core / Kiln / Chamber / Ambient / Trap)
  float rh1_pct;          // Primary RH or Trough Level % (Silvopasture)
  float t2_c;             // Secondary temp (Exhaust / Ambient / Pressure kPa for FluxBox)
  float rh2_pct;          // Secondary RH
  float aux_a;            // Dryer: MC% | Nursery: lux | Compost/Biochar: dt_s | Flux: dCO2_ppm_per_s | Silvo: fence_kv | IPM: daily_catch
  float aux_b;            // Nursery: leaf_wet% | Compost: phase_s | Biochar: feed_kg | Flux: infil_mm_hr | Silvo: rest_days | IPM: cum_gdd
  uint32_t since_event_s; // Nursery: since_mist_s | Silvo: since_fence_pulse_s | IPM: is_capture_window (0/1)
  bool tank_ok;           // Nursery: clean tank float switch
};

struct PersistentState {
  bool low_batt_latched;
  float compost_pfrp_hours;
  float biochar_pyro_min;
  float biochar_est_char_kg;
};

struct ControlOutput {
  uint8_t ch1_pct;        // MOSFET CH1 PWM 0..100%
  bool ch2_on;            // MOSFET CH2 ON/OFF (Solenoid / Alarm / LoRa Beacon / Bio-Alert)
  uint8_t damper_deg;     // 0..90 deg (Dryer servo)
  uint16_t fault_mask;
  float metric_a;
  float metric_b;
};

DryerConfig default_dryer_config();
NurseryConfig default_nursery_config();
CompostConfig default_compost_config();
BiocharConfig default_biochar_config();
SoilFluxConfig default_soil_flux_config();
SilvopastureConfig default_silvopasture_config();
IpmTrapConfig default_ipm_trap_config();

float saturation_vapor_pressure_kpa(float temp_c);
float compute_vpd_kpa(float temp_c, float rh_pct);
float absolute_humidity_g_m3(float temp_c, float rh_pct);
float compute_soil_co2_flux_umol(float dco2_ppm_per_s, float temp_c, float pressure_pa, float volume_m3, float area_m2);
const char* mode_name(ModuleMode mode);

ControlOutput evaluate_dryer(const SensorFrame& s, const DryerConfig& cfg, PersistentState& st);
ControlOutput evaluate_nursery(const SensorFrame& s, const NurseryConfig& cfg, PersistentState& st);
ControlOutput evaluate_compost(const SensorFrame& s, const CompostConfig& cfg, PersistentState& st);
ControlOutput evaluate_biochar(const SensorFrame& s, const BiocharConfig& cfg, PersistentState& st);
ControlOutput evaluate_soil_flux(const SensorFrame& s, const SoilFluxConfig& cfg, PersistentState& st);
ControlOutput evaluate_silvopasture(const SensorFrame& s, const SilvopastureConfig& cfg, PersistentState& st);
ControlOutput evaluate_ipm_trap(const SensorFrame& s, const IpmTrapConfig& cfg, PersistentState& st);

int format_aem_line(
    char* buf,
    size_t buf_len,
    const SensorFrame& s,
    const ControlOutput& out);

}  // namespace agro

#endif  // AGRO_CORE_H
