import {
  KitchenOrder,
  MarshalDispatchTicket,
  CrmMemberProfile,
  FleetCartState,
  RevenueBreakdown,
  buildDailyCloseCsvString,
} from '../data/alpineClubData';

export interface BridgeDispatchEvent {
  id: string;
  channel: 'LINE_OA' | 'POS_RESTAURANT' | 'CART_GPS_TELEMETRY' | 'ACCOUNTING_CSV';
  endpoint: string;
  payload: Record<string, unknown>;
  dispatchedAt: string;
}

/**
 * Standardized integration bridge for Alpine Golf Club Bangkok's external systems:
 * - LINE Official Account (@alpinegolfclub)
 * - Clubhouse POS (The Chalet, Kaff & Koff, Turn-House Kiosks)
 * - On-Course Golf Cart GPS & Speed Geofencing Telemetry
 */
export const alpineIntegrationBridge = {
  createLineOaCouponPayload(member: CrmMemberProfile, couponTitle: string): BridgeDispatchEvent {
    return {
      id: `BRG-LINE-${Date.now()}`,
      channel: 'LINE_OA',
      endpoint: 'https://api.line.me/v2/bot/message/push',
      dispatchedAt: new Date().toISOString(),
      payload: {
        oaHandle: '@alpinegolfclub',
        to: member.lineUserId,
        memberCode: member.memberCode,
        tier: member.tier,
        messages: [
          {
            type: 'flex',
            altText: `Alpine Golf Club VIP Privilege: ${couponTitle}`,
            contents: {
              club: 'Alpine Golf Club Bangkok',
              recipient: member.name,
              couponTitle,
              validVenue: 'The Chalet / Kaff & Koff / Pro Shop',
            },
          },
        ],
      },
    };
  },

  createPosOrderPayload(order: KitchenOrder): BridgeDispatchEvent {
    return {
      id: `BRG-POS-${Date.now()}`,
      channel: 'POS_RESTAURANT',
      endpoint: `/pos/v1/kitchens/${order.kitchenTarget.toLowerCase()}/tickets`,
      dispatchedAt: new Date().toISOString(),
      payload: {
        orderId: order.id,
        venue: order.kitchenTarget,
        deliveryMode: order.deliveryMode,
        lockerFolio: order.lockerNumber,
        cartNumber: order.cartNumber,
        caddieId: order.caddieId,
        currency: 'THB',
        totalAmount: order.totalThb,
        lineItems: order.items.map((i) => ({
          sku: i.menuItemId,
          name: i.name,
          qty: i.quantity,
          unitPrice: i.unitPriceThb,
        })),
      },
    };
  },

  createMarshalTelemetryPayload(ticket: MarshalDispatchTicket, cart?: FleetCartState): BridgeDispatchEvent {
    return {
      id: `BRG-GPS-${Date.now()}`,
      channel: 'CART_GPS_TELEMETRY',
      endpoint: '/fleet/v1/marshal/dispatch',
      dispatchedAt: new Date().toISOString(),
      payload: {
        ticketId: ticket.id,
        cartNumber: ticket.cartNumber,
        holeNumber: ticket.holeNumber,
        issueType: ticket.issueType,
        priority: ticket.priority,
        geofenceSpeedLimitKmh: cart?.geofenceLocked ? 10 : 22,
        coordinates: cart ? { lat: cart.lat, lng: cart.lng } : null,
      },
    };
  },

  downloadDailyCloseCsv(breakdown: RevenueBreakdown): BridgeDispatchEvent {
    const dateIso = new Date().toISOString().slice(0, 10);
    const csv = buildDailyCloseCsvString(breakdown, dateIso);

    if (typeof window !== 'undefined' && typeof document !== 'undefined') {
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `alpine-daily-close-${dateIso}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }

    return {
      id: `BRG-CSV-${Date.now()}`,
      channel: 'ACCOUNTING_CSV',
      endpoint: 'local://download/csv',
      dispatchedAt: new Date().toISOString(),
      payload: {
        fileName: `alpine-daily-close-${dateIso}.csv`,
        totalDailyThb: breakdown.totalDailyThb,
      },
    };
  },

  createFolioSettlementPayload(params: {
    lockerNumber: string;
    memberCode: string;
    method: string;
    amountThb: number;
    receiptId: string;
  }): BridgeDispatchEvent {
    return {
      id: `BRG-STL-${Date.now()}`,
      channel: 'POS_RESTAURANT',
      endpoint: '/pos/v1/cashier/folio-settlement',
      dispatchedAt: new Date().toISOString(),
      payload: {
        receiptId: params.receiptId,
        lockerNumber: params.lockerNumber,
        memberCode: params.memberCode,
        paymentMethod: params.method,
        settledAmountThb: params.amountThb,
        currency: 'THB',
      },
    };
  },
};
