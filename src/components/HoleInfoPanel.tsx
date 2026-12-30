import React, { useState } from 'react';
import { GolfHole, Hazard, LatLngLiteral } from '../types/golf';
import {
  BookOpen,
  AlertTriangle,
  Award,
  Sparkles,
  Mountain,
  Grid3X3,
  TrendingDown,
  Gauge,
  ChevronDown,
  ChevronUp,
  X,
  Trophy,
} from 'lucide-react';
import { ElevationProfileChart } from './ElevationProfileChart';
import { useClubSystem } from '../context/ClubSystemContext';
import { getHeritageTipForHole } from '../data/alpineClubData';
import { t } from '../utils/i18n';

interface HoleInfoPanelProps {
  hole: GolfHole;
  teePosition?: LatLngLiteral;
  targetPosition?: LatLngLiteral;
  pinPosition?: LatLngLiteral;
  stimpmeter?: number;
  onSetTarget?: (target: LatLngLiteral) => void;
  onFocusHazard?: (hazard: Hazard) => void;
  onInspectGreen?: () => void;
  onCloseMobile?: () => void;
  defaultExpanded?: boolean;
}

export const HoleInfoPanel: React.FC<HoleInfoPanelProps> = ({
  hole,
  teePosition,
  targetPosition,
  pinPosition,
  stimpmeter,
  onSetTarget,
  onFocusHazard,
  onInspectGreen,
  onCloseMobile,
  defaultExpanded = true,
}) => {
  const [activeTab, setActiveTab] = useState<'strategy' | 'elevation' | 'hazards' | 'history'>('strategy');
  const [isCollapsed, setIsCollapsed] = useState(!defaultExpanded);
  const [isCaddieAdviceOpen, setIsCaddieAdviceOpen] = useState(false);
  const { lang, heritageMode, toggleHeritageMode } = useClubSystem();
  const heritageTip = getHeritageTipForHole(hole.holeNumber);

  const effectiveStimp = stimpmeter ?? hole.greenContour?.stimpRating ?? 10.5;

  return (
    <div
      id="hole-info-drawer"
      className={`glass-panel border border-[#D4AF37]/35 text-[#F6F3EA] rounded-2xl flex flex-col transition-all duration-200 overflow-hidden ${
        isCollapsed ? '' : 'max-h-[58vh] md:max-h-[68vh]'
      }`}
    >
      {/* Mobile Drawer Grab Pill */}
      <div className="md:hidden pt-2 pb-0.5 flex justify-center cursor-pointer" onClick={() => setIsCollapsed(!isCollapsed)}>
        <div className="w-10 h-1 rounded-full bg-white/25" />
      </div>

      {/* Top Header */}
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
            <BookOpen className="w-3.5 h-3.5 flex-shrink-0" />
            <span>{t(lang, 'courseIntelligence')}</span>
          </div>
          <h3 className="text-lg font-bold tracking-tight text-[#F6F3EA] mt-0.5 font-serif-natural truncate">
            {t(lang, 'caddieNotesSlope')}
          </h3>
          {isCollapsed && (
            <div className="flex items-center gap-2 mt-1.5 text-xs text-[#C4D3CB] font-medium">
              <span className="bg-[#11291E] text-[#E5C158] font-bold px-2 py-0.5 rounded-md border border-[#D4AF37]/35 capitalize">
                {activeTab === 'strategy'
                  ? t(lang, 'tabStrategy')
                  : activeTab === 'elevation'
                    ? t(lang, 'tabElevation')
                    : activeTab === 'hazards'
                      ? t(lang, 'tabHazards')
                      : t(lang, 'tabLore')}
              </span>
              <span className="truncate max-w-[200px]">
                {activeTab === 'hazards'
                  ? `${hole.hazards.length} ${t(lang, 'hazardsOnHole')}`
                  : activeTab === 'elevation'
                  ? `~${Math.abs(hole.elevationChangeYards * 3)} ft`
                  : hole.caddieNotes.slice(0, 42) + '...'}
              </span>
            </div>
          )}
        </div>
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <button
            id="btn-toggle-hole-info"
            onClick={(e) => {
              e.stopPropagation();
              setIsCollapsed(!isCollapsed);
            }}
            className="p-2 rounded-xl bg-white/8 hover:bg-white/15 text-[#D4AF37] transition border border-white/12 flex items-center justify-center cursor-pointer shadow-xs flex-shrink-0"
            title={isCollapsed ? 'Expand Caddie Info' : 'Hide / Fold Caddie Info'}
            aria-label={isCollapsed ? 'Expand Caddie Info' : 'Hide / Fold Caddie Info'}
          >
            {isCollapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
          </button>
          {onCloseMobile && (
            <button
              id="btn-close-hole-info-mobile"
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onCloseMobile();
              }}
              className="p-2 rounded-xl bg-white/8 hover:bg-white/15 text-[#C4D3CB] hover:text-[#F6F3EA] transition border border-white/12 flex items-center justify-center cursor-pointer shadow-xs flex-shrink-0"
              title="Close Caddie Info"
              aria-label="Close Caddie Info"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {!isCollapsed && (
        <div className="overflow-y-auto overflow-x-hidden p-4 pt-3 space-y-3.5 flex-1 overscroll-contain">
          {/* Tab Navigation */}
          <div role="tablist" aria-label="Course Intelligence Views" className="grid grid-cols-4 gap-1 glass-well p-1 rounded-xl border border-white/10 w-full box-border">
            <button
              id="tab-strategy"
              role="tab"
              aria-selected={activeTab === 'strategy'}
              aria-controls="panel-strategy"
              onClick={() => setActiveTab('strategy')}
              className={`py-2 px-1 rounded-lg text-[11px] font-semibold flex items-center justify-center gap-1 transition cursor-pointer min-w-0 ${
                activeTab === 'strategy'
                  ? 'bg-[#D4AF37] text-[#081510] font-bold shadow-sm'
                  : 'text-[#C4D3CB] hover:text-[#F6F3EA] hover:bg-white/10'
              }`}
              title={t(lang, 'tabStrategy')}
            >
              <BookOpen className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="truncate">{t(lang, 'tabStrategy')}</span>
            </button>

            <button
              id="tab-elevation"
              role="tab"
              aria-selected={activeTab === 'elevation'}
              aria-controls="panel-elevation"
              onClick={() => setActiveTab('elevation')}
              className={`py-2 px-1 rounded-lg text-[11px] font-semibold flex items-center justify-center gap-1 transition cursor-pointer min-w-0 ${
                activeTab === 'elevation'
                  ? 'bg-[#D4AF37] text-[#081510] font-bold shadow-sm'
                  : 'text-[#C4D3CB] hover:text-[#F6F3EA] hover:bg-white/10'
              }`}
              title={t(lang, 'tabElevation')}
            >
              <Mountain className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="truncate">{t(lang, 'tabElevation')}</span>
            </button>

            <button
              id="tab-hazards"
              role="tab"
              aria-selected={activeTab === 'hazards'}
              aria-controls="panel-hazards"
              onClick={() => setActiveTab('hazards')}
              className={`py-2 px-1 rounded-lg text-[11px] font-semibold flex items-center justify-center gap-1 transition cursor-pointer min-w-0 ${
                activeTab === 'hazards'
                  ? 'bg-[#D4AF37] text-[#081510] font-bold shadow-sm'
                  : 'text-[#C4D3CB] hover:text-[#F6F3EA] hover:bg-white/10'
              }`}
              title={`${t(lang, 'tabHazards')} (${hole.hazards.length})`}
            >
              <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="truncate">{t(lang, 'tabHazards')}</span>
            </button>

            <button
              id="tab-history"
              role="tab"
              aria-selected={activeTab === 'history'}
              aria-controls="panel-history"
              onClick={() => setActiveTab('history')}
              className={`py-2 px-1 rounded-lg text-[11px] font-semibold flex items-center justify-center gap-1 transition cursor-pointer min-w-0 ${
                activeTab === 'history'
                  ? 'bg-[#D4AF37] text-[#081510] font-bold shadow-sm'
                  : 'text-[#C4D3CB] hover:text-[#F6F3EA] hover:bg-white/10'
              }`}
              title={t(lang, 'tabLore')}
            >
              <Award className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="truncate">{t(lang, 'tabLore')}</span>
            </button>
          </div>

          {/* Tab Content */}
          <div className="min-h-[160px]">
            {activeTab === 'strategy' && (
              <div className="flex flex-col gap-3">
                <button
                  id="btn-info-heritage-mode"
                  type="button"
                  onClick={toggleHeritageMode}
                  aria-pressed={heritageMode}
                  className={`w-full py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-between cursor-pointer transition border ${
                    heritageMode
                      ? 'bg-[#D4AF37] text-[#081510] border-[#E5C158]'
                      : 'glass-card text-[#E5C158] border-[#D4AF37]/35 hover:bg-white/10'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <Trophy className="w-3.5 h-3.5 flex-shrink-0" />
                    <span>{t(lang, 'heritageToggleTitle')}</span>
                  </span>
                  <span className="text-[10px] font-extrabold uppercase">
                    {heritageMode ? 'ON' : 'OFF'}
                  </span>
                </button>

                {heritageMode && (
                  <div className="glass-card border border-[#D4AF37]/40 rounded-xl p-3 space-y-1.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#E5C158]">
                        {heritageTip.tournament} · {heritageTip.year}
                      </span>
                      <span className="text-[11px] font-semibold text-[#F6F3EA]">
                        {heritageTip.proPlayer}
                      </span>
                    </div>
                    <div className="text-[11px] font-bold text-[#4ADE80]">
                      {t(lang, 'clubChoiceLabel')} {heritageTip.recommendedClub}
                    </div>
                    <p className="text-[11px] text-[#C4D3CB] leading-relaxed">
                      {heritageTip.winningExecution}
                    </p>
                    {onSetTarget && (
                      <button
                        type="button"
                        onClick={() => onSetTarget(heritageTip.targetPoint)}
                        className="w-full py-1.5 px-2.5 rounded-lg bg-[#D4AF37]/20 hover:bg-[#D4AF37]/30 border border-[#D4AF37]/40 text-[11px] font-bold text-[#E5C158] cursor-pointer"
                      >
                        {t(lang, 'applyHeritageTarget')}
                      </button>
                    )}
                  </div>
                )}

                <div className="glass-card border border-[#D4AF37]/30 rounded-xl p-3 transition-all">
                  <button
                    type="button"
                    id="btn-toggle-caddie-advice"
                    onClick={() => setIsCaddieAdviceOpen(!isCaddieAdviceOpen)}
                    className="w-full flex items-center justify-between gap-2 text-left cursor-pointer group"
                    aria-expanded={isCaddieAdviceOpen}
                  >
                    <div className="text-[10px] font-bold text-[#E5C158] uppercase tracking-wider flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>{t(lang, 'tourCaddieAdvice')}</span>
                    </div>
                    <div className="flex items-center gap-1 text-[11px] font-semibold text-[#D4AF37] group-hover:text-[#F6F3EA] transition">
                      <span>{isCaddieAdviceOpen ? t(lang, 'collapseLabel') : t(lang, 'expandLabel')}</span>
                      {isCaddieAdviceOpen ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </div>
                  </button>
                  {isCaddieAdviceOpen && (
                    <p className="text-xs text-[#D5E2DA] leading-relaxed mt-2 pt-2 border-t border-white/10">
                      {hole.caddieNotes}
                    </p>
                  )}
                </div>

                {/* Direct Line Elevation Profile Preview */}
                <ElevationProfileChart
                  hole={hole}
                  teePosition={teePosition}
                  targetPosition={targetPosition}
                  pinPosition={pinPosition}
                  onSetTarget={onSetTarget}
                />

                {/* Green Profile Specs & Contour Grid Readout */}
                <div className="glass-card border border-white/12 rounded-xl p-3 flex flex-col gap-2.5">
                  <div className="flex items-center justify-between">
                    <div className="text-xs font-bold text-[#F6F3EA] flex items-center gap-1.5">
                      <Grid3X3 className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>{t(lang, 'greenContourSlopeTitle')}</span>
                    </div>
                    {onInspectGreen && (
                      <button
                        id="btn-inspect-green-contour"
                        type="button"
                        onClick={onInspectGreen}
                        className="text-[11px] font-bold text-[#081510] bg-[#D4AF37] hover:bg-[#E5C158] flex items-center gap-1 px-2.5 py-1 rounded-lg cursor-pointer transition"
                      >
                        <span>{t(lang, 'inspectSlopeBtn')}</span>
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs tabular-nums">
                    <div className="glass-well p-2 rounded-lg border border-white/10">
                      <span className="text-[#A9C0B4] block text-[10px]">{t(lang, 'depthLabel')}</span>
                      <span className="font-bold text-[#F6F3EA] text-xs">
                        {hole.greenDimensions.depthYards} {t(lang, 'ydsLabel')}
                      </span>
                    </div>
                    <div className="glass-well p-2 rounded-lg border border-white/10">
                      <span className="text-[#A9C0B4] block text-[10px]">{t(lang, 'widthLabel')}</span>
                      <span className="font-bold text-[#F6F3EA] text-xs">
                        {hole.greenDimensions.widthYards} {t(lang, 'ydsLabel')}
                      </span>
                    </div>
                    <div className="glass-well p-2 rounded-lg border border-white/10">
                      <span className="text-[#A9C0B4] block text-[10px] flex items-center gap-0.5">
                        <TrendingDown className="w-2.5 h-2.5 text-[#F87171]" />
                        {t(lang, 'slopeWord')}
                      </span>
                      <span className="font-bold text-[#F87171] text-xs">
                        {hole.greenContour?.slopePercent || 2.5}%
                      </span>
                    </div>
                    <div className="glass-well p-2 rounded-lg border border-white/10">
                      <span className="text-[#A9C0B4] block text-[10px] flex items-center gap-0.5">
                        <Gauge className="w-2.5 h-2.5 text-[#E5C158]" />
                        {t(lang, 'stimpLabel')}
                      </span>
                      <span className="font-bold text-[#E5C158] text-xs">
                        {effectiveStimp.toFixed(1)} ft
                      </span>
                    </div>
                  </div>

                  {hole.greenContour && (
                    <div className="glass-well p-2.5 rounded-lg border border-white/10 text-xs flex flex-col gap-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-[#A9C0B4] font-medium">{t(lang, 'fallLineBreak')}</span>
                        <span className="font-bold text-[#E5C158] text-right">{hole.greenContour.fallLineDirection}</span>
                      </div>
                      <p className="text-[11px] text-[#C4D3CB] leading-tight">
                        {hole.greenContour.ridgeDescription}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'elevation' && (
              <div className="flex flex-col gap-3">
                <ElevationProfileChart
                  hole={hole}
                  teePosition={teePosition}
                  targetPosition={targetPosition}
                  pinPosition={pinPosition}
                  onSetTarget={onSetTarget}
                />
                <div className="glass-card border border-[#D4AF37]/30 rounded-xl p-3 text-xs text-[#C4D3CB] leading-relaxed">
                  <span className="font-bold text-[#E5C158] block mb-1">{t(lang, 'elevImpactTitle')}</span>
                  {hole.elevationChangeYards < 0 ? (
                    <span>
                      The <strong className="text-[#F6F3EA]">{Math.abs(hole.elevationChangeYards * 3)} ft downhill drop</strong> reduces the effective carry distance by approx. <strong className="text-[#E5C158]">{Math.abs(Math.round(hole.elevationChangeYards * 0.9))} yards</strong>.
                    </span>
                  ) : hole.elevationChangeYards > 0 ? (
                    <span>
                      The <strong className="text-[#F6F3EA]">{hole.elevationChangeYards * 3} ft uphill climb</strong> adds approx. <strong className="text-[#E5C158]">{Math.round(hole.elevationChangeYards * 0.9)} yards</strong> to the required carry.
                    </span>
                  ) : (
                    <span>
                      This hole plays level from tee to green (0 ft net elevation difference). Focus adjustments on wind and turf rollout.
                    </span>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'hazards' && (
              <div className="flex flex-col gap-2 max-h-64 overflow-y-auto pr-1">
                {hole.hazards.map((hazard) => (
                  <div
                    key={hazard.id}
                    onClick={() => onFocusHazard?.(hazard)}
                    className="glass-card hover:bg-white/10 border border-white/12 p-3 rounded-xl transition flex items-start justify-between gap-3 cursor-pointer group"
                  >
                    <div className="flex items-start gap-2.5">
                      <div
                        className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold ${
                          hazard.dangerLevel === 'high'
                            ? 'bg-[#EF4444]/15 text-[#F87171] border border-[#EF4444]/35'
                            : 'bg-[#D4AF37]/15 text-[#E5C158] border border-[#D4AF37]/35'
                        }`}
                      >
                        <AlertTriangle className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <h5 className="font-bold text-xs text-[#F6F3EA] group-hover:text-[#E5C158] transition">
                          {hazard.name}
                        </h5>
                        <p className="text-[11px] text-[#A9C0B4] mt-0.5 leading-relaxed">
                          {hazard.description}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`text-[9px] uppercase font-extrabold px-2 py-0.5 rounded-md flex-shrink-0 border ${
                        hazard.dangerLevel === 'high'
                          ? 'bg-[#EF4444]/15 text-[#F87171] border-[#EF4444]/35'
                          : 'bg-[#D4AF37]/15 text-[#E5C158] border-[#D4AF37]/35'
                      }`}
                    >
                      {hazard.dangerLevel === 'high'
                        ? t(lang, 'dangerHigh')
                        : hazard.dangerLevel === 'medium'
                          ? t(lang, 'dangerMedium')
                          : t(lang, 'dangerLow')}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'history' && (
              <div className="flex flex-col gap-2.5">
                <div className="glass-card border border-[#D4AF37]/30 rounded-xl p-3.5">
                  <div className="text-[10px] font-bold text-[#E5C158] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5" />
                    <span>{t(lang, 'championshipHeritage')}</span>
                  </div>
                  <p className="text-xs text-[#D5E2DA] leading-relaxed">
                    {hole.history}
                  </p>
                </div>
                <div className="text-[11px] text-[#A9C0B4] p-2.5 glass-well rounded-xl border border-white/10 leading-relaxed">
                  {hole.description}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
