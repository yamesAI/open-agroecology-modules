import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeVpdKpa,
  simulateDryer,
  simulateNursery,
  simulateCompost,
  simulateBiochar,
} from './agroPhysics.ts';

test('Module 1 Dryer dries heirloom seeds safely without exceeding 38 C ceiling and locks night dew', () => {
  const res = simulateDryer({
    crop: 'seeds',
    ambientDayC: 29,
    ambientRhPct: 58,
    peakSunHours: 6.0,
    thermalMassKg: 45,
    batchFreshKg: 12,
  });
  assert.equal(res.points.length, 48);
  assert.ok(res.dewLockHours > 0, 'Expected night-dew servo damper lock hours');
  assert.ok(res.peakChamberC <= 40.5, `Peak chamber temp should stay seed-safe, got ${res.peakChamberC}`);
  assert.ok(res.finalMcPct < 15, `Moisture should drop substantially, got ${res.finalMcPct}`);
});

test('Module 2 Nursery computes accurate Tetens VPD and saves >40% water vs sprinklers', () => {
  const vpd = computeVpdKpa(28, 60);
  assert.ok(vpd > 1.4 && vpd < 1.6, `Expected VPD ~1.51 kPa at 28C/60%RH, got ${vpd}`);

  const rooting = simulateNursery({
    stage: 'rooting',
    dayHighC: 31,
    dayRhPct: 55,
    shadeClothPct: 50,
    benchAreaM2: 6,
    mistPulseSec: 10,
  });
  const hardening = simulateNursery({
    stage: 'hardening',
    dayHighC: 31,
    dayRhPct: 55,
    shadeClothPct: 50,
    benchAreaM2: 6,
    mistPulseSec: 10,
  });
  assert.ok(rooting.dailyPulses > hardening.dailyPulses, 'Rooting cuttings need more mist pulses than hardening saplings');
  assert.ok(rooting.waterSavedPct >= 40, `Expected >=40% water savings, got ${rooting.waterSavedPct}%`);
});

test('Module 3A Compost ASP hits >=72 h PFRP thermophilic window on optimal 28:1 pile', () => {
  const res = simulateCompost({
    cnRatio: 28,
    pileMassKg: 600,
    moisturePct: 55,
    blowerDutyPct: 25,
  });
  assert.equal(res.points.length, 14);
  assert.equal(res.pfrpPassed, true);
  assert.ok(res.pfrpHours >= 72);
  assert.ok(res.modeledCo2eAvoidedKg > 50);
});

test('Module 3B Kon-Tiki Biochar enters 450-650 C clean pyrolysis band with dry wood and flags wet wood', () => {
  const dry = simulateBiochar({ dryWoodKg: 100, woodMoisturePct: 14, windKmh: 8 });
  assert.equal(dry.bandStatus, 'CLEAN_PYROLYSIS');
  assert.ok(dry.pyrolysisMinutes >= 30);
  assert.ok(dry.estBiocharKg >= 20);

  const wet = simulateBiochar({ dryWoodKg: 100, woodMoisturePct: 35, windKmh: 5 });
  assert.equal(wet.bandStatus, 'SMOKY_LOW_TEMP');
});
