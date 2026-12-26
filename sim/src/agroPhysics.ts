// SPDX-License-Identifier: MIT
// Pure TypeScript physics models for all 6 Open Agroecology Modules (v1.1.0)

export type CropPresetId = 'seeds' | 'herbs' | 'coffee_cacao' | 'fruit';

export interface CropPreset {
  id: CropPresetId;
  label: string;
  maxTempC: number;
  startMcPct: number;
  safeEndMcPct: number;
  dryingRateK: number;
}

export const CROP_PRESETS: Record<CropPresetId, CropPreset> = {
  seeds: { id: 'seeds', label: 'Heirloom Seeds (≤ 38 °C)', maxTempC: 38, startMcPct: 32, safeEndMcPct: 8, dryingRateK: 0.055 },
  herbs: { id: 'herbs', label: 'Medicinal Herbs & Moringa (≤ 42 °C)', maxTempC: 42, startMcPct: 72, safeEndMcPct: 10, dryingRateK: 0.095 },
  coffee_cacao: { id: 'coffee_cacao', label: 'Coffee & Cacao Beans (≤ 48 °C)', maxTempC: 48, startMcPct: 54, safeEndMcPct: 11, dryingRateK: 0.048 },
  fruit: { id: 'fruit', label: 'Orchard Fruit / Mango / Tomato (≤ 55 °C)', maxTempC: 55, startMcPct: 82, safeEndMcPct: 15, dryingRateK: 0.068 },
};

export interface DryerParams {
  crop: CropPresetId;
  ambientDayC: number;
  ambientRhPct: number;
  peakSunHours: number;
  thermalMassKg: number;
  batchFreshKg: number;
}

export interface DryerHourPoint {
  hour: number;
  chamberTempC: number;
  ambientRhPct: number;
  cropMcPct: number;
  damperOpen: boolean;
  fanPct: number;
}

export interface DryerResult {
  points: DryerHourPoint[];
  hoursToSafeDry: number | null;
  finalMcPct: number;
  peakChamberC: number;
  dewLockHours: number;
  overTempEvents: number;
  harvestSavedKg: number;
  dailySolarWh: number;
  safeStatus: 'SAFE_DRY' | 'IN_PROGRESS' | 'MOLD_RISK';
}

export function saturationVaporPressureKpa(tempC: number): number {
  return 0.61078 * Math.exp((17.27 * tempC) / (tempC + 237.3));
}

export function computeVpdKpa(tempC: number, rhPct: number): number {
  const rh = Math.max(0, Math.min(100, rhPct));
  return Math.max(0, saturationVaporPressureKpa(tempC) * (1 - rh / 100));
}

export function simulateDryer(p: DryerParams): DryerResult {
  const preset = CROP_PRESETS[p.crop];
  const points: DryerHourPoint[] = [];
  let mc = preset.startMcPct;
  let thermalBoostC = 0;
  let hoursToSafeDry: number | null = null;
  let peakChamberC = p.ambientDayC;
  let dewLockHours = 0;
  let overTempEvents = 0;
  let fanWh = 0;

  const massCapacity = Math.max(10, p.thermalMassKg);
  const sunScale = Math.max(0.4, Math.min(1.5, p.peakSunHours / 5.5));
  const loadFactor = Math.max(0.6, Math.min(1.4, 15 / Math.max(5, p.batchFreshKg)));

  for (let h = 0; h < 48; h++) {
    const hod = h % 24;
    const sunSin = hod >= 7 && hod <= 18 ? Math.sin(((hod - 7) / 11) * Math.PI) : 0;
    const ambientC = p.ambientDayC - 5.5 * (1 - sunSin);
    const ambRh = Math.min(96, Math.max(20, p.ambientRhPct + (1 - sunSin) * 26));

    const solarGainC = sunSin * 21.0 * sunScale;
    const chargeRate = sunSin > 0.05 ? 0.42 : 0.08 + 18 / (massCapacity + 35);
    thermalBoostC += (solarGainC - thermalBoostC) * Math.min(0.85, chargeRate);

    let chamberC = ambientC + thermalBoostC;
    let damperOpen = true;
    let fanPct = 55;

    if (chamberC >= preset.maxTempC) {
      overTempEvents++;
      fanPct = 100;
      chamberC = preset.maxTempC - 0.5 + (chamberC - preset.maxTempC) * 0.25;
    } else if (ambRh >= 80 || (thermalBoostC < 2.0 && ambRh > 70)) {
      damperOpen = false;
      fanPct = 0;
      dewLockHours++;
    } else {
      fanPct = Math.round(35 + sunSin * 45);
    }

    if (damperOpen && mc > preset.safeEndMcPct * 0.85) {
      const chamberVpd = computeVpdKpa(chamberC, Math.max(15, ambRh - thermalBoostC * 1.9));
      const dMc = preset.dryingRateK * chamberVpd * (fanPct / 70) * loadFactor * (mc - preset.safeEndMcPct * 0.72) * 0.19;
      mc = Math.max(preset.safeEndMcPct * 0.82, mc - Math.max(0, dMc));
    }

    if (hoursToSafeDry === null && mc <= preset.safeEndMcPct) hoursToSafeDry = h + 1;
    peakChamberC = Math.max(peakChamberC, chamberC);
    fanWh += (fanPct / 100) * 8.4;

    points.push({ hour: h, chamberTempC: Number(chamberC.toFixed(1)), ambientRhPct: Number(ambRh.toFixed(1)), cropMcPct: Number(mc.toFixed(1)), damperOpen, fanPct });
  }

  return {
    points,
    hoursToSafeDry,
    finalMcPct: Number(mc.toFixed(1)),
    peakChamberC: Number(peakChamberC.toFixed(1)),
    dewLockHours,
    overTempEvents,
    harvestSavedKg: Number((p.batchFreshKg * 0.3).toFixed(1)),
    dailySolarWh: Number((fanWh / 2 + 12).toFixed(1)),
    safeStatus: mc <= preset.safeEndMcPct ? 'SAFE_DRY' : mc <= preset.safeEndMcPct + 5 ? 'IN_PROGRESS' : 'MOLD_RISK',
  };
}

export type NurseryStageId = 'rooting' | 'growth' | 'hardening';

export interface NurseryParams {
  stage: NurseryStageId;
  dayHighC: number;
  dayRhPct: number;
  shadeClothPct: number;
  benchAreaM2: number;
  mistPulseSec: number;
}

export interface NurseryHourPoint {
  hour: number;
  canopyC: number;
  vpdKpa: number;
  pulsesInHour: number;
}

export interface NurseryResult {
  points: NurseryHourPoint[];
  vpdTriggerKpa: number;
  peakVpdKpa: number;
  dailyPulses: number;
  dailyWaterLiters: number;
  conventionalWaterLiters: number;
  waterSavedPct: number;
  seedlingsPerCycle: number;
  fungusRisk: 'LOW' | 'MODERATE' | 'HIGH';
}

export function simulateNursery(p: NurseryParams): NurseryResult {
  const triggerMap: Record<NurseryStageId, { vpd: number; minIntervalMin: number }> = {
    rooting: { vpd: 0.55, minIntervalMin: 10 },
    growth: { vpd: 0.85, minIntervalMin: 20 },
    hardening: { vpd: 1.2, minIntervalMin: 40 },
  };
  const cfg = triggerMap[p.stage];
  const points: NurseryHourPoint[] = [];
  let peakVpdKpa = 0;
  let dailyPulses = 0;
  const shadeCoolingC = (p.shadeClothPct / 100) * 6.5;

  for (let h = 0; h < 24; h++) {
    const sunSin = h >= 7 && h <= 18 ? Math.sin(((h - 7) / 11) * Math.PI) : 0;
    const canopyC = p.dayHighC - shadeCoolingC * sunSin - (1 - sunSin) * 7.5;
    const canopyRh = Math.min(95, Math.max(25, p.dayRhPct + (1 - sunSin) * 22 + (p.shadeClothPct / 100) * 6));
    const vpd = computeVpdKpa(canopyC, canopyRh);
    let pulses = 0;
    if (sunSin > 0.08 && vpd >= cfg.vpd) {
      const maxPerHour = Math.floor(60 / cfg.minIntervalMin);
      pulses = Math.max(1, Math.round(maxPerHour * Math.min(1, 0.45 + (vpd - cfg.vpd) * 0.8)));
    }
    peakVpdKpa = Math.max(peakVpdKpa, vpd);
    dailyPulses += pulses;
    points.push({ hour: h, canopyC: Number(canopyC.toFixed(1)), vpdKpa: Number(vpd.toFixed(2)), pulsesInHour: pulses });
  }

  const dailyWaterLiters = Number((dailyPulses * p.mistPulseSec * p.benchAreaM2 * 0.0012).toFixed(1));
  const conventionalWaterLiters = Number((p.benchAreaM2 * 4.5).toFixed(1));
  const waterSavedPct = Math.max(0, Math.min(92, Math.round(((conventionalWaterLiters - dailyWaterLiters) / Math.max(0.1, conventionalWaterLiters)) * 100)));

  return {
    points,
    vpdTriggerKpa: cfg.vpd,
    peakVpdKpa: Number(peakVpdKpa.toFixed(2)),
    dailyPulses,
    dailyWaterLiters,
    conventionalWaterLiters,
    waterSavedPct,
    seedlingsPerCycle: Math.round(p.benchAreaM2 * 180),
    fungusRisk: p.dayRhPct > 86 && p.mistPulseSec > 18 ? 'HIGH' : p.dayRhPct > 80 ? 'MODERATE' : 'LOW',
  };
}

export type ThermalModeId = 'compost' | 'biochar';

export interface CompostParams {
  cnRatio: number;
  pileMassKg: number;
  moisturePct: number;
  blowerDutyPct: number;
}

export interface CompostDayPoint {
  day: number;
  coreTempC: number;
  blowerCoolingActive: boolean;
}

export interface CompostResult {
  points: CompostDayPoint[];
  pfrpHours: number;
  pfrpPassed: boolean;
  peakCoreC: number;
  finishedCompostKg: number;
  modeledCo2eAvoidedKg: number;
  status: 'OPTIMAL_THERMOPHILIC' | 'OVER_TEMP_COOLING' | 'SUB_OPTIMAL_COOL';
}

export function simulateCompost(p: CompostParams): CompostResult {
  const cnPenalty = Math.max(0.45, 1 - Math.abs(p.cnRatio - 28) * 0.028);
  const moistPenalty = Math.max(0.4, 1 - Math.abs(p.moisturePct - 55) * 0.022);
  const massFactor = Math.min(1.15, 0.72 + Math.log10(Math.max(100, p.pileMassKg)) * 0.14);
  const airFactor = p.blowerDutyPct < 8 ? 0.68 : p.blowerDutyPct > 65 ? 0.82 : 1.04;
  const peakPotentialC = 22 + 47 * cnPenalty * moistPenalty * massFactor * airFactor;

  const points: CompostDayPoint[] = [];
  let pfrpHours = 0;
  let peakCoreC = 22;

  for (let d = 0; d < 14; d++) {
    const curve = d < 3 ? (d + 1) / 3.2 : d <= 7 ? 1.0 : Math.max(0.32, 1 - (d - 7) * 0.095);
    let tempC = 22 + (peakPotentialC - 22) * curve;
    let cooling = false;
    if (tempC >= 68) {
      cooling = true;
      tempC = 66.5 + (tempC - 68) * 0.25;
    }
    if (tempC >= 55 && tempC <= 75) pfrpHours += 24;
    peakCoreC = Math.max(peakCoreC, tempC);
    points.push({ day: d + 1, coreTempC: Number(tempC.toFixed(1)), blowerCoolingActive: cooling });
  }

  return {
    points,
    pfrpHours,
    pfrpPassed: pfrpHours >= 72,
    peakCoreC: Number(peakCoreC.toFixed(1)),
    finishedCompostKg: Number((p.pileMassKg * 0.48).toFixed(0)),
    modeledCo2eAvoidedKg: Number((p.pileMassKg * 0.18).toFixed(1)),
    status: peakCoreC >= 68 ? 'OVER_TEMP_COOLING' : pfrpHours >= 72 ? 'OPTIMAL_THERMOPHILIC' : 'SUB_OPTIMAL_COOL',
  };
}

export interface BiocharParams {
  dryWoodKg: number;
  woodMoisturePct: number;
  windKmh: number;
}

export interface BiocharResult {
  peakKilnC: number;
  pyrolysisMinutes: number;
  estBiocharKg: number;
  modeledCo2eLockedKg: number;
  bandStatus: 'CLEAN_PYROLYSIS' | 'SMOKY_LOW_TEMP' | 'HIGH_ASH_WIND';
  curve: { min: number; tempC: number }[];
}

export function simulateBiochar(p: BiocharParams): BiocharResult {
  const peakKilnC = Math.max(310, Math.min(820, 585 - Math.max(0, (p.woodMoisturePct - 15) * 9.5) + Math.max(0, (p.windKmh - 12) * 8.5)));
  const yieldFrac = peakKilnC > 720 ? 0.15 : peakKilnC < 430 ? 0.18 : 0.23;
  const estBiocharKg = Number((p.dryWoodKg * yieldFrac).toFixed(1));
  const curve: { min: number; tempC: number }[] = [];
  let pyrolysisMinutes = 0;

  for (let m = 0; m <= 90; m += 5) {
    let tempC = 25;
    if (m <= 15) tempC = 25 + ((peakKilnC - 25) * m) / 15;
    else if (m <= 65) tempC = peakKilnC - Math.sin(((m - 15) / 50) * Math.PI * 2) * 18;
    else {
      const qFrac = (m - 65) / 25;
      tempC = Math.max(42, peakKilnC * Math.pow(1 - qFrac, 2.2) + 42 * qFrac);
    }
    if (tempC >= 450 && tempC <= 650) pyrolysisMinutes += 5;
    curve.push({ min: m, tempC: Number(tempC.toFixed(0)) });
  }

  return {
    peakKilnC: Number(peakKilnC.toFixed(0)),
    pyrolysisMinutes,
    estBiocharKg,
    modeledCo2eLockedKg: Number((estBiocharKg * 1.98).toFixed(1)),
    bandStatus: peakKilnC < 450 ? 'SMOKY_LOW_TEMP' : peakKilnC > 700 ? 'HIGH_ASH_WIND' : 'CLEAN_PYROLYSIS',
    curve,
  };
}

// ---------- MODULE 4: Open FluxBox Soil CO2 Respiration & Infiltration ----------

export type SoilPracticeId = 'compacted_till' | 'notill_cover' | 'food_forest';

export interface SoilFluxParams {
  practice: SoilPracticeId;
  soilTempC: number;
  soilMoisturePct: number;
  soilOrganicMatterPct: number;
  infiltrationSecFor25mm: number;
}

export interface SoilFluxResult {
  co2SlopePpmPerSec: number;
  fluxUmolM2S: number;
  infiltrationMmHr: number;
  bioActivityGrade: 'THRIVING_LIVING_SOIL' | 'RECOVERING' | 'COMPACTED_LOW_BIOLOGY';
  co2Curve: { sec: number; ppm: number }[];
}

export function simulateSoilFlux(p: SoilFluxParams): SoilFluxResult {
  const baseByPractice: Record<SoilPracticeId, number> = {
    compacted_till: 0.32,
    notill_cover: 0.78,
    food_forest: 1.18,
  };
  // Q10 temperature response (~2.0 per 10 C) & moisture optimum around 55%
  const q10Factor = Math.pow(2.0, (p.soilTempC - 20) / 10);
  const moistFactor = Math.max(0.25, 1 - Math.abs(p.soilMoisturePct - 55) * 0.016);
  const somFactor = Math.max(0.4, p.soilOrganicMatterPct / 4.0);
  const co2SlopePpmPerSec = Number((baseByPractice[p.practice] * q10Factor * moistFactor * somFactor).toFixed(2));

  // Ideal-gas chamber flux (r = 0.10 m, h = 0.12 m -> V = 0.00377 m3, A = 0.031416 m2)
  const molesAir = (101325 * 0.00377) / (8.31446 * (p.soilTempC + 273.15));
  const fluxUmolM2S = Number(((co2SlopePpmPerSec * molesAir) / 0.031416).toFixed(2));
  const infiltrationMmHr = Number(((25 / Math.max(15, p.infiltrationSecFor25mm)) * 3600).toFixed(0));

  const co2Curve: { sec: number; ppm: number }[] = [];
  for (let s = 0; s <= 120; s += 10) {
    co2Curve.push({ sec: s, ppm: Math.round(420 + co2SlopePpmPerSec * s) });
  }

  const bioActivityGrade =
    fluxUmolM2S >= 3.5 && infiltrationMmHr >= 50
      ? 'THRIVING_LIVING_SOIL'
      : fluxUmolM2S >= 1.8
        ? 'RECOVERING'
        : 'COMPACTED_LOW_BIOLOGY';

  return { co2SlopePpmPerSec, fluxUmolM2S, infiltrationMmHr, bioActivityGrade, co2Curve };
}

// ---------- MODULE 5: Silvopasture Fence-Fault, Trough & Paddock Guardian ----------

export interface SilvopastureParams {
  paddockCount: number;
  grazeDaysPerPaddock: number;
  fenceVoltageKv: number;
  troughLevelPct: number;
  saplingsProtected: number;
}

export interface SilvopastureResult {
  restDays: number;
  pastureYieldMultiplier: number;
  fenceHealthy: boolean;
  troughHealthy: boolean;
  alertActive: boolean;
  statusLabel: 'ALL_CLEAR' | 'FENCE_FAULT_ALERT' | 'LOW_WATER_ALERT' | 'CRITICAL_DUAL_ALERT';
  paddockBars: { paddock: number; recoveryPct: number; active: boolean }[];
}

export function simulateSilvopasture(p: SilvopastureParams): SilvopastureResult {
  const restDays = Math.max(0, (p.paddockCount - 1) * p.grazeDaysPerPaddock);
  // Rotational rest 30-60 days yields strong forage recovery vs continuous grazing (1.0x)
  const restScore = Math.min(1.0, restDays / 42);
  const pastureYieldMultiplier = Number((1.2 + restScore * 2.6).toFixed(1));
  const fenceHealthy = p.fenceVoltageKv >= 3.5;
  const troughHealthy = p.troughLevelPct >= 25;
  const alertActive = !fenceHealthy || !troughHealthy;

  const statusLabel =
    !fenceHealthy && !troughHealthy
      ? 'CRITICAL_DUAL_ALERT'
      : !fenceHealthy
        ? 'FENCE_FAULT_ALERT'
        : !troughHealthy
          ? 'LOW_WATER_ALERT'
          : 'ALL_CLEAR';

  const paddockBars = Array.from({ length: Math.min(12, Math.max(2, p.paddockCount)) }, (_, idx) => {
    const active = idx === 0;
    const recoveryPct = active ? 25 : Math.min(100, Math.round(((idx) / Math.max(1, p.paddockCount - 1)) * Math.min(100, (restDays / 40) * 100)));
    return { paddock: idx + 1, recoveryPct, active };
  });

  return { restDays, pastureYieldMultiplier, fenceHealthy, troughHealthy, alertActive, statusLabel, paddockBars };
}

// ---------- MODULE 6: Zero-Pesticide Solar Pheromone IPM Camera Trap ----------

export type PestSpeciesId = 'fall_armyworm' | 'fruit_fly' | 'codling_moth' | 'tuta_absoluta';

export interface PestSpec {
  id: PestSpeciesId;
  label: string;
  thresholdPerDay: number;
  baseTempC: number;
  bioControlAdvice: string;
}

export const PEST_SPECS: Record<PestSpeciesId, PestSpec> = {
  fall_armyworm: {
    id: 'fall_armyworm',
    label: 'Fall Armyworm (Maize / Sorghum)',
    thresholdPerDay: 5,
    baseTempC: 10,
    bioControlAdvice: 'Release Trichogramma wasps or apply Bacillus thuringiensis (Bt) at dusk; zero broad-spectrum sprays.',
  },
  fruit_fly: {
    id: 'fruit_fly',
    label: 'Mediterranean / Oriental Fruit Fly',
    thresholdPerDay: 4,
    baseTempC: 11,
    bioControlAdvice: 'Deploy mass-trapping protein baits + kaolin clay barrier & collect fallen fruit immediately.',
  },
  codling_moth: {
    id: 'codling_moth',
    label: 'Codling Moth (Apple / Pear Agroforestry)',
    thresholdPerDay: 5,
    baseTempC: 10,
    bioControlAdvice: 'Time Cydia pomonella granulovirus (CpGV) at 140 GDD biofix; preserve predatory lacewings.',
  },
  tuta_absoluta: {
    id: 'tuta_absoluta',
    label: 'Tomato Leafminer (Tuta absoluta)',
    thresholdPerDay: 6,
    baseTempC: 9,
    bioControlAdvice: 'Release Nesidiocoris / Macrolophus predators + dusk Bt spray; protect bumblebee pollinators.',
  },
};

export interface IpmParams {
  pest: PestSpeciesId;
  avgDailyTempC: number;
  dailyCatchCount: number;
  daysMonitored: number;
}

export interface IpmResult {
  thresholdPerDay: number;
  thresholdBreached: boolean;
  cumulativeGdd: number;
  spraysAvoidedEst: number;
  bioAdvice: string;
  series: { day: number; catches: number }[];
}

export function simulateIpmTrap(p: IpmParams): IpmResult {
  const spec = PEST_SPECS[p.pest];
  const dailyGdd = Math.max(0, p.avgDailyTempC - spec.baseTempC);
  const cumulativeGdd = Math.round(dailyGdd * p.daysMonitored);
  const thresholdBreached = p.dailyCatchCount >= spec.thresholdPerDay;

  const series = Array.from({ length: 14 }, (_, idx) => {
    const ramp = idx / 13;
    const wave = Math.sin(idx * 0.9) * 0.8;
    const catches = Math.max(0, Math.round(p.dailyCatchCount * (0.35 + 0.72 * ramp) + wave));
    return { day: idx + 1, catches };
  });

  return {
    thresholdPerDay: spec.thresholdPerDay,
    thresholdBreached,
    cumulativeGdd,
    spraysAvoidedEst: thresholdBreached ? 1 : 2,
    bioAdvice: thresholdBreached
      ? spec.bioControlAdvice
      : 'Below action threshold — HOLD all treatments so native pollinators & predatory wasps thrive!',
    series,
  };
}
