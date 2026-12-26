// SPDX-License-Identifier: MIT
// Interactive animated SVG hardware schematics & physics curves for all 3 modules.

import {
  CROP_PRESETS,
  type BiocharResult,
  type CompostResult,
  type DryerParams,
  type DryerResult,
  type NurseryParams,
  type NurseryResult,
} from './agroPhysics';

export function renderDryerVisual(params: DryerParams, res: DryerResult): string {
  const preset = CROP_PRESETS[params.crop];
  const midday = res.points[6] ?? res.points[0];
  const night = res.points[22] ?? res.points[0];
  const dewLocked = !night.damperOpen;
  const fanSpeedClass = midday.fanPct > 0 ? 'spin-fast' : '';

  // Build 48h moisture curve polyline
  const w = 310;
  const h = 132;
  const maxMc = Math.max(85, preset.startMcPct + 5);
  const mcPts = res.points
    .map((pt, i) => {
      const x = 34 + (i / 47) * (w - 46);
      const y = 18 + (1 - pt.cropMcPct / maxMc) * (h - 38);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
  const safeY = 18 + (1 - preset.safeEndMcPct / maxMc) * (h - 38);

  return `
  <div class="visual-pair">
    <svg role="img" aria-label="Solar Crop Dryer cutaway schematic with stone heat bed, trays, exhaust fan, and night-dew servo damper" viewBox="0 0 360 205" class="schematic-svg">
      <title>Module 1: Solar Crop &amp; Seed Dehydrator Cutaway</title>
      <defs>
        <linearGradient id="sunGlow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="#fde68a" stop-opacity="0.06"/>
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="360" height="205" rx="12" fill="#f8faf5"/>
      <!-- Sun rays -->
      <circle cx="52" cy="34" r="16" fill="#f59e0b"/>
      <g stroke="#f59e0b" stroke-width="2" stroke-linecap="round">
        <line x1="74" y1="42" x2="112" y2="62"/>
        <line x1="66" y1="54" x2="96" y2="82"/>
      </g>
      <text x="16" y="192" font-size="10" fill="#475569" font-weight="600">Midday: ${midday.chamberTempC}°C (Cap ${preset.maxTempC}°C)</text>
      <!-- Wooden dryer cabinet -->
      <polygon points="88,118 286,58 286,162 88,162" fill="#d6a76c" stroke="#78350f" stroke-width="2.2"/>
      <!-- Slanted glazing -->
      <polygon points="94,116 280,62 280,82 94,132" fill="url(#sunGlow)" stroke="#0ea5e9" stroke-width="1.8"/>
      <!-- Dark stone thermal-mass bed -->
      <rect x="98" y="142" width="178" height="16" rx="3" fill="#475569"/>
      <text x="187" y="153" text-anchor="middle" font-size="9" fill="#f8fafc" font-weight="600">STONE HEAT BED (${params.thermalMassKg} kg)</text>
      <!-- Stainless crop trays -->
      <line x1="120" y1="126" x2="262" y2="104" stroke="#15803d" stroke-width="5" stroke-dasharray="7 3"/>
      <line x1="120" y1="136" x2="262" y2="114" stroke="#92400e" stroke-width="5" stroke-dasharray="7 3"/>
      <text x="195" y="102" text-anchor="middle" font-size="9.5" fill="#1e293b" font-weight="700">FOOD-SAFE STAINLESS TRAYS</text>
      <!-- Night-dew servo damper on left intake -->
      <rect x="74" y="130" width="14" height="24" rx="2" fill="${dewLocked ? '#dc2626' : '#16a34a'}"/>
      <text x="12" y="128" font-size="9" fill="${dewLocked ? '#b91c1c' : '#15803d'}" font-weight="700">SERVO DAMPER</text>
      <text x="12" y="140" font-size="8.5" fill="#334155">${dewLocked ? 'NIGHT DEW LOCK' : 'OPEN 90°'}</text>
      <!-- 12V Exhaust fan on right -->
      <circle cx="298" cy="84" r="15" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
      <g class="${fanSpeedClass}" style="transform-origin:298px 84px">
        <line x1="298" y1="72" x2="298" y2="96" stroke="#38bdf8" stroke-width="3"/>
        <line x1="286" y1="84" x2="310" y2="84" stroke="#38bdf8" stroke-width="3"/>
      </g>
      <text x="318" y="80" font-size="9" fill="#0f172a" font-weight="700">12V FAN</text>
      <text x="318" y="92" font-size="8.5" fill="#0369a1">${midday.fanPct}% PWM</text>
      <!-- Warm airflow arrow -->
      <path d="M 96 146 Q 185 128 282 86" fill="none" stroke="#ea580c" stroke-width="2" stroke-dasharray="4 4"/>
      <text x="200" y="192" font-size="10" fill="${res.safeStatus === 'SAFE_DRY' ? '#15803d' : '#b45309'}" font-weight="700">
        End MC: ${res.finalMcPct}% (Target ≤ ${preset.safeEndMcPct}%)
      </text>
    </svg>

    <svg role="img" aria-label="48 hour crop moisture drying curve compared to aflatoxin-safe storage target" viewBox="0 0 ${w} ${h + 36}" class="chart-svg">
      <title>48-Hour Crop Moisture Content Curve</title>
      <rect x="0" y="0" width="${w}" height="${h + 36}" rx="12" fill="#ffffff"/>
      <text x="14" y="14" font-size="10.5" fill="#0f172a" font-weight="700">48-Hour Drying Curve (% Moisture vs. Safe Target)</text>
      <!-- Safe zone -->
      <rect x="34" y="${safeY.toFixed(1)}" width="${w - 46}" height="${(h - 20 - safeY).toFixed(1)}" fill="#dcfce7" opacity="0.7"/>
      <line x1="34" y1="${safeY.toFixed(1)}" x2="${w - 12}" y2="${safeY.toFixed(1)}" stroke="#16a34a" stroke-width="1.4" stroke-dasharray="4 3"/>
      <text x="${w - 14}" y="${(safeY - 4).toFixed(1)}" text-anchor="end" font-size="8.5" fill="#15803d" font-weight="700">Safe Dry ≤ ${preset.safeEndMcPct}%</text>
      <!-- Axes -->
      <line x1="34" y1="18" x2="34" y2="${h - 20}" stroke="#94a3b8" stroke-width="1.2"/>
      <line x1="34" y1="${h - 20}" x2="${w - 12}" y2="${h - 20}" stroke="#94a3b8" stroke-width="1.2"/>
      <!-- Moisture polyline -->
      <polyline points="${mcPts}" fill="none" stroke="#d97706" stroke-width="2.8" stroke-linejoin="round"/>
      <!-- Axis labels -->
      <text x="6" y="24" font-size="8.5" fill="#64748b">${Math.round(maxMc)}%</text>
      <text x="10" y="${h - 18}" font-size="8.5" fill="#64748b">0%</text>
      <text x="34" y="${h - 5}" font-size="8.5" fill="#64748b">0h</text>
      <text x="${(34 + (w - 46) / 2).toFixed(0)}" y="${h - 5}" text-anchor="middle" font-size="8.5" fill="#64748b">24h (Night Dew Lock)</text>
      <text x="${w - 12}" y="${h - 5}" text-anchor="end" font-size="8.5" fill="#64748b">48h</text>
      <text x="14" y="${h + 24}" font-size="9.5" fill="#475569">Night-Dew Lock: ${res.dewLockHours} h · Over-Temp Fan Dumps: ${res.overTempEvents}</text>
    </svg>
  </div>`;
}

export function renderNurseryVisual(params: NurseryParams, res: NurseryResult): string {
  const w = 310;
  const h = 132;
  const maxVpd = Math.max(2.2, res.peakVpdKpa + 0.3);
  const vpdPts = res.points
    .map((pt, i) => {
      const x = 34 + (i / 23) * (w - 46);
      const y = 18 + (1 - pt.vpdKpa / maxVpd) * (h - 38);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
  const trigY = 18 + (1 - res.vpdTriggerKpa / maxVpd) * (h - 38);
  const mistActive = res.dailyPulses > 0;

  return `
  <div class="visual-pair">
    <svg role="img" aria-label="Agroforestry tree nursery shade-house cutaway with overhead brass mist nozzles, saplings, 12V diaphragm pump, and VPD sensor" viewBox="0 0 360 205" class="schematic-svg">
      <title>Module 2: Agroforestry Tree Nursery Mist &amp; VPD Cutaway</title>
      <rect x="0" y="0" width="360" height="205" rx="12" fill="#f4faf6"/>
      <!-- Shade cloth canopy -->
      <rect x="46" y="24" width="268" height="12" rx="3" fill="#1e293b" opacity="${(0.35 + params.shadeClothPct / 130).toFixed(2)}"/>
      <text x="180" y="18" text-anchor="middle" font-size="9.5" fill="#0f172a" font-weight="700">${params.shadeClothPct}% SHADE CLOTH CANOPY</text>
      <!-- Frame posts -->
      <line x1="54" y1="36" x2="54" y2="165" stroke="#64748b" stroke-width="3"/>
      <line x1="306" y1="36" x2="306" y2="165" stroke="#64748b" stroke-width="3"/>
      <!-- Overhead mist header + 3 brass nozzles -->
      <line x1="60" y1="48" x2="300" y2="48" stroke="#0284c7" stroke-width="3"/>
      ${[105, 180, 255]
        .map(
          (nx) => `
        <rect x="${nx - 4}" y="48" width="8" height="7" fill="#b45309"/>
        ${
          mistActive
            ? `<polygon points="${nx},55 ${nx - 24},104 ${nx + 24},104" fill="#38bdf8" opacity="0.22" class="mist-pulse"/>
               <line x1="${nx}" y1="56" x2="${nx - 12}" y2="92" stroke="#0284c7" stroke-width="1" stroke-dasharray="2 3"/>
               <line x1="${nx}" y1="56" x2="${nx + 12}" y2="92" stroke="#0284c7" stroke-width="1" stroke-dasharray="2 3"/>`
            : ''
        }
      `
        )
        .join('')}
      <!-- Propagation bench & young agroforestry tree saplings -->
      <rect x="66" y="128" width="228" height="10" rx="2" fill="#92400e"/>
      ${[86, 122, 158, 194, 230, 266]
        .map(
          (tx) => `
        <rect x="${tx - 9}" y="110" width="18" height="18" rx="2" fill="#475569"/>
        <line x1="${tx}" y1="110" x2="${tx}" y2="92" stroke="#166534" stroke-width="2.5"/>
        <ellipse cx="${tx - 7}" cy="94" rx="7" ry="4" fill="#22c55e" transform="rotate(-22 ${tx - 7} 94)"/>
        <ellipse cx="${tx + 7}" cy="92" rx="7" ry="4" fill="#16a34a" transform="rotate(22 ${tx + 7} 92)"/>
      `
        )
        .join('')}
      <!-- Canopy VPD sensor -->
      <rect x="282" y="76" width="18" height="24" rx="3" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
      <text x="312" y="88" font-size="8.5" fill="#0f172a" font-weight="700">VPD</text>
      <text x="312" y="99" font-size="8.5" fill="#0369a1">${res.peakVpdKpa}kPa</text>
      <!-- 12V Diaphragm pump + 120-mesh strainer under bench -->
      <rect x="96" y="152" width="52" height="20" rx="4" fill="#0f172a"/>
      <text x="122" y="165" text-anchor="middle" font-size="8.5" fill="#f8fafc" font-weight="700">12V PUMP</text>
      <rect x="164" y="154" width="44" height="16" rx="3" fill="#0284c7"/>
      <text x="186" y="165" text-anchor="middle" font-size="8" fill="#ffffff" font-weight="700">NC VALVE</text>
      <line x1="148" y1="162" x2="164" y2="162" stroke="#0284c7" stroke-width="2.5"/>
      <text x="180" y="192" text-anchor="middle" font-size="9.5" fill="#15803d" font-weight="700">
        ${res.dailyPulses} pulses/day (${params.mistPulseSec}s) · Saves ${res.waterSavedPct}% water vs sprinklers
      </text>
    </svg>

    <svg role="img" aria-label="24 hour canopy VPD curve with mist trigger threshold" viewBox="0 0 ${w} ${h + 36}" class="chart-svg">
      <title>24-Hour Canopy VPD &amp; Mist Trigger Curve</title>
      <rect x="0" y="0" width="${w}" height="${h + 36}" rx="12" fill="#ffffff"/>
      <text x="14" y="14" font-size="10.5" fill="#0f172a" font-weight="700">24-Hour Canopy VPD (kPa) &amp; Mist Trigger</text>
      <line x1="34" y1="${trigY.toFixed(1)}" x2="${w - 12}" y2="${trigY.toFixed(1)}" stroke="#0284c7" stroke-width="1.5" stroke-dasharray="4 3"/>
      <text x="${w - 14}" y="${(trigY - 4).toFixed(1)}" text-anchor="end" font-size="8.5" fill="#0369a1" font-weight="700">Mist Trigger ${res.vpdTriggerKpa} kPa</text>
      <line x1="34" y1="18" x2="34" y2="${h - 20}" stroke="#94a3b8" stroke-width="1.2"/>
      <line x1="34" y1="${h - 20}" x2="${w - 12}" y2="${h - 20}" stroke="#94a3b8" stroke-width="1.2"/>
      <polyline points="${vpdPts}" fill="none" stroke="#16a34a" stroke-width="2.8" stroke-linejoin="round"/>
      <text x="4" y="24" font-size="8.5" fill="#64748b">${maxVpd.toFixed(1)}</text>
      <text x="12" y="${h - 18}" font-size="8.5" fill="#64748b">0.0</text>
      <text x="34" y="${h - 5}" font-size="8.5" fill="#64748b">00:00</text>
      <text x="${(34 + (w - 46) / 2).toFixed(0)}" y="${h - 5}" text-anchor="middle" font-size="8.5" fill="#64748b">12:00 (Peak Sun)</text>
      <text x="${w - 12}" y="${h - 5}" text-anchor="end" font-size="8.5" fill="#64748b">23:00</text>
      <text x="14" y="${h + 24}" font-size="9.5" fill="#475569">Daytime-only misting · Fungus Risk: ${res.fungusRisk} · ${res.seedlingsPerCycle.toLocaleString()} saplings/cycle</text>
    </svg>
  </div>`;
}

export function renderCompostVisual(res: CompostResult): string {
  const w = 310;
  const h = 132;
  const maxT = 80;
  const pts = res.points
    .map((pt, i) => {
      const x = 34 + (i / 13) * (w - 46);
      const y = 18 + (1 - pt.coreTempC / maxT) * (h - 38);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
  const y55 = 18 + (1 - 55 / maxT) * (h - 38);
  const y68 = 18 + (1 - 68 / maxT) * (h - 38);

  return `
  <div class="visual-pair">
    <svg role="img" aria-label="Aerated Static Pile compost cutaway with 1 meter stainless core probe and 12V solar air blower pipe" viewBox="0 0 360 205" class="schematic-svg">
      <title>Module 3A: Aerated Static Pile (ASP) Compost Cutaway</title>
      <rect x="0" y="0" width="360" height="205" rx="12" fill="#faf7f2"/>
      <!-- Compost mound -->
      <path d="M 38 164 Q 165 36 292 164 Z" fill="#78350f" stroke="#451a03" stroke-width="2"/>
      <!-- Glowing thermophilic core -->
      <ellipse cx="165" cy="126" rx="64" ry="28" fill="${res.peakCoreC >= 55 ? '#ea580c' : '#a16207'}" opacity="0.55"/>
      <text x="165" y="130" text-anchor="middle" font-size="11" fill="#ffffff" font-weight="800">CORE ${res.peakCoreC}°C</text>
      <!-- Perforated PVC aeration pipe + 12V blower -->
      <rect x="82" y="152" width="184" height="12" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
      ${[102, 128, 154, 180, 206, 232]
        .map((bx) => `<circle cx="${bx}" cy="144" r="3" fill="#38bdf8" opacity="0.8"/>`)
        .join('')}
      <rect x="266" y="144" width="66" height="24" rx="5" fill="#0f172a"/>
      <text x="299" y="159" text-anchor="middle" font-size="8.5" fill="#38bdf8" font-weight="700">12V BLOWER</text>
      <!-- 1m Stainless DS18B20 probe -->
      <line x1="216" y1="48" x2="170" y2="122" stroke="#e2e8f0" stroke-width="4" stroke-linecap="round"/>
      <line x1="216" y1="48" x2="170" y2="122" stroke="#475569" stroke-width="1.5"/>
      <text x="224" y="54" font-size="9" fill="#0f172a" font-weight="700">1m STAINLESS</text>
      <text x="224" y="65" font-size="8.5" fill="#475569">DS18B20 PROBE</text>
      <text x="180" y="192" text-anchor="middle" font-size="9.5" fill="${res.pfrpPassed ? '#15803d' : '#b45309'}" font-weight="700">
        PFRP ≥55°C: ${res.pfrpHours} h (Target ≥72 h) · ${res.pfrpPassed ? 'PATHOGEN-KILL MET' : 'NEEDS MORE HEAT'}
      </text>
    </svg>

    <svg role="img" aria-label="14 day compost core temperature curve showing 55 to 68 degree C thermophilic safe band" viewBox="0 0 ${w} ${h + 36}" class="chart-svg">
      <title>14-Day Compost Core Temperature Curve</title>
      <rect x="0" y="0" width="${w}" height="${h + 36}" rx="12" fill="#ffffff"/>
      <text x="14" y="14" font-size="10.5" fill="#0f172a" font-weight="700">14-Day Core Temp (°C) vs. 55–68 °C Safe Band</text>
      <rect x="34" y="${y68.toFixed(1)}" width="${w - 46}" height="${(y55 - y68).toFixed(1)}" fill="#dcfce7" opacity="0.8"/>
      <line x1="34" y1="${y68.toFixed(1)}" x2="${w - 12}" y2="${y68.toFixed(1)}" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3 3"/>
      <line x1="34" y1="${y55.toFixed(1)}" x2="${w - 12}" y2="${y55.toFixed(1)}" stroke="#16a34a" stroke-width="1.4" stroke-dasharray="4 3"/>
      <line x1="34" y1="18" x2="34" y2="${h - 20}" stroke="#94a3b8" stroke-width="1.2"/>
      <line x1="34" y1="${h - 20}" x2="${w - 12}" y2="${h - 20}" stroke="#94a3b8" stroke-width="1.2"/>
      <polyline points="${pts}" fill="none" stroke="#c2410c" stroke-width="2.8" stroke-linejoin="round"/>
      <text x="6" y="24" font-size="8.5" fill="#64748b">80°C</text>
      <text x="6" y="${(y55 + 3).toFixed(1)}" font-size="8" fill="#15803d" font-weight="700">55°</text>
      <text x="34" y="${h - 5}" font-size="8.5" fill="#64748b">Day 1</text>
      <text x="${(34 + (w - 46) / 2).toFixed(0)}" y="${h - 5}" text-anchor="middle" font-size="8.5" fill="#64748b">Day 7</text>
      <text x="${w - 12}" y="${h - 5}" text-anchor="end" font-size="8.5" fill="#64748b">Day 14</text>
      <text x="14" y="${h + 24}" font-size="9.5" fill="#475569">Est. Compost: ${res.finishedCompostKg} kg · Modeled CH₄ Avoided: ${res.modeledCo2eAvoidedKg} kg CO₂e*</text>
    </svg>
  </div>`;
}

export function renderBiocharVisual(res: BiocharResult): string {
  const w = 310;
  const h = 132;
  const maxT = 850;
  const pts = res.curve
    .map((pt, i) => {
      const x = 34 + (i / (res.curve.length - 1)) * (w - 46);
      const y = 18 + (1 - pt.tempC / maxT) * (h - 38);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
  const y450 = 18 + (1 - 450 / maxT) * (h - 38);
  const y650 = 18 + (1 - 650 / maxT) * (h - 38);

  return `
  <div class="visual-pair">
    <svg role="img" aria-label="Kon-Tiki conical flame-curtain biochar kiln with external K-type thermocouple clamp" viewBox="0 0 360 205" class="schematic-svg">
      <title>Module 3B: Kon-Tiki Biochar Kiln Thermal Monitor</title>
      <rect x="0" y="0" width="360" height="205" rx="12" fill="#fdf6f3"/>
      <!-- Flame curtain at top -->
      <path d="M 110 72 Q 130 34 152 64 Q 175 24 196 62 Q 218 36 238 72 Z" fill="#f97316" opacity="0.88"/>
      <path d="M 126 72 Q 152 44 176 68 Q 198 40 222 72 Z" fill="#facc15" opacity="0.9"/>
      <!-- Steel Kon-Tiki cone -->
      <polygon points="104,72 244,72 212,162 136,162" fill="#334155" stroke="#0f172a" stroke-width="2.5"/>
      <text x="174" y="122" text-anchor="middle" font-size="12" fill="#fde68a" font-weight="800">${res.peakKilnC}°C</text>
      <text x="174" y="138" text-anchor="middle" font-size="8.5" fill="#e2e8f0">KON-TIKI CONE</text>
      <!-- External K-type clamp & 1.5m braided lead -->
      <circle cx="232" cy="112" r="5" fill="#dc2626"/>
      <path d="M 237 112 Q 282 112 292 146" fill="none" stroke="#94a3b8" stroke-width="3" stroke-dasharray="3 2"/>
      <rect x="272" y="146" width="70" height="24" rx="4" fill="#0f172a"/>
      <text x="307" y="161" text-anchor="middle" font-size="8" fill="#f8fafc" font-weight="700">MAX6675 (1.5m)</text>
      <text x="180" y="192" text-anchor="middle" font-size="9.5" fill="${res.bandStatus === 'CLEAN_PYROLYSIS' ? '#15803d' : '#b91c1c'}" font-weight="700">
        Outdoors 10 m clear · Quench &lt; 60 °C · Est. Char: ${res.estBiocharKg} kg
      </text>
    </svg>

    <svg role="img" aria-label="90 minute Kon-Tiki biochar kiln temperature curve showing 450 to 650 degree C clean pyrolysis zone" viewBox="0 0 ${w} ${h + 36}" class="chart-svg">
      <title>Biochar Pyrolysis &amp; Quench Curve</title>
      <rect x="0" y="0" width="${w}" height="${h + 36}" rx="12" fill="#ffffff"/>
      <text x="14" y="14" font-size="10.5" fill="#0f172a" font-weight="700">Pyrolysis &amp; Quench Curve (450–650 °C Target)</text>
      <rect x="34" y="${y650.toFixed(1)}" width="${w - 46}" height="${(y450 - y650).toFixed(1)}" fill="#ffedd5" opacity="0.85"/>
      <line x1="34" y1="18" x2="34" y2="${h - 20}" stroke="#94a3b8" stroke-width="1.2"/>
      <line x1="34" y1="${h - 20}" x2="${w - 12}" y2="${h - 20}" stroke="#94a3b8" stroke-width="1.2"/>
      <polyline points="${pts}" fill="none" stroke="#dc2626" stroke-width="2.8" stroke-linejoin="round"/>
      <text x="4" y="24" font-size="8" fill="#64748b">850°</text>
      <text x="4" y="${(y450 + 3).toFixed(1)}" font-size="8" fill="#c2410c" font-weight="700">450°</text>
      <text x="34" y="${h - 5}" font-size="8.5" fill="#64748b">0 min</text>
      <text x="${(34 + (w - 46) * 0.65).toFixed(0)}" y="${h - 5}" text-anchor="middle" font-size="8.5" fill="#64748b">Quench (65m)</text>
      <text x="${w - 12}" y="${h - 5}" text-anchor="end" font-size="8.5" fill="#64748b">90 min</text>
      <text x="14" y="${h + 24}" font-size="9.5" fill="#475569">In 450–650°C Band: ${res.pyrolysisMinutes} min · Modeled CO₂e*: ${res.modeledCo2eLockedKg} kg</text>
    </svg>
  </div>`;
}
