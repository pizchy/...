import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeSunLightingState,
  formatMinutesToClock,
  azimuthToCardinal,
} from './atmosphere';

test('Sun angles and shadow vectors transition realistically from morning to noon to golden hour', () => {
  const morning = computeSunLightingState({
    timeOfDayMinutes: 390, // 06:30 Dawn
    fogEnabled: false,
    rainEnabled: false,
  });

  const noon = computeSunLightingState({
    timeOfDayMinutes: 740, // 12:20 Solar Noon
    fogEnabled: false,
    rainEnabled: false,
  });

  const golden = computeSunLightingState({
    timeOfDayMinutes: 1035, // 17:15 Golden Hour
    fogEnabled: false,
    rainEnabled: false,
  });

  assert.equal(formatMinutesToClock(390), '06:30');
  // Morning sun rises in the East (~78-95 deg) casting shadows toward the West (~260 deg)
  assert.ok(morning.sunAzimuthDeg < 110);
  assert.ok(morning.shadowAzimuthDeg > 230);
  assert.equal(morning.shadowAzimuthDeg, (morning.sunAzimuthDeg + 180) % 360);

  // Solar noon has highest sun altitude and shortest shadows
  assert.ok(noon.solarAltitudeDeg > 65);
  assert.ok(noon.shadowLengthFactor < 0.6);
  assert.ok(morning.shadowLengthFactor > noon.shadowLengthFactor * 2);
  assert.ok(golden.shadowLengthFactor > noon.shadowLengthFactor * 2);

  // Golden hour sun is in the West casting shadows toward the East
  assert.ok(golden.sunAzimuthDeg > 240);
  assert.equal(golden.phase, 'Golden Hour');
  assert.equal(azimuthToCardinal(90), 'E');
});

test('Atmospheric fog and rain toggles affect density, intensity, and soften harsh shadows', () => {
  const clear = computeSunLightingState({
    timeOfDayMinutes: 510,
    fogEnabled: false,
    rainEnabled: false,
  });

  const foggy = computeSunLightingState({
    timeOfDayMinutes: 420,
    fogEnabled: true,
    rainEnabled: false,
  });

  const rainy = computeSunLightingState({
    timeOfDayMinutes: 750,
    fogEnabled: false,
    rainEnabled: true,
  });

  assert.equal(clear.fogDensity, 0);
  assert.equal(clear.rainIntensity, 0);
  assert.ok(foggy.fogDensity > 0.5);
  assert.ok(rainy.rainIntensity > 0.5);
  assert.ok(rainy.ambientBrightness < clear.ambientBrightness);
  assert.ok(rainy.shadowOpacity < clear.shadowOpacity);
});
