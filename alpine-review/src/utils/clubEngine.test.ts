import test from 'node:test';
import assert from 'node:assert/strict';
import { GOLF_HOLES } from '../data/holes';
import { analyzeSmartClubRecommendation } from './clubEngine';

test('Smart Club Engine adjusts club for headwind vs tailwind relative to shot bearing', () => {
  const hole3 = GOLF_HOLES.find((h) => h.holeNumber === 3)!; // Par 3 ~175y
  const bearing = 180; // Use direct pin shot
  const calm = analyzeSmartClubRecommendation({
    fromPos: hole3.teeBox,
    toPos: hole3.pinPosition,
    hole: hole3,
    wind: { speedMph: 0, directionDegrees: 0, label: 'Calm' },
    lie: 'tee',
  });

  // Compute exact shot bearing so we can feed pure headwind vs tailwind
  const headwind = analyzeSmartClubRecommendation({
    fromPos: hole3.teeBox,
    toPos: hole3.pinPosition,
    hole: hole3,
    wind: { speedMph: 24, directionDegrees: calm.shotBearingDeg, label: 'Headwind' },
    lie: 'tee',
  });

  const tailwind = analyzeSmartClubRecommendation({
    fromPos: hole3.teeBox,
    toPos: hole3.pinPosition,
    hole: hole3,
    wind: { speedMph: 24, directionDegrees: (calm.shotBearingDeg + 180) % 360, label: 'Tailwind' },
    lie: 'tee',
  });

  assert.ok(headwind.windDistanceAdjustmentYards > 10);
  assert.ok(tailwind.windDistanceAdjustmentYards < -10);
  assert.ok(headwind.effectivePlaysLikeYards > calm.effectivePlaysLikeYards);
  assert.ok(tailwind.effectivePlaysLikeYards < calm.effectivePlaysLikeYards);
  assert.ok(
    headwind.recommendedClub.typicalCarryYards > tailwind.recommendedClub.typicalCarryYards,
    `Expected headwind club (${headwind.recommendedClub.name}) > tailwind club (${tailwind.recommendedClub.name})`
  );
  assert.ok(bearing > 0);
});

test('Smart Club Engine applies 30% bunker penalty and avoids Driver/3-Wood from bunker or rough', () => {
  const hole1 = GOLF_HOLES[0];
  const midpoint = hole1.fairwayWaypoints[0]?.position || hole1.defaultCenter;

  const fairwayRec = analyzeSmartClubRecommendation({
    fromPos: midpoint,
    toPos: hole1.pinPosition,
    hole: hole1,
    wind: { speedMph: 4, directionDegrees: 90, label: 'Calm' },
    lie: 'fairway',
  });

  const bunkerRec = analyzeSmartClubRecommendation({
    fromPos: midpoint,
    toPos: hole1.pinPosition,
    hole: hole1,
    wind: { speedMph: 4, directionDegrees: 90, label: 'Calm' },
    lie: 'bunker',
  });

  const roughRec = analyzeSmartClubRecommendation({
    fromPos: midpoint,
    toPos: hole1.pinPosition,
    hole: hole1,
    wind: { speedMph: 4, directionDegrees: 90, label: 'Calm' },
    lie: 'rough',
  });

  assert.equal(bunkerRec.liePenaltyPercent, 30);
  assert.equal(roughRec.liePenaltyPercent, 8);
  assert.ok(bunkerRec.effectivePlaysLikeYards > roughRec.effectivePlaysLikeYards);
  assert.ok(roughRec.effectivePlaysLikeYards > fairwayRec.effectivePlaysLikeYards);
  assert.notEqual(bunkerRec.recommendedClub.id, 'driver');
  assert.notEqual(bunkerRec.recommendedClub.id, '3wood');
  assert.notEqual(roughRec.recommendedClub.id, 'driver');
});

test('Smart Club Engine locks to Tour Blade Putter when ball lie is on the green', () => {
  const hole18 = GOLF_HOLES[17];
  const greenRec = analyzeSmartClubRecommendation({
    fromPos: hole18.fairwayWaypoints[0]?.position || hole18.teeBox,
    toPos: hole18.pinPosition,
    hole: hole18,
    wind: { speedMph: 25, directionDegrees: 90, label: 'Squall' },
    lie: 'green',
    stimpmeter: 12.0,
  });

  assert.equal(greenRec.recommendedClub.category, 'putter');
  assert.equal(greenRec.windDistanceAdjustmentYards, 0);
});

test('Smart Club Engine computes directional crosswind lateral aim offset', () => {
  const hole3 = GOLF_HOLES[2];
  const base = analyzeSmartClubRecommendation({
    fromPos: hole3.teeBox,
    toPos: hole3.pinPosition,
    hole: hole3,
    wind: { speedMph: 0, directionDegrees: 0, label: 'Calm' },
    lie: 'tee',
  });

  // Crosswind pushing from left (+90 deg offset) -> wind pushes ball right -> aim negative (Left)
  const crossFromLeft = analyzeSmartClubRecommendation({
    fromPos: hole3.teeBox,
    toPos: hole3.pinPosition,
    hole: hole3,
    wind: { speedMph: 20, directionDegrees: (base.shotBearingDeg + 270) % 360, label: 'Left Crosswind' },
    lie: 'tee',
  });

  assert.ok(crossFromLeft.lateralAimOffsetYards !== 0);
  assert.match(crossFromLeft.aimAdvice, /Aim \d+ yds (Left|Right)/);
});
