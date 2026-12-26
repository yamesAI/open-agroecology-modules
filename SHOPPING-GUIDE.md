# Printable Shopping Guide & "Show This to the Shopkeeper" Cards (`EN / ES / FR`)

Print this guide on plain paper or show it on your phone at local shops. Every part includes an **Anti-Mistake Guard ("DO NOT BUY IF...")** so beginners never waste money on the wrong component.

---

## Shop 1 — Local Solar & Battery Shop (Shared Core Power) 🟢

### Card A: 12 V Solar Panel + Charge Controller + 12 V Battery + 10 A Fuse
- **What it does:** Collects sunlight all day and stores safe 12 V power for fans, mist pumps, or compost blowers.
- **What it looks like:** A 50 W solar panel (~55 × 65 cm), a small charge-controller box, a shoebox-sized 12 V battery, and a red inline fuse holder.
- **Show the shopkeeper:**
  - **EN:** *"I need one 50 W 12 V solar panel, a 10 A 12 V solar charge controller, a 12 V 12 Ah LiFePO4 (or deep-cycle SLA) battery, and a 10 A inline blade fuse holder for the red battery wire."*
  - **ES:** *"Necesito un panel solar de 50 W 12 V, un controlador de carga solar de 10 A 12 V, una batería de 12 V 12 Ah LiFePO4 (o ciclo profundo), y un portafusible en línea de 10 A para el cable rojo."*
  - **FR:** *"J'ai besoin d'un panneau solaire 50 W 12 V, un régulateur solaire 10 A 12 V, une batterie 12 V 12 Ah LiFePO4 (ou décharge lente), et un porte-fusible en ligne 10 A pour le fil rouge."*
- **🚫 DO NOT BUY IF:** They try to sell you a car starter battery (dies in 3 months of solar cycling) or skip the **10 A fuse** on the red wire.

---

## Shop 2 — Electronics / Phone-Repair Shop (Shared Brain & Sensors) 🟡

### Card B: Shared \$5 Controller Brain + 5 V Buck + MOSFET Switches
- **What it does:** The tiny computer brain that reads your sensors and turns 12 V fans/pumps on and off quietly.
- **Show the shopkeeper:**
  - **EN:** *"Please give me: (1) one ESP32-WROOM-32 DevKitC (or Raspberry Pi Pico 2), (2) one 12 V to 5 V 3 A DC-DC buck converter, (3) two 12 V 15 A logic-level MOSFET trigger boards (IRLZ44N/AOD4184), (4) two 1N5408 diodes, and (5) one 0.96-inch 4-pin I2C OLED screen."*
  - **ES:** *"Por favor necesito: (1) un ESP32-WROOM-32 (o Raspberry Pi Pico 2), (2) un convertidor reductor 12 V a 5 V 3 A, (3) dos módulos MOSFET 12 V 15 A con optoacoplador, (4) dos diodos 1N5408, y (5) una pantalla OLED I2C de 0.96 pulgadas."*
  - **FR:** *"Je cherche : (1) un ESP32-WROOM-32 (ou Raspberry Pi Pico 2), (2) un convertisseur abaisseur 12 V vers 5 V 3 A, (3) deux modules MOSFET 12 V 15 A, (4) deux diodes 1N5408, et (5) un écran OLED I2C 0,96 pouce."*
- **🚫 DO NOT BUY IF:** They offer bare `DHT11` or `DHT22` humidity sensors (they fail permanently inside 90–95% RH nurseries and hot dryers — insist on waterproof **`SHT40` or `SHT31` probes with stainless PTFE filter caps**!).

---

## Shop 3 — Hardware, Lumber & Farm Supply Shop (Pick Your Module) 🟢

### Card C — Module 1 (Solar Crop, Coffee, Cacao & Seed Dryer)
- **Show the shopkeeper:**
  - **EN:** *"I need untreated wood boards, food-grade stainless steel mesh (for drying trays), clear UV greenhouse film, dark river stones or clay bricks (heat storage), and two 12 V 120 mm brushless fans."*
  - **ES:** *"Necesito madera sin tratar, malla de acero inoxidable grado alimenticio para bandejas, plástico UV de invernadero, piedras oscuras o ladrillos de barro, y dos ventiladores de 12 V 120 mm."*
  - **FR:** *"J'ai besoin de bois non traité, de treillis en acier inoxydable alimentaire pour plateaux, de film de serre anti-UV, de pierres sombres ou briques, et de deux ventilateurs 12 V 120 mm."*
- **🚫 DO NOT BUY IF:** The wood is green pressure-treated lumber, `MB` chemically treated pallets, or zinc-galvanized wire mesh (zinc reacts with acidic fruit!).

### Card D — Module 2 (Agroforestry Tree Nursery Mist Controller)
- **Show the shopkeeper:**
  - **EN:** *"I need a 12 V diaphragm sprayer pump (60–100 PSI, 3–5 L/min), a 120-mesh inline water filter, a 12 V normally-closed water solenoid valve, 1/4-inch mist tubing, and 6 brass 0.2 mm misting nozzles."*
  - **ES:** *"Necesito una bomba de diafragma 12 V de mochila agrícola (60–100 PSI), un filtro en línea malla 120, una electroválvula de agua 12 V normalmente cerrada, manguera micro-niebla y 6 boquillas de latón de 0.2 mm."*
  - **FR:** *"J'ai besoin d'une pompe à membrane 12 V (60–100 PSI), un filtre en ligne 120 mesh, une électrovanne d'eau 12 V normalement fermée, du tube brumisation et 6 buses en laiton 0,2 mm."*
- **🚫 DO NOT BUY IF:** The nozzles are coarse lawn sprinklers (drowns cuttings) or the solenoid is **Normally Open (NO)** (would flood your nursery if battery disconnects!).

### Card E — Module 3 (Compost ASP Blower & Biochar Kiln Monitor)
- **Show the shopkeeper:**
  - **EN:** *"I need: (1) a 1-meter 8 mm stainless steel tube + waterproof DS18B20 temperature probe + 4.7 kΩ resistor, (2) a 12 V 3-inch marine bilge blower + 2 meters of 50 mm PVC pipe (for compost air holes), and (3) a K-type high-temp thermocouple (rated 800 °C) + MAX6675 module (for outside a biochar kiln)."*
  - **ES:** *"Necesito: (1) tubo de acero inoxidable de 1 m (8 mm) + sonda DS18B20 sumergible + resistencia 4.7 kΩ, (2) soplador de sentina marino 12 V de 3 pulgadas + 2 m de tubo PVC 50 mm, y (3) termopar tipo K hasta 800 °C + módulo MAX6675."*
  - **FR:** *"J'ai besoin : (1) d'un tube inox de 1 m (8 mm) + sonde étanche DS18B20 + résistance 4,7 kΩ, (2) un ventilateur de cale marin 12 V 75 mm + 2 m de tube PVC 50 mm, et (3) un thermocouple type K (800 °C) + module MAX6675."*
- **🚫 DO NOT BUY IF:** The thermocouple has PVC-coated wire (melts instantly near a biochar kiln — require **stainless-braided or fiberglass-insulated K-type lead**!).
