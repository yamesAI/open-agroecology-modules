import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeVpdKpa,
  simulateDryer,
  simulateNursery,
  simulateCompost,
  simulateBiochar,
  simulateSoilFlux,
  simulateSilvopasture,
  simulateIpmTrap,
} from './agroPhysics.ts';

test('Module 1 Dryer dries heirloom seeds safely and locks night dew', () => {
  const res = simulateDryer({
    crop: 'seeds',
    ambientDayC: 29,
    ambientRhPct: 58,
    peakSunHours: 6.0,
    thermalMassKg: 45,
    batchFreshKg: 12,
  });
  assert.equal(res.points.length, 48);
  assert.ok(res.dewLockHours > 0);
  assert.ok(res.peakChamberC <= 40.5);
  assert.ok(res.finalMcPct < 15);
});

test('Module 2 Nursery computes accurate Tetens VPD and saves >40% water', () => {
  const vpd = computeVpdKpa(28, 60);
  assert.ok(vpd > 1.4 && vpd < 1.6);
  const rooting = simulateNursery({ stage: 'rooting', dayHighC: 31, dayRhPct: 55, shadeClothPct: 50, benchAreaM2: 6, mistPulseSec: 10 });
  const hardening = simulateNursery({ stage: 'hardening', dayHighC: 31, dayRhPct: 55, shadeClothPct: 50, benchAreaM2: 6, mistPulseSec: 10 });
  assert.ok(rooting.dailyPulses > hardening.dailyPulses);
  assert.ok(rooting.waterSavedPct >= 40);
});

test('Module 3A Compost ASP hits >=72 h PFRP thermophilic window', () => {
  const res = simulateCompost({ cnRatio: 28, pileMassKg: 600, moisturePct: 55, blowerDutyPct: 25 });
  assert.equal(res.pfrpPassed, true);
  assert.ok(res.pfrpHours >= 72);
});

test('Module 3B Kon-Tiki Biochar enters 450-650 C band with dry wood', () => {
  const dry = simulateBiochar({ dryWoodKg: 100, woodMoisturePct: 14, windKmh: 8 });
  assert.equal(dry.bandStatus, 'CLEAN_PYROLYSIS');
  const wet = simulateBiochar({ dryWoodKg: 100, woodMoisturePct: 35, windKmh: 5 });
  assert.equal(wet.bandStatus, 'SMOKY_LOW_TEMP');
});

test('Module 4 Open FluxBox distinguishes living food-forest soil from compacted till', () => {
  const forest = simulateSoilFlux({ practice: 'food_forest', soilTempC: 23, soilMoisturePct: 55, soilOrganicMatterPct: 6.2, infiltrationSecFor25mm: 600 });
  const tilled = simulateSoilFlux({ practice: 'compacted_till', soilTempC: 23, soilMoisturePct: 30, soilOrganicMatterPct: 1.5, infiltrationSecFor25mm: 4800 });
  assert.equal(forest.bioActivityGrade, 'THRIVING_LIVING_SOIL');
  assert.equal(tilled.bioActivityGrade, 'COMPACTED_LOW_BIOLOGY');
  assert.ok(forest.fluxUmolM2S > tilled.fluxUmolM2S * 3);
  assert.ok(forest.infiltrationMmHr > tilled.infiltrationMmHr * 5);
});

test('Module 5 Silvopasture Guardian flags fence short and low water trough independently', () => {
  const ok = simulateSilvopasture({ paddockCount: 8, grazeDaysPerPaddock: 5, fenceVoltageKv: 6.4, troughLevelPct: 80, saplingsProtected: 240 });
  assert.equal(ok.statusLabel, 'ALL_CLEAR');
  assert.equal(ok.restDays, 35);
  assert.ok(ok.pastureYieldMultiplier >= 3.0);

  const shorted = simulateSilvopasture({ paddockCount: 8, grazeDaysPerPaddock: 5, fenceVoltageKv: 1.5, troughLevelPct: 80, saplingsProtected: 240 });
  assert.equal(shorted.statusLabel, 'FENCE_FAULT_ALERT');

  const dual = simulateSilvopasture({ paddockCount: 8, grazeDaysPerPaddock: 5, fenceVoltageKv: 1.5, troughLevelPct: 12, saplingsProtected: 240 });
  assert.equal(dual.statusLabel, 'CRITICAL_DUAL_ALERT');
});

test('Module 6 Zero-Pesticide IPM Trap computes GDD and triggers bio-control alert at threshold', () => {
  const calm = simulateIpmTrap({ pest: 'fall_armyworm', avgDailyTempC: 24, dailyCatchCount: 2, daysMonitored: 10 });
  assert.equal(calm.thresholdBreached, false);
  assert.equal(calm.cumulativeGdd, 140);

  const alert = simulateIpmTrap({ pest: 'fall_armyworm', avgDailyTempC: 24, dailyCatchCount: 7, daysMonitored: 10 });
  assert.equal(alert.thresholdBreached, true);
  assert.ok(alert.bioAdvice.includes('Bacillus thuringiensis'));
});
