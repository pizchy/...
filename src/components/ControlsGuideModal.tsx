import React, { useState, useEffect, useRef } from 'react';
import {
  Keyboard,
  MousePointer,
  Move,
  RotateCw,
  Compass,
  Zap,
  Target,
  Flag,
  X,
  Sparkles,
  Layers,
  Video,
  Smartphone,
  Touchpad,
} from 'lucide-react';
import { useClubSystem } from '../context/ClubSystemContext';
import { t } from '../utils/i18n';

interface ControlsGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  is3DMode: boolean;
}

export const ControlsGuideModal: React.FC<ControlsGuideModalProps> = ({
  isOpen,
  onClose,
  is3DMode,
}) => {
  const { lang } = useClubSystem();
  const [activeTab, setActiveTab] = useState<'mobile' | '2d' | '3d'>('mobile');
  const dialogRef = useRef<HTMLDivElement>(null);
  const previouslyFocusedElementRef = useRef<HTMLElement | null>(null);

  // Sync active tab with current view mode when modal opens
  useEffect(() => {
    if (isOpen) {
      // Default to mobile tab if on touch/mobile viewport, otherwise current 2D/3D mode
      const isTouchOrMobile =
        typeof window !== 'undefined' &&
        (window.innerWidth < 768 || ('ontouchstart' in window && window.innerWidth < 1024));
      if (isTouchOrMobile) {
        setActiveTab('mobile');
      } else {
        setActiveTab(is3DMode ? '3d' : '2d');
      }
    }
  }, [isOpen, is3DMode]);

  // Focus management and keyboard trap (WCAG 2.1.1 / 2.1.2)
  useEffect(() => {
    if (!isOpen) return;

    // Save previous active element to restore focus when closing
    previouslyFocusedElementRef.current = document.activeElement as HTMLElement | null;

    const dialogNode = dialogRef.current;
    if (dialogNode) {
      const focusableElements = dialogNode.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusableElements.length > 0) {
        focusableElements[0].focus();
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogNode) {
        const focusable = dialogNode.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocusedElementRef.current && typeof previouslyFocusedElementRef.current.focus === 'function') {
        previouslyFocusedElementRef.current.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="controls-guide-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#040C09]/80 backdrop-blur-md animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        id="controls-guide-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="controls-guide-title"
        onClick={(e) => e.stopPropagation()}
        className="bg-[#0B1D15] border border-[#D4AF37]/45 text-[#F6F3EA] rounded-2xl max-w-2xl w-full shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-in zoom-in-95 duration-150"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-[#1D4233] bg-[#081510] flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#D4AF37] flex items-center justify-center text-[#081510] shadow-xs">
              <Keyboard className="w-5 h-5" />
            </div>
            <div>
              <h3 id="controls-guide-title" className="text-base sm:text-lg font-bold text-[#F6F3EA] font-serif-natural">
                {t(lang, 'controlsGuideTitle')}
              </h3>
              <p className="text-[11px] sm:text-xs text-[#9FB5A8]">
                {t(lang, 'controlsGuideSub')}
              </p>
            </div>
          </div>
          <button
            id="btn-close-controls-guide"
            onClick={onClose}
            className="text-[#9FB5A8] hover:text-[#F6F3EA] p-2 rounded-xl bg-[#11291E] hover:bg-[#173628] border border-[#1D4233] transition cursor-pointer"
            title="Close Guide (Esc)"
            aria-label="Close Guide (Esc)"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Selector Tabs */}
        <div role="tablist" aria-label="Camera Controls Mode" className="p-2 sm:px-5 sm:py-3 bg-[#081510]/60 border-b border-[#1D4233] flex items-center justify-between gap-1.5 sm:gap-2 flex-shrink-0 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              id="tab-controls-mobile"
              role="tab"
              aria-selected={activeTab === 'mobile'}
              aria-controls="panel-controls-mobile"
              onClick={() => setActiveTab('mobile')}
              className={`px-2.5 sm:px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap border ${
                activeTab === 'mobile'
                  ? 'bg-[#D4AF37] text-[#081510] border-[#E5C158] shadow-sm'
                  : 'text-[#9FB5A8] border-transparent hover:text-[#F6F3EA] hover:bg-[#11291E]'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>{t(lang, 'tabMobileTouch')}</span>
            </button>
            <button
              id="tab-controls-2d"
              role="tab"
              aria-selected={activeTab === '2d'}
              aria-controls="panel-controls-2d"
              onClick={() => setActiveTab('2d')}
              className={`px-2.5 sm:px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap border ${
                activeTab === '2d'
                  ? 'bg-[#D4AF37] text-[#081510] border-[#E5C158] shadow-sm'
                  : 'text-[#9FB5A8] border-transparent hover:text-[#F6F3EA] hover:bg-[#11291E]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{t(lang, 'tab2DSatellite')}</span>
            </button>
            <button
              id="tab-controls-3d"
              role="tab"
              aria-selected={activeTab === '3d'}
              aria-controls="panel-controls-3d"
              onClick={() => setActiveTab('3d')}
              className={`px-2.5 sm:px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap border ${
                activeTab === '3d'
                  ? 'bg-[#D4AF37] text-[#081510] border-[#E5C158] shadow-sm'
                  : 'text-[#9FB5A8] border-transparent hover:text-[#F6F3EA] hover:bg-[#11291E]'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>{t(lang, 'tab3DPhoto')}</span>
            </button>
          </div>
          <span className="hidden md:inline-block text-[11px] font-medium text-[#9FB5A8] whitespace-nowrap">
            {t(lang, 'pressEscPrefix')} <kbd className="px-1.5 py-0.5 font-mono text-[10px] bg-[#11291E] rounded border border-[#1D4233] text-[#E5C158]">Esc</kbd> {t(lang, 'toCloseSuffix')}
          </span>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-5 select-text">
          {activeTab === 'mobile' ? (
            <>
              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#D4AF37] mb-2.5 flex items-center gap-1.5">
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>{t(lang, 'mobileGesturesTitle')}</span>
                </h4>
                <div className="space-y-2">
                  <div className="p-3 rounded-xl bg-[#0F261D] border border-[#1D4233] flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <span className="text-xs font-bold text-[#F6F3EA] block mb-0.5">{t(lang, 'moveCrosshair')}</span>
                      <p className="text-[11px] text-[#9FB5A8] leading-relaxed">
                        {t(lang, 'moveCrosshairDesc')}
                      </p>
                    </div>
                    <span className="px-2.5 py-1 text-xs font-mono font-bold bg-[#081510] border border-[#1D4233] rounded-lg text-[#E5C158] flex-shrink-0">
                      {t(lang, 'singleTap')}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#0F261D] border border-[#1D4233] flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <span className="text-xs font-bold text-[#F6F3EA] block mb-0.5">{t(lang, 'panHole')}</span>
                      <p className="text-[11px] text-[#9FB5A8] leading-relaxed">
                        {t(lang, 'panHoleDesc')}
                      </p>
                    </div>
                    <span className="px-2.5 py-1 text-xs font-mono font-bold bg-[#081510] border border-[#1D4233] rounded-lg text-[#E5C158] flex-shrink-0">
                      {t(lang, 'oneFingerDrag')}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#0F261D] border border-[#1D4233] flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <span className="text-xs font-bold text-[#F6F3EA] block mb-0.5">{t(lang, 'zoomInOut')}</span>
                      <p className="text-[11px] text-[#9FB5A8] leading-relaxed">
                        {t(lang, 'zoomInOutDesc')}
                      </p>
                    </div>
                    <span className="px-2.5 py-1 text-xs font-mono font-bold bg-[#081510] border border-[#1D4233] rounded-lg text-[#E5C158] flex-shrink-0">
                      {t(lang, 'pinchZoom')}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#D4AF37] mb-2.5 flex items-center gap-1.5">
                  <Touchpad className="w-3.5 h-3.5" />
                  <span>{t(lang, 'panelToolsTitle')}</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="p-3 rounded-xl bg-[#0F261D] border border-[#1D4233]">
                    <span className="font-bold block text-[#F6F3EA] mb-1">{t(lang, 'cleanViewportTitle')}</span>
                    <p className="text-[11px] text-[#9FB5A8] leading-relaxed">
                      {t(lang, 'cleanViewportDesc')}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#0F261D] border border-[#1D4233]">
                    <span className="font-bold block text-[#F6F3EA] mb-1">{t(lang, 'strip18Title')}</span>
                    <p className="text-[11px] text-[#9FB5A8] leading-relaxed">
                      {t(lang, 'strip18Desc')}
                    </p>
                  </div>
                </div>
              </div>
            </>
          ) : activeTab === '2d' ? (
            <>
              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#D4AF37] mb-2.5 flex items-center gap-1.5">
                  <Move className="w-3.5 h-3.5" />
                  <span>{t(lang, 'keyNav2DTitle')}</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    [t(lang, 'panNorth'), 'W', '↑'],
                    [t(lang, 'panSouth'), 'S', '↓'],
                    [t(lang, 'panWest'), 'A', '←'],
                    [t(lang, 'panEast'), 'D', '→'],
                  ].map(([label, k1, k2]) => (
                    <div key={label} className="p-2.5 rounded-xl bg-[#0F261D] border border-[#1D4233] flex items-center justify-between">
                      <span className="text-xs font-medium text-[#C4D3CB]">{label}</span>
                      <div className="flex items-center gap-1">
                        <kbd className="px-2 py-1 text-xs font-mono font-bold bg-[#081510] border border-[#1D4233] rounded-lg text-[#E5C158]">{k1}</kbd>
                        <span className="text-[10px] text-[#9FB5A8]">{t(lang, 'orWord')}</span>
                        <kbd className="px-2 py-1 text-xs font-mono font-bold bg-[#081510] border border-[#1D4233] rounded-lg text-[#E5C158]">{k2}</kbd>
                      </div>
                    </div>
                  ))}
                  <div className="p-2.5 rounded-xl bg-[#0F261D] border border-[#1D4233] flex items-center justify-between sm:col-span-2">
                    <span className="text-xs font-medium text-[#C4D3CB]">{t(lang, 'turboBoost')}</span>
                    <div className="flex items-center gap-1">
                      <kbd className="px-2 py-1 text-xs font-mono font-bold bg-[#11291E] border border-[#D4AF37]/40 rounded-lg text-[#E5C158]">Shift</kbd>
                      <span className="text-xs font-bold text-[#9FB5A8]">+ WASD</span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#D4AF37] mb-2.5 flex items-center gap-1.5">
                  <MousePointer className="w-3.5 h-3.5" />
                  <span>{t(lang, 'mouseActions2DTitle')}</span>
                </h4>
                <div className="space-y-2">
                  <div className="p-2.5 rounded-xl bg-[#0F261D] border border-[#1D4233] flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-[#F6F3EA] block">{t(lang, 'setAimPoint')}</span>
                      <span className="text-[11px] text-[#9FB5A8]">{t(lang, 'setAimPointDesc')}</span>
                    </div>
                    <span className="px-2 py-1 text-xs font-mono font-bold bg-[#081510] border border-[#1D4233] rounded-lg text-[#E5C158]">{t(lang, 'clickTap')}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#0F261D] border border-[#1D4233] flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-[#F6F3EA] block">{t(lang, 'zoomInOut')}</span>
                      <span className="text-[11px] text-[#9FB5A8]">{t(lang, 'scrollPinchDesc')}</span>
                    </div>
                    <span className="px-2 py-1 text-xs font-mono font-bold bg-[#081510] border border-[#1D4233] rounded-lg text-[#E5C158]">{t(lang, 'scrollPinch')}</span>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#D4AF37] mb-2.5 flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5" />
                  <span>{t(lang, 'flight3DTitle')}</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    [t(lang, 'flyForward'), t(lang, 'flyForwardSub'), 'W'],
                    [t(lang, 'flyBackward'), t(lang, 'flyBackwardSub'), 'S'],
                    [t(lang, 'strafeLeft'), t(lang, 'strafeLeftSub'), 'A'],
                    [t(lang, 'strafeRight'), t(lang, 'strafeRightSub'), 'D'],
                  ].map(([title, sub, key]) => (
                    <div key={title} className="p-2.5 rounded-xl bg-[#0F261D] border border-[#1D4233] flex items-center justify-between">
                      <div>
                        <span className="text-xs font-bold text-[#F6F3EA] block">{title}</span>
                        <span className="text-[10px] text-[#9FB5A8]">{sub}</span>
                      </div>
                      <kbd className="px-2 py-1 text-xs font-mono font-bold bg-[#081510] border border-[#1D4233] rounded-lg text-[#E5C158]">{key}</kbd>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#D4AF37] mb-2.5 flex items-center gap-1.5">
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>{t(lang, 'rotateTilt3DTitle')}</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    [t(lang, 'rotateLeft'), 'Q', '←'],
                    [t(lang, 'rotateRight'), 'E', '→'],
                    [t(lang, 'pitchDown'), 'R', '↑'],
                    [t(lang, 'pitchUp'), 'F', '↓'],
                    [t(lang, 'zoomIn'), 'Z', 'PgUp'],
                    [t(lang, 'zoomOut'), 'X', 'PgDn'],
                  ].map(([title, k1, k2]) => (
                    <div key={title} className="p-2.5 rounded-xl bg-[#0F261D] border border-[#1D4233] flex items-center justify-between">
                      <span className="text-xs font-medium text-[#C4D3CB]">{title}</span>
                      <div className="flex items-center gap-1">
                        <kbd className="px-2 py-1 text-xs font-mono font-bold bg-[#081510] border border-[#1D4233] rounded-lg text-[#E5C158]">{k1}</kbd>
                        <span className="text-[10px] text-[#9FB5A8]">{t(lang, 'orWord')}</span>
                        <kbd className="px-2 py-1 text-xs font-mono font-bold bg-[#081510] border border-[#1D4233] rounded-lg text-[#E5C158]">{k2}</kbd>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#D4AF37] mb-2.5 flex items-center gap-1.5">
                  <Video className="w-3.5 h-3.5" />
                  <span>{t(lang, 'cinematicPresets3DTitle')}</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div className="p-2.5 rounded-xl bg-[#0F261D] border border-[#1D4233]">
                    <span className="text-xs font-bold text-[#F6F3EA] block">{t(lang, 'orbit360Title')}</span>
                    <span className="text-[11px] text-[#9FB5A8]">{t(lang, 'orbit360Desc')}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#0F261D] border border-[#1D4233]">
                    <span className="text-xs font-bold text-[#F6F3EA] block">{t(lang, 'manualControlTitle')}</span>
                    <span className="text-[11px] text-[#9FB5A8]">{t(lang, 'manualControlDesc')}</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-3 sm:px-5 sm:py-3 bg-[#081510] border-t border-[#1D4233] flex items-center justify-between flex-shrink-0">
          <p className="text-[11px] text-[#9FB5A8]">
            {t(lang, 'controlsFooterNote')}
          </p>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl text-xs font-bold bg-[#D4AF37] hover:bg-[#E5C158] text-[#081510] transition cursor-pointer shadow-xs"
          >
            {t(lang, 'gotItBtn')}
          </button>
        </div>
      </div>
    </div>
  );
};
