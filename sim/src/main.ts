// SPDX-License-Identifier: MIT
import './styles.css';
import {
  CROP_PRESETS,
  simulateBiochar,
  simulateCompost,
  simulateDryer,
  simulateIpmTrap,
  simulateNursery,
  simulateSilvopasture,
  simulateSoilFlux,
  type BiocharParams,
  type CompostParams,
  type CropPresetId,
  type DryerParams,
  type IpmParams,
  type NurseryParams,
  type NurseryStageId,
  type PestSpeciesId,
  type SilvopastureParams,
  type SoilFluxParams,
  type SoilPracticeId,
  type ThermalModeId,
} from './agroPhysics';
import {
  renderBiocharVisual,
  renderCompostVisual,
  renderDryerVisual,
  renderIpmVisual,
  renderNurseryVisual,
  renderSilvopastureVisual,
  renderSoilFluxVisual,
} from './liveVisuals';

type TabId = 'dryer' | 'nursery' | 'thermal' | 'soilflux' | 'silvopasture' | 'ipm';

const dryerState: DryerParams = { crop: 'seeds', ambientDayC: 29, ambientRhPct: 58, peakSunHours: 6.0, thermalMassKg: 45, batchFreshKg: 14 };
const nurseryState: NurseryParams = { stage: 'rooting', dayHighC: 31, dayRhPct: 56, shadeClothPct: 50, benchAreaM2: 6, mistPulseSec: 10 };
let thermalMode: ThermalModeId = 'compost';
const compostState: CompostParams = { cnRatio: 28, pileMassKg: 600, moisturePct: 55, blowerDutyPct: 25 };
const biocharState: BiocharParams = { dryWoodKg: 90, woodMoisturePct: 14, windKmh: 8 };
const fluxState: SoilFluxParams = { practice: 'food_forest', soilTempC: 23, soilMoisturePct: 55, soilOrganicMatterPct: 5.4, infiltrationSecFor25mm: 720 };
const silvoState: SilvopastureParams = { paddockCount: 8, grazeDaysPerPaddock: 5, fenceVoltageKv: 6.4, troughLevelPct: 78, saplingsProtected: 240 };
const ipmState: IpmParams = { pest: 'fall_armyworm', avgDailyTempC: 24, dailyCatchCount: 3, daysMonitored: 12 };

let activeTab: TabId = 'dryer';

function $(id: string): HTMLElement {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing element #${id}`);
  return el;
}

function selectTab(tabId: TabId, focusTab = false): void {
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
    if (p.dataset.panel === tabId) p.removeAttribute('hidden');
    else p.setAttribute('hidden', 'until-found');
  }
  updateTelemetry();
}

function updateDryer(): void {
  const res = simulateDryer(dryerState);
  const preset = CROP_PRESETS[dryerState.crop];
  $('dryer-visual').innerHTML = renderDryerVisual(dryerState, res);
  const sc = res.safeStatus === 'SAFE_DRY' ? 'ok' : res.safeStatus === 'IN_PROGRESS' ? 'warn' : 'bad';
  const sl = res.safeStatus === 'SAFE_DRY' ? `Safe Dry (${res.hoursToSafeDry} h)` : res.safeStatus === 'IN_PROGRESS' ? 'Needs Extra Sun' : 'Mold Risk';
  $('dryer-kpis').innerHTML = `
    <div class="kpi-box"><div class="kpi-label">Dryness Status</div><div class="kpi-val ${sc}">${sl}</div></div>
    <div class="kpi-box"><div class="kpi-label">Peak Temp</div><div class="kpi-val ${res.peakChamberC <= preset.maxTempC + 2 ? 'ok' : 'warn'}">${res.peakChamberC} °C</div></div>
    <div class="kpi-box"><div class="kpi-label">Night-Dew Lock</div><div class="kpi-val">${res.dewLockHours} h</div></div>
    <div class="kpi-box"><div class="kpi-label">Est. Saved*</div><div class="kpi-val ok">${res.harvestSavedKg} kg</div></div>
  `;
  updateTelemetry();
}

function updateNursery(): void {
  const res = simulateNursery(nurseryState);
  $('nursery-visual').innerHTML = renderNurseryVisual(nurseryState, res);
  const rc = res.fungusRisk === 'LOW' ? 'ok' : res.fungusRisk === 'MODERATE' ? 'warn' : 'bad';
  $('nursery-kpis').innerHTML = `
    <div class="kpi-box"><div class="kpi-label">Peak VPD</div><div class="kpi-val">${res.peakVpdKpa} kPa</div></div>
    <div class="kpi-box"><div class="kpi-label">Mist Pulses</div><div class="kpi-val ok">${res.dailyPulses} / day</div></div>
    <div class="kpi-box"><div class="kpi-label">Water Saved</div><div class="kpi-val ok">${res.waterSavedPct}% (${res.dailyWaterLiters} L/d)</div></div>
    <div class="kpi-box"><div class="kpi-label">Fungus Risk</div><div class="kpi-val ${rc}">${res.fungusRisk}</div></div>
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
      <div class="kpi-box"><div class="kpi-label">PFRP ≥55 °C</div><div class="kpi-val ${res.pfrpPassed ? 'ok' : 'warn'}">${res.pfrpHours} h</div></div>
      <div class="kpi-box"><div class="kpi-label">Peak Core</div><div class="kpi-val ${res.peakCoreC < 68 ? 'ok' : 'warn'}">${res.peakCoreC} °C</div></div>
      <div class="kpi-box"><div class="kpi-label">Est. Compost</div><div class="kpi-val ok">${res.finishedCompostKg} kg</div></div>
      <div class="kpi-box"><div class="kpi-label">CH₄ Avoided*</div><div class="kpi-val">${res.modeledCo2eAvoidedKg} kg CO₂e</div></div>
    `;
  } else {
    const res = simulateBiochar(biocharState);
    $('thermal-visual').innerHTML = renderBiocharVisual(res);
    $('thermal-kpis').innerHTML = `
      <div class="kpi-box"><div class="kpi-label">Peak Kiln</div><div class="kpi-val ${res.bandStatus === 'CLEAN_PYROLYSIS' ? 'ok' : 'warn'}">${res.peakKilnC} °C</div></div>
      <div class="kpi-box"><div class="kpi-label">Pyrolysis Time</div><div class="kpi-val ok">${res.pyrolysisMinutes} min</div></div>
      <div class="kpi-box"><div class="kpi-label">Est. Biochar</div><div class="kpi-val ok">${res.estBiocharKg} kg</div></div>
      <div class="kpi-box"><div class="kpi-label">Carbon Proxy*</div><div class="kpi-val">${res.modeledCo2eLockedKg} kg CO₂e</div></div>
    `;
  }
  updateTelemetry();
}

function updateSoilFlux(): void {
  const res = simulateSoilFlux(fluxState);
  $('flux-visual').innerHTML = renderSoilFluxVisual(fluxState, res);
  const gc = res.bioActivityGrade === 'THRIVING_LIVING_SOIL' ? 'ok' : res.bioActivityGrade === 'RECOVERING' ? 'warn' : 'bad';
  $('flux-kpis').innerHTML = `
    <div class="kpi-box"><div class="kpi-label">Soil CO₂ Flux</div><div class="kpi-val ${gc}">${res.fluxUmolM2S} µmol/m²/s</div></div>
    <div class="kpi-box"><div class="kpi-label">NDIR Slope</div><div class="kpi-val">${res.co2SlopePpmPerSec} ppm/s</div></div>
    <div class="kpi-box"><div class="kpi-label">Water Infiltration</div><div class="kpi-val ${res.infiltrationMmHr >= 50 ? 'ok' : 'warn'}">${res.infiltrationMmHr} mm/hr</div></div>
    <div class="kpi-box"><div class="kpi-label">Soil Health Signal*</div><div class="kpi-val ${gc}">${res.bioActivityGrade.split('_')[0]}</div></div>
  `;
  updateTelemetry();
}

function updateSilvopasture(): void {
  const res = simulateSilvopasture(silvoState);
  $('silvo-visual').innerHTML = renderSilvopastureVisual(silvoState, res);
  const sc = res.alertActive ? 'bad' : 'ok';
  $('silvo-kpis').innerHTML = `
    <div class="kpi-box"><div class="kpi-label">Guardian Status</div><div class="kpi-val ${sc}">${res.statusLabel.replaceAll('_', ' ')}</div></div>
    <div class="kpi-box"><div class="kpi-label">Paddock Grass Rest</div><div class="kpi-val ok">${res.restDays} days</div></div>
    <div class="kpi-box"><div class="kpi-label">Forage Productivity*</div><div class="kpi-val ok">${res.pastureYieldMultiplier}× baseline</div></div>
    <div class="kpi-box"><div class="kpi-label">Trees Protected</div><div class="kpi-val">${silvoState.saplingsProtected} saplings</div></div>
  `;
  updateTelemetry();
}

function updateIpm(): void {
  const res = simulateIpmTrap(ipmState);
  $('ipm-visual').innerHTML = renderIpmVisual(ipmState, res);
  const tc = res.thresholdBreached ? 'warn' : 'ok';
  $('ipm-kpis').innerHTML = `
    <div class="kpi-box"><div class="kpi-label">Threshold Status</div><div class="kpi-val ${tc}">${res.thresholdBreached ? 'TIME BIO-CONTROL' : 'BELOW THRESHOLD'}</div></div>
    <div class="kpi-box"><div class="kpi-label">Cumulative GDD</div><div class="kpi-val">${res.cumulativeGdd} °C·d</div></div>
    <div class="kpi-box"><div class="kpi-label">Sprays Avoided*</div><div class="kpi-val ok">${res.spraysAvoidedEst} synthetic</div></div>
    <div class="kpi-box"><div class="kpi-label">Pollinator Safety</div><div class="kpi-val ok">ZERO UV / SAFE</div></div>
  `;
  $('ipm-advice').textContent = res.bioAdvice;
  updateTelemetry();
}

function buildSdgJson(): string {
  const d = simulateDryer(dryerState);
  const n = simulateNursery(nurseryState);
  const c = simulateCompost(compostState);
  const b = simulateBiochar(biocharState);
  const f = simulateSoilFlux(fluxState);
  const s = simulateSilvopasture(silvoState);
  const i = simulateIpmTrap(ipmState);

  const sampleAem: Record<TabId, string> = {
    dryer: `$AEM,1,3600000,DRYER,13.20,${dryerState.ambientDayC.toFixed(1)},${dryerState.ambientRhPct.toFixed(1)},${d.peakChamberC.toFixed(1)},32.0,2.85,${d.finalMcPct.toFixed(1)},70,0,90,0`,
    nursery: `$AEM,1,3600000,NURSERY,13.10,${nurseryState.dayHighC.toFixed(1)},${nurseryState.dayRhPct.toFixed(1)},${nurseryState.dayHighC.toFixed(1)},${nurseryState.dayRhPct.toFixed(1)},${n.peakVpdKpa.toFixed(2)},22.0,100,1,0,0`,
    thermal: thermalMode === 'compost'
      ? `$AEM,1,3600000,COMPOST,12.95,${c.peakCoreC.toFixed(1)},0.0,22.0,55.0,${c.pfrpHours.toFixed(1)},${compostState.blowerDutyPct.toFixed(1)},65,0,0,0`
      : `$AEM,1,3600000,BIOCHAR,13.05,${b.peakKilnC.toFixed(1)},0.0,24.0,45.0,${b.pyrolysisMinutes.toFixed(1)},${b.estBiocharKg.toFixed(1)},0,0,0,0`,
    soilflux: `$AEM,1,3600000,SOIL_FLUX,13.15,${fluxState.soilTempC.toFixed(1)},${fluxState.soilMoisturePct.toFixed(1)},101.3,60.0,${f.fluxUmolM2S.toFixed(2)},${f.infiltrationMmHr.toFixed(1)},30,1,0,0`,
    silvopasture: `$AEM,1,3600000,SILVOPASTURE,13.05,25.0,${silvoState.troughLevelPct.toFixed(1)},25.0,50.0,${silvoState.fenceVoltageKv.toFixed(2)},${s.restDays.toFixed(1)},0,${s.alertActive ? 1 : 0},0,${(!s.fenceHealthy ? 32 : 0) | (!s.troughHealthy ? 16 : 0)}`,
    ipm: `$AEM,1,3600000,IPM_TRAP,13.10,${ipmState.avgDailyTempC.toFixed(1)},60.0,${ipmState.avgDailyTempC.toFixed(1)},60.0,${ipmState.dailyCatchCount.toFixed(1)},${i.cumulativeGdd.toFixed(1)},0,${i.thresholdBreached ? 1 : 0},0,${i.thresholdBreached ? 64 : 0}`,
  };

  return JSON.stringify(
    {
      schema: 'sdg-impact-v1',
      kit: 'open-agroecology-modules',
      version: '1.1.0',
      active_module: activeTab === 'thermal' ? thermalMode : activeTab,
      verified: false,
      note: 'Modeled educational engineering estimates only — NOT certified carbon credits, USDA NOP inspection, or lab food safety.',
      sample_aem_frame: sampleAem[activeTab],
      modeled_metrics: {
        sdg2_harvest_saved_kg: d.harvestSavedKg,
        sdg6_nursery_water_saved_pct: n.waterSavedPct,
        sdg15_tree_saplings_per_cycle: n.seedlingsPerCycle,
        sdg13_compost_ch4_avoided_kg_co2e: c.modeledCo2eAvoidedKg,
        sdg13_biochar_carbon_proxy_kg_co2e: b.modeledCo2eLockedKg,
        sdg15_soil_respiration_umol_m2_s: f.fluxUmolM2S,
        sdg15_infiltration_mm_hr: f.infiltrationMmHr,
        sdg15_pasture_yield_multiplier: s.pastureYieldMultiplier,
        sdg15_ipm_sprays_avoided: i.spraysAvoidedEst,
      },
    },
    null,
    2
  );
}

function updateTelemetry(): void {
  $('telemetry-json').textContent = buildSdgJson();
}

function bindSlider(id: string, valId: string, suffix: string, onChange: (v: number) => void): void {
  const input = $(id) as HTMLInputElement;
  const label = $(valId);
  input.addEventListener('input', () => {
    const v = Number(input.value);
    label.textContent = `${v}${suffix}`;
    onChange(v);
  });
}

function init(): void {
  const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => selectTab(tab.dataset.tab as TabId));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === 'Home' || e.key === 'End') {
        e.preventDefault();
        const nextIdx = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : (idx + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
        selectTab(tabs[nextIdx].dataset.tab as TabId, true);
      }
    });
  });

  document.querySelectorAll<HTMLElement>('[role="tabpanel"]').forEach((panel) => {
    panel.addEventListener('beforematch', () => selectTab(panel.dataset.panel as TabId));
  });

  ($('dryer-crop') as HTMLSelectElement).addEventListener('change', (e) => { dryerState.crop = (e.target as HTMLSelectElement).value as CropPresetId; updateDryer(); });
  bindSlider('dryer-temp', 'dryer-temp-val', ' °C', (v) => { dryerState.ambientDayC = v; updateDryer(); });
  bindSlider('dryer-rh', 'dryer-rh-val', '%', (v) => { dryerState.ambientRhPct = v; updateDryer(); });
  bindSlider('dryer-sun', 'dryer-sun-val', ' h', (v) => { dryerState.peakSunHours = v; updateDryer(); });
  bindSlider('dryer-mass', 'dryer-mass-val', ' kg', (v) => { dryerState.thermalMassKg = v; updateDryer(); });
  bindSlider('dryer-batch', 'dryer-batch-val', ' kg', (v) => { dryerState.batchFreshKg = v; updateDryer(); });

  ($('nursery-stage') as HTMLSelectElement).addEventListener('change', (e) => { nurseryState.stage = (e.target as HTMLSelectElement).value as NurseryStageId; updateNursery(); });
  bindSlider('nursery-temp', 'nursery-temp-val', ' °C', (v) => { nurseryState.dayHighC = v; updateNursery(); });
  bindSlider('nursery-rh', 'nursery-rh-val', '%', (v) => { nurseryState.dayRhPct = v; updateNursery(); });
  bindSlider('nursery-shade', 'nursery-shade-val', '%', (v) => { nurseryState.shadeClothPct = v; updateNursery(); });
  bindSlider('nursery-area', 'nursery-area-val', ' m²', (v) => { nurseryState.benchAreaM2 = v; updateNursery(); });
  bindSlider('nursery-pulse', 'nursery-pulse-val', ' s', (v) => { nurseryState.mistPulseSec = v; updateNursery(); });

  $('btn-sub-compost').addEventListener('click', () => { thermalMode = 'compost'; updateThermal(); });
  $('btn-sub-biochar').addEventListener('click', () => { thermalMode = 'biochar'; updateThermal(); });
  bindSlider('compost-cn', 'compost-cn-val', ':1', (v) => { compostState.cnRatio = v; updateThermal(); });
  bindSlider('compost-mass', 'compost-mass-val', ' kg', (v) => { compostState.pileMassKg = v; updateThermal(); });
  bindSlider('compost-moist', 'compost-moist-val', '%', (v) => { compostState.moisturePct = v; updateThermal(); });
  bindSlider('compost-duty', 'compost-duty-val', '%', (v) => { compostState.blowerDutyPct = v; updateThermal(); });
  bindSlider('biochar-wood', 'biochar-wood-val', ' kg', (v) => { biocharState.dryWoodKg = v; updateThermal(); });
  bindSlider('biochar-moist', 'biochar-moist-val', '%', (v) => { biocharState.woodMoisturePct = v; updateThermal(); });
  bindSlider('biochar-wind', 'biochar-wind-val', ' km/h', (v) => { biocharState.windKmh = v; updateThermal(); });

  ($('flux-practice') as HTMLSelectElement).addEventListener('change', (e) => { fluxState.practice = (e.target as HTMLSelectElement).value as SoilPracticeId; updateSoilFlux(); });
  bindSlider('flux-temp', 'flux-temp-val', ' °C', (v) => { fluxState.soilTempC = v; updateSoilFlux(); });
  bindSlider('flux-moist', 'flux-moist-val', '%', (v) => { fluxState.soilMoisturePct = v; updateSoilFlux(); });
  bindSlider('flux-som', 'flux-som-val', '%', (v) => { fluxState.soilOrganicMatterPct = v; updateSoilFlux(); });
  bindSlider('flux-infil', 'flux-infil-val', ' s', (v) => { fluxState.infiltrationSecFor25mm = v; updateSoilFlux(); });

  bindSlider('silvo-paddocks', 'silvo-paddocks-val', '', (v) => { silvoState.paddockCount = v; updateSilvopasture(); });
  bindSlider('silvo-days', 'silvo-days-val', ' d', (v) => { silvoState.grazeDaysPerPaddock = v; updateSilvopasture(); });
  bindSlider('silvo-kv', 'silvo-kv-val', ' kV', (v) => { silvoState.fenceVoltageKv = v; updateSilvopasture(); });
  bindSlider('silvo-trough', 'silvo-trough-val', '%', (v) => { silvoState.troughLevelPct = v; updateSilvopasture(); });
  bindSlider('silvo-trees', 'silvo-trees-val', '', (v) => { silvoState.saplingsProtected = v; updateSilvopasture(); });

  ($('ipm-pest') as HTMLSelectElement).addEventListener('change', (e) => { ipmState.pest = (e.target as HTMLSelectElement).value as PestSpeciesId; updateIpm(); });
  bindSlider('ipm-temp', 'ipm-temp-val', ' °C', (v) => { ipmState.avgDailyTempC = v; updateIpm(); });
  bindSlider('ipm-catch', 'ipm-catch-val', ' /day', (v) => { ipmState.dailyCatchCount = v; updateIpm(); });
  bindSlider('ipm-days', 'ipm-days-val', ' d', (v) => { ipmState.daysMonitored = v; updateIpm(); });

  $('btn-copy-json').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(buildSdgJson());
      $('copy-status').textContent = 'Copied 6-module sdg-impact-v1 JSON to clipboard!';
    } catch {
      $('copy-status').textContent = 'Copy blocked — select text above manually.';
    }
  });

  updateDryer();
  updateNursery();
  updateThermal();
  updateSoilFlux();
  updateSilvopasture();
  updateIpm();
}

init();
