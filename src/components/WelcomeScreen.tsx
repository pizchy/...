import React, { useState } from 'react';
import { GolfHole } from '../types/golf';
import { ApiKeyBar } from './ApiKeyBar';
import { AlpineCrestLogo } from './AlpineCrestLogo';
import { LanguageFlagSwitcher } from './LanguageFlagSwitcher';
import { computeCourseScorecardTotals } from '../utils/courseOps';
import { DisplayMode, useIsLandscapeMobile, useIsMobile } from '../utils/useIsMobile';
import { useClubSystem } from '../context/ClubSystemContext';
import { t } from '../utils/i18n';
import { formatMaskedCardLabel } from '../utils/memberAuth';
import {
  ArrowRight,
  Award,
  Calendar,
  Camera,
  ChevronDown,
  Compass,
  CreditCard,
  Flag,
  KeyRound,
  MapPin,
  Monitor,
  Search,
  Smartphone,
  Target,
  TrendingUp,
  X,
} from 'lucide-react';

export type WelcomeModalType = 'contour' | 'caddie' | 'booking' | 'ops' | 'member';

interface WelcomeScreenProps {
  holes: GolfHole[];
  onSelectHole: (hole: GolfHole, options?: { open3D?: boolean; openBooking?: boolean }) => void;
  onOpenModal?: (modal: WelcomeModalType) => void;
  displayMode: DisplayMode;
  onSwitchDisplayMode: (mode: DisplayMode) => void;
  onOpenDisplayModePicker: () => void;
  apiKey?: string;
  onUpdateApiKey?: (key: string) => void;
}

import islandGreenImg from '../assets/images/slide_002-1.jpg';
import clubhouseLakeImg from '../assets/images/slide_003-1-1.jpg';
import aerialCourseImg from '../assets/images/DJI_0088-Copy.jpg';

const REAL_COURSE_PHOTOS = [
  {
    id: 'island',
    labelEn: 'Island Green',
    labelTh: 'กรีนเกาะกลางน้ำ',
    labelJa: 'アイランドグリーン',
    labelKo: '아일랜드 그린',
    src: islandGreenImg,
    caption: 'Signature Island Green & Bunkers · Alpine Golf Club Bangkok',
  },
  {
    id: 'clubhouse',
    labelEn: 'Clubhouse Lake',
    labelTh: 'คลับเฮาส์ริมน้ำ',
    labelJa: 'クラブハウス湖畔',
    labelKo: '클럽하우스 레이크',
    src: clubhouseLakeImg,
    caption: 'Alpine Golf Club Bangkok Clubhouse & 18th Lake',
  },
  {
    id: 'aerial',
    labelEn: 'Aerial Course',
    labelTh: 'มุมสูงสนามจริง',
    labelJa: '空撮コース全景',
    labelKo: '항공 코스 전경',
    src: aerialCourseImg,
    caption: 'Aerial Championship Holes & Water Corridors',
  },
] as const;

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  holes,
  onSelectHole,
  onOpenModal,
  displayMode,
  onSwitchDisplayMode,
  onOpenDisplayModePicker,
  apiKey = '',
  onUpdateApiKey,
}) => {
  const { lang, setLang, activeMemberSession } = useClubSystem();
  const [featuredId, setFeaturedId] = useState<string>(holes[0]?.id || 'alpine-hole-1');
  const [activePhotoIdx, setActivePhotoIdx] = useState<number>(0);
  const [showHoleDrawer, setShowHoleDrawer] = useState<boolean>(false);
  const [activeNine, setActiveNine] = useState<'front' | 'back'>('front');
  const isLandscapeMobile = useIsLandscapeMobile();
  const isMobileViewport = useIsMobile();

  const isForcedDesktop = displayMode === 'desktop';
  const useMobileLayout = !isForcedDesktop || isMobileViewport;
  const selectedCourseHole = holes.find((h) => h.id === featuredId) || holes[0];
  const totals = computeCourseScorecardTotals(holes);
  const currentPhoto = REAL_COURSE_PHOTOS[activePhotoIdx] || REAL_COURSE_PHOTOS[0];

  const frontNine = holes.filter((h) => h.holeNumber <= 9);
  const backNine = holes.filter((h) => h.holeNumber > 9);
  const visibleHoles = activeNine === 'front' ? frontNine : backNine;

  const getPhotoLabel = (photo: (typeof REAL_COURSE_PHOTOS)[number]) => {
    if (lang === 'th') return photo.labelTh;
    if (lang === 'ja') return photo.labelJa;
    if (lang === 'ko') return photo.labelKo;
    return photo.labelEn;
  };

  // Responsive Mobile Companion Layout (emerald crystal glass over vivid golf photography)
  if (useMobileLayout) {
    return (
      <div
        id="welcome-screen"
        className="relative w-full h-full bg-[#071D14] text-white flex flex-col select-none overflow-y-auto overflow-x-hidden overscroll-y-contain pb-8"
      >
        {/* Atmospheric Soft Course Background */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          <img
            src={currentPhoto.src}
            alt={currentPhoto.caption}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-55 brightness-[1.08] saturate-[1.06]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(6,22,16,0.34) 0%, rgba(6,22,16,0.48) 100%)',
            }}
          />
        </div>

        {/* Mobile Top Emerald Crystal Bar */}
        <header className="sticky top-0 z-20 px-2.5 pt-2.5 pb-2 space-y-2 w-full max-w-xl mx-auto flex-shrink-0">
          <div className="crystal-bubble-panel border border-[#E5C158]/65 rounded-2xl px-3 py-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <AlpineCrestLogo className="w-7 h-7 flex-shrink-0" />
              <div className="min-w-0">
                <div className="text-[11px] sm:text-xs font-extrabold tracking-wide uppercase text-[#F5DC86] font-serif-natural truncate">
                  ALPINE GOLF CLUB
                </div>
                <div className="text-[8.5px] sm:text-[9px] font-semibold tracking-[0.12em] uppercase text-[#DCE9E1] truncate">
                  PATHUM THANI · 3D TWIN
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 flex-shrink-0">
              <button
                id="btn-switch-desktop-mode"
                type="button"
                onClick={() => onSwitchDisplayMode('desktop')}
                title="Switch to Cart Tablet / PC Mode"
                className="px-2 py-1.5 rounded-lg btn-luxury-glass border border-[#E5C158]/55 text-[#F5DC86] text-[10px] font-bold flex items-center gap-1 cursor-pointer whitespace-nowrap"
              >
                <Monitor className="w-3 h-3" />
                <span>{t(lang, 'cartPcShort')}</span>
              </button>
              <button
                id="btn-welcome-course-ops"
                type="button"
                onClick={() => (onOpenModal ? onOpenModal('ops') : onSelectHole(selectedCourseHole))}
                className="px-2.5 py-1.5 rounded-lg btn-luxury-gold text-[#081510] text-[10px] font-extrabold uppercase cursor-pointer whitespace-nowrap"
              >
                OPS
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2">
            <LanguageFlagSwitcher
              lang={lang}
              onChange={setLang}
              variant="compact"
              align="left"
              idPrefix="mobile-welcome-"
            />
            <button
              id="btn-welcome-member-mobile"
              type="button"
              onClick={() => onOpenModal?.('member')}
              className="px-2.5 py-1.5 rounded-xl btn-luxury-glass border border-[#E5C158]/55 text-[10px] font-bold text-white flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              {activeMemberSession ? (
                <>
                  <CreditCard className="w-3 h-3 text-[#F5DC86]" />
                  <span>{activeMemberSession.memberCode} · #{activeMemberSession.lockerNumber}</span>
                </>
              ) : (
                <>
                  <KeyRound className="w-3 h-3 text-[#F5DC86]" />
                  <span>{t(lang, 'memberLoginBtn')}</span>
                </>
              )}
            </button>
          </div>
        </header>

        {/* Mobile Panoramic Real Photo Hero Frame + Inset Emerald Crystal Card */}
        <main className="relative z-10 px-2.5 pb-6 space-y-3 w-full max-w-xl mx-auto flex-shrink-0">
          <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-[#E5C158]/60 shadow-2xl">
            <img
              src={currentPhoto.src}
              alt={currentPhoto.caption}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center brightness-[1.05] contrast-[1.04] saturate-[1.06]"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(6,18,13,0) 56%, rgba(6,18,13,0.72) 100%)',
              }}
            />
            <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
              <span className="text-[10px] font-semibold text-white truncate">
                {currentPhoto.caption}
              </span>
              <div className="flex items-center gap-1 crystal-bubble-well border border-[#D4AF37]/45 rounded-lg p-0.5 flex-shrink-0">
                {REAL_COURSE_PHOTOS.map((photo, idx) => (
                  <button
                    key={photo.id}
                    id={`btn-photo-${photo.id}`}
                    type="button"
                    onClick={() => setActivePhotoIdx(idx)}
                    className={`px-2 py-0.5 rounded text-[9px] font-bold cursor-pointer ${
                      activePhotoIdx === idx ? 'btn-luxury-gold text-[#081510]' : 'text-[#EAF2ED]'
                    }`}
                  >
                    {idx === 0 ? t(lang, 'photoGreenShort') : idx === 1 ? t(lang, 'photoClubhouseShort') : t(lang, 'photoAerialShort')}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Inset Compact Emerald Crystal Hero Card with Clear Side Breathing Margins */}
          <div className="w-[87%] max-w-[330px] mx-auto crystal-bubble-panel border border-[#E5C158]/65 rounded-[22px] p-3.5 space-y-2.5">
            <div className="inline-flex items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-wider text-[#F5DC86]">
              <Award className="w-3 h-3 text-[#F5DC86] flex-shrink-0" />
              <span>{t(lang, 'welcomeOfficialBadge')}</span>
            </div>

            <h1 className="font-serif-natural font-bold text-[19px] sm:text-xl leading-[1.18] uppercase">
              <span className="block text-[#F5DC86]">{t(lang, 'welcomeHeroLine1')}</span>
              <span className="block text-white">{t(lang, 'welcomeHeroLine2')}</span>
            </h1>

            <p className="text-[11.5px] text-[#E8F1EC] leading-snug">
              {t(lang, 'welcomeHeroSub')}
            </p>

            <div className="grid grid-cols-1 gap-2 pt-0.5">
              <button
                id="btn-launch-featured-3d"
                type="button"
                onClick={() => onSelectHole(selectedCourseHole, { open3D: true })}
                className="w-full py-2.5 px-3.5 rounded-xl btn-luxury-gold text-[#081510] text-[11px] font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{t(lang, 'welcomeLaunch3D')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  id="btn-launch-featured-hole"
                  type="button"
                  onClick={() => onSelectHole(selectedCourseHole)}
                  className="py-2 px-2.5 rounded-xl btn-luxury-glass border border-[#E5C158]/60 text-[#F5DC86] text-[10.5px] font-bold flex items-center justify-center gap-1 cursor-pointer"
                >
                  <span className="truncate">{t(lang, 'welcome2DSatellite')}</span>
                  <ChevronDown className="w-3 h-3 -rotate-90 flex-shrink-0" />
                </button>
                <button
                  id="btn-welcome-book-tee"
                  type="button"
                  onClick={() =>
                    onOpenModal
                      ? onOpenModal('booking')
                      : onSelectHole(selectedCourseHole, { openBooking: true })
                  }
                  className="py-2 px-2.5 rounded-xl btn-luxury-glass border border-[#E5C158]/60 text-white text-[10.5px] font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Calendar className="w-3 h-3 text-[#F5DC86] flex-shrink-0" />
                  <span className="truncate">{t(lang, 'welcomeBookTee')}</span>
                </button>
              </div>
            </div>

            <div className="pt-2 border-t border-[#D4AF37]/30 grid grid-cols-2 gap-1.5 text-left">
              <button
                type="button"
                onClick={() => onSelectHole(selectedCourseHole)}
                className="p-2 rounded-xl crystal-bubble-card border border-[#E5C158]/65 flex items-start gap-1.5 cursor-pointer"
              >
                <Flag className="w-3 h-3 text-[#F5DC86] mt-0.5 flex-shrink-0" />
                <div className="min-w-0">
                  <div className="text-[10px] font-extrabold text-white leading-tight">{t(lang, 'holesCountLabel')}</div>
                  <div className="text-[9px] text-[#DCE9E1] tabular-nums leading-tight mt-0.5">
                    {t(lang, 'parLabel')} {totals.totalPar} · {totals.totalYards.toLocaleString()} {t(lang, 'yardsWord')}
                  </div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => (onOpenModal ? onOpenModal('contour') : onSelectHole(selectedCourseHole))}
                className="p-2 rounded-xl crystal-bubble-card border border-[#E5C158]/65 flex items-start gap-1.5 cursor-pointer"
              >
                <TrendingUp className="w-3 h-3 text-[#F5DC86] mt-0.5 flex-shrink-0" />
                <div className="min-w-0">
                  <div className="text-[10px] font-extrabold text-white leading-tight">{t(lang, 'welcomeNavContour')}</div>
                  <div className="text-[9px] text-[#DCE9E1] leading-tight mt-0.5">{t(lang, 'stimpBreakSub')}</div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => (onOpenModal ? onOpenModal('caddie') : onSelectHole(selectedCourseHole))}
                className="p-2 rounded-xl crystal-bubble-card border border-[#E5C158]/65 flex items-start gap-1.5 cursor-pointer"
              >
                <Compass className="w-3 h-3 text-[#F5DC86] mt-0.5 flex-shrink-0" />
                <div className="min-w-0">
                  <div className="text-[10px] font-extrabold text-white leading-tight">{t(lang, 'caddieHud')}</div>
                  <div className="text-[9px] text-[#DCE9E1] leading-tight mt-0.5">{t(lang, 'folioHudSub')}</div>
                </div>
              </button>
              <button
                type="button"
                onClick={onOpenDisplayModePicker}
                className="p-2 rounded-xl crystal-bubble-card border border-[#E5C158]/70 flex items-start gap-1.5 cursor-pointer"
              >
                <Monitor className="w-3 h-3 text-[#F5DC86] mt-0.5 flex-shrink-0" />
                <div className="min-w-0">
                  <div className="text-[10px] font-extrabold text-[#F5DC86] leading-tight">{t(lang, 'displayModeLabel')}</div>
                  <div className="text-[9px] text-[#DCE9E1] leading-tight mt-0.5">{t(lang, 'cartPcShort')} / {t(lang, 'mobileView')}</div>
                </div>
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // Full Cart Tablet Layout (Emerald Crystal Glass Cards with Gold Borders over Vivid Course)
  return (
    <div
      id="welcome-screen"
      className="relative w-full h-full bg-[#082217] text-white overflow-y-auto overflow-x-hidden overscroll-y-contain flex flex-col justify-between select-none"
    >
      {/* Bright Full-Bleed Real Alpine Golf Club Bangkok Photography */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <img
          src={currentPhoto.src}
          alt={currentPhoto.caption}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center brightness-[1.06] contrast-[1.04] saturate-[1.06] transition-opacity duration-500"
        />
        {/* Clean Left-Side Scrim for Crisp Typography */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(4,16,11,0.72) 0%, rgba(4,16,11,0.44) 34%, rgba(4,16,11,0.10) 58%, rgba(4,16,11,0) 76%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(4,16,11,0.28) 0%, rgba(4,16,11,0) 18%, rgba(4,16,11,0) 76%, rgba(4,16,11,0.52) 100%)',
          }}
        />
      </div>

      {/* Top Emerald Crystal Navigation Bar (Tablet-First Max Width) */}
      <header className="relative z-20 w-full max-w-[1180px] mx-auto px-3 sm:px-5 pt-3 sm:pt-4 flex-shrink-0">
        <div className="crystal-bubble-panel border border-[#E5C158]/60 rounded-2xl px-3 sm:px-4 py-2 flex items-center justify-between gap-2">
          {/* Brand Crest */}
          <div className="flex items-center gap-2 flex-shrink-0 min-w-0">
            <AlpineCrestLogo className="w-8 h-8 flex-shrink-0" />
            <div className="min-w-0">
              <div className="text-xs sm:text-[12.5px] font-extrabold tracking-wide uppercase text-[#F5DC86] font-serif-natural whitespace-nowrap">
                ALPINE GOLF CLUB
              </div>
              <div className="text-[8.5px] font-semibold tracking-[0.14em] uppercase text-[#DCE9E1] whitespace-nowrap">
                3D DIGITAL TWIN · PATHUM THANI
              </div>
            </div>
          </div>

          {/* Inline Nav Links shown cleanly on Wide Tablet/Desktop (xl+) */}
          <nav
            aria-label="Primary Welcome Navigation"
            className="hidden xl:flex items-center gap-2.5 text-[10.5px] font-bold tracking-[0.04em] uppercase text-[#EDF4F0]"
          >
            <button
              id="nav-welcome-3d"
              type="button"
              onClick={() => onSelectHole(selectedCourseHole, { open3D: true })}
              className="hover:text-[#F5DC86] transition-colors cursor-pointer whitespace-nowrap"
            >
              {t(lang, 'welcomeNav3D')}
            </button>
            <button
              id="nav-welcome-planner"
              type="button"
              onClick={() => onSelectHole(selectedCourseHole)}
              className="hover:text-[#F5DC86] transition-colors cursor-pointer whitespace-nowrap"
            >
              {t(lang, 'welcomeNavPlanner')}
            </button>
            <button
              id="nav-welcome-tee-times"
              type="button"
              onClick={() =>
                onOpenModal
                  ? onOpenModal('booking')
                  : onSelectHole(selectedCourseHole, { openBooking: true })
              }
              className="hover:text-[#F5DC86] transition-colors cursor-pointer whitespace-nowrap"
            >
              {t(lang, 'welcomeNavTeeTimes')}
            </button>
            <button
              id="nav-welcome-caddie"
              type="button"
              onClick={() => (onOpenModal ? onOpenModal('caddie') : onSelectHole(selectedCourseHole))}
              className="hover:text-[#F5DC86] transition-colors cursor-pointer whitespace-nowrap"
            >
              {t(lang, 'welcomeNavCaddie')}
            </button>
            <button
              id="nav-welcome-contour"
              type="button"
              onClick={() => (onOpenModal ? onOpenModal('contour') : onSelectHole(selectedCourseHole))}
              className="hover:text-[#F5DC86] transition-colors cursor-pointer whitespace-nowrap"
            >
              {t(lang, 'welcomeNavContour')}
            </button>
          </nav>

          {/* Right Controls: API Key, Display Mode, 4-Lang Flag Switcher, Member Login, Hole Jump, Course Ops */}
          <div className="flex items-center gap-1.5 flex-shrink-0">
            {onUpdateApiKey && <ApiKeyBar apiKey={apiKey} onUpdateApiKey={onUpdateApiKey} />}

            {/* Display Mode Quick Switcher (Cart Tablet vs Mobile) */}
            <div className="hidden lg:flex items-center crystal-bubble-well border border-[#D4AF37]/45 rounded-xl p-0.5 text-[10px] font-bold">
              <button
                id="btn-welcome-mode-pc"
                type="button"
                onClick={() => onSwitchDisplayMode('desktop')}
                title="Cart Tablet / PC Mode"
                className="px-2 py-1 rounded-lg btn-luxury-gold text-[#081510] flex items-center gap-1 cursor-pointer whitespace-nowrap"
              >
                <Monitor className="w-3 h-3" />
                <span>{t(lang, 'cartPcShort')}</span>
              </button>
              <button
                id="btn-welcome-mode-mobile"
                type="button"
                onClick={() => onSwitchDisplayMode('mobile')}
                title="Golfer Mobile Mode"
                className="px-2 py-1 rounded-lg text-[#EAF2ED] hover:text-white flex items-center gap-1 cursor-pointer whitespace-nowrap"
              >
                <Smartphone className="w-3 h-3" />
                <span>{t(lang, 'mobileView')}</span>
              </button>
            </div>

            <LanguageFlagSwitcher
              lang={lang}
              onChange={setLang}
              variant="compact"
              idPrefix="welcome-"
            />

            {onOpenModal && (
              <button
                id="btn-welcome-member-login"
                type="button"
                onClick={() => onOpenModal('member')}
                className="px-2.5 py-1.5 rounded-xl btn-luxury-glass border border-[#E5C158]/60 text-white text-[10px] font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                title={activeMemberSession ? formatMaskedCardLabel(activeMemberSession.cardOnFile) : t(lang, 'memberLoginBtn')}
              >
                <CreditCard className="w-3.5 h-3.5 text-[#F5DC86]" />
                <span className="hidden sm:inline">
                  {activeMemberSession
                    ? `${activeMemberSession.memberCode} · ${activeMemberSession.lockerNumber}`
                    : t(lang, 'memberLoginBtn')}
                </span>
              </button>
            )}

            <button
              id="btn-welcome-hole-picker"
              type="button"
              onClick={() => setShowHoleDrawer((v) => !v)}
              title="Browse Holes 1–18"
              aria-expanded={showHoleDrawer}
              className="p-1.5 rounded-xl btn-luxury-glass border border-[#E5C158]/55 text-white hover:text-[#F5DC86] transition cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
            </button>

            <button
              id="btn-welcome-course-ops"
              type="button"
              onClick={() => (onOpenModal ? onOpenModal('ops') : onSelectHole(selectedCourseHole))}
              className="px-3 py-1.5 rounded-xl btn-luxury-gold text-[#081510] text-[10.5px] font-extrabold uppercase tracking-wider whitespace-nowrap cursor-pointer"
            >
              {t(lang, 'courseOps')}
            </button>
          </div>
        </div>

        {/* Optional Quick Hole Picker Drawer (Emerald Crystal Glass) */}
        {showHoleDrawer && (
          <div
            id="welcome-hole-drawer"
            className="mt-2 crystal-bubble-panel border border-[#E5C158]/65 rounded-2xl p-4"
          >
            <div className="flex items-center justify-between mb-2.5">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#F5DC86]">
                  {t(lang, 'quickJumpTitle')}
                </span>
                <div className="flex items-center crystal-bubble-well p-0.5 rounded-lg border border-[#D4AF37]/45">
                  <button
                    id="welcome-nine-front"
                    type="button"
                    onClick={() => setActiveNine('front')}
                    className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${
                      activeNine === 'front' ? 'btn-luxury-gold text-[#081510]' : 'text-[#EAF2ED]'
                    }`}
                  >
                    {t(lang, 'outNine')}
                  </button>
                  <button
                    id="welcome-nine-back"
                    type="button"
                    onClick={() => setActiveNine('back')}
                    className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${
                      activeNine === 'back' ? 'btn-luxury-gold text-[#081510]' : 'text-[#EAF2ED]'
                    }`}
                  >
                    {t(lang, 'inNine')}
                  </button>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowHoleDrawer(false)}
                aria-label="Close Hole Selector"
                className="p-1 rounded-lg text-[#DCE9E1] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-9 gap-1.5 tabular-nums">
              {visibleHoles.map((hole) => {
                const isActive = hole.id === selectedCourseHole?.id;
                return (
                  <button
                    key={hole.id}
                    type="button"
                    id={`welcome-tab-${hole.id}`}
                    onClick={() => {
                      setFeaturedId(hole.id);
                      setShowHoleDrawer(false);
                      onSelectHole(hole);
                    }}
                    className={`px-2 py-1.5 rounded-xl border text-center transition cursor-pointer ${
                      isActive
                        ? 'btn-luxury-gold text-[#081510] border-[#FAE8A4] font-bold'
                        : 'crystal-bubble-card text-white border-[#E5C158]/55 hover:border-[#FAE8A4]'
                    }`}
                  >
                    <div className="text-xs font-black">#{hole.holeNumber}</div>
                    <div className={`text-[9px] ${isActive ? 'text-[#081510]/85 font-semibold' : 'text-[#F5DC86]'}`}>
                      P{hole.par} · {hole.yardage}y
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Main Left-Aligned Hero Composition in Tablet-Proportioned Emerald Card */}
      <main className="relative z-10 w-full max-w-[1180px] mx-auto px-4 sm:px-6 py-4 flex-1 flex items-center">
        <div
          className={`max-w-xl crystal-bubble-panel border border-[#E5C158]/60 rounded-3xl p-5 sm:p-6 ${
            isLandscapeMobile ? 'space-y-2.5' : 'space-y-4'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl crystal-bubble-well border border-[#E5C158]/55 text-[10px] font-bold uppercase tracking-[0.16em] text-[#F5DC86]">
            <Award className="w-3.5 h-3.5 text-[#F5DC86] flex-shrink-0" />
            <span>{t(lang, 'welcomeOfficialBadge')}</span>
          </div>

          <h1 className="font-serif-natural font-bold tracking-tight uppercase text-3xl sm:text-4xl lg:text-[44px] leading-[1.08]">
            <span className="block text-[#F5DC86]">{t(lang, 'welcomeHeroLine1')}</span>
            <span className="block text-white">{t(lang, 'welcomeHeroLine2')}</span>
          </h1>

          <p className="text-xs sm:text-[14.5px] text-[#EAF2ED] leading-relaxed max-w-md">
            {t(lang, 'welcomeHeroSub')}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              id="btn-launch-featured-3d"
              type="button"
              onClick={() => onSelectHole(selectedCourseHole, { open3D: true })}
              className="px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl btn-luxury-gold text-[#081510] text-xs sm:text-sm font-extrabold uppercase tracking-wider flex items-center gap-2 cursor-pointer"
            >
              <span>{t(lang, 'welcomeLaunch3D')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              id="btn-welcome-book-tee"
              type="button"
              onClick={() =>
                onOpenModal
                  ? onOpenModal('booking')
                  : onSelectHole(selectedCourseHole, { openBooking: true })
              }
              className="px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl btn-luxury-glass border border-[#E5C158]/65 hover:border-[#FAE8A4] text-white text-xs sm:text-sm font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-[#F5DC86]" />
              <span>{t(lang, 'welcomeBookTee')}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl crystal-bubble-well border border-[#D4AF37]/45 text-xs font-medium text-[#EDF4F0] tabular-nums">
              <MapPin className="w-3.5 h-3.5 text-[#F5DC86] flex-shrink-0" />
              <span>
                {t(lang, 'holesCountLabel')} · {t(lang, 'parLabel')} {totals.totalPar} · {totals.totalYards.toLocaleString()} {t(lang, 'yardsWord')} · Pathum Thani
              </span>
            </div>

            <button
              id="btn-launch-featured-hole"
              type="button"
              onClick={() => onSelectHole(selectedCourseHole)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl btn-luxury-glass border border-[#E5C158]/65 text-xs font-bold text-[#F5DC86] cursor-pointer"
            >
              <span>{`${t(lang, 'welcome2DSatellite')} · ${t(lang, 'holePrefix')} #${selectedCourseHole.holeNumber}`}</span>
              <ChevronDown className="w-3.5 h-3.5 -rotate-90" />
            </button>

            <button
              id="btn-welcome-open-display-gate"
              type="button"
              onClick={onOpenDisplayModePicker}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl crystal-bubble-well border border-[#D4AF37]/45 hover:border-[#E5C158] text-xs font-semibold text-[#EAF2ED] hover:text-[#F5DC86] cursor-pointer transition"
              title="Open Display Mode & Device Picker"
            >
              <Monitor className="w-3.5 h-3.5 text-[#F5DC86]" />
              <span>{t(lang, 'cartMobilePicker')}</span>
            </button>
          </div>
        </div>
      </main>

      {/* Bottom 4-Column Emerald Crystal Feature Dock + Real Location Photo Switcher */}
      <footer className="relative z-20 w-full max-w-[1180px] mx-auto px-3 sm:px-5 pb-4 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-2.5 flex-shrink-0">
        <div className="flex-1 crystal-bubble-panel border border-[#E5C158]/60 rounded-2xl px-4 py-2.5 grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-0 lg:divide-x lg:divide-[#D4AF37]/30">
          <button
            type="button"
            onClick={() => onSelectHole(selectedCourseHole)}
            className="flex items-center gap-2.5 lg:pr-4 text-left hover:opacity-90 transition cursor-pointer"
          >
            <Flag className="w-4 h-4 text-[#F5DC86] flex-shrink-0" />
            <div className="min-w-0">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-white truncate">
                {t(lang, 'welcomeFeat1Title')}
              </div>
              <div className="text-[10px] text-[#DCE9E1] tabular-nums truncate">
                {t(lang, 'parLabel')} {totals.totalPar} · {totals.totalYards.toLocaleString()} {t(lang, 'yardsWord')}
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => (onOpenModal ? onOpenModal('contour') : onSelectHole(selectedCourseHole))}
            className="flex items-center gap-2.5 lg:px-4 text-left hover:opacity-90 transition cursor-pointer"
          >
            <TrendingUp className="w-4 h-4 text-[#F5DC86] flex-shrink-0" />
            <div className="min-w-0">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-white truncate">
                {t(lang, 'welcomeFeat2Title')}
              </div>
              <div className="text-[10px] text-[#DCE9E1] truncate">
                {t(lang, 'welcomeFeat2Sub')}
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => (onOpenModal ? onOpenModal('ops') : onSelectHole(selectedCourseHole))}
            className="flex items-center gap-2.5 lg:px-4 text-left hover:opacity-90 transition cursor-pointer"
          >
            <Target className="w-4 h-4 text-[#F5DC86] flex-shrink-0" />
            <div className="min-w-0">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-white truncate">
                {t(lang, 'welcomeFeat3Title')}
              </div>
              <div className="text-[10px] text-[#DCE9E1] truncate">
                {t(lang, 'welcomeFeat3Sub')}
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() =>
              onOpenModal
                ? onOpenModal('booking')
                : onSelectHole(selectedCourseHole, { openBooking: true })
            }
            className="flex items-center gap-2.5 lg:pl-4 text-left hover:opacity-90 transition cursor-pointer"
          >
            <Compass className="w-4 h-4 text-[#F5DC86] flex-shrink-0" />
            <div className="min-w-0">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-white truncate">
                {t(lang, 'welcomeFeat4Title')}
              </div>
              <div className="text-[10px] text-[#DCE9E1] truncate">
                {t(lang, 'welcomeFeat4Sub')}
              </div>
            </div>
          </button>
        </div>

        {/* Real Location Photo Angle Switcher */}
        <div className="crystal-bubble-panel border border-[#E5C158]/60 rounded-xl p-1.5 flex items-center justify-center gap-1 flex-shrink-0 self-center lg:self-auto">
          <span className="flex items-center gap-1 px-2 text-[9px] font-bold uppercase tracking-wider text-[#F5DC86]">
            <Camera className="w-3 h-3" />
            <span>{t(lang, 'viewLabel')}</span>
          </span>
          {REAL_COURSE_PHOTOS.map((photo, idx) => (
            <button
              key={photo.id}
              id={`btn-photo-${photo.id}`}
              type="button"
              onClick={() => setActivePhotoIdx(idx)}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition cursor-pointer whitespace-nowrap ${
                activePhotoIdx === idx
                  ? 'btn-luxury-gold text-[#081510]'
                  : 'text-[#EAF2ED] hover:text-white hover:bg-[#144B34]/70'
              }`}
            >
              {getPhotoLabel(photo)}
            </button>
          ))}
        </div>
      </footer>
    </div>
  );
};
