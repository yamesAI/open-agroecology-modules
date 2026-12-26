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
  TEST_ASSERT_TRUE(out.metric_a > 0.0f);

  // Night-dew lock when outside RH >= 80%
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
  TEST_ASSERT_EQUAL_UINT8(90, out.damper_deg);
  TEST_ASSERT_EQUAL_UINT8(100, out.ch1_pct);
  TEST_ASSERT_TRUE(out.ch2_on);
}

void test_nursery_vpd_mist_and_dry_tank_guard() {
  agro::NurseryConfig cfg = agro::default_nursery_config();
  agro::PersistentState st = {false, 0.0f, 0.0f, 0.0f};
  // 28 C, 65% RH -> VPD ~1.32 kPa > 0.55 kPa trigger, daytime 15000 lux, dry leaf pad (20%)
  agro::SensorFrame s = {3000, agro::MODE_NURSERY, 13.0f, 28.0f, 65.0f, 28.0f, 65.0f, 15000.0f, 20.0f, 700, true};

  agro::ControlOutput out = agro::evaluate_nursery(s, cfg, st);
  TEST_ASSERT_EQUAL_UINT16(agro::FAULT_NONE, out.fault_mask);
  TEST_ASSERT_TRUE(out.metric_a > 1.2f && out.metric_a < 1.5f);
  TEST_ASSERT_EQUAL_UINT8(100, out.ch1_pct);
  TEST_ASSERT_TRUE(out.ch2_on);

  // Nighttime lux = 10 -> must NOT mist (prevents damping-off fungus)
  s.aux_a = 10.0f;
  out = agro::evaluate_nursery(s, cfg, st);
  TEST_ASSERT_EQUAL_UINT8(0, out.ch1_pct);
  TEST_ASSERT_FALSE(out.ch2_on);

  // Dry tank -> fail-safe shutdown
  s.aux_a = 15000.0f;
  s.tank_ok = false;
  out = agro::evaluate_nursery(s, cfg, st);
  TEST_ASSERT_TRUE((out.fault_mask & agro::FAULT_DRY_TANK) != 0);
  TEST_ASSERT_EQUAL_UINT8(0, out.ch1_pct);
  TEST_ASSERT_FALSE(out.ch2_on);
}

void test_compost_pfrp_and_overtemp_cooling() {
  agro::CompostConfig cfg = agro::default_compost_config();
  agro::PersistentState st = {false, 0.0f, 0.0f, 0.0f};
  // Core at 60 C for 3600 s (1 hour), phase 30 s (inside 180 s blower ON window)
  agro::SensorFrame s = {4000, agro::MODE_COMPOST, 12.9f, 60.0f, 0.0f, 22.0f, 50.0f, 3600.0f, 30.0f, 0, true};

  agro::ControlOutput out = agro::evaluate_compost(s, cfg, st);
  TEST_ASSERT_EQUAL_UINT16(agro::FAULT_NONE, out.fault_mask);
  TEST_ASSERT_FLOAT_WITHIN(0.01f, 1.0f, out.metric_a);
  TEST_ASSERT_EQUAL_UINT8(65, out.ch1_pct);

  // Over-temp >= 72 C -> force 100% blower cooling + alarm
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

  // Low battery cutoff & hysteresis on Dryer
  agro::DryerConfig dcfg = agro::default_dryer_config();
  agro::SensorFrame d = {6000, agro::MODE_DRYER, 11.1f, 26.0f, 50.0f, 34.0f, 40.0f, 15.0f, 0.0f, 0, true};
  out = agro::evaluate_dryer(d, dcfg, st);
  TEST_ASSERT_TRUE((out.fault_mask & agro::FAULT_LOW_BATT) != 0);
  TEST_ASSERT_EQUAL_UINT8(0, out.ch1_pct);

  // Still latched at 11.7 V (< 12.0 V recovery)
  d.batt_v = 11.7f;
  out = agro::evaluate_dryer(d, dcfg, st);
  TEST_ASSERT_TRUE((out.fault_mask & agro::FAULT_LOW_BATT) != 0);

  // Recovers at 12.2 V
  d.batt_v = 12.2f;
  out = agro::evaluate_dryer(d, dcfg, st);
  TEST_ASSERT_EQUAL_UINT16(agro::FAULT_NONE, out.fault_mask);
}

void test_aem_telemetry_format() {
  agro::SensorFrame s = {12000, agro::MODE_DRYER, 13.3f, 31.2f, 48.0f, 39.8f, 34.5f, 14.8f, 0.0f, 0, true};
  agro::ControlOutput out = {75, false, 90, agro::FAULT_NONE, 2.45f, 14.80f};
  char buf[160];
  int n = agro::format_aem_line(buf, sizeof(buf), s, out);
  TEST_ASSERT_TRUE(n > 20);
  TEST_ASSERT_EQUAL_INT(0, strncmp(buf, "$AEM,1,12000,DRYER,13.30,31.2,48.0,39.8,34.5,2.45,14.80,75,0,90,0", 65));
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
  RUN_TEST(test_aem_telemetry_format);
  return UNITY_END();
}
