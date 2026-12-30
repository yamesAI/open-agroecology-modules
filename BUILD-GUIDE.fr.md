# Guide de montage modulaire étape par étape (`BUILD-GUIDE.fr.md` — Modules 1 à 6)

> **Lisez [SAFETY.fr.md](SAFETY.fr.md) d'abord.** Ces plans matériels, firmwares et simulateurs open source sont fournis à titre éducatif et ne sont pas certifiés (ni UL, CE, FCC, USDA NOP, CEI/IEC 60335-2-76, ni registres de crédits carbone).
>
> Traduction assistée par machine, relecture par des locuteurs natifs bienvenue. Version de référence : [BUILD-GUIDE.md](BUILD-GUIDE.md) (anglais) · [Español](BUILD-GUIDE.es.md).

Construisez le **Boîtier Cœur Partagé (Étape 0)** une seule fois (30 minutes), puis branchez n'importe lequel des **6 modules** dont votre ferme a besoin — ou changez de mode à tout moment avec le commutateur DIP ou les commandes série USB `M0`–`M6` !

---

## Étape 0 — Boîtier Cœur Partagé (Requis pour les 6 modules) 🟢
1. **Presse-étoupes par le bas uniquement :** Percez 6 presse-étoupes PG9/PG11 sur la paroi inférieure du boîtier IP65, avec des boucles d'égouttement en forme de U sur chaque câble.
2. **Fusible 10 A sur le fil ROUGE (+) et contrôle `5,0 V` d'abord :** Câblez `Batterie 12 V (+) → Fusible à lame en ligne 10 A (< 15 cm) → Régulateur solaire → Convertisseur abaisseur (buck) 12 V→5 V`. Vérifiez `5,0 V ± 0,1 V` au multimètre *avant* de brancher le contrôleur à 5 \$.
3. **Diodes de roue libre (*flyback*) MOSFET :** Branchez une diode `1N5408` aux bornes de chaque moteur, électrovanne ou sirène 12 V (**bande argentée directement sur le fil rouge `+12 V`**).

---

## Module 1 — Déshydrateur solaire pour cultures, café, cacao et semences (`M0`) 🟢
1. Construisez une armoire en bois non traité à vitrage incliné avec un lit de stockage thermique de 4–6 cm en pierres ou briques noires et des claies en acier inoxydable de qualité alimentaire.
2. Montez `SHT40 #1` (entrée d'air extérieure à l'ombre), `SHT40 #2` (évacuation haute), deux ventilateurs d'extraction 12 V (`CH1`) et le volet anti-rosée nocturne `MG996R` (`GPIO 27`/`GP16`).
3. **Vérification :** Soufflez sur le capteur d'entrée `SHT40 #1` → confirmez que le servo ferme le volet (`DEW LOCK`).

## Module 2 — Contrôleur de brumisation VPD pour pépinière agroforestière (`M1`) 🟢
1. Raccordez dans l'ordre : `Réservoir propre → Filtre 120 mesh → Pompe à membrane 12 V (CH1) → Électrovanne 12 V Normalement Fermée / NC (CH2) → Buses de brumisation en laiton 0,2 mm`.
2. Montez le capteur `SHT40` dans notre abri anti-rayonnement imprimé en 3D (`cad/agro_mounts.scad`), ainsi que le capteur de luminosité `BH1750` et la sonde d'humectation foliaire à hauteur des jeunes plants.
3. **Vérification :** Confirmez un fin brouillard sans aucun raccord qui goutte et vérifiez que le flotteur de réservoir vide arrête immédiatement la pompe.

## Module 3 — Soufflante de compost ASP (`M2`) et four à biochar Kon-Tiki (`M3`) 🟡 / 🔴
1. **Compost ASP (Andain Statique Aéré) :** Percez deux rangées de trous de `6 mm` orientés **vers le bas** sur `1,5–2 m` de tube PVC de `50 mm` sous 15 cm de copeaux de bois ; fixez une soufflante marine de cale 12 V (`CH1`) ; insérez la sonde cœur inox de 1 m `DS18B20` (vérifiez d'abord `0 °C` dans l'eau glacée).
2. **Four à biochar (EN EXTÉRIEUR UNIQUEMENT, ≥ 10 m DÉGAGÉS) :** Fixez le thermocouple type K tressé acier inoxydable (`MAX6675`) sur la **paroi extérieure du cône en acier**, en gardant toute l'électronique à `≥ 1,5 m`. Vérifiez que la température monte lorsqu'on le chauffe, puis éteignez le biochar par le bas avec de l'eau jusqu'à `< 60 °C`.

---

## Module 4 — Laboratoire portable de CO₂ du sol et d'infiltration Open FluxBox (`M4`) 🟢
1. **Couper et sceller le collier PVC :** Coupez un tronçon de `15 cm` de tube PVC de `200 mm (8 pouces)` ; biseautez légèrement le bord inférieur pour l'enfoncer de `3 cm` dans le sol sans perturber les racines (laissant `12 cm` de volume libre = `3,77 L`).
2. **Monter le capteur CO₂ NDIR et le ventilateur de brassage dans le couvercle :** Collez du ruban mousse EPDM à cellules fermées autour du bord du couvercle ; montez le `SCD41` (ou `MH-Z19B`), le `BME280` et un petit ventilateur 5 V 40 mm (`CH1` à 30 % PWM — brasse l'air sans souffler la terre !).
3. **Mise à zéro 3 minutes à l'air frais :** Tenez le couvercle ouvert à l'extérieur jusqu'à ce que le CO₂ se stabilise autour de `~420 ppm`, puis posez le couvercle sur le collier pour une **mesure de pente linéaire de 120 secondes** (`µmol/m²/s`).
4. **Coupler l'infiltration en anneau simple :** Enfoncez un anneau métal/PVC de `150 mm` de `5 cm` dans le sol voisin, versez `25 mm` d'eau (`~442 mL`) et chronométrez jusqu'à disparition de la brillance en surface (`mm/h`).

## Module 5 — Gardien sylvopastoral de clôture électrique et d'abreuvoir (`M5`) 🟡 / 🔴
1. **Coupez d'abord l'électrificateur commercial certifié de la clôture !** Ne construisez jamais un générateur d'impulsions haute tension artisanal.
2. **Poser le manchon capteur sans contact :** Enroulez proprement du ruban de cuivre isolé par-dessus le câble de sortie isolé (en conservant l'isolation diélectrique), câblé via une résistance de `10 MΩ` + diode TVS `3,3 V` + optocoupleur vers `GPIO 34`/`GP26`.
3. **Monter le capteur d'abreuvoir au sec et le LoRa :** Fixez la sonde ultrasonore IP67 `JSN-SR04T` au sec au-dessus du bord de l'abreuvoir du bétail ; branchez le module LoRa `SX1262`/`RFM95` et la sirène d'alerte 12 V (`CH2`).
4. **Test de court-circuit (*Stop-and-Check*) :** Rallumez l'électrificateur commercial, vérifiez une lecture proxy `> 5 kV`, puis touchez la clôture avec une sonde de test isolée reliée à la terre — confirmez que `FAULT_FENCE_SHORT` se déclenche en moins de 5 secondes !

## Module 6 — Piège caméra solaire IPM à phéromones zéro pesticide (`M6`) 🟢
1. **Plier le piège delta en Coroplast :** Rainurez et pliez une plaque recyclée de polypropylène alvéolaire en un toit triangulaire de `28 × 20 × 18 cm` avec plateau inférieur amovible pour la plaque engluée (le support caméra de `cad/agro_mounts.scad` se clipse au faîtage du toit).
2. **Monter l'ESP32-S3-CAM et l'anneau LED diffus :** Orientez l'objectif vers le bas (distance de mise au point de `16 cm`) sur la plaque engluée avec un anneau LED blanc chaud diffus 5 V (`CH1`) afin que les photos de l'aube et du crépuscule soient nettes et uniformes (sans reflets durs et sans lumière UV qui tue les abeilles !).
3. **Suspendre le leurre ciblé :** Clipsez le septum de phéromone propre à l'espèce sous le toit, suspendez le piège à hauteur du feuillage sur le bord au vent du verger et comparez les comptages quotidiens au seuil d'intervention biologique de votre culture.
