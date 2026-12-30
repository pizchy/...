import React from 'react';
import { GolfHole, LatLngLiteral, ShotShape, WindCondition, Club } from '../types/golf';
import { calculateDistanceYards, DEFAULT_CLUBS, isPositionOnGreen } from '../utils/geo';
import { analyzeSmartClubRecommendation, BallLie } from '../utils/clubEngine';
import { azimuthToCardinal } from '../utils/atmosphere';
import { useClubSystem } from '../context/ClubSystemContext';
import { t } from '../utils/i18n';
import {
  Zap,
  Target,
  Flag,
  Sparkles,
  Wind,
  X,
  Play,
  RotateCcw,
} from 'lucide-react';

interface Shot3DPlannerProps {
  hole: GolfHole;
  ballPosition: LatLngLiteral;
  aimPosition: LatLngLiteral;
  onSetAimPosition: (pos: LatLngLiteral) => void;
  shotNumber: number;
  currentLie?: 'tee' | 'fairway' | 'green' | 'bunker' | 'rough' | 'out_of_bounds';
  selectedClub: Club;
  onSelectClub: (club: Club) => void;
  powerPercent: number;
  onChangePower: (power: number) => void;
  shape: ShotShape;
  onChangeShape: (shape: ShotShape) => void;
  wind: WindCondition;
  onHitBall: () => void;
  onClose: () => void;
  isHitting: boolean;
  onResetHole: () => void;
  onJumpToGreenPutt?: () => void;
}

const SHAPE_OPTIONS: { id: ShotShape; key: 'shapeStraight' | 'shapeDraw' | 'shapeFade' | 'shapeHook' | 'shapeSlice'; description: string }[] = [
  { id: 'straight', key: 'shapeStraight', description: 'Direct flight line' },
  { id: 'draw', key: 'shapeDraw', description: 'Gentle curve right-to-left' },
  { id: 'fade', key: 'shapeFade', description: 'Gentle curve left-to-right' },
  { id: 'hook', key: 'shapeHook', description: 'Hard left curvature' },
  { id: 'slice', key: 'shapeSlice', description: 'Hard right curvature' },
];

export const Shot3DPlanner: React.FC<Shot3DPlannerProps> = ({
  hole,
  ballPosition,
  aimPosition,
  onSetAimPosition,
  shotNumber,
  currentLie = 'tee',
  selectedClub,
  onSelectClub,
  powerPercent,
  onChangePower,
  shape,
  onChangeShape,
  wind,
  onHitBall,
  onClose,
  isHitting,
  onResetHole,
  onJumpToGreenPutt,
}) => {
  const { lang } = useClubSystem();
  const distanceToPinYards = calculateDistanceYards(ballPosition, hole.pinPosition);
  const isShotOnGreen = isPositionOnGreen(ballPosition, hole) || currentLie === 'green' || selectedClub.category === 'putter';
  const isBunkerLie = currentLie === 'bunker';
  const isFairwayLie = currentLie === 'fairway' || currentLie === 'tee';

  let lieLabel = 'Tee Box';
  if (isShotOnGreen) {
    lieLabel = 'Putting Green (Roll Putt)';
  } else if (isBunkerLie) {
    lieLabel = 'Sand Trap (30% Penalty)';
  } else if (isFairwayLie) {
    lieLabel = 'Fairway Lie';
  } else if (currentLie === 'rough') {
    lieLabel = 'Rough Lie';
  }

  const bunkerPenaltyMultiplier = isBunkerLie ? 0.7 : 1.0;
  const baseCarry = selectedClub.typicalCarryYards;
  const estimatedCarry = Math.round(baseCarry * (powerPercent / 100) * bunkerPenaltyMultiplier);

  const normalizedLie: BallLie = isShotOnGreen
    ? 'green'
    : isBunkerLie
      ? 'bunker'
      : currentLie === 'fairway'
        ? 'fairway'
        : currentLie === 'tee'
          ? 'tee'
          : 'rough';

  const smartAdvice = analyzeSmartClubRecommendation({
    fromPos: ballPosition,
    toPos: aimPosition,
    hole,
    wind,
    lie: normalizedLie,
  });

  const isMatchesOptimal =
    selectedClub.id === smartAdvice.recommendedClub.id &&
    Math.abs(powerPercent - smartAdvice.recommendedPowerPercent) <= 2;

  const [selectedTargetId, setSelectedTargetId] = React.useState<string>(() => {
    for (const wp of hole.fairwayWaypoints) {
      if (
        Math.abs(aimPosition.lat - wp.position.lat) < 0.00003 &&
        Math.abs(aimPosition.lng - wp.position.lng) < 0.00003
      ) {
        return wp.id;
      }
    }
    return 'pin';
  });

  React.useEffect(() => {
    setSelectedTargetId('pin');
  }, [hole.id]);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleSelectPin = () => {
    setSelectedTargetId('pin');
    onSetAimPosition(hole.pinPosition);
  };

  const handleSelectWaypoint = (wp: (typeof hole.fairwayWaypoints)[0]) => {
    setSelectedTargetId(wp.id);
    onSetAimPosition(wp.position);
  };

  const isAimAtPin = selectedTargetId === 'pin';

  return (
    <div
      id="shot-3d-planner-modal"
      role="region"
      aria-label="3D Shot Planning Controls"
      className="glass-panel border border-[#D4AF37]/45 text-[#F6F3EA] rounded-2xl p-3.5 sm:p-4 max-w-md w-[calc(100vw-24px)] sm:w-full max-h-[54vh] md:max-h-[66vh] overflow-y-auto overflow-x-hidden flex flex-col gap-3 select-none overscroll-contain"
    >
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-xl bg-[#D4AF37] flex items-center justify-center text-[#081510] font-black text-xs tabular-nums">
            #{shotNumber}
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#F6F3EA] flex items-center gap-1.5 leading-none">
              <span>{isShotOnGreen ? 'Green Putt' : shotNumber === 1 ? 'Tee Shot Plan' : `Shot ${shotNumber} Approach`}</span>
              <span
                className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${
                  isBunkerLie
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                    : isShotOnGreen
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                    : 'glass-well text-[#E5C158] border-[#D4AF37]/35'
                }`}
              >
                {lieLabel}
              </span>
            </h3>
            <span className="text-[11px] text-[#A9C0B4] font-medium tabular-nums">
              {Math.round(distanceToPinYards)} yards ({Math.round(distanceToPinYards * 3)} ft) to pin
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {!isShotOnGreen && onJumpToGreenPutt && (
            <button
              type="button"
              onClick={onJumpToGreenPutt}
              title="Practice putting straight on the green"
              className="p-1.5 rounded-lg bg-white/8 hover:bg-white/15 text-[#E5C158] border border-[#D4AF37]/40 transition cursor-pointer text-xs flex items-center gap-1"
            >
              <Sparkles className="w-3 h-3" />
              <span className="text-[10px] font-bold">{t(lang, 'puttGreenBtn')}</span>
            </button>
          )}
          <button
            type="button"
            onClick={onResetHole}
            title="Restart Hole from Tee"
            className="p-1.5 rounded-lg bg-white/8 hover:bg-white/15 text-[#C4D3CB] border border-white/12 transition cursor-pointer text-xs flex items-center gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="text-[10px]">{t(lang, 'resetLabel')}</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            title="Minimize Planner"
            className="p-1.5 rounded-lg bg-white/8 hover:bg-white/15 text-[#C4D3CB] border border-white/12 transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Sand Trap Notice */}
      {isBunkerLie && (
        <div className="bg-amber-500/15 border border-amber-500/40 rounded-xl p-2.5 text-amber-200 text-xs flex items-start gap-2">
          <span className="text-base leading-none">🏖️</span>
          <div>
            <span className="font-extrabold text-amber-300 block">Sand Trap Lie • -30% Power Penalty</span>
            <span className="text-[11px] text-amber-200/90 leading-tight block">
              Heavy sand reduces carry by 30%. Club up or swing firmly.
            </span>
          </div>
        </div>
      )}

      {/* Target Selection */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-wider">
            {t(lang, 'currentAimTarget')}
          </span>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button
            id="btn-target-pin"
            type="button"
            onClick={handleSelectPin}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer border tabular-nums ${
              isAimAtPin
                ? 'bg-[#D4AF37] text-[#081510] border-[#E5C158] font-bold'
                : 'glass-card text-[#C4D3CB] hover:bg-white/10 border-white/12'
            }`}
          >
            <Flag className="w-3.5 h-3.5" />
            <span>{t(lang, 'pinTag')} ({Math.round(distanceToPinYards)}y)</span>
          </button>

          {hole.fairwayWaypoints.map((wp) => {
            const isWp = selectedTargetId === wp.id;
            const wpDist = Math.round(calculateDistanceYards(ballPosition, wp.position));
            return (
              <button
                id={`btn-target-${wp.id}`}
                key={wp.id}
                type="button"
                onClick={() => handleSelectWaypoint(wp)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer border tabular-nums ${
                  isWp
                    ? 'bg-[#D4AF37] text-[#081510] border-[#E5C158] font-bold'
                    : 'glass-card text-[#C4D3CB] hover:bg-white/10 border-white/12'
                }`}
              >
                <Target className="w-3.5 h-3.5" />
                <span>{wp.name} ({wpDist}y)</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Smart Club Engine Suggestion */}
      <div
        id="smart-3d-club-card"
        className="glass-card border border-[#D4AF37]/40 rounded-xl p-2.5 space-y-1.5"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <span className="text-[9px] font-bold uppercase tracking-wider text-[#D4AF37] flex items-center gap-1">
              <Sparkles className="w-3 h-3 flex-shrink-0" />
              <span>{t(lang, 'smartClubEngine')}</span>
            </span>
            <div className="text-xs font-extrabold text-[#F6F3EA] tabular-nums truncate">
              {smartAdvice.recommendedClub.name} @ {smartAdvice.recommendedPowerPercent}% · {t(lang, 'playsLike')} {smartAdvice.effectivePlaysLikeYards}y
            </div>
          </div>

          {!isMatchesOptimal && (
            <button
              id="btn-apply-smart-3d"
              type="button"
              onClick={() => {
                onSelectClub(smartAdvice.recommendedClub);
                onChangePower(smartAdvice.recommendedPowerPercent);
              }}
              className="px-2 py-1 rounded-lg bg-[#D4AF37] hover:bg-[#E5C158] text-[#081510] text-[10px] font-extrabold cursor-pointer whitespace-nowrap flex-shrink-0"
            >
              {t(lang, 'useOptimalBtn')}
            </button>
          )}
        </div>

        <div className="grid grid-cols-4 gap-1 text-center text-[10px] tabular-nums">
          <div className="glass-well rounded-md py-1 px-1 border border-white/10">
            <span className="text-[#A9C0B4] block text-[8px]">REM</span>
            <span className="font-bold text-[#F6F3EA]">{smartAdvice.remainingYards}y</span>
          </div>
          <div className="glass-well rounded-md py-1 px-1 border border-white/10">
            <span className="text-[#A9C0B4] block text-[8px]">ELEV</span>
            <span className="font-bold text-[#E5C158]">
              {smartAdvice.elevationAdjustmentYards > 0 ? `+${smartAdvice.elevationAdjustmentYards}y` : `${smartAdvice.elevationAdjustmentYards}y`}
            </span>
          </div>
          <div className="glass-well rounded-md py-1 px-1 border border-white/10">
            <span className="text-[#A9C0B4] block text-[8px]">WIND</span>
            <span className="font-bold text-[#4ADE80]">
              {smartAdvice.windDistanceAdjustmentYards > 0 ? `+${smartAdvice.windDistanceAdjustmentYards}y` : `${smartAdvice.windDistanceAdjustmentYards}y`}
            </span>
          </div>
          <div className="glass-well rounded-md py-1 px-1 border border-white/10">
            <span className="text-[#A9C0B4] block text-[8px]">LIE</span>
            <span className="font-bold text-[#F3E5AB]">
              {smartAdvice.lieAdjustmentYards > 0 ? `+${smartAdvice.lieAdjustmentYards}y` : '0y'}
            </span>
          </div>
        </div>

        <div className="text-[10px] text-[#C4D3CB] leading-tight">
          {smartAdvice.aimAdvice} · {smartAdvice.swingTechnique}
        </div>
      </div>

      {/* Club Selection */}
      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-wider">
            {t(lang, 'clubSelectedLabel')}
          </span>
          <span className="text-[11px] text-[#A9C0B4] tabular-nums">
            {t(lang, 'typicalLabel')}: <strong className="text-[#F6F3EA]">{selectedClub.typicalCarryYards}y</strong>
          </span>
        </div>
        <select
          id="select-3d-club"
          aria-label="Select club"
          value={selectedClub.id}
          onChange={(e) => {
            const found = DEFAULT_CLUBS.find((c) => c.id === e.target.value);
            if (found) onSelectClub(found);
          }}
          className="glass-well border border-white/12 rounded-xl px-3 py-2 text-xs font-semibold text-[#F6F3EA] focus:outline-none focus:ring-2 focus:ring-[#D4AF37] cursor-pointer"
        >
          {DEFAULT_CLUBS.map((c) => (
            <option key={c.id} value={c.id} className="bg-[#0B1D15] text-[#F6F3EA]">
              {c.name} — {c.typicalCarryYards} yds ({c.loft})
            </option>
          ))}
        </select>
      </div>

      {/* Power Slider */}
      <div className="flex flex-col gap-1.5 glass-card p-2.5 rounded-xl border border-white/12 tabular-nums">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-wider flex items-center gap-1">
            <Zap className="w-3 h-3" />
            {t(lang, 'swingPowerLabel')}: <span className="text-[#F6F3EA] font-black">{powerPercent}%</span>
          </span>
          <span className="text-xs font-extrabold text-[#E5C158]">
            {t(lang, 'estCarryLabel')} ~{estimatedCarry} yds
          </span>
        </div>

        <input
          id="input-3d-power-slider"
          aria-label="Swing power percentage"
          type="range"
          min={50}
          max={115}
          step={1}
          value={powerPercent}
          onChange={(e) => onChangePower(Number(e.target.value))}
          className="w-full h-2 bg-black/35 rounded-lg cursor-pointer"
        />

        <div className="flex items-center justify-between text-[10px] text-[#A9C0B4] px-0.5">
          <span>50% Touch</span>
          <span>85% Smooth</span>
          <span>100% Full</span>
          <span>115% Max</span>
        </div>
      </div>

      {/* Shot Shape */}
      {isShotOnGreen ? (
        <div className="glass-card border border-white/12 rounded-xl p-2.5 text-[11px] text-[#C4D3CB]">
          {t(lang, 'puttRollNote')}
        </div>
      ) : (
        <div className="flex flex-col gap-1.5">
          <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-wider">
            {t(lang, 'shotShapeLabel')}
          </span>
          <div className="grid grid-cols-5 gap-1.5">
            {SHAPE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeShape(opt.id)}
                className={`py-1.5 px-1 rounded-lg text-[11px] font-bold transition border cursor-pointer text-center ${
                  shape === opt.id
                    ? 'bg-[#D4AF37] text-[#081510] border-[#E5C158]'
                    : 'glass-card text-[#C4D3CB] hover:bg-white/10 border-white/12'
                }`}
                title={opt.description}
              >
                <span>{t(lang, opt.key)}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Wind Info Bar */}
      <div className="flex items-center justify-between glass-well px-3 py-2 rounded-xl text-[11px] border border-white/10 tabular-nums">
        <div className="flex items-center gap-1.5 text-[#C4D3CB]">
          <Wind className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>
            {t(lang, 'windWord')}: <strong className="text-[#F6F3EA]">{wind.speedMph} mph {azimuthToCardinal(wind.directionDegrees)}</strong>
          </span>
        </div>
        <span className="text-[10px] text-[#E5C158] font-semibold truncate max-w-[145px] sm:max-w-[170px] min-w-0">
          {isShotOnGreen ? t(lang, 'turfRollUnaffected') : smartAdvice.aimAdvice}
        </span>
      </div>

      {/* Hit Ball Button */}
      <button
        type="button"
        id="btn-3d-hit-ball"
        onClick={onHitBall}
        disabled={isHitting}
        className={`w-full py-3 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg transition cursor-pointer tabular-nums ${
          isHitting
            ? 'bg-[#D4AF37]/50 text-[#081510] cursor-not-allowed'
            : 'bg-[#D4AF37] hover:bg-[#E5C158] text-[#081510]'
        }`}
      >
        <Play className="w-4 h-4 fill-current" />
        <span>{isShotOnGreen ? `${t(lang, 'rollPuttBtn')} (~${estimatedCarry} yds)` : `${t(lang, 'hitBallBtn')} (~${estimatedCarry} yds)`}</span>
      </button>
    </div>
  );
};
