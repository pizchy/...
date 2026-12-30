import React, { useState } from 'react';
import { useClubSystem } from '../context/ClubSystemContext';
import {
  CardBrand,
  MEMBER_CREDENTIAL_CATALOG,
  PaymentMethodType,
  computeLockerFolioSummary,
  formatMaskedCardLabel,
  getMemberTierDisplay,
} from '../utils/memberAuth';
import { t } from '../utils/i18n';
import {
  X,
  KeyRound,
  CreditCard,
  ShieldCheck,
  Wallet,
  Building2,
  CheckCircle2,
  AlertCircle,
  LogOut,
  Receipt,
  Sparkles,
  UserCheck,
  Edit3,
} from 'lucide-react';
import { AlpineCrestLogo } from './AlpineCrestLogo';

interface MemberLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MemberLoginModal: React.FC<MemberLoginModalProps> = ({ isOpen, onClose }) => {
  const {
    lang,
    crmMembers,
    lockerBills,
    settledBillIds,
    settlementReceipts,
    activeLockerNumber,
    activeMemberSession,
    loginMember,
    logoutMember,
    updateMemberCard,
    updateMemberPaymentPreference,
    settleLockerFolio,
  } = useClubSystem();

  const [identifierInput, setIdentifierInput] = useState<string>('');
  const [pinInput, setPinInput] = useState<string>('');
  const [authError, setAuthError] = useState<string | null>(null);

  // Card editor state
  const [showCardEditor, setShowCardEditor] = useState<boolean>(false);
  const [cardBrand, setCardBrand] = useState<CardBrand>('VISA');
  const [cardLast4, setCardLast4] = useState<string>('');
  const [cardExpiry, setCardExpiry] = useState<string>('');
  const [cardHolder, setCardHolder] = useState<string>('');
  const [cardError, setCardError] = useState<string | null>(null);
  const [statusBanner, setStatusBanner] = useState<string | null>(null);

  if (!isOpen) return null;

  const folioTargetLocker = activeMemberSession
    ? activeMemberSession.lockerNumber
    : activeLockerNumber;

  const folio = computeLockerFolioSummary(
    folioTargetLocker,
    lockerBills,
    settledBillIds
  );

  const latestReceiptForLocker = settlementReceipts.find(
    (r) => r.lockerNumber.toLowerCase() === folioTargetLocker.toLowerCase()
  );

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = loginMember(identifierInput, pinInput);
    if ('session' in res) {
      setAuthError(null);
      setIdentifierInput('');
      setPinInput('');
      setStatusBanner(
        `${res.session.name} (${res.session.memberCode}) authenticated — Locker #${res.session.lockerNumber} & ${res.session.cartNumber} synced.`
      );
      window.setTimeout(() => setStatusBanner(null), 5000);
    } else if ('message' in res) {
      setAuthError(res.message);
    }
  };

  const handleQuickPassLogin = (memberCode: string, pin: string) => {
    const res = loginMember(memberCode, pin);
    if ('session' in res) {
      setAuthError(null);
      setStatusBanner(
        `${res.session.name} (${res.session.memberCode}) synced to Locker #${res.session.lockerNumber}.`
      );
      window.setTimeout(() => setStatusBanner(null), 5000);
    } else if ('message' in res) {
      setAuthError(res.message);
    }
  };

  const handleSaveCard = (e: React.FormEvent) => {
    e.preventDefault();
    const res = updateMemberCard({
      brand: cardBrand,
      last4: cardLast4,
      expiry: cardExpiry,
      holderName: cardHolder || activeMemberSession?.name || 'ALPINE MEMBER',
    });
    if ('message' in res) {
      setCardError(res.message);
    } else {
      setCardError(null);
      setShowCardEditor(false);
      setCardLast4('');
      setCardExpiry('');
      setCardHolder('');
      setStatusBanner('Saved masked credit card updated & set as default folio settlement.');
      window.setTimeout(() => setStatusBanner(null), 4500);
    }
  };

  const handleSettleNow = () => {
    const receipt = settleLockerFolio();
    if (!receipt) return;
    setStatusBanner(
      `Receipt ${receipt.id}: Settled ฿${receipt.amountThb.toLocaleString()} via ${receipt.paymentLabel}.`
    );
    window.setTimeout(() => setStatusBanner(null), 6000);
  };

  const settlementOptions: {
    id: PaymentMethodType;
    title: string;
    subtitle: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      id: 'CARD_ON_FILE',
      title: t(lang, 'memberCardOnFile'),
      subtitle: activeMemberSession
        ? `${formatMaskedCardLabel(activeMemberSession.cardOnFile)} · Exp ${activeMemberSession.cardOnFile.expiry}`
        : 'Visa / Mastercard / JCB / Amex',
      icon: CreditCard,
    },
    {
      id: 'MEMBER_ACCOUNT',
      title: t(lang, 'memberCreditAccount'),
      subtitle: activeMemberSession
        ? `Available Credit ฿${activeMemberSession.availableCreditThb.toLocaleString()}`
        : 'Monthly Club Statement Billing',
      icon: Wallet,
    },
    {
      id: 'LOCKER_CASHIER',
      title: t(lang, 'memberLockerCashier'),
      subtitle: 'Pay at Locker Desk Cash / QR / Card Post-Round',
      icon: Building2,
    },
  ];

  return (
    <div
      id="member-login-backdrop"
      className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-5 bg-[#04100B]/60 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div
        id="member-login-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="member-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="crystal-bubble-panel border border-[#E5C158]/65 rounded-[26px] max-w-2xl w-full text-[#F8F6EF] overflow-hidden flex flex-col max-h-[92vh]"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 bg-[#062417]/80 border-b border-[#D4AF37]/35">
          <div className="flex items-center gap-3 min-w-0">
            <AlpineCrestLogo className="w-9 h-9 flex-shrink-0" />
            <div className="min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F3D576] block">
                {t(lang, 'memberSystemBadge')}
              </span>
              <h2
                id="member-modal-title"
                className="text-lg sm:text-xl font-bold font-serif-natural text-[#FFFFFF] truncate"
              >
                {t(lang, 'memberModalTitle')}
              </h2>
            </div>
          </div>
          <button
            id="btn-close-member-modal"
            type="button"
            onClick={onClose}
            aria-label="Close Member Pass"
            className="btn-luxury-glass p-2 rounded-xl text-[#E9F2ED] hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
          <p className="text-xs sm:text-sm text-[#EAF2ED]/90 leading-relaxed">
            {t(lang, 'memberModalSubtitle')}
          </p>

          {statusBanner && (
            <div
              id="member-status-banner"
              role="status"
              className="flex items-center gap-2 text-xs font-semibold text-[#86EFAC] bg-[#0B2E1E]/85 border border-[#4ADE80]/45 rounded-xl px-3.5 py-2.5"
            >
              <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-[#4ADE80]" />
              <span>{statusBanner}</span>
            </div>
          )}

          {!activeMemberSession ? (
            <>
              {/* Member Sign-In Form */}
              <form
                onSubmit={handleLoginSubmit}
                className="crystal-bubble-card border-[1.5px] border-[#E5C158]/70 rounded-2xl p-4 sm:p-5 space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="input-member-id"
                      className="text-[11px] font-bold uppercase tracking-wider text-[#F5DC86] block mb-1.5"
                    >
                      {t(lang, 'memberIdLabel')}
                    </label>
                    <input
                      id="input-member-id"
                      type="text"
                      value={identifierInput}
                      onChange={(e) => setIdentifierInput(e.target.value)}
                      placeholder="e.g. CORP-0042 or A-108"
                      autoComplete="username"
                      className="w-full crystal-bubble-well border border-[#D4AF37]/45 rounded-xl px-3.5 py-2.5 text-sm font-bold text-white placeholder-[#B8CEC2]/60 focus:outline-none focus:border-[#F5DC86]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="input-member-pin"
                      className="text-[11px] font-bold uppercase tracking-wider text-[#F5DC86] block mb-1.5"
                    >
                      {t(lang, 'memberPinLabel')}
                    </label>
                    <input
                      id="input-member-pin"
                      type="password"
                      inputMode="numeric"
                      maxLength={6}
                      value={pinInput}
                      onChange={(e) => setPinInput(e.target.value)}
                      placeholder="••••"
                      autoComplete="current-password"
                      className="w-full crystal-bubble-well border border-[#D4AF37]/45 rounded-xl px-3.5 py-2.5 text-sm font-bold tracking-[0.25em] text-white placeholder-[#B8CEC2]/60 focus:outline-none focus:border-[#F5DC86]"
                    />
                  </div>
                </div>

                {authError && (
                  <div
                    id="member-auth-error"
                    role="alert"
                    className="flex items-center gap-2 text-xs font-semibold text-rose-200 bg-rose-950/75 border border-rose-400/50 rounded-xl px-3.5 py-2.5"
                  >
                    <AlertCircle className="w-4 h-4 text-rose-300 flex-shrink-0" />
                    <span>{authError}</span>
                  </div>
                )}

                <button
                  id="btn-submit-member-login"
                  type="submit"
                  className="btn-luxury-gold w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                >
                  <KeyRound className="w-4 h-4" />
                  <span>{t(lang, 'memberSignInCta')}</span>
                </button>
              </form>

              {/* 1-Tap Quick Demo Member Passes */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#F3D576] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{t(lang, 'memberQuickPasses')}</span>
                  </span>
                  <span className="text-[11px] text-[#DCE8E1]/75">
                    1-Tap Tablet / Phone Demo
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {MEMBER_CREDENTIAL_CATALOG.slice(0, 4).map((cred) => {
                    const crm = crmMembers.find(
                      (m) => m.memberCode.toUpperCase() === cred.memberCode.toUpperCase()
                    );
                    const displayName = crm?.name || cred.cardOnFile.holderName;
                    return (
                      <button
                        key={cred.memberCode}
                        id={`btn-quick-pass-${cred.memberCode}`}
                        type="button"
                        onClick={() => handleQuickPassLogin(cred.memberCode, cred.pin)}
                        className="btn-luxury-glass text-left rounded-xl p-3 cursor-pointer flex items-center justify-between gap-2.5"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-extrabold text-[#F3D576] font-mono">
                              {cred.memberCode}
                            </span>
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-white/90 font-semibold">
                              Locker {cred.defaultLocker}
                            </span>
                          </div>
                          <div className="text-xs font-bold text-white truncate mt-0.5">
                            {displayName}
                          </div>
                          <div className="text-[10px] text-[#DCE8E1]/80 tabular-nums mt-0.5">
                            {cred.cardOnFile.brand} •••• {cred.cardOnFile.last4} · PIN {cred.pin}
                          </div>
                        </div>
                        <UserCheck className="w-4 h-4 text-[#F3D576] flex-shrink-0" />
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Active Authenticated Member Profile */}
              <div className="crystal-bubble-card border-[1.5px] border-[#E5C158]/70 rounded-2xl p-4 sm:p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#D4AF37]/30 pb-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#E8C55B]/25 border border-[#F3D576]/60 text-[10px] font-extrabold uppercase tracking-wider text-[#F7DD8A]">
                        <ShieldCheck className="w-3 h-3" />
                        {getMemberTierDisplay(activeMemberSession.tier, lang)}
                      </span>
                      <span className="text-xs font-mono font-bold text-[#F3D576]">
                        {activeMemberSession.memberCode}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold font-serif-natural text-white mt-1 truncate">
                      {activeMemberSession.name}
                    </h3>
                    <div className="text-xs text-[#DCE8E1]/90 tabular-nums mt-0.5">
                      Locker #{activeMemberSession.lockerNumber} · {activeMemberSession.cartNumber} · HCP{' '}
                      {activeMemberSession.handicap.toFixed(1)}
                    </div>
                  </div>

                  <button
                    id="btn-member-logout"
                    type="button"
                    onClick={logoutMember}
                    className="btn-luxury-glass border border-[#E5C158]/60 px-3.5 py-2 rounded-xl text-xs font-bold text-rose-200 hover:text-white flex items-center gap-1.5 cursor-pointer self-start sm:self-center"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>{t(lang, 'memberSignOutCta')}</span>
                  </button>
                </div>

                {/* Settlement Method Cards */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#F3D576]">
                      {t(lang, 'clubSettlementTitle')}
                    </span>
                    <button
                      id="btn-toggle-card-editor"
                      type="button"
                      onClick={() => setShowCardEditor((v) => !v)}
                      className="text-[11px] font-bold text-[#F3D576] hover:text-white flex items-center gap-1 cursor-pointer"
                    >
                      <Edit3 className="w-3 h-3" />
                      <span>{t(lang, 'manageCardCta')}</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {settlementOptions.map((opt) => {
                      const Icon = opt.icon;
                      const active = activeMemberSession.preferredSettlement === opt.id;
                      return (
                        <button
                          key={opt.id}
                          id={`btn-settlement-${opt.id}`}
                          type="button"
                          onClick={() => updateMemberPaymentPreference(opt.id)}
                          className={`rounded-xl p-3 text-left transition cursor-pointer border ${
                            active
                              ? 'bg-[#D4AF37]/25 border-[#F3D576] shadow-[0_6px_18px_rgba(212,175,55,0.22)]'
                              : 'crystal-bubble-well border-[#D4AF37]/40 hover:border-[#E5C158]/80'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1 mb-1">
                            <Icon
                              className={`w-4 h-4 ${
                                active ? 'text-[#F7DD8A]' : 'text-[#DCE8E1]'
                              }`}
                            />
                            {active && (
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#4ADE80]" />
                            )}
                          </div>
                          <div className="text-xs font-extrabold text-white leading-tight">
                            {opt.title}
                          </div>
                          <div className="text-[10px] text-[#DCE8E1]/85 mt-1 leading-snug tabular-nums">
                            {opt.subtitle}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Collapsible Masked Card Update Form */}
                {showCardEditor && (
                  <form
                    onSubmit={handleSaveCard}
                    className="crystal-bubble-well border border-[#D4AF37]/45 rounded-xl p-3.5 space-y-3"
                  >
                    <div className="text-[11px] font-bold text-[#F3D576]">
                      {t(lang, 'cardEditorNotice')}
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      <select
                        aria-label="Card Brand"
                        value={cardBrand}
                        onChange={(e) => setCardBrand(e.target.value as CardBrand)}
                        className="bg-[#062317]/95 border border-[#D4AF37]/45 rounded-lg px-2.5 py-2 text-xs font-bold text-white"
                      >
                        <option value="VISA">VISA</option>
                        <option value="MASTERCARD">MASTERCARD</option>
                        <option value="JCB">JCB</option>
                        <option value="AMEX">AMEX</option>
                      </select>
                      <input
                        type="text"
                        maxLength={4}
                        inputMode="numeric"
                        value={cardLast4}
                        onChange={(e) => setCardLast4(e.target.value)}
                        placeholder="Last 4 digits"
                        className="bg-[#062317]/95 border border-[#D4AF37]/45 rounded-lg px-2.5 py-2 text-xs font-bold text-white tabular-nums"
                      />
                      <input
                        type="text"
                        maxLength={5}
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="MM/YY"
                        className="bg-[#062317]/95 border border-[#D4AF37]/45 rounded-lg px-2.5 py-2 text-xs font-bold text-white tabular-nums"
                      />
                      <input
                        type="text"
                        value={cardHolder}
                        onChange={(e) => setCardHolder(e.target.value)}
                        placeholder="Cardholder Name"
                        className="bg-[#062317]/95 border border-[#D4AF37]/45 rounded-lg px-2.5 py-2 text-xs font-bold text-white"
                      />
                    </div>
                    {cardError && (
                      <p role="alert" className="text-[11px] text-rose-300 font-semibold">
                        {cardError}
                      </p>
                    )}
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setShowCardEditor(false)}
                        className="btn-luxury-glass px-3 py-1.5 rounded-lg text-xs font-bold text-white cursor-pointer"
                      >
                        {t(lang, 'cancelLabel')}
                      </button>
                      <button
                        id="btn-save-card-on-file"
                        type="submit"
                        className="btn-luxury-gold px-3.5 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer"
                      >
                        {t(lang, 'saveCardToken')}
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* Locker Folio & Settlement Bar */}
              <div className="crystal-bubble-card border-[1.5px] border-[#E5C158]/70 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F3D576]">
                    <Receipt className="w-4 h-4" />
                    <span>
                      {t(lang, 'folioBalanceTitle')} · #{folio.lockerNumber}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-3 tabular-nums">
                    <span className="text-2xl font-black text-white">
                      ฿{folio.unsettledTotalThb.toLocaleString()}
                    </span>
                    <span className="text-xs text-[#DCE8E1]/80">
                      ({folio.unsettledEntries.length} unsettled · {folio.settledEntries.length}{' '}
                      {t(lang, 'folioSettledLabel').toLowerCase()})
                    </span>
                  </div>
                  {latestReceiptForLocker && (
                    <div className="text-[11px] text-[#86EFAC] font-medium">
                      Latest Receipt {latestReceiptForLocker.id}: ฿
                      {latestReceiptForLocker.amountThb.toLocaleString()} ({latestReceiptForLocker.paymentLabel})
                    </div>
                  )}
                </div>

                <button
                  id="btn-modal-settle-folio"
                  type="button"
                  disabled={folio.unsettledTotalThb <= 0}
                  onClick={handleSettleNow}
                  className="btn-luxury-gold disabled:opacity-40 disabled:cursor-not-allowed px-4 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider cursor-pointer whitespace-nowrap"
                >
                  {t(lang, 'settleFolioCta')}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
