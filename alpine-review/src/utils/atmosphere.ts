export interface CourseWeatherState {
  /** Minutes since midnight in Bangkok local time (345 = 05:45 Dawn, 1140 = 19:00 Dusk) */
  timeOfDayMinutes: number;
  fogEnabled: boolean;
  rainEnabled: boolean;
}

export type LightingPhase =
  | 'Dawn'
  | 'Morning Mist'
  | 'Clear Morning'
  | 'Solar Noon'
  | 'Afternoon Light'
  | 'Golden Hour'
  | 'Dusk';

export interface SunLightingState {
  timeOfDayMinutes: number;
  formattedTime: string;
  phase: LightingPhase;
  /** Sun elevation above horizon in degrees (2..78) */
  solarAltitudeDeg: number;
  /** Compass bearing of the sun in degrees (0=N, 90=E, 180=S, 270=W) */
  sunAzimuthDeg: number;
  /** Compass bearing shadows are cast toward (opposite sun) */
  shadowAzimuthDeg: number;
  /** Normalized shadow length multiplier (0.28 at noon to 4.2 at dawn/dusk) */
  shadowLengthFactor: number;
  /** Shadow opacity (0.18 overcast rain/dawn up to 0.52 clear sun) */
  shadowOpacity: number;
  /** Overall ambient brightness factor (0.35 dusk .. 1.0 midday) */
  ambientBrightness: number;
  /** Warm directional sun hex color */
  sunColorHex: string;
  /** Horizon / sky atmospheric tint RGBA */
  horizonColorRgba: string;
  /** Viewport ambient lighting overlay color */
  courseTintRgba: string;
  /** Fog opacity (0..0.72) */
  fogDensity: number;
  /** Rain intensity (0..1) */
  rainIntensity: number;
}

export const DEFAULT_WEATHER_STATE: CourseWeatherState = {
  timeOfDayMinutes: 510, // 08:30 AM crisp Bangkok morning light
  fogEnabled: false,
  rainEnabled: false,
};

export const TIME_OF_DAY_PRESETS: {
  id: string;
  label: string;
  minutes: number;
  suggestFog?: boolean;
}[] = [
  { id: 'dawn', label: 'Dawn 06:15', minutes: 375, suggestFog: true },
  { id: 'morning', label: '08:30 AM', minutes: 510 },
  { id: 'noon', label: 'Noon 12:30', minutes: 750 },
  { id: 'golden', label: 'Golden 17:00', minutes: 1020 },
  { id: 'dusk', label: 'Dusk 18:30', minutes: 1110 },
];

export function formatMinutesToClock(minutes: number): string {
  const clamped = Math.max(0, Math.min(1439, Math.round(minutes)));
  const h = Math.floor(clamped / 60);
  const m = clamped % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * clamp(t, 0, 1);
}

/**
 * Computes realistic solar angles, shadow vectors, and atmospheric lighting
 * calibrated to Alpine Golf Club Bangkok (14.11° N, 100.71° E).
 */
export function computeSunLightingState(weather: CourseWeatherState): SunLightingState {
  const mins = clamp(weather.timeOfDayMinutes, 345, 1140);
  const formattedTime = formatMinutesToClock(mins);

  // Sunrise ~06:00 (360m), Solar Noon ~12:20 (740m), Sunset ~18:35 (1115m)
  const dayStart = 355;
  const dayEnd = 1120;
  const dayProgress = clamp((mins - dayStart) / (dayEnd - dayStart), 0, 1);

  // Sinusoidal solar elevation peaking at ~76° for Pathum Thani tropical latitude
  const rawSin = Math.sin(dayProgress * Math.PI);
  const solarAltitudeDeg = Number((Math.max(3, rawSin * 76)).toFixed(1));

  // Sun sweeps East (~78°) -> South (~180° at noon) -> West (~282°)
  const sunAzimuthDeg = Math.round(lerp(78, 282, dayProgress)) % 360;
  const shadowAzimuthDeg = (sunAzimuthDeg + 180) % 360;

  // Shadow length = 1 / tan(altitude), clamped cleanly for course geometry projection
  const altRad = (Math.max(9, solarAltitudeDeg) * Math.PI) / 180;
  const shadowLengthFactor = Number(clamp(1 / Math.tan(altRad), 0.25, 4.2).toFixed(2));

  let phase: LightingPhase = 'Clear Morning';
  if (mins < 415) phase = weather.fogEnabled ? 'Morning Mist' : 'Dawn';
  else if (mins < 600) phase = weather.fogEnabled ? 'Morning Mist' : 'Clear Morning';
  else if (mins < 870) phase = 'Solar Noon';
  else if (mins < 975) phase = 'Afternoon Light';
  else if (mins < 1070) phase = 'Golden Hour';
  else phase = 'Dusk';

  const rainFactor = weather.rainEnabled ? 1 : 0;
  const fogFactor = weather.fogEnabled ? 1 : 0;

  // Brightness drops during dawn/dusk and rain overcast
  const solarBrightness = 0.42 + 0.58 * Math.pow(rawSin, 0.55);
  const ambientBrightness = Number(
    clamp(solarBrightness * (weather.rainEnabled ? 0.72 : 1.0), 0.32, 1.0).toFixed(2)
  );

  // Shadow opacity weakens during overcast rain/thick fog and peaks under clear sun
  const clearShadowOpacity = lerp(0.24, 0.52, Math.pow(rawSin, 0.6));
  const shadowOpacity = Number(
    clamp(
      clearShadowOpacity * (1 - rainFactor * 0.62) * (1 - fogFactor * 0.32),
      0.1,
      0.56
    ).toFixed(2)
  );

  // Color temperature shift across day + overcast
  let sunColorHex = '#FFFDF5';
  let horizonColorRgba = 'rgba(255, 246, 220, 0.16)';
  let courseTintRgba = 'rgba(0, 0, 0, 0.0)';

  if (weather.rainEnabled) {
    sunColorHex = '#94A3B8';
    horizonColorRgba = 'rgba(71, 85, 105, 0.36)';
    courseTintRgba = `rgba(14, 28, 44, ${(0.22 + (1 - solarBrightness) * 0.20).toFixed(2)})`;
  } else if (mins < 430) {
    // Dawn warm rose-amber
    sunColorHex = '#FBBF24';
    horizonColorRgba = 'rgba(251, 146, 60, 0.32)';
    courseTintRgba = 'rgba(42, 24, 20, 0.16)';
  } else if (mins >= 960 && mins < 1075) {
    // Golden hour rich amber
    sunColorHex = '#F59E0B';
    horizonColorRgba = 'rgba(245, 158, 11, 0.34)';
    courseTintRgba = 'rgba(85, 42, 8, 0.14)';
  } else if (mins >= 1075) {
    // Twilight indigo dusk
    sunColorHex = '#6366F1';
    horizonColorRgba = 'rgba(49, 46, 129, 0.44)';
    courseTintRgba = 'rgba(10, 18, 44, 0.36)';
  } else if (mins >= 600 && mins < 870) {
    // Crisp bright solar noon (zero muddy wash over natural turf)
    sunColorHex = '#FEFCE8';
    horizonColorRgba = 'rgba(254, 250, 220, 0.12)';
    courseTintRgba = 'rgba(0, 0, 0, 0.0)';
  } else {
    // Crisp Bangkok morning / clear afternoon (pure natural satellite clarity)
    sunColorHex = '#FDE68A';
    horizonColorRgba = 'rgba(253, 236, 178, 0.16)';
    courseTintRgba = 'rgba(0, 0, 0, 0.0)';
  }

  // Morning fog peaks in cooler morning hours even when toggled on
  const morningAffinity = clamp(1 - Math.abs(mins - 420) / 480, 0.55, 1.0);
  const fogDensity = weather.fogEnabled ? Number((0.68 * morningAffinity).toFixed(2)) : 0;
  const rainIntensity = weather.rainEnabled ? 0.85 : 0;

  return {
    timeOfDayMinutes: mins,
    formattedTime,
    phase,
    solarAltitudeDeg,
    sunAzimuthDeg,
    shadowAzimuthDeg,
    shadowLengthFactor,
    shadowOpacity,
    ambientBrightness,
    sunColorHex,
    horizonColorRgba,
    courseTintRgba,
    fogDensity,
    rainIntensity,
  };
}

export function azimuthToCardinal(deg: number): string {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const idx = Math.round((((deg % 360) + 360) % 360) / 45) % 8;
  return dirs[idx];
}
