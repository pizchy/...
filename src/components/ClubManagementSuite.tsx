import React, { useState, useMemo } from 'react';
import { GOLF_HOLES } from '../data/holes';
import { useClubSystem } from '../context/ClubSystemContext';
import {
  computeExecutiveRevenue,
  MemberTier,
  OrderStatus,
  KitchenTarget,
} from '../data/alpineClubData';
import { alpineIntegrationBridge } from '../services/alpineIntegrationBridge';
import { t } from '../utils/i18n';
import {
  X,
  Radio,
  Utensils,
  Users,
  TrendingUp,
  Trophy,
  Play,
  Square,
  ShieldAlert,
  Download,
  Send,
  Tv,
  Search,
  Check,
  Gauge,
} from 'lucide-react';

interface ClubManagementSuiteProps {
  isOpen: boolean;
  onClose: () => void;
}

type SuiteTab = 'fleet' | 'kds' | 'crm' | 'revenue' | 'leaderboard';

export const ClubManagementSuite: React.FC<ClubManagementSuiteProps> = ({ isOpen, onClose }) => {
  const {
    lang,
    kitchenOrders,
    updateKitchenOrderStatus,
    marshalTickets,
    updateMarshalTicketStatus,
    fleetCarts,
    isFleetSimulationActive,
    setIsFleetSimulationActive,
    crmMembers,
    caddies,
    bookings,
    lockerBills,
    scoresByHole,
    sendLineCouponToMember,
    recordBridgeEvent,
    bridgeEvents,
  } = useClubSystem();

  const [activeTab, setActiveTab] = useState<SuiteTab>('fleet');
  const [crmSearch, setCrmSearch] = useState<string>('');
  const [crmTierFilter, setCrmTierFilter] = useState<'ALL' | MemberTier>('ALL');
  const [couponFeedback, setCouponFeedback] = useState<string | null>(null);
  const [aiYieldBoostPct, setAiYieldBoostPct] = useState<number>(21);
  const [csvFeedback, setCsvFeedback] = useState<string | null>(null);
  const [tvMode, setTvMode] = useState<boolean>(false);

  const revenueBreakdown = useMemo(
    () =>
      computeExecutiveRevenue({
        bookings,
        orders: kitchenOrders,
        lockerBills,
        aiYieldBoostPct,
      }),
    [bookings, kitchenOrders, lockerBills, aiYieldBoostPct]
  );

  const filteredMembers = useMemo(() => {
    const q = crmSearch.trim().toLowerCase();
    return crmMembers.filter((m) => {
      if (crmTierFilter !== 'ALL' && m.tier !== crmTierFilter) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.memberCode.toLowerCase().includes(q) ||
        m.phone.toLowerCase().includes(q)
      );
    });
  }, [crmMembers, crmSearch, crmTierFilter]);

  const leaderboardRows = useMemo(() => {
    const enteredEntries = (Object.entries(scoresByHole) as [string, number][]).filter(
      ([, v]) => v > 0
    );
    const playerThru = enteredEntries.length;
    const playerGross = enteredEntries.reduce((sum, [, v]) => sum + v, 0);
    const playerPar = enteredEntries.reduce((sum, [id]) => {
      const h = GOLF_HOLES.find((x) => x.id === id);
      return sum + (h?.par || 4);
    }, 0);
    const playerToPar = playerThru > 0 ? playerGross - playerPar : 0;
    const playerNet = playerThru > 0 ? Math.max(1, Math.round(playerGross - (10 * playerThru) / 18)) : 0;

    const field = [
      { name: 'Thongchai Jaidee (Pro)', tier: 'PRO', hcp: 0, thru: 18, gross: 66, net: 66, toPar: -6 },
      { name: 'Kiradech Aphibarnrat (Pro)', tier: 'PRO', hcp: 0, thru: 18, gross: 68, net: 68, toPar: -4 },
      { name: 'Somchai Viriyaprapaikit', tier: 'CORP', hcp: 8, thru: 15, gross: 61, net: 54, toPar: -1 },
      { name: 'Kenji Takahashi', tier: 'LIFE', hcp: 11, thru: 14, gross: 58, net: 49, toPar: +2 },
      {
        name: 'Active Player (Live Scorecard)',
        tier: 'LIVE',
        hcp: 10,
        thru: playerThru,
        gross: playerGross,
        net: playerNet,
        toPar: playerToPar,
        isLivePlayer: true,
      },
      { name: 'David Mercer', tier: 'VISITOR', hcp: 6, thru: 12, gross: 51, net: 47, toPar: +3 },
    ];

    return field.sort((a, b) => {
      if (a.thru === 0 && b.thru > 0) return 1;
      if (b.thru === 0 && a.thru > 0) return -1;
      return a.toPar - b.toPar;
    });
  }, [scoresByHole]);

  if (!isOpen) return null;

  const handleSendCoupon = (memberId: string, name: string) => {
    sendLineCouponToMember(memberId, 'Complimentary The Chalet Dining & Cart Upgrade');
    setCouponFeedback(`LINE OA Privilege Coupon pushed to ${name} (@alpinegolfclub)`);
    window.setTimeout(() => setCouponFeedback(null), 4000);
  };

  const handleExportCsv = () => {
    const evt = alpineIntegrationBridge.downloadDailyCloseCsv(revenueBreakdown);
    recordBridgeEvent(evt);
    setCsvFeedback(`Exported ${String(evt.payload.fileName)} successfully`);
    window.setTimeout(() => setCsvFeedback(null), 4000);
  };

  const nextOrderAction = (status: OrderStatus): { label: string; next: OrderStatus } | null => {
    if (status === 'PENDING') return { label: 'Accept & Cook', next: 'COOKING' };
    if (status === 'COOKING') return { label: 'Mark Ready', next: 'READY' };
    if (status === 'READY') return { label: 'Deliver', next: 'DELIVERED' };
    return null;
  };

  const kdsColumns: { title: string; subtitle: string; targets: KitchenTarget[] }[] = [
    {
      title: t(lang, 'kdsChaletTitle'),
      subtitle: '100 Seats · Thai / JP / EU · 10:00–20:00',
      targets: ['THE_CHALET'],
    },
    {
      title: t(lang, 'kdsKaffTitle'),
      subtitle: '44 Seats · Express & Bakery · 06:00–19:00',
      targets: ['KAFF_KOFF'],
    },
    {
      title: t(lang, 'kdsKiosksTitle'),
      subtitle: 'Cold Towels, Hydration & Express',
      targets: ['KIOSK_9', 'KIOSK_14'],
    },
  ];

  return (
    <div
      id="club-command-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-[#040C09]/85 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        id="club-command-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="club-command-title"
        onClick={(e) => e.stopPropagation()}
        className={`${
          tvMode ? 'max-w-[98vw] h-[96vh]' : 'max-w-7xl w-full max-h-[94vh]'
        } bg-[#0A1913] border border-[#D4AF37]/45 text-[#F6F3EA] rounded-2xl shadow-2xl overflow-hidden flex flex-col`}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#081510] border-b border-[#1D4233]">
          <div className="min-w-0">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4AF37] block">
              Alpine Golf Club Bangkok · Enterprise Golf OS
            </span>
            <h2 id="club-command-title" className="text-lg sm:text-xl font-bold font-serif-natural text-[#F6F3EA] truncate">
              {t(lang, 'commandTitle')}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden md:inline text-xs text-[#A9C0B4] tabular-nums">
              Bridge Events: {bridgeEvents.length}
            </span>
            <button
              id="btn-close-club-command"
              type="button"
              onClick={onClose}
              aria-label="Close Club Command Suite"
              className="p-2 rounded-lg bg-[#122A21] hover:bg-[#193A2E] text-[#C4D3CB] hover:text-[#F6F3EA] border border-[#244D3D] cursor-pointer transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 5 Enterprise Tabs */}
        <nav
          aria-label="Club Management Modules"
          className="px-4 sm:px-6 pt-2.5 bg-[#081510] border-b border-[#1D4233] flex items-center gap-1.5 overflow-x-auto no-scrollbar"
        >
          {(
            [
              { id: 'fleet', label: t(lang, 'tabFleet'), icon: Radio },
              { id: 'kds', label: t(lang, 'tabKds'), icon: Utensils },
              { id: 'crm', label: t(lang, 'tabCrm'), icon: Users },
              { id: 'revenue', label: t(lang, 'tabRevenue'), icon: TrendingUp },
              { id: 'leaderboard', label: t(lang, 'tabLeaderboard'), icon: Trophy },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`cmd-tab-${tab.id}`}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-bold rounded-t-xl border-b-2 transition cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#0A1913] text-[#E5C158] border-[#D4AF37]'
                    : 'text-[#A9C0B4] hover:text-[#F6F3EA] border-transparent'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Main Workspace */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-5">
          {/* TAB 1: MARSHAL 3D FLEET & PACE CONTROL */}
          {activeTab === 'fleet' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0F261D] border border-[#1E4435] rounded-xl p-4">
                <div>
                  <h3 className="text-sm font-bold text-[#F6F3EA]">
                    {t(lang, 'fleetBenchmarkTitle')}
                  </h3>
                  <p className="text-xs text-[#A9C0B4]">
                    {t(lang, 'geofenceActive')} (Holes 5, 9, 12, 18)
                  </p>
                </div>
                <button
                  id="btn-toggle-fleet-sim"
                  type="button"
                  onClick={() => setIsFleetSimulationActive(!isFleetSimulationActive)}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 cursor-pointer transition ${
                    isFleetSimulationActive
                      ? 'bg-rose-600 hover:bg-rose-500 text-white'
                      : 'bg-[#D4AF37] hover:bg-[#E5C158] text-[#081510]'
                  }`}
                >
                  {isFleetSimulationActive ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>
                    {isFleetSimulationActive ? t(lang, 'stopLiveSimulation') : t(lang, 'liveSimulation')}
                  </span>
                </button>
              </div>

              {/* 18-Hole Visual Fleet Map Strip */}
              <div className="grid grid-cols-6 sm:grid-cols-9 lg:grid-cols-[repeat(18,minmax(0,1fr))] gap-1.5 bg-[#081510] border border-[#1E4435] rounded-xl p-3 tabular-nums">
                {GOLF_HOLES.map((hole) => {
                  const cartsOnHole = fleetCarts.filter((c) => c.holeNumber === hole.holeNumber);
                  const hasSlow = cartsOnHole.some((c) => c.status === 'SLOW_PLAY');
                  return (
                    <div
                      key={hole.id}
                      className={`p-2 rounded-lg border text-center ${
                        hasSlow
                          ? 'bg-rose-950/60 border-rose-500/60'
                          : cartsOnHole.length > 0
                          ? 'bg-[#133325] border-[#D4AF37]/50'
                          : 'bg-[#0F261D]/50 border-[#1E4435]'
                      }`}
                    >
                      <div className="text-[10px] font-bold text-[#A9C0B4]">H{hole.holeNumber}</div>
                      <div className="text-xs font-black text-[#E5C158] mt-0.5">
                        {cartsOnHole.length > 0 ? `${cartsOnHole.length}×` : '·'}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Active Carts Table */}
                <div className="lg:col-span-7 bg-[#081510] border border-[#1E4435] rounded-xl overflow-hidden">
                  <div className="px-4 py-3 border-b border-[#1D4233] flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#E5C158]">
                      {t(lang, 'activeCartFleet')} ({fleetCarts.length})
                    </span>
                    <span className="text-[11px] text-[#A9C0B4]">{t(lang, 'gpsSpeedSynced')}</span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs tabular-nums">
                      <thead className="bg-[#0F261D] text-[#A9C0B4] border-b border-[#1D4233]">
                        <tr>
                          <th className="py-2.5 px-3">{t(lang, 'colCart')}</th>
                          <th className="py-2.5 px-3">{t(lang, 'colHole')}</th>
                          <th className="py-2.5 px-3">{t(lang, 'colFlight')}</th>
                          <th className="py-2.5 px-3">{t(lang, 'colElapsedTarget')}</th>
                          <th className="py-2.5 px-3">{t(lang, 'colSpeedGeofence')}</th>
                          <th className="py-2.5 px-3">{t(lang, 'colPace')}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#1D4233]/60">
                        {fleetCarts.map((cart) => (
                          <tr key={cart.cartNumber} className="hover:bg-[#0F261D]/70">
                            <td className="py-2.5 px-3 font-mono font-bold text-[#E5C158]">
                              {cart.cartNumber}
                            </td>
                            <td className="py-2.5 px-3 font-bold">{t(lang, 'holePrefix')} {cart.holeNumber}</td>
                            <td className="py-2.5 px-3 text-[#DDE7E0]">{cart.groupName}</td>
                            <td className="py-2.5 px-3">
                              {cart.elapsedMinutes}m / {cart.targetMinutes}m
                            </td>
                            <td className="py-2.5 px-3">
                              <span className={cart.geofenceLocked ? 'text-amber-300 font-bold' : 'text-[#C4D3CB]'}>
                                {cart.speedKmh} km/h {cart.geofenceLocked ? '(10 km/h Lock)' : ''}
                              </span>
                            </td>
                            <td className="py-2.5 px-3 font-bold">
                              {cart.status === 'SLOW_PLAY' ? (
                                <span className="text-rose-400">{t(lang, 'paceSlow')}</span>
                              ) : cart.status === 'WATCH' ? (
                                <span className="text-amber-300">{t(lang, 'paceWatch')}</span>
                              ) : (
                                <span className="text-[#4ADE80]">{t(lang, 'paceOnPace')}</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Marshal Dispatch Queue */}
                <div className="lg:col-span-5 bg-[#081510] border border-[#1E4435] rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between border-b border-[#1D4233] pb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#E5C158] flex items-center gap-1.5">
                      <ShieldAlert className="w-4 h-4" />
                      <span>{t(lang, 'golferDispatchQueue')}</span>
                    </span>
                    <span className="text-xs text-[#A9C0B4] tabular-nums">
                      {marshalTickets.filter((t) => t.status !== 'RESOLVED').length}
                    </span>
                  </div>
                  <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                    {marshalTickets.map((ticket) => (
                      <div
                        key={ticket.id}
                        className="bg-[#0F261D] border border-[#1E4435] rounded-xl p-3 space-y-2"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-mono font-bold text-[#E5C158]">
                            {ticket.id} · {t(lang, 'holePrefix')} #{ticket.holeNumber} · {ticket.cartNumber}
                          </span>
                          <span
                            className={`font-bold ${
                              ticket.priority === 'URGENT' ? 'text-rose-400' : 'text-[#A9C0B4]'
                            }`}
                          >
                            {ticket.priority}
                          </span>
                        </div>
                        <div className="text-xs font-semibold text-[#F6F3EA]">
                          {ticket.issueType.replace('_', ' ')} · {ticket.timestamp}
                        </div>
                        {ticket.notes && <p className="text-[11px] text-[#A9C0B4]">{ticket.notes}</p>}
                        <div className="flex items-center justify-between pt-1.5 border-t border-[#1D4233]">
                          <span
                            className={`text-xs font-bold ${
                              ticket.status === 'RESOLVED'
                                ? 'text-[#4ADE80]'
                                : ticket.status === 'IN_PROGRESS'
                                ? 'text-amber-300'
                                : 'text-rose-300'
                            }`}
                          >
                            {ticket.status === 'OPEN'
                              ? t(lang, 'ticketOpen')
                              : ticket.status === 'IN_PROGRESS'
                              ? t(lang, 'ticketInProgress')
                              : t(lang, 'ticketResolved')}
                          </span>
                          <div className="flex items-center gap-1.5">
                            {ticket.status === 'OPEN' && (
                              <button
                                type="button"
                                onClick={() => updateMarshalTicketStatus(ticket.id, 'IN_PROGRESS')}
                                className="px-2.5 py-1 rounded-lg bg-[#D4AF37] text-[#081510] text-[11px] font-bold cursor-pointer"
                              >
                                {t(lang, 'acceptDispatch')}
                              </button>
                            )}
                            {ticket.status !== 'RESOLVED' && (
                              <button
                                type="button"
                                onClick={() => updateMarshalTicketStatus(ticket.id, 'RESOLVED')}
                                className="px-2.5 py-1 rounded-lg bg-[#173A2B] border border-[#4ADE80]/40 text-[#4ADE80] text-[11px] font-bold cursor-pointer"
                              >
                                {t(lang, 'resolveTicket')}
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: KITCHEN DISPLAY SYSTEM (KDS) */}
          {activeTab === 'kds' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {kdsColumns.map((col) => {
                const colOrders = kitchenOrders.filter((o) => col.targets.includes(o.kitchenTarget));
                return (
                  <div
                    key={col.title}
                    className="bg-[#081510] border border-[#1E4435] rounded-xl p-4 flex flex-col gap-3"
                  >
                    <div className="border-b border-[#1D4233] pb-2.5">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-bold text-[#E5C158]">{col.title}</h3>
                        <span className="text-xs font-bold text-[#A9C0B4] tabular-nums">
                          {colOrders.length} {t(lang, 'ticketsCountSuffix')}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#A9C0B4]">{col.subtitle}</p>
                    </div>

                    <div className="space-y-3 max-h-[56vh] overflow-y-auto pr-1">
                      {colOrders.length === 0 && (
                        <p className="text-xs text-[#6B877A] py-8 text-center">
                          {t(lang, 'kdsNoTickets')}
                        </p>
                      )}
                      {colOrders.map((ord) => {
                        const action = nextOrderAction(ord.status);
                        return (
                          <div
                            key={ord.id}
                            className="bg-[#0F261D] border border-[#1E4435] rounded-xl p-3 space-y-2"
                          >
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-mono font-bold text-[#E5C158]">{ord.id}</span>
                              <span
                                className={`font-bold ${
                                  ord.status === 'DELIVERED'
                                    ? 'text-[#4ADE80]'
                                    : ord.status === 'READY'
                                    ? 'text-emerald-300'
                                    : ord.status === 'COOKING'
                                    ? 'text-amber-300'
                                    : 'text-[#C4D3CB]'
                                }`}
                              >
                                {ord.status === 'PENDING'
                                  ? t(lang, 'statusPending')
                                  : ord.status === 'COOKING'
                                  ? t(lang, 'statusCooking')
                                  : ord.status === 'READY'
                                  ? t(lang, 'statusReady')
                                  : t(lang, 'statusDelivered')}
                              </span>
                            </div>

                            <div className="text-xs font-semibold text-[#F6F3EA] tabular-nums">
                              Locker {ord.lockerNumber} · {ord.cartNumber} · {ord.golferName}
                            </div>
                            <div className="text-[11px] text-[#A9C0B4] tabular-nums">
                              {ord.deliveryMode === 'POST_ROUND_TABLE'
                                ? 'Post-Round Table Reservation'
                                : `Turn-House Dispatch · ETA ${ord.etaMinutes}m`}
                            </div>

                            <ul className="text-xs text-[#DDE7E0] space-y-1 border-y border-[#1D4233] py-2">
                              {ord.items.map((it) => (
                                <li key={it.menuItemId} className="flex justify-between tabular-nums">
                                  <span>
                                    {it.quantity}× {it.name}
                                  </span>
                                  <span className="text-[#A9C0B4]">
                                    ฿{(it.unitPriceThb * it.quantity).toLocaleString()}
                                  </span>
                                </li>
                              ))}
                            </ul>

                            <div className="flex items-center justify-between pt-1">
                              <span className="text-xs font-black text-[#E5C158] tabular-nums">
                                Total ฿{ord.totalThb.toLocaleString()}
                              </span>
                              {action && (
                                <button
                                  type="button"
                                  onClick={() => updateKitchenOrderStatus(ord.id, action.next)}
                                  className="px-3 py-1.5 rounded-lg bg-[#D4AF37] hover:bg-[#E5C158] text-[#081510] text-xs font-extrabold cursor-pointer transition"
                                >
                                  {action.label}
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 3: GOLFER CRM & MEMBERSHIP */}
          {activeTab === 'crm' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0F261D] border border-[#1E4435] rounded-xl p-3.5">
                <div className="flex items-center gap-1.5 flex-wrap">
                  {(
                    [
                      { id: 'ALL', label: t(lang, 'crmAllMembers') },
                      { id: 'CORPORATE_ORDINARY', label: 'Corporate Ordinary' },
                      { id: 'INDIVIDUAL_LIFETIME', label: 'Individual Lifetime' },
                      { id: 'ANNUAL', label: 'Annual' },
                      { id: 'VISITOR', label: 'Visitor' },
                    ] as const
                  ).map((tier) => (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setCrmTierFilter(tier.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer border ${
                        crmTierFilter === tier.id
                          ? 'bg-[#D4AF37] text-[#081510] border-[#E5C158]'
                          : 'bg-[#081510] text-[#A9C0B4] border-[#1E4435]'
                      }`}
                    >
                      {tier.label}
                    </button>
                  ))}
                </div>

                <div className="relative w-full sm:w-64">
                  <Search className="w-3.5 h-3.5 text-[#A9C0B4] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    aria-label={t(lang, 'crmSearchPlaceholder')}
                    value={crmSearch}
                    onChange={(e) => setCrmSearch(e.target.value)}
                    placeholder={t(lang, 'crmSearchPlaceholder')}
                    className="w-full bg-[#081510] border border-[#244D3D] rounded-lg pl-8 pr-3 py-1.5 text-xs text-[#F6F3EA] placeholder-[#6B877A]"
                  />
                </div>
              </div>

              {couponFeedback && (
                <div className="flex items-center gap-2 text-xs font-semibold text-[#4ADE80] bg-[#0D2E20] border border-[#4ADE80]/30 px-3 py-2 rounded-lg">
                  <Check className="w-4 h-4 flex-shrink-0" />
                  <span>{couponFeedback}</span>
                </div>
              )}

              <div className="bg-[#081510] border border-[#1E4435] rounded-xl overflow-x-auto">
                <table className="w-full text-left text-xs tabular-nums">
                  <thead className="bg-[#0F261D] text-[#A9C0B4] border-b border-[#1D4233]">
                    <tr>
                      <th className="py-3 px-3">{t(lang, 'crmColCode')}</th>
                      <th className="py-3 px-3">{t(lang, 'crmColNameContact')}</th>
                      <th className="py-3 px-3">{t(lang, 'crmColTier')}</th>
                      <th className="py-3 px-3">HCP</th>
                      <th className="py-3 px-3">{t(lang, 'crmColRounds')}</th>
                      <th className="py-3 px-3">{t(lang, 'crmColTotalSpend')}</th>
                      <th className="py-3 px-3">{t(lang, 'crmColPreferredCaddie')}</th>
                      <th className="py-3 px-3 text-right">{t(lang, 'crmColLineAction')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1D4233]/60">
                    {filteredMembers.map((m) => {
                      const cad = caddies.find((c) => c.id === m.preferredCaddieId);
                      return (
                        <tr key={m.id} className="hover:bg-[#0F261D]/60">
                          <td className="py-2.5 px-3 font-mono font-bold text-[#E5C158]">{m.memberCode}</td>
                          <td className="py-2.5 px-3">
                            <div className="font-bold text-[#F6F3EA]">{m.name}</div>
                            <div className="text-[11px] text-[#A9C0B4]">
                              {m.phone} · Last: {m.lastVisit}
                            </div>
                          </td>
                          <td className="py-2.5 px-3 text-[#C4D3CB]">{m.tier.replace('_', ' ')}</td>
                          <td className="py-2.5 px-3 font-bold">{m.handicap.toFixed(1)}</td>
                          <td className="py-2.5 px-3">{m.roundsPlayed}</td>
                          <td className="py-2.5 px-3 font-bold text-[#E5C158]">
                            ฿{m.totalSpendThb.toLocaleString()}
                          </td>
                          <td className="py-2.5 px-3 text-[#C4D3CB]">
                            {cad ? `${cad.code} (${cad.name.split(' ')[0]})` : 'Unassigned'}
                          </td>
                          <td className="py-2.5 px-3 text-right">
                            <button
                              type="button"
                              onClick={() => handleSendCoupon(m.id, m.name)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#143124] hover:bg-[#D4AF37] hover:text-[#081510] border border-[#2B5D47] text-[11px] font-bold text-[#4ADE80] cursor-pointer transition"
                            >
                              <Send className="w-3 h-3" />
                              <span>LINE Coupon ({m.couponsSent || 0})</span>
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: EXECUTIVE REVENUE & YIELD BI */}
          {activeTab === 'revenue' && (
            <div className="space-y-5">
              {/* Top KPI Strip */}
              <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 tabular-nums">
                <div className="bg-[#0F261D] border border-[#D4AF37]/40 rounded-xl p-4">
                  <span className="text-[11px] text-[#A9C0B4] block">{t(lang, 'revTotalDaily')}</span>
                  <span className="text-2xl font-black text-[#E5C158] mt-1 block">
                    ฿{revenueBreakdown.totalDailyThb.toLocaleString()}
                  </span>
                </div>
                <div className="bg-[#081510] border border-[#1E4435] rounded-xl p-4">
                  <span className="text-[11px] text-[#A9C0B4] block">{t(lang, 'revGreenFees')}</span>
                  <span className="text-xl font-black text-[#F6F3EA] mt-1 block">
                    ฿{revenueBreakdown.greenFeesThb.toLocaleString()}
                  </span>
                </div>
                <div className="bg-[#081510] border border-[#1E4435] rounded-xl p-4">
                  <span className="text-[11px] text-[#A9C0B4] block">{t(lang, 'revCartsCaddies')}</span>
                  <span className="text-xl font-black text-[#F6F3EA] mt-1 block">
                    ฿{(revenueBreakdown.cartFeesThb + revenueBreakdown.caddieFeesThb).toLocaleString()}
                  </span>
                </div>
                <div className="bg-[#081510] border border-[#1E4435] rounded-xl p-4">
                  <span className="text-[11px] text-[#A9C0B4] block">{t(lang, 'revChaletDining')}</span>
                  <span className="text-xl font-black text-[#F6F3EA] mt-1 block">
                    ฿{revenueBreakdown.chaletFbThb.toLocaleString()}
                  </span>
                </div>
                <div className="bg-[#081510] border border-[#1E4435] rounded-xl p-4">
                  <span className="text-[11px] text-[#A9C0B4] block">{t(lang, 'revKaffKiosks')}</span>
                  <span className="text-xl font-black text-[#F6F3EA] mt-1 block">
                    ฿{revenueBreakdown.kaffKoffKioskFbThb.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Hourly Course Utilization Bar Chart */}
                <div className="lg:col-span-7 bg-[#081510] border border-[#1E4435] rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#E5C158]">
                      {t(lang, 'revHourlyUtilTitle')}
                    </h3>
                    <span className="text-xs text-[#A9C0B4] tabular-nums">
                      {revenueBreakdown.totalBookingsCount} flights
                    </span>
                  </div>
                  <div className="space-y-2 tabular-nums">
                    {revenueBreakdown.hourlyUtilization.map((row) => (
                      <div key={row.hour} className="flex items-center gap-3 text-xs">
                        <span className="w-12 font-mono text-[#A9C0B4]">{row.hour}</span>
                        <div className="flex-1 h-4 bg-[#0F261D] rounded overflow-hidden border border-[#1D4233]">
                          <div
                            className="h-full bg-[#D4AF37]"
                            style={{ width: `${row.utilizationPct}%` }}
                          />
                        </div>
                        <span className="w-16 text-right font-bold text-[#F6F3EA]">
                          {row.utilizationPct}% ({row.flights})
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* AI Dynamic Yield Simulator & CSV Export */}
                <div className="lg:col-span-5 bg-[#0F261D] border border-[#1E4435] rounded-xl p-4 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#E5C158] flex items-center gap-1.5">
                        <Gauge className="w-4 h-4" />
                        <span>{t(lang, 'revYieldSimTitle')}</span>
                      </span>
                      <span className="text-sm font-black text-[#4ADE80] tabular-nums">
                        +{aiYieldBoostPct}%
                      </span>
                    </div>
                    <p className="text-xs text-[#C4D3CB]">
                      {t(lang, 'revYieldSimDesc')}
                    </p>
                    <input
                      type="range"
                      min={18}
                      max={25}
                      step={1}
                      aria-label={t(lang, 'revYieldSimTitle')}
                      value={aiYieldBoostPct}
                      onChange={(e) => setAiYieldBoostPct(Number(e.target.value))}
                      className="w-full"
                    />
                    <div className="flex justify-between text-[11px] text-[#A9C0B4] tabular-nums">
                      <span>+18%</span>
                      <span>+21%</span>
                      <span>+25%</span>
                    </div>
                  </div>

                  <div className="space-y-2 pt-3 border-t border-[#1D4233]">
                    <button
                      id="btn-export-pos-csv"
                      type="button"
                      onClick={handleExportCsv}
                      className="w-full py-3 px-4 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-[#081510] text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer transition shadow-lg"
                    >
                      <Download className="w-4 h-4" />
                      <span>{t(lang, 'exportCsv')}</span>
                    </button>
                    {csvFeedback && (
                      <div className="text-xs text-[#4ADE80] font-semibold text-center">
                        {csvFeedback}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: LIVE TOURNAMENT LEADERBOARD */}
          {activeTab === 'leaderboard' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0F261D] border border-[#1E4435] rounded-xl p-3.5">
                <div>
                  <h3 className="text-sm font-bold text-[#E5C158]">
                    {t(lang, 'lbTitle')}
                  </h3>
                  <p className="text-xs text-[#A9C0B4]">
                    {t(lang, 'lbSub')}
                  </p>
                </div>
                <button
                  id="btn-toggle-tv-mode"
                  type="button"
                  onClick={() => setTvMode((v) => !v)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer border transition ${
                    tvMode
                      ? 'bg-[#D4AF37] text-[#081510] border-[#E5C158]'
                      : 'bg-[#081510] text-[#E5C158] border-[#D4AF37]/40'
                  }`}
                >
                  <Tv className="w-3.5 h-3.5" />
                  <span>{tvMode ? t(lang, 'exitTvMode') : t(lang, 'clubhouseTvMode')}</span>
                </button>
              </div>

              <div className="bg-[#081510] border border-[#D4AF37]/35 rounded-xl overflow-x-auto">
                <table className={`w-full text-left tabular-nums ${tvMode ? 'text-base' : 'text-xs'}`}>
                  <thead className="bg-[#0F261D] text-[#E5C158] border-b border-[#1D4233]">
                    <tr>
                      <th className="py-3 px-4">POS</th>
                      <th className="py-3 px-4">PLAYER</th>
                      <th className="py-3 px-4">TIER</th>
                      <th className="py-3 px-4 text-center">THRU</th>
                      <th className="py-3 px-4 text-center">GROSS</th>
                      <th className="py-3 px-4 text-center">NET HCP</th>
                      <th className="py-3 px-4 text-right">TO PAR</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1D4233]/60">
                    {leaderboardRows.map((row, idx) => (
                      <tr
                        key={row.name}
                        className={
                          row.isLivePlayer
                            ? 'bg-[#143426] text-[#F6F3EA] font-bold'
                            : 'hover:bg-[#0F261D]/60'
                        }
                      >
                        <td className="py-3 px-4 font-black text-[#E5C158]">{idx + 1}</td>
                        <td className="py-3 px-4 font-bold">{row.name}</td>
                        <td className="py-3 px-4 text-[#A9C0B4]">{row.tier}</td>
                        <td className="py-3 px-4 text-center">{row.thru === 0 ? '–' : row.thru === 18 ? 'F' : row.thru}</td>
                        <td className="py-3 px-4 text-center">{row.thru === 0 ? '–' : row.gross}</td>
                        <td className="py-3 px-4 text-center">{row.thru === 0 ? '–' : row.net}</td>
                        <td
                          className={`py-3 px-4 text-right font-black ${
                            row.toPar < 0
                              ? 'text-[#4ADE80]'
                              : row.toPar > 0
                              ? 'text-amber-300'
                              : 'text-[#F6F3EA]'
                          }`}
                        >
                          {row.thru === 0 ? 'E' : row.toPar === 0 ? 'E' : row.toPar > 0 ? `+${row.toPar}` : row.toPar}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
