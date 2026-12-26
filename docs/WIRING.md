# Shared Pinout & Wiring Reference (`docs/WIRING.md`)

All three modules share **one pinout** on the `ESP32-WROOM-32` or `Raspberry Pi Pico 2 (RP2350)`. Every inductive 12 V load (fan, mist pump, solenoid valve, compost blower) MUST include a **`1N5408` flyback diode** across its terminals with the **silver cathode band on `+12 V`**.

---

## 1. Power Bus (All Modules)

```text
50 W 12 V Solar Panel ──► 10 A Solar Charge Controller
                              ├── BATT (+/-) ──► [10 A INLINE FUSE on RED +] ──► 12 V 12 Ah LiFePO4
                              └── LOAD (+/-) ──┬──► 12 V→5 V Buck ──► Brain VIN (5 V) & Servo Damper
                                               └──► 12 V Rail ──► MOSFET CH1 & CH2 Loads (+ 1N5408 diodes)
```

---

## 2. Unified GPIO Pin Map

| Signal | ESP32-WROOM-32 | Raspberry Pi Pico 2 | Connected Hardware |
| :--- | :---: | :---: | :--- |
| `I2C SDA` | `GPIO 21` | `GP4` | `SSD1306 OLED` (`0x3C`), `SHT40 #1` (`0x44`), `BH1750` (`0x23`) |
| `I2C SCL` | `GPIO 22` | `GP5` | Shared I2C clock (`4.7 kΩ` pull-ups on breakout boards) |
| `I2C2 / MUX` | `GPIO 16 / 17` | `GP6 / GP7` | `SHT40 #2` exhaust chamber probe (Module 1 Dryer) |
| `ONEWIRE_CORE` | `GPIO 4` | `GP10` | 1 m Stainless `DS18B20` compost core probe (`4.7 kΩ` to `3.3 V`) |
| `LEAF_WET_ADC` | `GPIO 34` (ADC) | `GP26` (ADC0) | Artificial leaf-wetness evaporation pad (Module 2 Nursery) |
| `VBATT_ADC` | `GPIO 35` (ADC) | `GP27` (ADC1) | `100 kΩ / 33 kΩ` battery voltage divider (`0–16 V` → `0–3.3 V`) |
| `SPI_MAX6675` | `SCK=18, MISO=19, CS=5` | `SCK=18, MISO=16, CS=17` | K-type biochar kiln thermocouple amplifier (Module 3 Biochar) |
| `MOSFET_CH1` | `GPIO 25` (PWM) | `GP14` (PWM) | Dryer Exhaust Fans / Nursery Mist Pump / Compost ASP Blower |
| `MOSFET_CH2` | `GPIO 26` | `GP15` | Dryer Aux Heater-Assist Fan / Nursery NC Solenoid / Alarm Buzzer |
| `SERVO_DAMPER` | `GPIO 27` (PWM 50 Hz) | `GP16` (PWM 50 Hz) | Module 1 Night-Dew Intake Damper (`MG996R` powered from `5 V` buck) |
| `MODE_SW_A / B` | `GPIO 32 / 33` | `GP20 / GP21` | 3-Position Mode Selector (`00`=Dryer, `01`=Nursery, `10`=Compost, `11`=Biochar) |

---

## 3. Critical Polarity & Protection Checklist

1. **Common Ground:** Connect `GND` (`BLACK`) of the 12 V solar load, 5 V buck converter, MOSFET boards, and microcontroller together at one star-ground terminal block.
2. **Never Power Servo From Brain 3.3 V Pin:** Power the `MG996R` damper servo directly from the `5 V 3 A` buck output (sharing `GND` with the brain).
3. **10 A Fuse First:** Place the fuse holder within `15 cm` of the battery `+` lug before closing any circuit.
