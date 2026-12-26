// SPDX-License-Identifier: MIT
#include "agro_core.h"

#include <math.h>
#include <stdio.h>

namespace agro {

namespace {

bool is_valid_float(float x) {
  return !isnan(x) && !isinf(x);
}

bool check_low_batt(float batt_v, float cutoff_v, PersistentState& st) {
  if (!is_valid_float(batt_v) || batt_v < 5.0f) {
    return true;
  }
  if (batt_v < cutoff_v) {
    st.low_batt_latched = true;
  } else if (st.low_batt_latched && batt_v >= cutoff_v + 0.6f) {
    st.low_batt_latched = false;
  }
  return st.low_batt_latched;
}

}  // namespace

DryerConfig default_dryer_config() {
  DryerConfig c = {38.0f, 32.0f, 80.0f, 11.4f};
  return c;
}

NurseryConfig default_nursery_config() {
  NurseryConfig c = {STAGE_ROOTING, 35.0f, 500.0f, 10u, 11.4f};
  return c;
}

CompostConfig default_compost_config() {
  CompostConfig c = {55.0f, 65.0f, 68.0f, 11.4f};
  return c;
}

BiocharConfig default_biochar_config() {
  BiocharConfig c = {450.0f, 650.0f, 750.0f, 60.0f};
  return c;
}

SoilFluxConfig default_soil_flux_config() {
  SoilFluxConfig c = {0.00377f, 0.031416f, 101325.0f, 11.4f};
  return c;
}

SilvopastureConfig default_silvopasture_config() {
  SilvopastureConfig c = {3.5f, 4u, 25.0f, 40.0f, 11.4f};
  return c;
}

IpmTrapConfig default_ipm_trap_config() {
  IpmTrapConfig c = {5.0f, 10.0f, 11.4f};
  return c;
}

float saturation_vapor_pressure_kpa(float temp_c) {
  return 0.61078f * expf((17.27f * temp_c) / (temp_c + 237.3f));
}

float compute_vpd_kpa(float temp_c, float rh_pct) {
  float rh = rh_pct;
  if (rh < 0.0f) rh = 0.0f;
  if (rh > 100.0f) rh = 100.0f;
  float vpd = saturation_vapor_pressure_kpa(temp_c) * (1.0f - (rh / 100.0f));
  return vpd < 0.0f ? 0.0f : vpd;
}

float absolute_humidity_g_m3(float temp_c, float rh_pct) {
  float rh = rh_pct;
  if (rh < 0.0f) rh = 0.0f;
  if (rh > 100.0f) rh = 100.0f;
  float es_hpa = saturation_vapor_pressure_kpa(temp_c) * 10.0f;
  return (216.7f * (es_hpa * (rh / 100.0f))) / (temp_c + 273.15f);
}

float compute_soil_co2_flux_umol(
    float dco2_ppm_per_s,
    float temp_c,
    float pressure_pa,
    float volume_m3,
    float area_m2) {
  if (area_m2 <= 0.0f || volume_m3 <= 0.0f || temp_c < -40.0f) return 0.0f;
  // Ideal gas flux: Fs (umol m-2 s-1) = (dC_ppm/dt) * (P * V) / (R * T_K * A)
  // Note: ppm = umol/mol, so multiplying by (P*V)/(R*T_K) in mol gives umol/s directly!
  float t_k = temp_c + 273.15f;
  float moles_air = (pressure_pa * volume_m3) / (8.31446f * t_k);
  return (dco2_ppm_per_s * moles_air) / area_m2;
}

const char* mode_name(ModuleMode mode) {
  switch (mode) {
    case MODE_DRYER: return "DRYER";
    case MODE_NURSERY: return "NURSERY";
    case MODE_COMPOST: return "COMPOST";
    case MODE_BIOCHAR: return "BIOCHAR";
    case MODE_SOIL_FLUX: return "SOIL_FLUX";
    case MODE_SILVOPASTURE: return "SILVOPASTURE";
    case MODE_IPM_TRAP: return "IPM_TRAP";
    default: return "UNKNOWN";
  }
}

ControlOutput evaluate_dryer(const SensorFrame& s, const DryerConfig& cfg, PersistentState& st) {
  ControlOutput out = {0, false, 0, FAULT_NONE, 0.0f, s.aux_a};

  if (!is_valid_float(s.t1_c) || !is_valid_float(s.rh1_pct) ||
      !is_valid_float(s.t2_c) || !is_valid_float(s.rh2_pct) ||
      s.t1_c < -20.0f || s.t1_c > 95.0f || s.t2_c < -20.0f || s.t2_c > 110.0f) {
    out.fault_mask |= FAULT_SENSOR;
    return out;
  }

  out.metric_a = absolute_humidity_g_m3(s.t2_c, s.rh2_pct) - absolute_humidity_g_m3(s.t1_c, s.rh1_pct);

  if (check_low_batt(s.batt_v, cfg.low_batt_cutoff_v, st)) {
    out.fault_mask |= FAULT_LOW_BATT;
    out.damper_deg = 0;
    return out;
  }

  if (s.t2_c >= cfg.max_crop_temp_c) {
    out.fault_mask |= FAULT_OVER_TEMP;
    out.damper_deg = 90;
    out.ch1_pct = 100;
    out.ch2_on = true;
    return out;
  }

  bool humid_intake = s.rh1_pct >= cfg.max_intake_rh_pct;
  bool no_solar_lift = (s.t2_c < s.t1_c + 1.5f) && (s.rh1_pct > 70.0f);
  if (humid_intake || no_solar_lift) {
    out.fault_mask |= FAULT_DEW_LOCK;
    out.damper_deg = 0;
    out.ch1_pct = 0;
    return out;
  }

  out.damper_deg = 90;
  int pwm = 35 + static_cast<int>((s.rh2_pct - cfg.target_exhaust_rh) * 1.4f);
  if (pwm < 30) pwm = 30;
  if (pwm > 90) pwm = 90;
  out.ch1_pct = static_cast<uint8_t>(pwm);
  return out;
}

ControlOutput evaluate_nursery(const SensorFrame& s, const NurseryConfig& cfg, PersistentState& st) {
  ControlOutput out = {0, false, 0, FAULT_NONE, 0.0f, s.aux_b};

  if (!is_valid_float(s.t1_c) || !is_valid_float(s.rh1_pct) ||
      s.t1_c < -15.0f || s.t1_c > 70.0f || s.rh1_pct < 0.0f || s.rh1_pct > 100.0f) {
    out.fault_mask |= FAULT_SENSOR;
    return out;
  }

  float vpd = compute_vpd_kpa(s.t1_c, s.rh1_pct);
  out.metric_a = vpd;

  if (!s.tank_ok) {
    out.fault_mask |= FAULT_DRY_TANK;
    return out;
  }

  if (check_low_batt(s.batt_v, cfg.low_batt_cutoff_v, st)) {
    out.fault_mask |= FAULT_LOW_BATT;
    return out;
  }

  float vpd_trigger = 0.55f;
  uint32_t min_cooldown_s = 600u;
  if (cfg.stage == STAGE_GROWTH) {
    vpd_trigger = 0.85f;
    min_cooldown_s = 1200u;
  } else if (cfg.stage == STAGE_HARDENING) {
    vpd_trigger = 1.20f;
    min_cooldown_s = 2400u;
  }

  bool is_daytime = s.aux_a >= cfg.min_daylight_lux;
  bool leaf_dry = s.aux_b < cfg.leaf_wet_trigger_pct;
  bool cooldown_ready = s.since_event_s >= min_cooldown_s;
  bool heat_emergency = is_daytime && (s.t1_c >= 36.0f) && (s.since_event_s >= 300u);
  if (heat_emergency) {
    out.fault_mask |= FAULT_OVER_TEMP;
  }

  if ((is_daytime && vpd >= vpd_trigger && leaf_dry && cooldown_ready) || heat_emergency) {
    out.ch1_pct = 100;
    out.ch2_on = true;
  }
  return out;
}

ControlOutput evaluate_compost(const SensorFrame& s, const CompostConfig& cfg, PersistentState& st) {
  ControlOutput out = {0, false, 0, FAULT_NONE, st.compost_pfrp_hours, 0.0f};

  if (!is_valid_float(s.t1_c) || s.t1_c < -20.0f || s.t1_c > 110.0f) {
    out.fault_mask |= FAULT_SENSOR;
    return out;
  }

  float dt_hours = (s.aux_a > 0.0f) ? (s.aux_a / 3600.0f) : 0.0f;
  if (s.t1_c >= cfg.pfrp_min_temp_c && s.t1_c <= 75.0f) {
    st.compost_pfrp_hours += dt_hours;
  }
  out.metric_a = st.compost_pfrp_hours;

  if (check_low_batt(s.batt_v, cfg.low_batt_cutoff_v, st)) {
    out.fault_mask |= FAULT_LOW_BATT;
    return out;
  }

  if (s.t1_c >= cfg.overtemp_alarm_c) {
    out.fault_mask |= FAULT_OVER_TEMP;
    out.ch1_pct = 100;
    out.ch2_on = (s.t1_c >= 72.0f);
    out.metric_b = 100.0f;
    return out;
  }

  float phase_s = fmodf(s.aux_b >= 0.0f ? s.aux_b : 0.0f, 900.0f);
  if (s.t1_c >= cfg.pfrp_min_temp_c) {
    out.metric_b = 20.0f;
    out.ch1_pct = (phase_s < 180.0f) ? 65 : 0;
  } else {
    out.metric_b = 6.7f;
    out.ch1_pct = (phase_s < 60.0f) ? 35 : 0;
  }
  return out;
}

ControlOutput evaluate_biochar(const SensorFrame& s, const BiocharConfig& cfg, PersistentState& st) {
  ControlOutput out = {0, false, 0, FAULT_NONE, st.biochar_pyro_min, st.biochar_est_char_kg};

  if (!is_valid_float(s.t1_c) || s.t1_c < -20.0f || s.t1_c > 1100.0f) {
    out.fault_mask |= FAULT_SENSOR;
    return out;
  }

  float dt_min = (s.aux_a > 0.0f) ? (s.aux_a / 60.0f) : 0.0f;
  if (s.t1_c >= cfg.pyro_min_c && s.t1_c <= cfg.pyro_max_c) {
    st.biochar_pyro_min += dt_min;
  }
  if (s.aux_b > 0.0f) {
    st.biochar_est_char_kg = s.aux_b * 0.22f;
  }

  out.metric_a = st.biochar_pyro_min;
  out.metric_b = st.biochar_est_char_kg;

  if (s.t1_c >= cfg.overtemp_c) {
    out.fault_mask |= FAULT_OVER_TEMP;
    out.ch2_on = true;
  }
  return out;
}

ControlOutput evaluate_soil_flux(const SensorFrame& s, const SoilFluxConfig& cfg, PersistentState& st) {
  ControlOutput out = {0, false, 0, FAULT_NONE, 0.0f, s.aux_b};

  if (!is_valid_float(s.t1_c) || !is_valid_float(s.aux_a) ||
      s.t1_c < -15.0f || s.t1_c > 65.0f || s.aux_a < -5.0f || s.aux_a > 100.0f) {
    out.fault_mask |= FAULT_SENSOR;
    return out;
  }

  if (check_low_batt(s.batt_v, cfg.low_batt_cutoff_v, st)) {
    out.fault_mask |= FAULT_LOW_BATT;
    return out;
  }

  float pressure_pa = (s.t2_c >= 70.0f && s.t2_c <= 115.0f) ? (s.t2_c * 1000.0f) : cfg.pressure_pa;
  float flux = compute_soil_co2_flux_umol(s.aux_a, s.t1_c, pressure_pa, cfg.chamber_volume_m3, cfg.collar_area_m2);
  out.metric_a = flux < 0.0f ? 0.0f : flux;
  out.metric_b = s.aux_b;
  out.ch1_pct = 30;      // Gentle 5 V micro-fan mixing inside chamber headspace
  out.ch2_on = (flux > 0.2f);
  return out;
}

ControlOutput evaluate_silvopasture(const SensorFrame& s, const SilvopastureConfig& cfg, PersistentState& st) {
  ControlOutput out = {0, false, 0, FAULT_NONE, s.aux_a, s.aux_b};

  if (!is_valid_float(s.aux_a) || !is_valid_float(s.rh1_pct) ||
      s.aux_a < 0.0f || s.aux_a > 20.0f || s.rh1_pct < 0.0f || s.rh1_pct > 100.0f) {
    out.fault_mask |= FAULT_SENSOR;
    return out;
  }

  if (check_low_batt(s.batt_v, cfg.low_batt_cutoff_v, st)) {
    out.fault_mask |= FAULT_LOW_BATT;
    out.ch2_on = true;  // Trigger low-battery LoRa/local alert
    return out;
  }

  bool fence_fault = (s.aux_a < cfg.min_fence_kv) || (s.since_event_s > cfg.max_pulse_gap_s);
  bool trough_low = (s.rh1_pct < cfg.min_trough_pct);

  if (fence_fault) out.fault_mask |= FAULT_FENCE_SHORT;
  if (trough_low) out.fault_mask |= FAULT_DRY_TANK;

  // CH2 drives 12 V piezo siren / LoRa high-priority alert beacon on breach or dry trough
  out.ch2_on = (fence_fault || trough_low);
  return out;
}

ControlOutput evaluate_ipm_trap(const SensorFrame& s, const IpmTrapConfig& cfg, PersistentState& st) {
  ControlOutput out = {0, false, 0, FAULT_NONE, s.aux_a, s.aux_b};

  if (!is_valid_float(s.t1_c) || !is_valid_float(s.aux_a) || s.aux_a < 0.0f) {
    out.fault_mask |= FAULT_SENSOR;
    return out;
  }

  if (check_low_batt(s.batt_v, cfg.low_batt_cutoff_v, st)) {
    out.fault_mask |= FAULT_LOW_BATT;
    return out;
  }

  // Only energize diffused warm-white LED ring during brief dawn/dusk capture window
  out.ch1_pct = (s.since_event_s == 1u) ? 80 : 0;

  // Economic Action Threshold breached -> flag biological control alert (Bt / parasitic wasps / neem)
  if (s.aux_a >= cfg.action_threshold_day) {
    out.fault_mask |= FAULT_PEST_THRESHOLD;
    out.ch2_on = true;
  }
  return out;
}

int format_aem_line(
    char* buf,
    size_t buf_len,
    const SensorFrame& s,
    const ControlOutput& out) {
  return snprintf(
      buf,
      buf_len,
      "$AEM,1,%lu,%s,%.2f,%.1f,%.1f,%.1f,%.1f,%.2f,%.2f,%u,%u,%u,%u",
      static_cast<unsigned long>(s.uptime_ms),
      mode_name(s.mode),
      static_cast<double>(s.batt_v),
      static_cast<double>(s.t1_c),
      static_cast<double>(s.rh1_pct),
      static_cast<double>(s.t2_c),
      static_cast<double>(s.rh2_pct),
      static_cast<double>(out.metric_a),
      static_cast<double>(out.metric_b),
      static_cast<unsigned>(out.ch1_pct),
      out.ch2_on ? 1u : 0u,
      static_cast<unsigned>(out.damper_deg),
      static_cast<unsigned>(out.fault_mask));
}

}  // namespace agro
