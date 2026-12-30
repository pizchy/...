import React, { useState } from 'react';
import {
  GolfHole,
  LatLngLiteral,
  ShotShape,
  WindCondition,
  PracticeShotResult,
} from '../types/golf';
import { calculateDistanceYards, isPositionInSandTrap, isPositionOnGreen, simulatePracticeShot } from '../utils/geo';
import { analyzeSmartClubRecommendation, BallLie } from '../utils/clubEngine';
import { useClubSystem } from '../context/ClubSystemContext';
import { t } from '../utils/i18n';
import {
  Zap,
  RotateCcw,
  Play,
  Wind,
  Flag,
  Target,
  X,
  ArrowUp,
  ArrowUpLeft,
  ArrowUpRight,
  CornerUpLeft,
  CornerUpRight,
  ArrowRight,
  Trophy,
  History,
  AlertTriangle,
  Sparkles,
} from 'lucide-react';

interface PracticeShotPanelProps {
  hole: GolfHole;
  ballPosition: LatLngLiteral;
  aimPosition: LatLngLiteral;
  pinPosition?: LatLngLiteral;
  onSetAimPosition: (pos: LatLngLiteral) => void;
  shotNumber: number;
  shotHistory: PracticeShotResult[];
  wind: WindCondition;
  shotResult: PracticeShotResult | null;
  isHitting: boolean;
  onExecuteShot: (result: PracticeShotResult) => void;
  onPlayNextShot: () => void;
  onReplayShot: () => void;
  onResetCurrentShot: () => void;
  onRetakeOBShot?: () => void;
  onResetHole: () => void;
  onClose: () => void;
}

export const PracticeShotPanel: React.FC<PracticeShotPanelProps> = ({
  hole,
  ballPosition,
  aimPosition,
  pinPosition,
  onSetAimPosition,
  shotNumber,
  shotHistory,
  wind,
  shotResult,
  isHitting,
  onExecuteShot,
  onPlayNextShot,
  onReplayShot,
  onResetCurrentShot,
  onRetakeOBShot,
  onResetHole,
  onClose,
}) => {
  const { lang } = useClubSystem();
  const [powerPercent, setPowerPercent] = useState<number>(100);
  const [shape, setShape] = useState<ShotShape>('straight');
  const [showHistory, setShowHistory] = useState<boolean>(false);

  const activePin = pinPosition || hole.pinPosition;
  const aimedDistance = calculateDistanceYards(ballPosition, aimPosition);
  const distanceToPin = calculateDistanceYards(ballPosition, activePin);
  const isAimedAtPin =
    Math.abs(aimPosition.lat - activePin.lat) < 0.00003 &&
    Math.abs(aimPosition.lng - activePin.lng) < 0.00003;

  const isShortGame = aimedDistance <= 35;
  const isPutting = aimedDistance <= 15;

  let shotTypeLabel = `Shot ${shotNumber}: Tee Shot`;
  if (shotNumber === 2) {
    shotTypeLabel = isShortGame ? 'Shot 2: Approach / Pitch' : 'Shot 2: Fairway Approach';
  } else if (shotNumber >= 3) {
    shotTypeLabel = isPutting ? `Shot ${shotNumber}: Putt` : `Shot ${shotNumber}: Recovery / Chip`;
  }

  const detectedLie: BallLie =
    shotNumber === 1
      ? 'tee'
      : isPositionOnGreen(ballPosition, hole)
        ? 'green'
        : isPositionInSandTrap(ballPosition, hole)
          ? 'bunker'
          : 'fairway';

  const smartAdvice = analyzeSmartClubRecommendation({
    fromPos: ballPosition,
    toPos: aimPosition,
    hole,
    wind,
    lie: detectedLie,
  });

  const forecastResult = simulatePracticeShot(
    ballPosition,
    aimPosition,
    powerPercent,
    shape,
    hole,
    wind,
    shotNumber,
    detectedLie
  );

  const handleHitBall = () => {
    if (isHitting) return;
    const result = simulatePracticeShot(
      ballPosition,
      aimPosition,
      powerPercent,
      shape,
      hole,
      wind,
      shotNumber
    );
    onExecuteShot(result);
  };

  const handleAimAtCup = () => {
    onSetAimPosition(activePin);
  };

  const SHAPE_OPTIONS: {
    shape: ShotShape;
    label: string;
    description: string;
    icon: React.ReactNode;
  }[] = [
    {
      shape: 'hook',
      label: t(lang, 'shapeHook'),
      description: 'Heavy Left Curve',
      icon: <CornerUpLeft className="w-4 h-4 text-[#F87171]" />,
    },
    {
      shape: 'draw',
      label: t(lang, 'shapeDraw'),
      description: 'Gentle Left Turn',
      icon: <ArrowUpLeft className="w-4 h-4 text-[#E5C158]" />,
    },
    {
      shape: 'straight',
      label: t(lang, 'shapeStraight'),
      description: 'True Center Flight',
      icon: <ArrowUp className="w-4 h-4 text-[#E5C158]" />,
    },
    {
      shape: 'fade',
      label: t(lang, 'shapeFade'),
      description: 'Gentle Right Turn',
      icon: <ArrowUpRight className="w-4 h-4 text-[#E5C158]" />,
    },
    {
      shape: 'slice',
      label: t(lang, 'shapeSlice'),
      description: 'Heavy Right Curve',
      icon: <CornerUpRight className="w-4 h-4 text-[#F87171]" />,
    },
  ];

  return (
    <div
      id="practice-shot-panel"
      className="glass-panel border border-[#D4AF37]/40 text-[#F6F3EA] rounded-2xl p-4 sm:p-5 flex flex-col gap-3.5 max-w-full select-none max-h-[58vh] md:max-h-[68vh] overflow-y-auto"
    >
      {/* Mobile Drawer Grab Pill */}
      <div className="md:hidden -mt-1 pb-1 flex justify-center cursor-pointer" onClick={onClose}>
        <div className="w-10 h-1 rounded-full bg-white/25" />
      </div>

      {/* Header Bar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-xl bg-[#D4AF37] text-[#081510] flex items-center justify-center font-black text-xs shadow-sm">
            <Zap className="w-4 h-4 fill-current" />
          </div>
          <div>
            <h2 className="text-sm font-black text-[#F6F3EA] tracking-tight flex items-center gap-1.5">
              <span>{t(lang, 'practiceStudioTitle')}</span>
              <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-md glass-well text-[#E5C158] border border-[#D4AF37]/35 tabular-nums">
                #{shotNumber} • {t(lang, 'parLabel')} {hole.par}
              </span>
            </h2>
            <p className="text-[11px] text-[#A9C0B4]">
              {shotTypeLabel} • {t(lang, 'fullHoleSim')}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {shotHistory.length > 0 && (
            <button
              onClick={() => setShowHistory(!showHistory)}
              className={`p-1.5 rounded-xl border text-xs font-bold transition flex items-center gap-1 cursor-pointer ${
                showHistory
                  ? 'bg-[#D4AF37] text-[#081510] border-[#E5C158]'
                  : 'bg-white/8 hover:bg-white/15 text-[#C4D3CB] border-white/12'
              }`}
              title="Toggle Shot History"
            >
              <History className="w-3.5 h-3.5" />
              <span className="text-[10px] tabular-nums">{shotHistory.length}</span>
            </button>
          )}

          <button
            id="btn-close-practice-shot"
            onClick={onClose}
            className="p-1.5 rounded-xl bg-white/8 hover:bg-white/15 text-[#C4D3CB] hover:text-[#F6F3EA] transition cursor-pointer border border-white/12"
            title="Exit Practice Mode"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Shot History Drawer */}
      {showHistory && shotHistory.length > 0 && (
        <div className="glass-well border border-white/10 rounded-xl p-3 space-y-2 text-xs text-[#F6F3EA]">
          <div className="flex items-center justify-between font-bold border-b border-white/10 pb-1">
            <span>{t(lang, 'holePrefix')} {hole.holeNumber} · {t(lang, 'shotHistoryTitle')}</span>
            <span className="text-[11px] text-[#E5C158] tabular-nums">
              {shotHistory.length}
            </span>
          </div>
          <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
            {shotHistory.map((h) => (
              <div
                key={`h-${h.shotNumber}`}
                className="flex items-center justify-between glass-card px-2.5 py-1.5 rounded-lg border border-white/10 tabular-nums"
              >
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-[#D4AF37] text-[#081510] text-[9px] font-black flex items-center justify-center">
                    {h.shotNumber}
                  </span>
                  <span className="font-semibold text-[#F6F3EA]">
                    {h.actualCarryYards} yds carry
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[#9FB5A8] text-[11px]">
                  <span className="capitalize font-medium">{h.lie}</span>
                  <span>•</span>
                  <span>{h.distanceToPinFeet} ft to pin</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Target Aim Info & Live Forecast */}
      <div className="grid grid-cols-2 gap-2.5 tabular-nums">
        <div className="glass-card border border-white/12 rounded-xl p-2.5">
          <span className="text-[9px] font-bold uppercase tracking-wider text-[#D4AF37]">
            {t(lang, 'currentAimTarget')}
          </span>
          <div className="text-xl font-black text-[#F6F3EA] leading-tight mt-0.5">
            {aimedDistance < 10 ? `${Math.round(aimedDistance * 3)} FT` : `${aimedDistance} YDS`}
          </div>
          <div className="text-[10px] font-semibold truncate mt-0.5 flex items-center gap-1">
            {isAimedAtPin ? (
              <span className="flex items-center gap-1 text-[#E5C158]">
                <Flag className="w-3 h-3" /> {t(lang, 'aimedAtCup')}
              </span>
            ) : (
              <span className="text-[#A9C0B4]">{t(lang, 'customAim')}</span>
            )}
          </div>

          {!isAimedAtPin && (
            <button
              onClick={handleAimAtCup}
              className="mt-1.5 text-[9px] font-bold text-[#081510] bg-[#D4AF37] hover:bg-[#E5C158] px-2 py-0.5 rounded-md flex items-center gap-1 transition cursor-pointer"
            >
              <Target className="w-2.5 h-2.5" /> {t(lang, 'aimPinLabel')} ({distanceToPin}y)
            </button>
          )}
        </div>

        <div className="glass-card border border-white/12 rounded-xl p-2.5">
          <span className="text-[9px] font-bold uppercase tracking-wider text-[#D4AF37]">
            {t(lang, 'simulatedCarry')}
          </span>
          <div className="text-xl font-black text-[#E5C158] leading-tight mt-0.5">
            {forecastResult.actualCarryYards < 10 && aimedDistance < 10
              ? `${Math.round(forecastResult.actualCarryYards * 3)} FT`
              : `${forecastResult.actualCarryYards} YDS`}
          </div>
          <div className="text-[11px] text-[#C4D3CB] font-medium flex items-center gap-1 mt-0.5">
            <Wind className="w-3 h-3 text-[#D4AF37]" />
            <span>{wind.speedMph} mph {t(lang, 'windWord')}</span>
          </div>
        </div>
      </div>

      {/* Smart Club Engine Suggestion */}
      {!shotResult && (
        <div
          id="smart-practice-club-bar"
          className="glass-card border border-[#D4AF37]/40 rounded-xl p-2.5 space-y-1.5"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <span className="text-[9px] font-bold uppercase tracking-wider text-[#D4AF37] flex items-center gap-1">
                <Sparkles className="w-3 h-3 flex-shrink-0" />
                <span>{t(lang, 'smartClubEngine')} ({detectedLie})</span>
              </span>
              <div className="text-xs font-extrabold text-[#F6F3EA] tabular-nums truncate">
                {smartAdvice.recommendedClub.name} · {smartAdvice.recommendedPowerPercent}% · Plays {smartAdvice.effectivePlaysLikeYards}y
              </div>
            </div>
            <button
              id="btn-apply-smart-practice"
              type="button"
              onClick={() => setPowerPercent(smartAdvice.recommendedPowerPercent)}
              className="px-2 py-1 rounded-lg bg-[#D4AF37] hover:bg-[#E5C158] text-[#081510] text-[10px] font-extrabold cursor-pointer whitespace-nowrap flex-shrink-0"
            >
              Use {smartAdvice.recommendedPowerPercent}%
            </button>
          </div>
          <div className="text-[10px] text-[#A9C0B4] flex items-center justify-between gap-2 tabular-nums">
            <span className="truncate">{smartAdvice.aimAdvice}</span>
            <span className="flex-shrink-0 text-[#C4D3CB]">
              Elev {smartAdvice.elevationAdjustmentYards > 0 ? `+${smartAdvice.elevationAdjustmentYards}` : smartAdvice.elevationAdjustmentYards}y · Wind {smartAdvice.windDistanceAdjustmentYards > 0 ? `+${smartAdvice.windDistanceAdjustmentYards}` : smartAdvice.windDistanceAdjustmentYards}y
            </span>
          </div>
        </div>
      )}

      {/* Pre-hit Setup */}
      {!shotResult && (
        <>
          <div className="space-y-1.5 glass-card border border-white/12 rounded-xl p-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#F6F3EA]">
                {isPutting ? t(lang, 'puttingStrokePower') : t(lang, 'swingPowerLabel')}
              </span>
              <span className="font-black font-mono text-sm text-[#E5C158] glass-well px-2.5 py-0.5 rounded-lg border border-white/10 tabular-nums">
                {powerPercent}%
              </span>
            </div>

            <input
              id="practice-power-slider"
              type="range"
              aria-label={isPutting ? 'Putting stroke power percentage' : 'Swing power percentage'}
              aria-valuemin={isPutting ? 20 : 50}
              aria-valuemax={120}
              aria-valuenow={powerPercent}
              min={isPutting ? '20' : '50'}
              max="120"
              step="1"
              value={powerPercent}
              disabled={isHitting}
              onChange={(e) => setPowerPercent(Number(e.target.value))}
              className="w-full cursor-pointer h-2 bg-black/35 rounded-lg"
            />

            <div className="grid grid-cols-4 gap-1.5 pt-1">
              {[
                { label: isPutting ? '50% Lag' : '75% Touch', val: isPutting ? 50 : 75 },
                { label: '90% Smooth', val: 90 },
                { label: '100% Full', val: 100 },
                { label: '115% Boost', val: 115 },
              ].map((preset) => (
                <button
                  key={preset.val}
                  type="button"
                  disabled={isHitting}
                  onClick={() => setPowerPercent(preset.val)}
                  className={`py-1 rounded-lg text-[10px] font-bold transition border cursor-pointer tabular-nums ${
                    powerPercent === preset.val
                      ? 'bg-[#D4AF37] text-[#081510] border-[#E5C158]'
                      : 'glass-well text-[#C4D3CB] hover:text-[#F6F3EA] hover:bg-white/10 border-white/10'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {!isPutting && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#F6F3EA]">{t(lang, 'shotShapeLabel')}</span>
                <span className="text-[11px] font-semibold text-[#E5C158]">
                  {shape === 'straight'
                    ? t(lang, 'deadStraight')
                    : shape === 'fade' || shape === 'slice'
                    ? t(lang, 'curvesRight')
                    : t(lang, 'curvesLeft')}
                </span>
              </div>

              <div className="grid grid-cols-5 gap-1.5">
                {SHAPE_OPTIONS.map((opt) => {
                  const isActive = shape === opt.shape;
                  return (
                    <button
                      key={opt.shape}
                      type="button"
                      disabled={isHitting}
                      onClick={() => setShape(opt.shape)}
                      className={`py-2 px-1 rounded-xl text-center flex flex-col items-center gap-1 transition cursor-pointer border ${
                        isActive
                          ? 'bg-[#D4AF37] text-[#081510] border-[#E5C158] font-black'
                          : 'glass-card hover:bg-white/10 text-[#F6F3EA] border-white/12'
                      }`}
                    >
                      <span className="text-base">{opt.shape === 'hook' ? '↰' : opt.shape === 'draw' ? '↖' : opt.shape === 'straight' ? '↑' : opt.shape === 'fade' ? '↗' : '↱'}</span>
                      <span className={`text-[11px] font-bold ${isActive ? 'text-[#081510]' : 'text-[#F6F3EA]'}`}>
                        {opt.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <button
            id="btn-hit-practice-shot"
            type="button"
            disabled={isHitting}
            onClick={handleHitBall}
            className={`w-full py-3 px-4 rounded-xl text-sm font-black flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer tabular-nums ${
              isHitting
                ? 'bg-[#D4AF37]/50 text-[#081510] cursor-wait'
                : 'bg-[#D4AF37] hover:bg-[#E5C158] text-[#081510] border border-[#E5C158]'
            }`}
          >
            {isHitting ? (
              <>
                <div className="w-4 h-4 border-2 border-[#081510] border-t-transparent rounded-full animate-spin" />
                <span>{t(lang, 'ballInFlight')}</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                <span>
                  {t(lang, 'hitShotLabel')} {shotNumber} (
                  {forecastResult.actualCarryYards < 10 && aimedDistance < 10
                    ? `${Math.round(forecastResult.actualCarryYards * 3)} FT`
                    : `${forecastResult.actualCarryYards} ${t(lang, 'ydsLabel')}`}
                  )
                </span>
              </>
            )}
          </button>
        </>
      )}

      {/* Result Card After Shot Lands */}
      {shotResult && (
        <div className="glass-card border border-[#D4AF37]/40 rounded-xl p-3.5 space-y-3">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-2">
              <span
                className={`text-[10px] font-black px-2 py-0.5 rounded-md uppercase border ${
                  shotResult.lie === 'holed'
                    ? 'bg-[#D4AF37] text-[#081510] border-[#E5C158]'
                    : shotResult.lie === 'green'
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                    : shotResult.lie === 'bunker'
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                    : shotResult.lie === 'ocean'
                    ? 'bg-red-500/20 text-red-300 border-red-500/40'
                    : 'glass-well text-[#E5C158] border-[#D4AF37]/35'
                }`}
              >
                Lie: {shotResult.lie}
              </span>
              <span className="text-xs font-bold text-[#F6F3EA]">
                {shotResult.feedbackTitle}
              </span>
            </div>

            <span className="text-xs font-extrabold text-[#E5C158] tabular-nums">
              {shotResult.lie === 'holed' ? t(lang, 'inCupBadge') : `${shotResult.distanceToPinFeet} FT`}
            </span>
          </div>

          <p className="text-xs text-[#D5E2DA] leading-relaxed">
            {shotResult.feedbackDescription}
          </p>

          <div className="grid grid-cols-3 gap-2 text-center text-xs tabular-nums">
            <div className="glass-well p-1.5 rounded-lg border border-white/10">
              <span className="text-[9px] text-[#D4AF37] block font-bold">{t(lang, 'carryCap')}</span>
              <span className="font-extrabold text-[#F6F3EA]">
                {shotResult.actualCarryYards} yds
              </span>
            </div>
            <div className="glass-well p-1.5 rounded-lg border border-white/10">
              <span className="text-[9px] text-[#D4AF37] block font-bold">{t(lang, 'lateralCap')}</span>
              <span className="font-extrabold text-[#F6F3EA]">
                {shotResult.lateralDispersionYards === 0
                  ? '0 yds'
                  : `${Math.abs(shotResult.lateralDispersionYards)}y ${
                      shotResult.lateralDispersionYards > 0 ? 'R' : 'L'
                    }`}
              </span>
            </div>
            <div className="glass-well p-1.5 rounded-lg border border-white/10">
              <span className="text-[9px] text-[#D4AF37] block font-bold">{t(lang, 'remainingCap')}</span>
              <span className="font-extrabold text-[#F6F3EA]">
                {shotResult.distanceToPinYards} yds
              </span>
            </div>
          </div>

          {shotResult.lie === 'out_of_bounds' ? (
            <div className="bg-rose-500/15 border border-rose-500/40 rounded-xl p-3 text-center space-y-2">
              <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-rose-300">
                <AlertTriangle className="w-4 h-4 text-rose-400" />
                <span>{t(lang, 'obLostTitle')}</span>
              </div>
              <button
                type="button"
                id="btn-retake-ob-practice"
                onClick={onRetakeOBShot || onResetCurrentShot}
                className="w-full py-2.5 px-3 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-black text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t(lang, 'retakePenaltyCta')}</span>
              </button>
            </div>
          ) : shotResult.lie !== 'holed' ? (
            <button
              id="btn-play-next-shot"
              type="button"
              onClick={onPlayNextShot}
              className="w-full py-2.5 px-4 rounded-xl text-sm font-black bg-[#D4AF37] hover:bg-[#E5C158] text-[#081510] flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
            >
              <span>{t(lang, 'playNextShotLabel')} (#{shotNumber + 1})</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <div className="glass-well border border-[#D4AF37]/40 rounded-xl p-3 text-center space-y-2">
              <div className="flex items-center justify-center gap-2 text-sm font-black text-[#E5C158]">
                <Trophy className="w-5 h-5" />
                <span>{t(lang, 'holePrefix')} {hole.holeNumber} {t(lang, 'holeFinishedPrefix')} {shotNumber}</span>
              </div>
              <button
                type="button"
                onClick={onResetHole}
                className="w-full py-2 px-4 rounded-lg text-xs font-black bg-[#D4AF37] text-[#081510] hover:bg-[#E5C158] transition cursor-pointer"
              >
                {t(lang, 'playAgainTeeCta')}
              </button>
            </div>
          )}

          <div className="grid grid-cols-3 gap-2">
            <button
              id="btn-retake-shot"
              type="button"
              onClick={onResetCurrentShot}
              className="py-2 px-2 rounded-lg text-xs font-bold glass-well hover:bg-white/12 text-[#C4D3CB] border border-white/12 flex items-center justify-center gap-1 transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t(lang, 'retakeBtn')}</span>
            </button>
            <button
              id="btn-replay-shot"
              type="button"
              onClick={onReplayShot}
              className="py-2 px-2 rounded-lg text-xs font-bold glass-well hover:bg-white/12 text-[#C4D3CB] border border-white/12 flex items-center justify-center gap-1 transition cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>{t(lang, 'replayBtn')}</span>
            </button>
            <button
              id="btn-reset-hole"
              type="button"
              onClick={onResetHole}
              className="py-2 px-2 rounded-lg text-xs font-bold glass-well hover:bg-white/12 text-rose-300 border border-white/12 flex items-center justify-center gap-1 transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t(lang, 'resetTeeBtn')}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
