import React, { useState, useMemo, useEffect } from 'react';
import {
  ALPINE_TEE_SLOTS,
  BookingRateType,
  calculateAlpineBookingQuote,
  isAlpineMondayClosed,
  CaddieLanguage,
} from '../data/alpineClubData';
import { useClubSystem } from '../context/ClubSystemContext';
import { formatMaskedCardLabel } from '../utils/memberAuth';
import { t } from '../utils/i18n';
import {
  X,
  Calendar,
  Users,
  Clock,
  CheckCircle2,
  Sparkles,
  AlertCircle,
  UserCheck,
  ShieldCheck,
} from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  const { lang, caddies, createBookingWithCrm, activeMemberSession } = useClubSystem();

  // Default to Tuesday (day 2) since Mondays (1, 8, 15, 22) are closed
  const [selectedDay, setSelectedDay] = useState<number>(18);
  const [players, setPlayers] = useState<number>(2);
  const [rateType, setRateType] = useState<BookingRateType>(
    activeMemberSession ? 'MEMBERS_GUEST' : 'VISITOR'
  );
  const [selectedSlot, setSelectedSlot] = useState<string>('11:30 AM');
  const [clubRental, setClubRental] = useState<'NONE' | 'STANDARD' | 'TOUR'>('NONE');
  const [caddieLangFilter, setCaddieLangFilter] = useState<'ALL' | CaddieLanguage>('ALL');
  const [selectedCaddieId, setSelectedCaddieId] = useState<string>(
    activeMemberSession?.preferredCaddieId || caddies[0]?.id || 'cad-001'
  );
  const [golferName, setGolferName] = useState<string>(activeMemberSession?.name || '');
  const [phone, setPhone] = useState<string>(activeMemberSession?.phone || '');
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);
  const [confirmedCrmMsg, setConfirmedCrmMsg] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (activeMemberSession) {
      setGolferName((prev) => prev || activeMemberSession.name);
      setPhone((prev) => prev || activeMemberSession.phone);
      if (activeMemberSession.preferredCaddieId) {
        setSelectedCaddieId(activeMemberSession.preferredCaddieId);
      }
      setRateType('MEMBERS_GUEST');
    }
  }, [activeMemberSession]);

  const filteredCaddies = useMemo(() => {
    if (caddieLangFilter === 'ALL') return caddies;
    return caddies.filter((c) => c.languages.includes(caddieLangFilter));
  }, [caddies, caddieLangFilter]);

  if (!isOpen) return null;

  const quote = calculateAlpineBookingQuote({
    players,
    dayOfMonth: selectedDay,
    slotTime: selectedSlot,
    rateType,
    clubRental,
  });

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quote.isPolicyValid) {
      setFormError(quote.policyWarning || t(lang, 'minTwoPlayersError'));
      return;
    }
    if (!golferName.trim()) {
      setFormError('Please enter a lead golfer name for tee-time & CRM registration.');
      return;
    }
    setFormError(null);
    const { booking, member } = createBookingWithCrm({
      dayOfMonth: selectedDay,
      slot: selectedSlot,
      players,
      rateType,
      pricingTier: quote.pricingTier,
      golferName,
      phone,
      caddieId: selectedCaddieId,
      clubRental,
      totalThb: quote.totalThb,
    });
    setConfirmedRef(booking.refCode);
    setConfirmedCrmMsg(`CRM Profile Synced: ${member.memberCode} (${member.name})`);
  };

  return (
    <div
      id="booking-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#040C09]/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        id="booking-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="bg-[#0B1D15] border border-[#D4AF37]/45 text-[#F6F3EA] rounded-2xl max-w-4xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
      >
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#081510] border-b border-[#1D4233]">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
              Alpine Golf Club Bangkok · 99 Moo 9 Pathum Thani
            </span>
            <h2 id="booking-modal-title" className="text-lg font-bold font-serif-natural text-[#F6F3EA]">
              {t(lang, 'bookingTitle')}
            </h2>
          </div>
          <button
            id="btn-close-booking"
            type="button"
            onClick={onClose}
            aria-label="Close Tee Time Booking"
            className="p-2 rounded-lg bg-[#122A21] hover:bg-[#193A2E] text-[#C4D3CB] hover:text-[#F6F3EA] border border-[#244D3D] cursor-pointer transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleConfirm} className="p-4 sm:p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-12 gap-5">
          {activeMemberSession && (
            <div className="md:col-span-12 flex flex-wrap items-center justify-between gap-2 bg-[#0F261D] border border-[#D4AF37]/40 rounded-xl px-4 py-2.5 text-xs">
              <div className="flex items-center gap-2 text-[#E5C158] font-bold">
                <ShieldCheck className="w-4 h-4 text-[#4ADE80]" />
                <span>
                  {activeMemberSession.name} ({activeMemberSession.memberCode}) · Locker #{activeMemberSession.lockerNumber}
                </span>
              </div>
              <span className="text-[11px] text-[#C4D3CB] tabular-nums">
                Settlement: {formatMaskedCardLabel(activeMemberSession.cardOnFile)}
              </span>
            </div>
          )}
          {/* Left Column: Calendar, Rate Type, Players, AI Slots, Caddie */}
          <div className="md:col-span-7 space-y-4">
            {/* Rate Type Switcher */}
            <div className="grid grid-cols-2 gap-2 bg-[#081510] p-1 rounded-xl border border-[#1E4435]">
              <button
                id="btn-rate-visitor"
                type="button"
                onClick={() => {
                  setRateType('VISITOR');
                  setConfirmedRef(null);
                }}
                className={`py-2 px-3 rounded-lg text-xs font-bold cursor-pointer transition ${
                  rateType === 'VISITOR'
                    ? 'bg-[#D4AF37] text-[#081510]'
                    : 'text-[#A9C0B4] hover:text-[#F6F3EA]'
                }`}
              >
                {t(lang, 'visitorRate')}
              </button>
              <button
                id="btn-rate-member-guest"
                type="button"
                onClick={() => {
                  setRateType('MEMBERS_GUEST');
                  setConfirmedRef(null);
                }}
                className={`py-2 px-3 rounded-lg text-xs font-bold cursor-pointer transition ${
                  rateType === 'MEMBERS_GUEST'
                    ? 'bg-[#D4AF37] text-[#081510]'
                    : 'text-[#A9C0B4] hover:text-[#F6F3EA]'
                }`}
              >
                {t(lang, 'membersGuestRate')}
              </button>
            </div>

            {/* Calendar with Mondays Locked */}
            <div className="bg-[#0F261D] border border-[#1E4435] rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-[#E5C158] flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  <span>{t(lang, 'operatingScheduleLabel')}</span>
                </span>
                <span className="text-[11px] font-semibold text-[#A9C0B4]">
                  {quote.isWeekend ? t(lang, 'weekendHolidayLabel') : t(lang, 'weekdayLabel')}
                </span>
              </div>
              <div className="text-[11px] text-amber-300 mb-2.5 flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                <span>{t(lang, 'closedMondayNotice')}</span>
              </div>

              <div className="grid grid-cols-7 gap-1 text-center text-[10px] text-[#A9C0B4] mb-1.5">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, i) => (
                  <span key={d} className={i === 0 ? 'text-rose-400 font-bold' : ''}>
                    {d}
                  </span>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1.5 tabular-nums">
                {Array.from({ length: 28 }, (_, i) => i + 1).map((day) => {
                  const isClosed = isAlpineMondayClosed(day);
                  const active = day === selectedDay;
                  return (
                    <button
                      key={day}
                      type="button"
                      disabled={isClosed}
                      title={isClosed ? 'Closed on Mondays - Course Maintenance' : `Select Day ${day}`}
                      onClick={() => {
                        setSelectedDay(day);
                        setConfirmedRef(null);
                      }}
                      className={`py-1.5 rounded-lg text-xs font-bold transition border ${
                        isClosed
                          ? 'bg-[#081510]/60 text-rose-400/60 border-rose-900/40 cursor-not-allowed line-through'
                          : active
                          ? 'bg-[#D4AF37] text-[#081510] border-[#E5C158] cursor-pointer'
                          : 'bg-[#081510] text-[#DDE7E0] border-[#1E4435] hover:border-[#D4AF37]/50 cursor-pointer'
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Players, Lead Name, Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-[#0F261D] border border-[#1E4435] rounded-xl p-3">
                <label htmlFor="booking-players" className="text-[11px] font-bold text-[#A9C0B4] flex items-center gap-1.5 mb-1.5">
                  <Users className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{t(lang, 'golfersMin2Label')}</span>
                </label>
                <select
                  id="booking-players"
                  value={players}
                  onChange={(e) => {
                    setPlayers(Number(e.target.value));
                    setConfirmedRef(null);
                  }}
                  className="w-full bg-[#081510] border border-[#244D3D] rounded-lg px-2.5 py-2 text-xs font-bold text-[#F6F3EA] cursor-pointer"
                >
                  {[1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'Golfer (Min 2)' : 'Golfers'}
                    </option>
                  ))}
                </select>
              </div>

              <div className="bg-[#0F261D] border border-[#1E4435] rounded-xl p-3">
                <label htmlFor="booking-golfer-name" className="text-[11px] font-bold text-[#A9C0B4] block mb-1.5">
                  {t(lang, 'leadGolferNameLabel')}
                </label>
                <input
                  id="booking-golfer-name"
                  type="text"
                  value={golferName}
                  onChange={(e) => setGolferName(e.target.value)}
                  placeholder="e.g. Khun Somchai"
                  className="w-full bg-[#081510] border border-[#244D3D] rounded-lg px-2.5 py-2 text-xs text-[#F6F3EA] placeholder-[#6B877A]"
                />
              </div>

              <div className="bg-[#0F261D] border border-[#1E4435] rounded-xl p-3">
                <label htmlFor="booking-phone" className="text-[11px] font-bold text-[#A9C0B4] block mb-1.5">
                  {t(lang, 'phoneLineLabel')}
                </label>
                <input
                  id="booking-phone"
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+66 81-xxx-xxxx"
                  className="w-full bg-[#081510] border border-[#244D3D] rounded-lg px-2.5 py-2 text-xs text-[#F6F3EA] placeholder-[#6B877A]"
                />
              </div>
            </div>

            {players < 2 && (
              <div
                id="booking-min-player-warning"
                role="alert"
                className="text-xs text-rose-200 bg-rose-950/60 border border-rose-500/50 rounded-xl px-3.5 py-2.5 flex items-start gap-2"
              >
                <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
                <span>{t(lang, 'minTwoPlayersError')}</span>
              </div>
            )}

            {/* AI Dynamic Pricing Time Slots */}
            <div className="bg-[#0F261D] border border-[#1E4435] rounded-xl p-3.5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold text-[#A9C0B4] flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{t(lang, 'aiDynamicSlotsTitle')}</span>
                </span>
                <span className="text-[11px] font-semibold text-[#E5C158] flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  <span>{t(lang, 'liveYieldActive')}</span>
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 tabular-nums">
                {ALPINE_TEE_SLOTS.map((slot) => {
                  const active = selectedSlot === slot.time;
                  return (
                    <button
                      key={slot.time}
                      type="button"
                      onClick={() => {
                        setSelectedSlot(slot.time);
                        setConfirmedRef(null);
                      }}
                      className={`py-2 px-2.5 rounded-lg text-left cursor-pointer transition border ${
                        active
                          ? 'bg-[#D4AF37] text-[#081510] border-[#E5C158]'
                          : 'bg-[#081510] text-[#F6F3EA] border-[#1E4435] hover:border-[#D4AF37]/50'
                      }`}
                    >
                      <div className="text-xs font-extrabold">{slot.time}</div>
                      <div
                        className={`text-[10px] font-semibold ${
                          active
                            ? 'text-[#081510]/85'
                            : slot.pricingTier === 'AI_OFF_PEAK'
                            ? 'text-[#4ADE80]'
                            : slot.pricingTier === 'PEAK'
                            ? 'text-[#E5C158]'
                            : 'text-[#A9C0B4]'
                        }`}
                      >
                        {slot.pricingTier === 'AI_OFF_PEAK'
                          ? t(lang, 'smartOffPeakBadge')
                          : slot.pricingTier === 'PEAK'
                          ? t(lang, 'peakRateBadge')
                          : t(lang, 'standardRateBadge')}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Preferred Caddie by Language */}
            <div className="bg-[#0F261D] border border-[#1E4435] rounded-xl p-3.5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="booking-caddie-select" className="text-[11px] font-bold text-[#A9C0B4] flex items-center gap-1.5">
                  <UserCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{t(lang, 'selectPreferredCaddie')}</span>
                </label>
                <div className="flex items-center gap-1">
                  {(['ALL', 'TH', 'EN', 'JA', 'KO'] as const).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => {
                        setCaddieLangFilter(code);
                        const matching =
                          code === 'ALL'
                            ? caddies
                            : caddies.filter((c) => c.languages.includes(code));
                        if (matching.length > 0 && !matching.some((m) => m.id === selectedCaddieId)) {
                          setSelectedCaddieId(matching[0].id);
                        }
                      }}
                      className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer border ${
                        caddieLangFilter === code
                          ? 'bg-[#D4AF37] text-[#081510] border-[#E5C158]'
                          : 'bg-[#081510] text-[#A9C0B4] border-[#1E4435]'
                      }`}
                    >
                      {code}
                    </button>
                  ))}
                </div>
              </div>
              <select
                id="booking-caddie-select"
                value={selectedCaddieId}
                onChange={(e) => setSelectedCaddieId(e.target.value)}
                className="w-full bg-[#081510] border border-[#244D3D] rounded-lg px-3 py-2 text-xs font-bold text-[#F6F3EA] cursor-pointer"
              >
                {filteredCaddies.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.code} · {c.name} · [{c.languages.join('/')}] · {c.specialty.replace('_', ' ')} (★{c.rating})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Right Column: Official THB Breakdown & Confirmation (pinned inside modal scroll) */}
          <div className="md:col-span-5 md:sticky md:top-0 self-start flex flex-col justify-between bg-[#081510] border border-[#D4AF37]/35 rounded-xl p-4 space-y-3">
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#E5C158] border-b border-[#1D4233] pb-2">
                {t(lang, 'rateBreakdownTitle')}
              </h3>

              <div className="flex justify-between text-xs">
                <span className="text-[#A9C0B4]">
                  {t(lang, 'greenFeeLabel')} ({quote.players} × ฿{quote.effectiveGreenFeePerPlayer.toLocaleString()})
                </span>
                <span className="font-bold text-[#F6F3EA] tabular-nums">
                  ฿{quote.greenFeesTotal.toLocaleString()}
                </span>
              </div>

              {quote.discountPercent > 0 && (
                <div className="flex justify-between text-[11px] text-[#4ADE80]">
                  <span>{t(lang, 'aiDiscountLabel')}</span>
                  <span className="font-bold tabular-nums">-{quote.discountPercent}%</span>
                </div>
              )}

              <div className="flex justify-between text-xs">
                <span className="text-[#A9C0B4]">
                  {t(lang, 'mandatoryCartLabel')} ({quote.players} × ฿{quote.cartFeePerPlayer})
                </span>
                <span className="font-bold text-[#F6F3EA] tabular-nums">
                  ฿{quote.cartTotal.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between text-xs">
                <span className="text-[#A9C0B4]">
                  {t(lang, 'mandatoryCaddieLabel')} ({quote.players} × ฿{quote.caddieFeePerPlayer})
                </span>
                <span className="font-bold text-[#F6F3EA] tabular-nums">
                  ฿{quote.caddieTotal.toLocaleString()}
                </span>
              </div>

              <div className="pt-2 border-t border-[#1D4233] space-y-1.5">
                <label htmlFor="booking-club-rental" className="text-[11px] font-bold text-[#A9C0B4] block">
                  {t(lang, 'clubRentalLabel')}
                </label>
                <select
                  id="booking-club-rental"
                  value={clubRental}
                  onChange={(e) => setClubRental(e.target.value as 'NONE' | 'STANDARD' | 'TOUR')}
                  className="w-full bg-[#0F261D] border border-[#244D3D] rounded-lg px-2.5 py-2 text-xs font-bold text-[#F6F3EA] cursor-pointer"
                >
                  <option value="NONE">{t(lang, 'ownClubsOption')}</option>
                  <option value="STANDARD">{t(lang, 'standardRentalOption')}</option>
                  <option value="TOUR">{t(lang, 'tourRentalOption')}</option>
                </select>
              </div>

              {quote.rentalTotal > 0 && (
                <div className="flex justify-between text-xs">
                  <span className="text-[#A9C0B4]">{t(lang, 'clubRentalLabel')} ({quote.players})</span>
                  <span className="font-bold text-[#F6F3EA] tabular-nums">
                    ฿{quote.rentalTotal.toLocaleString()}
                  </span>
                </div>
              )}

              <div className="pt-3 border-t border-[#D4AF37]/30 flex items-baseline justify-between">
                <span className="text-xs font-bold uppercase text-[#A9C0B4]">{t(lang, 'totalThbLabel')}</span>
                <span className="text-2xl font-black text-[#E5C158] tabular-nums">
                  ฿{quote.totalThb.toLocaleString()}
                </span>
              </div>

              <p className="text-[11px] text-[#9FB5A8] leading-relaxed">
                {t(lang, 'mandatoryPolicyNote')} {t(lang, 'recommendedTipNote')}
              </p>
            </div>

            {formError && (
              <p role="alert" className="text-xs text-rose-300 bg-rose-950/50 border border-rose-500/40 rounded-lg px-3 py-2">
                {formError}
              </p>
            )}

            {confirmedRef ? (
              <div id="booking-confirmed-banner" className="bg-[#113123] border border-[#4ADE80]/40 rounded-xl p-3.5 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#4ADE80]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{t(lang, 'bookingConfirmedTitle')}</span>
                </div>
                <p className="text-xs text-[#F6F3EA]">
                  {golferName} · Day {selectedDay} at {selectedSlot} ({players} Golfers)
                </p>
                <div className="text-[11px] font-mono text-[#E5C158] font-bold">
                  Ref: {confirmedRef}
                </div>
                {confirmedCrmMsg && (
                  <div className="text-[11px] text-[#C4D3CB]">{confirmedCrmMsg}</div>
                )}
              </div>
            ) : (
              <button
                id="btn-confirm-booking"
                type="submit"
                disabled={!quote.isPolicyValid}
                className="w-full py-3 px-4 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] disabled:opacity-45 disabled:cursor-not-allowed text-[#081510] font-extrabold text-sm cursor-pointer transition shadow-lg"
              >
                {t(lang, 'confirmBooking')}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};
