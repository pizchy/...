import React, { useState, useCallback, useEffect, Component, ReactNode } from 'react';
import {
  Map,
  AdvancedMarker,
  useMap,
} from '@vis.gl/react-google-maps';
import { GolfHole, LatLngLiteral, TeeOption, Hazard, StrategyType, PracticeShotResult, WindCondition } from '../types/golf';
import { MapOverlays } from './MapOverlays';
import { MapControls } from './MapControls';
import { CameraControls } from './CameraControls';
import { PracticeShotOverlay } from './PracticeShotOverlay';
import { CourseAtmosphereOverlay } from './CourseAtmosphereOverlay';
import { WeatherLightingPanel } from './WeatherLightingPanel';
import { useClubSystem } from '../context/ClubSystemContext';
import { t } from '../utils/i18n';
import { Flag, Target, Shield, Zap } from 'lucide-react';
import { calculateDistanceYards } from '../utils/geo';
import { computeNearestHazardsYards } from '../utils/courseOps';
import { useIsMobile, useIsTablet } from '../utils/useIsMobile';

class MapMarkerErrorBoundary extends Component<
  { children: ReactNode; resetKey?: string },
  { hasError: boolean }
> {
  declare props: { children: ReactNode; resetKey?: string };
  declare state: { hasError: boolean };
  declare setState: (state: { hasError: boolean }) => void;

  constructor(props: { children: ReactNode; resetKey?: string }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(err: unknown) {
    console.warn('Suppressed map marker error:', err);
  }
  componentDidUpdate(prevProps: { resetKey?: string }) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.hasError) {
      this.setState({ hasError: false });
    }
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

interface GolfMapProps {
  apiKey: string;
  hole: GolfHole;
  selectedTee: TeeOption;
  targetPosition: LatLngLiteral;
  pinPosition?: LatLngLiteral;
  onSetTarget: (pos: LatLngLiteral) => void;
  mapTypeId: string;
  onMapTypeChange: (type: string) => void;
  showRings: boolean;
  onToggleRings: () => void;
  showFlightArc: boolean;
  onToggleFlightArc: () => void;
  showHazards: boolean;
  onToggleHazards: () => void;
  is3DMode?: boolean;
  onToggle3DMode?: () => void;
  onSelectHazard?: (hazard: Hazard) => void;
  strategy?: StrategyType;
  layupPosition?: LatLngLiteral;
  onSetLayupPosition?: (pos: LatLngLiteral) => void;
  activeEditingShot?: 1 | 2;
  practiceShotResult?: PracticeShotResult | null;
  isHittingPracticeShot?: boolean;
  onPracticeHitComplete?: () => void;
  isPracticeMode?: boolean;
  onTogglePracticeMode?: () => void;
  practiceBallPos?: LatLngLiteral;
  practiceAimPos?: LatLngLiteral;
  onSetPracticeAimPos?: (pos: LatLngLiteral) => void;
  practiceShotNumber?: number;
  practiceShotHistory?: PracticeShotResult[];
  wind?: WindCondition;
  activeMobilePanel?: 'planner' | 'caddie' | 'camera' | 'overlays' | 'weather' | null;
  onSetActiveMobilePanel?: (panel: 'planner' | 'caddie' | 'camera' | 'overlays' | 'weather' | null) => void;
  isSinglePanelMode?: boolean;
}

const CameraController: React.FC<{
  hole: GolfHole;
  selectedTee: TeeOption;
  mapTypeId: string;
}> = ({ hole, mapTypeId }) => {
  const map = useMap();

  useEffect(() => {
    if (!map) return;
    map.panTo(hole.defaultCenter);
    map.setZoom(hole.defaultZoom);
    map.setHeading(hole.defaultHeading);
    map.setTilt(0);
  }, [map, hole]);

  useEffect(() => {
    if (!map) return;
    map.setMapTypeId(mapTypeId);
  }, [map, mapTypeId]);

  return null;
};

const WASDCameraController: React.FC<{ is3DMode?: boolean }> = ({ is3DMode = false }) => {
  const map = useMap();

  useEffect(() => {
    if (!map || is3DMode) return;

    const pressedKeys = new Set<string>();
    let animId: number | null = null;
    let lastTime = 0;

    const isInputFocused = () => {
      const active = document.activeElement;
      if (!active) return false;
      const tag = active.tagName.toLowerCase();
      return (
        tag === 'input' ||
        tag === 'textarea' ||
        tag === 'select' ||
        (active as HTMLElement).isContentEditable
      );
    };

    const updatePan = (time: number) => {
      if (!lastTime) lastTime = time;
      const delta = time - lastTime;

      if (delta >= 25) {
        lastTime = time;
        const isShift = pressedKeys.has('ShiftLeft') || pressedKeys.has('ShiftRight');
        const step = isShift ? 40 : 20;

        let dx = 0;
        let dy = 0;
        if (pressedKeys.has('KeyW') || pressedKeys.has('ArrowUp')) dy -= step;
        if (pressedKeys.has('KeyS') || pressedKeys.has('ArrowDown')) dy += step;
        if (pressedKeys.has('KeyA') || pressedKeys.has('ArrowLeft')) dx -= step;
        if (pressedKeys.has('KeyD') || pressedKeys.has('ArrowRight')) dx += step;

        if (dx !== 0 || dy !== 0) {
          map.panBy(dx, dy);
        }
      }

      if (pressedKeys.size > 0) {
        animId = requestAnimationFrame(updatePan);
      } else {
        animId = null;
        lastTime = 0;
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isInputFocused()) return;
      const code = e.code;
      const key = e.key.toLowerCase();
      const isNavKey =
        code === 'KeyW' ||
        code === 'KeyS' ||
        code === 'KeyA' ||
        code === 'KeyD' ||
        key === 'w' ||
        key === 's' ||
        key === 'a' ||
        key === 'd' ||
        code === 'ArrowUp' ||
        code === 'ArrowDown' ||
        code === 'ArrowLeft' ||
        code === 'ArrowRight' ||
        code === 'ShiftLeft' ||
        code === 'ShiftRight';

      if (!isNavKey) return;
      if (code.startsWith('Arrow')) e.preventDefault();

      const normalizedCode =
        key === 'w' ? 'KeyW' :
        key === 's' ? 'KeyS' :
        key === 'a' ? 'KeyA' :
        key === 'd' ? 'KeyD' : code;

      if (!pressedKeys.has(normalizedCode)) {
        pressedKeys.add(normalizedCode);
        let initialDx = 0;
        let initialDy = 0;
        const initialStep = e.shiftKey ? 45 : 25;
        if (normalizedCode === 'KeyW' || normalizedCode === 'ArrowUp') initialDy -= initialStep;
        if (normalizedCode === 'KeyS' || normalizedCode === 'ArrowDown') initialDy += initialStep;
        if (normalizedCode === 'KeyA' || normalizedCode === 'ArrowLeft') initialDx -= initialStep;
        if (normalizedCode === 'KeyD' || normalizedCode === 'ArrowRight') initialDx += initialStep;
        if (initialDx !== 0 || initialDy !== 0) {
          map.panBy(initialDx, initialDy);
        }
      }

      if (animId === null) {
        lastTime = performance.now();
        animId = requestAnimationFrame(updatePan);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const code = e.code;
      const key = e.key.toLowerCase();
      const normalizedCode =
        key === 'w' ? 'KeyW' :
        key === 's' ? 'KeyS' :
        key === 'a' ? 'KeyA' :
        key === 'd' ? 'KeyD' : code;

      pressedKeys.delete(normalizedCode);
      if (code === 'ShiftLeft' || code === 'ShiftRight') {
        pressedKeys.delete('ShiftLeft');
        pressedKeys.delete('ShiftRight');
      }
      if (pressedKeys.size === 0 && animId !== null) {
        cancelAnimationFrame(animId);
        animId = null;
        lastTime = 0;
      }
    };

    const handleBlur = () => {
      pressedKeys.clear();
      if (animId !== null) {
        cancelAnimationFrame(animId);
        animId = null;
        lastTime = 0;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
      if (animId !== null) cancelAnimationFrame(animId);
    };
  }, [map, is3DMode]);

  return null;
};

export const GolfMap: React.FC<GolfMapProps> = ({
  apiKey,
  hole,
  selectedTee,
  targetPosition,
  pinPosition,
  onSetTarget,
  mapTypeId,
  onMapTypeChange,
  showRings,
  onToggleRings,
  showFlightArc,
  onToggleFlightArc,
  showHazards,
  onToggleHazards,
  is3DMode = false,
  onToggle3DMode,
  strategy = '2-shot',
  layupPosition,
  onSetLayupPosition,
  activeEditingShot = 1,
  practiceShotResult,
  isHittingPracticeShot = false,
  onPracticeHitComplete,
  isPracticeMode = false,
  onTogglePracticeMode,
  practiceBallPos,
  practiceAimPos,
  onSetPracticeAimPos,
  practiceShotNumber = 1,
  practiceShotHistory = [],
  wind,
  activeMobilePanel = null,
  onSetActiveMobilePanel,
  isSinglePanelMode,
}) => {
  const { lang, weather } = useClubSystem();
  const [mapsAuthFailed, setMapsAuthFailed] = useState<boolean>(false);
  const hasApiKey = Boolean(apiKey && apiKey.length > 5 && !apiKey.includes('MY_GOOGLE'));
  const resolvedPin = pinPosition || hole.pinPosition;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prevAuthFailure = (window as any).gm_authFailure;
    (window as any).gm_authFailure = () => {
      setMapsAuthFailed(true);
      if (typeof prevAuthFailure === 'function') prevAuthFailure();
    };
    return () => {
      (window as any).gm_authFailure = prevAuthFailure;
    };
  }, []);

  const canRenderAdvancedMarkers = hasApiKey && !mapsAuthFailed;

  const handleMapClick = useCallback(
    (e: google.maps.MapMouseEvent) => {
      if (e.latLng) {
        const clickedPos = {
          lat: e.latLng.lat(),
          lng: e.latLng.lng(),
        };

        if (isPracticeMode && onSetPracticeAimPos) {
          onSetPracticeAimPos(clickedPos);
          return;
        }

        if (strategy === '3-shot') {
          if (activeEditingShot === 1 && onSetLayupPosition) {
            onSetLayupPosition(clickedPos);
          } else {
            onSetTarget(clickedPos);
          }
        } else {
          onSetTarget(clickedPos);
        }
      }
    },
    [isPracticeMode, onSetPracticeAimPos, strategy, activeEditingShot, onSetLayupPosition, onSetTarget]
  );

  const teeToLayupDist = layupPosition
    ? calculateDistanceYards(selectedTee.position, layupPosition)
    : 70;
  const teeToTargetDist = calculateDistanceYards(selectedTee.position, targetPosition);
  const layupToTargetDist = layupPosition
    ? calculateDistanceYards(layupPosition, targetPosition)
    : 35;

  const isTargetAtPin =
    Math.abs(targetPosition.lat - resolvedPin.lat) < 0.00002 &&
    Math.abs(targetPosition.lng - resolvedPin.lng) < 0.00002;

  const hazardStats = computeNearestHazardsYards(selectedTee.position, hole);

  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
  const shouldEnforceSinglePanel = isSinglePanelMode !== undefined ? isSinglePanelMode : (isMobile || isTablet);

  return (
    <div id="golf-map-viewport" className="relative w-full h-full min-h-[500px] bg-[#081510] overflow-hidden">
      <Map
        id="golf-main-map"
        mapId="DEMO_MAP_ID"
        defaultCenter={hole.defaultCenter}
        defaultZoom={hole.defaultZoom}
        mapTypeId={mapTypeId}
        tilt={0}
        gestureHandling="greedy"
        disableDefaultUI={true}
        clickableIcons={false}
        onClick={() => {
          if (shouldEnforceSinglePanel && activeMobilePanel && onSetActiveMobilePanel) {
            onSetActiveMobilePanel(null);
          }
        }}
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        className="w-full h-full"
      >
        <CameraController hole={hole} selectedTee={selectedTee} mapTypeId={mapTypeId} />
        <WASDCameraController is3DMode={is3DMode} />

        {/* Top Left Controls + Yardage & Hazard Analysis HUD */}
        <div className="absolute top-3 left-3 z-20 flex flex-col items-start gap-2 pointer-events-none">
          <div className="flex items-start gap-2">
            <CameraControls
              hole={hole}
              selectedTee={selectedTee}
              targetPosition={targetPosition}
              pinPosition={resolvedPin}
              isExpanded={shouldEnforceSinglePanel ? activeMobilePanel === 'camera' : undefined}
              onToggleExpand={
                shouldEnforceSinglePanel && onSetActiveMobilePanel
                  ? () => onSetActiveMobilePanel(activeMobilePanel === 'camera' ? null : 'camera')
                  : undefined
              }
            />

            {!is3DMode && onTogglePracticeMode && !isMobile && (
              <button
                id="btn-map-practice-shot"
                type="button"
                onClick={onTogglePracticeMode}
                className={`practice-shot-desktop-only hidden sm:flex px-3 py-2 rounded-xl text-xs font-bold items-center gap-1.5 border transition-all cursor-pointer pointer-events-auto ${
                  isPracticeMode
                    ? 'bg-[#D4AF37] text-[#081510] border-[#E5C158] shadow-xl'
                    : 'glass-panel hover:bg-white/10 text-[#E5C158] border-[#D4AF37]/35'
                }`}
                title="Toggle Practice Shot Studio"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>{isPracticeMode ? t(lang, 'practiceActiveBtn') : t(lang, 'practiceShotBtn')}</span>
              </button>
            )}
          </div>

          {/* Screen 05-style Yardage & Hazard Analysis Readout (Desktop) */}
          <div className="hidden lg:block glass-panel border border-[#D4AF37]/35 rounded-xl px-3.5 py-2.5 text-xs pointer-events-auto">
            <div className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] mb-1.5">
              {t(lang, 'yardageHazardAnalysis')}
            </div>
            <div className="flex items-center gap-4 tabular-nums">
              <div>
                <span className="text-[10px] text-[#A9C0B4] block">{t(lang, 'targetCarryLabel')}</span>
                <span className="font-black text-[#F6F3EA]">{teeToTargetDist} {t(lang, 'ydsLabel')}</span>
              </div>
              {hazardStats.nearestBunkerYards !== null && (
                <div className="border-l border-[#1E4435] pl-3">
                  <span className="text-[10px] text-[#F3E5AB] block">{t(lang, 'bunkerLabel')}</span>
                  <span className="font-bold text-[#E5C158]">{hazardStats.nearestBunkerYards} {t(lang, 'ydsLabel')}</span>
                </div>
              )}
              {hazardStats.nearestWaterYards !== null && (
                <div className="border-l border-[#1E4435] pl-3">
                  <span className="text-[10px] text-rose-300 block">{t(lang, 'waterLabel')}</span>
                  <span className="font-bold text-rose-400">{hazardStats.nearestWaterYards} {t(lang, 'ydsLabel')}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Floating Weather/Lighting & Map Controls in Top Right */}
        <div className="absolute top-3 right-3 z-30 flex items-start gap-2 pointer-events-none">
          <WeatherLightingPanel
            align="right"
            isExpanded={shouldEnforceSinglePanel ? activeMobilePanel === 'weather' : undefined}
            onToggleExpand={
              shouldEnforceSinglePanel && onSetActiveMobilePanel
                ? () => onSetActiveMobilePanel(activeMobilePanel === 'weather' ? null : 'weather')
                : undefined
            }
          />
          <MapControls
            mapTypeId={mapTypeId}
            onMapTypeChange={onMapTypeChange}
            showRings={showRings}
            onToggleRings={onToggleRings}
            showFlightArc={showFlightArc}
            onToggleFlightArc={onToggleFlightArc}
            showHazards={showHazards}
            onToggleHazards={onToggleHazards}
            is3DMode={is3DMode}
            onToggle3DMode={onToggle3DMode}
            isExpanded={shouldEnforceSinglePanel ? activeMobilePanel === 'overlays' : undefined}
            onToggleExpand={
              shouldEnforceSinglePanel && onSetActiveMobilePanel
                ? () => onSetActiveMobilePanel(activeMobilePanel === 'overlays' ? null : 'overlays')
                : undefined
            }
          />
        </div>

        {/* Polylines, Bunker Contours, Red Water, Pin Sun Shadow & Gold Distance Rings */}
        <MapOverlays
          teePosition={selectedTee.position}
          targetPosition={targetPosition}
          pinPosition={resolvedPin}
          showRings={showRings}
          showFlightArc={isPracticeMode ? false : showFlightArc}
          onMapClick={handleMapClick}
          strategy={strategy}
          layupPosition={layupPosition}
          hole={hole}
          showHazards={showHazards}
          weather={weather}
        />

        <PracticeShotOverlay
          shotHistory={practiceShotHistory}
          currentBallPos={practiceBallPos || selectedTee.position}
          aimPos={practiceAimPos || targetPosition}
          shotNumber={practiceShotNumber}
          shotResult={practiceShotResult || null}
          isHitting={isHittingPracticeShot}
          onHitComplete={onPracticeHitComplete || (() => {})}
          pinPosition={resolvedPin}
          isPracticeMode={isPracticeMode}
          onSetAimPos={onSetPracticeAimPos}
        />

        {canRenderAdvancedMarkers && (
          <MapMarkerErrorBoundary resetKey={`${hole.id}-${apiKey}`}>
            {showHazards &&
              hole.hazards.map((hazard) => {
                const isWater = hazard.type === 'water' || hazard.type === 'ocean';
                const isBunker = hazard.type === 'bunker';
                const badgeBg = isWater
                  ? 'bg-[#2A0E14]/95 text-rose-200 border-[#EF4444]'
                  : isBunker
                    ? 'bg-[#0B1D15]/95 text-[#F3E5AB] border-[#D4AF37]/70'
                    : 'bg-[#0B1D15]/95 text-[#E5C158] border-[#D4AF37]/60';
                const dotBg = isWater ? 'bg-[#EF4444]' : 'bg-[#D4AF37]';

                return (
                  <AdvancedMarker
                    key={hazard.id}
                    position={hazard.position}
                    title={`${hazard.name}: ${hazard.description}`}
                  >
                    <div className="flex flex-col items-center cursor-pointer group pointer-events-auto">
                      <div
                        className={`px-2 py-0.5 rounded-md text-[9px] font-bold shadow-md border flex items-center gap-1 transition-transform group-hover:scale-105 ${badgeBg}`}
                      >
                        <span>{hazard.name}</span>
                      </div>
                      <div className={`w-2 h-2 rounded-full border border-[#081510] shadow-sm -mt-0.5 ${dotBg}`} />
                    </div>
                  </AdvancedMarker>
                );
              })}

            {/* Tee Box Marker */}
            <AdvancedMarker
              position={selectedTee.position}
              title={`${hole.courseName} - Tee Box (${selectedTee.name})`}
            >
              <div className="flex flex-col items-center group cursor-pointer">
                <div className="px-2 py-0.5 rounded-md text-[10px] font-black bg-[#0B1D15] text-[#E5C158] shadow-lg border border-[#D4AF37]">
                  {t(lang, 'teeTag')}
                </div>
                <div className="w-3 h-3 rounded-full bg-[#D4AF37] border-2 border-[#081510] shadow-md -mt-0.5" />
              </div>
            </AdvancedMarker>

            {/* 3-Shot Strategy: Shot 1 Layup Marker */}
            {!isPracticeMode && strategy === '3-shot' && layupPosition && (
              <AdvancedMarker position={layupPosition} title="Shot 1 Layup Target">
                <div className="flex flex-col items-center cursor-pointer group">
                  <div className="bg-[#0B1D15] text-[#4ADE80] text-[10px] font-extrabold px-2.5 py-0.5 rounded-md shadow-xl border border-[#4ADE80]/60 flex items-center gap-1 tabular-nums">
                    <Shield className="w-3 h-3 text-[#4ADE80]" />
                    <span>{t(lang, 'layupTag')} ({teeToLayupDist}y)</span>
                  </div>
                  <div className="w-3.5 h-3.5 rounded-full bg-[#4ADE80] border-2 border-[#081510] shadow-md -mt-0.5" />
                </div>
              </AdvancedMarker>
            )}

            {/* Target Marker */}
            {!isPracticeMode && (!isTargetAtPin || strategy === '3-shot') && (
              <AdvancedMarker
                position={targetPosition}
                title={strategy === '3-shot' ? 'Shot 2 Pitch Target' : 'Shot 1 Landing Target'}
              >
                <div className="flex flex-col items-center cursor-pointer group">
                  <div className="bg-[#0B1D15] text-[#F6F3EA] text-[10px] font-extrabold px-2.5 py-0.5 rounded-md shadow-xl border border-[#E5C158] flex items-center gap-1 tabular-nums">
                    <Target className="w-3 h-3 text-[#E5C158]" />
                    <span>
                      {strategy === '3-shot'
                        ? `${t(lang, 'pitchTag')} (${layupToTargetDist}y)`
                        : `${teeToTargetDist} ${t(lang, 'ydsLabel')}`}
                    </span>
                  </div>
                  <div className="w-4 h-4 rounded-full bg-[#E5C158] border-2 border-[#081510] shadow-md -mt-0.5" />
                </div>
              </AdvancedMarker>
            )}

            {/* Green / Pin Marker */}
            <AdvancedMarker position={resolvedPin} title={`Hole #${hole.holeNumber} Pin`}>
              <div className="flex flex-col items-center cursor-pointer group">
                <div className="bg-[#D4AF37] text-[#081510] text-[10px] font-black px-2.5 py-0.5 rounded-md shadow-xl border border-[#081510] flex items-center gap-1">
                  <Flag className="w-3 h-3 text-[#081510]" />
                  <span>{strategy === '3-shot' ? t(lang, 'cupTag') : t(lang, 'pinTag')}</span>
                </div>
                <div className="w-2.5 h-7 border-l-2 border-[#F6F3EA] flex items-start -mt-0.5">
                  <div className="w-3.5 h-2.5 bg-[#D4AF37] rounded-xs shadow-md" />
                </div>
                <div className="w-3 h-3 rounded-full bg-[#4ADE80] border border-[#081510] shadow-md -mt-1.5" />
              </div>
            </AdvancedMarker>
          </MapMarkerErrorBoundary>
        )}
      </Map>

      {/* Atmospheric Sun Lighting, Course Shadows, Morning Fog & Wind-Driven Rain */}
      <CourseAtmosphereOverlay
        weather={weather}
        cameraHeadingDeg={hole.defaultHeading}
        wind={wind}
      />
    </div>
  );
};
