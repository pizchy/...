import { GolfHole, LatLngLiteral } from '../types/golf';
import {
  calculateBearing,
  calculateDistanceYards,
  computeDestinationPoint,
  decodePolyline,
  isPositionOnGreen,
} from './geo';

export type PinZone = 'front' | 'center' | 'back';

export interface CourseOperationsState {
  pinZonesByHole: Record<string, PinZone>;
  stimpmeter: number;
  courseStatus: 'Open for Play' | 'Tournament Pace' | 'Cart Path Only';
  lastPublishedAt: string | null;
}

export interface BookingQuote {
  players: number;
  greenFeePerPlayer: number;
  caddieAndCartPerPlayer: number;
  greenFeesTotal: number;
  caddieCartTotal: number;
  totalThb: number;
}

/**
 * Computes the live pin coordinate for Front / Center (B2) / Back placement,
 * verifying the shifted pin stays strictly inside the hole's putting green.
 */
export function computePinPositionForZone(hole: GolfHole, zone: PinZone): LatLngLiteral {
  if (zone === 'center') {
    return hole.pinPosition;
  }

  const holeBearing = calculateBearing(hole.teeBox, hole.pinPosition);
  const moveBearing = zone === 'back' ? holeBearing : (holeBearing + 180) % 360;
  const maxStep = Math.max(4, Math.min(9, Math.round((hole.greenDimensions?.depthYards || 24) * 0.28)));

  for (let step = maxStep; step >= 2; step -= 1) {
    const candidate = computeDestinationPoint(hole.pinPosition, step, moveBearing);
    if (isPositionOnGreen(candidate, hole)) {
      return candidate;
    }
  }

  return hole.pinPosition;
}

/**
 * Computes Front / Center / Back green yardages relative to a given ball/tee position.
 * Uses the hole's decoded green polygon boundary when available.
 */
export function computeGreenFrontCenterBackYards(
  fromPos: LatLngLiteral,
  hole: GolfHole
): { front: number; center: number; back: number } {
  const center = calculateDistanceYards(fromPos, hole.pinPosition);
  const bearing = calculateBearing(fromPos, hole.pinPosition);
  const bearingRad = (bearing * Math.PI) / 180;

  const greenPoly = hole.polylines?.find(
    (p) => p.id.includes('green') || p.name?.toLowerCase().includes('green')
  );

  if (greenPoly?.encoded) {
    const pts = decodePolyline(greenPoly.encoded);
    if (pts.length >= 3) {
      let minProj = Infinity;
      let maxProj = -Infinity;
      const cosLat = Math.cos((fromPos.lat * Math.PI) / 180);

      for (const pt of pts) {
        const dNorthMeters = (pt.lat - fromPos.lat) * 111320;
        const dEastMeters = (pt.lng - fromPos.lng) * 111320 * cosLat;
        const alongMeters =
          dNorthMeters * Math.cos(bearingRad) + dEastMeters * Math.sin(bearingRad);
        const alongYards = alongMeters * 1.09361;
        if (alongYards < minProj) minProj = alongYards;
        if (alongYards > maxProj) maxProj = alongYards;
      }

      if (isFinite(minProj) && isFinite(maxProj) && maxProj > minProj) {
        const front = Math.max(1, Math.round(minProj));
        const back = Math.max(front + 6, Math.round(maxProj));
        return {
          front,
          center: Math.max(front + 2, Math.min(back - 2, center)),
          back,
        };
      }
    }
  }

  const halfDepth = Math.max(8, Math.round((hole.greenDimensions?.depthYards || 24) / 2));
  return {
    front: Math.max(1, center - halfDepth),
    center,
    back: center + halfDepth,
  };
}

/**
 * Computes yardage from a reference position to the closest bunker and water hazard on the hole.
 */
export function computeNearestHazardsYards(
  fromPos: LatLngLiteral,
  hole: GolfHole
): { nearestWaterYards: number | null; nearestBunkerYards: number | null; toGreenYards: number } {
  const toGreenYards = calculateDistanceYards(fromPos, hole.pinPosition);
  let nearestWaterYards: number | null = null;
  let nearestBunkerYards: number | null = null;

  for (const hazard of hole.hazards) {
    const dist = calculateDistanceYards(fromPos, hazard.position);
    if (hazard.type === 'water' || hazard.type === 'ocean') {
      if (nearestWaterYards === null || dist < nearestWaterYards) {
        nearestWaterYards = dist;
      }
    } else if (hazard.type === 'bunker') {
      if (nearestBunkerYards === null || dist < nearestBunkerYards) {
        nearestBunkerYards = dist;
      }
    }
  }

  return { nearestWaterYards, nearestBunkerYards, toGreenYards };
}

/**
 * Calculates Alpine Golf Club Bangkok THB tee time booking fees.
 */
export function calculateBookingQuote(
  players: number,
  isWeekend: boolean,
  includeCart: boolean = true
): BookingQuote {
  const clampedPlayers = Math.max(1, Math.min(4, Math.round(players)));
  const greenFeePerPlayer = isWeekend ? 5500 : 4200;
  const caddieFee = 450;
  const cartFee = includeCart ? 800 : 0;
  const caddieAndCartPerPlayer = caddieFee + cartFee;
  const greenFeesTotal = greenFeePerPlayer * clampedPlayers;
  const caddieCartTotal = caddieAndCartPerPlayer * clampedPlayers;

  return {
    players: clampedPlayers,
    greenFeePerPlayer,
    caddieAndCartPerPlayer,
    greenFeesTotal,
    caddieCartTotal,
    totalThb: greenFeesTotal + caddieCartTotal,
  };
}

/**
 * Computes Front 9, Back 9, and 18-hole par & yardage totals directly from course holes.
 */
export function computeCourseScorecardTotals(holes: GolfHole[]): {
  outPar: number;
  inPar: number;
  totalPar: number;
  outYards: number;
  inYards: number;
  totalYards: number;
} {
  let outPar = 0;
  let inPar = 0;
  let outYards = 0;
  let inYards = 0;

  for (const h of holes) {
    if (h.holeNumber <= 9) {
      outPar += h.par;
      outYards += h.yardage;
    } else {
      inPar += h.par;
      inYards += h.yardage;
    }
  }

  return {
    outPar,
    inPar,
    totalPar: outPar + inPar,
    outYards,
    inYards,
    totalYards: outYards + inYards,
  };
}
