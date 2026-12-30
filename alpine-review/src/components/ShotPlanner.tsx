import React, { useState } from 'react';
import {
  GolfHole,
  LatLngLiteral,
  Club,
  WindCondition,
  TeeOption,
  StrategyType,
} from '../types/golf';
import {
  calculateDistanceYards,
  calculateBearing,
  calculateEffectiveYardage,
  getDetailedClubAdvice,
  getElevationAtDistance,
} from '../utils/geo';
import {
  analyzeSmartClubRecommendation,
  BallLie,
} from '../utils/clubEngine';
import { azimuthToCardinal } from '../utils/atmosphere';
import {
  Wind,
  Shield,
  Zap,
  Crosshair,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Target,
  Flag,
  X,
  Trophy,
} from 'lucide-react';
import { useClubSystem } from '../context/ClubSystemContext';
import { getHeritageTipForHole } from '../data/alpineClubData';
import { t } from '../utils/i18n';

interface ShotPlannerProps {
  hole: GolfHole;
  teePosition: LatLngLiteral;
  targetPosition: LatLngLiteral;
  pinPosition: LatLngLiteral;
  selectedTee: TeeOption;
  onSelectTee: (tee: TeeOption) => void;
  onSetTarget: (pos: LatLngLiteral) => void;
  wind: WindCondition;
  onUpdateWind: (wind: WindCondition) => void;
  strategy: StrategyType;
  onSelectStrategy: (strat: StrategyType) => void;
  layupPosition: LatLngLiteral;
  onSetLayupPosition: (pos: LatLngLiteral) => void;
  activeEditingShot: 1 | 2;
  onSetActiveEditingShot: (shot: 1 | 2) => void;
  onOpenPracticeShot?: () => void;
  onCloseMobile?: () => void;
  stimpmeter?: number;
}

const LIE_OPTIONS: { id: BallLie; key: 'lieTee' | 'lieFairway' | 'lieRough' | 'lieBunker' | 'lieGreen' }[] = [
  { id: 'tee', key: 'lieTee' },
  { id: 'fairway', key: 'lieFairway' },
  { id: 'rough', key: 'lieRough' },
  { id: 'bunker', key: 'lieBunker' },
  { id: 'green', key: 'lieGreen' },
];

const WIND_COMPASS_DIRECTIONS: { label: string; deg: number }[] = [
  { label: 'N', deg: 0 },
  { label: 'NE', deg: 45 },
  { label: 'E', deg: 90 },
  { label: 'SE', deg: 135 },
  { label: 'S', deg: 180 },
  { label: 'SW', deg: 225 },
  { label: 'W', deg: 270 },
  { label: 'NW', deg: 315 },
];

export const ShotPlanner: React.FC<ShotPlannerProps> = ({
  hole,
  teePosition,
  targetPosition,
  pinPosition,
  onSetTarget,
  wind,
  onUpdateWind,
  strategy,
  onSelectStrategy,
  layupPosition,
  onSetLayupPosition,
  activeEditingShot,
  onSetActiveEditingShot,
  onOpenPracticeShot,
  onCloseMobile,
  stimpmeter = 10.5,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(true);
  const [selectedLie, setSelectedLie] = useState<BallLie>('tee');
  const [selectedClubOverride, setSelectedClubOverride] = useState<Club | null>(null);
  const [showWindControl, setShowWindControl] = useState(false);
  const [hoveredStrategy, setHoveredStrategy] = useState<'2-shot' | '3-shot' | null>(null);
  const { lang, heritageMode, toggleHeritageMode } = useClubSystem();
  const heritageTip = getHeritageTipForHole(hole.holeNumber);

  React.useEffect(() => {
    if (strategy === '3-shot' && activeEditingShot === 2) {
      setSelectedLie('fairway');
    } else {
      setSelectedLie('tee');
    }
  }, [hole.id, strategy, activeEditingShot]);

  const strategyInfo =
    strategy === '2-shot'
      ? hole.strategies?.twoShot
      : hole.strategies?.threeShot;

  const teeToGreenYards = calculateDistanceYards(teePosition, targetPosition);
  const greenToPinYards = calculateDistanceYards(targetPosition, pinPosition);
  const greenToPinFeet = Math.max(3, Math.round(greenToPinYards * 3));
  const pinYardsFromTee = calculateDistanceYards(teePosition, pinPosition);

  const teeToLayupYards = calculateDistanceYards(teePosition, layupPosition);
  const layupToGreenYards = calculateDistanceYards(layupPosition, targetPosition);

  const teeElevFeet = getElevationAtDistance(hole, 0).elevationFeet;
  const layupElevFeet = getElevationAtDistance(hole, teeToLayupYards).elevationFeet;
  const targetElevFeet = getElevationAtDistance(hole, teeToGreenYards).elevationFeet;

  const shot1Bearing2Shot = calculateBearing(teePosition, targetPosition);
  const shot1ElevDiffYards2Shot = (targetElevFeet - teeElevFeet) / 3;
  const shot1Effective2Shot = calculateEffectiveYardage(
    teeToGreenYards,
    shot1Bearing2Shot,
    shot1ElevDiffYards2Shot,
    wind
  );
  const shot1ClubAdvice2Shot = getDetailedClubAdvice(
    teeToGreenYards,
    shot1Effective2Shot.effectiveYards,
    wind
  );

  const shot1Bearing3Shot = calculateBearing(teePosition, layupPosition);
  const shot1ElevDiffYards3Shot = (layupElevFeet - teeElevFeet) / 3;
  const shot1Effective3Shot = calculateEffectiveYardage(
    teeToLayupYards,
    shot1Bearing3Shot,
    shot1ElevDiffYards3Shot,
    wind
  );

  const shot2Bearing3Shot = calculateBearing(layupPosition, targetPosition);
  const shot2ElevDiffYards3Shot = (targetElevFeet - layupElevFeet) / 3;
  const shot2Effective3Shot = calculateEffectiveYardage(
    layupToGreenYards,
    shot2Bearing3Shot,
    shot2ElevDiffYards3Shot,
    wind
  );

  const is2Shot = strategy === '2-shot';
  const smartFromPos = !is2Shot && activeEditingShot === 2 ? layupPosition : teePosition;
  const smartToPos = !is2Shot && activeEditingShot === 1 ? layupPosition : targetPosition;
  const smartAdvice = analyzeSmartClubRecommendation({
    fromPos: smartFromPos,
    toPos: smartToPos,
    hole,
    wind,
    lie: selectedLie,
    stimpmeter,
  });

  const activeClubAdvice = selectedClubOverride?.name || smartAdvice.recommendedClub.name;

  const windPresets: {
    key: 'windCalmMorning' | 'windGulfBreeze' | 'windAfternoonGusts' | 'windMonsoonSquall';
    label: string;
    speed: number;
    deg: number;
    icon: string;
  }[] = [
    { key: 'windCalmMorning', label: 'Calm Morning', speed: 2, deg: 210, icon: '☀️' },
    { key: 'windGulfBreeze', label: 'Gulf Breeze', speed: 10, deg: 205, icon: '🌴' },
    { key: 'windAfternoonGusts', label: 'Afternoon Gusts', speed: 18, deg: 225, icon: '💨' },
    { key: 'windMonsoonSquall', label: 'Monsoon Squall', speed: 28, deg: 240, icon: '🌧️' },
  ];

  return (
    <div
      id="shot-planner-panel"
      className={`glass-panel border border-[#D4AF37]/35 text-[#F6F3EA] rounded-2xl flex flex-col transition-all duration-200 overflow-hidden ${
        isCollapsed ? '' : 'max-h-[58vh] md:max-h-[68vh]'
      }`}
    >
      {/* Mobile Drawer Grab Pill */}
      <div className="md:hidden pt-2 pb-0.5 flex justify-center cursor-pointer" onClick={() => setIsCollapsed(!isCollapsed)}>
        <div className="w-10 h-1 rounded-full bg-white/25" />
      </div>

      {/* Header */}
      <div
        className={`flex items-start justify-between gap-2 p-4 flex-shrink-0 z-10 transition-all ${
          isCollapsed
            ? 'pb-3.5 bg-transparent cursor-pointer'
            : 'pb-3 border-b border-white/10 sticky top-0 glass-panel-sticky'
        }`}
        onClick={() => {
          if (isCollapsed) setIsCollapsed(false);
        }}
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 text-[#D4AF37] text-[10px] font-bold uppercase tracking-[0.2em]">
            <Crosshair className="w-3.5 h-3.5 flex-shrink-0" />
            <span>{t(lang, 'shotTrajectoryTitle')}</span>
          </div>
          <div className="flex items-center gap-2 mt-0.5">
            <h3 className="text-base font-bold tracking-tight text-[#F6F3EA] font-serif-natural truncate">
              {t(lang, 'holePrefix')} #{hole.holeNumber} — {hole.holeName}
            </h3>
            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase glass-well text-[#E5C158] border border-[#D4AF37]/35 tabular-nums flex-shrink-0">
              {t(lang, 'parLabel')} {hole.par}
            </span>
          </div>

          {isCollapsed && (
            <div className="flex flex-wrap items-center gap-2 mt-1.5 text-xs text-[#C4D3CB] font-medium tabular-nums">
              <span className="font-bold glass-well text-[#E5C158] px-2 py-0.5 rounded-md border border-[#D4AF37]/35">
                {activeClubAdvice} · {smartAdvice.recommendedPowerPercent}%
              </span>
              <span>•</span>
              <span>
                {is2Shot
                  ? `${smartAdvice.remainingYards} ${t(lang, 'ydsLabel')} (${t(lang, 'playsLike')} ${smartAdvice.effectivePlaysLikeYards})`
                  : `${teeToLayupYards}y Layup + ${layupToGreenYards}y Pitch`}
              </span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-1.5 flex-shrink-0">
          <button
            id="btn-toggle-shot-planner"
            onClick={(e) => {
              e.stopPropagation();
              setIsCollapsed(!isCollapsed);
            }}
            className="p-2 rounded-xl bg-white/8 hover:bg-white/15 text-[#D4AF37] transition border border-white/12 flex items-center justify-center cursor-pointer shadow-xs flex-shrink-0"
            title={isCollapsed ? 'Expand Shot Planner' : 'Hide / Fold Shot Planner'}
            aria-label={isCollapsed ? 'Expand Shot Planner' : 'Hide / Fold Shot Planner'}
          >
            {isCollapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
          </button>
          {onCloseMobile && (
            <button
              id="btn-close-shot-planner-mobile"
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onCloseMobile();
              }}
              className="p-2 rounded-xl bg-white/8 hover:bg-white/15 text-[#C4D3CB] hover:text-[#F6F3EA] transition border border-white/12 flex items-center justify-center cursor-pointer shadow-xs flex-shrink-0"
              title="Close Shot Planner"
              aria-label="Close Shot Planner"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {!isCollapsed && (
        <div className="overflow-y-auto p-4 pt-3 space-y-3.5 flex-1 overscroll-contain">
          {/* Strategy Mode Switcher */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#9FB5A8]">
                {t(lang, 'selectHoleStrategy')}
              </span>
              <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-md glass-well text-[#E5C158] border border-[#D4AF37]/35">
                {t(lang, 'targetLabel')} {strategyInfo?.targetScore || (is2Shot ? t(lang, 'birdieHunt') : t(lang, 'tacticalParEven'))}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 glass-well p-1 rounded-xl border border-white/10">
              <div className="relative">
                <button
                  id="btn-strategy-2shot"
                  type="button"
                  onMouseEnter={() => setHoveredStrategy('2-shot')}
                  onMouseLeave={() => setHoveredStrategy(null)}
                  onClick={() => {
                    onSelectStrategy('2-shot');
                    setSelectedClubOverride(null);
                    onSetActiveEditingShot(1);
                    onSetTarget(pinPosition);
                  }}
                  className={`w-full py-2 px-3 rounded-lg text-xs font-bold transition flex flex-col items-center gap-0.5 cursor-pointer text-center border ${
                    is2Shot
                      ? 'bg-[#D4AF37] text-[#081510] border-[#E5C158] shadow-md'
                      : 'border-transparent text-[#C4D3CB] hover:text-[#F6F3EA] hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5" />
                    <span>{t(lang, 'twoShotRun')}</span>
                  </div>
                  <span className={`text-[10px] font-medium ${is2Shot ? 'text-[#081510]/80' : 'text-[#8FA89B]'}`}>
                    {t(lang, 'birdieHunt')}
                  </span>
                </button>

                {hoveredStrategy === '2-shot' && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 p-2 glass-panel text-[#F6F3EA] rounded-xl border border-[#D4AF37]/40 z-30 pointer-events-none text-center">
                    <div className="flex items-center justify-center gap-1 text-[11px] font-bold text-[#E5C158]">
                      <Sparkles className="w-3 h-3 flex-shrink-0" />
                      <span>{t(lang, 'twoShotTooltip')}</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="relative">
                <button
                  id="btn-strategy-3shot"
                  type="button"
                  onMouseEnter={() => setHoveredStrategy('3-shot')}
                  onMouseLeave={() => setHoveredStrategy(null)}
                  onClick={() => {
                    onSelectStrategy('3-shot');
                    setSelectedClubOverride(null);
                    onSetActiveEditingShot(1);
                    if (hole.defaultLayupPosition) {
                      onSetLayupPosition(hole.defaultLayupPosition);
                    }
                  }}
                  className={`w-full py-2 px-3 rounded-lg text-xs font-bold transition flex flex-col items-center gap-0.5 cursor-pointer text-center border ${
                    !is2Shot
                      ? 'bg-[#D4AF37] text-[#081510] border-[#E5C158] shadow-md'
                      : 'border-transparent text-[#C4D3CB] hover:text-[#F6F3EA] hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <Shield className="w-3.5 h-3.5" />
                    <span>{t(lang, 'threeShotRun')}</span>
                  </div>
                  <span className={`text-[10px] font-medium ${!is2Shot ? 'text-[#081510]/80' : 'text-[#8FA89B]'}`}>
                    {t(lang, 'tacticalParEven')}
                  </span>
                </button>

                {hoveredStrategy === '3-shot' && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 p-2 glass-panel text-[#F6F3EA] rounded-xl border border-[#D4AF37]/40 z-30 pointer-events-none text-center">
                    <div className="flex items-center justify-center gap-1 text-[11px] font-bold text-[#E5C158]">
                      <Sparkles className="w-3 h-3 flex-shrink-0" />
                      <span>{t(lang, 'threeShotTooltip')}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Practice Shot Launch Banner */}
          {onOpenPracticeShot && (
            <button
              id="btn-planner-practice-shot"
              type="button"
              onClick={onOpenPracticeShot}
              className="practice-shot-desktop-only hidden sm:flex w-full py-2.5 px-3.5 rounded-xl glass-card hover:bg-white/10 text-[#F6F3EA] items-center justify-between transition-all group cursor-pointer border border-[#D4AF37]/40"
            >
              <div className="flex items-center gap-2 text-left">
                <div className="w-6 h-6 rounded-lg bg-[#D4AF37]/20 flex items-center justify-center text-[#E5C158]">
                  <Zap className="w-3.5 h-3.5 fill-current" />
                </div>
                <div>
                  <span className="text-xs font-bold tracking-tight block">
                    {t(lang, 'practiceShotSim')}
                  </span>
                  <span className="text-[10px] text-[#A9C0B4]">
                    {t(lang, 'practiceShotSub')}
                  </span>
                </div>
              </div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-[#D4AF37] text-[#081510] group-hover:bg-[#E5C158] transition">
                {t(lang, 'hitBallCta')}
              </span>
            </button>
          )}

          {/* Championship Heritage Mode Toggle */}
          <div className="glass-well border border-[#D4AF37]/30 rounded-xl p-2.5 space-y-2">
            <button
              id="btn-planner-heritage-mode"
              type="button"
              onClick={toggleHeritageMode}
              aria-pressed={heritageMode}
              className={`w-full py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-between cursor-pointer transition border ${
                heritageMode
                  ? 'bg-[#D4AF37] text-[#081510] border-[#E5C158]'
                  : 'glass-card text-[#E5C158] border-white/12 hover:border-[#D4AF37]/50'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <Trophy className="w-3.5 h-3.5 flex-shrink-0" />
                <span>{t(lang, 'heritageToggleTitle')} (Johnnie Walker Classic)</span>
              </span>
              <span className="text-[10px] uppercase font-extrabold">
                {heritageMode ? 'ON' : 'OFF'}
              </span>
            </button>

            {heritageMode && (
              <div className="glass-card border border-[#D4AF37]/30 rounded-lg p-2.5 space-y-1.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#E5C158]">
                    {heritageTip.proPlayer} ({heritageTip.year})
                  </span>
                  <span className="text-[11px] font-semibold text-[#C4D3CB]">
                    {heritageTip.recommendedClub}
                  </span>
                </div>
                <p className="text-[11px] text-[#C4D3CB] leading-relaxed">
                  {heritageTip.winningExecution}
                </p>
                <button
                  type="button"
                  onClick={() => onSetTarget(heritageTip.targetPoint)}
                  className="w-full py-1.5 px-2.5 rounded-lg bg-[#D4AF37]/20 hover:bg-[#D4AF37]/30 border border-[#D4AF37]/40 text-[11px] font-bold text-[#E5C158] cursor-pointer"
                >
                  {t(lang, 'applyHeritageTarget')}: {heritageTip.targetDescription}
                </button>
              </div>
            )}
          </div>

          {/* Smart Club Recommendation Engine */}
          <div
            id="smart-club-engine-card"
            className="glass-card border border-[#D4AF37]/40 rounded-xl p-3 space-y-2.5"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#D4AF37]">
                  <Sparkles className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>{t(lang, 'smartClubEngine')}</span>
                </div>
                <div className="flex items-baseline gap-2 mt-0.5 tabular-nums">
                  <span
                    id="smart-club-name"
                    className="text-base font-black text-[#F6F3EA] tracking-tight"
                  >
                    {smartAdvice.recommendedClub.name}
                  </span>
                  <span className="text-[11px] font-bold text-[#E5C158]">
                    {smartAdvice.recommendedClub.loft} · {smartAdvice.recommendedPowerPercent}%
                  </span>
                </div>
              </div>

              <div className="text-right tabular-nums flex-shrink-0">
                <span className="text-[9px] font-bold uppercase tracking-wider text-[#9FB5A8] block">
                  {t(lang, 'playsLike')}
                </span>
                <span
                  id="smart-plays-like-yards"
                  className="text-sm font-black text-[#E5C158]"
                >
                  {smartAdvice.effectivePlaysLikeYards} YDS
                </span>
              </div>
            </div>

            {/* Current Lie Selector */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[10px]">
                <span className="font-bold uppercase tracking-wider text-[#9FB5A8]">
                  {t(lang, 'currentLie')}
                </span>
                <span className="text-[#C4D3CB] font-semibold">
                  {smartAdvice.liePenaltyPercent > 0
                    ? `-${smartAdvice.liePenaltyPercent}% ${t(lang, 'liePenaltySuffix')}`
                    : t(lang, 'pureStrikeLie')}
                </span>
              </div>
              <div id="lie-selector-group" className="grid grid-cols-5 gap-1">
                {LIE_OPTIONS.map((lieOpt) => {
                  const isActive = selectedLie === lieOpt.id;
                  return (
                    <button
                      key={lieOpt.id}
                      id={`btn-lie-${lieOpt.id}`}
                      type="button"
                      onClick={() => {
                        setSelectedLie(lieOpt.id);
                        setSelectedClubOverride(null);
                      }}
                      aria-pressed={isActive}
                      className={`py-1 px-1 rounded-lg text-[10px] font-bold border transition cursor-pointer ${
                        isActive
                          ? 'bg-[#D4AF37] text-[#081510] border-[#E5C158]'
                          : 'glass-well text-[#C4D3CB] hover:text-[#F6F3EA] hover:bg-white/10 border-white/10'
                      }`}
                    >
                      {t(lang, lieOpt.key)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4-Factor Telemetry Breakdown */}
            <div className="grid grid-cols-4 gap-1.5 text-center tabular-nums">
              <div className="glass-well border border-white/10 rounded-lg py-1.5 px-1">
                <span className="text-[9px] font-bold text-[#A9C0B4] block">REM</span>
                <span className="text-xs font-extrabold text-[#F6F3EA]">
                  {smartAdvice.remainingYards}y
                </span>
              </div>
              <div className="glass-well border border-white/10 rounded-lg py-1.5 px-1">
                <span className="text-[9px] font-bold text-[#A9C0B4] block">ELEV</span>
                <span className="text-xs font-extrabold text-[#E5C158]">
                  {smartAdvice.elevationAdjustmentYards > 0
                    ? `+${smartAdvice.elevationAdjustmentYards}y`
                    : `${smartAdvice.elevationAdjustmentYards}y`}
                </span>
              </div>
              <div className="glass-well border border-white/10 rounded-lg py-1.5 px-1">
                <span className="text-[9px] font-bold text-[#A9C0B4] block">WIND</span>
                <span className="text-xs font-extrabold text-[#4ADE80]">
                  {smartAdvice.windDistanceAdjustmentYards > 0
                    ? `+${smartAdvice.windDistanceAdjustmentYards}y`
                    : `${smartAdvice.windDistanceAdjustmentYards}y`}
                </span>
              </div>
              <div className="glass-well border border-white/10 rounded-lg py-1.5 px-1">
                <span className="text-[9px] font-bold text-[#A9C0B4] block">LIE</span>
                <span className="text-xs font-extrabold text-[#F3E5AB]">
                  {smartAdvice.lieAdjustmentYards > 0
                    ? `+${smartAdvice.lieAdjustmentYards}y`
                    : '0y'}
                </span>
              </div>
            </div>

            {/* Aim & Caddie Reasoning */}
            <div className="glass-well border border-white/10 rounded-lg p-2 space-y-1 text-[11px]">
              <div className="flex items-center justify-between gap-2">
                <span id="smart-club-aim" className="font-bold text-[#E5C158]">
                  {smartAdvice.aimAdvice}
                </span>
                {smartAdvice.alternativeClub && (
                  <span className="text-[10px] text-[#A9C0B4] flex-shrink-0">
                    {t(lang, 'altLabel')}: {smartAdvice.alternativeClub.name}
                  </span>
                )}
              </div>
              <p id="smart-club-reasoning" className="text-[#D5E2DA] leading-snug">
                {smartAdvice.swingTechnique} — {smartAdvice.caddieReasoning}
              </p>
            </div>
          </div>

          {/* 2-SHOT RUN DETAILS */}
          {is2Shot && (
            <div className="space-y-3">
              <div className="flex flex-col gap-2">
                <div className="glass-card border border-white/12 rounded-xl p-3">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#E5C158]" />
                      <span className="text-[10px] font-bold text-[#A9C0B4] uppercase tracking-wider">
                        {t(lang, 'shot1TeeToTarget')} ({smartAdvice.recommendedClub.name})
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 tabular-nums">
                    <div className="text-2xl font-black text-[#E5C158] tracking-tight flex items-baseline gap-1">
                      <span>{teeToGreenYards}</span>
                      <span className="text-xs font-bold text-[#A9C0B4]">{t(lang, 'ydsLabel')}</span>
                    </div>
                    <div className="text-xs text-[#C4D3CB] font-medium flex items-center gap-1">
                      <span>{t(lang, 'playsLike')}:</span>
                      <span className="font-bold text-[#F6F3EA]">{smartAdvice.effectivePlaysLikeYards} {t(lang, 'ydsLabel')}</span>
                      {smartAdvice.elevationAdjustmentYards !== 0 && (
                        <span className="text-[#A9C0B4] text-[11px]">
                          ({smartAdvice.elevationAdjustmentYards > 0 ? `+${smartAdvice.elevationAdjustmentYards}` : smartAdvice.elevationAdjustmentYards}y elev)
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="glass-card border border-white/12 rounded-xl p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2 h-2 rounded-full bg-[#4ADE80]" />
                    <span className="text-[10px] font-bold text-[#A9C0B4] uppercase tracking-wider">
                      {t(lang, 'shot2BirdiePutt')}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 tabular-nums">
                    <div className="text-xl font-black text-[#F6F3EA] tracking-tight flex items-baseline gap-1">
                      <span>{greenToPinFeet}</span>
                      <span className="text-xs font-bold text-[#A9C0B4]">{t(lang, 'feetUnit')}</span>
                    </div>
                    <div className="text-xs text-[#A9C0B4] font-medium">
                      {t(lang, 'onePuttWindow')} • {hole.greenContour?.slopePercent || '2.8'}% {t(lang, 'slopeWord')}
                    </div>
                  </div>
                </div>
              </div>

              {/* Aim Points for 2-Shot Run */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] uppercase tracking-wider text-[#9FB5A8] font-bold">
                  {t(lang, 'targetPinPos')}
                </span>
                <div className="flex items-center gap-2 flex-wrap">
                  {(() => {
                    const isPinActive =
                      Math.abs(targetPosition.lat - pinPosition.lat) < 0.00005 &&
                      Math.abs(targetPosition.lng - pinPosition.lng) < 0.00005;
                    return (
                      <button
                        id="btn-aim-pin"
                        type="button"
                        onClick={() => onSetTarget(pinPosition)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer border tabular-nums ${
                          isPinActive
                            ? 'bg-[#D4AF37] text-[#081510] border-[#E5C158] font-bold'
                            : 'glass-card text-[#C4D3CB] hover:bg-white/10 border-white/12'
                        }`}
                      >
                        <Flag className="w-3.5 h-3.5" />
                        <span>{t(lang, 'attackPin')} ({pinYardsFromTee}y)</span>
                      </button>
                    );
                  })()}
                  {hole.fairwayWaypoints
                    .filter((wp) => {
                      const isIdenticalToPin =
                        Math.abs(wp.position.lat - pinPosition.lat) < 0.00003 &&
                        Math.abs(wp.position.lng - pinPosition.lng) < 0.00003;
                      return !isIdenticalToPin;
                    })
                    .map((wp) => {
                      const isWaypointActive =
                        Math.abs(targetPosition.lat - wp.position.lat) < 0.00005 &&
                        Math.abs(targetPosition.lng - wp.position.lng) < 0.00005;

                      return (
                        <button
                          key={wp.id}
                          type="button"
                          onClick={() => onSetTarget(wp.position)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer border ${
                            isWaypointActive
                              ? 'bg-[#D4AF37] text-[#081510] border-[#E5C158] font-bold'
                              : 'glass-card text-[#C4D3CB] hover:bg-white/10 border-white/12'
                          }`}
                        >
                          <Target className="w-3.5 h-3.5" />
                          <span>{wp.name}</span>
                        </button>
                      );
                    })}
                </div>
              </div>
            </div>
          )}

          {/* 3-SHOT RUN DETAILS */}
          {!is2Shot && (
            <div className="space-y-3">
              <div className="glass-well p-2 rounded-xl border border-white/10 flex flex-col gap-1.5">
                <span className="text-[10px] uppercase tracking-wider text-[#A9C0B4] font-bold">
                  {t(lang, 'clickMapAdjust')}
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onSetActiveEditingShot(1)}
                    className={`py-1.5 px-2.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer border ${
                      activeEditingShot === 1
                        ? 'bg-[#D4AF37] text-[#081510] border-[#E5C158]'
                        : 'glass-card text-[#C4D3CB] hover:text-[#F6F3EA] border-white/12'
                    }`}
                  >
                    <Crosshair className="w-3.5 h-3.5" />
                    <span>{t(lang, 'layupSpotBtn')}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSetActiveEditingShot(2)}
                    className={`py-1.5 px-2.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer border ${
                      activeEditingShot === 2
                        ? 'bg-[#D4AF37] text-[#081510] border-[#E5C158]'
                        : 'glass-card text-[#C4D3CB] hover:text-[#F6F3EA] border-white/12'
                    }`}
                  >
                    <Target className="w-3.5 h-3.5" />
                    <span>{t(lang, 'greenPitchBtn')}</span>
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div
                  onClick={() => onSetActiveEditingShot(1)}
                  className={`p-3 rounded-xl border transition cursor-pointer ${
                    activeEditingShot === 1
                      ? 'bg-[#D4AF37]/15 border-[#D4AF37]'
                      : 'glass-card border-white/12 hover:border-[#D4AF37]/40'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2 h-2 rounded-full bg-[#E5C158]" />
                    <span className="text-[10px] font-bold text-[#A9C0B4] uppercase tracking-wider">
                      {t(lang, 'shot1TeeLayup')}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 tabular-nums">
                    <div className="text-2xl font-black text-[#E5C158] flex items-baseline gap-1">
                      <span>{teeToLayupYards}</span>
                      <span className="text-xs font-bold text-[#A9C0B4]">{t(lang, 'ydsLabel')}</span>
                    </div>
                    <div className="text-xs text-[#C4D3CB] font-medium">
                      {t(lang, 'playsLike')} ~{shot1Effective3Shot.effectiveYards}y
                    </div>
                  </div>
                </div>

                <div
                  onClick={() => onSetActiveEditingShot(2)}
                  className={`p-3 rounded-xl border transition cursor-pointer ${
                    activeEditingShot === 2
                      ? 'bg-[#D4AF37]/15 border-[#D4AF37]'
                      : 'glass-card border-white/12 hover:border-[#D4AF37]/40'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2 h-2 rounded-full bg-[#4ADE80]" />
                    <span className="text-[10px] font-bold text-[#A9C0B4] uppercase tracking-wider">
                      {t(lang, 'shot2GreenPitch')}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 tabular-nums">
                    <div className="text-2xl font-black text-[#F6F3EA] flex items-baseline gap-1">
                      <span>{layupToGreenYards}</span>
                      <span className="text-xs font-bold text-[#A9C0B4]">{t(lang, 'ydsLabel')}</span>
                    </div>
                    <div className="text-xs text-[#C4D3CB] font-medium">
                      {t(lang, 'playsLike')} ~{shot2Effective3Shot.effectiveYards}y
                    </div>
                  </div>
                </div>

                <div className="glass-card border border-white/12 rounded-xl p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2 h-2 rounded-full bg-[#9FB5A8]" />
                    <span className="text-[10px] font-bold text-[#A9C0B4] uppercase tracking-wider">
                      {t(lang, 'shot3ParPutt')}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 tabular-nums">
                    <div className="text-xl font-black text-[#F6F3EA] flex items-baseline gap-1">
                      <span>{greenToPinFeet}</span>
                      <span className="text-xs font-bold text-[#A9C0B4]">{t(lang, 'feetUnit')}</span>
                    </div>
                    <div className="text-xs text-[#A9C0B4]">
                      {t(lang, 'twoPuttTarget')} • {hole.greenContour?.slopePercent || '2.8'}% {t(lang, 'slopeWord')}
                    </div>
                  </div>
                </div>
              </div>

              {hole.strategies?.threeShot.layupPresets && (
                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] uppercase tracking-wider text-[#A9C0B4] font-bold">
                    {t(lang, 'presetLayupZones')}
                  </span>
                  <div className="flex flex-col gap-1.5">
                    {hole.strategies.threeShot.layupPresets.map((preset) => {
                      const isActive =
                        Math.abs(layupPosition.lat - preset.position.lat) < 0.00005 &&
                        Math.abs(layupPosition.lng - preset.position.lng) < 0.00005;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => {
                            onSetLayupPosition(preset.position);
                            onSetActiveEditingShot(1);
                          }}
                          className={`p-2 rounded-lg text-xs font-semibold flex items-center justify-between text-left transition cursor-pointer border tabular-nums ${
                            isActive
                              ? 'bg-[#D4AF37] text-[#081510] border-[#E5C158] font-bold'
                              : 'glass-card text-[#C4D3CB] hover:bg-white/10 border-white/12'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 min-w-0">
                            <Shield className="w-3.5 h-3.5 flex-shrink-0" />
                            <span className="truncate">{preset.name}</span>
                          </div>
                          <span className="text-[10px] opacity-85 font-mono flex-shrink-0">
                            {calculateDistanceYards(teePosition, preset.position)} yds
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Wind Simulator Toggle */}
          <div className="glass-card border border-white/12 rounded-xl p-3 flex flex-col gap-2">
            <button
              id="btn-toggle-wind-simulator"
              type="button"
              onClick={() => setShowWindControl(!showWindControl)}
              className="flex items-center justify-between text-xs font-bold text-[#F6F3EA] cursor-pointer"
            >
              <div className="flex items-center gap-1.5">
                <Wind className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span className="tabular-nums">
                  {t(lang, 'windWord')}: {wind.speedMph} mph {azimuthToCardinal(wind.directionDegrees)} ({wind.label})
                </span>
              </div>
              <span className="text-[#A9C0B4]">
                {showWindControl ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </span>
            </button>

            {showWindControl && (
              <div id="wind-simulator-controls" className="space-y-2.5 pt-2 border-t border-white/10">
                <div className="grid grid-cols-2 gap-1.5">
                  {windPresets.map((preset) => (
                    <button
                      key={preset.label}
                      id={`btn-wind-preset-${preset.label.toLowerCase().replace(/\s+/g, '-')}`}
                      type="button"
                      onClick={() =>
                        onUpdateWind({
                          speedMph: preset.speed,
                          directionDegrees: preset.deg,
                          label: t(lang, preset.key),
                        })
                      }
                      className={`p-1.5 rounded-lg text-[11px] font-semibold flex items-center gap-1.5 border transition cursor-pointer ${
                        wind.speedMph === preset.speed && (wind.label === preset.label || wind.label === t(lang, preset.key))
                          ? 'bg-[#D4AF37] text-[#081510] border-[#E5C158] font-bold'
                          : 'glass-well text-[#C4D3CB] hover:text-[#F6F3EA] hover:bg-white/10 border-white/10'
                      }`}
                    >
                      <span>{preset.icon}</span>
                      <span className="truncate">{t(lang, preset.key)}</span>
                    </button>
                  ))}
                </div>

                {/* Custom Wind Speed Slider */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[10px] tabular-nums">
                    <span className="font-bold uppercase tracking-wider text-[#A9C0B4]">{t(lang, 'windSpeedLabel')}</span>
                    <span className="font-bold text-[#E5C158]">{wind.speedMph} mph</span>
                  </div>
                  <input
                    id="slider-wind-speed"
                    type="range"
                    aria-label="Adjust wind speed in miles per hour"
                    min={0}
                    max={35}
                    step={1}
                    value={wind.speedMph}
                    onChange={(e) => {
                      const speedMph = Number(e.target.value);
                      onUpdateWind({
                        speedMph,
                        directionDegrees: wind.directionDegrees,
                        label: `${azimuthToCardinal(wind.directionDegrees)} ${speedMph <= 4 ? 'Calm' : speedMph <= 12 ? 'Breeze' : speedMph <= 21 ? 'Gusts' : 'Squall'}`,
                      });
                    }}
                    className="w-full h-1.5 bg-black/35 rounded-lg accent-[#D4AF37] cursor-pointer"
                  />
                </div>

                {/* Wind Direction Compass */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[10px] tabular-nums">
                    <span className="font-bold uppercase tracking-wider text-[#A9C0B4]">{t(lang, 'windFromDir')}</span>
                    <span className="font-bold text-[#E5C158]">
                      {azimuthToCardinal(wind.directionDegrees)} ({wind.directionDegrees}°)
                    </span>
                  </div>
                  <div className="grid grid-cols-8 gap-1">
                    {WIND_COMPASS_DIRECTIONS.map((dir) => {
                      const isActive = Math.abs(wind.directionDegrees - dir.deg) <= 18 || (dir.deg === 0 && wind.directionDegrees >= 342);
                      return (
                        <button
                          key={dir.label}
                          id={`btn-wind-dir-${dir.label}`}
                          type="button"
                          onClick={() =>
                            onUpdateWind({
                              speedMph: wind.speedMph,
                              directionDegrees: dir.deg,
                              label: `${dir.label} ${wind.speedMph <= 4 ? 'Calm' : wind.speedMph <= 12 ? 'Breeze' : 'Wind'}`,
                            })
                          }
                          className={`py-1 rounded-md text-[10px] font-bold border transition cursor-pointer ${
                            isActive
                              ? 'bg-[#D4AF37] text-[#081510] border-[#E5C158]'
                              : 'glass-well text-[#C4D3CB] hover:text-[#F6F3EA] hover:bg-white/10 border-white/10'
                          }`}
                        >
                          {dir.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
