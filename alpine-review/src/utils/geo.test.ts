import test from 'node:test';
import assert from 'node:assert/strict';
import { GOLF_HOLES } from '../data/holes';
import {
  calculateDistanceYards,
  calculateBearing,
  decodePolyline,
  isPositionOnGreen,
  isPositionOutOfBounds,
  isPositionInSandTrap,
  simulatePracticeShot,
  getDetailedClubAdvice,
} from './geo';

test('GOLF_HOLES contains all 18 holes of Alpine Golf Club (Par 72) with valid Pathum Thani coordinates', () => {
  assert.equal(GOLF_HOLES.length, 18);
  const totalPar = GOLF_HOLES.reduce((sum, h) => sum + h.par, 0);
  assert.equal(totalPar, 72);

  for (let i = 0; i < 18; i++) {
    const hole = GOLF_HOLES[i];
    assert.equal(hole.holeNumber, i + 1);
    assert.equal(hole.courseName, 'Alpine Golf Club');
    // Verify coordinates fall within Alpine Golf Club, Pathum Thani bounds
    assert.ok(hole.teeBox.lat >= 14.10 && hole.teeBox.lat <= 14.12);
    assert.ok(hole.teeBox.lng >= 100.705 && hole.teeBox.lng <= 100.725);
    assert.ok(hole.pinPosition.lat >= 14.10 && hole.pinPosition.lat <= 14.12);
    assert.ok(hole.pinPosition.lng >= 100.705 && hole.pinPosition.lng <= 100.725);
    // Verify every hole has a valid green polygon and pin is inside/on green
    assert.ok(hole.polylines && hole.polylines.length > 0);
    const decodedGreen = decodePolyline(hole.polylines[0].encoded);
    assert.ok(decodedGreen.length >= 3, `Hole ${hole.holeNumber} green must decode >= 3 points`);
    assert.equal(isPositionOnGreen(hole.pinPosition, hole), true, `Hole ${hole.holeNumber} pin should be on green`);
  }
});

test('Dogleg holes (Hole 4, Hole 7, Hole 14) allow aiming at fairway dogleg waypoint without false OB', () => {
  for (const holeNum of [4, 7, 14]) {
    const hole = GOLF_HOLES.find((h) => h.holeNumber === holeNum)!;
    assert.ok(hole.fairwayWaypoints && hole.fairwayWaypoints.length > 0);
    const layup = hole.fairwayWaypoints[0].position;
    const ob = isPositionOutOfBounds(layup, hole);
    assert.equal(ob.isOB, false, `Hole ${holeNum} layup should not trigger OB: ${ob.reason}`);
  }
});

test('Alpine #18 guarding pond and greenside bunkers detect water penalty and sand trap accurately', () => {
  const hole18 = GOLF_HOLES.find((h) => h.holeNumber === 18)!;
  const water = hole18.hazards.find((h) => h.type === 'water')!;
  const bunker = hole18.hazards.find((h) => h.type === 'bunker')!;

  assert.ok(water.polyline);
  const obResult = isPositionOutOfBounds(water.position, hole18);
  assert.equal(obResult.isOB, true);

  assert.ok(bunker.polyline);
  const trapResult = isPositionInSandTrap(bunker.position, hole18);
  assert.equal(trapResult.inBunker, true);
});

test('simulatePracticeShot simulates calm pin-seeking shot on Alpine Hole 3 (Par 3)', () => {
  const hole3 = GOLF_HOLES.find((h) => h.holeNumber === 3)!;
  const calmWind = { speedMph: 0, directionDegrees: 210, label: 'Calm' };

  const goodShot = simulatePracticeShot(
    hole3.teeBox,
    hole3.pinPosition,
    100,
    'straight',
    hole3,
    calmWind,
    1,
    'tee'
  );
  assert.ok(goodShot.lie === 'green' || goodShot.lie === 'holed' || goodShot.lie === 'fairway');
  assert.equal(goodShot.penalty, false);
  assert.ok(calculateDistanceYards(hole3.teeBox, hole3.pinPosition) > 150);
  assert.ok(calculateBearing(hole3.teeBox, hole3.pinPosition) > 0);
});

import {
  computePinPositionForZone,
  computeGreenFrontCenterBackYards,
  computeNearestHazardsYards,
  calculateBookingQuote,
  computeCourseScorecardTotals,
} from './courseOps';

test('getDetailedClubAdvice returns Thailand-appropriate caddie notes', () => {
  const calm = getDetailedClubAdvice(165, 165, { speedMph: 2, directionDegrees: 210, label: 'Calm' });
  const squall = getDetailedClubAdvice(165, 190, { speedMph: 28, directionDegrees: 210, label: 'Monsoon' });
  assert.doesNotMatch(calm.caddieNote, /Pebble|Carmel|106|Pacific/i);
  assert.doesNotMatch(squall.caddieNote, /U\.S\. Open|Tom Kite|Carmel|Pacific/i);
});

test('computePinPositionForZone keeps Front, Center, and Back pins inside each Alpine green polygon', () => {
  const hole7 = GOLF_HOLES.find((h) => h.holeNumber === 7)!;
  const frontPin = computePinPositionForZone(hole7, 'front');
  const centerPin = computePinPositionForZone(hole7, 'center');
  const backPin = computePinPositionForZone(hole7, 'back');

  assert.equal(isPositionOnGreen(frontPin, hole7), true);
  assert.equal(isPositionOnGreen(centerPin, hole7), true);
  assert.equal(isPositionOnGreen(backPin, hole7), true);

  const frontYds = calculateDistanceYards(hole7.teeBox, frontPin);
  const centerYds = calculateDistanceYards(hole7.teeBox, centerPin);
  const backYds = calculateDistanceYards(hole7.teeBox, backPin);
  assert.ok(frontYds <= centerYds);
  assert.ok(centerYds <= backYds);
});

test('computeGreenFrontCenterBackYards and computeNearestHazardsYards return ordered yardages', () => {
  const hole18 = GOLF_HOLES.find((h) => h.holeNumber === 18)!;
  const fcb = computeGreenFrontCenterBackYards(hole18.teeBox, hole18);
  assert.ok(fcb.front > 0);
  assert.ok(fcb.front <= fcb.center);
  assert.ok(fcb.center <= fcb.back);

  const hazards = computeNearestHazardsYards(hole18.teeBox, hole18);
  assert.ok(hazards.nearestWaterYards !== null && hazards.nearestWaterYards > 0);
  assert.ok(hazards.nearestBunkerYards !== null && hazards.nearestBunkerYards > 0);
});

test('calculateBookingQuote and computeCourseScorecardTotals match Alpine Golf Club rates & Par 72 layout', () => {
  const weekday4 = calculateBookingQuote(4, false, true);
  assert.equal(weekday4.greenFeesTotal, 16800);
  assert.equal(weekday4.caddieCartTotal, 5000);
  assert.equal(weekday4.totalThb, 21800);

  const weekend2NoCart = calculateBookingQuote(2, true, false);
  assert.equal(weekend2NoCart.greenFeesTotal, 11000);
  assert.equal(weekend2NoCart.caddieCartTotal, 900);
  assert.equal(weekend2NoCart.totalThb, 11900);

  const totals = computeCourseScorecardTotals(GOLF_HOLES);
  assert.equal(totals.outPar, 36);
  assert.equal(totals.inPar, 36);
  assert.equal(totals.totalPar, 72);
  assert.equal(totals.outYards, 3606);
  assert.equal(totals.inYards, 3494);
  assert.equal(totals.totalYards, 7100);
});

