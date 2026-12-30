import React, { useState, useEffect, useMemo } from 'react';
import { GOLF_HOLES } from './data/holes';
import {
  GolfHole,
  LatLngLiteral,
  TeeOption,
  WindCondition,
  Hazard,
  StrategyType,
  PracticeShotResult,
} from './types/golf';
import {
  PinZone,
  CourseOperationsState,
  computePinPositionForZone,
} from './utils/courseOps';
import { GolfMap } from './components/GolfMap';
import { GolfMap3D } from './components/GolfMap3D';
import { HoleSelector } from './components/HoleSelector';
import { ShotPlanner } from './components/ShotPlanner';
import { HoleInfoPanel } from './components/HoleInfoPanel';
import { PracticeShotPanel } from './components/PracticeShotPanel';
import { WelcomeScreen } from './components/WelcomeScreen';
import { GolfTransitionOverlay } from './components/GolfTransitionOverlay';
import { ControlsGuideModal } from './components/ControlsGuideModal';
import { AlpineCrestLogo } from './components/AlpineCrestLogo';
import { GreenContourModal } from './components/GreenContourModal';
import { CaddieHudModal } from './components/CaddieHudModal';
import { BookingModal } from './components/BookingModal';
import { CourseOpsModal } from './components/CourseOpsModal';
import { DisplayModeModal } from './components/DisplayModeModal';
import { ClubManagementSuite } from './components/ClubManagementSuite';
import { MemberLoginModal } from './components/MemberLoginModal';
import { LanguageFlagSwitcher } from './components/LanguageFlagSwitcher';
import { useClubSystem } from './context/ClubSystemContext';
import { t } from './utils/i18n';
import { APIProvider } from '@vis.gl/react-google-maps';
import {
  BookOpen,
  Target,
  LayoutGrid,
  Keyboard,
  Mountain,
  Map as MapIcon,
  Grid3X3,
  Compass,
  Sliders,
  Calendar,
  Menu,
  X,
  Monitor,
  Smartphone,
  ShieldCheck,
  KeyRound,
} from 'lucide-react';
import {
  DisplayMode,
  getSavedDisplayMode,
  saveDisplayMode,
  syncViewportMetaForMode,
  useIsMobile,
} from './utils/useIsMobile';

export default function App() {
  const isAutostart =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('autostart') === '1';

  const [displayMode, setDisplayMode] = useState<DisplayMode>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const urlMode = params.get('mode');
      if (urlMode === 'desktop' || urlMode === 'mobile') {
        saveDisplayMode(urlMode);
        return urlMode;
      }
      const saved = getSavedDisplayMode();
      if (saved) return saved;
      // Default to desktop PC view on wide screens, or mobile portrait if user hasn't picked yet
      return window.innerWidth >= 1024 ? 'desktop' : 'desktop';
    }
    return 'desktop';
  });

  const [showDisplayModeGate, setShowDisplayModeGate] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (isAutostart) return false;
    const saved = getSavedDisplayMode();
    return !saved;
  });

  const [viewportSize, setViewportSize] = useState<{ width: number; height: number }>(() => {
    if (typeof window !== 'undefined') {
      return { width: window.innerWidth, height: window.innerHeight };
    }
    return { width: 1280, height: 800 };
  });

  const [showWelcome, setShowWelcome] = useState<boolean>(() => {
    if (isAutostart) return false;
    return true;
  });
  const [showControlsGuide, setShowControlsGuide] = useState<boolean>(false);
  const [activeModal, setActiveModal] = useState<
    'contour' | 'caddie' | 'booking' | 'ops' | 'command' | 'member' | null
  >(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const { lang, setLang, scoresByHole, updateScore, activeMemberSession } = useClubSystem();

  const [apiKey, setApiKey] = useState<string>(() => {
    return (
      import.meta.env.VITE_GOOGLE_MAPS_API_KEY ||
      sessionStorage.getItem('VITE_GOOGLE_MAPS_API_KEY') ||
      ''
    );
  });

  const [quotaExceeded, setQuotaExceeded] = useState<boolean>(false);

  const handleUpdateApiKey = (newKey: string) => {
    setApiKey(newKey);
    setQuotaExceeded(false);
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('VITE_GOOGLE_MAPS_API_KEY', newKey);
    }
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  const [selectedHole, setSelectedHole] = useState<GolfHole>(GOLF_HOLES[0]);
  const [selectedTee, setSelectedTee] = useState<TeeOption>(GOLF_HOLES[0].teeOptions[0]);
  const [targetPosition, setTargetPosition] = useState<LatLngLiteral>(GOLF_HOLES[0].pinPosition);
  const [mapTypeId, setMapTypeId] = useState<string>('hybrid');
  const [showRings, setShowRings] = useState<boolean>(true);
  const [showFlightArc, setShowFlightArc] = useState<boolean>(true);
  const [showHazards, setShowHazards] = useState<boolean>(true);
  const [is3DMode, setIs3DMode] = useState<boolean>(false);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const [transitionTargetMode, setTransitionTargetMode] = useState<'3d' | '2d'>('3d');
  const [is3DTilesReady, setIs3DTilesReady] = useState<boolean>(false);
  const [mobileOpenPanel, setMobileOpenPanel] = useState<'planner' | 'caddie' | 'camera' | 'overlays' | 'weather' | null>(null);

  // Course Ops & Caddie Scorecard state
  const [opsState, setOpsState] = useState<CourseOperationsState>({
    pinZonesByHole: {},
    stimpmeter: 10.5,
    courseStatus: 'Open for Play',
    lastPublishedAt: null,
  });

  const activePinZone: PinZone = opsState.pinZonesByHole[selectedHole.id] || 'center';
  const activePinPosition = useMemo(
    () => computePinPositionForZone(selectedHole, activePinZone),
    [selectedHole, activePinZone]
  );

  const isForcedDesktop = displayMode === 'desktop';
  const isMobile = useIsMobile();
  const isCompactMobile = !isForcedDesktop || isMobile;
  const isSinglePanelMode = isCompactMobile || viewportSize.width < 960;

  useEffect(() => {
    const updateSize = () => {
      setViewportSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', updateSize);
    window.addEventListener('orientationchange', updateSize);
    return () => {
      window.removeEventListener('resize', updateSize);
      window.removeEventListener('orientationchange', updateSize);
    };
  }, []);

  useEffect(() => {
    syncViewportMetaForMode(displayMode);
  }, [displayMode]);

  const handleSelectDisplayMode = (mode: DisplayMode) => {
    saveDisplayMode(mode);
    setDisplayMode(mode);
    syncViewportMetaForMode(mode);
    setShowDisplayModeGate(false);
    setMobileMenuOpen(false);
    setMobileOpenPanel(null);
  };

  useEffect(() => {
    const win = typeof window !== 'undefined' ? (window as any).google : null;
    if (win?.maps?.importLibrary) {
      win.maps.importLibrary('maps3d').catch(() => {});
    }
  }, [apiKey]);

  useEffect(() => {
    if (!activeModal && !showControlsGuide) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveModal(null);
        setShowControlsGuide(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModal, showControlsGuide]);

  const handleSwitchTo3D = () => {
    if (is3DMode) return;
    setTransitionTargetMode('3d');
    setIsTransitioning(true);
    setIsPracticeMode(false);
    setPracticeShotResult(null);
    setIs3DMode(true);
  };

  const handleSwitchTo2D = () => {
    if (!is3DMode) return;
    setTransitionTargetMode('2d');
    setIsTransitioning(true);
    setIs3DMode(false);
  };

  const handleToggle3DMode = () => {
    if (is3DMode) {
      handleSwitchTo2D();
    } else {
      handleSwitchTo3D();
    }
  };

  const handleTransitionComplete = () => {
    setIsTransitioning(false);
  };

  const [strategy, setStrategy] = useState<StrategyType>('2-shot');
  const [layupPosition, setLayupPosition] = useState<LatLngLiteral>(
    GOLF_HOLES[0].defaultLayupPosition || GOLF_HOLES[0].pinPosition
  );
  const [activeEditingShot, setActiveEditingShot] = useState<1 | 2>(1);

  // Practice Shot State (2D only)
  const [isPracticeMode, setIsPracticeMode] = useState<boolean>(false);
  const [practiceShotResult, setPracticeShotResult] = useState<PracticeShotResult | null>(null);
  const [isHittingPracticeShot, setIsHittingPracticeShot] = useState<boolean>(false);
  const [practiceShotNumber, setPracticeShotNumber] = useState<number>(1);
  const [practiceBallPos, setPracticeBallPos] = useState<LatLngLiteral | null>(null);
  const [practiceAimPos, setPracticeAimPos] = useState<LatLngLiteral | null>(null);
  const [practiceShotHistory, setPracticeShotHistory] = useState<PracticeShotResult[]>([]);

  const [wind, setWind] = useState<WindCondition>({
    speedMph: 8,
    directionDegrees: 45, // Northeast breeze
    label: 'NE Breeze',
  });

  const handleSelectHole = (hole: GolfHole) => {
    const holeZone = opsState.pinZonesByHole[hole.id] || 'center';
    const resolvedPin = computePinPositionForZone(hole, holeZone);
    setSelectedHole(hole);
    setSelectedTee(hole.teeOptions[0]);
    setTargetPosition(resolvedPin);
    if (hole.defaultLayupPosition) {
      setLayupPosition(hole.defaultLayupPosition);
    } else {
      setLayupPosition(resolvedPin);
    }
    setStrategy('2-shot');
    setActiveEditingShot(1);
    setIsPracticeMode(false);
    setPracticeShotResult(null);
    setIsHittingPracticeShot(false);
    setPracticeShotNumber(1);
    setPracticeBallPos(null);
    setPracticeAimPos(null);
    setPracticeShotHistory([]);
  };

  useEffect(() => {
    if (isMobile && isPracticeMode) {
      setIsPracticeMode(false);
      setPracticeShotResult(null);
      setIsHittingPracticeShot(false);
      setPracticeShotHistory([]);
      setPracticeShotNumber(1);
      setPracticeBallPos(null);
      setPracticeAimPos(null);
    }
  }, [isMobile, isPracticeMode]);

  const currentHoleIndex = GOLF_HOLES.findIndex((h) => h.id === selectedHole.id);
  const nextHole = GOLF_HOLES[(currentHoleIndex + 1) % GOLF_HOLES.length];
  const handleNextHole = () => {
    handleSelectHole(nextHole);
  };

  const handleOpenPracticeShot = (startPos?: LatLngLiteral, aimPos?: LatLngLiteral) => {
    if (isMobile) return;
    setIsPracticeMode(true);
    setPracticeShotNumber(1);
    setPracticeBallPos(startPos || selectedTee.position);
    setPracticeAimPos(aimPos || activePinPosition);
    setPracticeShotResult(null);
    setPracticeShotHistory([]);
    setIsHittingPracticeShot(false);
    setMobileOpenPanel('planner');
  };

  const handleTogglePracticeMode = () => {
    if (isMobile) return;
    if (!isPracticeMode) {
      handleOpenPracticeShot();
    } else {
      setIsPracticeMode(false);
      setPracticeShotResult(null);
      setIsHittingPracticeShot(false);
      setPracticeShotHistory([]);
      setPracticeShotNumber(1);
      setPracticeBallPos(null);
      setPracticeAimPos(null);
    }
  };

  const handleExecutePracticeShot = (result: PracticeShotResult) => {
    setPracticeShotResult(result);
    setIsHittingPracticeShot(true);
  };

  const handlePracticeHitComplete = () => {
    setIsHittingPracticeShot(false);
  };

  const handlePlayNextShot = () => {
    if (!practiceShotResult) return;
    setPracticeShotHistory((prev) => [...prev, practiceShotResult]);
    setPracticeBallPos(practiceShotResult.landingPos);
    setPracticeAimPos(activePinPosition);
    setPracticeShotNumber((prev) => prev + 1);
    setPracticeShotResult(null);
    setIsHittingPracticeShot(false);
  };

  const handleReplayPracticeShot = () => {
    setIsHittingPracticeShot(true);
  };

  const handleResetCurrentShot = () => {
    setPracticeShotResult(null);
    setIsHittingPracticeShot(false);
  };

  const handleRetakeOBPracticeShot = () => {
    setPracticeShotNumber((prev) => prev + 2);
    setPracticeShotResult(null);
    setIsHittingPracticeShot(false);
  };

  const handleResetHolePractice = () => {
    setPracticeShotNumber(1);
    setPracticeBallPos(selectedTee.position);
    setPracticeAimPos(activePinPosition);
    setPracticeShotResult(null);
    setPracticeShotHistory([]);
    setIsHittingPracticeShot(false);
  };

  const handleFocusHazard = (hazard: Hazard) => {
    setTargetPosition(hazard.position);
  };

  const handlePublishCourseOps = (
    holeId: string,
    zone: PinZone,
    stimpmeter: number,
    courseStatus: CourseOperationsState['courseStatus']
  ) => {
    setOpsState((prev) => ({
      pinZonesByHole: { ...prev.pinZonesByHole, [holeId]: zone },
      stimpmeter,
      courseStatus,
      lastPublishedAt: new Date().toISOString(),
    }));
    if (holeId === selectedHole.id) {
      const updatedPin = computePinPositionForZone(selectedHole, zone);
      setTargetPosition(updatedPin);
    }
  };

  const handleSelectPinZoneFromContour = (zone: PinZone) => {
    handlePublishCourseOps(selectedHole.id, zone, opsState.stimpmeter, opsState.courseStatus);
  };

  const handleUpdateScore = (holeId: string, strokes: number) => {
    updateScore(holeId, strokes);
  };

  const renderFeatureModals = () => (
    <>
      <ControlsGuideModal
        isOpen={showControlsGuide}
        onClose={() => setShowControlsGuide(false)}
        is3DMode={is3DMode}
      />
      <GreenContourModal
        isOpen={activeModal === 'contour'}
        onClose={() => setActiveModal(null)}
        hole={selectedHole}
        activePin={activePinPosition}
        pinZone={activePinZone}
        stimpmeter={opsState.stimpmeter}
        teePosition={selectedTee.position}
        onSelectPinZone={handleSelectPinZoneFromContour}
      />
      <CaddieHudModal
        isOpen={activeModal === 'caddie'}
        onClose={() => setActiveModal(null)}
        holes={GOLF_HOLES}
        selectedHole={selectedHole}
        onSelectHole={handleSelectHole}
        fromPos={selectedTee.position}
        wind={wind}
        pinZone={activePinZone}
        stimpmeter={opsState.stimpmeter}
        scoresByHole={scoresByHole}
        onUpdateScore={handleUpdateScore}
      />
      <BookingModal
        isOpen={activeModal === 'booking'}
        onClose={() => setActiveModal(null)}
      />
      <CourseOpsModal
        isOpen={activeModal === 'ops'}
        onClose={() => setActiveModal(null)}
        hole={selectedHole}
        opsState={opsState}
        onPublish={handlePublishCourseOps}
      />
      <ClubManagementSuite
        isOpen={activeModal === 'command'}
        onClose={() => setActiveModal(null)}
      />
      <MemberLoginModal
        isOpen={activeModal === 'member'}
        onClose={() => setActiveModal(null)}
      />
    </>
  );

  const wrapWithDisplayStage = (node: React.ReactNode) => {
    return (
      <div className="w-full h-[100dvh] overflow-hidden bg-[#071510]">
        {node}
      </div>
    );
  };

  const renderQuotaBanner = () =>
    quotaExceeded ? (
      <div
        role="alert"
        className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm"
      >
        <span>
          Google Maps Platform quota reached. If you are the app owner, visit{' '}
          <a
            href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-amber-950 hover:text-amber-800"
          >
            maps developer site
          </a>{' '}
          for instructions to update your account.
        </span>
      </div>
    ) : null;

  // Welcome Screen
  if (showWelcome) {
    return (
      <>
        {renderQuotaBanner()}
        {wrapWithDisplayStage(
          <WelcomeScreen
            holes={GOLF_HOLES}
            apiKey={apiKey}
            onUpdateApiKey={handleUpdateApiKey}
            displayMode={displayMode}
            onSwitchDisplayMode={handleSelectDisplayMode}
            onOpenDisplayModePicker={() => setShowDisplayModeGate(true)}
            onOpenModal={(modal) => setActiveModal(modal)}
            onSelectHole={(hole, options) => {
              handleSelectHole(hole);
              setShowWelcome(false);
              if (options?.open3D) {
                setTimeout(() => {
                  setTransitionTargetMode('3d');
                  setIsTransitioning(true);
                  setIsPracticeMode(false);
                  setPracticeShotResult(null);
                  setIs3DMode(true);
                }, 30);
              }
              if (options?.openBooking) {
                setActiveModal('booking');
              }
            }}
          />
        )}
        {renderFeatureModals()}
        <DisplayModeModal
          isOpen={showDisplayModeGate}
          currentMode={displayMode}
          onSelectMode={handleSelectDisplayMode}
          onOpenMemberLogin={() => setActiveModal('member')}
          onClose={getSavedDisplayMode() ? () => setShowDisplayModeGate(false) : undefined}
        />
      </>
    );
  }

  return (
    <>
      {renderQuotaBanner()}
      {wrapWithDisplayStage(
        <div id="golf-app-root" className="flex flex-col h-full w-full bg-[#081510] text-[#F6F3EA] overflow-hidden font-sans select-none">
      {/* Emerald & Gold Consolidated Tablet-First Header */}
      <header
        id="main-header"
        className="relative h-14 px-2 sm:px-3.5 bg-[#072116] border-b border-[#D4AF37]/45 flex items-center justify-between gap-1.5 sm:gap-2 z-30 flex-shrink-0 text-[#F6F3EA] max-w-full"
      >
        {/* Brand Crest & Active Hole Readout */}
        <button
          onClick={() => setShowWelcome(true)}
          title="Back to Alpine Golf Club Overview"
          className="flex items-center gap-1.5 sm:gap-2.5 flex-shrink min-w-0 hover:opacity-90 transition-opacity cursor-pointer text-left"
        >
          <AlpineCrestLogo className="w-7 h-7 sm:w-8 sm:h-8 flex-shrink-0" />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 whitespace-nowrap">
              <h1 className="text-[11px] sm:text-sm font-extrabold tracking-wide uppercase text-[#F5DC86] font-serif-natural truncate">
                <span className="sm:hidden">ALPINE</span>
                <span className="hidden sm:inline">ALPINE GOLF CLUB</span>
              </h1>
              <span className="hidden xl:inline text-[10px] font-bold tracking-widest uppercase text-[#B5CCC0]">
                BANGKOK
              </span>
            </div>
            <p className="text-[9.5px] sm:text-[11px] font-semibold text-[#D7E6DE] tabular-nums whitespace-nowrap truncate">
              {t(lang, 'holePrefix')} {selectedHole.holeNumber} • {t(lang, 'parLabel')} {selectedHole.par} • {selectedTee.yardageToPin + (activePinZone === 'front' ? -5 : activePinZone === 'back' ? 5 : 0)} {t(lang, 'ydsLabel')}
            </p>
          </div>
        </button>

        {/* Tablet, Desktop & Mobile Header Actions */}
        <div className="flex items-center gap-1 sm:gap-1.5 flex-shrink-0">
          {/* Single-Button Flag Language Dropdown */}
          <LanguageFlagSwitcher
            lang={lang}
            onChange={setLang}
            variant="header"
            align="right"
            idPrefix="header-"
          />

          <button
            id="btn-header-toggle-view"
            type="button"
            onClick={handleToggle3DMode}
            className={`flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold border transition cursor-pointer whitespace-nowrap flex-shrink-0 ${
              is3DMode
                ? 'btn-luxury-gold text-[#081510] border-[#FAE8A4]'
                : 'bg-[#0C3523] hover:bg-[#124B32] text-[#F5DC86] border-[#D4AF37]/50'
            }`}
            title={is3DMode ? 'Switch to 2D Satellite' : 'Switch to 3D Terrain'}
          >
            {is3DMode ? <MapIcon className="w-3.5 h-3.5" /> : <Mountain className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{is3DMode ? t(lang, 'view2D') : t(lang, 'view3D')}</span>
            <span className="sm:hidden">{is3DMode ? '2D' : '3D'}</span>
          </button>

          {!isCompactMobile && (
            <>
              <button
                id="btn-header-green-contour"
                type="button"
                onClick={() => setActiveModal('contour')}
                className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-[#0C3523] hover:bg-[#124B32] text-[#E6EFEA] hover:text-white border border-[#D4AF37]/40 transition cursor-pointer whitespace-nowrap flex-shrink-0"
                title="Inspect 3D Green Contour & Slope"
              >
                <Grid3X3 className="w-3.5 h-3.5 text-[#E5C158]" />
                <span>{t(lang, 'greenContour')}</span>
              </button>

              <button
                id="btn-header-caddie-hud"
                type="button"
                onClick={() => setActiveModal('caddie')}
                className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-[#0C3523] hover:bg-[#124B32] text-[#E6EFEA] hover:text-white border border-[#D4AF37]/40 transition cursor-pointer whitespace-nowrap flex-shrink-0"
                title="Open Caddie Companion HUD & Scorecard"
              >
                <Compass className="w-3.5 h-3.5 text-[#E5C158]" />
                <span>{t(lang, 'caddieHud')}</span>
              </button>

              <button
                id="btn-header-course-ops"
                type="button"
                onClick={() => setActiveModal('ops')}
                className="hidden xl:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-[#0C3523] hover:bg-[#124B32] text-[#E6EFEA] hover:text-white border border-[#D4AF37]/40 transition cursor-pointer whitespace-nowrap flex-shrink-0"
                title="Course Operations & Daily Pin Placement"
              >
                <Sliders className="w-3.5 h-3.5 text-[#E5C158]" />
                <span>{t(lang, 'courseOps')}</span>
              </button>

              <button
                id="btn-header-display-mode"
                type="button"
                onClick={() => handleSelectDisplayMode('mobile')}
                className="hidden xl:flex items-center gap-1 px-2 py-1.5 rounded-xl text-xs font-semibold bg-[#0C3523] hover:bg-[#124B32] text-[#F5DC86] border border-[#D4AF37]/45 cursor-pointer whitespace-nowrap flex-shrink-0 transition-colors"
                title="Switch to Mobile Responsive View"
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>{t(lang, 'mobileView')}</span>
              </button>

              <button
                id="btn-header-home"
                type="button"
                onClick={() => setShowWelcome(true)}
                className="hidden xl:flex items-center gap-1.5 px-2 py-1.5 rounded-xl text-xs font-semibold bg-[#0C3523] hover:bg-[#124B32] text-[#E6EFEA] hover:text-white border border-[#D4AF37]/40 cursor-pointer whitespace-nowrap flex-shrink-0 transition-colors"
                title="Return to Welcome Screen"
              >
                <LayoutGrid className="w-3.5 h-3.5 text-[#E5C158]" />
                <span>{t(lang, 'home')}</span>
              </button>

              <button
                id="btn-header-member-pass"
                type="button"
                onClick={() => setActiveModal('member')}
                className={`hidden xl:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer whitespace-nowrap flex-shrink-0 transition ${
                  activeMemberSession
                    ? 'bg-[#134631] text-[#86EFAC] border-[#4ADE80]/60 hover:bg-[#18573D]'
                    : 'bg-[#0C3523] hover:bg-[#124B32] text-[#F5DC86] border-[#D4AF37]/45'
                }`}
                title={
                  activeMemberSession
                    ? `${activeMemberSession.name} (${activeMemberSession.memberCode})`
                    : t(lang, 'memberLoginBtn')
                }
              >
                <KeyRound className="w-3.5 h-3.5" />
                <span>
                  {activeMemberSession ? activeMemberSession.memberCode : t(lang, 'memberLoginBtn')}
                </span>
              </button>

              <button
                id="btn-header-club-command"
                type="button"
                onClick={() => setActiveModal('command')}
                className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-extrabold bg-[#124A32] hover:bg-[#D4AF37] text-[#F5DC86] hover:text-[#081510] border border-[#E5C158]/70 cursor-pointer whitespace-nowrap flex-shrink-0 shadow-md transition"
                title="Open Enterprise Club Command Suite"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{t(lang, 'clubCommand')}</span>
              </button>
            </>
          )}

          <button
            id="btn-header-book-tee-time"
            type="button"
            onClick={() => setActiveModal('booking')}
            className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-extrabold uppercase tracking-wider btn-luxury-gold text-[#081510] cursor-pointer whitespace-nowrap flex-shrink-0 transition"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t(lang, 'bookTeeTime')}</span>
            <span className="sm:hidden">{t(lang, 'bookShort')}</span>
          </button>

          {/* Compact Tools Overflow Menu (always accessible on Mobile & Tablet < xl) */}
          <button
            id="btn-mobile-more-menu"
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-expanded={mobileMenuOpen}
            aria-label="More course tools"
            className={`${isCompactMobile ? 'flex' : 'xl:hidden flex'} p-1.5 rounded-xl bg-[#0C3523] border border-[#E5C158]/55 text-[#F5DC86] cursor-pointer flex-shrink-0`}
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Tablet & Mobile Emerald Crystal Tools Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-tools-menu"
          className={`${
            isCompactMobile ? '' : 'xl:hidden'
          } absolute top-14 right-2 z-40 w-64 crystal-bubble-panel border border-[#E5C158]/70 rounded-2xl p-2 flex flex-col gap-1`}
        >
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              setActiveModal('member');
            }}
            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-[#F5DC86] bg-[#10472F]/85 border border-[#E5C158]/50 text-left cursor-pointer"
          >
            <KeyRound className="w-4 h-4" />
            <span>
              {activeMemberSession
                ? `${activeMemberSession.memberCode} · ${activeMemberSession.lockerNumber}`
                : t(lang, 'memberLoginBtn')}
            </span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              setActiveModal('command');
            }}
            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-extrabold text-[#081510] btn-luxury-gold text-left cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{t(lang, 'clubCommand')}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              setActiveModal('contour');
            }}
            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#F6F3EA] hover:bg-[#144B34]/75 text-left cursor-pointer"
          >
            <Grid3X3 className="w-4 h-4 text-[#E5C158]" />
            <span>{t(lang, 'greenContour')}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              setActiveModal('caddie');
            }}
            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#F6F3EA] hover:bg-[#144B34]/75 text-left cursor-pointer"
          >
            <Compass className="w-4 h-4 text-[#E5C158]" />
            <span>{t(lang, 'caddieHud')}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              setActiveModal('ops');
            }}
            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#F6F3EA] hover:bg-[#144B34]/75 text-left cursor-pointer"
          >
            <Sliders className="w-4 h-4 text-[#E5C158]" />
            <span>{t(lang, 'courseOps')}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              setShowControlsGuide(true);
            }}
            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#F6F3EA] hover:bg-[#144B34]/75 text-left cursor-pointer"
          >
            <Keyboard className="w-4 h-4 text-[#E5C158]" />
            <span>{t(lang, 'controls')}</span>
          </button>
          <button
            type="button"
            onClick={() => handleSelectDisplayMode(isForcedDesktop ? 'mobile' : 'desktop')}
            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-[#F5DC86] hover:bg-[#144B34]/75 text-left cursor-pointer border-t border-[#D4AF37]/30 mt-1 pt-2"
          >
            {isForcedDesktop ? (
              <Smartphone className="w-4 h-4 text-[#E5C158]" />
            ) : (
              <Monitor className="w-4 h-4 text-[#E5C158]" />
            )}
            <span>
              {isForcedDesktop ? t(lang, 'mobileView') : t(lang, 'switchToDesktopPc')}
            </span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              setShowWelcome(true);
            }}
            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#DCE9E1] hover:bg-[#144B34]/75 text-left cursor-pointer"
          >
            <LayoutGrid className="w-4 h-4 text-[#E5C158]" />
            <span>{t(lang, 'home')}</span>
          </button>
        </div>
      )}

      {/* Main Map Viewport */}
      <main className="relative flex-1 w-full h-full overflow-hidden bg-[#081510]">
        <APIProvider apiKey={apiKey || ''} solutionChannel="gmp_mcp_codeassist_v1_aistudio">
          {/* 3D Photorealistic Mode Viewport */}
          <div
            id="golf-3d-map-container"
            className={`absolute inset-0 transition-opacity duration-400 ease-in-out ${
              is3DMode ? 'opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <GolfMap3D
              apiKey={apiKey}
              hole={selectedHole}
              selectedTee={selectedTee}
              targetPosition={targetPosition}
              onSetTarget={setTargetPosition}
              onSelectTee={setSelectedTee}
              wind={wind}
              onUpdateWind={setWind}
              onExit3D={handleSwitchTo2D}
              showHazards={showHazards}
              onToggleHazards={() => setShowHazards((prev) => !prev)}
              strategy={strategy}
              onSelectStrategy={setStrategy}
              layupPosition={layupPosition}
              onSetLayupPosition={setLayupPosition}
              activeEditingShot={activeEditingShot}
              onSetActiveEditingShot={setActiveEditingShot}
              onNextHole={handleNextHole}
              nextHoleNumber={nextHole.holeNumber}
              onReadyStateChange={(ready) => setIs3DTilesReady(ready)}
            />
          </div>

          {/* 2D Interactive Google Map Mode */}
          <div
            id="golf-2d-map-container"
            className={`absolute inset-0 transition-opacity duration-300 ease-in-out ${
              !is3DMode ? 'opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <GolfMap
              apiKey={apiKey}
              hole={selectedHole}
              selectedTee={selectedTee}
              targetPosition={targetPosition}
              pinPosition={activePinPosition}
              onSetTarget={setTargetPosition}
              mapTypeId={mapTypeId}
              onMapTypeChange={setMapTypeId}
              showRings={showRings}
              onToggleRings={() => setShowRings(!showRings)}
              showFlightArc={showFlightArc}
              onToggleFlightArc={() => setShowFlightArc(!showFlightArc)}
              showHazards={showHazards}
              onToggleHazards={() => setShowHazards(!showHazards)}
              is3DMode={is3DMode}
              onToggle3DMode={handleSwitchTo3D}
              onSelectHazard={handleFocusHazard}
              strategy={strategy}
              layupPosition={layupPosition}
              onSetLayupPosition={setLayupPosition}
              activeEditingShot={activeEditingShot}
              practiceShotResult={practiceShotResult}
              isHittingPracticeShot={isHittingPracticeShot}
              onPracticeHitComplete={handlePracticeHitComplete}
              isPracticeMode={!isMobile && isPracticeMode}
              onTogglePracticeMode={!isMobile ? handleTogglePracticeMode : undefined}
              practiceBallPos={practiceBallPos || selectedTee.position}
              practiceAimPos={practiceAimPos || activePinPosition}
              onSetPracticeAimPos={!isMobile ? setPracticeAimPos : undefined}
              practiceShotNumber={practiceShotNumber}
              practiceShotHistory={practiceShotHistory}
              wind={wind}
              activeMobilePanel={mobileOpenPanel}
              onSetActiveMobilePanel={setMobileOpenPanel}
              isSinglePanelMode={isSinglePanelMode}
            />

            {/* Backdrop click-catcher in single-panel mode */}
            {mobileOpenPanel && isSinglePanelMode && (
              <div
                id="panel-backdrop"
                aria-hidden="true"
                onClick={() => setMobileOpenPanel(null)}
                className="fixed inset-0 z-15 bg-transparent cursor-pointer pointer-events-auto"
              />
            )}

            {/* Floating Bottom Cards Positioned Above 1–18 Strip */}
            <div
              className={`absolute bottom-15 md:bottom-16 left-3 right-3 z-20 pointer-events-none flex ${
                isSinglePanelMode ? 'flex-col items-stretch' : 'flex-row items-end'
              } justify-between gap-2 md:gap-3 max-h-[calc(100%-132px)] overflow-hidden`}
            >
              {/* Shot Planner / Practice Shot Card */}
              <div
                className={`pointer-events-auto ${
                  isSinglePanelMode
                    ? 'w-full sm:w-[420px]'
                    : 'w-[345px] lg:w-[375px] xl:w-[400px]'
                } max-w-full ${
                  isSinglePanelMode
                    ? mobileOpenPanel === 'planner'
                      ? 'block self-start'
                      : 'hidden'
                    : 'block'
                }`}
              >
                {!isCompactMobile && isPracticeMode ? (
                  <PracticeShotPanel
                    hole={selectedHole}
                    ballPosition={practiceBallPos || selectedTee.position}
                    aimPosition={practiceAimPos || activePinPosition}
                    pinPosition={activePinPosition}
                    onSetAimPosition={setPracticeAimPos}
                    shotNumber={practiceShotNumber}
                    shotHistory={practiceShotHistory}
                    wind={wind}
                    shotResult={practiceShotResult}
                    isHitting={isHittingPracticeShot}
                    onExecuteShot={handleExecutePracticeShot}
                    onPlayNextShot={handlePlayNextShot}
                    onReplayShot={handleReplayPracticeShot}
                    onResetCurrentShot={handleResetCurrentShot}
                    onRetakeOBShot={handleRetakeOBPracticeShot}
                    onResetHole={handleResetHolePractice}
                    onClose={() => {
                      handleTogglePracticeMode();
                      setMobileOpenPanel(null);
                    }}
                  />
                ) : (
                  <ShotPlanner
                    hole={selectedHole}
                    teePosition={selectedTee.position}
                    targetPosition={targetPosition}
                    pinPosition={activePinPosition}
                    selectedTee={selectedTee}
                    onSelectTee={setSelectedTee}
                    onSetTarget={setTargetPosition}
                    wind={wind}
                    onUpdateWind={setWind}
                    strategy={strategy}
                    onSelectStrategy={setStrategy}
                    layupPosition={layupPosition}
                    onSetLayupPosition={setLayupPosition}
                    activeEditingShot={activeEditingShot}
                    onSetActiveEditingShot={setActiveEditingShot}
                    stimpmeter={opsState.stimpmeter}
                    onCloseMobile={isSinglePanelMode ? () => setMobileOpenPanel(null) : undefined}
                    onOpenPracticeShot={
                      !isCompactMobile
                        ? () => {
                            let initialAim = targetPosition;
                            let initialBall = selectedTee.position;
                            if (strategy === '3-shot' && activeEditingShot === 2 && layupPosition) {
                              initialBall = layupPosition;
                              initialAim = targetPosition;
                            } else if (strategy === '3-shot' && activeEditingShot === 1 && layupPosition) {
                              initialAim = layupPosition;
                            }
                            handleOpenPracticeShot(initialBall, initialAim);
                          }
                        : undefined
                    }
                  />
                )}
              </div>

              {/* Hole Strategy & Hazards Card */}
              <div
                className={`pointer-events-auto ${
                  isSinglePanelMode
                    ? 'w-full sm:w-[420px]'
                    : 'w-[325px] lg:w-[350px] xl:w-[370px]'
                } max-w-full ${
                  isSinglePanelMode
                    ? mobileOpenPanel === 'caddie'
                      ? 'block self-end'
                      : 'hidden'
                    : 'block'
                }`}
              >
                <HoleInfoPanel
                  hole={selectedHole}
                  teePosition={selectedTee.position}
                  targetPosition={targetPosition}
                  pinPosition={activePinPosition}
                  stimpmeter={opsState.stimpmeter}
                  onSetTarget={setTargetPosition}
                  onFocusHazard={handleFocusHazard}
                  onCloseMobile={isSinglePanelMode ? () => setMobileOpenPanel(null) : undefined}
                  defaultExpanded={!isSinglePanelMode ? false : true}
                  onInspectGreen={() => setActiveModal('contour')}
                />
              </div>

              {/* Quick-Access Buttons on Mobile/Tablet */}
              <div
                id="mobile-bottom-nav-bar"
                className={`items-center justify-between w-full pointer-events-none order-last pt-0.5 ${
                  isSinglePanelMode ? 'flex' : 'hidden'
                }`}
              >
                <button
                  type="button"
                  id="btn-mobile-shot-planner"
                  onClick={() => setMobileOpenPanel((prev) => (prev === 'planner' ? null : 'planner'))}
                  className={`pointer-events-auto flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all shadow-xl cursor-pointer border ${
                    mobileOpenPanel === 'planner'
                      ? 'bg-[#D4AF37] text-[#081510] border-[#E5C158]'
                      : 'glass-panel text-[#F6F3EA] border-[#D4AF37]/40'
                  }`}
                  aria-expanded={mobileOpenPanel === 'planner'}
                >
                  <Target className="w-4 h-4 flex-shrink-0" />
                  <span>{t(lang, 'shotPlannerBtn')}</span>
                </button>

                <button
                  type="button"
                  id="btn-mobile-caddie-info"
                  onClick={() => setMobileOpenPanel((prev) => (prev === 'caddie' ? null : 'caddie'))}
                  className={`pointer-events-auto flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all shadow-xl cursor-pointer border ${
                    mobileOpenPanel === 'caddie'
                      ? 'bg-[#D4AF37] text-[#081510] border-[#E5C158]'
                      : 'glass-panel text-[#F6F3EA] border-[#D4AF37]/40'
                  }`}
                  aria-expanded={mobileOpenPanel === 'caddie'}
                >
                  <BookOpen className="w-4 h-4 flex-shrink-0" />
                  <span>{t(lang, 'caddieInfoBtn')}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Continuous Bottom 1–18 Hole Strip */}
          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-25 max-w-[calc(100vw-24px)] pointer-events-auto">
            <HoleSelector
              holes={GOLF_HOLES}
              selectedHole={selectedHole}
              onSelectHole={handleSelectHole}
            />
          </div>

          {/* Mode Transition Overlay */}
          <GolfTransitionOverlay
            isVisible={isTransitioning}
            targetMode={transitionTargetMode}
            hole={selectedHole}
            is3DReady={is3DTilesReady}
            onTransitionComplete={handleTransitionComplete}
          />
        </APIProvider>
      </main>

      <div role="status" aria-live="polite" className="sr-only">
        {`Now viewing Alpine Golf Club Hole ${selectedHole.holeNumber}, Par ${selectedHole.par}, ${selectedHole.yardage} yards. Mode: ${is3DMode ? '3D Photorealistic Mesh' : '2D Satellite'}.`}
      </div>
    </div>
      )}

      {/* Feature Modals & Display Mode Gate */}
      {renderFeatureModals()}
      <DisplayModeModal
        isOpen={showDisplayModeGate}
        currentMode={displayMode}
        onSelectMode={handleSelectDisplayMode}
        onOpenMemberLogin={() => setActiveModal('member')}
        onClose={getSavedDisplayMode() ? () => setShowDisplayModeGate(false) : undefined}
      />
    </>
  );
}
