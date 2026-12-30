# Reglas obligatorias de seguridad, higiene alimentaria y campo (`SAFETY.es.md` — Módulos 1–6)

> Traducción asistida por máquina, necesita revisión por un hablante nativo. La versión de referencia es [SAFETY.md](SAFETY.md) (inglés); si hay diferencias, vale la versión en inglés. Otros idiomas: [Français](SAFETY.fr.md).

> **Descargo de responsabilidad:** `open-agroecology-modules` ofrece planes educativos gratuitos bajo licencia MIT de hardware, firmware y simuladores (**NO** están certificados bajo UL, CE, FCC, USDA NOP, IEC 60335-2-76 ni registros de créditos de carbono). Usted asume toda la responsabilidad por la construcción segura, el aislamiento eléctrico, la higiene alimentaria y la prevención de incendios.

---

## 1. Seguridad compartida de energía solar y batería de 12 V (Todos los 6 módulos)
- **🔴 Fusible obligatorio de 10 A en el cable ROJO (+):** Coloque un **fusible de cuchilla en línea de 10 A** a menos de **15 cm** del borne positivo (`+`) de la batería antes de cerrar cualquier circuito.
- **🔴 Estrictamente 12 V CC fuera de red:** Nunca conecte corriente alterna de red `120 V / 230 V` dentro de estas cajas ni a las placas MOSFET.
- **🟡 Protección con diodo de rueda libre (*flyback*):** Conecte un diodo `1N5408` en paralelo a cada ventilador, bomba, electroválvula, soplador o sirena de 12 V (**la franja plateada hacia el `+12 V`**).
- **🟢 Prensaestopas inferiores y bucles de goteo:** Entre en las cajas IP65 ÚNICAMENTE por la parte inferior con bucles de goteo en forma de U hacia abajo.

---

## 2. Módulo 1 (Deshidratador solar) — Aflatoxinas y materiales aptos para alimentos
- **⚠️ Prevención de aflatoxinas:** Nunca selle en bolsas herméticas granos, café, cacao o cacahuates/maní aún tibios o húmedos. Enfríelos primero y confirme una humedad seca segura (`< 12 %` en granos/café, `< 8 %` en cacao/frutos secos/semillas) para prevenir el moho cancerígeno *Aspergillus* (aflatoxina).
- **🟢 Solo materiales sin tratar aptos para alimentos:** Use madera sin tratar (únicamente tarimas/palets con sello térmico `HT` — NUNCA palets químicos `MB`, madera impregnada a presión ni malla de acero galvanizado con zinc en contacto con frutas ácidas).
- **🟢 Límite de germinación de semillas:** Mantenga las semillas destinadas a siembra a `≤ 38 °C`.

## 3. Módulo 2 (Nebulización de vivero) — Agua limpia y protección de bomba
- **🟢 Solo agua limpia y filtrada:** Filtre el agua de lluvia con un **filtro de malla 120** (o agua tratada con UV-C del Kit 05). Nunca nebulice aguas residuales ni agua estancada de estanques (riesgo de aerosol de *Legionella*).
- **🟢 Electroválvula Normalmente Cerrada (NC) e interruptor de flotador:** Use siempre una electroválvula NC y un interruptor de nivel en el tanque para que un depósito vacío nunca queme la bomba y un corte de energía nunca inunde las plántulas.

## 4. Módulo 3 (Compost ASP y horno de biocarbón) — Seguridad contra incendios y CO
- **🔴 Combustión espontánea del compost:** Nuestro firmware activa `100 %` de enfriamiento a `68 °C` y dispara alarma a `72 °C`. Si una pila grande supera alguna vez los `75 °C`, mójela y extiéndala de inmediato.
- **🔴 Regla de uso exterior y monóxido de carbono (CO) para el horno de biocarbón:** Opere los hornos Kon-Tiki **estrictamente al aire libre con ≥ 10 m libres** de edificios, árboles y pasto seco, con un **tambor de 200 L de agua o manguera de apagado listos ANTES de encender**. Nunca respire el humo ni lo use en interiores (CO letal). Mantenga la electrónica a `≥ 1,5 m` del cono caliente y espere 48 horas tras el apagado con agua desde abajo (`< 60 °C`) antes de almacenar el biocarbón cerca de estructuras.

---

## 5. Módulo 4 (Laboratorio de CO₂ del suelo Open FluxBox) — Calibración y honestidad
- **🟢 Límites científicos honestos:** Open FluxBox mide la **respiración biológica relativa del suelo** ($\mu\text{mol}\,\text{m}^{-2}\,\text{s}^{-1}$) y la **infiltración con anillo simple (`mm/h`)** para el autoseguimiento del agricultor (`"verified": false`). **NO** es una auditoría MRV certificada de un registro de créditos de carbono.
- **🟢 Verificación de deriva a cero:** Deje funcionar el sensor NDIR de CO₂ en aire exterior limpio (`~420 ppm`) durante 3 minutos antes de cada sesión en parcela; nunca sumerja la tapa con el sensor en agua.

## 6. Módulo 5 (Guardián silvopastoril de cerca y bebedero) — Aislamiento de alto voltaje 🔴
- **🔴 NUNCA CONSTRUYA UN ENERGIZADOR CASERO DE DESCARGAS PARA CERCA ELÉCTRICA:** Los energizadores de alto voltaje para ganado están estrictamente regulados por seguridad (límites de duración de pulso y energía de la norma `IEC 60335-2-76` para evitar electrocuciones fatales). Compre siempre un **energizador solar comercial certificado** y use el Módulo 5 estrictamente como un **monitor de pulsos capacitivo/inductivo sin contacto**.
- **🔴 Aislamiento galvánico obligatorio:** Nunca conecte el conductor de la cerca directamente a un pin del ESP32/Pico 2. Coloque la manga captadora aislada **sobre el cable de salida aislado** (o mantenga una separación dieléctrica de aire de `≥ 10 mm`) detrás de una resistencia de alto voltaje de `10 MΩ` + diodo supresor TVS de `3,3 V` + optoacoplador, y **APAGUE** el energizador comercial antes de sujetarlo o darle mantenimiento.
- **🟢 Bienestar animal:** Nunca dependa únicamente de alertas remotas — revise físicamente los bebederos del rebaño con regularidad durante olas de calor extremo.

## 7. Módulo 6 (Trampa IPM solar con feromonas cero pesticidas) — Protección de polinizadores
- **🟢 Solo atrayentes específicos de la especie:** Use feromonas específicas de la plaga objetivo (por ejemplo, gusano cogollero, polilla de la manzana, mosca de la fruta) y evite luces UV brillantes matainsectos que matan polillas benéficas, crisopas y polinizadores.
- **🟢 Control biológico primero:** Cuando el conteo diario de plagas supere el Umbral de Acción Económica, aplique **controles biológicos** (*Bacillus thuringiensis*, avispas *Trichogramma*, aceite de neem/arcilla caolín, recolección manual) al atardecer, después de que las abejas hayan regresado a sus colmenas.
