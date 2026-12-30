import React, { useMemo, useState } from 'react';
import { GolfHole, LatLngLiteral } from '../types/golf';
import { calculateDistanceYards, decodePolyline } from '../utils/geo';
import { PinZone } from '../utils/courseOps';
import { useClubSystem } from '../context/ClubSystemContext';
import { t } from '../utils/i18n';
import { X, Compass, Gauge, TrendingDown, Flag, CheckCircle2 } from 'lucide-react';

interface GreenContourModalProps {
  isOpen: boolean;
  onClose: () => void;
  hole: GolfHole;
  activePin: LatLngLiteral;
  pinZone: PinZone;
  stimpmeter: number;
  teePosition: LatLngLiteral;
  onSelectPinZone?: (zone: PinZone) => void;
}

function buildSmoothClosedPath(pts: { x: number; y: number }[]): string {
  const n = pts.length;
  if (n < 3) return '';
  const tension = 0.22;
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p3 = pts[(i + 2) % n];
    const cp1x = p1.x + (p2.x - p0.x) * tension;
    const cp1y = p1.y + (p2.y - p0.y) * tension;
    const cp2x = p2.x - (p3.x - p1.x) * tension;
    const cp2y = p2.y - (p3.y - p1.y) * tension;
    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return `${d} Z`;
}

export const GreenContourModal: React.FC<GreenContourModalProps> = ({
  isOpen,
  onClose,
  hole,
  activePin,
  pinZone,
  stimpmeter,
  teePosition,
  onSelectPinZone,
}) => {
  const { lang } = useClubSystem();
  const [samplePoint, setSamplePoint] = useState<{ x: number; y: number } | null>(null);

  const greenGeometry = useMemo(() => {
    const polyItem = hole.polylines?.find(
      (p) => p.id.includes('green') || p.name?.toLowerCase().includes('green')
    );
    const rawPts = polyItem?.encoded ? decodePolyline(polyItem.encoded) : [];

    const size = 340;
    const pad = 42;
    const inner = size - pad * 2;

    if (rawPts.length >= 3) {
      const lats = rawPts.map((p) => p.lat);
      const lngs = rawPts.map((p) => p.lng);
      const minLat = Math.min(...lats, activePin.lat);
      const maxLat = Math.max(...lats, activePin.lat);
      const minLng = Math.min(...lngs, activePin.lng);
      const maxLng = Math.max(...lngs, activePin.lng);

      const dLat = Math.max(0.00018, maxLat - minLat);
      const dLng = Math.max(0.00018, maxLng - minLng);
      const span = Math.max(dLat, dLng);

      const toScreen = (pt: LatLngLiteral) => ({
        x: pad + ((pt.lng - minLng + (span - dLng) / 2) / span) * inner,
        y: size - pad - ((pt.lat - minLat + (span - dLat) / 2) / span) * inner,
      });

      const screenPts = rawPts.map(toScreen);
      const pinScreen = toScreen(activePin);
      const pathD = buildSmoothClosedPath(screenPts);

      const cx = screenPts.reduce((s, p) => s + p.x, 0) / screenPts.length;
      const cy = screenPts.reduce((s, p) => s + p.y, 0) / screenPts.length;

      return { size, pathD, pinScreen, cx, cy, pts: screenPts };
    }

    // Fallback oval green
    const cx = 170;
    const cy = 170;
    const pathD =
      'M 170 68 C 232 68 265 110 262 170 C 259 230 220 272 170 272 C 120 272 80 230 78 170 C 76 110 108 68 170 68 Z';
    return {
      size,
      pathD,
      pinScreen: { x: 170, y: pinZone === 'front' ? 215 : pinZone === 'back' ? 125 : 170 },
      cx,
      cy,
      pts: [],
    };
  }, [hole, activePin, pinZone]);

  if (!isOpen) return null;

  const approachYards = calculateDistanceYards(teePosition, activePin);
  const contour = hole.greenContour;
  const slopePercent = contour?.slopePercent ?? 2.6;
  const fallHeading = contour?.fallLineHeading ?? 215;
  const fallRad = ((fallHeading - 90) * Math.PI) / 180;
  const arrowDx = Math.cos(fallRad) * 14;
  const arrowDy = Math.sin(fallRad) * 14;

  // Build directional slope vector grid across the green
  const slopeArrows: { x1: number; y1: number; x2: number; y2: number }[] = [];
  for (let gx = 90; gx <= 250; gx += 40) {
    for (let gy = 90; gy <= 250; gy += 40) {
      slopeArrows.push({
        x1: gx - arrowDx * 0.45,
        y1: gy - arrowDy * 0.45,
        x2: gx + arrowDx * 0.55,
        y2: gy + arrowDy * 0.55,
      });
    }
  }

  const sampleDistFeet = samplePoint
    ? Math.max(
        1,
        Math.round(
          (Math.hypot(samplePoint.x - greenGeometry.pinScreen.x, samplePoint.y - greenGeometry.pinScreen.y) /
            220) *
            (hole.greenDimensions.depthYards || 26) *
            3
        )
      )
    : null;

  return (
    <div
      id="green-contour-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#040C09]/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        id="green-contour-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="green-contour-title"
        onClick={(e) => e.stopPropagation()}
        className="bg-[#0B1D15] border border-[#D4AF37]/45 text-[#F6F3EA] rounded-2xl max-w-4xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#081510] border-b border-[#1D4233]">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
              {t(lang, 'greenContourModalSub')}
            </span>
            <h2 id="green-contour-title" className="text-lg font-bold font-serif-natural text-[#F6F3EA]">
              {t(lang, 'holePrefix')} #{hole.holeNumber} — {hole.holeName} ({t(lang, 'parLabel')} {hole.par})
            </h2>
          </div>
          <button
            id="btn-close-green-contour"
            type="button"
            onClick={onClose}
            aria-label="Close Green Contour View"
            className="p-2 rounded-lg bg-[#122A21] hover:bg-[#193A2E] text-[#C4D3CB] hover:text-[#F6F3EA] border border-[#244D3D] cursor-pointer transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body Grid */}
        <div className="p-4 sm:p-6 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* Left Specs Card */}
          <div className="lg:col-span-4 space-y-3">
            <div className="bg-[#0F261D] border border-[#D4AF37]/30 rounded-xl p-4 space-y-3">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#E5C158] border-b border-[#1E4435] pb-2">
                {t(lang, 'greenTelemetryTitle')}
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#A9C0B4] flex items-center gap-1.5">
                  <Gauge className="w-3.5 h-3.5 text-[#D4AF37]" />
                  {t(lang, 'stimpmeterLabel')}
                </span>
                <span className="font-bold text-[#F6F3EA] tabular-nums">{stimpmeter.toFixed(1)} ft</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#A9C0B4] flex items-center gap-1.5">
                  <TrendingDown className="w-3.5 h-3.5 text-[#D4AF37]" />
                  {t(lang, 'slopeGradeLabel')}
                </span>
                <span className="font-bold text-[#E5C158] tabular-nums">{slopePercent}%</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#A9C0B4] flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-[#D4AF37]" />
                  {t(lang, 'elevChangeLabel')}
                </span>
                <span className="font-bold text-[#F6F3EA] tabular-nums">
                  {hole.elevationChangeYards === 0
                    ? '0.0 ft'
                    : `${hole.elevationChangeYards > 0 ? '+' : ''}${(hole.elevationChangeYards * 0.4).toFixed(1)} ft`}
                </span>
              </div>
              <div className="pt-2 border-t border-[#1E4435]">
                <span className="text-[10px] uppercase tracking-wider text-[#A9C0B4] block mb-1">
                  {t(lang, 'fallLineBreak')}
                </span>
                <p className="text-xs font-semibold text-[#F6F3EA]">
                  {contour?.fallLineDirection || 'Back-to-Front'}
                </p>
                <p className="text-[11px] text-[#A9C0B4] mt-1 leading-relaxed">
                  {contour?.ridgeDescription || 'Subtle central crown sloping gently toward front apron.'}
                </p>
              </div>
            </div>

            {/* Pin Zone Quick Selector */}
            {onSelectPinZone && (
              <div className="bg-[#0F261D] border border-[#1E4435] rounded-xl p-3.5 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#A9C0B4] block">
                  {t(lang, 'dailyPinPosition')}
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {(['front', 'center', 'back'] as PinZone[]).map((z) => (
                    <button
                      key={z}
                      type="button"
                      onClick={() => onSelectPinZone(z)}
                      className={`py-2 px-2 rounded-lg text-xs font-bold capitalize cursor-pointer transition border ${
                        pinZone === z
                          ? 'bg-[#D4AF37] text-[#081510] border-[#E5C158]'
                          : 'bg-[#0A1914] text-[#C4D3CB] border-[#1E4435] hover:border-[#D4AF37]/50'
                      }`}
                    >
                      {z === 'center' ? t(lang, 'centerB2Label') : z === 'front' ? t(lang, 'front') : t(lang, 'back')}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Center Interactive Green Contour SVG */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-[340px] aspect-square rounded-2xl bg-[#07130E] border border-[#D4AF37]/30 p-2 shadow-inner">
              <svg
                viewBox={`0 0 ${greenGeometry.size} ${greenGeometry.size}`}
                className="w-full h-full cursor-crosshair select-none"
                role="img"
                aria-label={`Hole ${hole.holeNumber} green slope contour grid`}
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = ((e.clientX - rect.left) / rect.width) * greenGeometry.size;
                  const y = ((e.clientY - rect.top) / rect.height) * greenGeometry.size;
                  setSamplePoint({ x, y });
                }}
              >
                <defs>
                  <linearGradient
                    id="greenSlopeHeat"
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="1"
                    gradientTransform={`rotate(${(fallHeading - 135).toFixed(0)} 0.5 0.5)`}
                  >
                    <stop offset="0%" stopColor="#B86B27" />
                    <stop offset="28%" stopColor="#D4AF37" />
                    <stop offset="62%" stopColor="#439644" />
                    <stop offset="100%" stopColor="#165B33" />
                  </linearGradient>
                  <radialGradient id="green3DDomeLight" cx="42%" cy="38%" r="65%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.16" />
                    <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.02" />
                    <stop offset="100%" stopColor="#04120B" stopOpacity="0.28" />
                  </radialGradient>
                  <pattern id="greenMowerStripes" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
                    <rect width="7" height="14" fill="#FFFFFF" fillOpacity="0.035" />
                  </pattern>
                  <filter id="greenOuterShadow" x="-15%" y="-15%" width="130%" height="130%">
                    <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#020906" floodOpacity="0.65" />
                  </filter>
                  <clipPath id="greenPolyClip">
                    <path d={greenGeometry.pathD} />
                  </clipPath>
                  <marker
                    id="slopeArrowHead"
                    markerWidth="5"
                    markerHeight="5"
                    refX="4"
                    refY="2.5"
                    orient="auto"
                  >
                    <path d="M0,0 L5,2.5 L0,5 Z" fill="#F6F3EA" fillOpacity="0.92" />
                  </marker>
                </defs>

                {/* Subtle grid background */}
                {[60, 115, 170, 225, 280].map((pos) => (
                  <g key={pos} opacity="0.12">
                    <line x1={pos} y1="20" x2={pos} y2="320" stroke="#D4AF37" strokeWidth="1" />
                    <line x1="20" y1={pos} x2="320" y2={pos} stroke="#D4AF37" strokeWidth="1" />
                  </g>
                ))}

                {/* Manicured Outer Fringe Collar */}
                <path
                  d={greenGeometry.pathD}
                  fill="#0D3621"
                  stroke="#1B5B37"
                  strokeWidth="12"
                  strokeLinejoin="round"
                  filter="url(#greenOuterShadow)"
                />

                {/* Smooth Putting Surface with Directional 3D Slope Heat */}
                <path
                  d={greenGeometry.pathD}
                  fill="url(#greenSlopeHeat)"
                  stroke="#E5C158"
                  strokeWidth="2"
                />

                {/* Mowed Turf Stripes & 3D Specular Relief clipped inside green */}
                <g clipPath="url(#greenPolyClip)">
                  <rect x="0" y="0" width={greenGeometry.size} height={greenGeometry.size} fill="url(#greenMowerStripes)" />
                  <rect x="0" y="0" width={greenGeometry.size} height={greenGeometry.size} fill="url(#green3DDomeLight)" />
                </g>

                {/* Topographic contour isolines clipped inside green */}
                <g clipPath="url(#greenPolyClip)" opacity="0.58">
                  {[0.82, 0.62, 0.42, 0.24].map((scale, i) => (
                    <ellipse
                      key={i}
                      cx={greenGeometry.cx + i * 5}
                      cy={greenGeometry.cy - i * 4}
                      rx={95 * scale}
                      ry={78 * scale}
                      fill="none"
                      stroke="#F6F3EA"
                      strokeWidth="1.1"
                      strokeDasharray={i % 2 === 0 ? undefined : '3 3'}
                    />
                  ))}
                  {slopeArrows.map((a, idx) => (
                    <line
                      key={idx}
                      x1={a.x1}
                      y1={a.y1}
                      x2={a.x2}
                      y2={a.y2}
                      stroke="#F6F3EA"
                      strokeWidth="1.3"
                      strokeOpacity="0.82"
                      markerEnd="url(#slopeArrowHead)"
                    />
                  ))}
                </g>

                {/* Putt Break Line if user tapped a ball spot */}
                {samplePoint && (
                  <g>
                    <path
                      d={`M ${samplePoint.x.toFixed(1)} ${samplePoint.y.toFixed(1)} Q ${(
                        (samplePoint.x + greenGeometry.pinScreen.x) / 2 +
                        arrowDx
                      ).toFixed(1)} ${(
                        (samplePoint.y + greenGeometry.pinScreen.y) / 2 +
                        arrowDy
                      ).toFixed(1)} ${greenGeometry.pinScreen.x.toFixed(1)} ${greenGeometry.pinScreen.y.toFixed(1)}`}
                      fill="none"
                      stroke="#F6F3EA"
                      strokeWidth="2.5"
                      strokeDasharray="4 3"
                    />
                    <circle cx={samplePoint.x + 1.5} cy={samplePoint.y + 2} r="5.5" fill="#041009" fillOpacity="0.5" />
                    <circle cx={samplePoint.x} cy={samplePoint.y} r="5.5" fill="#FFFFFF" stroke="#081510" strokeWidth="1.5" />
                  </g>
                )}

                {/* Active Pin Target Ring + 3D Flag */}
                <g transform={`translate(${greenGeometry.pinScreen.x}, ${greenGeometry.pinScreen.y})`}>
                  <ellipse cx="4" cy="2" rx="6" ry="3" fill="#041009" fillOpacity="0.45" />
                  <circle r="15" fill="none" stroke="#E5C158" strokeWidth="1.4" strokeDasharray="3 2" />
                  <circle r="4.5" fill="#081510" stroke="#E5C158" strokeWidth="2" />
                  <line x1="0" y1="0" x2="5" y2="-4" stroke="#041009" strokeOpacity="0.35" strokeWidth="2" />
                  <line x1="0" y1="0" x2="0" y2="-23" stroke="#F6F3EA" strokeWidth="2" />
                  <path d="M 0 -23 L 14 -17.5 L 0 -12 Z" fill="#D4AF37" />
                </g>
              </svg>
            </div>
            <p className="text-[11px] text-[#A9C0B4] mt-2 text-center">
              {t(lang, 'tapGreenBreakHint')}
            </p>
          </div>

          {/* Right Approach & Putt Readout */}
          <div className="lg:col-span-3 space-y-3">
            <div className="bg-[#0F261D] border border-[#D4AF37]/35 rounded-xl p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#E5C158]">
                <Flag className="w-4 h-4" />
                <span>{t(lang, 'approachTargetTitle')}</span>
              </div>
              <div>
                <div className="text-3xl font-black text-[#F6F3EA] tabular-nums">
                  {approachYards} <span className="text-sm font-bold text-[#D4AF37]">{t(lang, 'ydsLabel')}</span>
                </div>
                <div className="text-[11px] text-[#A9C0B4]">
                  {t(lang, 'pinTag')} · {pinZone === 'center' ? t(lang, 'centerB2Label') : pinZone === 'front' ? t(lang, 'front') : t(lang, 'back')}
                </div>
              </div>
              <div className="pt-2 border-t border-[#1E4435] text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-[#A9C0B4]">{t(lang, 'greenDepthLabel')}</span>
                  <span className="font-bold tabular-nums">{hole.greenDimensions.depthYards} {t(lang, 'ydsLabel')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#A9C0B4]">{t(lang, 'greenWidthLabel')}</span>
                  <span className="font-bold tabular-nums">{hole.greenDimensions.widthYards} {t(lang, 'ydsLabel')}</span>
                </div>
              </div>
            </div>

            {sampleDistFeet !== null ? (
              <div className="bg-[#153528] border border-[#4ADE80]/40 rounded-xl p-4 space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#4ADE80] flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {t(lang, 'selectedPuttLine')}
                </span>
                <div className="text-2xl font-black text-[#F6F3EA] tabular-nums">
                  {sampleDistFeet} <span className="text-xs text-[#A9C0B4]">FT</span>
                </div>
                <p className="text-[11px] text-[#C4D3CB]">
                  {t(lang, 'stimpLabel')} {stimpmeter.toFixed(1)} ft • {t(lang, 'slopeWord')} {slopePercent}%
                </p>
              </div>
            ) : (
              <div className="bg-[#0F261D] border border-[#1E4435] rounded-xl p-4 text-[11px] text-[#A9C0B4] leading-relaxed">
                {t(lang, 'greenLegendNote')}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
