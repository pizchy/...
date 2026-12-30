import { LatLngLiteral } from '../types/golf';
import { GOLF_HOLES } from '../data/holes';

export const ALPINE_CLUB_FACTS = {
  name: 'Alpine Golf Club Bangkok',
  address: '99 Moo 9, Bangkhan-Sathanee Witthayu Rd., Khlong Ha, Khlong Luang, Pathum Thani 12120',
  architect: 'Ronald M. Garl',
  holes: 18,
  par: 72,
  totalYards: 7100,
  hours: 'Tue–Sun 06:00–20:00 (Closed Mondays except Public Holidays)',
  policies: {
    minPlayers: 2,
    soloAllowed: false,
    walkingSpectatorsAllowed: false,
    caddieMandatory: true,
    cartMandatory: true,
  },
  pricingThb: {
    visitorWeekdayMin: 4600,
    visitorWeekdayMax: 5400,
    visitorWeekendMin: 6000,
    visitorWeekendMax: 7400,
    membersGuestWeekday: 2300,
    membersGuestWeekendMorning: 4000, // 06:30 - 09:00
    membersGuestWeekendLate: 3600, // 11:30+
    cartPerGolfer: 800,
    caddieFeePerGolfer: 400,
    recommendedTipMin: 400,
    recommendedTipMax: 500,
    clubRentalStandard: 1500,
    clubRentalTour: 2000,
  },
  venues: {
    chalet: {
      name: 'The Chalet Restaurant',
      capacity: 100,
      hours: '10:00 – 20:00',
      cuisine: 'Thai, Chinese, Japanese & European',
    },
    kaffKoff: {
      name: 'Kaff & Koff',
      capacity: 44,
      seatingDetail: '11 Indoor Tables + 5 Outdoor + Bar Counter',
      hours: '06:00 – 19:00',
    },
    kiosks: [
      { id: 'KIOSK_5', hole: 5, name: 'Hole 5 Refreshment Kiosk' },
      { id: 'KIOSK_9', hole: 9, name: 'Hole 9 Turn-House Kiosk' },
      { id: 'KIOSK_14', hole: 14, name: 'Hole 14 Refreshment Kiosk' },
    ],
  },
} as const;

export type KitchenTarget = 'THE_CHALET' | 'KAFF_KOFF' | 'KIOSK_9' | 'KIOSK_14';
export type DeliveryMode = 'TURN_HOUSE' | 'POST_ROUND_TABLE';
export type OrderStatus = 'PENDING' | 'COOKING' | 'READY' | 'DELIVERED';
export type MarshalIssueType = 'SLOW_PLAY' | 'CART_ISSUE' | 'ICE_TOWEL' | 'MEDICAL';
export type MarshalTicketStatus = 'OPEN' | 'IN_PROGRESS' | 'RESOLVED';
export type CaddieLanguage = 'TH' | 'EN' | 'JA' | 'KO';
export type CaddieSpecialty = 'GREEN_READING' | 'COURSE_STRATEGY' | 'VIP_HOSPITALITY';
export type MemberTier = 'CORPORATE_ORDINARY' | 'INDIVIDUAL_LIFETIME' | 'ANNUAL' | 'VISITOR';
export type BookingRateType = 'VISITOR' | 'MEMBERS_GUEST';
export type DynamicPricingTier = 'PEAK' | 'STANDARD' | 'AI_OFF_PEAK';

export interface OrderItem {
  menuItemId: string;
  name: string;
  nameTh: string;
  unitPriceThb: number;
  quantity: number;
}

export interface KitchenOrder {
  id: string;
  lockerNumber: string;
  cartNumber: string;
  caddieId: string;
  golferName: string;
  kitchenTarget: KitchenTarget;
  deliveryMode: DeliveryMode;
  items: OrderItem[];
  totalThb: number;
  status: OrderStatus;
  etaMinutes: number;
  createdAt: string;
}

export interface MarshalDispatchTicket {
  id: string;
  cartNumber: string;
  holeNumber: number;
  issueType: MarshalIssueType;
  priority: 'NORMAL' | 'URGENT';
  status: MarshalTicketStatus;
  timestamp: string;
  notes?: string;
}

export interface CaddieProfile {
  id: string;
  code: string;
  name: string;
  experienceYears: number;
  languages: CaddieLanguage[];
  specialty: CaddieSpecialty;
  rating: number;
  status: 'AVAILABLE' | 'ON_COURSE';
}

export interface CrmMemberProfile {
  id: string;
  memberCode: string;
  name: string;
  tier: MemberTier;
  phone: string;
  lineUserId: string;
  handicap: number;
  roundsPlayed: number;
  totalSpendThb: number;
  preferredCaddieId: string;
  lastVisit: string;
  couponsSent?: number;
}

export interface FleetCartState {
  cartNumber: string;
  holeNumber: number;
  groupName: string;
  caddieId: string;
  elapsedMinutes: number;
  targetMinutes: number;
  speedKmh: number;
  geofenceLocked: boolean;
  zoneLabel: string;
  lat: number;
  lng: number;
  status: 'ON_PACE' | 'WATCH' | 'SLOW_PLAY';
}

export interface LockerBillEntry {
  id: string;
  lockerNumber: string;
  category: 'F&B' | 'CADDIE_TIP' | 'GREEN_FEE';
  description: string;
  amountThb: number;
  createdAt: string;
}

export interface TeeTimeBookingRecord {
  id: string;
  refCode: string;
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
  createdAt: string;
}

export interface MenuCatalogItem {
  id: string;
  venueGroup: 'EXPRESS' | 'CHALET';
  defaultKitchen: KitchenTarget;
  name: string;
  nameTh: string;
  nameJa: string;
  nameKo: string;
  priceThb: number;
  prepMinutes: number;
  category: string;
}

export const ALPINE_MENU_ITEMS: MenuCatalogItem[] = [
  // Express: Kaff & Koff / Kiosks 9 & 14
  {
    id: 'menu-uji-matcha',
    venueGroup: 'EXPRESS',
    defaultKitchen: 'KAFF_KOFF',
    name: 'Iced Uji Matcha Latte',
    nameTh: 'มัทฉะอูจิเย็น',
    nameJa: 'アイス宇治抹茶ラテ',
    nameKo: '아이스 우지 말차 라떼',
    priceThb: 160,
    prepMinutes: 5,
    category: 'Beverage',
  },
  {
    id: 'menu-cold-brew',
    venueGroup: 'EXPRESS',
    defaultKitchen: 'KAFF_KOFF',
    name: 'Alpine Signature Cold Brew',
    nameTh: 'อัลไพน์โคลด์บรูว์',
    nameJa: 'アルパイン・コールドブリュー',
    nameKo: '알파인 시그니처 콜드브루',
    priceThb: 150,
    prepMinutes: 4,
    category: 'Coffee',
  },
  {
    id: 'menu-club-sandwich',
    venueGroup: 'EXPRESS',
    defaultKitchen: 'KAFF_KOFF',
    name: 'Alpine Club Sandwich',
    nameTh: 'คลับแซนด์วิชอัลไพน์',
    nameJa: 'アルパイン・クラブサンド',
    nameKo: '알파인 클럽 샌드위치',
    priceThb: 280,
    prepMinutes: 10,
    category: 'Quick Bite',
  },
  {
    id: 'menu-electrolyte-towel',
    venueGroup: 'EXPRESS',
    defaultKitchen: 'KIOSK_9',
    name: 'Electrolyte & Fresh Towel Set',
    nameTh: 'ชุดเกลือแร่และผ้าเย็น',
    nameJa: 'スポーツドリンク＆冷おしぼりセット',
    nameKo: '이온음료 & 냉타월 세트',
    priceThb: 120,
    prepMinutes: 3,
    category: 'Refreshment',
  },
  {
    id: 'menu-young-coconut',
    venueGroup: 'EXPRESS',
    defaultKitchen: 'KIOSK_14',
    name: 'Chilled Fresh Young Coconut',
    nameTh: 'มะพร้าวน้ำหอมแช่เย็น',
    nameJa: '冷やしヤングココナッツ',
    nameKo: '시원한 생 코코넛',
    priceThb: 140,
    prepMinutes: 3,
    category: 'Refreshment',
  },
  // The Chalet Restaurant (Main Dining)
  {
    id: 'menu-wagyu-ramen',
    venueGroup: 'CHALET',
    defaultKitchen: 'THE_CHALET',
    name: 'Wagyu Beef Ramen',
    nameTh: 'ราเมนเนื้อวากิว',
    nameJa: '和牛ラーメン',
    nameKo: '와규 비프 라멘',
    priceThb: 480,
    prepMinutes: 14,
    category: 'Japanese',
  },
  {
    id: 'menu-kurobuta-chop',
    venueGroup: 'CHALET',
    defaultKitchen: 'THE_CHALET',
    name: 'Kurobuta Pork Chop',
    nameTh: 'พอร์คชอปหมูดำคุโรบูตะ',
    nameJa: '黒豚ポークチョップ',
    nameKo: '쿠로부타 폭찹',
    priceThb: 590,
    prepMinutes: 18,
    category: 'European',
  },
  {
    id: 'menu-salmon-sashimi',
    venueGroup: 'CHALET',
    defaultKitchen: 'THE_CHALET',
    name: 'Norwegian Salmon Sashimi Set',
    nameTh: 'ชุดซาชิมิแซลมอนนอร์เวย์',
    nameJa: 'サーモン刺身セット',
    nameKo: '연어 사시미 세트',
    priceThb: 520,
    prepMinutes: 12,
    category: 'Japanese',
  },
  {
    id: 'menu-crab-fried-rice',
    venueGroup: 'CHALET',
    defaultKitchen: 'THE_CHALET',
    name: 'Alpine Crab Fried Rice',
    nameTh: 'ข้าวผัดปูอัลไพน์',
    nameJa: 'アルパイン特製カニチャーハン',
    nameKo: '알파인 게살 볶음밥',
    priceThb: 380,
    prepMinutes: 12,
    category: 'Thai Signature',
  },
  {
    id: 'menu-mango-sticky-rice',
    venueGroup: 'CHALET',
    defaultKitchen: 'THE_CHALET',
    name: 'Golden Mango Sticky Rice',
    nameTh: 'ข้าวเหนียวมะม่วงน้ำดอกไม้',
    nameJa: 'マンゴースティッキーライス',
    nameKo: '망고 스티키 라이스',
    priceThb: 240,
    prepMinutes: 8,
    category: 'Dessert',
  },
];

export const INITIAL_CADDIES: CaddieProfile[] = [
  {
    id: 'cad-001',
    code: 'ALP-108',
    name: 'Somying "Ning" Chaiyaporn',
    experienceYears: 11,
    languages: ['TH', 'EN', 'JA'],
    specialty: 'GREEN_READING',
    rating: 4.95,
    status: 'AVAILABLE',
  },
  {
    id: 'cad-002',
    code: 'ALP-214',
    name: 'Kannika "Ploy" Wattana',
    experienceYears: 9,
    languages: ['TH', 'EN', 'KO'],
    specialty: 'COURSE_STRATEGY',
    rating: 4.92,
    status: 'AVAILABLE',
  },
  {
    id: 'cad-003',
    code: 'ALP-052',
    name: 'Jiraporn "May" Srisai',
    experienceYears: 14,
    languages: ['TH', 'EN', 'JA', 'KO'],
    specialty: 'VIP_HOSPITALITY',
    rating: 4.98,
    status: 'ON_COURSE',
  },
  {
    id: 'cad-004',
    code: 'ALP-177',
    name: 'Nattapong "Earth" Boonmee',
    experienceYears: 8,
    languages: ['TH', 'EN'],
    specialty: 'COURSE_STRATEGY',
    rating: 4.88,
    status: 'AVAILABLE',
  },
  {
    id: 'cad-005',
    code: 'ALP-309',
    name: 'Pimchanok "Fah" Sukhum',
    experienceYears: 10,
    languages: ['TH', 'EN', 'JA'],
    specialty: 'GREEN_READING',
    rating: 4.91,
    status: 'AVAILABLE',
  },
  {
    id: 'cad-006',
    code: 'ALP-412',
    name: 'Suwanna "Bow" Rattanapong',
    experienceYears: 7,
    languages: ['TH', 'EN', 'KO'],
    specialty: 'VIP_HOSPITALITY',
    rating: 4.86,
    status: 'ON_COURSE',
  },
  {
    id: 'cad-007',
    code: 'ALP-195',
    name: 'Waraporn "Aom" Charoen',
    experienceYears: 12,
    languages: ['TH', 'EN'],
    specialty: 'GREEN_READING',
    rating: 4.94,
    status: 'AVAILABLE',
  },
  {
    id: 'cad-008',
    code: 'ALP-268',
    name: 'Thanyaporn "Mint" Kiatisak',
    experienceYears: 6,
    languages: ['TH', 'EN', 'KO'],
    specialty: 'COURSE_STRATEGY',
    rating: 4.84,
    status: 'AVAILABLE',
  },
];

export const INITIAL_CRM_MEMBERS: CrmMemberProfile[] = [
  {
    id: 'crm-1',
    memberCode: 'CORP-0042',
    name: 'Somchai Viriyaprapaikit',
    tier: 'CORPORATE_ORDINARY',
    phone: '+66 81-824-9011',
    lineUserId: 'U_alpine_somchai88',
    handicap: 8.4,
    roundsPlayed: 64,
    totalSpendThb: 486200,
    preferredCaddieId: 'cad-001',
    lastVisit: '2026-12-19',
    couponsSent: 1,
  },
  {
    id: 'crm-2',
    memberCode: 'LIFE-0118',
    name: 'Kenji Takahashi',
    tier: 'INDIVIDUAL_LIFETIME',
    phone: '+66 89-410-2204',
    lineUserId: 'U_alpine_kenji_jp',
    handicap: 11.2,
    roundsPlayed: 92,
    totalSpendThb: 618400,
    preferredCaddieId: 'cad-003',
    lastVisit: '2026-12-21',
    couponsSent: 2,
  },
  {
    id: 'crm-3',
    memberCode: 'ANN-0531',
    name: 'Min-Jun Park',
    tier: 'ANNUAL',
    phone: '+66 92-773-1140',
    lineUserId: 'U_alpine_park_kr',
    handicap: 14.0,
    roundsPlayed: 31,
    totalSpendThb: 194500,
    preferredCaddieId: 'cad-002',
    lastVisit: '2026-12-20',
    couponsSent: 0,
  },
  {
    id: 'crm-4',
    memberCode: 'CORP-0109',
    name: 'Narumol Lamsam',
    tier: 'CORPORATE_ORDINARY',
    phone: '+66 81-990-3412',
    lineUserId: 'U_alpine_narumol',
    handicap: 16.5,
    roundsPlayed: 47,
    totalSpendThb: 312800,
    preferredCaddieId: 'cad-005',
    lastVisit: '2026-12-17',
    couponsSent: 1,
  },
  {
    id: 'crm-5',
    memberCode: 'VIS-8821',
    name: 'David Mercer',
    tier: 'VISITOR',
    phone: '+44 7700-900412',
    lineUserId: 'U_alpine_dmercer',
    handicap: 6.1,
    roundsPlayed: 4,
    totalSpendThb: 38400,
    preferredCaddieId: 'cad-004',
    lastVisit: '2026-12-15',
    couponsSent: 0,
  },
];

export const INITIAL_KITCHEN_ORDERS: KitchenOrder[] = [
  {
    id: 'ORD-9012',
    lockerNumber: 'A-104',
    cartNumber: 'CART-04',
    caddieId: 'cad-003',
    golferName: 'Kenji Takahashi',
    kitchenTarget: 'THE_CHALET',
    deliveryMode: 'POST_ROUND_TABLE',
    items: [
      { menuItemId: 'menu-wagyu-ramen', name: 'Wagyu Beef Ramen', nameTh: 'ราเมนเนื้อวากิว', unitPriceThb: 480, quantity: 2 },
      { menuItemId: 'menu-salmon-sashimi', name: 'Norwegian Salmon Sashimi Set', nameTh: 'ชุดซาชิมิแซลมอนนอร์เวย์', unitPriceThb: 520, quantity: 1 },
    ],
    totalThb: 1480,
    status: 'COOKING',
    etaMinutes: 14,
    createdAt: '2026-12-23T09:15:00Z',
  },
  {
    id: 'ORD-9013',
    lockerNumber: 'B-219',
    cartNumber: 'CART-11',
    caddieId: 'cad-006',
    golferName: 'Min-Jun Park',
    kitchenTarget: 'KAFF_KOFF',
    deliveryMode: 'TURN_HOUSE',
    items: [
      { menuItemId: 'menu-uji-matcha', name: 'Iced Uji Matcha Latte', nameTh: 'มัทฉะอูจิเย็น', unitPriceThb: 160, quantity: 2 },
      { menuItemId: 'menu-club-sandwich', name: 'Alpine Club Sandwich', nameTh: 'คลับแซนด์วิชอัลไพน์', unitPriceThb: 280, quantity: 1 },
    ],
    totalThb: 600,
    status: 'PENDING',
    etaMinutes: 8,
    createdAt: '2026-12-23T09:28:00Z',
  },
  {
    id: 'ORD-9014',
    lockerNumber: 'C-082',
    cartNumber: 'CART-16',
    caddieId: 'cad-001',
    golferName: 'Somchai Flight',
    kitchenTarget: 'KIOSK_14',
    deliveryMode: 'TURN_HOUSE',
    items: [
      { menuItemId: 'menu-electrolyte-towel', name: 'Electrolyte & Fresh Towel Set', nameTh: 'ชุดเกลือแร่และผ้าเย็น', unitPriceThb: 120, quantity: 4 },
    ],
    totalThb: 480,
    status: 'READY',
    etaMinutes: 2,
    createdAt: '2026-12-23T09:32:00Z',
  },
];

export const INITIAL_MARSHAL_TICKETS: MarshalDispatchTicket[] = [
  {
    id: 'MRS-401',
    cartNumber: 'CART-09',
    holeNumber: 7,
    issueType: 'SLOW_PLAY',
    priority: 'NORMAL',
    status: 'OPEN',
    timestamp: '09:24',
    notes: 'Flight ahead 18 mins behind pace benchmark on Par-5 #7',
  },
  {
    id: 'MRS-402',
    cartNumber: 'CART-14',
    holeNumber: 12,
    issueType: 'ICE_TOWEL',
    priority: 'NORMAL',
    status: 'IN_PROGRESS',
    timestamp: '09:30',
    notes: 'Requested 4 chilled towels & ice cooler refill at Hole 12 tee',
  },
];

export function createInitialFleetCarts(): FleetCartState[] {
  const specs = [
    { cartNumber: 'CART-02', holeNumber: 2, groupName: 'K. Viriyaprapaikit (4P)', caddieId: 'cad-001', elapsed: 32, target: 28, speed: 14, locked: false, zone: 'Fairway Corridor' },
    { cartNumber: 'CART-04', holeNumber: 5, groupName: 'T. Takahashi Flight (4P)', caddieId: 'cad-003', elapsed: 76, target: 70, speed: 9, locked: true, zone: 'Hole 5 Lake Slope (10 km/h Lock)' },
    { cartNumber: 'CART-07', holeNumber: 7, groupName: 'S. Lamsam Group (3P)', caddieId: 'cad-005', elapsed: 118, target: 98, speed: 12, locked: false, zone: 'Dogleg Approach' },
    { cartNumber: 'CART-09', holeNumber: 9, groupName: 'M. Park Foursome (4P)', caddieId: 'cad-002', elapsed: 268, target: 255, speed: 8, locked: true, zone: 'Hole 9 Green Apron (10 km/h Lock)' },
    { cartNumber: 'CART-11', holeNumber: 12, groupName: 'D. Mercer Visitor (2P)', caddieId: 'cad-004', elapsed: 175, target: 170, speed: 16, locked: false, zone: 'Island Par-3 Tee' },
    { cartNumber: 'CART-14', holeNumber: 15, groupName: 'C. Boonrawd Corp (4P)', caddieId: 'cad-006', elapsed: 224, target: 215, speed: 15, locked: false, zone: 'Back-9 Ridge' },
    { cartNumber: 'CART-16', holeNumber: 18, groupName: 'P. Sukhum Flight (4P)', caddieId: 'cad-007', elapsed: 261, target: 255, speed: 9, locked: true, zone: '18th Peninsula Mound (10 km/h Lock)' },
  ];

  return specs.map((s) => {
    const hole = GOLF_HOLES[s.holeNumber - 1] || GOLF_HOLES[0];
    const paceStatus: FleetCartState['status'] =
      s.elapsed > 255 ? 'SLOW_PLAY' : s.elapsed > s.target + 10 ? 'WATCH' : 'ON_PACE';
    return {
      cartNumber: s.cartNumber,
      holeNumber: s.holeNumber,
      groupName: s.groupName,
      caddieId: s.caddieId,
      elapsedMinutes: s.elapsed,
      targetMinutes: s.target,
      speedKmh: s.speed,
      geofenceLocked: s.locked,
      zoneLabel: s.zone,
      lat: hole.defaultCenter.lat,
      lng: hole.defaultCenter.lng,
      status: paceStatus,
    };
  });
}

export interface ChampionshipHeritageTip {
  holeNumber: number;
  proPlayer: string;
  tournament: string;
  year: number;
  recommendedClub: string;
  targetDescription: string;
  winningExecution: string;
  targetPoint: LatLngLiteral;
}

export function getHeritageTipForHole(holeNumber: number): ChampionshipHeritageTip {
  const hole = GOLF_HOLES.find((h) => h.holeNumber === holeNumber) || GOLF_HOLES[0];
  const waypoint = hole.fairwayWaypoints?.[0]?.position || hole.pinPosition;

  const customTips: Record<number, Partial<ChampionshipHeritageTip>> = {
    1: {
      proPlayer: 'Tiger Woods',
      year: 2000,
      recommendedClub: '3-Wood + 56° Sand Wedge',
      targetDescription: 'Center-left fairway plateau short of the 255-yard bunker pinch',
      winningExecution: 'Tiger throttled back with a 3-wood off #1 tee to leave an exact 105-yard wedge spin window into the elevated opening green.',
    },
    3: {
      proPlayer: 'Tiger Woods',
      year: 2000,
      recommendedClub: '6-Iron Knockdown',
      targetDescription: '15 feet right of the left water-edge pin',
      winningExecution: 'Held a piercing 6-iron into the prevailing breeze, letting the right-to-left green contour feed the ball toward the flag.',
    },
    7: {
      proPlayer: 'Vijay Singh',
      year: 2000,
      recommendedClub: 'Driver + 4-Iron',
      targetDescription: 'Right-center dogleg apex carrying 270 yards over the corner trap',
      winningExecution: 'Aggressive tee line unlocks an eagle look over the guarding lake on Alpine’s signature Par-5.',
    },
    12: {
      proPlayer: 'Miguel Ángel Jiménez',
      year: 2004,
      recommendedClub: '7-Iron Controlled Fade',
      targetDescription: 'Heart of the island peninsula green',
      winningExecution: 'Played for the safe fat section of the water-ringed Par-3 green, taking double-bogey out of play en route to victory.',
    },
    18: {
      proPlayer: 'Tiger Woods',
      year: 2000,
      recommendedClub: '3-Wood + 7-Iron',
      targetDescription: 'Fairway landing shelf at 260 yds short of the 18th lake edge',
      winningExecution: 'During the 2000 Johnnie Walker Classic, Tiger favored position over brute driver distance off #18 tee, setting up a controlled mid-iron over water to seal -25.',
    },
  };

  const c = customTips[hole.holeNumber];
  return {
    holeNumber: hole.holeNumber,
    proPlayer: c?.proPlayer || (hole.holeNumber % 2 === 0 ? 'Miguel Ángel Jiménez' : 'Tiger Woods'),
    tournament: 'Johnnie Walker Classic (Alpine GC)',
    year: c?.year || (hole.holeNumber % 2 === 0 ? 2004 : 2000),
    recommendedClub:
      c?.recommendedClub ||
      (hole.par === 3
        ? 'Mid-Iron to Green Center'
        : hole.par === 5
        ? '3-Wood / Driver + Tactical Layup'
        : '3-Wood + Scoring Wedge'),
    targetDescription:
      c?.targetDescription ||
      hole.fairwayWaypoints?.[0]?.notes ||
      'Center-fairway landing corridor avoiding Ron Garl water & bunker flanks',
    winningExecution:
      c?.winningExecution ||
      `Championship line prioritizes ${hole.fairwayWaypoints?.[0]?.recommendedClub || 'controlled placement'} to hold the fast sculpted putting surface.`,
    targetPoint: hole.par === 3 ? hole.pinPosition : waypoint,
  };
}

export interface AlpineBookingQuote {
  players: number;
  isWeekend: boolean;
  rateType: BookingRateType;
  pricingTier: DynamicPricingTier;
  baseGreenFeePerPlayer: number;
  effectiveGreenFeePerPlayer: number;
  discountPercent: number;
  caddieFeePerPlayer: number;
  cartFeePerPlayer: number;
  rentalFeePerPlayer: number;
  greenFeesTotal: number;
  caddieTotal: number;
  cartTotal: number;
  rentalTotal: number;
  totalThb: number;
  isPolicyValid: boolean;
  policyWarning?: string;
}

export const ALPINE_TEE_SLOTS: {
  time: string;
  hour24: number;
  pricingTier: DynamicPricingTier;
  discountPct: number;
}[] = [
  { time: '06:30 AM', hour24: 6.5, pricingTier: 'PEAK', discountPct: 0 },
  { time: '07:10 AM', hour24: 7.16, pricingTier: 'PEAK', discountPct: 0 },
  { time: '08:00 AM', hour24: 8.0, pricingTier: 'PEAK', discountPct: 0 },
  { time: '09:30 AM', hour24: 9.5, pricingTier: 'STANDARD', discountPct: 0 },
  { time: '11:30 AM', hour24: 11.5, pricingTier: 'AI_OFF_PEAK', discountPct: 17 },
  { time: '12:40 PM', hour24: 12.67, pricingTier: 'AI_OFF_PEAK', discountPct: 20 },
];

/**
 * Checks whether a calendar day index (1..28 where day 1 = Monday) is Monday (Closed).
 */
export function isAlpineMondayClosed(dayOfMonth: number): boolean {
  return (dayOfMonth - 1) % 7 === 0;
}

export function isAlpineWeekendDay(dayOfMonth: number): boolean {
  const dow = (dayOfMonth - 1) % 7; // 0=Mon, 5=Sat, 6=Sun
  return dow === 5 || dow === 6;
}

export function calculateAlpineBookingQuote(params: {
  players: number;
  dayOfMonth: number;
  slotTime: string;
  rateType: BookingRateType;
  clubRental: 'NONE' | 'STANDARD' | 'TOUR';
}): AlpineBookingQuote {
  const players = Math.max(1, Math.min(4, Math.round(params.players)));
  const isClosedMonday = isAlpineMondayClosed(params.dayOfMonth);
  const isWeekend = isAlpineWeekendDay(params.dayOfMonth);
  const slotMeta = ALPINE_TEE_SLOTS.find((s) => s.time === params.slotTime) || ALPINE_TEE_SLOTS[1];

  let baseGreenFee = 5000;
  let effectiveGreenFee = 5000;
  let discountPercent = 0;

  if (params.rateType === 'MEMBERS_GUEST') {
    if (!isWeekend) {
      baseGreenFee = 2300;
      effectiveGreenFee = 2300;
    } else if (slotMeta.hour24 < 11.5) {
      baseGreenFee = 4000;
      effectiveGreenFee = 4000;
    } else {
      baseGreenFee = 3600;
      effectiveGreenFee = 3600;
    }
  } else {
    // Visitor / Tourist official Alpine bands:
    // Weekday 4,600 - 5,400 | Weekend 6,000 - 7,400
    if (!isWeekend) {
      if (slotMeta.pricingTier === 'PEAK') {
        baseGreenFee = 5400;
        effectiveGreenFee = 5400;
      } else if (slotMeta.pricingTier === 'STANDARD') {
        baseGreenFee = 5000;
        effectiveGreenFee = 5000;
      } else {
        baseGreenFee = 5400;
        discountPercent = slotMeta.discountPct;
        effectiveGreenFee = 4600; // AI Smart Off-Peak floor in real 4,600–5,400 band
      }
    } else {
      if (slotMeta.pricingTier === 'PEAK') {
        baseGreenFee = 7400;
        effectiveGreenFee = 7400;
      } else if (slotMeta.pricingTier === 'STANDARD') {
        baseGreenFee = 6800;
        effectiveGreenFee = 6800;
      } else {
        baseGreenFee = 7400;
        discountPercent = slotMeta.discountPct;
        effectiveGreenFee = 6000; // AI Smart Off-Peak floor in real 6,000–7,400 band
      }
    }
  }

  const caddieFeePerPlayer = ALPINE_CLUB_FACTS.pricingThb.caddieFeePerGolfer; // 400
  const cartFeePerPlayer = ALPINE_CLUB_FACTS.pricingThb.cartPerGolfer; // 800
  const rentalFeePerPlayer =
    params.clubRental === 'TOUR'
      ? ALPINE_CLUB_FACTS.pricingThb.clubRentalTour
      : params.clubRental === 'STANDARD'
      ? ALPINE_CLUB_FACTS.pricingThb.clubRentalStandard
      : 0;

  const greenFeesTotal = effectiveGreenFee * players;
  const caddieTotal = caddieFeePerPlayer * players;
  const cartTotal = cartFeePerPlayer * players;
  const rentalTotal = rentalFeePerPlayer * players;

  let isPolicyValid = true;
  let policyWarning: string | undefined;

  if (isClosedMonday) {
    isPolicyValid = false;
    policyWarning = 'Closed on Mondays — Course Maintenance (Except Public Holidays).';
  } else if (players < 2) {
    isPolicyValid = false;
    policyWarning =
      'Minimum 2 golfers required. Alpine Golf Club does not permit solo bookings or walking spectators.';
  }

  return {
    players,
    isWeekend,
    rateType: params.rateType,
    pricingTier: slotMeta.pricingTier,
    baseGreenFeePerPlayer: baseGreenFee,
    effectiveGreenFeePerPlayer: effectiveGreenFee,
    discountPercent,
    caddieFeePerPlayer,
    cartFeePerPlayer,
    rentalFeePerPlayer,
    greenFeesTotal,
    caddieTotal,
    cartTotal,
    rentalTotal,
    totalThb: greenFeesTotal + caddieTotal + cartTotal + rentalTotal,
    isPolicyValid,
    policyWarning,
  };
}

export interface RevenueBreakdown {
  greenFeesThb: number;
  cartFeesThb: number;
  caddieFeesThb: number;
  chaletFbThb: number;
  kaffKoffKioskFbThb: number;
  digitalTipsThb: number;
  totalDailyThb: number;
  totalBookingsCount: number;
  hourlyUtilization: { hour: string; utilizationPct: number; flights: number }[];
}

export function computeExecutiveRevenue(params: {
  bookings: TeeTimeBookingRecord[];
  orders: KitchenOrder[];
  lockerBills: LockerBillEntry[];
  aiYieldBoostPct: number;
}): RevenueBreakdown {
  // Base morning tee sheet baseline (38 active flights before live additions)
  const baseGreenFees = 412000;
  const baseCartFees = 68800;
  const baseCaddieFees = 34400;

  let bookingGreen = 0;
  let bookingCart = 0;
  let bookingCaddie = 0;

  for (const b of params.bookings) {
    const cartPart = b.players * ALPINE_CLUB_FACTS.pricingThb.cartPerGolfer;
    const caddiePart = b.players * ALPINE_CLUB_FACTS.pricingThb.caddieFeePerGolfer;
    bookingCart += cartPart;
    bookingCaddie += caddiePart;
    bookingGreen += Math.max(0, b.totalThb - cartPart - caddiePart);
  }

  let chaletFb = 48600;
  let kaffFb = 21400;
  for (const o of params.orders) {
    if (o.kitchenTarget === 'THE_CHALET') {
      chaletFb += o.totalThb;
    } else {
      kaffFb += o.totalThb;
    }
  }

  const digitalTips = params.lockerBills
    .filter((l) => l.category === 'CADDIE_TIP')
    .reduce((acc, l) => acc + l.amountThb, 6400);

  const greenFeesThb = Math.round((baseGreenFees + bookingGreen) * (1 + params.aiYieldBoostPct / 100));
  const cartFeesThb = baseCartFees + bookingCart;
  const caddieFeesThb = baseCaddieFees + bookingCaddie;

  const totalDailyThb =
    greenFeesThb + cartFeesThb + caddieFeesThb + chaletFb + kaffFb + digitalTips;

  const hourlyUtilization = [
    { hour: '06:00', utilizationPct: 92, flights: 9 },
    { hour: '07:00', utilizationPct: 100, flights: 10 },
    { hour: '08:00', utilizationPct: 96, flights: 10 },
    { hour: '09:00', utilizationPct: 84, flights: 8 },
    { hour: '10:00', utilizationPct: 72, flights: 7 },
    { hour: '11:00', utilizationPct: Math.min(98, Math.round(68 + params.aiYieldBoostPct * 0.9)), flights: 8 },
    { hour: '12:00', utilizationPct: Math.min(95, Math.round(64 + params.aiYieldBoostPct * 0.85)), flights: 7 },
    { hour: '13:00', utilizationPct: 58, flights: 6 },
    { hour: '14:00', utilizationPct: 44, flights: 4 },
  ];

  return {
    greenFeesThb,
    cartFeesThb,
    caddieFeesThb,
    chaletFbThb: chaletFb,
    kaffKoffKioskFbThb: kaffFb,
    digitalTipsThb: digitalTips,
    totalDailyThb,
    totalBookingsCount: 24 + params.bookings.length,
    hourlyUtilization,
  };
}

export function buildDailyCloseCsvString(breakdown: RevenueBreakdown, dateIso: string): string {
  const rows = [
    ['Alpine Golf Club Bangkok - Daily Revenue & POS Close', dateIso],
    ['Category', 'Amount (THB)', 'Notes'],
    ['Green Fees (Dynamic Yield Applied)', String(breakdown.greenFeesThb), `${breakdown.totalBookingsCount} total flights`],
    ['Golf Carts (Mandatory 800 THB/Golfer)', String(breakdown.cartFeesThb), 'Fleet Telemetry Synced'],
    ['Caddie Fees (Mandatory 400 THB/Golfer)', String(breakdown.caddieFeesThb), 'Caddie Master Desk'],
    ['The Chalet Restaurant F&B', String(breakdown.chaletFbThb), '100-Seat Main Dining POS'],
    ['Kaff & Koff + Kiosks (Holes 5, 9, 14)', String(breakdown.kaffKoffKioskFbThb), 'Express & Turn-House POS'],
    ['Digital Caddie Gratuities (Locker Folio)', String(breakdown.digitalTipsThb), 'Direct Caddie Payout'],
    ['TOTAL GROSS DAILY REVENUE (THB)', String(breakdown.totalDailyThb), 'Reconciled'],
  ];
  return rows.map((r) => r.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(',')).join('\n');
}
