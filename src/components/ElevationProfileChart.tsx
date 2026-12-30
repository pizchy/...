import React, { useState, useMemo, useRef } from 'react';
import { GolfHole, LatLngLiteral, ElevationPoint } from '../types/golf';
import {
  calculateDistanceYards,
  getElevationAtDistance,
  interpolatePoint,
} from '../utils/geo';
import { Mountain, Info, Crosshair } from 'lucide-react';
import { useClubSystem } from '../context/ClubSystemContext';
import { t } from '../utils/i18n';

interface ElevationProfileChartProps {
  hole: GolfHole;
  teePosition?: LatLngLiteral;
  targetPosition?: LatLngLiteral;
  pinPosition?: LatLngLiteral;
  onSetTarget?: (target: LatLngLiteral) => void;
}

export const ElevationProfileChart: React.FC<ElevationProfileChartProps> = ({
  hole,
  teePosition,
  targetPosition,
  pinPosition,
  onSetTarget,
}) => {
  const { lang } = useClubSystem();
  const [hoveredPointIndex, setHoveredPointIndex] = useState<number | null>(null);
  const [unit, setUnit] = useState<'feet' | 'yards'>('feet');
  const svgRef = useRef<SVGSVGElement | null>(null);

  const tee = teePosition || hole.teeOptions[0]?.position || hole.teeBox;
  const pin = pinPosition || hole.pinPosition;
  const target = targetPosition || pin;

  const totalPinDistance = calculateDistanceYards(tee, pin) || hole.yardage || 106;
  const targetDistance = calculateDistanceYards(tee, target);
  const targetToPinDistance = calculateDistanceYards(target, pin);

  const baseProfile: ElevationPoint[] = useMemo(() => {
    if (hole.elevationProfile && hole.elevationProfile.length > 1) {
      return hole.elevationProfile;
    }
    const totalDist = totalPinDistance || 100;
    const netElevFeet = hole.elevationChangeYards * 3;
    const startFeet = netElevFeet < 0 ? Math.abs(netElevFeet) : 0;
    const endFeet = netElevFeet < 0 ? 0 : netElevFeet;

    return [
      { distanceYards: 0, elevationFeet: startFeet, label: 'Tee Box' },
      { distanceYards: Math.round(totalDist * 0.33), elevationFeet: startFeet - (startFeet - endFeet) * 0.25, label: 'Early Contour' },
      { distanceYards: Math.round(totalDist * 0.66), elevationFeet: startFeet - (startFeet - endFeet) * 0.7, label: 'Approach Apron' },
      { distanceYards: totalDist, elevationFeet: endFeet, label: 'Green / Pin' },
    ];
  }, [hole, totalPinDistance]);

  const teeElevationData = getElevationAtDistance(hole, 0);
  const pinElevationData = getElevationAtDistance(hole, totalPinDistance);
  const targetElevationData = getElevationAtDistance(hole, targetDistance);

  const teeElevFeet = teeElevationData.elevationFeet;
  const pinElevFeet = pinElevationData.elevationFeet;
  const targetElevFeet = targetElevationData.elevationFeet;

  const deltaTargetVsTee = Math.round((targetElevFeet - teeElevFeet) * 10) / 10;
  const deltaTargetVsPin = Math.round((targetElevFeet - pinElevFeet) * 10) / 10;
  const deltaApproachToPin = Math.round((pinElevFeet - targetElevFeet) * 10) / 10;

  const maxChartDistance = Math.max(
    totalPinDistance * 1.12,
    targetDistance * 1.08,
    baseProfile[baseProfile.length - 1].distanceYards
  );

  const chartPoints = useMemo(() => {
    const points: ElevationPoint[] = [];
    const stepCount = 30;
    for (let i = 0; i <= stepCount; i++) {
      const d = Math.round((i / stepCount) * maxChartDistance);
      const elev = getElevationAtDistance(hole, d);
      points.push({
        distanceYards: d,
        elevationFeet: elev.elevationFeet,
        label: elev.label,
      });
    }
    return points;
  }, [hole, maxChartDistance]);

  const allElevations = chartPoints.map((p) => (unit === 'feet' ? p.elevationFeet : p.elevationFeet / 3));
  const minElev = Math.min(...allElevations);
  const maxElev = Math.max(...allElevations);
  const elevRange = Math.max(maxElev - minElev, unit === 'feet' ? 12 : 4);

  const yPadding = elevRange * 0.22;
  const chartMinY = minElev - yPadding;
  const chartMaxY = maxElev + yPadding;
  const chartYRange = chartMaxY - chartMinY || 1;

  const svgWidth = 440;
  const svgHeight = 190;
  const paddingLeft = 40;
  const paddingRight = 28;
  const paddingTop = 28;
  const paddingBottom = 32;

  const innerWidth = svgWidth - paddingLeft - paddingRight;
  const innerHeight = svgHeight - paddingTop - paddingBottom;

  const getX = (distYards: number) =>
    paddingLeft + (Math.min(distYards, maxChartDistance) / maxChartDistance) * innerWidth;
  const getY = (elevVal: number) =>
    paddingTop + innerHeight - ((elevVal - chartMinY) / chartYRange) * innerHeight;

  const pointsString = chartPoints
    .map((p, i) => {
      const x = getX(p.distanceYards);
      const val = unit === 'feet' ? p.elevationFeet : p.elevationFeet / 3;
      const y = getY(val);
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');

  const firstPoint = chartPoints[0];
  const lastPoint = chartPoints[chartPoints.length - 1];
  const areaPathString = `${pointsString} L ${getX(lastPoint.distanceYards).toFixed(1)} ${(paddingTop + innerHeight).toFixed(1)} L ${getX(firstPoint.distanceYards).toFixed(1)} ${(paddingTop + innerHeight).toFixed(1)} Z`;

  const teeX = getX(0);
  const teeY = getY(unit === 'feet' ? teeElevFeet : teeElevFeet / 3);
  const targetX = getX(targetDistance);
  const targetY = getY(unit === 'feet' ? targetElevFeet : targetElevFeet / 3);
  const pinX = getX(totalPinDistance);
  const pinY = getY(unit === 'feet' ? pinElevFeet : pinElevFeet / 3);

  const shotArcMidX = (teeX + targetX) / 2;
  const peakHeightOffset = Math.min(Math.max(targetDistance * 0.28, 22), 48);
  const shotArcPeakY = Math.min(teeY, targetY) - peakHeightOffset;
  const shotArcPath = `M ${teeX.toFixed(1)} ${teeY.toFixed(1)} Q ${shotArcMidX.toFixed(1)} ${shotArcPeakY.toFixed(1)} ${targetX.toFixed(1)} ${targetY.toFixed(1)}`;

  const handleChartClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!onSetTarget) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const chartRelativeX = (clickX / rect.width) * svgWidth;
    if (chartRelativeX < paddingLeft || chartRelativeX > svgWidth - paddingRight) return;
    const clickDistRatio = Math.max(0, Math.min(1.2, (chartRelativeX - paddingLeft) / innerWidth));
    const clickedDistance = clickDistRatio * maxChartDistance;
    const fraction = clickedDistance / (totalPinDistance || 1);
    const newTargetCoord = interpolatePoint(tee, pin, fraction);
    onSetTarget(newTargetCoord);
  };

  const isTargetAtPin = Math.abs(targetDistance - totalPinDistance) <= 2;
  const playsLikeDeltaYards = Math.round((deltaTargetVsTee / 3) * 0.9 * 10) / 10;
  const effectiveTargetYards = Math.round(targetDistance + playsLikeDeltaYards);

  return (
    <div id="elevation-profile-card" className="glass-card border border-white/12 rounded-2xl p-4 flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/15 text-[#E5C158] flex items-center justify-center border border-[#D4AF37]/30">
            <Mountain className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-extrabold text-[#F6F3EA] flex items-center gap-1.5">
              <span>{t(lang, 'elevProfileTitle')}</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#D4AF37]/15 text-[#E5C158] border border-[#D4AF37]/30 tabular-nums">
                {isTargetAtPin ? t(lang, 'pinTag') : `${targetDistance}y`}
              </span>
            </h4>
            <span className="text-[11px] text-[#A9C0B4] block">
              {t(lang, 'teeVsTargetVsGreen')}
            </span>
          </div>
        </div>

        <div className="flex items-center glass-well p-0.5 rounded-lg border border-white/10 text-[10px] font-bold">
          <button
            type="button"
            onClick={() => setUnit('feet')}
            className={`px-2 py-1 rounded transition cursor-pointer ${
              unit === 'feet' ? 'bg-[#D4AF37] text-[#081510]' : 'text-[#A9C0B4] hover:text-[#F6F3EA]'
            }`}
          >
            FT
          </button>
          <button
            type="button"
            onClick={() => setUnit('yards')}
            className={`px-2 py-1 rounded transition cursor-pointer ${
              unit === 'yards' ? 'bg-[#D4AF37] text-[#081510]' : 'text-[#A9C0B4] hover:text-[#F6F3EA]'
            }`}
          >
            YDS
          </button>
        </div>
      </div>

      {/* 3-Way Elevation Matrix */}
      <div className="grid grid-cols-3 gap-2 text-center tabular-nums">
        <div className="glass-well border border-white/10 p-2 rounded-xl">
          <span className="text-[9px] uppercase font-bold text-[#A9C0B4] block">Tee (0y)</span>
          <span className="text-sm font-extrabold text-[#F6F3EA]">
            {unit === 'feet' ? `${teeElevFeet} ft` : `${(teeElevFeet / 3).toFixed(1)} y`}
          </span>
        </div>
        <div className="bg-[#D4AF37]/15 border border-[#D4AF37]/40 p-2 rounded-xl">
          <span className="text-[9px] uppercase font-bold text-[#E5C158] block">Target ({targetDistance}y)</span>
          <span className="text-sm font-extrabold text-[#E5C158]">
            {unit === 'feet' ? `${targetElevFeet} ft` : `${(targetElevFeet / 3).toFixed(1)} y`}
          </span>
        </div>
        <div className="glass-well border border-white/10 p-2 rounded-xl">
          <span className="text-[9px] uppercase font-bold text-[#4ADE80] block">Pin ({totalPinDistance}y)</span>
          <span className="text-sm font-extrabold text-[#F6F3EA]">
            {unit === 'feet' ? `${pinElevFeet} ft` : `${(pinElevFeet / 3).toFixed(1)} y`}
          </span>
        </div>
      </div>

      {/* SVG Elevation Chart */}
      <div className="relative glass-well border border-white/10 rounded-xl p-2 overflow-hidden">
        <div className="flex items-center justify-between px-2 pt-0.5 text-[10px] text-[#A9C0B4]">
          <span className="font-semibold">{t(lang, 'crossSectionLabel')}</span>
          <span className="font-medium text-[#E5C158] flex items-center gap-1">
            <Crosshair className="w-3 h-3" />
            {t(lang, 'clickCurveSetTarget')}
          </span>
        </div>

        <svg
          ref={svgRef}
          role="img"
          aria-label={`Hole ${hole.holeNumber} elevation cross-section profile.`}
          tabIndex={0}
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          onClick={handleChartClick}
          className="w-full h-auto overflow-visible select-none cursor-crosshair focus:outline-none rounded-lg"
        >
          <defs>
            <linearGradient id="terrainAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.35" />
              <stop offset="70%" stopColor="#16A34A" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#081510" stopOpacity="0.02" />
            </linearGradient>
            <linearGradient id="terrainStrokeGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#4ADE80" />
              <stop offset="50%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#E5C158" />
            </linearGradient>
          </defs>

          {[0.2, 0.5, 0.8].map((factor, idx) => {
            const yVal = chartMinY + factor * chartYRange;
            const yPos = getY(yVal);
            return (
              <g key={idx}>
                <line
                  x1={paddingLeft}
                  y1={yPos}
                  x2={svgWidth - paddingRight}
                  y2={yPos}
                  stroke="#1E4435"
                  strokeDasharray="3 3"
                  strokeWidth="1"
                />
                <text x={paddingLeft - 6} y={yPos + 3} textAnchor="end" className="fill-[#A9C0B4] text-[9px]">
                  {yVal.toFixed(0)}
                  {unit === 'feet' ? '′' : 'y'}
                </text>
              </g>
            );
          })}

          <line
            x1={paddingLeft}
            y1={paddingTop + innerHeight}
            x2={svgWidth - paddingRight}
            y2={paddingTop + innerHeight}
            stroke="#244D3D"
            strokeWidth="1.5"
          />

          {[0, 0.25, 0.5, 0.75, 1].map((pct, idx) => {
            const dYards = Math.round(pct * maxChartDistance);
            const xPos = getX(dYards);
            return (
              <g key={idx}>
                <text
                  x={xPos}
                  y={paddingTop + innerHeight + 14}
                  textAnchor={idx === 0 ? 'start' : idx === 4 ? 'end' : 'middle'}
                  className="fill-[#A9C0B4] text-[9px] font-bold"
                >
                  {dYards}y
                </text>
              </g>
            );
          })}

          <path d={areaPathString} fill="url(#terrainAreaGrad)" />
          <path d={pointsString} fill="none" stroke="url(#terrainStrokeGrad)" strokeWidth="2.4" strokeLinecap="round" />
          <path d={shotArcPath} fill="none" stroke="#E5C158" strokeWidth="2" strokeDasharray="4 2.5" />

          {!isTargetAtPin && (
            <line
              x1={targetX}
              y1={targetY}
              x2={pinX}
              y2={pinY}
              stroke="#4ADE80"
              strokeWidth="1.5"
              strokeDasharray="2 2"
            />
          )}

          <g transform={`translate(${teeX}, ${teeY})`}>
            <circle r="5" fill="#F6F3EA" stroke="#081510" strokeWidth="1.5" />
          </g>

          <g transform={`translate(${pinX}, ${pinY})`}>
            <circle r="5" fill="#4ADE80" stroke="#081510" strokeWidth="1.5" />
            <path d="M 0 0 L 0 -13 L 7 -9.5 L 0 -6 Z" fill="#D4AF37" />
          </g>

          <g transform={`translate(${targetX}, ${targetY})`}>
            <circle r="6.5" fill="#E5C158" stroke="#081510" strokeWidth="2" />
            <g transform={`translate(0, ${targetY < paddingTop + 28 ? 20 : -16})`}>
              <rect x="-42" y="-10" width="84" height="17" rx="4" fill="#0B1D15" stroke="#D4AF37" strokeWidth="1" />
              <text x="0" y="2" textAnchor="middle" className="fill-[#E5C158] text-[9px] font-bold">
                {targetDistance}y • {targetElevFeet}′
              </text>
            </g>
          </g>

          {baseProfile.map((cp, idx) => {
            const cx = getX(cp.distanceYards);
            const cy = getY(unit === 'feet' ? cp.elevationFeet : cp.elevationFeet / 3);
            const isHovered = hoveredPointIndex === idx;
            return (
              <circle
                key={idx}
                cx={cx}
                cy={cy}
                r={isHovered ? 4.5 : 2.5}
                fill={isHovered ? '#E5C158' : '#4ADE80'}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredPointIndex(idx)}
                onMouseLeave={() => setHoveredPointIndex(null)}
              />
            );
          })}
        </svg>
      </div>

      <div className="glass-well border border-white/10 rounded-xl p-2.5 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2 text-[#C4D3CB]">
          <Info className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0" />
          <span>
            {hoveredPointIndex !== null && baseProfile[hoveredPointIndex]
              ? `${baseProfile[hoveredPointIndex].label} (${baseProfile[hoveredPointIndex].distanceYards}y)`
              : deltaTargetVsTee < -3
                ? `Downhill ${Math.abs(deltaTargetVsTee)} ft (~${effectiveTargetYards}y plays-like)`
                : deltaTargetVsTee > 3
                  ? `Uphill ${deltaTargetVsTee} ft (~${effectiveTargetYards}y plays-like)`
                  : `Level approach (${deltaTargetVsPin === 0 ? '0 ft' : `${deltaTargetVsPin} ft`} vs pin)`}
          </span>
        </div>
        {onSetTarget && (
          <button
            type="button"
            onClick={() => onSetTarget(pin)}
            className="text-[10px] font-bold text-[#E5C158] hover:underline cursor-pointer ml-2 flex-shrink-0"
          >
            {t(lang, 'resetPinBtn')}
          </button>
        )}
      </div>
    </div>
  );
};
