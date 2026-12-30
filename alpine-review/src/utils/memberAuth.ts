import { CrmMemberProfile, LockerBillEntry, MemberTier } from '../data/alpineClubData';
import { LanguageCode } from './i18n';

export type CardBrand = 'VISA' | 'MASTERCARD' | 'JCB' | 'AMEX';

export type PaymentMethodType = 'CARD_ON_FILE' | 'MEMBER_ACCOUNT' | 'LOCKER_CASHIER';

export interface MemberCardOnFile {
  id: string;
  brand: CardBrand;
  cardTierName: string;
  last4: string;
  expiry: string;
  holderName: string;
}

export interface MemberCredentialRecord {
  memberCode: string;
  pin: string;
  defaultLocker: string;
  defaultCart: string;
  creditLimitThb: number;
  availableCreditThb: number;
  preferredSettlement: PaymentMethodType;
  cardOnFile: MemberCardOnFile;
}

export interface AuthenticatedMemberSession {
  memberId: string;
  memberCode: string;
  name: string;
  tier: MemberTier;
  handicap: number;
  phone: string;
  lockerNumber: string;
  cartNumber: string;
  preferredCaddieId: string;
  creditLimitThb: number;
  availableCreditThb: number;
  preferredSettlement: PaymentMethodType;
  cardOnFile: MemberCardOnFile;
  signedInAt: string;
}

export interface SettlementReceipt {
  id: string;
  lockerNumber: string;
  memberCode: string;
  memberName: string;
  method: PaymentMethodType;
  paymentLabel: string;
  amountThb: number;
  itemCount: number;
  settledAt: string;
}

export const MEMBER_CREDENTIAL_CATALOG: MemberCredentialRecord[] = [
  {
    memberCode: 'CORP-0042',
    pin: '2026',
    defaultLocker: 'A-108',
    defaultCart: 'CART-07',
    creditLimitThb: 250000,
    availableCreditThb: 218400,
    preferredSettlement: 'CARD_ON_FILE',
    cardOnFile: {
      id: 'card-corp-0042',
      brand: 'VISA',
      cardTierName: 'Visa Infinite Privilege',
      last4: '4821',
      expiry: '09/28',
      holderName: 'SOMCHAI VIRIYAPRAPAIKIT',
    },
  },
  {
    memberCode: 'LIFE-0118',
    pin: '1188',
    defaultLocker: 'A-104',
    defaultCart: 'CART-04',
    creditLimitThb: 400000,
    availableCreditThb: 382520,
    preferredSettlement: 'MEMBER_ACCOUNT',
    cardOnFile: {
      id: 'card-life-0118',
      brand: 'JCB',
      cardTierName: 'JCB Ultimate',
      last4: '3318',
      expiry: '11/29',
      holderName: 'KENJI TAKAHASHI',
    },
  },
  {
    memberCode: 'ANN-0531',
    pin: '5310',
    defaultLocker: 'B-219',
    defaultCart: 'CART-09',
    creditLimitThb: 150000,
    availableCreditThb: 134800,
    preferredSettlement: 'CARD_ON_FILE',
    cardOnFile: {
      id: 'card-ann-0531',
      brand: 'MASTERCARD',
      cardTierName: 'World Elite Mastercard',
      last4: '9014',
      expiry: '04/28',
      holderName: 'MIN-JUN PARK',
    },
  },
  {
    memberCode: 'CORP-0109',
    pin: '1090',
    defaultLocker: 'C-082',
    defaultCart: 'CART-07',
    creditLimitThb: 250000,
    availableCreditThb: 239500,
    preferredSettlement: 'CARD_ON_FILE',
    cardOnFile: {
      id: 'card-corp-0109',
      brand: 'VISA',
      cardTierName: 'Visa Signature',
      last4: '7742',
      expiry: '07/27',
      holderName: 'NARUMOL LAMSAM',
    },
  },
  {
    memberCode: 'VIS-8821',
    pin: '8821',
    defaultLocker: 'V-301',
    defaultCart: 'CART-11',
    creditLimitThb: 50000,
    availableCreditThb: 50000,
    preferredSettlement: 'CARD_ON_FILE',
    cardOnFile: {
      id: 'card-vis-8821',
      brand: 'AMEX',
      cardTierName: 'Amex Platinum',
      last4: '1008',
      expiry: '03/29',
      holderName: 'DAVID MERCER',
    },
  },
];

export type MemberAuthResult =
  | { ok: true; session: AuthenticatedMemberSession }
  | { ok: false; code: 'EMPTY_FIELDS' | 'NOT_FOUND' | 'INVALID_PIN'; message: string };

export function authenticateClubMember(
  identifierInput: string,
  pinInput: string,
  crmMembers: CrmMemberProfile[]
): MemberAuthResult {
  const cleanId = identifierInput.trim().toUpperCase();
  const cleanPin = pinInput.trim();

  if (!cleanId || !cleanPin) {
    return {
      ok: false,
      code: 'EMPTY_FIELDS',
      message: 'Please enter both Member ID (or Locker #) and 4-digit PIN.',
    };
  }

  // Match by Member Code or Default Locker Number
  const cred = MEMBER_CREDENTIAL_CATALOG.find(
    (c) => c.memberCode.toUpperCase() === cleanId || c.defaultLocker.toUpperCase() === cleanId
  );

  if (cred) {
    if (cred.pin !== cleanPin) {
      return {
        ok: false,
        code: 'INVALID_PIN',
        message: 'Incorrect PIN for this Alpine Member Pass.',
      };
    }

    const crmProfile = crmMembers.find(
      (m) => m.memberCode.toUpperCase() === cred.memberCode.toUpperCase()
    );

    return {
      ok: true,
      session: {
        memberId: crmProfile?.id || `mem-${cred.memberCode.toLowerCase()}`,
        memberCode: cred.memberCode,
        name: crmProfile?.name || cred.cardOnFile.holderName,
        tier: crmProfile?.tier || 'CORPORATE_ORDINARY',
        handicap: crmProfile?.handicap ?? 10.0,
        phone: crmProfile?.phone || '+66 2-577-3333',
        lockerNumber: cred.defaultLocker,
        cartNumber: cred.defaultCart,
        preferredCaddieId: crmProfile?.preferredCaddieId || 'cad-001',
        creditLimitThb: cred.creditLimitThb,
        availableCreditThb: cred.availableCreditThb,
        preferredSettlement: cred.preferredSettlement,
        cardOnFile: cred.cardOnFile,
        signedInAt: new Date().toISOString(),
      },
    };
  }

  // Support dynamically created CRM profiles via Tee-Time Booking (default PIN: 0000)
  const dynamicCrm = crmMembers.find((m) => m.memberCode.toUpperCase() === cleanId);
  if (!dynamicCrm) {
    return {
      ok: false,
      code: 'NOT_FOUND',
      message: 'Member ID or Bag Tag not recognized in Alpine Club registry.',
    };
  }

  if (cleanPin !== '0000') {
    return {
      ok: false,
      code: 'INVALID_PIN',
      message: 'Incorrect PIN. Newly booked passes default to PIN 0000.',
    };
  }

  return {
    ok: true,
    session: {
      memberId: dynamicCrm.id,
      memberCode: dynamicCrm.memberCode,
      name: dynamicCrm.name,
      tier: dynamicCrm.tier,
      handicap: dynamicCrm.handicap,
      phone: dynamicCrm.phone,
      lockerNumber: 'A-108',
      cartNumber: 'CART-07',
      preferredCaddieId: dynamicCrm.preferredCaddieId,
      creditLimitThb: 50000,
      availableCreditThb: 50000,
      preferredSettlement: 'CARD_ON_FILE',
      cardOnFile: {
        id: `card-${dynamicCrm.id}`,
        brand: 'VISA',
        cardTierName: 'Visa Platinum Pre-Auth',
        last4: '4242',
        expiry: '12/28',
        holderName: dynamicCrm.name.toUpperCase(),
      },
      signedInAt: new Date().toISOString(),
    },
  };
}

export function createMaskedCardOnFile(params: {
  brand: CardBrand;
  last4: string;
  expiry: string;
  holderName: string;
}): { ok: true; card: MemberCardOnFile } | { ok: false; message: string } {
  const digits = params.last4.replace(/\D/g, '').slice(-4);
  if (digits.length !== 4) {
    return { ok: false, message: 'Enter the last 4 digits of the card on file.' };
  }
  const expiryClean = params.expiry.trim();
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiryClean)) {
    return { ok: false, message: 'Use MM/YY format for card expiry (e.g. 09/28).' };
  }
  const holder = params.holderName.trim().toUpperCase() || 'ALPINE MEMBER';

  const tierLabelByBrand: Record<CardBrand, string> = {
    VISA: 'Visa Infinite',
    MASTERCARD: 'Mastercard World',
    JCB: 'JCB Platinum',
    AMEX: 'Amex Platinum',
  };

  return {
    ok: true,
    card: {
      id: `card-${Date.now()}`,
      brand: params.brand,
      cardTierName: tierLabelByBrand[params.brand],
      last4: digits,
      expiry: expiryClean,
      holderName: holder,
    },
  };
}

export function formatMaskedCardLabel(card: MemberCardOnFile): string {
  return `${card.cardTierName} •••• ${card.last4}`;
}

export interface LockerFolioSummary {
  lockerNumber: string;
  allEntries: LockerBillEntry[];
  unsettledEntries: LockerBillEntry[];
  settledEntries: LockerBillEntry[];
  unsettledTotalThb: number;
  settledTotalThb: number;
  grandTotalThb: number;
}

export function computeLockerFolioSummary(
  lockerNumber: string,
  lockerBills: LockerBillEntry[],
  settledBillIds: string[]
): LockerFolioSummary {
  const normalizedLocker = lockerNumber.trim().toLowerCase();
  const settledSet = new Set(settledBillIds);
  const allEntries = lockerBills.filter(
    (entry) => entry.lockerNumber.trim().toLowerCase() === normalizedLocker
  );
  const unsettledEntries = allEntries.filter((e) => !settledSet.has(e.id));
  const settledEntries = allEntries.filter((e) => settledSet.has(e.id));

  const unsettledTotalThb = unsettledEntries.reduce((sum, e) => sum + e.amountThb, 0);
  const settledTotalThb = settledEntries.reduce((sum, e) => sum + e.amountThb, 0);

  return {
    lockerNumber,
    allEntries,
    unsettledEntries,
    settledEntries,
    unsettledTotalThb,
    settledTotalThb,
    grandTotalThb: unsettledTotalThb + settledTotalThb,
  };
}

export function getMemberTierDisplay(tier: MemberTier, lang: LanguageCode): string {
  const map: Record<MemberTier, Record<LanguageCode, string>> = {
    CORPORATE_ORDINARY: {
      en: 'Corporate Member',
      th: 'สมาชิกนิติบุคคล',
      ja: '法人正会員',
      ko: '법인 정회원',
    },
    INDIVIDUAL_LIFETIME: {
      en: 'Lifetime Member',
      th: 'สมาชิกตลอดชีพ',
      ja: '終身会員',
      ko: '평생 회원',
    },
    ANNUAL: {
      en: 'Annual Member',
      th: 'สมาชิกรายปี',
      ja: '年次会員',
      ko: '연회원',
    },
    VISITOR: {
      en: 'Registered Guest',
      th: 'แขกผู้มาเยือน',
      ja: 'ビジター登録',
      ko: '방문 게스트',
    },
  };
  return map[tier]?.[lang] || map[tier]?.en || tier;
}
