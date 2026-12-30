import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { GOLF_HOLES } from '../data/holes';
import {
  ALPINE_MENU_ITEMS,
  INITIAL_CADDIES,
  INITIAL_CRM_MEMBERS,
  INITIAL_KITCHEN_ORDERS,
  INITIAL_MARSHAL_TICKETS,
  createInitialFleetCarts,
  OrderItem,
  KitchenOrder,
  MarshalDispatchTicket,
  CaddieProfile,
  CrmMemberProfile,
  FleetCartState,
  LockerBillEntry,
  TeeTimeBookingRecord,
  KitchenTarget,
  DeliveryMode,
  OrderStatus,
  MarshalIssueType,
  MarshalTicketStatus,
  BookingRateType,
  DynamicPricingTier,
} from '../data/alpineClubData';
import { LanguageCode } from '../utils/i18n';
import {
  alpineIntegrationBridge,
  BridgeDispatchEvent,
} from '../services/alpineIntegrationBridge';
import {
  CourseWeatherState,
  DEFAULT_WEATHER_STATE,
} from '../utils/atmosphere';
import {
  AuthenticatedMemberSession,
  CardBrand,
  MemberAuthResult,
  PaymentMethodType,
  SettlementReceipt,
  authenticateClubMember,
  computeLockerFolioSummary,
  createMaskedCardOnFile,
  formatMaskedCardLabel,
} from '../utils/memberAuth';

export type {
  OrderItem,
  KitchenOrder,
  MarshalDispatchTicket,
  CaddieProfile,
  CrmMemberProfile,
  FleetCartState,
  LockerBillEntry,
  TeeTimeBookingRecord,
  KitchenTarget,
  DeliveryMode,
  OrderStatus,
  MarshalIssueType,
  MarshalTicketStatus,
  BookingRateType,
  DynamicPricingTier,
};

const STORAGE_KEY = 'alpine_enterprise_club_os_v1';

interface PersistedClubState {
  lang: LanguageCode;
  kitchenOrders: KitchenOrder[];
  marshalTickets: MarshalDispatchTicket[];
  caddies: CaddieProfile[];
  crmMembers: CrmMemberProfile[];
  fleetCarts: FleetCartState[];
  lockerBills: LockerBillEntry[];
  bookings: TeeTimeBookingRecord[];
  scoresByHole: Record<string, number>;
  heritageMode: boolean;
  assignedCaddieId: string;
  activeLockerNumber: string;
  activeCartNumber: string;
  bridgeEvents: BridgeDispatchEvent[];
  weather: CourseWeatherState;
  activeMemberSession: AuthenticatedMemberSession | null;
  settledBillIds: string[];
  settlementReceipts: SettlementReceipt[];
}

function loadInitialPersistedState(): PersistedClubState {
  const fallback: PersistedClubState = {
    lang: 'en',
    kitchenOrders: INITIAL_KITCHEN_ORDERS,
    marshalTickets: INITIAL_MARSHAL_TICKETS,
    caddies: INITIAL_CADDIES,
    crmMembers: INITIAL_CRM_MEMBERS,
    fleetCarts: createInitialFleetCarts(),
    lockerBills: [
      {
        id: 'BIL-1001',
        lockerNumber: 'A-104',
        category: 'F&B',
        description: 'The Chalet Pre-Order (2× Wagyu Ramen, Salmon Sashimi)',
        amountThb: 1480,
        createdAt: '2026-12-23T09:15:00Z',
      },
      {
        id: 'BIL-1002',
        lockerNumber: 'A-108',
        category: 'F&B',
        description: 'Kaff & Koff Turn-House Express (2× Espresso, Wagyu Katsu Sando)',
        amountThb: 620,
        createdAt: '2026-12-23T10:05:00Z',
      },
    ],
    bookings: [],
    scoresByHole: {},
    heritageMode: false,
    assignedCaddieId: 'cad-001',
    activeLockerNumber: 'A-108',
    activeCartNumber: 'CART-07',
    bridgeEvents: [],
    weather: DEFAULT_WEATHER_STATE,
    activeMemberSession: null,
    settledBillIds: [],
    settlementReceipts: [],
  };

  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<PersistedClubState>;
    return {
      ...fallback,
      ...parsed,
      kitchenOrders: Array.isArray(parsed.kitchenOrders) ? parsed.kitchenOrders : fallback.kitchenOrders,
      marshalTickets: Array.isArray(parsed.marshalTickets) ? parsed.marshalTickets : fallback.marshalTickets,
      caddies: Array.isArray(parsed.caddies) ? parsed.caddies : fallback.caddies,
      crmMembers: Array.isArray(parsed.crmMembers) ? parsed.crmMembers : fallback.crmMembers,
      fleetCarts: Array.isArray(parsed.fleetCarts) ? parsed.fleetCarts : fallback.fleetCarts,
      lockerBills: Array.isArray(parsed.lockerBills) ? parsed.lockerBills : fallback.lockerBills,
      bookings: Array.isArray(parsed.bookings) ? parsed.bookings : fallback.bookings,
      scoresByHole: parsed.scoresByHole && typeof parsed.scoresByHole === 'object' ? parsed.scoresByHole : fallback.scoresByHole,
      bridgeEvents: Array.isArray(parsed.bridgeEvents) ? parsed.bridgeEvents : fallback.bridgeEvents,
      weather:
        parsed.weather && typeof parsed.weather.timeOfDayMinutes === 'number'
          ? {
              timeOfDayMinutes: parsed.weather.timeOfDayMinutes,
              fogEnabled: Boolean(parsed.weather.fogEnabled),
              rainEnabled: Boolean(parsed.weather.rainEnabled),
            }
          : fallback.weather,
      activeMemberSession: parsed.activeMemberSession || null,
      settledBillIds: Array.isArray(parsed.settledBillIds) ? parsed.settledBillIds : [],
      settlementReceipts: Array.isArray(parsed.settlementReceipts) ? parsed.settlementReceipts : [],
    };
  } catch {
    return fallback;
  }
}

export interface PlaceOrderInput {
  lockerNumber: string;
  cartNumber: string;
  caddieId: string;
  golferName: string;
  kitchenTarget: KitchenTarget;
  deliveryMode: DeliveryMode;
  items: OrderItem[];
}

export interface CreateBookingInput {
  dayOfMonth: number;
  slot: string;
  players: number;
  rateType: BookingRateType;
  pricingTier: DynamicPricingTier;
  golferName: string;
  phone: string;
  caddieId: string;
  clubRental: 'NONE' | 'STANDARD' | 'TOUR';
  totalThb: number;
}

interface ClubSystemContextValue {
  lang: LanguageCode;
  setLang: (lang: LanguageCode) => void;
  kitchenOrders: KitchenOrder[];
  marshalTickets: MarshalDispatchTicket[];
  caddies: CaddieProfile[];
  crmMembers: CrmMemberProfile[];
  fleetCarts: FleetCartState[];
  lockerBills: LockerBillEntry[];
  bookings: TeeTimeBookingRecord[];
  scoresByHole: Record<string, number>;
  heritageMode: boolean;
  setHeritageMode: (active: boolean) => void;
  toggleHeritageMode: () => void;
  assignedCaddieId: string;
  setAssignedCaddieId: (id: string) => void;
  activeLockerNumber: string;
  setActiveLockerNumber: (locker: string) => void;
  activeCartNumber: string;
  setActiveCartNumber: (cart: string) => void;
  isFleetSimulationActive: boolean;
  setIsFleetSimulationActive: (active: boolean) => void;
  bridgeEvents: BridgeDispatchEvent[];
  recordBridgeEvent: (evt: BridgeDispatchEvent) => void;
  updateScore: (holeId: string, strokes: number) => void;
  placeKitchenOrder: (input: PlaceOrderInput) => KitchenOrder;
  updateKitchenOrderStatus: (orderId: string, status: OrderStatus) => void;
  createMarshalTicket: (params: {
    cartNumber: string;
    holeNumber: number;
    issueType: MarshalIssueType;
    notes?: string;
  }) => MarshalDispatchTicket;
  updateMarshalTicketStatus: (ticketId: string, status: MarshalTicketStatus) => void;
  sendCaddieTip: (params: {
    caddieId: string;
    lockerNumber: string;
    amountThb: number;
  }) => LockerBillEntry;
  createBookingWithCrm: (input: CreateBookingInput) => {
    booking: TeeTimeBookingRecord;
    member: CrmMemberProfile;
  };
  sendLineCouponToMember: (memberId: string, couponTitle: string) => void;
  weather: CourseWeatherState;
  setTimeOfDayMinutes: (minutes: number) => void;
  toggleFog: () => void;
  toggleRain: () => void;
  resetWeather: () => void;
  activeMemberSession: AuthenticatedMemberSession | null;
  settledBillIds: string[];
  settlementReceipts: SettlementReceipt[];
  loginMember: (identifier: string, pin: string) => MemberAuthResult;
  logoutMember: () => void;
  updateMemberCard: (params: {
    brand: CardBrand;
    last4: string;
    expiry: string;
    holderName: string;
  }) => { ok: true } | { ok: false; message: string };
  updateMemberPaymentPreference: (method: PaymentMethodType) => void;
  settleLockerFolio: (method?: PaymentMethodType) => SettlementReceipt | null;
}

const ClubSystemContext = createContext<ClubSystemContextValue | null>(null);

export const ClubSystemProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedClubState>(() => loadInitialPersistedState());
  const [isFleetSimulationActive, setIsFleetSimulationActive] = useState<boolean>(false);

  // Automatic localStorage sync (ready for Supabase/Firebase adapter swap)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors in restricted sandboxes
    }
  }, [state]);

  // Live Fleet Simulation tick (advances carts through holes 1-18 & triggers geofence speed lock)
  useEffect(() => {
    if (!isFleetSimulationActive) return;
    const timer = window.setInterval(() => {
      setState((prev) => ({
        ...prev,
        fleetCarts: prev.fleetCarts.map((cart, idx) => {
          const nextHoleNum = cart.holeNumber >= 18 ? 1 : cart.holeNumber + ((idx + 1) % 2 === 0 ? 1 : 0);
          const resolvedHole =
            Math.random() > 0.45 ? (cart.holeNumber >= 18 ? 1 : cart.holeNumber + 1) : nextHoleNum;
          const holeObj = GOLF_HOLES[resolvedHole - 1] || GOLF_HOLES[0];
          const isGeofencedZone = resolvedHole === 5 || resolvedHole === 9 || resolvedHole === 12 || resolvedHole === 18;
          const nextSpeed = isGeofencedZone ? 8 + (idx % 3) : 13 + (idx % 5);
          const nextElapsed = cart.elapsedMinutes + 3;
          const targetForHole = resolvedHole * 14;
          const status: FleetCartState['status'] =
            nextElapsed > 255 || nextElapsed - targetForHole > 18
              ? 'SLOW_PLAY'
              : nextElapsed - targetForHole > 8
              ? 'WATCH'
              : 'ON_PACE';
          return {
            ...cart,
            holeNumber: resolvedHole,
            elapsedMinutes: resolvedHole === 1 && cart.holeNumber === 18 ? 14 : nextElapsed,
            targetMinutes: targetForHole,
            speedKmh: nextSpeed,
            geofenceLocked: isGeofencedZone,
            zoneLabel: isGeofencedZone
              ? `Hole ${resolvedHole} Slope/Apron (10 km/h Lock)`
              : `Hole ${resolvedHole} Fairway Corridor`,
            lat: holeObj.defaultCenter.lat,
            lng: holeObj.defaultCenter.lng,
            status,
          };
        }),
      }));
    }, 2400);

    return () => window.clearInterval(timer);
  }, [isFleetSimulationActive]);

  const setLang = useCallback((lang: LanguageCode) => {
    setState((prev) => ({ ...prev, lang }));
  }, []);

  const setHeritageMode = useCallback((heritageMode: boolean) => {
    setState((prev) => ({ ...prev, heritageMode }));
  }, []);

  const toggleHeritageMode = useCallback(() => {
    setState((prev) => ({ ...prev, heritageMode: !prev.heritageMode }));
  }, []);

  const setTimeOfDayMinutes = useCallback((timeOfDayMinutes: number) => {
    setState((prev) => ({
      ...prev,
      weather: { ...prev.weather, timeOfDayMinutes },
    }));
  }, []);

  const toggleFog = useCallback(() => {
    setState((prev) => ({
      ...prev,
      weather: { ...prev.weather, fogEnabled: !prev.weather.fogEnabled },
    }));
  }, []);

  const toggleRain = useCallback(() => {
    setState((prev) => ({
      ...prev,
      weather: { ...prev.weather, rainEnabled: !prev.weather.rainEnabled },
    }));
  }, []);

  const resetWeather = useCallback(() => {
    setState((prev) => ({
      ...prev,
      weather: DEFAULT_WEATHER_STATE,
    }));
  }, []);

  const setAssignedCaddieId = useCallback((assignedCaddieId: string) => {
    setState((prev) => ({ ...prev, assignedCaddieId }));
  }, []);

  const setActiveLockerNumber = useCallback((activeLockerNumber: string) => {
    setState((prev) => ({ ...prev, activeLockerNumber }));
  }, []);

  const setActiveCartNumber = useCallback((activeCartNumber: string) => {
    setState((prev) => ({ ...prev, activeCartNumber }));
  }, []);

  const recordBridgeEvent = useCallback((evt: BridgeDispatchEvent) => {
    setState((prev) => ({
      ...prev,
      bridgeEvents: [evt, ...prev.bridgeEvents].slice(0, 30),
    }));
  }, []);

  const updateScore = useCallback((holeId: string, strokes: number) => {
    setState((prev) => ({
      ...prev,
      scoresByHole: { ...prev.scoresByHole, [holeId]: strokes },
    }));
  }, []);

  const placeKitchenOrder = useCallback((input: PlaceOrderInput): KitchenOrder => {
    const totalThb = input.items.reduce((sum, it) => sum + it.unitPriceThb * it.quantity, 0);
    const maxPrep = input.items.reduce((mx, it) => {
      const cat = ALPINE_MENU_ITEMS.find((m) => m.id === it.menuItemId);
      return Math.max(mx, cat?.prepMinutes || 8);
    }, 5);

    const newOrder: KitchenOrder = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      lockerNumber: input.lockerNumber.trim() || 'A-108',
      cartNumber: input.cartNumber.trim() || 'CART-07',
      caddieId: input.caddieId,
      golferName: input.golferName.trim() || 'Alpine Member',
      kitchenTarget: input.kitchenTarget,
      deliveryMode: input.deliveryMode,
      items: input.items,
      totalThb,
      status: 'PENDING',
      etaMinutes: maxPrep + (input.deliveryMode === 'TURN_HOUSE' ? 4 : 0),
      createdAt: new Date().toISOString(),
    };

    const billEntry: LockerBillEntry = {
      id: `BIL-${Date.now()}`,
      lockerNumber: newOrder.lockerNumber,
      category: 'F&B',
      description: `${newOrder.kitchenTarget.replace('_', ' ')} (${newOrder.items.length} item${newOrder.items.length > 1 ? 's' : ''})`,
      amountThb: totalThb,
      createdAt: newOrder.createdAt,
    };

    const bridgeEvt = alpineIntegrationBridge.createPosOrderPayload(newOrder);

    setState((prev) => ({
      ...prev,
      kitchenOrders: [newOrder, ...prev.kitchenOrders],
      lockerBills: [billEntry, ...prev.lockerBills],
      bridgeEvents: [bridgeEvt, ...prev.bridgeEvents].slice(0, 30),
    }));

    return newOrder;
  }, []);

  const updateKitchenOrderStatus = useCallback((orderId: string, status: OrderStatus) => {
    setState((prev) => ({
      ...prev,
      kitchenOrders: prev.kitchenOrders.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status,
              etaMinutes: status === 'READY' || status === 'DELIVERED' ? 0 : Math.max(2, o.etaMinutes - 4),
            }
          : o
      ),
    }));
  }, []);

  const createMarshalTicket = useCallback(
    (params: {
      cartNumber: string;
      holeNumber: number;
      issueType: MarshalIssueType;
      notes?: string;
    }): MarshalDispatchTicket => {
      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      const newTicket: MarshalDispatchTicket = {
        id: `MRS-${Math.floor(100 + Math.random() * 900)}`,
        cartNumber: params.cartNumber.trim() || 'CART-07',
        holeNumber: params.holeNumber,
        issueType: params.issueType,
        priority: params.issueType === 'MEDICAL' || params.issueType === 'CART_ISSUE' ? 'URGENT' : 'NORMAL',
        status: 'OPEN',
        timestamp: timeStr,
        notes: params.notes?.trim() || undefined,
      };

      setState((prev) => {
        const matchedCart = prev.fleetCarts.find((c) => c.cartNumber === newTicket.cartNumber);
        const bridgeEvt = alpineIntegrationBridge.createMarshalTelemetryPayload(newTicket, matchedCart);
        return {
          ...prev,
          marshalTickets: [newTicket, ...prev.marshalTickets],
          bridgeEvents: [bridgeEvt, ...prev.bridgeEvents].slice(0, 30),
        };
      });

      return newTicket;
    },
    []
  );

  const updateMarshalTicketStatus = useCallback((ticketId: string, status: MarshalTicketStatus) => {
    setState((prev) => ({
      ...prev,
      marshalTickets: prev.marshalTickets.map((t) => (t.id === ticketId ? { ...t, status } : t)),
    }));
  }, []);

  const sendCaddieTip = useCallback(
    (params: { caddieId: string; lockerNumber: string; amountThb: number }): LockerBillEntry => {
      const caddie = state.caddies.find((c) => c.id === params.caddieId) || state.caddies[0];
      const entry: LockerBillEntry = {
        id: `TIP-${Date.now()}`,
        lockerNumber: params.lockerNumber.trim() || 'A-108',
        category: 'CADDIE_TIP',
        description: `Digital Tip for ${caddie?.name || 'Caddie'} (${caddie?.code || 'ALP'})`,
        amountThb: Math.max(100, Math.round(params.amountThb)),
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        lockerBills: [entry, ...prev.lockerBills],
      }));
      return entry;
    },
    [state.caddies]
  );

  const createBookingWithCrm = useCallback((input: CreateBookingInput) => {
    const refCode = `ALP-${input.dayOfMonth}${input.slot.replace(/[^0-9]/g, '').slice(0, 4)}-${input.players}P`;
    const booking: TeeTimeBookingRecord = {
      id: `BKG-${Date.now()}`,
      refCode,
      dayOfMonth: input.dayOfMonth,
      slot: input.slot,
      players: input.players,
      rateType: input.rateType,
      pricingTier: input.pricingTier,
      golferName: input.golferName.trim(),
      phone: input.phone.trim() || '+66 81-000-0000',
      caddieId: input.caddieId,
      clubRental: input.clubRental,
      totalThb: input.totalThb,
      createdAt: new Date().toISOString(),
    };

    const todayIso = new Date().toISOString().slice(0, 10);
    let savedMember: CrmMemberProfile | null = null;

    setState((prev) => {
      const existingIdx = prev.crmMembers.findIndex(
        (m) => m.name.toLowerCase() === booking.golferName.toLowerCase()
      );
      let updatedMembers: CrmMemberProfile[];
      if (existingIdx >= 0) {
        const existing = prev.crmMembers[existingIdx];
        savedMember = {
          ...existing,
          roundsPlayed: existing.roundsPlayed + 1,
          totalSpendThb: existing.totalSpendThb + booking.totalThb,
          preferredCaddieId: booking.caddieId || existing.preferredCaddieId,
          lastVisit: todayIso,
          phone: input.phone.trim() || existing.phone,
        };
        updatedMembers = prev.crmMembers.map((m, idx) => (idx === existingIdx ? savedMember! : m));
      } else {
        savedMember = {
          id: `crm-${Date.now()}`,
          memberCode:
            input.rateType === 'MEMBERS_GUEST'
              ? `GST-${Math.floor(1000 + Math.random() * 8999)}`
              : `VIS-${Math.floor(1000 + Math.random() * 8999)}`,
          name: booking.golferName,
          tier: 'VISITOR',
          phone: booking.phone,
          lineUserId: `U_alpine_${booking.golferName.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 10) || 'guest'}`,
          handicap: 14.0,
          roundsPlayed: 1,
          totalSpendThb: booking.totalThb,
          preferredCaddieId: booking.caddieId,
          lastVisit: todayIso,
          couponsSent: 0,
        };
        updatedMembers = [savedMember, ...prev.crmMembers];
      }

      return {
        ...prev,
        bookings: [booking, ...prev.bookings],
        crmMembers: updatedMembers,
      };
    });

    return {
      booking,
      member: savedMember || {
        id: 'crm-new',
        memberCode: 'VIS-NEW',
        name: booking.golferName,
        tier: 'VISITOR',
        phone: booking.phone,
        lineUserId: 'U_alpine_guest',
        handicap: 14.0,
        roundsPlayed: 1,
        totalSpendThb: booking.totalThb,
        preferredCaddieId: booking.caddieId,
        lastVisit: todayIso,
      },
    };
  }, []);

  const sendLineCouponToMember = useCallback((memberId: string, couponTitle: string) => {
    setState((prev) => {
      const target = prev.crmMembers.find((m) => m.id === memberId);
      if (!target) return prev;
      const evt = alpineIntegrationBridge.createLineOaCouponPayload(target, couponTitle);
      return {
        ...prev,
        crmMembers: prev.crmMembers.map((m) =>
          m.id === memberId ? { ...m, couponsSent: (m.couponsSent || 0) + 1 } : m
        ),
        bridgeEvents: [evt, ...prev.bridgeEvents].slice(0, 30),
      };
    });
  }, []);

  const loginMember = useCallback(
    (identifier: string, pin: string): MemberAuthResult => {
      const result = authenticateClubMember(identifier, pin, state.crmMembers);
      if (result.ok) {
        const session = result.session;
        setState((prev) => ({
          ...prev,
          activeMemberSession: session,
          activeLockerNumber: session.lockerNumber,
          activeCartNumber: session.cartNumber,
          assignedCaddieId: session.preferredCaddieId || prev.assignedCaddieId,
        }));
      }
      return result;
    },
    [state.crmMembers]
  );

  const logoutMember = useCallback(() => {
    setState((prev) => ({
      ...prev,
      activeMemberSession: null,
    }));
  }, []);

  const updateMemberCard = useCallback(
    (params: {
      brand: CardBrand;
      last4: string;
      expiry: string;
      holderName: string;
    }): { ok: true } | { ok: false; message: string } => {
      const res = createMaskedCardOnFile(params);
      if (!res.ok) return res;
      setState((prev) => {
        if (!prev.activeMemberSession) return prev;
        return {
          ...prev,
          activeMemberSession: {
            ...prev.activeMemberSession,
            cardOnFile: res.card,
            preferredSettlement: 'CARD_ON_FILE',
          },
        };
      });
      return { ok: true };
    },
    []
  );

  const updateMemberPaymentPreference = useCallback((method: PaymentMethodType) => {
    setState((prev) => {
      if (!prev.activeMemberSession) return prev;
      return {
        ...prev,
        activeMemberSession: {
          ...prev.activeMemberSession,
          preferredSettlement: method,
        },
      };
    });
  }, []);

  const settleLockerFolio = useCallback(
    (explicitMethod?: PaymentMethodType): SettlementReceipt | null => {
      const folio = computeLockerFolioSummary(
        state.activeLockerNumber,
        state.lockerBills,
        state.settledBillIds
      );
      if (folio.unsettledEntries.length === 0 || folio.unsettledTotalThb <= 0) {
        return null;
      }

      const method: PaymentMethodType =
        explicitMethod ||
        state.activeMemberSession?.preferredSettlement ||
        'LOCKER_CASHIER';

      const paymentLabel =
        method === 'CARD_ON_FILE' && state.activeMemberSession
          ? formatMaskedCardLabel(state.activeMemberSession.cardOnFile)
          : method === 'MEMBER_ACCOUNT'
          ? 'Alpine Member Credit Ledger'
          : 'Locker Cashier Desk';

      const receipt: SettlementReceipt = {
        id: `RCP-${Math.floor(10000 + Math.random() * 89999)}`,
        lockerNumber: state.activeLockerNumber,
        memberCode: state.activeMemberSession?.memberCode || 'WALK-IN',
        memberName: state.activeMemberSession?.name || `Locker ${state.activeLockerNumber}`,
        method,
        paymentLabel,
        amountThb: folio.unsettledTotalThb,
        itemCount: folio.unsettledEntries.length,
        settledAt: new Date().toISOString(),
      };

      const bridgeEvt = alpineIntegrationBridge.createFolioSettlementPayload({
        lockerNumber: receipt.lockerNumber,
        memberCode: receipt.memberCode,
        method: receipt.paymentLabel,
        amountThb: receipt.amountThb,
        receiptId: receipt.id,
      });

      const unsettledIds = folio.unsettledEntries.map((e) => e.id);

      setState((prev) => ({
        ...prev,
        settledBillIds: Array.from(new Set([...prev.settledBillIds, ...unsettledIds])),
        settlementReceipts: [receipt, ...prev.settlementReceipts].slice(0, 20),
        activeMemberSession: prev.activeMemberSession
          ? {
              ...prev.activeMemberSession,
              availableCreditThb:
                method === 'MEMBER_ACCOUNT'
                  ? Math.max(0, prev.activeMemberSession.availableCreditThb - receipt.amountThb)
                  : prev.activeMemberSession.availableCreditThb,
            }
          : null,
        crmMembers: prev.activeMemberSession
          ? prev.crmMembers.map((m) =>
              m.memberCode === prev.activeMemberSession?.memberCode
                ? { ...m, totalSpendThb: m.totalSpendThb + receipt.amountThb }
                : m
            )
          : prev.crmMembers,
        bridgeEvents: [bridgeEvt, ...prev.bridgeEvents].slice(0, 30),
      }));

      return receipt;
    },
    [state.activeLockerNumber, state.lockerBills, state.settledBillIds, state.activeMemberSession]
  );

  return (
    <ClubSystemContext.Provider
      value={{
        lang: state.lang,
        setLang,
        kitchenOrders: state.kitchenOrders,
        marshalTickets: state.marshalTickets,
        caddies: state.caddies,
        crmMembers: state.crmMembers,
        fleetCarts: state.fleetCarts,
        lockerBills: state.lockerBills,
        bookings: state.bookings,
        scoresByHole: state.scoresByHole,
        heritageMode: state.heritageMode,
        setHeritageMode,
        toggleHeritageMode,
        assignedCaddieId: state.assignedCaddieId,
        setAssignedCaddieId,
        activeLockerNumber: state.activeLockerNumber,
        setActiveLockerNumber,
        activeCartNumber: state.activeCartNumber,
        setActiveCartNumber,
        isFleetSimulationActive,
        setIsFleetSimulationActive,
        bridgeEvents: state.bridgeEvents,
        recordBridgeEvent,
        updateScore,
        placeKitchenOrder,
        updateKitchenOrderStatus,
        createMarshalTicket,
        updateMarshalTicketStatus,
        sendCaddieTip,
        createBookingWithCrm,
        sendLineCouponToMember,
        weather: state.weather,
        setTimeOfDayMinutes,
        toggleFog,
        toggleRain,
        resetWeather,
        activeMemberSession: state.activeMemberSession,
        settledBillIds: state.settledBillIds,
        settlementReceipts: state.settlementReceipts,
        loginMember,
        logoutMember,
        updateMemberCard,
        updateMemberPaymentPreference,
        settleLockerFolio,
      }}
    >
      {children}
    </ClubSystemContext.Provider>
  );
};

export function useClubSystem(): ClubSystemContextValue {
  const ctx = useContext(ClubSystemContext);
  if (!ctx) {
    throw new Error('useClubSystem must be used inside ClubSystemProvider');
  }
  return ctx;
}
