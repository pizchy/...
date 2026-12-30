import React from 'react';
import { DisplayMode } from '../utils/useIsMobile';
import { AlpineCrestLogo } from './AlpineCrestLogo';
import { LanguageFlagSwitcher } from './LanguageFlagSwitcher';
import { useClubSystem } from '../context/ClubSystemContext';
import { t } from '../utils/i18n';
import { formatMaskedCardLabel, getMemberTierDisplay } from '../utils/memberAuth';
import {
  Monitor,
  Smartphone,
  CheckCircle2,
  ArrowRight,
  KeyRound,
  CreditCard,
  ShieldCheck,
} from 'lucide-react';
import aerialCourseImg from '../assets/images/DJI_0088-Copy.jpg';

interface DisplayModeModalProps {
  isOpen: boolean;
  currentMode: DisplayMode;
  onSelectMode: (mode: DisplayMode) => void;
  onClose?: () => void;
  onOpenMemberLogin?: () => void;
}

export const DisplayModeModal: React.FC<DisplayModeModalProps> = ({
  isOpen,
  currentMode,
  onSelectMode,
  onClose,
  onOpenMemberLogin,
}) => {
  const { lang, setLang, activeMemberSession } = useClubSystem();

  if (!isOpen) return null;

  return (
    <div
      id="display-mode-gate"
      role="dialog"
      aria-modal="true"
      aria-labelledby="display-mode-title"
      className="fixed inset-0 z-[100] bg-[#082016] text-white flex items-start sm:items-center justify-center p-3 sm:p-6 overflow-y-auto"
    >
      {/* Bright Vivid Golf Course Backdrop clearly visible through Crystal Bubble Glass */}
      <div className="fixed inset-0 pointer-events-none">
        <img
          src={aerialCourseImg}
          alt="Alpine Golf Club Bangkok Championship Fairways and Lakes"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center brightness-[1.08] contrast-[1.04] saturate-[1.08]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(8,28,20,0.14) 0%, rgba(5,18,13,0.42) 85%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-3xl w-full crystal-bubble-panel border border-[#E5C158]/65 rounded-3xl p-4 sm:p-6 md:p-7 space-y-4 sm:space-y-5 my-auto">
        {/* Top Emerald Crystal Bar: Crest + Brand on left, Flag Language Selector on right */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#D4AF37]/35">
          <div className="flex items-center gap-2.5">
            <AlpineCrestLogo className="w-9 h-9 sm:w-10 sm:h-10 flex-shrink-0" />
            <div>
              <div className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#F5DC86] font-serif-natural">
                Alpine Golf Club Bangkok
              </div>
              <div className="text-[10px] font-semibold tracking-[0.14em] uppercase text-[#DCE9E1]">
                Pathum Thani · Digital Twin OS
              </div>
            </div>
          </div>

          <LanguageFlagSwitcher
            lang={lang}
            onChange={setLang}
            variant="crystal"
            idPrefix="gate-"
          />
        </div>

        {/* Title & Subtitle */}
        <div className="text-center space-y-1.5">
          <h2
            id="display-mode-title"
            className="text-xl sm:text-2xl md:text-3xl font-bold font-serif-natural text-[#FFFFFF]"
          >
            {t(lang, 'selectExperienceTitle')}
          </h2>
          <p className="text-xs sm:text-sm text-[#E2ECE6] max-w-xl mx-auto leading-relaxed">
            {t(lang, 'selectExperienceSubtitle')}
          </p>
        </div>

        {/* Internal Club Member Login & Card Bar */}
        {onOpenMemberLogin && (
          <div className="crystal-bubble-well border border-[#D4AF37]/45 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            {activeMemberSession ? (
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl btn-luxury-gold text-[#071510] flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-bold text-white truncate">
                    {activeMemberSession.name} · {activeMemberSession.memberCode}
                  </div>
                  <div className="text-[11px] text-[#F5DC86] font-medium flex flex-wrap items-center gap-x-2 gap-y-0.5 tabular-nums">
                    <span>{getMemberTierDisplay(activeMemberSession.tier, lang)}</span>
                    <span aria-hidden="true">·</span>
                    <span>Locker #{activeMemberSession.lockerNumber}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeMemberSession.cartNumber}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <CreditCard className="w-3 h-3" />
                      {formatMaskedCardLabel(activeMemberSession.cardOnFile)}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#0D402B] border border-[#E5C158]/55 text-[#F5DC86] flex items-center justify-center flex-shrink-0">
                  <KeyRound className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-bold text-white">
                    {t(lang, 'memberModalTitle')}
                  </div>
                  <div className="text-[11px] text-[#D7E6DE] truncate">
                    {t(lang, 'memberModalSubtitle')}
                  </div>
                </div>
              </div>
            )}

            <button
              id="btn-gate-member-login"
              type="button"
              onClick={onOpenMemberLogin}
              className="btn-luxury-glass border border-[#E5C158]/60 text-white px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              <CreditCard className="w-3.5 h-3.5 text-[#F5DC86]" />
              <span>{activeMemberSession ? t(lang, 'manageCardCta') : t(lang, 'memberLoginBtn')}</span>
            </button>
          </div>
        )}

        {/* Mode Options Grid (Emerald Crystal Cards with Premium Gold Trim) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Option 1: Cart Tablet / Desktop PC Mode */}
          <button
            id="btn-select-mode-desktop"
            type="button"
            onClick={() => onSelectMode('desktop')}
            className={`group text-left p-4 sm:p-5 rounded-2xl border-[1.5px] cursor-pointer flex flex-col justify-between gap-4 crystal-bubble-card hover:-translate-y-0.5 ${
              currentMode === 'desktop'
                ? 'border-[#FAE8A4] ring-1 ring-[#E5C158]/50'
                : 'border-[#E5C158]/75 hover:border-[#FAE8A4]'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="w-11 h-11 rounded-xl btn-luxury-gold text-[#081510] flex items-center justify-center">
                  <Monitor className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#F5DC86]">
                  {t(lang, 'recommendedBadge')}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-extrabold text-white font-serif-natural">
                  {t(lang, 'cartTabletTitle')}
                </h3>
                <p className="text-xs font-semibold text-[#F5DC86] mt-0.5">
                  {t(lang, 'cartTabletSubtitle')}
                </p>
              </div>

              <ul className="space-y-1.5 text-[11.5px] text-[#EDF4F0]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#F5DC86] mt-0.5 flex-shrink-0" />
                  <span>{t(lang, 'cartTabletFeature1')}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#F5DC86] mt-0.5 flex-shrink-0" />
                  <span>{t(lang, 'cartTabletFeature2')}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#F5DC86] mt-0.5 flex-shrink-0" />
                  <span>{t(lang, 'cartTabletFeature3')}</span>
                </li>
              </ul>
            </div>

            <div className="w-full py-2.5 px-4 rounded-xl btn-luxury-gold text-[#071510] text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-2">
              <span>{t(lang, 'cartTabletCta')}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </div>
          </button>

          {/* Option 2: Golfer Mobile View */}
          <button
            id="btn-select-mode-mobile"
            type="button"
            onClick={() => onSelectMode('mobile')}
            className={`group text-left p-4 sm:p-5 rounded-2xl border-[1.5px] cursor-pointer flex flex-col justify-between gap-4 crystal-bubble-card hover:-translate-y-0.5 ${
              currentMode === 'mobile'
                ? 'border-[#FAE8A4] ring-1 ring-[#E5C158]/50'
                : 'border-[#E5C158]/70 hover:border-[#FAE8A4]'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="w-11 h-11 rounded-xl btn-luxury-glass border border-[#E5C158]/65 text-[#F5DC86] flex items-center justify-center">
                  <Smartphone className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#DCE9E1]">
                  {t(lang, 'pocketBadge')}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-extrabold text-white font-serif-natural">
                  {t(lang, 'mobileCompanionTitle')}
                </h3>
                <p className="text-xs font-semibold text-[#F5DC86] mt-0.5">
                  {t(lang, 'mobileCompanionSubtitle')}
                </p>
              </div>

              <ul className="space-y-1.5 text-[11.5px] text-[#EDF4F0]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#4ADE80] mt-0.5 flex-shrink-0" />
                  <span>{t(lang, 'mobileFeature1')}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#4ADE80] mt-0.5 flex-shrink-0" />
                  <span>{t(lang, 'mobileFeature2')}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#4ADE80] mt-0.5 flex-shrink-0" />
                  <span>{t(lang, 'mobileFeature3')}</span>
                </li>
              </ul>
            </div>

            <div className="w-full py-2.5 px-4 rounded-xl btn-luxury-glass border border-[#E5C158]/65 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2">
              <span>{t(lang, 'mobileCompanionCta')}</span>
              <ArrowRight className="w-4 h-4 text-[#F5DC86] transition-transform group-hover:translate-x-0.5" />
            </div>
          </button>
        </div>

        {onClose && (
          <div className="text-center pt-1">
            <button
              id="btn-close-display-gate"
              type="button"
              onClick={onClose}
              className="text-xs font-semibold text-[#EDF4F0] hover:text-[#F5DC86] underline underline-offset-4 cursor-pointer"
            >
              {t(lang, 'keepCurrentDisplay')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
