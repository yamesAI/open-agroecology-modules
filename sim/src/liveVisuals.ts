// SPDX-License-Identifier: MIT
// Interactive animated SVG hardware schematics & physics curves for all 6 modules.

import {
  CROP_PRESETS,
  PEST_SPECS,
  type BiocharResult,
  type CompostResult,
  type DryerParams,
  type DryerResult,
  type IpmParams,
  type IpmResult,
  type NurseryParams,
  type NurseryResult,
  type SilvopastureParams,
  type SilvopastureResult,
  type SoilFluxParams,
  type SoilFluxResult,
} from './agroPhysics';

export function renderDryerVisual(params: DryerParams, res: DryerResult): string {
  const preset = CROP_PRESETS[params.crop];
  const midday = res.points[6] ?? res.points[0];
  const night = res.points[22] ?? res.points[0];
  const dewLocked = !night.damperOpen;
  const fanSpeedClass = midday.fanPct > 0 ? 'spin-fast' : '';
  const w = 310;
  const h = 132;
  const maxMc = Math.max(85, preset.startMcPct + 5);
  const mcPts = res.points
    .map((pt, i) => `${(34 + (i / 47) * (w - 46)).toFixed(1)},${(18 + (1 - pt.cropMcPct / maxMc) * (h - 38)).toFixed(1)}`)
    .join(' ');
  const safeY = 18 + (1 - preset.safeEndMcPct / maxMc) * (h - 38);

  return `
  <div class="visual-pair">
    <svg role="img" aria-label="Solar Crop Dryer cutaway schematic" viewBox="0 0 360 205" class="schematic-svg">
      <title>Module 1: Solar Crop &amp; Seed Dehydrator Cutaway</title>
      <rect x="0" y="0" width="360" height="205" rx="12" fill="#f8faf5"/>
      <circle cx="52" cy="34" r="16" fill="#f59e0b"/>
      <polygon points="88,118 286,58 286,162 88,162" fill="#d6a76c" stroke="#78350f" stroke-width="2.2"/>
      <polygon points="94,116 280,62 280,82 94,132" fill="#fde68a" opacity="0.35" stroke="#0ea5e9" stroke-width="1.8"/>
      <rect x="98" y="142" width="178" height="16" rx="3" fill="#475569"/>
      <text x="187" y="153" text-anchor="middle" font-size="9" fill="#f8fafc" font-weight="600">STONE HEAT BED (${params.thermalMassKg} kg)</text>
      <line x1="120" y1="126" x2="262" y2="104" stroke="#15803d" stroke-width="5" stroke-dasharray="7 3"/>
      <line x1="120" y1="136" x2="262" y2="114" stroke="#92400e" stroke-width="5" stroke-dasharray="7 3"/>
      <rect x="74" y="130" width="14" height="24" rx="2" fill="${dewLocked ? '#dc2626' : '#16a34a'}"/>
      <text x="10" y="128" font-size="8.8" fill="${dewLocked ? '#b91c1c' : '#15803d'}" font-weight="700">DAMPER</text>
      <text x="10" y="140" font-size="8.2" fill="#334155">${dewLocked ? 'DEW LOCK' : 'OPEN 90°'}</text>
      <circle cx="298" cy="84" r="15" fill="#1e293b"/>
      <g class="${fanSpeedClass}" style="transform-origin:298px 84px">
        <line x1="298" y1="72" x2="298" y2="96" stroke="#38bdf8" stroke-width="3"/>
        <line x1="286" y1="84" x2="310" y2="84" stroke="#38bdf8" stroke-width="3"/>
      </g>
      <text x="317" y="84" font-size="8.5" fill="#0369a1" font-weight="700">${midday.fanPct}%</text>
      <text x="16" y="192" font-size="9.5" fill="#334155" font-weight="700">Peak: ${res.peakChamberC}°C (Cap ${preset.maxTempC}°C) · End MC: ${res.finalMcPct}%</text>
    </svg>
    <svg role="img" aria-label="48 hour drying curve" viewBox="0 0 ${w} ${h + 36}" class="chart-svg">
      <title>48-Hour Crop Moisture Curve</title>
      <rect x="0" y="0" width="${w}" height="${h + 36}" rx="12" fill="#ffffff"/>
      <text x="14" y="14" font-size="10.5" fill="#0f172a" font-weight="700">48-Hour Moisture Curve (% vs Safe Dry)</text>
      <rect x="34" y="${safeY.toFixed(1)}" width="${w - 46}" height="${(h - 20 - safeY).toFixed(1)}" fill="#dcfce7" opacity="0.7"/>
      <line x1="34" y1="${safeY.toFixed(1)}" x2="${w - 12}" y2="${safeY.toFixed(1)}" stroke="#16a34a" stroke-width="1.4" stroke-dasharray="4 3"/>
      <line x1="34" y1="18" x2="34" y2="${h - 20}" stroke="#94a3b8"/>
      <line x1="34" y1="${h - 20}" x2="${w - 12}" y2="${h - 20}" stroke="#94a3b8"/>
      <polyline points="${mcPts}" fill="none" stroke="#d97706" stroke-width="2.8"/>
      <text x="${w - 14}" y="${(safeY - 4).toFixed(1)}" text-anchor="end" font-size="8.5" fill="#15803d" font-weight="700">Safe ≤ ${preset.safeEndMcPct}%</text>
      <text x="14" y="${h + 24}" font-size="9.2" fill="#475569">Dew Lock: ${res.dewLockHours} h · Over-Temp Fan Dumps: ${res.overTempEvents}</text>
    </svg>
  </div>`;
}

export function renderNurseryVisual(params: NurseryParams, res: NurseryResult): string {
  const w = 310;
  const h = 132;
  const maxVpd = Math.max(2.2, res.peakVpdKpa + 0.3);
  const vpdPts = res.points
    .map((pt, i) => `${(34 + (i / 23) * (w - 46)).toFixed(1)},${(18 + (1 - pt.vpdKpa / maxVpd) * (h - 38)).toFixed(1)}`)
    .join(' ');
  const trigY = 18 + (1 - res.vpdTriggerKpa / maxVpd) * (h - 38);

  return `
  <div class="visual-pair">
    <svg role="img" aria-label="Agroforestry nursery shade-house mist cutaway" viewBox="0 0 360 205" class="schematic-svg">
      <title>Module 2: Agroforestry Tree Nursery Mist &amp; VPD Cutaway</title>
      <rect x="0" y="0" width="360" height="205" rx="12" fill="#f4faf6"/>
      <rect x="46" y="24" width="268" height="12" rx="3" fill="#1e293b" opacity="${(0.35 + params.shadeClothPct / 130).toFixed(2)}"/>
      <text x="180" y="18" text-anchor="middle" font-size="9.5" fill="#0f172a" font-weight="700">${params.shadeClothPct}% SHADE CLOTH CANOPY</text>
      <line x1="60" y1="48" x2="300" y2="48" stroke="#0284c7" stroke-width="3"/>
      ${[105, 180, 255]
        .map(
          (nx) => `<rect x="${nx - 4}" y="48" width="8" height="7" fill="#b45309"/>
        ${res.dailyPulses > 0 ? `<polygon points="${nx},55 ${nx - 24},104 ${nx + 24},104" fill="#38bdf8" opacity="0.22" class="mist-pulse"/>` : ''}`
        )
        .join('')}
      <rect x="66" y="128" width="228" height="10" rx="2" fill="#92400e"/>
      ${[86, 122, 158, 194, 230, 266]
        .map(
          (tx) => `<rect x="${tx - 9}" y="110" width="18" height="18" rx="2" fill="#475569"/>
        <line x1="${tx}" y1="110" x2="${tx}" y2="92" stroke="#166534" stroke-width="2.5"/>
        <ellipse cx="${tx - 7}" cy="94" rx="7" ry="4" fill="#22c55e" transform="rotate(-22 ${tx - 7} 94)"/>
        <ellipse cx="${tx + 7}" cy="92" rx="7" ry="4" fill="#16a34a" transform="rotate(22 ${tx + 7} 92)"/>`
        )
        .join('')}
      <rect x="96" y="152" width="54" height="20" rx="4" fill="#0f172a"/>
      <text x="123" y="165" text-anchor="middle" font-size="8.2" fill="#f8fafc" font-weight="700">12V PUMP</text>
      <rect x="164" y="154" width="48" height="16" rx="3" fill="#0284c7"/>
      <text x="188" y="165" text-anchor="middle" font-size="8" fill="#ffffff" font-weight="700">NC VALVE</text>
      <text x="180" y="192" text-anchor="middle" font-size="9.5" fill="#15803d" font-weight="700">${res.dailyPulses} pulses/d (${params.mistPulseSec}s) · Saves ${res.waterSavedPct}% water</text>
    </svg>
    <svg role="img" aria-label="24 hour canopy VPD curve" viewBox="0 0 ${w} ${h + 36}" class="chart-svg">
      <title>24-Hour Canopy VPD Curve</title>
      <rect x="0" y="0" width="${w}" height="${h + 36}" rx="12" fill="#ffffff"/>
      <text x="14" y="14" font-size="10.5" fill="#0f172a" font-weight="700">24-Hour Canopy VPD (kPa) &amp; Trigger</text>
      <line x1="34" y1="${trigY.toFixed(1)}" x2="${w - 12}" y2="${trigY.toFixed(1)}" stroke="#0284c7" stroke-width="1.5" stroke-dasharray="4 3"/>
      <line x1="34" y1="18" x2="34" y2="${h - 20}" stroke="#94a3b8"/>
      <line x1="34" y1="${h - 20}" x2="${w - 12}" y2="${h - 20}" stroke="#94a3b8"/>
      <polyline points="${vpdPts}" fill="none" stroke="#16a34a" stroke-width="2.8"/>
      <text x="${w - 14}" y="${(trigY - 4).toFixed(1)}" text-anchor="end" font-size="8.5" fill="#0369a1" font-weight="700">Trigger ${res.vpdTriggerKpa} kPa</text>
      <text x="14" y="${h + 24}" font-size="9.2" fill="#475569">Daytime-only mist · Fungus Risk: ${res.fungusRisk} · ${res.seedlingsPerCycle.toLocaleString()} saplings</text>
    </svg>
  </div>`;
}

export function renderCompostVisual(res: CompostResult): string {
  const w = 310;
  const h = 132;
  const pts = res.points
    .map((pt, i) => `${(34 + (i / 13) * (w - 46)).toFixed(1)},${(18 + (1 - pt.coreTempC / 80) * (h - 38)).toFixed(1)}`)
    .join(' ');
  const y55 = 18 + (1 - 55 / 80) * (h - 38);
  const y68 = 18 + (1 - 68 / 80) * (h - 38);

  return `
  <div class="visual-pair">
    <svg role="img" aria-label="ASP compost cutaway" viewBox="0 0 360 205" class="schematic-svg">
      <title>Module 3A: Aerated Static Pile Compost</title>
      <rect x="0" y="0" width="360" height="205" rx="12" fill="#faf7f2"/>
      <path d="M 38 164 Q 165 36 292 164 Z" fill="#78350f" stroke="#451a03" stroke-width="2"/>
      <ellipse cx="165" cy="126" rx="64" ry="28" fill="${res.peakCoreC >= 55 ? '#ea580c' : '#a16207'}" opacity="0.55"/>
      <text x="165" y="130" text-anchor="middle" font-size="11" fill="#ffffff" font-weight="800">CORE ${res.peakCoreC}°C</text>
      <rect x="82" y="152" width="184" height="12" rx="4" fill="#cbd5e1" stroke="#475569"/>
      <rect x="266" y="144" width="66" height="24" rx="5" fill="#0f172a"/>
      <text x="299" y="159" text-anchor="middle" font-size="8.5" fill="#38bdf8" font-weight="700">12V BLOWER</text>
      <line x1="216" y1="48" x2="170" y2="122" stroke="#475569" stroke-width="3"/>
      <text x="224" y="54" font-size="8.8" fill="#0f172a" font-weight="700">1m DS18B20</text>
      <text x="180" y="192" text-anchor="middle" font-size="9.5" fill="${res.pfrpPassed ? '#15803d' : '#b45309'}" font-weight="700">PFRP ≥55°C: ${res.pfrpHours} h (Target ≥72 h)</text>
    </svg>
    <svg role="img" aria-label="14 day compost core curve" viewBox="0 0 ${w} ${h + 36}" class="chart-svg">
      <title>14-Day Compost Core Temperature</title>
      <rect x="0" y="0" width="${w}" height="${h + 36}" rx="12" fill="#ffffff"/>
      <text x="14" y="14" font-size="10.5" fill="#0f172a" font-weight="700">14-Day Core Temp vs. 55–68 °C Band</text>
      <rect x="34" y="${y68.toFixed(1)}" width="${w - 46}" height="${(y55 - y68).toFixed(1)}" fill="#dcfce7" opacity="0.8"/>
      <line x1="34" y1="18" x2="34" y2="${h - 20}" stroke="#94a3b8"/>
      <line x1="34" y1="${h - 20}" x2="${w - 12}" y2="${h - 20}" stroke="#94a3b8"/>
      <polyline points="${pts}" fill="none" stroke="#c2410c" stroke-width="2.8"/>
      <text x="14" y="${h + 24}" font-size="9.2" fill="#475569">Compost: ${res.finishedCompostKg} kg · Modeled CH₄ Avoided*: ${res.modeledCo2eAvoidedKg} kg CO₂e</text>
    </svg>
  </div>`;
}

export function renderBiocharVisual(res: BiocharResult): string {
  const w = 310;
  const h = 132;
  const pts = res.curve
    .map((pt, i) => `${(34 + (i / (res.curve.length - 1)) * (w - 46)).toFixed(1)},${(18 + (1 - pt.tempC / 850) * (h - 38)).toFixed(1)}`)
    .join(' ');
  const y450 = 18 + (1 - 450 / 850) * (h - 38);
  const y650 = 18 + (1 - 650 / 850) * (h - 38);

  return `
  <div class="visual-pair">
    <svg role="img" aria-label="Kon-Tiki biochar kiln monitor" viewBox="0 0 360 205" class="schematic-svg">
      <title>Module 3B: Kon-Tiki Biochar Kiln</title>
      <rect x="0" y="0" width="360" height="205" rx="12" fill="#fdf6f3"/>
      <path d="M 110 72 Q 130 34 152 64 Q 175 24 196 62 Q 218 36 238 72 Z" fill="#f97316" opacity="0.88"/>
      <polygon points="104,72 244,72 212,162 136,162" fill="#334155" stroke="#0f172a" stroke-width="2.5"/>
      <text x="174" y="122" text-anchor="middle" font-size="12" fill="#fde68a" font-weight="800">${res.peakKilnC}°C</text>
      <circle cx="232" cy="112" r="5" fill="#dc2626"/>
      <path d="M 237 112 Q 282 112 292 146" fill="none" stroke="#94a3b8" stroke-width="3" stroke-dasharray="3 2"/>
      <rect x="272" y="146" width="70" height="24" rx="4" fill="#0f172a"/>
      <text x="307" y="161" text-anchor="middle" font-size="8" fill="#f8fafc" font-weight="700">MAX6675 (1.5m)</text>
      <text x="180" y="192" text-anchor="middle" font-size="9.5" fill="${res.bandStatus === 'CLEAN_PYROLYSIS' ? '#15803d' : '#b91c1c'}" font-weight="700">Outdoors ≥10m · Quench &lt;60°C · Char: ${res.estBiocharKg} kg</text>
    </svg>
    <svg role="img" aria-label="Biochar pyrolysis curve" viewBox="0 0 ${w} ${h + 36}" class="chart-svg">
      <title>Biochar Pyrolysis Curve</title>
      <rect x="0" y="0" width="${w}" height="${h + 36}" rx="12" fill="#ffffff"/>
      <text x="14" y="14" font-size="10.5" fill="#0f172a" font-weight="700">Pyrolysis &amp; Quench (450–650 °C Band)</text>
      <rect x="34" y="${y650.toFixed(1)}" width="${w - 46}" height="${(y450 - y650).toFixed(1)}" fill="#ffedd5" opacity="0.85"/>
      <line x1="34" y1="18" x2="34" y2="${h - 20}" stroke="#94a3b8"/>
      <line x1="34" y1="${h - 20}" x2="${w - 12}" y2="${h - 20}" stroke="#94a3b8"/>
      <polyline points="${pts}" fill="none" stroke="#dc2626" stroke-width="2.8"/>
      <text x="14" y="${h + 24}" font-size="9.2" fill="#475569">450–650°C Time: ${res.pyrolysisMinutes} min · Modeled Proxy*: ${res.modeledCo2eLockedKg} kg CO₂e</text>
    </svg>
  </div>`;
}

export function renderSoilFluxVisual(params: SoilFluxParams, res: SoilFluxResult): string {
  const w = 310;
  const h = 132;
  const maxPpm = Math.max(600, (res.co2Curve[res.co2Curve.length - 1]?.ppm ?? 600) + 40);
  const pts = res.co2Curve
    .map((pt, i) => `${(34 + (i / (res.co2Curve.length - 1)) * (w - 46)).toFixed(1)},${(18 + (1 - (pt.ppm - 400) / (maxPpm - 400)) * (h - 38)).toFixed(1)}`)
    .join(' ');
  const waterPct = Math.min(100, Math.max(12, Math.round((res.infiltrationMmHr / 160) * 100)));

  return `
  <div class="visual-pair">
    <svg role="img" aria-label="Open FluxBox 200mm PVC soil CO2 respiration chamber and single-ring infiltration cutaway" viewBox="0 0 360 205" class="schematic-svg">
      <title>Module 4: Open FluxBox Soil CO2 &amp; Infiltration Cutaway</title>
      <rect x="0" y="0" width="360" height="205" rx="12" fill="#f3faf8"/>
      <!-- Living soil cross-section -->
      <rect x="0" y="132" width="360" height="73" fill="#6b4423"/>
      <rect x="0" y="124" width="360" height="10" fill="#15803d"/>
      <!-- PVC 200mm Flux Chamber pressed 3cm into soil -->
      <rect x="44" y="64" width="116" height="84" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="2.5"/>
      <rect x="40" y="54" width="124" height="14" rx="4" fill="#0f766e"/>
      <text x="102" y="64" text-anchor="middle" font-size="8.5" fill="#ffffff" font-weight="700">SCD41 NDIR + 5V FAN</text>
      <text x="102" y="102" text-anchor="middle" font-size="11" fill="#0f172a" font-weight="800">${res.fluxUmolM2S} µmol</text>
      <text x="102" y="114" text-anchor="middle" font-size="8.5" fill="#0f766e" font-weight="700">CO₂ / m² / s</text>
      <!-- Rising CO2 bubbles from living roots -->
      <circle cx="78" cy="128" r="3" fill="#0ea5e9"/><circle cx="102" cy="122" r="3.5" fill="#0ea5e9"/><circle cx="126" cy="128" r="3" fill="#0ea5e9"/>
      <!-- Adjacent Single-Ring Water Infiltration Cylinder -->
      <rect x="218" y="72" width="84" height="76" rx="4" fill="#cbd5e1" opacity="0.45" stroke="#334155" stroke-width="2"/>
      <rect x="220" y="${(146 - waterPct * 0.65).toFixed(0)}" width="80" height="${(waterPct * 0.65).toFixed(0)}" fill="#38bdf8" opacity="0.65"/>
      <text x="260" y="64" text-anchor="middle" font-size="9" fill="#0f172a" font-weight="700">INFILTRATION RING</text>
      <text x="260" y="115" text-anchor="middle" font-size="10.5" fill="#0c4a6e" font-weight="800">${res.infiltrationMmHr} mm/h</text>
      <text x="180" y="192" text-anchor="middle" font-size="9.2" fill="#f8fafc" font-weight="700">SOM: ${params.soilOrganicMatterPct}% · Relative Biology (verified: false)</text>
    </svg>
    <svg role="img" aria-label="120 second linear CO2 accumulation curve inside FluxBox" viewBox="0 0 ${w} ${h + 36}" class="chart-svg">
      <title>120-Second Chamber CO2 Linear Accumulation</title>
      <rect x="0" y="0" width="${w}" height="${h + 36}" rx="12" fill="#ffffff"/>
      <text x="14" y="14" font-size="10.5" fill="#0f172a" font-weight="700">120s NDIR CO₂ Accumulation (dC/dt = ${res.co2SlopePpmPerSec} ppm/s)</text>
      <line x1="34" y1="18" x2="34" y2="${h - 20}" stroke="#94a3b8"/>
      <line x1="34" y1="${h - 20}" x2="${w - 12}" y2="${h - 20}" stroke="#94a3b8"/>
      <polyline points="${pts}" fill="none" stroke="#0d9488" stroke-width="2.8"/>
      <text x="4" y="24" font-size="8" fill="#64748b">${maxPpm}</text>
      <text x="4" y="${h - 18}" font-size="8" fill="#64748b">400</text>
      <text x="34" y="${h - 5}" font-size="8.5" fill="#64748b">0s (420 ppm)</text>
      <text x="${w - 12}" y="${h - 5}" text-anchor="end" font-size="8.5" fill="#64748b">120s</text>
      <text x="14" y="${h + 24}" font-size="9.2" fill="#475569">Grade: ${res.bioActivityGrade.replaceAll('_', ' ')}</text>
    </svg>
  </div>`;
}

export function renderSilvopastureVisual(params: SilvopastureParams, res: SilvopastureResult): string {
  const w = 310;
  const h = 132;
  const barW = Math.floor((w - 56) / res.paddockBars.length) - 4;

  return `
  <div class="visual-pair">
    <svg role="img" aria-label="Silvopasture cutaway with protected tree saplings, electric polywire, non-contact sniffer, and ultrasonic water trough" viewBox="0 0 360 205" class="schematic-svg">
      <title>Module 5: Silvopasture Fence &amp; Water-Trough Guardian</title>
      <rect x="0" y="0" width="360" height="205" rx="12" fill="#f3f9f2"/>
      <rect x="0" y="138" width="360" height="67" fill="#4d7c0f"/>
      <!-- Protected agroforestry tree saplings behind polywire -->
      ${[44, 88].map((x) => `
        <line x1="${x}" y1="138" x2="${x}" y2="92" stroke="#78350f" stroke-width="4"/>
        <circle cx="${x}" cy="84" r="18" fill="#15803d"/>
        <rect x="${x - 13}" y="108" width="26" height="30" fill="none" stroke="#94a3b8" stroke-dasharray="3 2" stroke-width="1.5"/>
      `).join('')}
      <!-- Portable polywire fence + non-contact pulse sniffer -->
      <line x1="120" y1="90" x2="120" y2="144" stroke="#475569" stroke-width="3"/>
      <line x1="215" y1="90" x2="215" y2="144" stroke="#475569" stroke-width="3"/>
      <line x1="120" y1="104" x2="215" y2="104" stroke="${res.fenceHealthy ? '#f59e0b' : '#dc2626'}" stroke-width="3" stroke-dasharray="${res.fenceHealthy ? 'none' : '5 4'}"/>
      <rect x="138" y="62" width="84" height="24" rx="5" fill="${res.fenceHealthy ? '#14532d' : '#b91c1c'}"/>
      <text x="180" y="77" text-anchor="middle" font-size="9" fill="#ffffff" font-weight="800">${params.fenceVoltageKv} kV ${res.fenceHealthy ? 'OK' : 'SHORT!'}</text>
      <!-- Water trough + IP67 ultrasonic probe -->
      <rect x="242" y="114" width="94" height="30" rx="5" fill="#64748b" stroke="#1e293b" stroke-width="2"/>
      <rect x="245" y="${(142 - params.troughLevelPct * 0.25).toFixed(0)}" width="88" height="${(params.troughLevelPct * 0.25).toFixed(0)}" fill="${res.troughHealthy ? '#38bdf8' : '#f97316'}"/>
      <rect x="276" y="78" width="26" height="14" rx="3" fill="#0f172a"/>
      <text x="289" y="72" text-anchor="middle" font-size="8.5" fill="#0f172a" font-weight="700">TROUGH ${params.troughLevelPct}%</text>
      <text x="180" y="192" text-anchor="middle" font-size="9.5" fill="#f8fafc" font-weight="700">Non-Contact Monitor Only · LoRa Alert: ${res.alertActive ? 'ACTIVE' : 'STANDBY'}</text>
    </svg>
    <svg role="img" aria-label="Rotational grazing paddock recovery chart" viewBox="0 0 ${w} ${h + 36}" class="chart-svg">
      <title>Rotational Grazing Paddock Recovery</title>
      <rect x="0" y="0" width="${w}" height="${h + 36}" rx="12" fill="#ffffff"/>
      <text x="14" y="14" font-size="10.5" fill="#0f172a" font-weight="700">${params.paddockCount}-Paddock Forage Recovery (${res.restDays}d Rest)</text>
      ${res.paddockBars.map((b, i) => {
        const bx = 30 + i * (barW + 4);
        const bh = Math.max(8, (b.recoveryPct / 100) * (h - 42));
        const by = h - 22 - bh;
        return `<rect x="${bx}" y="${by.toFixed(1)}" width="${barW}" height="${bh.toFixed(1)}" rx="3" fill="${b.active ? '#d97706' : '#16a34a'}"/>
                <text x="${bx + barW / 2}" y="${h - 8}" text-anchor="middle" font-size="8" fill="#475569">P${b.paddock}</text>`;
      }).join('')}
      <text x="14" y="${h + 24}" font-size="9.2" fill="#475569">Est. Pasture Yield: ${res.pastureYieldMultiplier}× vs continuous · ${params.saplingsProtected} trees guarded</text>
    </svg>
  </div>`;
}

export function renderIpmVisual(params: IpmParams, res: IpmResult): string {
  const spec = PEST_SPECS[params.pest];
  const w = 310;
  const h = 132;
  const maxC = Math.max(10, spec.thresholdPerDay + 4, params.dailyCatchCount + 2);
  const pts = res.series
    .map((pt, i) => `${(34 + (i / 13) * (w - 46)).toFixed(1)},${(18 + (1 - pt.catches / maxC) * (h - 38)).toFixed(1)}`)
    .join(' ');
  const thrY = 18 + (1 - spec.thresholdPerDay / maxC) * (h - 38);

  return `
  <div class="visual-pair">
    <svg role="img" aria-label="Zero-pesticide solar delta pheromone trap with ESP32-S3-CAM and sticky card" viewBox="0 0 360 205" class="schematic-svg">
      <title>Module 6: Zero-Pesticide Solar Pheromone IPM Trap</title>
      <rect x="0" y="0" width="360" height="205" rx="12" fill="#fefce8"/>
      <!-- Orchard branch -->
      <path d="M 10 38 Q 160 24 350 48" fill="none" stroke="#78350f" stroke-width="6" stroke-linecap="round"/>
      <line x1="180" y1="33" x2="180" y2="56" stroke="#475569" stroke-width="2.5"/>
      <!-- Folded corrugated-plastic Delta Trap -->
      <polygon points="180,54 88,158 272,158" fill="#f8fafc" stroke="#334155" stroke-width="2.5"/>
      <!-- ESP32-S3-CAM & diffused warm LED inside peak -->
      <rect x="158" y="66" width="44" height="14" rx="3" fill="#0f172a"/>
      <text x="180" y="76" text-anchor="middle" font-size="7.5" fill="#fde047" font-weight="700">S3-CAM</text>
      <!-- Pheromone septum -->
      <rect x="175" y="96" width="10" height="14" rx="2" fill="#d97706"/>
      <!-- Sticky card floor with pest dots -->
      <rect x="104" y="144" width="152" height="12" rx="2" fill="#fde047" stroke="#ca8a04"/>
      ${Array.from({ length: Math.min(12, params.dailyCatchCount) }, (_, i) => {
        const px = 114 + ((i * 19) % 132);
        return `<circle cx="${px}" cy="150" r="3" fill="#7c2d12"/>`;
      }).join('')}
      <!-- Safe honeybee outside -->
      <circle cx="312" cy="108" r="8" fill="#facc15" stroke="#0f172a"/>
      <text x="312" y="130" text-anchor="middle" font-size="8" fill="#15803d" font-weight="700">BEES SAFE</text>
      <text x="180" y="192" text-anchor="middle" font-size="9.5" fill="${res.thresholdBreached ? '#b91c1c' : '#15803d'}" font-weight="700">
        Catch: ${params.dailyCatchCount}/d (Threshold ${spec.thresholdPerDay}/d) · ${res.thresholdBreached ? 'TIME BIO-CONTROL' : 'HOLD ALL SPRAYS'}
      </text>
    </svg>
    <svg role="img" aria-label="14 day pest catch count vs biological action threshold" viewBox="0 0 ${w} ${h + 36}" class="chart-svg">
      <title>14-Day Pest Count vs Action Threshold</title>
      <rect x="0" y="0" width="${w}" height="${h + 36}" rx="12" fill="#ffffff"/>
      <text x="14" y="14" font-size="10.5" fill="#0f172a" font-weight="700">14-Day Trap Count vs. Bio-Control Threshold</text>
      <line x1="34" y1="${thrY.toFixed(1)}" x2="${w - 12}" y2="${thrY.toFixed(1)}" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>
      <line x1="34" y1="18" x2="34" y2="${h - 20}" stroke="#94a3b8"/>
      <line x1="34" y1="${h - 20}" x2="${w - 12}" y2="${h - 20}" stroke="#94a3b8"/>
      <polyline points="${pts}" fill="none" stroke="#b45309" stroke-width="2.8"/>
      <text x="${w - 14}" y="${(thrY - 4).toFixed(1)}" text-anchor="end" font-size="8.5" fill="#b91c1c" font-weight="700">Threshold ${spec.thresholdPerDay}/d</text>
      <text x="14" y="${h + 24}" font-size="9.2" fill="#475569">Cumulative GDD: ${res.cumulativeGdd} °C·d · Zero Synthetic Insecticides</text>
    </svg>
  </div>`;
}
