import React, { useEffect, useMemo, useRef } from 'react';
import { WindCondition } from '../types/golf';
import {
  CourseWeatherState,
  computeSunLightingState,
} from '../utils/atmosphere';

interface CourseAtmosphereOverlayProps {
  weather: CourseWeatherState;
  cameraHeadingDeg?: number;
  wind?: WindCondition;
}

const RAIN_COUNT = 135;
const FOG_PUFF_COUNT = 14;

/**
 * Renders realistic sun angle lighting, directional landscape shadows,
 * drifting morning fog mist, and wind-driven rain particles over the 2D/3D course viewport.
 */
export const CourseAtmosphereOverlay: React.FC<CourseAtmosphereOverlayProps> = ({
  weather,
  cameraHeadingDeg = 0,
  wind,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const lighting = useMemo(() => computeSunLightingState(weather), [weather]);

  // Pre-allocated typed buffers for raindrop positions & speeds (zero per-frame GC)
  const rainBuffersRef = useRef<{
    x: Float32Array;
    y: Float32Array;
    len: Float32Array;
    speed: Float32Array;
  } | null>(null);

  if (!rainBuffersRef.current) {
    const x = new Float32Array(RAIN_COUNT);
    const y = new Float32Array(RAIN_COUNT);
    const len = new Float32Array(RAIN_COUNT);
    const speed = new Float32Array(RAIN_COUNT);
    for (let i = 0; i < RAIN_COUNT; i++) {
      x[i] = Math.random();
      y[i] = Math.random();
      len[i] = 14 + Math.random() * 18;
      speed[i] = 0.65 + Math.random() * 0.65;
    }
    rainBuffersRef.current = { x, y, len, speed };
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let animId: number | null = null;
    let lastDrawTime = 0;
    let prevTick = performance.now();

    const syncSize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    syncSize();

    const sunRelRad = ((lighting.sunAzimuthDeg - cameraHeadingDeg - 90) * Math.PI) / 180;
    const shadowRelRad = sunRelRad + Math.PI;
    const shadowDx = Math.cos(shadowRelRad);
    const shadowDy = Math.sin(shadowRelRad);
    const sunDx = Math.cos(sunRelRad);
    const sunDy = Math.sin(sunRelRad);

    // Wind slant vector for rain & fog drift
    const windSpeed = wind?.speedMph ?? 8;
    const windRelRad = (((wind?.directionDegrees ?? 45) - cameraHeadingDeg - 90) * Math.PI) / 180;
    const rainSlantX = Math.cos(windRelRad) * Math.min(0.42, windSpeed * 0.014);

    const drawFrame = (elapsedSec: number, dtSec: number) => {
      if (width <= 1 || height <= 1) return;
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.48;
      const maxDim = Math.max(width, height);

      // 1. Directional Sun Illumination Beam & Horizon Light Temperature
      const sunOriginX = cx + sunDx * (width * 0.48);
      const sunOriginY = Math.max(
        height * 0.06,
        Math.min(height * 0.86, cy + sunDy * (height * 0.44) - (lighting.solarAltitudeDeg / 85) * height * 0.16)
      );

      const sunRadius = maxDim * (weather.rainEnabled ? 0.55 : 0.78);
      const sunGrad = ctx.createRadialGradient(
        sunOriginX,
        sunOriginY,
        12,
        sunOriginX,
        sunOriginY,
        sunRadius
      );
      const beamAlpha = weather.rainEnabled
        ? 0.07
        : lighting.solarAltitudeDeg < 22
          ? 0.34
          : lighting.solarAltitudeDeg > 55
            ? 0.14
            : 0.22;

      sunGrad.addColorStop(0, lighting.horizonColorRgba);
      sunGrad.addColorStop(0.38, `rgba(253, 230, 138, ${(beamAlpha * 0.42).toFixed(2)})`);
      sunGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = sunGrad;
      ctx.fillRect(0, 0, width, height);

      // Soft atmospheric solar rim glow (feathered, never distracting)
      if (!weather.rainEnabled) {
        const haloRadius = Math.max(64, maxDim * 0.11);
        const haloGrad = ctx.createRadialGradient(sunOriginX, sunOriginY, 4, sunOriginX, sunOriginY, haloRadius);
        haloGrad.addColorStop(0, 'rgba(255, 252, 235, 0.32)');
        haloGrad.addColorStop(0.45, lighting.horizonColorRgba);
        haloGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = haloGrad;
        ctx.beginPath();
        ctx.arc(sunOriginX, sunOriginY, haloRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Feathered Course Tree-Canopy Perimeter Shadows (opposite sun angle, scaled by 1/tan(altitude))
      const shadowReach = Math.min(maxDim * 0.22, 28 + 30 * lighting.shadowLengthFactor);
      const canopyOpacityFactor = lighting.solarAltitudeDeg > 35 ? 0.36 : 0.48;
      const canopyAnchors = [
        { x: 0.04, y: 0.16, r: 0.065 },
        { x: 0.05, y: 0.52, r: 0.075 },
        { x: 0.09, y: 0.86, r: 0.07 },
        { x: 0.95, y: 0.18, r: 0.07 },
        { x: 0.94, y: 0.56, r: 0.08 },
        { x: 0.90, y: 0.88, r: 0.065 },
      ];

      ctx.save();
      for (const anchor of canopyAnchors) {
        const ax = anchor.x * width + shadowDx * (shadowReach * 0.34);
        const ay = anchor.y * height + shadowDy * (shadowReach * 0.34);
        const rx = Math.max(36, anchor.r * maxDim + shadowReach * 0.46);
        const ry = Math.max(24, anchor.r * maxDim * 0.68);

        ctx.save();
        ctx.translate(ax, ay);
        ctx.rotate(shadowRelRad);
        ctx.scale(1, ry / rx);

        const shGrad = ctx.createRadialGradient(0, 0, rx * 0.08, 0, 0, rx);
        shGrad.addColorStop(0, `rgba(4, 12, 10, ${(lighting.shadowOpacity * canopyOpacityFactor).toFixed(2)})`);
        shGrad.addColorStop(0.55, `rgba(4, 12, 10, ${(lighting.shadowOpacity * canopyOpacityFactor * 0.42).toFixed(2)})`);
        shGrad.addColorStop(1, 'rgba(4, 12, 10, 0)');

        ctx.fillStyle = shGrad;
        ctx.beginPath();
        ctx.arc(0, 0, rx, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();

      // Subtle directional horizon contrast away from low-angle sun (near zero during crisp midday)
      const sweepEndAlpha =
        lighting.solarAltitudeDeg < 26 || weather.rainEnabled
          ? lighting.shadowOpacity * 0.34
          : lighting.shadowOpacity * 0.09;
      const oppositeX = cx + shadowDx * (width * 0.56);
      const oppositeY = cy + shadowDy * (height * 0.56);
      const sweepGrad = ctx.createLinearGradient(sunOriginX, sunOriginY, oppositeX, oppositeY);
      sweepGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
      sweepGrad.addColorStop(0.62, 'rgba(5, 14, 12, 0.015)');
      sweepGrad.addColorStop(1, `rgba(5, 14, 12, ${sweepEndAlpha.toFixed(2)})`);
      ctx.fillStyle = sweepGrad;
      ctx.fillRect(0, 0, width, height);

      // 3. Morning Fog Mist Banks
      if (weather.fogEnabled && lighting.fogDensity > 0) {
        const driftScale = prefersReducedMotion ? 0 : elapsedSec;
        for (let i = 0; i < FOG_PUFF_COUNT; i++) {
          const baseSeedX = ((i * 0.173) % 1);
          const baseSeedY = 0.18 + ((i * 0.237) % 0.72);
          const drift = ((baseSeedX + driftScale * (0.012 + (i % 3) * 0.004)) % 1.24) - 0.12;
          const fx = drift * width;
          const fy = baseSeedY * height + Math.sin(driftScale * 0.4 + i) * 10;
          const radius = Math.max(120, maxDim * (0.18 + (i % 4) * 0.045));

          const mistGrad = ctx.createRadialGradient(fx, fy, radius * 0.1, fx, fy, radius);
          const alpha = (lighting.fogDensity * (0.28 + (i % 3) * 0.07)).toFixed(2);
          mistGrad.addColorStop(0, `rgba(226, 238, 234, ${alpha})`);
          mistGrad.addColorStop(0.55, `rgba(209, 224, 220, ${(Number(alpha) * 0.45).toFixed(2)})`);
          mistGrad.addColorStop(1, 'rgba(209, 224, 220, 0)');
          ctx.fillStyle = mistGrad;
          ctx.beginPath();
          ctx.ellipse(fx, fy, radius * 1.45, radius * 0.62, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 4. Wind-Driven Rain Streaks & Turf Splashes
      if (weather.rainEnabled && rainBuffersRef.current) {
        const buf = rainBuffersRef.current;
        ctx.save();
        ctx.strokeStyle = 'rgba(203, 226, 245, 0.56)';
        ctx.lineWidth = 1.25;
        ctx.beginPath();

        const advanceFactor = prefersReducedMotion ? 0 : dtSec * 0.92;
        for (let i = 0; i < RAIN_COUNT; i++) {
          if (advanceFactor > 0) {
            buf.y[i] += buf.speed[i] * advanceFactor;
            buf.x[i] += rainSlantX * buf.speed[i] * advanceFactor * 0.55;
            if (buf.y[i] > 1.04) {
              buf.y[i] = -0.04;
              buf.x[i] = Math.random();
            }
            if (buf.x[i] > 1.05) buf.x[i] -= 1.08;
            if (buf.x[i] < -0.05) buf.x[i] += 1.08;
          }

          const rx = buf.x[i] * width;
          const ry = buf.y[i] * height;
          const streakLen = buf.len[i];
          ctx.moveTo(rx, ry);
          ctx.lineTo(rx + rainSlantX * streakLen, ry + streakLen);
        }
        ctx.stroke();

        // Subtle puddle ripple rings across lower fairways
        ctx.strokeStyle = 'rgba(226, 242, 255, 0.24)';
        ctx.lineWidth = 1;
        for (let j = 0; j < 10; j++) {
          const sx = (((j * 0.19 + 0.08) % 0.86) + 0.07) * width;
          const sy = (((j * 0.29 + 0.22) % 0.68) + 0.16) * height;
          const phase = ((elapsedSec * 1.4 + j * 0.37) % 1);
          const rad = 3 + phase * 10;
          ctx.globalAlpha = (1 - phase) * 0.35;
          ctx.beginPath();
          ctx.ellipse(sx, sy, rad * 1.6, rad * 0.65, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }
    };

    const isAnimating = (weather.fogEnabled || weather.rainEnabled) && !prefersReducedMotion;
    const startTime = performance.now();

    // Always draw immediately so initial state & static updates paint in 1 frame
    drawFrame(0, 0.016);

    const tick = (now: number) => {
      if (!isAnimating) return;
      if (now - lastDrawTime >= 38) {
        const dtSec = Math.min(0.1, (now - prevTick) / 1000);
        prevTick = now;
        lastDrawTime = now;
        drawFrame((now - startTime) / 1000, dtSec);
      }
      animId = requestAnimationFrame(tick);
    };

    if (isAnimating) {
      animId = requestAnimationFrame(tick);
    }

    const handleResize = () => {
      syncSize();
      drawFrame((performance.now() - startTime) / 1000, 0);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animId !== null) {
        cancelAnimationFrame(animId);
      }
    };
  }, [weather, lighting, cameraHeadingDeg, wind]);

  return (
    <div
      id="course-atmosphere-overlay"
      aria-hidden="true"
      data-weather-phase={lighting.phase}
      data-sun-altitude={lighting.solarAltitudeDeg}
      data-sun-azimuth={lighting.sunAzimuthDeg}
      data-shadow-azimuth={lighting.shadowAzimuthDeg}
      data-fog={weather.fogEnabled ? 'on' : 'off'}
      data-rain={weather.rainEnabled ? 'on' : 'off'}
      data-time={lighting.formattedTime}
      className="absolute inset-0 z-[12] pointer-events-none overflow-hidden transition-colors duration-300"
      style={{
        backgroundColor: lighting.courseTintRgba,
      }}
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
};
