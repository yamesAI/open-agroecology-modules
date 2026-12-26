// SPDX-License-Identifier: MIT
import './styles.css';
import {
  CROP_PRESETS,
  simulateBiochar,
  simulateCompost,
  simulateDryer,
  simulateNursery,
  type BiocharParams,
  type CompostParams,
  type CropPresetId,
  type DryerParams,
  type NurseryParams,
  type NurseryStageId,
  type ThermalModeId,
} from './agroPhysics';
import {
  renderBiocharVisual,
  renderCompostVisual,
  renderDryerVisual,
  renderNurseryVisual,
} from './liveVisuals';

const dryerState: DryerParams = {
  crop: 'seeds',
  ambientDayC: 29,
  ambientRhPct: 58,
  peakSunHours: 6.0,
  thermalMassKg: 45,
  batchFreshKg: 14,
};

const nurseryState: NurseryParams = {
  stage: 'rooting',
  dayHighC: 31,
  dayRhPct: 56,
  shadeClothPct: 50,
  benchAreaM2: 6,
  mistPulseSec: 10,
};

let thermalMode: ThermalModeId = 'compost';

const compostState: CompostParams = {
  cnRatio: 28,
  pileMassKg: 600,
  moisturePct: 55,
  blowerDutyPct: 25,
};

const biocharState: BiocharParams = {
  dryWoodKg: 90,
  woodMoisturePct: 14,
  windKmh: 8,
};

let activeTab: 'dryer' | 'nursery' | 'thermal' = 'dryer';

function $(id: string): HTMLElement {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing element #${id}`);
  return el;
}

function selectTab(tabId: 'dryer' | 'nursery' | 'thermal', focusTab = false): void {
  activeTab = tabId;
  const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const panels = Array.from(document.querySelectorAll<HTMLElement>('[role="tabpanel"]'));

  for (const t of tabs) {
    const isSel = t.dataset.tab === tabId;
    t.setAttribute('aria-selected', String(isSel));
    t.tabIndex = isSel ? 0 : -1;
    if (isSel && focusTab) {
      t.focus();
      t.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  }
  for (const p of panels) {
    const isSel = p.dataset.panel === tabId;
    if (isSel) {
      p.removeAttribute('hidden');
    } else {
      p.setAttribute('hidden', 'until-found');
    }
  }
  updateTelemetry();
}

function updateDryer(): void {
  const res = simulateDryer(dryerState);
  const preset = CROP_PRESETS[dryerState.crop];
  $('dryer-visual').innerHTML = renderDryerVisual(dryerState, res);
  const statusClass = res.safeStatus === 'SAFE_DRY' ? 'ok' : res.safeStatus === 'IN_PROGRESS' ? 'warn' : 'bad';
  const statusLabel =
    res.safeStatus === 'SAFE_DRY'
      ? `Safe Dry (${res.hoursToSafeDry} h)`
      : res.safeStatus === 'IN_PROGRESS'
        ? 'Needs Extra Sun Day'
        : 'Mold / Aflatoxin Risk';

  $('dryer-kpis').innerHTML = `
    <div class="kpi-box"><div class="kpi-label">Dryness Status</div><div class="kpi-val ${statusClass}">${statusLabel}</div></div>
    <div class="kpi-box"><div class="kpi-label">Peak Chamber Temp</div><div class="kpi-val ${res.peakChamberC <= preset.maxTempC + 2 ? 'ok' : 'warn'}">${res.peakChamberC} °C</div></div>
    <div class="kpi-box"><div class="kpi-label">Night-Dew Lock</div><div class="kpi-val">${res.dewLockHours} h closed</div></div>
    <div class="kpi-box"><div class="kpi-label">Est. Harvest Saved*</div><div class="kpi-val ok">${res.harvestSavedKg} kg</div></div>
    <div class="kpi-box"><div class="kpi-label">Daily Solar Draw</div><div class="kpi-val">${res.dailySolarWh} Wh/d</div></div>
  `;
  updateTelemetry();
}

function updateNursery(): void {
  const res = simulateNursery(nurseryState);
  $('nursery-visual').innerHTML = renderNurseryVisual(nurseryState, res);
  const riskClass = res.fungusRisk === 'LOW' ? 'ok' : res.fungusRisk === 'MODERATE' ? 'warn' : 'bad';

  $('nursery-kpis').innerHTML = `
    <div class="kpi-box"><div class="kpi-label">Peak Canopy VPD</div><div class="kpi-val">${res.peakVpdKpa} kPa</div></div>
    <div class="kpi-box"><div class="kpi-label">Daily Mist Pulses</div><div class="kpi-val ok">${res.dailyPulses} / day</div></div>
    <div class="kpi-box"><div class="kpi-label">Water Saved vs Sprinklers</div><div class="kpi-val ok">${res.waterSavedPct}% (${res.dailyWaterLiters} L/d)</div></div>
    <div class="kpi-box"><div class="kpi-label">Saplings / Cycle</div><div class="kpi-val">${res.seedlingsPerCycle.toLocaleString()}</div></div>
    <div class="kpi-box"><div class="kpi-label">Damping-Off Risk</div><div class="kpi-val ${riskClass}">${res.fungusRisk}</div></div>
  `;
  updateTelemetry();
}

function updateThermal(): void {
  $('compost-controls').hidden = thermalMode !== 'compost';
  $('biochar-controls').hidden = thermalMode !== 'biochar';
  $('btn-sub-compost').setAttribute('aria-pressed', String(thermalMode === 'compost'));
  $('btn-sub-biochar').setAttribute('aria-pressed', String(thermalMode === 'biochar'));

  if (thermalMode === 'compost') {
    const res = simulateCompost(compostState);
    $('thermal-visual').innerHTML = renderCompostVisual(res);
    $('thermal-kpis').innerHTML = `
      <div class="kpi-box"><div class="kpi-label">PFRP Hours (≥ 55 °C)</div><div class="kpi-val ${res.pfrpPassed ? 'ok' : 'warn'}">${res.pfrpHours} h</div></div>
      <div class="kpi-box"><div class="kpi-label">Peak Core Temp</div><div class="kpi-val ${res.peakCoreC < 68 ? 'ok' : 'warn'}">${res.peakCoreC} °C</div></div>
      <div class="kpi-box"><div class="kpi-label">Est. Living Compost</div><div class="kpi-val ok">${res.finishedCompostKg} kg</div></div>
      <div class="kpi-box"><div class="kpi-label">Modeled CH₄ Avoided*</div><div class="kpi-val">${res.modeledCo2eAvoidedKg} kg CO₂e</div></div>
    `;
  } else {
    const res = simulateBiochar(biocharState);
    $('thermal-visual').innerHTML = renderBiocharVisual(res);
    const bandClass = res.bandStatus === 'CLEAN_PYROLYSIS' ? 'ok' : 'warn';
    $('thermal-kpis').innerHTML = `
      <div class="kpi-box"><div class="kpi-label">Peak Kiln Wall Temp</div><div class="kpi-val ${bandClass}">${res.peakKilnC} °C</div></div>
      <div class="kpi-box"><div class="kpi-label">450–650 °C Pyrolysis</div><div class="kpi-val ok">${res.pyrolysisMinutes} min</div></div>
      <div class="kpi-box"><div class="kpi-label">Est. Agronomic Biochar</div><div class="kpi-val ok">${res.estBiocharKg} kg</div></div>
      <div class="kpi-box"><div class="kpi-label">Modeled Carbon Proxy*</div><div class="kpi-val">${res.modeledCo2eLockedKg} kg CO₂e</div></div>
    `;
  }
  updateTelemetry();
}

function buildSdgJson(): string {
  const d = simulateDryer(dryerState);
  const n = simulateNursery(nurseryState);
  const c = simulateCompost(compostState);
  const b = simulateBiochar(biocharState);
  const aemLine =
    activeTab === 'dryer'
      ? `$AEM,1,3600000,DRYER,13.20,${dryerState.ambientDayC.toFixed(1)},${dryerState.ambientRhPct.toFixed(1)},${d.peakChamberC.toFixed(1)},32.0,2.85,${d.finalMcPct.toFixed(1)},70,0,90,0`
      : activeTab === 'nursery'
        ? `$AEM,1,3600000,NURSERY,13.10,${nurseryState.dayHighC.toFixed(1)},${nurseryState.dayRhPct.toFixed(1)},${nurseryState.dayHighC.toFixed(1)},${nurseryState.dayRhPct.toFixed(1)},${n.peakVpdKpa.toFixed(2)},22.0,100,1,0,0`
        : thermalMode === 'compost'
          ? `$AEM,1,3600000,COMPOST,12.95,${c.peakCoreC.toFixed(1)},0.0,22.0,55.0,${c.pfrpHours.toFixed(1)},${compostState.blowerDutyPct.toFixed(1)},65,0,0,0`
          : `$AEM,1,3600000,BIOCHAR,13.05,${b.peakKilnC.toFixed(1)},0.0,24.0,45.0,${b.pyrolysisMinutes.toFixed(1)},${b.estBiocharKg.toFixed(1)},0,0,0,0`;

  const payload = {
    schema: 'sdg-impact-v1',
    kit: 'open-agroecology-modules',
    active_module: activeTab === 'thermal' ? thermalMode : activeTab,
    verified: false,
    note: 'Modeled educational engineering estimates only — NOT certified carbon credits, USDA NOP inspection, or lab food safety.',
    sample_aem_frame: aemLine,
    modeled_metrics: {
      sdg2_harvest_saved_kg: d.harvestSavedKg,
      sdg6_nursery_water_saved_pct: n.waterSavedPct,
      sdg15_tree_saplings_per_cycle: n.seedlingsPerCycle,
      sdg13_compost_ch4_avoided_kg_co2e: c.modeledCo2eAvoidedKg,
      sdg13_biochar_carbon_proxy_kg_co2e: b.modeledCo2eLockedKg,
    },
  };
  return JSON.stringify(payload, null, 2);
}

function updateTelemetry(): void {
  $('telemetry-json').textContent = buildSdgJson();
}

function bindSlider(id: string, valId: string, suffix: string, onChange: (v: number) => void): void {
  const input = $(id) as HTMLInputElement;
  const label = $(valId);
  const sync = () => {
    const v = Number(input.value);
    label.textContent = `${v}${suffix}`;
    onChange(v);
  };
  input.addEventListener('input', sync);
}

function init(): void {
  const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => {
      selectTab(tab.dataset.tab as 'dryer' | 'nursery' | 'thermal');
    });
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === 'Home' || e.key === 'End') {
        e.preventDefault();
        const nextIdx =
          e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? tabs.length - 1
              : (idx + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
        const target = tabs[nextIdx];
        selectTab(target.dataset.tab as 'dryer' | 'nursery' | 'thermal', true);
      }
    });
  });

  // Sync tab state when browser find-in-page opens a hidden="until-found" panel
  document.querySelectorAll<HTMLElement>('[role="tabpanel"]').forEach((panel) => {
    panel.addEventListener('beforematch', () => {
      selectTab(panel.dataset.panel as 'dryer' | 'nursery' | 'thermal');
    });
  });

  // Module 1 controls
  ($('dryer-crop') as HTMLSelectElement).addEventListener('change', (e) => {
    dryerState.crop = (e.target as HTMLSelectElement).value as CropPresetId;
    updateDryer();
  });
  bindSlider('dryer-temp', 'dryer-temp-val', ' °C', (v) => { dryerState.ambientDayC = v; updateDryer(); });
  bindSlider('dryer-rh', 'dryer-rh-val', '%', (v) => { dryerState.ambientRhPct = v; updateDryer(); });
  bindSlider('dryer-sun', 'dryer-sun-val', ' h', (v) => { dryerState.peakSunHours = v; updateDryer(); });
  bindSlider('dryer-mass', 'dryer-mass-val', ' kg', (v) => { dryerState.thermalMassKg = v; updateDryer(); });
  bindSlider('dryer-batch', 'dryer-batch-val', ' kg', (v) => { dryerState.batchFreshKg = v; updateDryer(); });

  // Module 2 controls
  ($('nursery-stage') as HTMLSelectElement).addEventListener('change', (e) => {
    nurseryState.stage = (e.target as HTMLSelectElement).value as NurseryStageId;
    updateNursery();
  });
  bindSlider('nursery-temp', 'nursery-temp-val', ' °C', (v) => { nurseryState.dayHighC = v; updateNursery(); });
  bindSlider('nursery-rh', 'nursery-rh-val', '%', (v) => { nurseryState.dayRhPct = v; updateNursery(); });
  bindSlider('nursery-shade', 'nursery-shade-val', '%', (v) => { nurseryState.shadeClothPct = v; updateNursery(); });
  bindSlider('nursery-area', 'nursery-area-val', ' m²', (v) => { nurseryState.benchAreaM2 = v; updateNursery(); });
  bindSlider('nursery-pulse', 'nursery-pulse-val', ' s', (v) => { nurseryState.mistPulseSec = v; updateNursery(); });

  // Module 3 controls
  $('btn-sub-compost').addEventListener('click', () => { thermalMode = 'compost'; updateThermal(); });
  $('btn-sub-biochar').addEventListener('click', () => { thermalMode = 'biochar'; updateThermal(); });
  bindSlider('compost-cn', 'compost-cn-val', ':1', (v) => { compostState.cnRatio = v; updateThermal(); });
  bindSlider('compost-mass', 'compost-mass-val', ' kg', (v) => { compostState.pileMassKg = v; updateThermal(); });
  bindSlider('compost-moist', 'compost-moist-val', '%', (v) => { compostState.moisturePct = v; updateThermal(); });
  bindSlider('compost-duty', 'compost-duty-val', '%', (v) => { compostState.blowerDutyPct = v; updateThermal(); });

  bindSlider('biochar-wood', 'biochar-wood-val', ' kg', (v) => { biocharState.dryWoodKg = v; updateThermal(); });
  bindSlider('biochar-moist', 'biochar-moist-val', '%', (v) => { biocharState.woodMoisturePct = v; updateThermal(); });
  bindSlider('biochar-wind', 'biochar-wind-val', ' km/h', (v) => { biocharState.windKmh = v; updateThermal(); });

  $('btn-copy-json').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(buildSdgJson());
      $('copy-status').textContent = 'Copied sdg-impact-v1 JSON to clipboard!';
    } catch {
      $('copy-status').textContent = 'Copy blocked by browser — select text above manually.';
    }
  });

  updateDryer();
  updateNursery();
  updateThermal();
}

init();
