import React, { useState, useEffect } from 'react';
import { GolfHole } from '../types/golf';
import { CourseOperationsState, PinZone } from '../utils/courseOps';
import { useClubSystem } from '../context/ClubSystemContext';
import { t } from '../utils/i18n';
import { X, Sliders, CheckCircle2, Flag } from 'lucide-react';

interface CourseOpsModalProps {
  isOpen: boolean;
  onClose: () => void;
  hole: GolfHole;
  opsState: CourseOperationsState;
  onPublish: (holeId: string, zone: PinZone, stimpmeter: number, status: CourseOperationsState['courseStatus']) => void;
}

export const CourseOpsModal: React.FC<CourseOpsModalProps> = ({
  isOpen,
  onClose,
  hole,
  opsState,
  onPublish,
}) => {
  const { lang } = useClubSystem();
  const [draftZone, setDraftZone] = useState<PinZone>(opsState.pinZonesByHole[hole.id] || 'center');
  const [draftStimp, setDraftStimp] = useState<number>(opsState.stimpmeter);
  const [draftStatus, setDraftStatus] = useState<CourseOperationsState['courseStatus']>(opsState.courseStatus);
  const [publishedBanner, setPublishedBanner] = useState<boolean>(false);

  useEffect(() => {
    if (!isOpen) return;
    setDraftZone(opsState.pinZonesByHole[hole.id] || 'center');
    setDraftStimp(opsState.stimpmeter);
    setDraftStatus(opsState.courseStatus);
    setPublishedBanner(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hole.id, isOpen]);

  if (!isOpen) return null;

  const handlePublish = () => {
    onPublish(hole.id, draftZone, draftStimp, draftStatus);
    setPublishedBanner(true);
  };

  return (
    <div
      id="course-ops-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#040C09]/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        id="course-ops-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="course-ops-title"
        onClick={(e) => e.stopPropagation()}
        className="bg-[#0B1D15] border border-[#D4AF37]/45 text-[#F6F3EA] rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden flex flex-col"
      >
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#081510] border-b border-[#1D4233]">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
              {t(lang, 'opsAdminSub')}
            </span>
            <h2 id="course-ops-title" className="text-lg font-bold font-serif-natural text-[#F6F3EA]">
              {t(lang, 'opsDailyPinTitle')} — {t(lang, 'holePrefix')} #{hole.holeNumber} ({t(lang, 'parLabel')} {hole.par})
            </h2>
          </div>
          <button
            id="btn-close-course-ops"
            type="button"
            onClick={onClose}
            aria-label="Close Course Operations"
            className="p-2 rounded-lg bg-[#122A21] hover:bg-[#193A2E] text-[#C4D3CB] hover:text-[#F6F3EA] border border-[#244D3D] cursor-pointer transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* Pin Zone Selector */}
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#A9C0B4] flex items-center gap-1.5">
              <Flag className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{t(lang, 'opsHolePinZone')} #{hole.holeNumber}</span>
            </span>
            <div className="space-y-2">
              {(
                [
                  { id: 'front', label: t(lang, 'frontPinLabel'), sub: t(lang, 'frontPinSub') },
                  { id: 'center', label: t(lang, 'centerPinLabel'), sub: t(lang, 'centerPinSub') },
                  { id: 'back', label: t(lang, 'backPinLabel'), sub: t(lang, 'backPinSub') },
                ] as { id: PinZone; label: string; sub: string }[]
              ).map((opt) => {
                const active = draftZone === opt.id;
                return (
                  <button
                    key={opt.id}
                    id={`btn-ops-pin-${opt.id}`}
                    type="button"
                    onClick={() => {
                      setDraftZone(opt.id);
                      setPublishedBanner(false);
                    }}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl border transition cursor-pointer flex items-center justify-between ${
                      active
                        ? 'bg-[#D4AF37]/15 border-[#D4AF37] text-[#F6F3EA]'
                        : 'bg-[#081510] border-[#1E4435] text-[#C4D3CB] hover:border-[#D4AF37]/40'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold text-[#F6F3EA]">{opt.label}</div>
                      <div className="text-[11px] text-[#A9C0B4]">{opt.sub}</div>
                    </div>
                    <span
                      className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                        active ? 'border-[#D4AF37] bg-[#D4AF37]' : 'border-[#4A6B5C]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stimpmeter & Course Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="select-ops-stimpmeter" className="text-[11px] font-bold text-[#A9C0B4] block mb-1.5">
                {t(lang, 'stimpmeterSpeedLabel')}
              </label>
              <select
                id="select-ops-stimpmeter"
                value={draftStimp}
                onChange={(e) => {
                  setDraftStimp(Number(e.target.value));
                  setPublishedBanner(false);
                }}
                className="w-full bg-[#081510] border border-[#244D3D] rounded-xl px-3 py-2 text-xs font-bold text-[#F6F3EA] cursor-pointer"
              >
                <option value={9.5}>9.5 ft (Standard Resort)</option>
                <option value={10.5}>10.5 ft (Fast Member)</option>
                <option value={11.5}>11.5 ft (Tournament)</option>
                <option value={12.5}>12.5 ft (Championship)</option>
              </select>
            </div>

            <div>
              <label htmlFor="select-ops-status" className="text-[11px] font-bold text-[#A9C0B4] block mb-1.5">
                {t(lang, 'courseStatusLabel')}
              </label>
              <select
                id="select-ops-status"
                value={draftStatus}
                onChange={(e) => {
                  setDraftStatus(e.target.value as CourseOperationsState['courseStatus']);
                  setPublishedBanner(false);
                }}
                className="w-full bg-[#081510] border border-[#244D3D] rounded-xl px-3 py-2 text-xs font-bold text-[#F6F3EA] cursor-pointer"
              >
                <option value="Open for Play">{t(lang, 'statusOpenPlay')}</option>
                <option value="Tournament Pace">{t(lang, 'statusTournamentPace')}</option>
                <option value="Cart Path Only">{t(lang, 'statusCartPathOnly')}</option>
              </select>
            </div>
          </div>

          {publishedBanner && (
            <div
              id="course-ops-published-banner"
              className="flex items-center gap-2 text-xs font-bold text-[#4ADE80] bg-[#113123] border border-[#4ADE80]/40 rounded-xl px-3.5 py-2.5"
            >
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
              <span>
                {t(lang, 'holePrefix')} #{hole.holeNumber}: {t(lang, 'pinTag')}{' '}
                {draftZone === 'front'
                  ? t(lang, 'front')
                  : draftZone === 'back'
                  ? t(lang, 'back')
                  : t(lang, 'center')}
                , Stimp {draftStimp.toFixed(1)} ft
              </span>
            </div>
          )}

          <button
            id="btn-publish-course-ops"
            type="button"
            onClick={handlePublish}
            className="w-full py-3 px-4 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-[#081510] font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer transition shadow-lg"
          >
            <Sliders className="w-4 h-4" />
            <span>{t(lang, 'publishLiveBtn')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
