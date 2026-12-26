// SPDX-License-Identifier: MIT
// Shared ESP32 / Raspberry Pi Pico 2 firmware entry point for Open Agroecology Modules v1.1.0.
// Streams $AEM,1 CSV telemetry over 115200 baud USB Serial and accepts mode commands:
//   0=DRYER, 1=NURSERY, 2=COMPOST, 3=BIOCHAR, 4=SOIL_FLUX, 5=SILVOPASTURE, 6=IPM_TRAP

#ifndef UNIT_TEST

#include <Arduino.h>
#include "agro_core.h"

#if defined(ARDUINO_ARCH_ESP32)
static const int PIN_CH1_PWM = 25;
static const int PIN_CH2_OUT = 26;
static const int PIN_MODE_A = 32;
static const int PIN_MODE_B = 33;
static const int PIN_VBATT = 35;
static const int PIN_LEAF_ADC = 34;
#else
static const int PIN_CH1_PWM = 14;
static const int PIN_CH2_OUT = 15;
static const int PIN_MODE_A = 20;
static const int PIN_MODE_B = 21;
static const int PIN_VBATT = 27;
static const int PIN_LEAF_ADC = 26;
#endif

static agro::PersistentState g_state = {false, 0.0f, 0.0f, 0.0f};
static agro::DryerConfig g_dryer_cfg = agro::default_dryer_config();
static agro::NurseryConfig g_nursery_cfg = agro::default_nursery_config();
static agro::CompostConfig g_compost_cfg = agro::default_compost_config();
static agro::BiocharConfig g_biochar_cfg = agro::default_biochar_config();
static agro::SoilFluxConfig g_flux_cfg = agro::default_soil_flux_config();
static agro::SilvopastureConfig g_silvo_cfg = agro::default_silvopasture_config();
static agro::IpmTrapConfig g_ipm_cfg = agro::default_ipm_trap_config();
static agro::ModuleMode g_override_mode = agro::MODE_DRYER;
static bool g_use_serial_override = false;
static uint32_t g_last_tick_ms = 0;
static uint32_t g_since_mist_s = 600;

static agro::ModuleMode read_mode_switch() {
  if (g_use_serial_override) return g_override_mode;
  int a = digitalRead(PIN_MODE_A) == LOW ? 1 : 0;
  int b = digitalRead(PIN_MODE_B) == LOW ? 1 : 0;
  uint8_t idx = static_cast<uint8_t>((b << 1) | a);
  return static_cast<agro::ModuleMode>(idx);
}

static float read_battery_voltage() {
  int raw = analogRead(PIN_VBATT);
  float v = (static_cast<float>(raw) / 4095.0f) * 16.0f;
  return (v < 2.0f) ? 13.1f : v;
}

void setup() {
  Serial.begin(115200);
  pinMode(PIN_CH1_PWM, OUTPUT);
  pinMode(PIN_CH2_OUT, OUTPUT);
  pinMode(PIN_MODE_A, INPUT_PULLUP);
  pinMode(PIN_MODE_B, INPUT_PULLUP);
  digitalWrite(PIN_CH1_PWM, LOW);
  digitalWrite(PIN_CH2_OUT, LOW);
  g_last_tick_ms = millis();
  Serial.println("# Open Agroecology Modules v1.1.0 ($AEM,1) - Send 0..6 to switch module mode");
}

void loop() {
  while (Serial.available() > 0) {
    char c = static_cast<char>(Serial.read());
    if (c >= '0' && c <= '6') {
      g_override_mode = static_cast<agro::ModuleMode>(c - '0');
      g_use_serial_override = true;
    }
  }

  uint32_t now = millis();
  if (now - g_last_tick_ms < 1000u) return;
  float dt_s = static_cast<float>(now - g_last_tick_ms) / 1000.0f;
  g_last_tick_ms = now;
  g_since_mist_s += static_cast<uint32_t>(dt_s);

  agro::SensorFrame frame;
  frame.uptime_ms = now;
  frame.mode = read_mode_switch();
  frame.batt_v = read_battery_voltage();
  frame.tank_ok = true;
  frame.since_event_s = g_since_mist_s;

  if (frame.mode == agro::MODE_DRYER) {
    frame.t1_c = 28.5f; frame.rh1_pct = 52.0f; frame.t2_c = 36.2f; frame.rh2_pct = 38.0f;
    frame.aux_a = 14.5f; frame.aux_b = 0.0f;
  } else if (frame.mode == agro::MODE_NURSERY) {
    frame.t1_c = 29.0f; frame.rh1_pct = 62.0f; frame.t2_c = 29.0f; frame.rh2_pct = 62.0f;
    frame.aux_a = 18000.0f;
    frame.aux_b = (static_cast<float>(analogRead(PIN_LEAF_ADC)) / 4095.0f) * 100.0f;
  } else if (frame.mode == agro::MODE_COMPOST) {
    frame.t1_c = 60.5f; frame.rh1_pct = 0.0f; frame.t2_c = 22.0f; frame.rh2_pct = 55.0f;
    frame.aux_a = dt_s; frame.aux_b = static_cast<float>((now / 1000u) % 900u);
  } else if (frame.mode == agro::MODE_BIOCHAR) {
    frame.t1_c = 540.0f; frame.rh1_pct = 0.0f; frame.t2_c = 24.0f; frame.rh2_pct = 48.0f;
    frame.aux_a = dt_s; frame.aux_b = 65.0f;
  } else if (frame.mode == agro::MODE_SOIL_FLUX) {
    frame.t1_c = 22.5f; frame.rh1_pct = 68.0f; frame.t2_c = 101.3f; frame.rh2_pct = 60.0f;
    frame.aux_a = 0.85f; frame.aux_b = 65.0f;
  } else if (frame.mode == agro::MODE_SILVOPASTURE) {
    frame.t1_c = 25.0f; frame.rh1_pct = 78.0f; frame.t2_c = 25.0f; frame.rh2_pct = 50.0f;
    frame.aux_a = 6.4f; frame.aux_b = 34.0f; frame.since_event_s = 1u;
  } else {
    frame.t1_c = 26.0f; frame.rh1_pct = 62.0f; frame.t2_c = 26.0f; frame.rh2_pct = 62.0f;
    frame.aux_a = 3.0f; frame.aux_b = 210.0f; frame.since_event_s = 0u;
  }

  agro::ControlOutput out;
  switch (frame.mode) {
    case agro::MODE_DRYER:        out = agro::evaluate_dryer(frame, g_dryer_cfg, g_state); break;
    case agro::MODE_NURSERY:      out = agro::evaluate_nursery(frame, g_nursery_cfg, g_state); break;
    case agro::MODE_COMPOST:      out = agro::evaluate_compost(frame, g_compost_cfg, g_state); break;
    case agro::MODE_BIOCHAR:      out = agro::evaluate_biochar(frame, g_biochar_cfg, g_state); break;
    case agro::MODE_SOIL_FLUX:    out = agro::evaluate_soil_flux(frame, g_flux_cfg, g_state); break;
    case agro::MODE_SILVOPASTURE: out = agro::evaluate_silvopasture(frame, g_silvo_cfg, g_state); break;
    default:                      out = agro::evaluate_ipm_trap(frame, g_ipm_cfg, g_state); break;
  }

  if (frame.mode == agro::MODE_NURSERY && out.ch1_pct > 0) {
    g_since_mist_s = 0;
  }

  analogWrite(PIN_CH1_PWM, (static_cast<int>(out.ch1_pct) * 255) / 100);
  digitalWrite(PIN_CH2_OUT, out.ch2_on ? HIGH : LOW);

  char line[160];
  agro::format_aem_line(line, sizeof(line), frame, out);
  Serial.println(line);
}

#endif  // UNIT_TEST
