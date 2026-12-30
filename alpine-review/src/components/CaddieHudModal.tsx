import React, { useState, useEffect } from 'react';
import { GolfHole, LatLngLiteral, WindCondition } from '../types/golf';
import { computeGreenFrontCenterBackYards, PinZone } from '../utils/courseOps';
import { useClubSystem } from '../context/ClubSystemContext';
import {
  computeLockerFolioSummary,
  formatMaskedCardLabel,
} from '../utils/memberAuth';
import {
  ALPINE_MENU_ITEMS,
  KitchenTarget,
  DeliveryMode,
  MarshalIssueType,
  MenuCatalogItem,
} from '../data/alpineClubData';
import { t } from '../utils/i18n';
import {
  X,
  Compass,
  PhoneCall,
  Coffee,
  Check,
  UtensilsCrossed,
  AlertTriangle,
  Award,
  Plus,
  Minus,
  Trash2,
  Clock,
  Receipt,
  CreditCard,
  ShieldCheck,
} from 'lucide-react';

interface CaddieHudModalProps {
  isOpen: boolean;
  onClose: () => void;
  holes: GolfHole[];
  selectedHole: GolfHole;
  onSelectHole: (hole: GolfHole) => void;
  fromPos: LatLngLiteral;
  wind: WindCondition;
  pinZone: PinZone;
  stimpmeter: number;
  scoresByHole: Record<string, number>;
  onUpdateScore: (holeId: string, strokes: number) => void;
}

type HudTab = 'hud' | 'dining' | 'marshal' | 'caddie';

export const CaddieHudModal: React.FC<CaddieHudModalProps> = ({
  isOpen,
  onClose,
  holes,
  selectedHole,
  onSelectHole,
  fromPos,
  wind,
  pinZone,
  stimpmeter,
  scoresByHole,
  onUpdateScore,
}) => {
  const {
    lang,
    kitchenOrders,
    marshalTickets,
    caddies,
    lockerBills,
    assignedCaddieId,
    setAssignedCaddieId,
    activeLockerNumber,
    setActiveLockerNumber,
    activeCartNumber,
    setActiveCartNumber,
    placeKitchenOrder,
    createMarshalTicket,
    sendCaddieTip,
    activeMemberSession,
    settledBillIds,
    settleLockerFolio,
  } = useClubSystem();

  const [activeTab, setActiveTab] = useState<HudTab>('hud');
  const [activeNine, setActiveNine] = useState<'front' | 'back'>(
    selectedHole.holeNumber <= 9 ? 'front' : 'back'
  );

  // Dining state
  const [golferName, setGolferName] = useState<string>(
    activeMemberSession?.name || 'Somchai Flight'
  );
  const [venueSection, setVenueSection] = useState<'EXPRESS' | 'CHALET'>('EXPRESS');
  const [expressKitchen, setExpressKitchen] = useState<KitchenTarget>('KAFF_KOFF');
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>('TURN_HOUSE');
  const [cartQuantities, setCartQuantities] = useState<Record<string, number>>({});
  const [diningBanner, setDiningBanner] = useState<string | null>(null);

  // Marshal dispatch state
  const [marshalIssue, setMarshalIssue] = useState<MarshalIssueType>('SLOW_PLAY');
  const [marshalNotes, setMarshalNotes] = useState<string>('');
  const [marshalBanner, setMarshalBanner] = useState<string | null>(null);

  // Caddie tipping & folio settlement state
  const [customTip, setCustomTip] = useState<string>('600');
  const [tipBanner, setTipBanner] = useState<string | null>(null);
  const [settlementBanner, setSettlementBanner] = useState<string | null>(null);

  useEffect(() => {
    if (activeMemberSession?.name) {
      setGolferName(activeMemberSession.name);
    }
  }, [activeMemberSession?.name]);

  if (!isOpen) return null;

  const greenYards = computeGreenFrontCenterBackYards(fromPos, selectedHole);
  const visibleHoles = holes.filter((h) =>
    activeNine === 'front' ? h.holeNumber <= 9 : h.holeNumber > 9
  );

  const totalEntered = (Object.entries(scoresByHole) as [string, number][]).reduce(
    (acc, [holeId, strokes]) => {
      const h = holes.find((x) => x.id === holeId);
      if (h && strokes > 0) {
        acc.strokes += strokes;
        acc.par += h.par;
      }
      return acc;
    },
    { strokes: 0, par: 0 }
  );
  const toPar = totalEntered.strokes - totalEntered.par;
  const toParLabel =
    totalEntered.strokes === 0 ? 'E' : toPar === 0 ? 'E' : toPar > 0 ? `+${toPar}` : `${toPar}`;

  const assignedCaddie = caddies.find((c) => c.id === assignedCaddieId) || caddies[0];

  const getLocalizedDishName = (item: MenuCatalogItem) => {
    if (lang === 'th') return item.nameTh;
    if (lang === 'ja') return item.nameJa;
    if (lang === 'ko') return item.nameKo;
    return item.name;
  };

  const cartEntries = (Object.entries(cartQuantities) as [string, number][])
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => {
      const item = ALPINE_MENU_ITEMS.find((m) => m.id === id);
      return item ? { item, qty } : null;
    })
    .filter((x): x is { item: MenuCatalogItem; qty: number } => Boolean(x));

  const cartTotalThb = cartEntries.reduce((sum, e) => sum + e.item.priceThb * e.qty, 0);

  const adjustItemQty = (id: string, delta: number) => {
    setCartQuantities((prev) => {
      const next = Math.max(0, (prev[id] || 0) + delta);
      if (next === 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartEntries.length === 0) return;

    // Group order by selected kitchen venue (The Chalet vs Kaff & Koff / Kiosks)
    const targetKitchen: KitchenTarget =
      venueSection === 'CHALET' ? 'THE_CHALET' : expressKitchen;
    const resolvedDelivery: DeliveryMode =
      venueSection === 'EXPRESS' ? 'TURN_HOUSE' : deliveryMode;

    const placed = placeKitchenOrder({
      lockerNumber: activeLockerNumber,
      cartNumber: activeCartNumber,
      caddieId: assignedCaddie.id,
      golferName,
      kitchenTarget: targetKitchen,
      deliveryMode: resolvedDelivery,
      items: cartEntries.map(({ item, qty }) => ({
        menuItemId: item.id,
        name: item.name,
        nameTh: item.nameTh,
        unitPriceThb: item.priceThb,
        quantity: qty,
      })),
    });

    setCartQuantities({});
    setDiningBanner(
      `Order ${placed.id} sent to ${placed.kitchenTarget.replace('_', ' ')} (Locker ${placed.lockerNumber}, ${placed.totalThb.toLocaleString()} THB)`
    );
    window.setTimeout(() => setDiningBanner(null), 5000);
  };

  const handleSubmitMarshal = (e: React.FormEvent) => {
    e.preventDefault();
    const ticket = createMarshalTicket({
      cartNumber: activeCartNumber,
      holeNumber: selectedHole.holeNumber,
      issueType: marshalIssue,
      notes: marshalNotes,
    });
    setMarshalNotes('');
    setMarshalBanner(
      `Dispatch ${ticket.id} opened for Hole #${ticket.holeNumber} (${ticket.cartNumber}) — Priority: ${ticket.priority}`
    );
    window.setTimeout(() => setMarshalBanner(null), 5000);
  };

  const handleSendTip = (amountThb: number) => {
    if (!Number.isFinite(amountThb) || amountThb < 100) return;
    const entry = sendCaddieTip({
      caddieId: assignedCaddie.id,
      lockerNumber: activeLockerNumber,
      amountThb,
    });
    setTipBanner(
      `Sent ฿${entry.amountThb.toLocaleString()} tip to ${assignedCaddie.name} (Locker ${entry.lockerNumber})`
    );
    window.setTimeout(() => setTipBanner(null), 4500);
  };

  const folioSummary = computeLockerFolioSummary(
    activeLockerNumber,
    lockerBills,
    settledBillIds
  );

  const handleSettleFolio = () => {
    const receipt = settleLockerFolio();
    if (!receipt) return;
    setSettlementBanner(
      `Receipt ${receipt.id} · Settled ฿${receipt.amountThb.toLocaleString()} via ${receipt.paymentLabel}`
    );
    window.setTimeout(() => setSettlementBanner(null), 5500);
  };

  const activePaymentMethodLabel = activeMemberSession
    ? activeMemberSession.preferredSettlement === 'CARD_ON_FILE'
      ? formatMaskedCardLabel(activeMemberSession.cardOnFile)
      : activeMemberSession.preferredSettlement === 'MEMBER_ACCOUNT'
      ? `${t(lang, 'memberCreditAccount')} (฿${activeMemberSession.availableCreditThb.toLocaleString()})`
      : t(lang, 'memberLockerCashier')
    : t(lang, 'memberLockerCashier');

  const visibleMenu = ALPINE_MENU_ITEMS.filter((m) => m.venueGroup === venueSection);

  const orderStatusLabel = (status: string) => {
    if (status === 'PENDING') return t(lang, 'statusPending');
    if (status === 'COOKING') return t(lang, 'statusCooking');
    if (status === 'READY') return t(lang, 'statusReady');
    return t(lang, 'statusDelivered');
  };

  return (
    <div
      id="caddie-hud-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#040C09]/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        id="caddie-hud-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="caddie-hud-title"
        onClick={(e) => e.stopPropagation()}
        className="bg-[#0B1D15] border border-[#D4AF37]/45 text-[#F6F3EA] rounded-2xl max-w-4xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#081510] border-b border-[#1D4233]">
          <div className="min-w-0">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4AF37] block">
              Alpine Golf Club · {t(lang, 'hudTitle')}
            </span>
            <h2 id="caddie-hud-title" className="text-lg font-bold font-serif-natural text-[#F6F3EA] truncate">
              {t(lang, 'holePrefix')} #{selectedHole.holeNumber} · {selectedHole.holeName} ({t(lang, 'parLabel')} {selectedHole.par})
            </h2>
          </div>
          <button
            id="btn-close-caddie-hud"
            type="button"
            onClick={onClose}
            aria-label="Close Caddie HUD"
            className="p-2 rounded-lg bg-[#122A21] hover:bg-[#193A2E] text-[#C4D3CB] hover:text-[#F6F3EA] border border-[#244D3D] cursor-pointer transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Sub-navigation Tabs */}
        <div className="px-4 sm:px-6 pt-3 bg-[#081510] border-b border-[#1D4233] flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {(
            [
              { id: 'hud', label: t(lang, 'tabScorecard'), icon: Compass },
              { id: 'dining', label: t(lang, 'tabDining'), icon: UtensilsCrossed },
              { id: 'marshal', label: t(lang, 'tabMarshal'), icon: PhoneCall },
              { id: 'caddie', label: t(lang, 'tabCaddieTip'), icon: Award },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`tab-caddie-${tab.id}`}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-t-xl border-b-2 transition cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#0B1D15] text-[#E5C158] border-[#D4AF37]'
                    : 'text-[#A9C0B4] hover:text-[#F6F3EA] border-transparent'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5">
          {activeTab === 'hud' && (
            <>
              {/* Front / Center / Back Yardages */}
              <div className="grid grid-cols-3 gap-3 bg-[#081510] border border-[#D4AF37]/30 rounded-2xl p-4 text-center">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#A9C0B4] block">
                    {t(lang, 'front')}
                  </span>
                  <div className="text-2xl sm:text-4xl font-black text-[#E5C158] tabular-nums mt-1">
                    {greenYards.front} <span className="text-xs sm:text-sm font-bold text-[#A9C0B4]">{t(lang, 'ydsLabel')}</span>
                  </div>
                </div>
                <div className="border-x border-[#1D4233]">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#D4AF37] block">
                    {t(lang, 'center')}
                  </span>
                  <div className="text-3xl sm:text-5xl font-black text-[#F6F3EA] tabular-nums mt-0.5">
                    {greenYards.center} <span className="text-xs sm:text-sm font-bold text-[#D4AF37]">{t(lang, 'ydsLabel')}</span>
                  </div>
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#A9C0B4] block">
                    {t(lang, 'back')}
                  </span>
                  <div className="text-2xl sm:text-4xl font-black text-[#E5C158] tabular-nums mt-1">
                    {greenYards.back} <span className="text-xs sm:text-sm font-bold text-[#A9C0B4]">{t(lang, 'ydsLabel')}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
                {/* Wind Compass */}
                <div className="md:col-span-4 bg-[#0F261D] border border-[#1E4435] rounded-2xl p-4 flex flex-col items-center justify-center text-center">
                  <div className="relative w-28 h-28 flex items-center justify-center">
                    <svg viewBox="0 0 100 100" className="w-full h-full">
                      <circle cx="50" cy="50" r="42" fill="#081510" stroke="#D4AF37" strokeOpacity="0.4" strokeWidth="1.5" />
                      <circle cx="50" cy="50" r="32" fill="none" stroke="#1E4435" strokeWidth="1" strokeDasharray="2 2" />
                      <text x="50" y="16" textAnchor="middle" className="fill-[#E5C158] text-[9px] font-bold">N</text>
                      <text x="86" y="53" textAnchor="middle" className="fill-[#A9C0B4] text-[9px] font-bold">E</text>
                      <text x="50" y="90" textAnchor="middle" className="fill-[#A9C0B4] text-[9px] font-bold">S</text>
                      <text x="14" y="53" textAnchor="middle" className="fill-[#A9C0B4] text-[9px] font-bold">W</text>
                      <g transform={`rotate(${wind.directionDegrees}, 50, 50)`}>
                        <polygon points="50,20 55,50 50,45 45,50" fill="#E5C158" />
                        <polygon points="50,80 54,50 50,55 46,50" fill="#2B5644" />
                      </g>
                      <circle cx="50" cy="50" r="3.5" fill="#F6F3EA" />
                    </svg>
                  </div>
                  <div className="text-lg font-black text-[#E5C158] tabular-nums mt-1">
                    {wind.speedMph} MPH
                  </div>
                  <div className="text-[11px] text-[#A9C0B4] flex items-center gap-1">
                    <Compass className="w-3 h-3 text-[#D4AF37]" />
                    <span>{wind.label}</span>
                  </div>
                </div>

                {/* Interactive Scorecard & Caddie Notes */}
                <div className="md:col-span-8 bg-[#0F261D] border border-[#1E4435] rounded-2xl p-4 flex flex-col justify-between gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#F6F3EA]">{t(lang, 'liveScorecard')}</span>
                      <span className="text-xs font-bold text-[#E5C158] tabular-nums">
                        · {t(lang, 'toPar')}: {toParLabel}
                      </span>
                    </div>
                    <div className="flex items-center bg-[#081510] p-0.5 rounded-lg border border-[#1E4435]">
                      <button
                        type="button"
                        onClick={() => setActiveNine('front')}
                        className={`px-2.5 py-1 rounded text-[11px] font-bold cursor-pointer ${
                          activeNine === 'front' ? 'bg-[#D4AF37] text-[#081510]' : 'text-[#A9C0B4]'
                        }`}
                      >
                        {t(lang, 'outNine')}
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveNine('back')}
                        className={`px-2.5 py-1 rounded text-[11px] font-bold cursor-pointer ${
                          activeNine === 'back' ? 'bg-[#D4AF37] text-[#081510]' : 'text-[#A9C0B4]'
                        }`}
                      >
                        {t(lang, 'inNine')}
                      </button>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-center text-xs tabular-nums border-collapse">
                      <thead>
                        <tr className="border-b border-[#1E4435] text-[#A9C0B4]">
                          <th className="py-1.5 px-1 text-left">{t(lang, 'holePrefix')}</th>
                          {visibleHoles.map((h) => (
                            <th key={h.id} className="py-1.5 px-1">
                              <button
                                type="button"
                                onClick={() => onSelectHole(h)}
                                className={`w-6 h-6 rounded font-bold cursor-pointer ${
                                  h.id === selectedHole.id
                                    ? 'bg-[#D4AF37] text-[#081510]'
                                    : 'text-[#F6F3EA] hover:bg-[#193A2E]'
                                }`}
                              >
                                {h.holeNumber}
                              </button>
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-[#1E4435]/60 text-[#A9C0B4]">
                          <td className="py-1.5 px-1 text-left font-semibold">{t(lang, 'parLabel')}</td>
                          {visibleHoles.map((h) => (
                            <td key={h.id} className="py-1.5 px-1">
                              {h.par}
                            </td>
                          ))}
                        </tr>
                        <tr>
                          <td className="py-1.5 px-1 text-left font-semibold text-[#E5C158]">{t(lang, 'scoreLabel')}</td>
                          {visibleHoles.map((h) => {
                            const val = scoresByHole[h.id] || '';
                            return (
                              <td key={h.id} className="py-1 px-0.5">
                                <input
                                  type="number"
                                  min={1}
                                  max={12}
                                  aria-label={`Score for Hole ${h.holeNumber}`}
                                  value={val}
                                  placeholder="–"
                                  onChange={(e) => {
                                    const num = parseInt(e.target.value, 10);
                                    onUpdateScore(h.id, isNaN(num) ? 0 : Math.max(1, Math.min(12, num)));
                                  }}
                                  className="w-7 h-7 text-center rounded bg-[#081510] border border-[#244D3D] text-[#F6F3EA] font-bold focus:border-[#D4AF37] focus:outline-none"
                                />
                              </td>
                            );
                          })}
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {/* Quick Actions */}
                  <div className="bg-[#081510] border border-[#1E4435] rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="text-xs space-y-0.5">
                      <div className="font-bold text-[#E5C158]">
                        {t(lang, 'pinZoneLabel')}: {pinZone === 'center' ? t(lang, 'centerB2Label') : pinZone === 'front' ? t(lang, 'front') : t(lang, 'back')} · Stimp {stimpmeter.toFixed(1)} ft
                      </div>
                      <p className="text-[#C4D3CB] text-[11px]">{selectedHole.caddieNotes}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => setActiveTab('marshal')}
                        className="px-3 py-2 rounded-lg bg-[#143124] hover:bg-[#1B4231] border border-[#2B5D47] text-xs font-bold text-[#F6F3EA] flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                      >
                        <PhoneCall className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span>{t(lang, 'callMarshal')}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab('dining')}
                        className="px-3 py-2 rounded-lg bg-[#D4AF37] hover:bg-[#E5C158] text-xs font-bold text-[#081510] flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                      >
                        <Coffee className="w-3.5 h-3.5" />
                        <span>{t(lang, 'orderFb')}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'dining' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Left: Menu & Order Builder */}
              <form onSubmit={handleSubmitOrder} className="lg:col-span-7 space-y-4">
                {/* Locker & Cart Identifiers */}
                <div className="grid grid-cols-3 gap-2.5 bg-[#081510] border border-[#1E4435] rounded-xl p-3">
                  <div>
                    <label htmlFor="hud-locker" className="text-[11px] font-bold text-[#A9C0B4] block mb-1">
                      {t(lang, 'lockerNumber')}
                    </label>
                    <input
                      id="hud-locker"
                      type="text"
                      value={activeLockerNumber}
                      onChange={(e) => setActiveLockerNumber(e.target.value)}
                      className="w-full bg-[#0F261D] border border-[#244D3D] rounded-lg px-2.5 py-1.5 text-xs font-bold text-[#F6F3EA] tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="hud-cart" className="text-[11px] font-bold text-[#A9C0B4] block mb-1">
                      {t(lang, 'cartNumber')}
                    </label>
                    <input
                      id="hud-cart"
                      type="text"
                      value={activeCartNumber}
                      onChange={(e) => setActiveCartNumber(e.target.value)}
                      className="w-full bg-[#0F261D] border border-[#244D3D] rounded-lg px-2.5 py-1.5 text-xs font-bold text-[#F6F3EA] tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="hud-golfer" className="text-[11px] font-bold text-[#A9C0B4] block mb-1">
                      {t(lang, 'golferName')}
                    </label>
                    <input
                      id="hud-golfer"
                      type="text"
                      value={golferName}
                      onChange={(e) => setGolferName(e.target.value)}
                      className="w-full bg-[#0F261D] border border-[#244D3D] rounded-lg px-2.5 py-1.5 text-xs font-bold text-[#F6F3EA]"
                    />
                  </div>
                </div>

                {/* Venue Toggle: Express vs The Chalet */}
                <div className="grid grid-cols-2 gap-2 bg-[#081510] p-1 rounded-xl border border-[#1E4435]">
                  <button
                    type="button"
                    onClick={() => {
                      setVenueSection('EXPRESS');
                      setCartQuantities({});
                    }}
                    className={`py-2 px-3 rounded-lg text-xs font-bold transition cursor-pointer whitespace-nowrap truncate ${
                      venueSection === 'EXPRESS'
                        ? 'bg-[#D4AF37] text-[#081510]'
                        : 'text-[#A9C0B4] hover:text-[#F6F3EA]'
                    }`}
                    title={t(lang, 'quickRoundMenu')}
                  >
                    {t(lang, 'kaffKoffKiosksBtn')}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setVenueSection('CHALET');
                      setCartQuantities({});
                    }}
                    className={`py-2 px-3 rounded-lg text-xs font-bold transition cursor-pointer whitespace-nowrap truncate ${
                      venueSection === 'CHALET'
                        ? 'bg-[#D4AF37] text-[#081510]'
                        : 'text-[#A9C0B4] hover:text-[#F6F3EA]'
                    }`}
                    title={t(lang, 'chaletPreOrderMenu')}
                  >
                    {t(lang, 'chaletBtn')}
                  </button>
                </div>

                {/* Target Kitchen / Delivery Selector */}
                {venueSection === 'EXPRESS' ? (
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="text-[#A9C0B4] font-semibold">{t(lang, 'kitchenTargetLabel')}</span>
                    {(
                      [
                        { id: 'KAFF_KOFF', label: 'Kaff & Koff (44 Seats)' },
                        { id: 'KIOSK_9', label: 'Kiosk Hole 9' },
                        { id: 'KIOSK_14', label: 'Kiosk Hole 14' },
                      ] as const
                    ).map((k) => (
                      <button
                        key={k.id}
                        type="button"
                        onClick={() => setExpressKitchen(k.id)}
                        className={`px-2.5 py-1.5 rounded-lg font-bold border cursor-pointer ${
                          expressKitchen === k.id
                            ? 'bg-[#173A2B] border-[#D4AF37] text-[#E5C158]'
                            : 'bg-[#081510] border-[#1E4435] text-[#A9C0B4]'
                        }`}
                      >
                        {k.label}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => setDeliveryMode('TURN_HOUSE')}
                      className={`px-3 py-1.5 rounded-lg font-bold border cursor-pointer ${
                        deliveryMode === 'TURN_HOUSE'
                          ? 'bg-[#173A2B] border-[#D4AF37] text-[#E5C158]'
                          : 'bg-[#081510] border-[#1E4435] text-[#A9C0B4]'
                      }`}
                    >
                      {t(lang, 'deliveryTurnHouse')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeliveryMode('POST_ROUND_TABLE')}
                      className={`px-3 py-1.5 rounded-lg font-bold border cursor-pointer ${
                        deliveryMode === 'POST_ROUND_TABLE'
                          ? 'bg-[#173A2B] border-[#D4AF37] text-[#E5C158]'
                          : 'bg-[#081510] border-[#1E4435] text-[#A9C0B4]'
                      }`}
                    >
                      {t(lang, 'deliveryPostRound')}
                    </button>
                  </div>
                )}

                {/* Menu Items List */}
                <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                  {visibleMenu.map((item) => {
                    const qty = cartQuantities[item.id] || 0;
                    return (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 bg-[#0F261D] border border-[#1E4435] rounded-xl px-3.5 py-2.5"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-[#F6F3EA] truncate">
                            {getLocalizedDishName(item)}
                          </div>
                          <div className="text-[11px] text-[#A9C0B4] tabular-nums">
                            {item.category} · ~{item.prepMinutes}m ·{' '}
                            <span className="text-[#E5C158] font-bold">฿{item.priceThb}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 flex-shrink-0">
                          {qty > 0 ? (
                            <>
                              <button
                                type="button"
                                aria-label={`Decrease ${item.name}`}
                                onClick={() => adjustItemQty(item.id, -1)}
                                className="w-7 h-7 rounded-lg bg-[#081510] border border-[#244D3D] flex items-center justify-center text-[#F6F3EA] cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-6 text-center text-xs font-bold tabular-nums">{qty}</span>
                              <button
                                type="button"
                                aria-label={`Increase ${item.name}`}
                                onClick={() => adjustItemQty(item.id, 1)}
                                className="w-7 h-7 rounded-lg bg-[#D4AF37] text-[#081510] flex items-center justify-center font-bold cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              onClick={() => adjustItemQty(item.id, 1)}
                              className="px-3 py-1.5 rounded-lg bg-[#143124] hover:bg-[#1B4231] border border-[#2B5D47] text-xs font-bold text-[#E5C158] cursor-pointer"
                            >
                              + {t(lang, 'addToOrder')}
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Order Submit Bar */}
                <div className="flex items-center justify-between gap-3 bg-[#081510] border border-[#D4AF37]/35 rounded-xl p-3">
                  <div className="tabular-nums">
                    <span className="text-[11px] text-[#A9C0B4] block">
                      {cartEntries.reduce((s, e) => s + e.qty, 0)} {t(lang, 'itemsSelectedSuffix')}
                    </span>
                    <span className="text-lg font-black text-[#E5C158]">
                      ฿{cartTotalThb.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {cartEntries.length > 0 && (
                      <button
                        type="button"
                        aria-label={t(lang, 'clearSelectedItems')}
                        onClick={() => setCartQuantities({})}
                        className="p-2 rounded-lg bg-[#122A21] text-[#A9C0B4] hover:text-rose-300 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      id="btn-submit-kitchen-order"
                      type="submit"
                      disabled={cartEntries.length === 0}
                      className="px-4 py-2 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] disabled:opacity-40 text-[#081510] text-xs font-extrabold cursor-pointer transition"
                    >
                      {t(lang, 'submitOrder')}
                    </button>
                  </div>
                </div>

                {diningBanner && (
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#4ADE80] bg-[#0D2E20] border border-[#4ADE80]/30 px-3 py-2 rounded-lg">
                    <Check className="w-4 h-4 flex-shrink-0" />
                    <span>{diningBanner}</span>
                  </div>
                )}
              </form>

              {/* Right: Live Kitchen Order Tracker */}
              <div className="lg:col-span-5 bg-[#081510] border border-[#1E4435] rounded-xl p-4 flex flex-col gap-3">
                <div className="flex items-center justify-between border-b border-[#1D4233] pb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#E5C158]">
                    {t(lang, 'activeOrders')}
                  </span>
                  <span className="text-xs text-[#A9C0B4] tabular-nums">{kitchenOrders.length} {t(lang, 'ordersCountSuffix')}</span>
                </div>
                <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                  {kitchenOrders.map((ord) => (
                    <div
                      key={ord.id}
                      className="bg-[#0F261D] border border-[#1E4435] rounded-xl p-3 space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono font-bold text-[#E5C158]">
                          {ord.id} · {ord.kitchenTarget.replace('_', ' ')}
                        </span>
                        <span
                          className={`font-bold tabular-nums ${
                            ord.status === 'READY' || ord.status === 'DELIVERED'
                              ? 'text-[#4ADE80]'
                              : ord.status === 'COOKING'
                              ? 'text-amber-300'
                              : 'text-[#C4D3CB]'
                          }`}
                        >
                          {orderStatusLabel(ord.status)}
                        </span>
                      </div>
                      <div className="text-[11px] text-[#A9C0B4] tabular-nums">
                        Locker {ord.lockerNumber} · {ord.cartNumber} ·{' '}
                        {ord.deliveryMode === 'POST_ROUND_TABLE' ? 'Post-Round Table' : 'Turn-House'}
                      </div>
                      <ul className="text-[11px] text-[#DDE7E0] space-y-0.5">
                        {ord.items.map((it) => (
                          <li key={it.menuItemId}>
                            {it.quantity}× {lang === 'th' ? it.nameTh : it.name}
                          </li>
                        ))}
                      </ul>
                      <div className="flex items-center justify-between pt-1 border-t border-[#1E4435] text-[11px] tabular-nums">
                        <span className="text-[#A9C0B4] flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {ord.etaMinutes > 0 ? `${ord.etaMinutes} ${t(lang, 'etaMins')}` : t(lang, 'statusReady')}
                        </span>
                        <span className="font-bold text-[#E5C158]">฿{ord.totalThb.toLocaleString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'marshal' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              <form onSubmit={handleSubmitMarshal} className="md:col-span-6 space-y-4 bg-[#0F261D] border border-[#1E4435] rounded-xl p-4">
                <h3 className="text-sm font-bold text-[#E5C158]">
                  {t(lang, 'tabMarshal')} · {t(lang, 'holePrefix')} #{selectedHole.holeNumber}
                </h3>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="marshal-cart-input" className="text-[11px] font-bold text-[#A9C0B4] block mb-1">
                      {t(lang, 'cartNumber')}
                    </label>
                    <input
                      id="marshal-cart-input"
                      type="text"
                      value={activeCartNumber}
                      onChange={(e) => setActiveCartNumber(e.target.value)}
                      className="w-full bg-[#081510] border border-[#244D3D] rounded-lg px-3 py-2 text-xs font-bold text-[#F6F3EA] tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#A9C0B4] block mb-1">{t(lang, 'activeHoleLabel')}</label>
                    <div className="bg-[#081510] border border-[#1E4435] rounded-lg px-3 py-2 text-xs font-bold text-[#E5C158] tabular-nums">
                      {t(lang, 'holePrefix')} #{selectedHole.holeNumber} ({t(lang, 'parLabel')} {selectedHole.par})
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-[11px] font-bold text-[#A9C0B4] block">{t(lang, 'selectDispatchReason')}</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {(
                      [
                        { id: 'SLOW_PLAY', label: t(lang, 'issueSlowPlay') },
                        { id: 'CART_ISSUE', label: t(lang, 'issueCartIssue') },
                        { id: 'ICE_TOWEL', label: t(lang, 'issueIceTowel') },
                        { id: 'MEDICAL', label: t(lang, 'issueMedical') },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setMarshalIssue(opt.id)}
                        className={`p-2.5 rounded-xl text-xs font-bold text-left border cursor-pointer transition flex items-center gap-2 ${
                          marshalIssue === opt.id
                            ? opt.id === 'MEDICAL'
                              ? 'bg-rose-600 text-white border-rose-400'
                              : 'bg-[#D4AF37] text-[#081510] border-[#E5C158]'
                            : 'bg-[#081510] text-[#C4D3CB] border-[#1E4435] hover:border-[#D4AF37]/50'
                        }`}
                      >
                        <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0" />
                        <span>{opt.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="marshal-notes" className="text-[11px] font-bold text-[#A9C0B4] block mb-1">
                    {t(lang, 'detailsForMarshal')}
                  </label>
                  <textarea
                    id="marshal-notes"
                    rows={2}
                    value={marshalNotes}
                    onChange={(e) => setMarshalNotes(e.target.value)}
                    placeholder="Optional location details or cart symptom..."
                    className="w-full bg-[#081510] border border-[#244D3D] rounded-lg px-3 py-2 text-xs text-[#F6F3EA] placeholder-[#6B877A]"
                  />
                </div>

                <button
                  id="btn-submit-marshal"
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-[#081510] text-xs font-extrabold cursor-pointer transition"
                >
                  {t(lang, 'dispatchMarshal')}
                </button>

                {marshalBanner && (
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#4ADE80] bg-[#0D2E20] border border-[#4ADE80]/30 px-3 py-2 rounded-lg">
                    <Check className="w-4 h-4 flex-shrink-0" />
                    <span>{marshalBanner}</span>
                  </div>
                )}
              </form>

              <div className="md:col-span-6 bg-[#081510] border border-[#1E4435] rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between border-b border-[#1D4233] pb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#E5C158]">
                    {t(lang, 'liveMarshalQueue')}
                  </span>
                  <span className="text-xs text-[#A9C0B4] tabular-nums">{marshalTickets.length} {t(lang, 'ticketsCountSuffix')}</span>
                </div>
                <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                  {marshalTickets.map((tk) => (
                    <div key={tk.id} className="bg-[#0F261D] border border-[#1E4435] rounded-xl p-3 space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono font-bold text-[#E5C158]">
                          {tk.id} · {t(lang, 'holePrefix')} #{tk.holeNumber} · {tk.cartNumber}
                        </span>
                        <span
                          className={`font-bold ${
                            tk.status === 'RESOLVED'
                              ? 'text-[#4ADE80]'
                              : tk.status === 'IN_PROGRESS'
                              ? 'text-amber-300'
                              : 'text-rose-300'
                          }`}
                        >
                          {tk.status === 'OPEN'
                            ? t(lang, 'ticketOpen')
                            : tk.status === 'IN_PROGRESS'
                            ? t(lang, 'ticketInProgress')
                            : t(lang, 'ticketResolved')}
                        </span>
                      </div>
                      <div className="text-xs font-semibold text-[#F6F3EA]">
                        {tk.issueType.replace('_', ' ')} · {tk.priority} · {tk.timestamp}
                      </div>
                      {tk.notes && <p className="text-[11px] text-[#A9C0B4]">{tk.notes}</p>}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'caddie' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              {/* Caddie Profile & Tip */}
              <div className="md:col-span-7 bg-[#0F261D] border border-[#1E4435] rounded-xl p-4 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#D4AF37]">
                      {t(lang, 'assignedCaddie')}
                    </span>
                    <h3 className="text-lg font-bold text-[#F6F3EA] font-serif-natural">
                      {assignedCaddie.name}
                    </h3>
                    <div className="text-xs text-[#A9C0B4] tabular-nums">
                      Code {assignedCaddie.code} · {assignedCaddie.experienceYears} yrs exp · ★{' '}
                      {assignedCaddie.rating.toFixed(2)} · Languages: {assignedCaddie.languages.join(' / ')}
                    </div>
                  </div>
                  <select
                    aria-label="Select Group Caddie"
                    value={assignedCaddieId}
                    onChange={(e) => setAssignedCaddieId(e.target.value)}
                    className="bg-[#081510] border border-[#244D3D] rounded-lg px-2.5 py-1.5 text-xs font-bold text-[#E5C158] cursor-pointer"
                  >
                    {caddies.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.code} · {c.name.split(' ')[0]} ({c.languages.join('/')})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="bg-[#081510] border border-[#D4AF37]/30 rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#E5C158]">{t(lang, 'digitalTipTitle')}</span>
                    <span className="text-[11px] text-[#A9C0B4] tabular-nums">
                      Locker {activeLockerNumber}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { amount: 400, label: '฿400 (Min Std)' },
                      { amount: 500, label: '฿500 (Recommended)' },
                      { amount: 1000, label: '฿1,000 (VIP)' },
                    ].map((preset) => (
                      <button
                        key={preset.amount}
                        type="button"
                        onClick={() => handleSendTip(preset.amount)}
                        className="py-2.5 px-2 rounded-xl bg-[#143124] hover:bg-[#D4AF37] hover:text-[#081510] border border-[#D4AF37]/40 text-xs font-extrabold text-[#E5C158] transition cursor-pointer tabular-nums"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="number"
                      min={100}
                      step={50}
                      aria-label={t(lang, 'customAmount')}
                      value={customTip}
                      onChange={(e) => setCustomTip(e.target.value)}
                      className="flex-1 bg-[#0F261D] border border-[#244D3D] rounded-lg px-3 py-2 text-xs font-bold text-[#F6F3EA] tabular-nums"
                    />
                    <button
                      type="button"
                      onClick={() => handleSendTip(Number(customTip))}
                      className="px-4 py-2 rounded-lg bg-[#D4AF37] hover:bg-[#E5C158] text-[#081510] text-xs font-extrabold cursor-pointer whitespace-nowrap"
                    >
                      {t(lang, 'sendTip')}
                    </button>
                  </div>

                  {tipBanner && (
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#4ADE80] bg-[#0D2E20] border border-[#4ADE80]/30 px-3 py-2 rounded-lg">
                      <Check className="w-4 h-4 flex-shrink-0" />
                      <span>{tipBanner}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Locker Folio Breakdown & Settlement */}
              <div className="md:col-span-5 bg-[#081510] border border-[#1E4435] rounded-xl p-4 flex flex-col justify-between gap-3">
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-[#1D4233] pb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#E5C158] flex items-center gap-1.5">
                      <Receipt className="w-3.5 h-3.5" />
                      <span>{t(lang, 'lockerBillTotal')}</span>
                    </span>
                    <span className="text-xs font-mono text-[#A9C0B4]">#{activeLockerNumber}</span>
                  </div>

                  {/* Active Member Payment Profile Badge */}
                  <div className="flex items-center justify-between gap-2 bg-[#0F261D] border border-[#D4AF37]/30 rounded-lg px-2.5 py-2 text-[11px]">
                    <div className="flex items-center gap-1.5 min-w-0">
                      {activeMemberSession ? (
                        <ShieldCheck className="w-3.5 h-3.5 text-[#4ADE80] flex-shrink-0" />
                      ) : (
                        <CreditCard className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0" />
                      )}
                      <span className="text-[#DDE7E0] font-semibold truncate">
                        {activePaymentMethodLabel}
                      </span>
                    </div>
                    {activeMemberSession && (
                      <span className="font-mono text-[10px] font-bold text-[#E5C158] flex-shrink-0">
                        {activeMemberSession.memberCode}
                      </span>
                    )}
                  </div>

                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {folioSummary.allEntries.map((entry) => {
                      const isSettled = settledBillIds.includes(entry.id);
                      return (
                        <div
                          key={entry.id}
                          className={`flex items-center justify-between gap-2 text-xs rounded-lg px-3 py-2 border ${
                            isSettled
                              ? 'bg-[#091811] border-[#18382B] opacity-70'
                              : 'bg-[#0F261D] border-[#1E4435]'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="font-semibold text-[#F6F3EA] truncate">{entry.description}</div>
                            <div className="text-[10px] text-[#A9C0B4] flex items-center gap-1.5">
                              <span>{entry.category}</span>
                              {isSettled && (
                                <span className="text-[#4ADE80] font-bold uppercase">
                                  · {t(lang, 'folioSettledLabel')}
                                </span>
                              )}
                            </div>
                          </div>
                          <span
                            className={`font-bold tabular-nums flex-shrink-0 ${
                              isSettled ? 'text-[#86EFAC] line-through' : 'text-[#E5C158]'
                            }`}
                          >
                            ฿{entry.amountThb.toLocaleString()}
                          </span>
                        </div>
                      );
                    })}
                    {folioSummary.allEntries.length === 0 && (
                      <p className="text-xs text-[#A9C0B4] py-4 text-center">
                        {t(lang, 'noChargesYet')} (#{activeLockerNumber})
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#D4AF37]/35 space-y-2.5">
                  <div className="flex items-baseline justify-between tabular-nums">
                    <div>
                      <span className="text-xs font-bold uppercase text-[#A9C0B4] block">
                        {t(lang, 'balanceDueLabel')}
                      </span>
                      {folioSummary.settledTotalThb > 0 && (
                        <span className="text-[10px] text-[#4ADE80] font-semibold">
                          ฿{folioSummary.settledTotalThb.toLocaleString()} {t(lang, 'folioSettledLabel')}
                        </span>
                      )}
                    </div>
                    <span className="text-2xl font-black text-[#E5C158]">
                      ฿{folioSummary.unsettledTotalThb.toLocaleString()}
                    </span>
                  </div>

                  {settlementBanner && (
                    <div
                      id="caddie-folio-settled-banner"
                      className="flex items-center gap-1.5 text-[11px] font-semibold text-[#4ADE80] bg-[#0D2E20] border border-[#4ADE80]/30 px-2.5 py-2 rounded-lg"
                    >
                      <Check className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>{settlementBanner}</span>
                    </div>
                  )}

                  <button
                    id="btn-settle-locker-folio"
                    type="button"
                    disabled={folioSummary.unsettledTotalThb <= 0}
                    onClick={handleSettleFolio}
                    className="w-full py-2.5 px-3 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] disabled:opacity-40 disabled:cursor-not-allowed text-[#081510] text-xs font-extrabold uppercase tracking-wider cursor-pointer transition"
                  >
                    {t(lang, 'settleFolioCta')}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
