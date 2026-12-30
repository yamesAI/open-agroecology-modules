# Guía de montaje modular paso a paso (`BUILD-GUIDE.es.md` — Módulos 1–6)

> **Lea [SAFETY.es.md](SAFETY.es.md) primero.** Estos planes abiertos de hardware, firmware y simulación tienen fines educativos y no están certificados (ni UL, CE, FCC, USDA NOP, IEC 60335-2-76 ni registros de créditos de carbono).
>
> Traducción asistida por máquina, bienvenida la revisión por hablantes nativos. Versión de referencia: [BUILD-GUIDE.md](BUILD-GUIDE.md) (inglés) · [Français](BUILD-GUIDE.fr.md).

Construya la **Caja Núcleo Compartida (Etapa 0)** una sola vez (30 minutos) y luego conecte cualquiera de los **6 módulos** que necesite su finca — ¡o cambie de modo en cualquier momento con el interruptor DIP o los comandos por puerto serie USB `M0`–`M6`!

---

## Etapa 0 — Caja Núcleo Compartida (Requerida para los 6 módulos) 🟢
1. **Prensaestopas únicamente en la parte inferior:** Perfore 6 prensaestopas PG9/PG11 a lo largo de la pared inferior de la caja IP65, dejando bucles de goteo en forma de U en todos los cables.
2. **Fusible de 10 A en el cable ROJO (+) y verificar `5,0 V` primero:** Cablee `Batería 12 V (+) → Fusible de cuchilla en línea de 10 A (< 15 cm) → Controlador solar → Convertidor reductor (buck) 12 V→5 V`. Verifique `5,0 V ± 0,1 V` con un multímetro *antes* de conectar el controlador de \$5.
3. **Diodos de rueda libre (*flyback*) para MOSFET:** Conecte diodos `1N5408` en paralelo a cualquier motor, electroválvula o sirena de 12 V (**la franja plateada debe ir directamente al cable rojo `+12 V`**).

---

## Módulo 1 — Deshidratador solar de cultivos, café, cacao y semillas (`M0`) 🟢
1. Construya un gabinete de madera sin tratar con cubierta transparente inclinada, un lecho de almacenamiento térmico de 4–6 cm con piedras o ladrillos negros y bandejas de acero inoxidable de grado alimenticio.
2. Instale `SHT40 #1` (toma de aire exterior a la sombra), `SHT40 #2` (salida superior), dos ventiladores de extracción de 12 V (`CH1`) y la compuerta antirocío nocturno `MG996R` (`GPIO 27`/`GP16`).
3. **Verificación:** Sople aire húmedo con su aliento sobre el sensor exterior `SHT40 #1` → confirme que el servo cierra la compuerta (`DEW LOCK`).

## Módulo 2 — Controlador de nebulización por VPD para vivero agroforestal (`M1`) 🟢
1. Conecte la tubería en este orden: `Tanque limpio → Filtro de malla 120 → Bomba de diafragma 12 V (CH1) → Electroválvula 12 V Normalmente Cerrada / NC (CH2) → Boquillas de nebulización de latón de 0,2 mm`.
2. Instale el sensor `SHT40` dentro de nuestro escudo de radiación impreso en 3D (`cad/agro_mounts.scad`), junto con el sensor de luz `BH1750` y la placa de humedad foliar a la altura de las plántulas.
3. **Verificación:** Confirme que salga una niebla fina sin goteos en los racores y compruebe que el flotador de tanque vacío detiene la bomba de inmediato.

## Módulo 3 — Soplador de compost ASP (`M2`) y horno de biocarbón Kon-Tiki (`M3`) 🟡 / 🔴
1. **Compost ASP (Pila Estática Aireada):** Perfore dos filas de orificios de `6 mm` mirando **hacia abajo** a lo largo de `1,5–2 m` de tubo PVC de `50 mm` bajo 15 cm de astillas de madera; acople un soplador marino de sentina de 12 V (`CH1`); inserte la sonda de núcleo de acero inoxidable de 1 m `DS18B20` (verifique primero `0 °C` en agua con hielo).
2. **Horno de biocarbón (SOLO AL AIRE LIBRE CON ≥ 10 m DESPEJADOS):** Sujete el termopar tipo K con malla de acero inoxidable (`MAX6675`) en la **pared exterior del cono de acero**, manteniendo toda la electrónica a `≥ 1,5 m` de distancia. Verifique que la temperatura suba al calentarlo y apague el biocarbón a fondo de abajo hacia arriba con agua hasta bajar de `< 60 °C`.

---

## Módulo 4 — Laboratorio portátil de CO₂ del suelo e infiltración Open FluxBox (`M4`) 🟢
1. **Cortar y sellar el collar de PVC:** Corte un tramo de `15 cm` de tubo de PVC de `200 mm (8 pulgadas)`; bisele ligeramente el borde inferior para clavarlo `3 cm` en el suelo sin perturbar las raíces (dejando `12 cm` de cámara superior = `3,77 L`).
2. **Instalar el sensor NDIR de CO₂ y el ventilador mezclador en la tapa:** Pegue cinta de espuma EPDM de celda cerrada alrededor del borde de la tapa; monte el sensor `SCD41` (o `MH-Z19B`), el `BME280` y un ventilador suave de 5 V y 40 mm (`CH1` al 30 % PWM — ¡mezcla el aire sin soplar tierra!).
3. **Puesta a cero de 3 minutos en aire fresco:** Mantenga la tapa abierta al aire libre hasta que el CO₂ se estabilice cerca de `~420 ppm`, luego coloque la tapa sobre el collar para una **medición de pendiente lineal de 120 segundos** (`µmol/m²/s`).
4. **Prueba paralela de infiltración con anillo simple:** Clave un anillo de metal o PVC de `150 mm` a `5 cm` de profundidad en suelo adyacente, vierta `25 mm` de agua (`~442 mL`) y cronometre hasta que desaparezca el brillo superficial (`mm/h`).

## Módulo 5 — Guardián silvopastoril de cerca eléctrica y bebedero (`M5`) 🟡 / 🔴
1. **¡Apague primero el energizador comercial certificado de la cerca!** Nunca construya un generador casero de descargas eléctricas.
2. **Colocar la manga captadora sin contacto:** Envuelva cinta de cobre aislada limpiamente sobre el cable de salida aislado (manteniendo el aislamiento dieléctrico), conectada a través de una resistencia de `10 MΩ` + diodo supresor TVS de `3,3 V` + optoacoplador hacia `GPIO 34`/`GP26`.
3. **Instalar el sensor seco de bebedero y LoRa:** Fije la sonda ultrasónica IP67 `JSN-SR04T` en seco por encima del borde del bebedero del ganado; conecte el módulo LoRa `SX1262`/`RFM95` y la sirena de alerta de 12 V (`CH2`).
4. **Prueba de cortocircuito (*Stop-and-Check*):** Encienda de nuevo el energizador comercial, verifique una lectura proxy `> 5 kV`, y luego toque la cerca con una sonda de prueba aislada puesta a tierra — ¡confirme que `FAULT_FENCE_SHORT` se dispara en menos de 5 segundos!

## Módulo 6 — Trampa cámara solar IPM con feromonas cero pesticidas (`M6`) 🟢
1. **Plegar la trampa delta de Coroplast:** Marque y pliegue una lámina reciclada de polipropileno corrugado en un techo triangular de `28 × 20 × 18 cm` con bandeja inferior extraíble para la tarjeta pegajosa (el soporte de cámara en `cad/agro_mounts.scad` encaja en la cumbrera del techo).
2. **Instalar ESP32-S3-CAM y anillo LED difuso:** Apunte la lente hacia abajo (distancia de enfoque de `16 cm`) sobre la tarjeta pegajosa con un anillo LED blanco cálido difuso de 5 V (`CH1`) para obtener fotos nítidas y uniformes al amanecer y al atardecer (sin reflejos fuertes y sin luz UV que mate abejas).
3. **Colgar el atrayente específico:** Sujete el septo de feromona específico de la plaga bajo el techo, cuelgue la trampa a la altura del dosel del cultivo en el borde de barlovento del huerto e inspeccione los conteos diarios frente al umbral de acción biológica de su cultivo.
