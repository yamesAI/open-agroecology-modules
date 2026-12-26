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
  DryerConfig c;
  c.max_crop_temp_c = 38.0f;  // Safe default for heirloom seeds
  c.target_exhaust_rh = 32.0f;
  c.max_intake_rh_pct = 80.0f;
  c.low_batt_cutoff_v = 11.4f;
  return c;
}

NurseryConfig default_nursery_config() {
  NurseryConfig c;
  c.stage = STAGE_ROOTING;
  c.leaf_wet_trigger_pct = 35.0f;
  c.min_daylight_lux = 500.0f;
  c.mist_pulse_s = 10u;
  c.low_batt_cutoff_v = 11.4f;
  return c;
}

CompostConfig default_compost_config() {
  CompostConfig c;
  c.pfrp_min_temp_c = 55.0f;
  c.target_max_temp_c = 65.0f;
  c.overtemp_alarm_c = 68.0f;
  c.low_batt_cutoff_v = 11.4f;
  return c;
}

BiocharConfig default_biochar_config() {
  BiocharConfig c;
  c.pyro_min_c = 450.0f;
  c.pyro_max_c = 650.0f;
  c.overtemp_c = 750.0f;
  c.quench_safe_c = 60.0f;
  return c;
}

float saturation_vapor_pressure_kpa(float temp_c) {
  return 0.61078f * expf((17.27f * temp_c) / (temp_c + 237.3f));
}

float compute_vpd_kpa(float temp_c, float rh_pct) {
  float rh = rh_pct;
  if (rh < 0.0f) rh = 0.0f;
  if (rh > 100.0f) rh = 100.0f;
  float es = saturation_vapor_pressure_kpa(temp_c);
  float vpd = es * (1.0f - (rh / 100.0f));
  return vpd < 0.0f ? 0.0f : vpd;
}

float absolute_humidity_g_m3(float temp_c, float rh_pct) {
  float rh = rh_pct;
  if (rh < 0.0f) rh = 0.0f;
  if (rh > 100.0f) rh = 100.0f;
  float es_hpa = saturation_vapor_pressure_kpa(temp_c) * 10.0f;
  float ea_hpa = es_hpa * (rh / 100.0f);
  return (216.7f * ea_hpa) / (temp_c + 273.15f);
}

const char* mode_name(ModuleMode mode) {
  switch (mode) {
    case MODE_DRYER: return "DRYER";
    case MODE_NURSERY: return "NURSERY";
    case MODE_COMPOST: return "COMPOST";
    case MODE_BIOCHAR: return "BIOCHAR";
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

  float ah_in = absolute_humidity_g_m3(s.t1_c, s.rh1_pct);
  float ah_out = absolute_humidity_g_m3(s.t2_c, s.rh2_pct);
  out.metric_a = ah_out - ah_in;  // Positive means net water vapor leaving crop

  if (check_low_batt(s.batt_v, cfg.low_batt_cutoff_v, st)) {
    out.fault_mask |= FAULT_LOW_BATT;
    out.damper_deg = 0;
    return out;
  }

  // Over-temperature protection for seeds/enzymes/vitamins
  if (s.t2_c >= cfg.max_crop_temp_c) {
    out.fault_mask |= FAULT_OVER_TEMP;
    out.damper_deg = 90;
    out.ch1_pct = 100;
    out.ch2_on = true;
    return out;
  }

  // Night-dew lock: close intake damper when humid night air would re-wet crops
  bool humid_intake = s.rh1_pct >= cfg.max_intake_rh_pct;
  bool no_solar_lift = (s.t2_c < s.t1_c + 1.5f) && (s.rh1_pct > 70.0f);
  if (humid_intake || no_solar_lift) {
    out.fault_mask |= FAULT_DEW_LOCK;
    out.damper_deg = 0;
    out.ch1_pct = 0;
    return out;
  }

  // Normal solar drying: open damper & modulate fan speed by exhaust moisture load
  out.damper_deg = 90;
  float rh_err = s.rh2_pct - cfg.target_exhaust_rh;
  int pwm = 35 + static_cast<int>(rh_err * 1.4f);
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
  uint32_t min_cooldown_s = 600u;  // 10 min for softwood/rooting cuttings
  if (cfg.stage == STAGE_GROWTH) {
    vpd_trigger = 0.85f;
    min_cooldown_s = 1200u;        // 20 min for established seedlings
  } else if (cfg.stage == STAGE_HARDENING) {
    vpd_trigger = 1.20f;
    min_cooldown_s = 2400u;        // 40 min for pre-outplanting toughening
  }

  bool is_daytime = s.aux_a >= cfg.min_daylight_lux;
  bool leaf_dry = s.aux_b < cfg.leaf_wet_trigger_pct;
  bool cooldown_ready = s.since_mist_s >= min_cooldown_s;

  // Heatwave override: allow short emergency cooling pulse above 36 C during day
  bool heat_emergency = is_daytime && (s.t1_c >= 36.0f) && (s.since_mist_s >= 300u);
  if (heat_emergency) {
    out.fault_mask |= FAULT_OVER_TEMP;
  }

  if ((is_daytime && vpd >= vpd_trigger && leaf_dry && cooldown_ready) || heat_emergency) {
    out.ch1_pct = 100;  // 12 V diaphragm mist pump ON
    out.ch2_on = true;  // 12 V NC solenoid OPEN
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

  // Over-temp cooling & spontaneous-combustion protection
  if (s.t1_c >= cfg.overtemp_alarm_c) {
    out.fault_mask |= FAULT_OVER_TEMP;
    out.ch1_pct = 100;               // Force full blower cooling
    out.ch2_on = (s.t1_c >= 72.0f);  // High-temp audible/LED alert
    out.metric_b = 100.0f;
    return out;
  }

  // Optimal thermophilic ASP band (55-65 C): cyclic O2 injection (3 min ON / 12 min OFF)
  float phase_s = fmodf(s.aux_b >= 0.0f ? s.aux_b : 0.0f, 900.0f);
  if (s.t1_c >= cfg.pfrp_min_temp_c) {
    out.metric_b = 20.0f;
    out.ch1_pct = (phase_s < 180.0f) ? 65 : 0;
  } else {
    // Mesophilic ramp-up (<55 C): gentle O2 pulse (60 s every 15 min) without chilling core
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

  // Conservative 22% mass yield of dry woody biomass in flame-curtain Kon-Tiki kiln (unverified)
  if (s.aux_b > 0.0f) {
    st.biochar_est_char_kg = s.aux_b * 0.22f;
  }

  out.metric_a = st.biochar_pyro_min;
  out.metric_b = st.biochar_est_char_kg;

  // Biochar kiln is passive flame-curtain (no forced fan); CH2 drives audible warning on over-temp
  if (s.t1_c >= cfg.overtemp_c) {
    out.fault_mask |= FAULT_OVER_TEMP;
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
