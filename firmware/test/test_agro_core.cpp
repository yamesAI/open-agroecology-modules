// SPDX-License-Identifier: MIT
#include <unity.h>
#include <string.h>
#include "agro_core.h"

void test_dryer_normal_solar_and_dew_lock() {
  agro::DryerConfig cfg = agro::default_dryer_config();
  agro::PersistentState st = {false, 0.0f, 0.0f, 0.0f};
  agro::SensorFrame s = {1000, agro::MODE_DRYER, 13.2f, 27.0f, 50.0f, 35.5f, 44.0f, 16.0f, 0.0f, 0, true};

  agro::ControlOutput out = agro::evaluate_dryer(s, cfg, st);
  TEST_ASSERT_EQUAL_UINT16(agro::FAULT_NONE, out.fault_mask);
  TEST_ASSERT_EQUAL_UINT8(90, out.damper_deg);
  TEST_ASSERT_TRUE(out.ch1_pct >= 30 && out.ch1_pct <= 90);

  s.rh1_pct = 86.0f;
  out = agro::evaluate_dryer(s, cfg, st);
  TEST_ASSERT_TRUE((out.fault_mask & agro::FAULT_DEW_LOCK) != 0);
  TEST_ASSERT_EQUAL_UINT8(0, out.damper_deg);
  TEST_ASSERT_EQUAL_UINT8(0, out.ch1_pct);
}

void test_dryer_seed_overtemp_dump() {
  agro::DryerConfig cfg = agro::default_dryer_config();
  agro::PersistentState st = {false, 0.0f, 0.0f, 0.0f};
  agro::SensorFrame s = {2000, agro::MODE_DRYER, 13.1f, 32.0f, 45.0f, 41.2f, 30.0f, 12.0f, 0.0f, 0, true};

  agro::ControlOutput out = agro::evaluate_dryer(s, cfg, st);
  TEST_ASSERT_TRUE((out.fault_mask & agro::FAULT_OVER_TEMP) != 0);
  TEST_ASSERT_EQUAL_UINT8(100, out.ch1_pct);
  TEST_ASSERT_TRUE(out.ch2_on);
}

void test_nursery_vpd_mist_and_dry_tank_guard() {
  agro::NurseryConfig cfg = agro::default_nursery_config();
  agro::PersistentState st = {false, 0.0f, 0.0f, 0.0f};
  agro::SensorFrame s = {3000, agro::MODE_NURSERY, 13.0f, 28.0f, 65.0f, 28.0f, 65.0f, 15000.0f, 20.0f, 700, true};

  agro::ControlOutput out = agro::evaluate_nursery(s, cfg, st);
  TEST_ASSERT_EQUAL_UINT16(agro::FAULT_NONE, out.fault_mask);
  TEST_ASSERT_EQUAL_UINT8(100, out.ch1_pct);
  TEST_ASSERT_TRUE(out.ch2_on);

  s.aux_a = 10.0f;  // Nighttime
  out = agro::evaluate_nursery(s, cfg, st);
  TEST_ASSERT_EQUAL_UINT8(0, out.ch1_pct);

  s.aux_a = 15000.0f;
  s.tank_ok = false;
  out = agro::evaluate_nursery(s, cfg, st);
  TEST_ASSERT_TRUE((out.fault_mask & agro::FAULT_DRY_TANK) != 0);
  TEST_ASSERT_EQUAL_UINT8(0, out.ch1_pct);
}

void test_compost_pfrp_and_overtemp_cooling() {
  agro::CompostConfig cfg = agro::default_compost_config();
  agro::PersistentState st = {false, 0.0f, 0.0f, 0.0f};
  agro::SensorFrame s = {4000, agro::MODE_COMPOST, 12.9f, 60.0f, 0.0f, 22.0f, 50.0f, 3600.0f, 30.0f, 0, true};

  agro::ControlOutput out = agro::evaluate_compost(s, cfg, st);
  TEST_ASSERT_EQUAL_UINT16(agro::FAULT_NONE, out.fault_mask);
  TEST_ASSERT_FLOAT_WITHIN(0.01f, 1.0f, out.metric_a);

  s.t1_c = 73.5f;
  out = agro::evaluate_compost(s, cfg, st);
  TEST_ASSERT_TRUE((out.fault_mask & agro::FAULT_OVER_TEMP) != 0);
  TEST_ASSERT_EQUAL_UINT8(100, out.ch1_pct);
  TEST_ASSERT_TRUE(out.ch2_on);
}

void test_biochar_pyrolysis_and_low_batt_hysteresis() {
  agro::BiocharConfig bcfg = agro::default_biochar_config();
  agro::PersistentState st = {false, 0.0f, 0.0f, 0.0f};
  agro::SensorFrame s = {5000, agro::MODE_BIOCHAR, 13.0f, 560.0f, 0.0f, 24.0f, 45.0f, 600.0f, 100.0f, 0, true};

  agro::ControlOutput out = agro::evaluate_biochar(s, bcfg, st);
  TEST_ASSERT_EQUAL_UINT16(agro::FAULT_NONE, out.fault_mask);
  TEST_ASSERT_FLOAT_WITHIN(0.05f, 10.0f, out.metric_a);
  TEST_ASSERT_FLOAT_WITHIN(0.1f, 22.0f, out.metric_b);

  agro::DryerConfig dcfg = agro::default_dryer_config();
  agro::SensorFrame d = {6000, agro::MODE_DRYER, 11.1f, 26.0f, 50.0f, 34.0f, 40.0f, 15.0f, 0.0f, 0, true};
  out = agro::evaluate_dryer(d, dcfg, st);
  TEST_ASSERT_TRUE((out.fault_mask & agro::FAULT_LOW_BATT) != 0);
  d.batt_v = 11.7f;
  out = agro::evaluate_dryer(d, dcfg, st);
  TEST_ASSERT_TRUE((out.fault_mask & agro::FAULT_LOW_BATT) != 0);
  d.batt_v = 12.2f;
  out = agro::evaluate_dryer(d, dcfg, st);
  TEST_ASSERT_EQUAL_UINT16(agro::FAULT_NONE, out.fault_mask);
}

void test_soil_flux_ideal_gas_respiration() {
  agro::SoilFluxConfig cfg = agro::default_soil_flux_config();
  agro::PersistentState st = {false, 0.0f, 0.0f, 0.0f};
  // dC/dt = 1.0 ppm/s at 25 C, 101.325 kPa -> moles ~0.154 mol -> Fs ~4.90 umol/m2/s
  agro::SensorFrame s = {7000, agro::MODE_SOIL_FLUX, 13.1f, 25.0f, 65.0f, 101.325f, 60.0f, 1.0f, 82.0f, 0, true};
  agro::ControlOutput out = agro::evaluate_soil_flux(s, cfg, st);
  TEST_ASSERT_EQUAL_UINT16(agro::FAULT_NONE, out.fault_mask);
  TEST_ASSERT_FLOAT_WITHIN(0.2f, 4.90f, out.metric_a);
  TEST_ASSERT_EQUAL_UINT8(30, out.ch1_pct);
  TEST_ASSERT_TRUE(out.ch2_on);
}

void test_silvopasture_fence_short_and_dry_trough_alerts() {
  agro::SilvopastureConfig cfg = agro::default_silvopasture_config();
  agro::PersistentState st = {false, 0.0f, 0.0f, 0.0f};
  // Healthy: 6.5 kV, pulse 1 s ago, trough 80%
  agro::SensorFrame s = {8000, agro::MODE_SILVOPASTURE, 13.2f, 24.0f, 80.0f, 24.0f, 50.0f, 6.5f, 38.0f, 1, true};
  agro::ControlOutput out = agro::evaluate_silvopasture(s, cfg, st);
  TEST_ASSERT_EQUAL_UINT16(agro::FAULT_NONE, out.fault_mask);
  TEST_ASSERT_FALSE(out.ch2_on);

  // Fence shorted (1.2 kV) -> FAULT_FENCE_SHORT + alarm ON
  s.aux_a = 1.2f;
  out = agro::evaluate_silvopasture(s, cfg, st);
  TEST_ASSERT_TRUE((out.fault_mask & agro::FAULT_FENCE_SHORT) != 0);
  TEST_ASSERT_TRUE(out.ch2_on);

  // Fence ok again, trough drops to 15% -> FAULT_DRY_TANK + alarm ON
  s.aux_a = 6.2f;
  s.rh1_pct = 15.0f;
  out = agro::evaluate_silvopasture(s, cfg, st);
  TEST_ASSERT_TRUE((out.fault_mask & agro::FAULT_DRY_TANK) != 0);
  TEST_ASSERT_TRUE(out.ch2_on);
}

void test_ipm_trap_threshold_and_dawn_dusk_led() {
  agro::IpmTrapConfig cfg = agro::default_ipm_trap_config();
  agro::PersistentState st = {false, 0.0f, 0.0f, 0.0f};
  // Below threshold (2 pests/day), daytime sleep -> LED off, alert off
  agro::SensorFrame s = {9000, agro::MODE_IPM_TRAP, 13.0f, 26.0f, 58.0f, 26.0f, 58.0f, 2.0f, 195.0f, 0, true};
  agro::ControlOutput out = agro::evaluate_ipm_trap(s, cfg, st);
  TEST_ASSERT_EQUAL_UINT16(agro::FAULT_NONE, out.fault_mask);
  TEST_ASSERT_EQUAL_UINT8(0, out.ch1_pct);
  TEST_ASSERT_FALSE(out.ch2_on);

  // Threshold crossed (7 pests/day) during dawn photo window (since_event_s == 1)
  s.aux_a = 7.0f;
  s.since_event_s = 1;
  out = agro::evaluate_ipm_trap(s, cfg, st);
  TEST_ASSERT_TRUE((out.fault_mask & agro::FAULT_PEST_THRESHOLD) != 0);
  TEST_ASSERT_EQUAL_UINT8(80, out.ch1_pct);
  TEST_ASSERT_TRUE(out.ch2_on);
}

void test_aem_telemetry_format() {
  agro::SensorFrame s = {12000, agro::MODE_SOIL_FLUX, 13.3f, 24.5f, 65.0f, 101.3f, 60.0f, 1.0f, 75.0f, 0, true};
  agro::ControlOutput out = {30, true, 0, agro::FAULT_NONE, 4.91f, 75.00f};
  char buf[160];
  int n = agro::format_aem_line(buf, sizeof(buf), s, out);
  TEST_ASSERT_TRUE(n > 20);
  TEST_ASSERT_EQUAL_INT(0, strncmp(buf, "$AEM,1,12000,SOIL_FLUX,13.30,24.5,65.0,101.3,60.0,4.91,75.00,30,1,0,0", 69));
}

int main(int argc, char** argv) {
  (void)argc;
  (void)argv;
  UNITY_BEGIN();
  RUN_TEST(test_dryer_normal_solar_and_dew_lock);
  RUN_TEST(test_dryer_seed_overtemp_dump);
  RUN_TEST(test_nursery_vpd_mist_and_dry_tank_guard);
  RUN_TEST(test_compost_pfrp_and_overtemp_cooling);
  RUN_TEST(test_biochar_pyrolysis_and_low_batt_hysteresis);
  RUN_TEST(test_soil_flux_ideal_gas_respiration);
  RUN_TEST(test_silvopasture_fence_short_and_dry_trough_alerts);
  RUN_TEST(test_ipm_trap_threshold_and_dawn_dusk_led);
  RUN_TEST(test_aem_telemetry_format);
  return UNITY_END();
}
