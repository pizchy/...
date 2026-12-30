import { Club, GolfHole, LatLngLiteral, WindCondition } from '../types/golf';
import {
  DEFAULT_CLUBS,
  calculateBearing,
  calculateDistanceYards,
  getElevationAtDistance,
} from './geo';

export type BallLie = 'tee' | 'fairway' | 'rough' | 'bunker' | 'green' | 'out_of_bounds';

export interface SmartClubInput {
  fromPos: LatLngLiteral;
  toPos: LatLngLiteral;
  hole: GolfHole;
  wind: WindCondition;
  lie: BallLie;
  stimpmeter?: number;
}

export interface SmartClubAnalysis {
  recommendedClub: Club;
  alternativeClub?: Club;
  remainingYards: number;
  remainingFeet: number;
  shotBearingDeg: number;
  elevationDiffFeet: number;
  elevationDiffYards: number;
  elevationAdjustmentYards: number;
  headwindMph: number;
  crosswindMph: number;
  windDistanceAdjustmentYards: number;
  lateralAimOffsetYards: number;
  liePenaltyPercent: number;
  lieAdjustmentYards: number;
  effectivePlaysLikeYards: number;
  recommendedPowerPercent: number;
  swingTechnique: string;
  aimAdvice: string;
  caddieReasoning: string;
  confidenceScore: number;
}

const LIE_PENALTY_FACTOR: Record<BallLie, number> = {
  tee: 1.0,
  fairway: 1.0,
  rough: 0.92,
  bunker: 0.7,
  green: 1.0,
  out_of_bounds: 0.92,
};

function getEligibleClubsForLie(lie: BallLie, remainingYards: number): Club[] {
  if (lie === 'green') {
    return DEFAULT_CLUBS.filter((c) => c.category === 'putter');
  }

  if (lie === 'bunker') {
    // Greenside sand trap splash vs fairway bunker escape
    if (remainingYards <= 45) {
      return DEFAULT_CLUBS.filter((c) => ['lw', 'sw', 'gw', 'pitch'].includes(c.id));
    }
    return DEFAULT_CLUBS.filter(
      (c) =>
        c.category !== 'putter' &&
        c.id !== 'driver' &&
        c.id !== '3wood' &&
        c.id !== 'chip'
    );
  }

  if (lie === 'rough' || lie === 'out_of_bounds') {
    return DEFAULT_CLUBS.filter(
      (c) => c.category !== 'putter' && c.id !== 'driver' && c.id !== '3wood'
    );
  }

  if (lie === 'fairway') {
    if (remainingYards <= 12) {
      return DEFAULT_CLUBS.filter((c) => ['putter', 'chip', 'pitch'].includes(c.id));
    }
    return DEFAULT_CLUBS.filter((c) => c.category !== 'putter' && c.id !== 'driver');
  }

  // Tee box
  if (remainingYards < 215) {
    return DEFAULT_CLUBS.filter((c) => c.category !== 'putter' && c.id !== 'driver');
  }
  return DEFAULT_CLUBS.filter((c) => c.category !== 'putter');
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

/**
 * Smart Club Recommendation Engine:
 * Analyzes remaining distance, elevation gradient along the hole,
 * directional wind vector (headwind/tailwind + crosswind aim offset),
 * and current lie mechanics to select the optimal club and swing power.
 */
export function analyzeSmartClubRecommendation(input: SmartClubInput): SmartClubAnalysis {
  const { fromPos, toPos, hole, wind, lie, stimpmeter = 10.5 } = input;
  const remainingYards = Math.max(1, calculateDistanceYards(fromPos, toPos));
  const remainingFeet = Math.max(3, Math.round(remainingYards * 3));
  const shotBearingDeg = Math.round(calculateBearing(fromPos, toPos));

  // Elevation delta along hole corridor
  const startDistFromTee = calculateDistanceYards(hole.teeBox, fromPos);
  const endDistFromTee = calculateDistanceYards(hole.teeBox, toPos);
  const startElev = getElevationAtDistance(hole, startDistFromTee).elevationFeet;
  const endElev = getElevationAtDistance(hole, endDistFromTee).elevationFeet;
  const elevationDiffFeet = Number((endElev - startElev).toFixed(1));
  const elevationDiffYards = Number((elevationDiffFeet / 3).toFixed(1));

  // Putt on the green bypasses aerodynamic wind calculations
  if (lie === 'green') {
    const putter = DEFAULT_CLUBS.find((c) => c.category === 'putter') || DEFAULT_CLUBS[DEFAULT_CLUBS.length - 1];
    const stimpAdjustment = stimpmeter >= 11.5 ? -1 : stimpmeter <= 9.5 ? 1 : 0;
    const elevPuttEffect = Math.round(elevationDiffYards * 0.6);
    const effectivePutYards = Math.max(1, remainingYards + elevPuttEffect + stimpAdjustment);
    const speedCue =
      stimpmeter >= 11.5
        ? 'Fast tournament greens — keep stroke smooth and guard against downhill roll.'
        : 'True rolling Bermuda surface — trust the fall-line break.';

    return {
      recommendedClub: putter,
      remainingYards,
      remainingFeet,
      shotBearingDeg,
      elevationDiffFeet,
      elevationDiffYards,
      elevationAdjustmentYards: elevPuttEffect,
      headwindMph: 0,
      crosswindMph: 0,
      windDistanceAdjustmentYards: 0,
      lateralAimOffsetYards: 0,
      liePenaltyPercent: 0,
      lieAdjustmentYards: 0,
      effectivePlaysLikeYards: effectivePutYards,
      recommendedPowerPercent: clamp(Math.round((effectivePutYards / remainingYards) * 100), 65, 115),
      swingTechnique: remainingFeet <= 8 ? 'Firm Center-Cup Putt' : 'Lag Speed Control Putt',
      aimAdvice: `${remainingFeet} ft putt · Stimp ${stimpmeter.toFixed(1)}`,
      caddieReasoning: speedCue,
      confidenceScore: 98,
    };
  }

  // Elevation plays-like adjustment: uphill adds ~0.95y/yd, downhill subtracts ~0.85y/yd
  const elevMultiplier = elevationDiffYards >= 0 ? 0.95 : 0.85;
  const elevationAdjustmentYards = Math.round(elevationDiffYards * elevMultiplier);

  // Directional wind physics relative to shot bearing
  let headwindMph = 0;
  let crosswindMph = 0;
  let windDistanceAdjustmentYards = 0;
  let lateralAimOffsetYards = 0;

  if (wind && wind.speedMph > 0 && remainingYards > 12) {
    const angleDiffRad = ((shotBearingDeg - wind.directionDegrees) * Math.PI) / 180;
    headwindMph = Number((Math.cos(angleDiffRad) * wind.speedMph).toFixed(1));
    crosswindMph = Number((Math.sin(angleDiffRad) * wind.speedMph).toFixed(1));

    // Headwind requires more distance (~0.9% per mph), tailwind requires slightly less (~0.7% per mph)
    const windFactor = headwindMph >= 0 ? 0.009 : 0.007;
    windDistanceAdjustmentYards = Math.round(headwindMph * windFactor * remainingYards);

    // Crosswind pushes ball right when crosswindMph > 0, so aim left (negative offset)
    const lateralDrift = crosswindMph * 0.45 * (remainingYards / 100);
    lateralAimOffsetYards = -Math.round(lateralDrift);
  }

  const aeroAdjustedYards = Math.max(
    4,
    remainingYards + elevationAdjustmentYards + windDistanceAdjustmentYards
  );

  // Current lie power / carry factor
  const lieFactor = LIE_PENALTY_FACTOR[lie] ?? 1.0;
  const liePenaltyPercent = Math.round((1 - lieFactor) * 100);
  const requiredRawClubCarry = Math.max(4, Math.round(aeroAdjustedYards / lieFactor));
  const lieAdjustmentYards = requiredRawClubCarry - aeroAdjustedYards;
  const effectivePlaysLikeYards = requiredRawClubCarry;

  const eligibleClubs = getEligibleClubsForLie(lie, remainingYards);

  // Pick club whose typical carry best matches requiredRawClubCarry
  let bestClub = eligibleClubs[0] || DEFAULT_CLUBS[0];
  let secondClub: Club | undefined;
  let minDiff = Infinity;
  let secondDiff = Infinity;

  for (const club of eligibleClubs) {
    const diff = Math.abs(club.typicalCarryYards - requiredRawClubCarry);
    if (diff < minDiff) {
      secondDiff = minDiff;
      secondClub = bestClub;
      minDiff = diff;
      bestClub = club;
    } else if (diff < secondDiff) {
      secondDiff = diff;
      secondClub = club;
    }
  }

  const rawPower = Math.round((requiredRawClubCarry / Math.max(1, bestClub.typicalCarryYards)) * 100);
  const recommendedPowerPercent = clamp(rawPower, 60, 110);

  // Build swing technique and tactical aim guidance
  let swingTechnique = 'Full Controlled Swing';
  if (lie === 'bunker') {
    swingTechnique =
      remainingYards <= 45
        ? 'Open-Face Sand Splash (Hit 2" Behind Ball)'
        : 'Clean Pick / Firm Fairway Bunker Escape';
  } else if (headwindMph >= 15) {
    swingTechnique = 'Low Piercing Knockdown (3/4 Finish)';
  } else if (lie === 'rough') {
    swingTechnique = 'Steep Angle / Crisp Strike Through Bermuda Rough';
  } else if (recommendedPowerPercent <= 88) {
    swingTechnique = `Smooth ${recommendedPowerPercent}% Tempo Swing`;
  } else if (recommendedPowerPercent >= 105) {
    swingTechnique = 'Committed Full Turn (+Flighted Extension)';
  }

  const windDirCue =
    Math.abs(lateralAimOffsetYards) >= 2
      ? `Aim ${Math.abs(lateralAimOffsetYards)} yds ${lateralAimOffsetYards < 0 ? 'Left' : 'Right'} into crosswind`
      : Math.abs(headwindMph) >= 6
        ? headwindMph > 0
          ? `Plays +${Math.abs(windDistanceAdjustmentYards)}y into ${Math.round(headwindMph)} mph headwind`
          : `Plays -${Math.abs(windDistanceAdjustmentYards)}y with ${Math.round(Math.abs(headwindMph))} mph tailwind`
        : 'Negligible crosswind drift — aim straight at target line';

  const elevCue =
    Math.abs(elevationAdjustmentYards) >= 2
      ? elevationAdjustmentYards > 0
        ? `uphill (+${elevationAdjustmentYards}y)`
        : `downhill (${elevationAdjustmentYards}y)`
      : 'level elevation';

  const lieCue =
    lie === 'bunker'
      ? `heavy bunker sand subtracts ~30% carry (+${lieAdjustmentYards}y club compensation)`
      : lie === 'rough'
        ? `dense Bermuda rough reduces spin & carry by 8% (+${lieAdjustmentYards}y)`
        : lie === 'tee'
          ? 'perfect tee height for optimal launch'
          : 'clean fairway turf contact';

  const caddieReasoning = `At ${remainingYards} yds with ${elevCue} and ${lieCue}, play ${bestClub.name} at ${recommendedPowerPercent}% power (plays like ${effectivePlaysLikeYards} yds).`;

  const fitGapRatio = Math.min(1, minDiff / Math.max(25, bestClub.typicalCarryYards));
  const confidenceScore = clamp(Math.round(98 - fitGapRatio * 30), 74, 99);

  return {
    recommendedClub: bestClub,
    alternativeClub: secondClub && secondClub.id !== bestClub.id ? secondClub : undefined,
    remainingYards,
    remainingFeet,
    shotBearingDeg,
    elevationDiffFeet,
    elevationDiffYards,
    elevationAdjustmentYards,
    headwindMph,
    crosswindMph,
    windDistanceAdjustmentYards,
    lateralAimOffsetYards,
    liePenaltyPercent,
    lieAdjustmentYards,
    effectivePlaysLikeYards,
    recommendedPowerPercent,
    swingTechnique,
    aimAdvice: windDirCue,
    caddieReasoning,
    confidenceScore,
  };
}
