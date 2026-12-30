# Règles obligatoires de sécurité, d'hygiène alimentaire et de terrain (`SAFETY.fr.md` — Modules 1 à 6)

> Traduction assistée par machine, à faire relire par un locuteur natif. La version de référence est [SAFETY.md](SAFETY.md) (anglais) ; en cas de différence, la version anglaise prévaut. Autres langues : [Español](SAFETY.es.md).

> **Avertissement :** `open-agroecology-modules` fournit des plans éducatifs gratuits sous licence MIT (matériel, firmware et simulateurs) **NON** certifiés UL, CE, FCC, USDA NOP, CEI/IEC 60335-2-76 ni par un registre de crédits carbone. Vous assumez l'entière responsabilité de la construction sécurisée, de l'isolation électrique, de l'hygiène alimentaire et de la prévention des incendies.

---

## 1. Sécurité partagée solaire et batterie 12 V (Tous les 6 modules)
- **🔴 Fusible 10 A obligatoire sur le fil ROUGE (+) :** Placez un **fusible à lame en ligne de 10 A** à moins de **15 cm** de la borne positive (`+`) de la batterie avant de fermer tout circuit.
- **🔴 Strictement 12 V CC hors réseau :** Ne câblez jamais du courant secteur `120 V / 230 V` CA dans ces boîtiers ou sur ces cartes MOSFET.
- **🟡 Protection par diode de roue libre (*flyback*) :** Branchez une diode `1N5408` aux bornes de chaque ventilateur, pompe, électrovanne, soufflante ou sirène 12 V (**bande argentée dirigée vers le `+12 V`**).
- **🟢 Presse-étoupes inférieurs et boucles d'égouttement :** Faites entrer les câbles dans les boîtiers IP65 UNIQUEMENT par le bas, avec des boucles d'égouttement en U vers le bas.

---

## 2. Module 1 (Déshydrateur solaire) — Aflatoxines et matériaux alimentaires
- **⚠️ Prévention des aflatoxines :** Ne scellez jamais des céréales, du café, du cacao ou des arachides encore chauds ou humides dans des sacs hermétiques. Laissez refroidir d'abord et confirmez une humidité sèche sûre (`< 12 %` pour céréales/café, `< 8 %` pour cacao/noix/semences) afin d'empêcher les moisissures cancérogènes *Aspergillus* (aflatoxines).
- **🟢 Matériaux non traités de qualité alimentaire uniquement :** Utilisez du bois non traité (palettes traitées thermiquement `HT` uniquement — JAMAIS de palettes chimiques `MB`, de bois traité sous pression ni de grillage galvanisé au zinc au contact de fruits acides).
- **🟢 Plafond de germination des semences :** Maintenez les semences destinées au semis à `≤ 38 °C`.

## 3. Module 2 (Brumisation de pépinière) — Eau propre et protection de pompe
- **🟢 Eau propre filtrée uniquement :** Filtrez l'eau de pluie à travers un **filtre 120 mesh** (ou de l'eau purifiée UV-C du Kit 05). Ne brumisez jamais d'eaux usées ni d'eau stagnante de mare (risque d'aérosol de *Legionella*).
- **🟢 Électrovanne Normalement Fermée (NF/NC) et flotteur :** Utilisez toujours une électrovanne NC et un contacteur de niveau de réservoir afin qu'un réservoir vide ne grille jamais la pompe et qu'une coupure électrique ne noie jamais les plants.

## 4. Module 3 (Compost ASP et four à biochar) — Sécurité incendie et CO
- **🔴 Combustion spontanée du compost :** Notre firmware déclenche `100 %` de refroidissement à `68 °C` et une alarme à `72 °C`. Si un grand tas dépasse un jour `75 °C`, arrosez-le et étalez-le immédiatement.
- **🔴 Règle d'extérieur et de monoxyde de carbone (CO) pour le four à biochar :** Utilisez les fours Kon-Tiki **strictement en extérieur à ≥ 10 m de distance** de tout bâtiment, arbre et herbe sèche, avec un **fût d'extinction de 200 L d'eau ou un tuyau prêt AVANT l'allumage**. Ne respirez jamais la fumée et n'opérez jamais en intérieur (CO mortel). Gardez l'électronique à `≥ 1,5 m` du cône chaud et attendez 48 heures après l'extinction par le bas (`< 60 °C`) avant de stocker le biochar près d'un bâtiment.

---

## 5. Module 4 (Laboratoire CO₂ du sol Open FluxBox) — Étalonnage et honnêteté
- **🟢 Limites scientifiques honnêtes :** Open FluxBox mesure la **respiration biologique relative du sol** ($\mu\text{mol}\,\text{m}^{-2}\,\text{s}^{-1}$) et l'**infiltration en anneau simple (`mm/h`)** pour l'auto-évaluation paysanne (`"verified": false`). Ce n'est **PAS** un audit MRV certifié pour un registre de crédits carbone.
- **🟢 Contrôle de dérive à zéro :** Laissez le capteur CO₂ NDIR fonctionner à l'air extérieur propre (`~420 ppm`) pendant 3 minutes avant chaque session sur parcelle ; n'immergez jamais le couvercle contenant le capteur dans l'eau.

## 6. Module 5 (Gardien sylvopastoral de clôture et d'abreuvoir) — Isolation haute tension 🔴
- **🔴 NE CONSTRUISEZ JAMAIS D'ÉLECTRIFICATEUR ARTISANAL DE CLÔTURE :** Les électrificateurs haute tension pour bétail sont strictement réglementés pour la sécurité (limites de durée et d'énergie d'impulsion de la norme `IEC 60335-2-76` contre l'électrocution mortelle). Achetez toujours un **électrificateur solaire commercial certifié** et utilisez le Module 5 strictement comme **moniteur d'impulsions capacitif/inductif sans contact** !
- **🔴 Isolation galvanique obligatoire :** Ne raccordez jamais le fil de clôture directement à une broche de l'ESP32/Pico 2. Clipsez le manchon capteur isolé **par-dessus le câble de sortie isolé** (ou maintenez un espace diélectrique d'air `≥ 10 mm`) derrière une résistance haute tension de `10 MΩ` + diode TVS `3,3 V` + optocoupleur, et **COUPEZ** l'électrificateur commercial avant toute pose ou intervention !
- **🟢 Bien-être animal :** Ne vous fiez jamais uniquement aux alertes à distance — inspectez physiquement les abreuvoirs du troupeau régulièrement lors des canicules extrêmes.

## 7. Module 6 (Piège IPM solaire à phéromones zéro pesticide) — Protection des pollinisateurs
- **🟢 Leurres spécifiques à l'espèce uniquement :** Utilisez des phéromones spécifiques au ravageur ciblé (par ex. légionnaire d'automne, carpocapse, mouche des fruits) et évitez les lampes UV tue-insectes qui détruisent les papillons nocturnes utiles, les chrysopes et les pollinisateurs.
- **🟢 Lutte biologique d'abord :** Lorsque le comptage quotidien dépasse le seuil d'intervention économique, déployez des **solutions biologiques** (*Bacillus thuringiensis*, guêpes *Trichogramma*, neem/argile kaolin, ramassage manuel) au crépuscule, après le retour des abeilles à la ruche.
