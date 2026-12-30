export type LanguageCode = 'th' | 'en' | 'ja' | 'ko';

export const LANGUAGE_LABELS: Record<LanguageCode, { short: string; native: string }> = {
  th: { short: 'TH', native: 'ไทย' },
  en: { short: 'EN', native: 'English' },
  ja: { short: 'JA', native: '日本語' },
  ko: { short: 'KO', native: '한국어' },
};

export interface TranslationStrings {
  // Header & Navigation
  view2D: string;
  view3D: string;
  greenContour: string;
  caddieHud: string;
  courseOps: string;
  controls: string;
  home: string;
  bookTeeTime: string;
  clubCommand: string;
  mobileView: string;
  pcView: string;
  holePrefix: string;
  parLabel: string;
  ydsLabel: string;
  shotPlannerBtn: string;
  caddieInfoBtn: string;
  switchToDesktopPc: string;
  bookShort: string;

  // Caddie HUD Modal
  hudTitle: string;
  tabScorecard: string;
  tabDining: string;
  tabMarshal: string;
  tabCaddieTip: string;
  front: string;
  center: string;
  back: string;
  liveScorecard: string;
  toPar: string;
  callMarshal: string;
  orderFb: string;
  outNine: string;
  inNine: string;
  scoreLabel: string;
  pinZoneLabel: string;
  kitchenTargetLabel: string;
  itemsSelectedSuffix: string;
  ordersCountSuffix: string;
  ticketsCountSuffix: string;
  activeHoleLabel: string;
  selectDispatchReason: string;
  detailsForMarshal: string;
  liveMarshalQueue: string;
  balanceDueLabel: string;
  noChargesYet: string;
  kaffKoffKiosksBtn: string;
  chaletBtn: string;
  clearSelectedItems: string;

  // Dining & KDS
  lockerNumber: string;
  cartNumber: string;
  golferName: string;
  quickRoundMenu: string;
  chaletPreOrderMenu: string;
  deliveryTurnHouse: string;
  deliveryPostRound: string;
  addToOrder: string;
  submitOrder: string;
  activeOrders: string;
  statusPending: string;
  statusCooking: string;
  statusReady: string;
  statusDelivered: string;
  etaMins: string;

  // Marshal
  issueSlowPlay: string;
  issueCartIssue: string;
  issueIceTowel: string;
  issueMedical: string;
  dispatchMarshal: string;
  ticketOpen: string;
  ticketInProgress: string;
  ticketResolved: string;

  // Caddie Tip
  assignedCaddie: string;
  digitalTipTitle: string;
  customAmount: string;
  sendTip: string;
  lockerBillTotal: string;

  // Booking Modal
  bookingTitle: string;
  closedMondayNotice: string;
  minTwoPlayersError: string;
  visitorRate: string;
  membersGuestRate: string;
  peakRateBadge: string;
  smartOffPeakBadge: string;
  standardRateBadge: string;
  selectPreferredCaddie: string;
  confirmBooking: string;
  mandatoryPolicyNote: string;
  operatingScheduleLabel: string;
  weekendHolidayLabel: string;
  weekdayLabel: string;
  golfersMin2Label: string;
  leadGolferNameLabel: string;
  phoneLineLabel: string;
  aiDynamicSlotsTitle: string;
  liveYieldActive: string;
  rateBreakdownTitle: string;
  greenFeeLabel: string;
  aiDiscountLabel: string;
  mandatoryCartLabel: string;
  mandatoryCaddieLabel: string;
  clubRentalLabel: string;
  ownClubsOption: string;
  standardRentalOption: string;
  tourRentalOption: string;
  totalThbLabel: string;
  recommendedTipNote: string;
  bookingConfirmedTitle: string;

  // Club Command Suite
  commandTitle: string;
  tabFleet: string;
  tabKds: string;
  tabCrm: string;
  tabRevenue: string;
  tabLeaderboard: string;
  liveSimulation: string;
  stopLiveSimulation: string;
  geofenceActive: string;
  exportCsv: string;
  clubhouseTvMode: string;
  exitTvMode: string;
  fleetBenchmarkTitle: string;
  activeCartFleet: string;
  gpsSpeedSynced: string;
  golferDispatchQueue: string;
  acceptDispatch: string;
  resolveTicket: string;
  colCart: string;
  colHole: string;
  colFlight: string;
  colElapsedTarget: string;
  colSpeedGeofence: string;
  colPace: string;
  paceSlow: string;
  paceWatch: string;
  paceOnPace: string;
  kdsChaletTitle: string;
  kdsKaffTitle: string;
  kdsKiosksTitle: string;
  kdsNoTickets: string;
  crmAllMembers: string;
  crmSearchPlaceholder: string;
  crmColCode: string;
  crmColNameContact: string;
  crmColTier: string;
  crmColRounds: string;
  crmColTotalSpend: string;
  crmColPreferredCaddie: string;
  crmColLineAction: string;
  revTotalDaily: string;
  revGreenFees: string;
  revCartsCaddies: string;
  revChaletDining: string;
  revKaffKiosks: string;
  revHourlyUtilTitle: string;
  revYieldSimTitle: string;
  revYieldSimDesc: string;
  lbTitle: string;
  lbSub: string;

  // Heritage Mode
  heritageToggleTitle: string;
  heritageSubtitle: string;
  applyHeritageTarget: string;

  // Weather & Lighting Control Panel
  weatherLighting: string;
  timeOfDay: string;
  sunAngle: string;
  shadowCast: string;
  morningFog: string;
  rainEffect: string;
  clearSky: string;
  resetLabel: string;
  lightLabel: string;
  atmosphericEffects: string;

  // Smart Club Recommendation Engine
  smartClubEngine: string;
  optimalClub: string;
  currentLie: string;
  playsLike: string;

  // Entry Display Gate & Device Context
  selectExperienceTitle: string;
  selectExperienceSubtitle: string;
  recommendedBadge: string;
  pocketBadge: string;
  cartTabletTitle: string;
  cartTabletSubtitle: string;
  cartTabletFeature1: string;
  cartTabletFeature2: string;
  cartTabletFeature3: string;
  cartTabletCta: string;
  mobileCompanionTitle: string;
  mobileCompanionSubtitle: string;
  mobileFeature1: string;
  mobileFeature2: string;
  mobileFeature3: string;
  mobileCompanionCta: string;
  keepCurrentDisplay: string;

  // Welcome Hero & Navigation (4 languages)
  welcomeOfficialBadge: string;
  welcomeHeroLine1: string;
  welcomeHeroLine2: string;
  welcomeHeroSub: string;
  welcomeLaunch3D: string;
  welcomeBookTee: string;
  welcome2DSatellite: string;
  welcomeFeat1Title: string;
  welcomeFeat2Title: string;
  welcomeFeat2Sub: string;
  welcomeFeat3Title: string;
  welcomeFeat3Sub: string;
  welcomeFeat4Title: string;
  welcomeFeat4Sub: string;
  welcomeNav3D: string;
  welcomeNavPlanner: string;
  welcomeNavTeeTimes: string;
  welcomeNavCaddie: string;
  welcomeNavContour: string;
  holesCountLabel: string;
  yardsWord: string;
  quickJumpTitle: string;
  displayModeLabel: string;
  cartMobilePicker: string;
  cartPcShort: string;
  stimpBreakSub: string;
  folioHudSub: string;
  viewLabel: string;
  photoGreenShort: string;
  photoClubhouseShort: string;
  photoAerialShort: string;

  // Member Login & Card Settlement
  memberLoginBtn: string;
  memberPassActive: string;
  memberModalTitle: string;
  memberModalSubtitle: string;
  memberIdLabel: string;
  memberPinLabel: string;
  memberQuickPasses: string;
  memberSignInCta: string;
  memberSignOutCta: string;
  memberCardOnFile: string;
  memberCreditAccount: string;
  memberLockerCashier: string;
  settleFolioCta: string;
  folioSettledLabel: string;
  manageCardCta: string;
  memberSystemBadge: string;
  clubSettlementTitle: string;
  cardEditorNotice: string;
  cancelLabel: string;
  saveCardToken: string;
  folioBalanceTitle: string;

  // Shot Planner & Hole Info
  shotTrajectoryTitle: string;
  selectHoleStrategy: string;
  targetLabel: string;
  twoShotRun: string;
  birdieHunt: string;
  twoShotTooltip: string;
  threeShotRun: string;
  tacticalParEven: string;
  threeShotTooltip: string;
  practiceShotSim: string;
  practiceShotSub: string;
  hitBallCta: string;
  pureStrikeLie: string;
  liePenaltySuffix: string;
  lieTee: string;
  lieFairway: string;
  lieRough: string;
  lieBunker: string;
  lieGreen: string;
  altLabel: string;
  shot1TeeToTarget: string;
  shot2BirdiePutt: string;
  feetUnit: string;
  onePuttWindow: string;
  slopeWord: string;
  targetPinPos: string;
  attackPin: string;
  clickMapAdjust: string;
  layupSpotBtn: string;
  greenPitchBtn: string;
  shot1TeeLayup: string;
  shot2GreenPitch: string;
  shot3ParPutt: string;
  twoPuttTarget: string;
  presetLayupZones: string;
  windWord: string;
  windSpeedLabel: string;
  windFromDir: string;
  windCalmMorning: string;
  windGulfBreeze: string;
  windAfternoonGusts: string;
  windMonsoonSquall: string;

  courseIntelligence: string;
  caddieNotesSlope: string;
  tabStrategy: string;
  tabElevation: string;
  tabHazards: string;
  tabLore: string;
  tourCaddieAdvice: string;
  expandLabel: string;
  collapseLabel: string;
  greenContourSlopeTitle: string;
  inspectSlopeBtn: string;
  depthLabel: string;
  widthLabel: string;
  stimpLabel: string;
  fallLineBreak: string;
  elevImpactTitle: string;
  championshipHeritage: string;
  dangerHigh: string;
  dangerMedium: string;
  dangerLow: string;
  hazardsOnHole: string;
  clubChoiceLabel: string;
  elevProfileTitle: string;
  teeVsTargetVsGreen: string;
  crossSectionLabel: string;
  clickCurveSetTarget: string;
  resetPinBtn: string;

  // Green Contour Modal & Course Ops Modal
  greenContourModalSub: string;
  greenTelemetryTitle: string;
  stimpmeterLabel: string;
  slopeGradeLabel: string;
  elevChangeLabel: string;
  dailyPinPosition: string;
  centerB2Label: string;
  tapGreenBreakHint: string;
  approachTargetTitle: string;
  greenDepthLabel: string;
  greenWidthLabel: string;
  selectedPuttLine: string;
  greenLegendNote: string;

  opsAdminSub: string;
  opsDailyPinTitle: string;
  opsHolePinZone: string;
  frontPinLabel: string;
  frontPinSub: string;
  centerPinLabel: string;
  centerPinSub: string;
  backPinLabel: string;
  backPinSub: string;
  stimpmeterSpeedLabel: string;
  courseStatusLabel: string;
  statusOpenPlay: string;
  statusTournamentPace: string;
  statusCartPathOnly: string;
  publishLiveBtn: string;

  // Controls Guide Modal
  controlsGuideTitle: string;
  controlsGuideSub: string;
  tabMobileTouch: string;
  tab2DSatellite: string;
  tab3DPhoto: string;
  pressEscPrefix: string;
  toCloseSuffix: string;
  mobileGesturesTitle: string;
  moveCrosshair: string;
  moveCrosshairDesc: string;
  singleTap: string;
  panHole: string;
  panHoleDesc: string;
  oneFingerDrag: string;
  zoomInOut: string;
  zoomInOutDesc: string;
  pinchZoom: string;
  panelToolsTitle: string;
  cleanViewportTitle: string;
  cleanViewportDesc: string;
  strip18Title: string;
  strip18Desc: string;
  keyNav2DTitle: string;
  panNorth: string;
  panSouth: string;
  panWest: string;
  panEast: string;
  orWord: string;
  turboBoost: string;
  mouseActions2DTitle: string;
  setAimPoint: string;
  setAimPointDesc: string;
  clickTap: string;
  scrollPinchDesc: string;
  scrollPinch: string;
  flight3DTitle: string;
  flyForward: string;
  flyForwardSub: string;
  flyBackward: string;
  flyBackwardSub: string;
  strafeLeft: string;
  strafeLeftSub: string;
  strafeRight: string;
  strafeRightSub: string;
  rotateTilt3DTitle: string;
  rotateLeft: string;
  rotateRight: string;
  pitchDown: string;
  pitchUp: string;
  zoomIn: string;
  zoomOut: string;
  cinematicPresets3DTitle: string;
  orbit360Title: string;
  orbit360Desc: string;
  manualControlTitle: string;
  manualControlDesc: string;
  controlsFooterNote: string;
  gotItBtn: string;

  // Practice Shot Studio & 3D Planner & Map HUDs
  practiceStudioTitle: string;
  fullHoleSim: string;
  shotHistoryTitle: string;
  currentAimTarget: string;
  aimedAtCup: string;
  customAim: string;
  aimPinLabel: string;
  simulatedCarry: string;
  puttingStrokePower: string;
  swingPowerLabel: string;
  shotShapeLabel: string;
  deadStraight: string;
  curvesRight: string;
  curvesLeft: string;
  shapeHook: string;
  shapeDraw: string;
  shapeStraight: string;
  shapeFade: string;
  shapeSlice: string;
  ballInFlight: string;
  hitShotLabel: string;
  inCupBadge: string;
  carryCap: string;
  lateralCap: string;
  remainingCap: string;
  obLostTitle: string;
  retakePenaltyCta: string;
  playNextShotLabel: string;
  holeFinishedPrefix: string;
  playAgainTeeCta: string;
  retakeBtn: string;
  replayBtn: string;
  resetTeeBtn: string;
  useOptimalBtn: string;
  clubSelectedLabel: string;
  typicalLabel: string;
  estCarryLabel: string;
  puttGreenBtn: string;
  puttRollNote: string;
  turfRollUnaffected: string;
  rollPuttBtn: string;
  hitBallBtn: string;

  mapOverlaysTitle: string;
  goldFlightArc: string;
  yardageRings: string;
  hazardPolygons: string;
  cameraFocusTitle: string;
  fullHoleView: string;
  teeBoxLabel: string;
  targetZoneLabel: string;
  greenPinLabel: string;
  practiceActiveBtn: string;
  practiceShotBtn: string;
  yardageHazardAnalysis: string;
  targetCarryLabel: string;
  bunkerLabel: string;
  waterLabel: string;
  layupTag: string;
  pitchTag: string;
  cupTag: string;
  pinTag: string;
  teeTag: string;

  mesh3DPreviewTitle: string;
  switchTo2DSat: string;
  viewTeeBtn: string;
  puttLineBtn: string;
  viewGreenBtn: string;
  viewAerialBtn: string;
  orbit360Btn: string;
  stopOrbitBtn: string;
  tiltLabel: string;
  resetHoleBtn: string;
  tracingRoll: string;
  tracingFlight: string;
  rolloutLabel: string;
  carryLabel: string;
  profileLabel: string;
  clampedTurf: string;
  apexLabel: string;
  speedLabel: string;
  holeCompletedBadge: string;
  shotResultTitle: string;
  outOfBoundsAlert: string;
  hazardDropLabel: string;
  obRulesNote: string;
  retakePlus1: string;
  restartHoleBtn: string;
  distanceToPinLabel: string;
  tryAgainBtn: string;
  terrain3dNote: string;
  netElevLabel: string;
  planCta: string;
  clickPlanShot: string;
  loading3DMesh: string;
  returning2DSat: string;
  teeElevLabel: string;
  elevChangeShort: string;
  terrainLabel: string;
  calibratedLabel: string;
  streamingLabel: string;
}

export const TRANSLATIONS: Record<LanguageCode, TranslationStrings> = {
  en: {
    view2D: '2D View',
    view3D: '3D View',
    greenContour: 'Green Contour',
    caddieHud: 'Caddie HUD',
    courseOps: 'Course Ops',
    controls: 'Controls',
    home: 'Home',
    bookTeeTime: 'Book Tee Time',
    clubCommand: 'Club Command',
    mobileView: 'Mobile',
    pcView: 'PC View',
    holePrefix: 'HOLE',
    parLabel: 'PAR',
    ydsLabel: 'YDS',
    shotPlannerBtn: 'Shot Planner',
    caddieInfoBtn: 'Caddie Info',
    switchToDesktopPc: 'Switch to Desktop PC Mode',
    bookShort: 'Book',

    hudTitle: 'Caddie & Player Companion HUD',
    tabScorecard: 'HUD & Scorecard',
    tabDining: 'In-Round Dining',
    tabMarshal: 'Marshal Dispatch',
    tabCaddieTip: 'Caddie & Tip',
    front: 'Front',
    center: 'Center',
    back: 'Back',
    liveScorecard: 'Live Round Scorecard',
    toPar: 'To Par',
    callMarshal: 'Call Marshal',
    orderFb: 'Order F&B',
    outNine: 'Out 1–9',
    inNine: 'In 10–18',
    scoreLabel: 'Score',
    pinZoneLabel: 'Pin Zone',
    kitchenTargetLabel: 'Kitchen Target:',
    itemsSelectedSuffix: 'items selected',
    ordersCountSuffix: 'orders',
    ticketsCountSuffix: 'tickets',
    activeHoleLabel: 'Active Hole',
    selectDispatchReason: 'Select Dispatch Reason',
    detailsForMarshal: 'Details for Marshal Patrol',
    liveMarshalQueue: 'Live Marshal Dispatch Queue',
    balanceDueLabel: 'Balance Due',
    noChargesYet: 'No charges posted yet.',
    kaffKoffKiosksBtn: 'Kaff & Koff / Kiosks 9 & 14',
    chaletBtn: 'The Chalet Restaurant',
    clearSelectedItems: 'Clear selected items',

    lockerNumber: 'Locker #',
    cartNumber: 'Cart #',
    golferName: 'Golfer Name',
    quickRoundMenu: 'On-Course Express (Kaff & Koff / Kiosks 9 & 14)',
    chaletPreOrderMenu: 'The Chalet Restaurant (Turn / Post-Round)',
    deliveryTurnHouse: 'Deliver to Turn-House Kiosk',
    deliveryPostRound: 'Reserve Table After Hole 18',
    addToOrder: 'Add',
    submitOrder: 'Send to Kitchen',
    activeOrders: 'Live Kitchen Order Status',
    statusPending: 'Pending',
    statusCooking: 'Cooking',
    statusReady: 'Ready',
    statusDelivered: 'Delivered',
    etaMins: 'min ETA',

    issueSlowPlay: 'Slow Play Ahead',
    issueCartIssue: 'Golf Cart Issue',
    issueIceTowel: 'Request Ice & Cold Towels',
    issueMedical: 'Medical Emergency',
    dispatchMarshal: 'Dispatch Marshal Now',
    ticketOpen: 'Open',
    ticketInProgress: 'En Route',
    ticketResolved: 'Resolved',

    assignedCaddie: 'Assigned Group Caddie',
    digitalTipTitle: 'Digital Caddie Gratuity (Billed to Locker)',
    customAmount: 'Custom THB',
    sendTip: 'Send Digital Tip',
    lockerBillTotal: 'Current Locker Folio',

    bookingTitle: 'Select Date, Rate & Tee Time',
    closedMondayNotice: 'Closed on Mondays — Course Maintenance',
    minTwoPlayersError: 'Alpine Policy: Minimum 2 players required (no solo golfers or walking spectators). Caddie & cart are mandatory.',
    visitorRate: 'Visitor / Tourist',
    membersGuestRate: "Member's Guest",
    peakRateBadge: 'Peak Championship',
    smartOffPeakBadge: 'AI Smart Off-Peak (-17%)',
    standardRateBadge: 'Standard Rate',
    selectPreferredCaddie: 'Preferred Caddie (Language Match)',
    confirmBooking: 'Confirm Tee Time Booking',
    mandatoryPolicyNote: 'Mandatory caddie (฿400) & golf cart (฿800/golfer). Min 2 golfers per flight.',
    operatingScheduleLabel: 'Tue–Sun Operating Schedule (06:00–20:00)',
    weekendHolidayLabel: 'Weekend / Holiday',
    weekdayLabel: 'Weekday',
    golfersMin2Label: 'Golfers (Min 2)',
    leadGolferNameLabel: 'Lead Golfer Name',
    phoneLineLabel: 'Phone / LINE Contact',
    aiDynamicSlotsTitle: 'AI Dynamic Pricing Tee Slots',
    liveYieldActive: 'Live Yield Active',
    rateBreakdownTitle: 'Official Alpine Rate Breakdown (THB)',
    greenFeeLabel: 'Green Fee',
    aiDiscountLabel: 'AI Off-Peak Yield Discount',
    mandatoryCartLabel: 'Mandatory Golf Cart',
    mandatoryCaddieLabel: 'Mandatory Caddie Fee',
    clubRentalLabel: 'Golf Club Rental (Optional)',
    ownClubsOption: 'Own Clubs (฿0)',
    standardRentalOption: 'Standard Rental Set (฿1,500 / golfer)',
    tourRentalOption: 'Tour Pro Rental Set (฿2,000 / golfer)',
    totalThbLabel: 'Total (THB)',
    recommendedTipNote: 'Recommended caddie tip: ฿400–฿500+.',
    bookingConfirmedTitle: 'Tee Time Reserved & Synced to CRM',

    commandTitle: 'Alpine Enterprise Club Command',
    tabFleet: 'Marshal Fleet & Pace',
    tabKds: 'Kitchen Display (KDS)',
    tabCrm: 'Golfer CRM',
    tabRevenue: 'Revenue & Yield BI',
    tabLeaderboard: 'Tournament Board',
    liveSimulation: 'Live Simulation',
    stopLiveSimulation: 'Stop Live Simulation',
    geofenceActive: 'Auto-Geofence 10 km/h',
    exportCsv: 'Export POS / Accounting CSV',
    clubhouseTvMode: 'Clubhouse TV Display',
    exitTvMode: 'Exit Clubhouse TV',
    fleetBenchmarkTitle: '18-Hole Cart Telemetry & Pace Benchmark (4h 15m Target)',
    activeCartFleet: 'Active Golf Cart Fleet',
    gpsSpeedSynced: 'GPS / Speed Geofence Synced',
    golferDispatchQueue: 'Golfer Dispatch Queue',
    acceptDispatch: 'Accept Dispatch',
    resolveTicket: 'Resolve',
    colCart: 'Cart',
    colHole: 'Hole',
    colFlight: 'Flight',
    colElapsedTarget: 'Elapsed / Target',
    colSpeedGeofence: 'Speed / Geofence',
    colPace: 'Pace',
    paceSlow: 'SLOW (>4h15m)',
    paceWatch: 'WATCH',
    paceOnPace: 'ON PACE',
    kdsChaletTitle: '1. The Chalet Restaurant',
    kdsKaffTitle: '2. Kaff & Koff',
    kdsKiosksTitle: '3. Turn-House Kiosks (Holes 5, 9, 14)',
    kdsNoTickets: 'No active tickets in this kitchen queue.',
    crmAllMembers: 'All Members',
    crmSearchPlaceholder: 'Search name, code, phone...',
    crmColCode: 'Member Code',
    crmColNameContact: 'Name & Contact',
    crmColTier: 'Tier',
    crmColRounds: 'Rounds',
    crmColTotalSpend: 'Total Spend',
    crmColPreferredCaddie: 'Preferred Caddie',
    crmColLineAction: 'LINE OA Action',
    revTotalDaily: 'Total Daily Gross',
    revGreenFees: 'Green Fees',
    revCartsCaddies: 'Golf Carts & Caddies',
    revChaletDining: 'The Chalet Dining',
    revKaffKiosks: 'Kaff & Koff + Kiosks',
    revHourlyUtilTitle: 'Hourly Course Utilization (06:00 – 14:00 Tee Sheet)',
    revYieldSimTitle: 'AI Dynamic Yield Simulator',
    revYieldSimDesc: 'Simulate off-peak midday tee-time elasticity (+18% to +25% yield uplift via AI Smart Pricing).',
    lbTitle: 'Alpine Championship Invitational · Live Leaderboard (Par 72)',
    lbSub: 'Synced in real time with Caddie HUD Scorecard',

    heritageToggleTitle: 'Champion Heritage Line',
    heritageSubtitle: 'Johnnie Walker Classic Winning Strategy',
    applyHeritageTarget: 'Set Pro Target',

    weatherLighting: 'Weather & Sun',
    timeOfDay: 'Time of Day',
    sunAngle: 'Sun Angle',
    shadowCast: 'Shadow Cast',
    morningFog: 'Morning Fog',
    rainEffect: 'Rain',
    clearSky: 'Clear',
    resetLabel: 'Reset',
    lightLabel: 'Light',
    atmosphericEffects: 'Atmospheric Effects',

    smartClubEngine: 'Smart Club Engine',
    optimalClub: 'Optimal Club',
    currentLie: 'Current Lie',
    playsLike: 'Plays Like',

    selectExperienceTitle: 'Select Your Course Experience',
    selectExperienceSubtitle: 'Designed for mounted golf cart tablets and golfers checking yardages or locker billing on their phone.',
    recommendedBadge: 'Cart Tablet · Recommended',
    pocketBadge: 'Pocket Companion',
    cartTabletTitle: 'Cart Tablet & Clubhouse View',
    cartTabletSubtitle: 'Full widescreen telemetry for golf cart mounts & pro briefings',
    cartTabletFeature1: 'Panoramic 2D Satellite & Photorealistic 3D terrain side-by-side',
    cartTabletFeature2: 'Smart Club Engine, green contours & full Club Management Suite',
    cartTabletFeature3: 'Supports touch zoom & landscape tablet mounting on every cart',
    cartTabletCta: 'Enter Cart Tablet Mode',
    mobileCompanionTitle: 'Golfer Mobile View',
    mobileCompanionSubtitle: 'Instant handheld GPS & caddie hub when walking away from the cart',
    mobileFeature1: 'One-thumb yardages & shot planner right on the fairway or green',
    mobileFeature2: 'Order turn-house dining, dispatch marshal & tip caddie from pocket',
    mobileFeature3: 'Switch seamlessly to Cart Tablet layout anytime from the top bar',
    mobileCompanionCta: 'Enter Mobile Companion',
    keepCurrentDisplay: 'Continue with current layout',

    welcomeOfficialBadge: 'Official Championship Digital Twin',
    welcomeHeroLine1: 'Master Every Hole',
    welcomeHeroLine2: 'Before You Tee Off',
    welcomeHeroSub: 'Explore all 18 Alpine championship holes in Photorealistic 3D & live satellite, calculate slope-adjusted club selection, and settle directly to your member folio.',
    welcomeLaunch3D: 'Launch 3D Course Explorer',
    welcomeBookTee: 'Book Direct Tee Time',
    welcome2DSatellite: '2D Satellite',
    welcomeFeat1Title: '18 Championship Holes',
    welcomeFeat2Title: 'Plays-Like Telemetry',
    welcomeFeat2Sub: 'Live slope, lie & wind vectors',
    welcomeFeat3Title: 'Daily Pin Updates',
    welcomeFeat3Sub: 'Green zones & stimpmeter',
    welcomeFeat4Title: 'Instant Direct Booking',
    welcomeFeat4Sub: 'Member rates & caddie match',
    welcomeNav3D: '3D Explorer',
    welcomeNavPlanner: 'Shot Planner',
    welcomeNavTeeTimes: 'Tee Times',
    welcomeNavCaddie: 'Caddie HUD',
    welcomeNavContour: 'Green Slope',
    holesCountLabel: '18 Holes',
    yardsWord: 'Yards',
    quickJumpTitle: 'Quick Jump to Hole (1–18)',
    displayModeLabel: 'Display Mode',
    cartMobilePicker: 'Cart / Mobile Picker',
    cartPcShort: 'Cart / PC',
    stimpBreakSub: 'Stimp & Break',
    folioHudSub: 'Folio & Live HUD',
    viewLabel: 'VIEW',
    photoGreenShort: 'Green',
    photoClubhouseShort: 'Clubhouse',
    photoAerialShort: 'Aerial',

    memberLoginBtn: 'Member Login',
    memberPassActive: 'Member Pass',
    memberModalTitle: 'Alpine Member Pass & Settlement',
    memberModalSubtitle: 'Sign in with your Member ID or Locker # to sync your cart, caddie, and saved card.',
    memberIdLabel: 'Member ID or Locker #',
    memberPinLabel: '4-Digit Club PIN',
    memberQuickPasses: 'Quick Demo Member Passes',
    memberSignInCta: 'Authenticate Member Pass',
    memberSignOutCta: 'Sign Out Pass',
    memberCardOnFile: 'Credit Card on File',
    memberCreditAccount: 'Member Credit Ledger',
    memberLockerCashier: 'Locker Cashier Checkout',
    settleFolioCta: 'Authorize & Settle Folio',
    folioSettledLabel: 'Settled',
    manageCardCta: 'Update Card',
    memberSystemBadge: 'Alpine Internal Member & Billing System',
    clubSettlementTitle: 'Club Settlement & Auto-Charge Method',
    cardEditorNotice: 'Update Masked Credit Card on File (Encrypted Tokenized Reference Only)',
    cancelLabel: 'Cancel',
    saveCardToken: 'Save Card Token',
    folioBalanceTitle: 'Folio Balance',

    shotTrajectoryTitle: 'Shot Trajectory & Plays-Like',
    selectHoleStrategy: 'Select Hole Strategy',
    targetLabel: 'Target:',
    twoShotRun: '2-Shot Run',
    birdieHunt: 'Birdie Hunt (-1)',
    twoShotTooltip: 'Direct pin attack (High risk)',
    threeShotRun: '3-Shot Run',
    tacticalParEven: 'Tactical Par (Even)',
    threeShotTooltip: 'Safe layup fairway (Low risk)',
    practiceShotSim: 'Practice Shot Simulator',
    practiceShotSub: 'Hit ball with custom power & slice / hook',
    hitBallCta: 'Hit Ball ⚡',
    pureStrikeLie: 'Pure Strike Lie',
    liePenaltySuffix: 'Lie Penalty',
    lieTee: 'Tee',
    lieFairway: 'Fairway',
    lieRough: 'Rough',
    lieBunker: 'Bunker',
    lieGreen: 'Green',
    altLabel: 'Alt',
    shot1TeeToTarget: 'Shot 1: Tee to Target',
    shot2BirdiePutt: 'Shot 2: Birdie Putt',
    feetUnit: 'FEET',
    onePuttWindow: '1-putt window',
    slopeWord: 'slope',
    targetPinPos: 'Target Pin Position',
    attackPin: 'Attack Pin',
    clickMapAdjust: 'Click map to adjust',
    layupSpotBtn: '1. Layup Spot',
    greenPitchBtn: '2. Green Pitch',
    shot1TeeLayup: 'Shot 1: Tee Layup',
    shot2GreenPitch: 'Shot 2: Green Pitch',
    shot3ParPutt: 'Shot 3: Par Putt',
    twoPuttTarget: 'Two-putt target',
    presetLayupZones: 'Preset Layup Zones',
    windWord: 'Wind',
    windSpeedLabel: 'Wind Speed',
    windFromDir: 'Wind From Direction',
    windCalmMorning: 'Calm Morning',
    windGulfBreeze: 'Gulf Breeze',
    windAfternoonGusts: 'Afternoon Gusts',
    windMonsoonSquall: 'Monsoon Squall',

    courseIntelligence: 'Course Intelligence',
    caddieNotesSlope: 'Caddie Notes & Green Slope',
    tabStrategy: 'Strategy',
    tabElevation: 'Elevation',
    tabHazards: 'Hazards',
    tabLore: 'Lore',
    tourCaddieAdvice: 'Tour Caddie Advice',
    expandLabel: 'Expand',
    collapseLabel: 'Collapse',
    greenContourSlopeTitle: 'Green Contour & Slope',
    inspectSlopeBtn: 'Inspect Slope',
    depthLabel: 'Depth',
    widthLabel: 'Width',
    stimpLabel: 'Stimp',
    fallLineBreak: 'Fall Line / Break:',
    elevImpactTitle: 'Elevation Impact on Shot Planning',
    championshipHeritage: 'Championship Heritage',
    dangerHigh: 'high',
    dangerMedium: 'medium',
    dangerLow: 'low',
    hazardsOnHole: 'hazards on hole',
    clubChoiceLabel: 'Club Choice:',
    elevProfileTitle: 'Elevation Profile',
    teeVsTargetVsGreen: 'Tee vs Target vs Green Elevation',
    crossSectionLabel: 'Cross-Section',
    clickCurveSetTarget: 'Click curve to set target',
    resetPinBtn: 'Reset Pin',

    greenContourModalSub: '3D Green Contour & Slope Analysis',
    greenTelemetryTitle: 'Green Contour Telemetry',
    stimpmeterLabel: 'Stimpmeter',
    slopeGradeLabel: 'Slope Grade',
    elevChangeLabel: 'Elevation Change',
    dailyPinPosition: 'Daily Pin Position',
    centerB2Label: 'Center B2',
    tapGreenBreakHint: 'Tap anywhere on the green surface to preview putt break & distance to the cup',
    approachTargetTitle: 'Approach Target',
    greenDepthLabel: 'Green Depth',
    greenWidthLabel: 'Green Width',
    selectedPuttLine: 'Selected Putt Line',
    greenLegendNote: 'Color zones transition from deep emerald (low apron) to amber gold (high ridge tiers) for instant green-reading clarity.',

    opsAdminSub: 'Course Operations Admin Dashboard',
    opsDailyPinTitle: 'Daily Pin Placement',
    opsHolePinZone: 'Daily Pin Zone',
    frontPinLabel: 'Front Pin',
    frontPinSub: 'Attackable front tier (+short yardage)',
    centerPinLabel: 'Center (B2) — Championship Gold',
    centerPinSub: 'Balanced center green bowl',
    backPinLabel: 'Back Pin',
    backPinSub: 'Deep shelf placement (+full carry)',
    stimpmeterSpeedLabel: 'Stimpmeter Speed',
    courseStatusLabel: 'Course Status',
    statusOpenPlay: 'Open for Play',
    statusTournamentPace: 'Tournament Pace',
    statusCartPathOnly: 'Cart Path Only',
    publishLiveBtn: 'Publish Live to All Golfers',

    controlsGuideTitle: 'Controls & Navigation Guide',
    controlsGuideSub: 'Full keyboard, mouse, and strategic controls for 2D & 3D camera modes',
    tabMobileTouch: 'Mobile & Touch',
    tab2DSatellite: '2D Satellite',
    tab3DPhoto: '3D Photorealistic',
    pressEscPrefix: 'Press',
    toCloseSuffix: 'to close',
    mobileGesturesTitle: 'Mobile Gestures: Taps & Drags',
    moveCrosshair: 'Move Target Crosshair',
    moveCrosshairDesc: 'Tap anywhere on the fairway, green, or rough to reposition your landing aim point.',
    singleTap: 'Single Tap',
    panHole: 'Pan Across the Hole',
    panHoleDesc: 'Drag with one finger across the map surface to explore tees, water hazards, and greens.',
    oneFingerDrag: '1-Finger Drag',
    zoomInOut: 'Zoom In & Out',
    zoomInOutDesc: 'Pinch with two fingers to inspect green contours and bunker complexes up close.',
    pinchZoom: 'Pinch to Zoom',
    panelToolsTitle: 'Panel Management & Course Tools',
    cleanViewportTitle: 'Clean Viewport Controls',
    cleanViewportDesc: 'Switch seamlessly between 2D Satellite and 3D Terrain, or open Green Contour & Caddie HUD modals.',
    strip18Title: 'Continuous 1–18 Strip',
    strip18Desc: 'Tap any hole number 1–18 in the bottom strip to jump immediately across Alpine Golf Club.',
    keyNav2DTitle: '2D Keyboard Camera Movement',
    panNorth: 'Pan North / Up',
    panSouth: 'Pan South / Down',
    panWest: 'Pan West / Left',
    panEast: 'Pan East / Right',
    orWord: 'or',
    turboBoost: 'Turbo Sprint Speed Boost (2×)',
    mouseActions2DTitle: '2D Mouse Actions',
    setAimPoint: 'Set Aim / Target Point',
    setAimPointDesc: 'Click anywhere on fairway or green to calculate exact yardage & carry',
    clickTap: 'Click / Tap',
    scrollPinchDesc: 'Scroll mouse wheel or pinch on trackpad',
    scrollPinch: 'Scroll / Pinch',
    flight3DTitle: '3D Heading-Aware Flight Movement',
    flyForward: 'Fly Forward',
    flyForwardSub: 'Along camera heading',
    flyBackward: 'Fly Backward',
    flyBackwardSub: 'Reverse of heading',
    strafeLeft: 'Strafe Left',
    strafeLeftSub: 'Lateral left',
    strafeRight: 'Strafe Right',
    strafeRightSub: 'Lateral right',
    rotateTilt3DTitle: '3D Rotation & Tilt Pitch',
    rotateLeft: 'Rotate Heading Left',
    rotateRight: 'Rotate Heading Right',
    pitchDown: 'Pitch Down',
    pitchUp: 'Pitch Up',
    zoomIn: 'Zoom In',
    zoomOut: 'Zoom Out',
    cinematicPresets3DTitle: '3D Cinematic Presets',
    orbit360Title: '360° Automated Orbit',
    orbit360Desc: 'Click 360° Orbit in the 3D toolbar to inspect green surrounds',
    manualControlTitle: 'Instant Manual Control',
    manualControlDesc: 'Press any movement key to take over camera flight',
    controlsFooterNote: 'Keyboard navigation activates automatically when no text field is focused.',
    gotItBtn: 'Got it',

    practiceStudioTitle: 'Practice Shot Studio',
    fullHoleSim: 'Full hole simulation',
    shotHistoryTitle: 'Shot History',
    currentAimTarget: 'Current Aim Target',
    aimedAtCup: 'Aimed at Cup',
    customAim: 'Custom Aim',
    aimPinLabel: 'Aim Pin',
    simulatedCarry: 'Simulated Carry',
    puttingStrokePower: 'Putting Stroke Power',
    swingPowerLabel: 'Swing Power',
    shotShapeLabel: 'Shot Shape',
    deadStraight: 'Dead Straight',
    curvesRight: 'Curves Right',
    curvesLeft: 'Curves Left',
    shapeHook: 'Hook',
    shapeDraw: 'Draw',
    shapeStraight: 'Straight',
    shapeFade: 'Fade',
    shapeSlice: 'Slice',
    ballInFlight: 'Ball in Flight...',
    hitShotLabel: 'HIT SHOT',
    inCupBadge: 'IN CUP',
    carryCap: 'CARRY',
    lateralCap: 'LATERAL',
    remainingCap: 'REMAINING',
    obLostTitle: 'Out of Bounds — Ball Lost',
    retakePenaltyCta: 'Retake Shot (+1 Stroke Penalty)',
    playNextShotLabel: 'Play Next Shot',
    holeFinishedPrefix: 'Finished in',
    playAgainTeeCta: 'Play Hole Again from Tee',
    retakeBtn: 'Retake',
    replayBtn: 'Replay',
    resetTeeBtn: 'Reset Tee',
    useOptimalBtn: 'Use Optimal',
    clubSelectedLabel: 'Club Selected',
    typicalLabel: 'Typical',
    estCarryLabel: 'Est. Carry',
    puttGreenBtn: 'Putt Green',
    puttRollNote: 'Putt rolls directly along the turf surface with zero air arc.',
    turfRollUnaffected: 'Turf roll unaffected',
    rollPuttBtn: 'Roll Putt',
    hitBallBtn: 'Hit Ball',

    mapOverlaysTitle: 'Map Overlays',
    goldFlightArc: 'Gold Flight Arc',
    yardageRings: 'Yardage Rings',
    hazardPolygons: 'Hazard Polygons',
    cameraFocusTitle: 'Camera Focus',
    fullHoleView: 'Full Hole View',
    teeBoxLabel: 'Tee Box',
    targetZoneLabel: 'Target Zone',
    greenPinLabel: 'Green & Pin',
    practiceActiveBtn: 'Practice Active',
    practiceShotBtn: 'Practice Shot',
    yardageHazardAnalysis: 'Yardage & Hazard Analysis',
    targetCarryLabel: 'Target Carry',
    bunkerLabel: 'Bunker',
    waterLabel: 'Water',
    layupTag: '1. LAYUP',
    pitchTag: '2. PITCH',
    cupTag: '3. CUP',
    pinTag: 'PIN',
    teeTag: 'TEE',

    mesh3DPreviewTitle: '3D Photorealistic Mesh Preview',
    switchTo2DSat: 'Switch to 2D Satellite',
    viewTeeBtn: 'Tee',
    puttLineBtn: 'Putt Line',
    viewGreenBtn: 'Green',
    viewAerialBtn: 'Aerial',
    orbit360Btn: '360° Orbit',
    stopOrbitBtn: 'Stop Orbit',
    tiltLabel: 'Tilt',
    resetHoleBtn: 'Reset Hole',
    tracingRoll: 'Tracing Ground Roll',
    tracingFlight: 'Tracing Flight',
    rolloutLabel: 'Rollout',
    carryLabel: 'Carry',
    profileLabel: 'Profile',
    clampedTurf: 'Clamped to Turf',
    apexLabel: 'Apex',
    speedLabel: 'Speed',
    holeCompletedBadge: 'HOLE COMPLETED',
    shotResultTitle: 'Shot Result',
    outOfBoundsAlert: '⚠️ OUT OF BOUNDS (+1 PENALTY)',
    hazardDropLabel: 'Hazard Drop',
    obRulesNote: 'Rules of Golf: An out-of-bounds shot forces you to retake your shot from your previous lie with a 1-stroke penalty added to your scorecard.',
    retakePlus1: 'Retake Shot (+1 Stroke)',
    restartHoleBtn: 'Restart Hole',
    distanceToPinLabel: 'Distance to Pin:',
    tryAgainBtn: 'Try Again',
    terrain3dNote: '3D terrain elevation with true ground contours and hazard relief.',
    netElevLabel: 'Net Elev.',
    planCta: 'PLAN',
    clickPlanShot: 'Click to plan shot',
    loading3DMesh: 'Loading 3D Photorealistic Mesh',
    returning2DSat: 'Returning to 2D Satellite View',
    teeElevLabel: 'Tee Elevation',
    elevChangeShort: 'Elev. Change',
    terrainLabel: '3D Terrain',
    calibratedLabel: 'Calibrated',
    streamingLabel: 'Streaming',
  },

  th: {
    view2D: 'แผนที่ 2D',
    view3D: 'มุมมอง 3D',
    greenContour: 'สโลปกรีน',
    caddieHud: 'Caddie HUD',
    courseOps: 'จัดการสนาม',
    controls: 'ปุ่มควบคุม',
    home: 'หน้าหลัก',
    bookTeeTime: 'จองออกรอบ',
    clubCommand: 'ศูนย์บัญชาการ',
    mobileView: 'มือถือ',
    pcView: 'โหมด PC',
    holePrefix: 'หลุม',
    parLabel: 'PAR',
    ydsLabel: 'YDS',
    shotPlannerBtn: 'วางแผนช็อต',
    caddieInfoBtn: 'ข้อมูลแคดดี้',
    switchToDesktopPc: 'สลับเป็นโหมดแท็บเล็ต / PC',
    bookShort: 'จองรอบ',

    hudTitle: 'ระบบแคดดี้และผู้ช่วยนักกอล์ฟ HUD',
    tabScorecard: 'สกอร์การ์ด & ระยะ',
    tabDining: 'สั่งอาหารในสนาม',
    tabMarshal: 'เรียก Marshal',
    tabCaddieTip: 'แคดดี้ & ทิป',
    front: 'Front (หน้ากรีน)',
    center: 'Center (กลางกรีน)',
    back: 'Back (หลังกรีน)',
    liveScorecard: 'สกอร์การ์ดสด 18 หลุม',
    toPar: 'เทียบ Par',
    callMarshal: 'เรียก Marshal',
    orderFb: 'สั่งอาหาร/น้ำ',
    outNine: 'Out 1–9',
    inNine: 'In 10–18',
    scoreLabel: 'สกอร์',
    pinZoneLabel: 'โซน Pin',
    kitchenTargetLabel: 'จุดส่งครัว:',
    itemsSelectedSuffix: 'รายการที่เลือก',
    ordersCountSuffix: 'ออเดอร์',
    ticketsCountSuffix: 'เคส',
    activeHoleLabel: 'หลุมปัจจุบัน',
    selectDispatchReason: 'เลือกประเภทเหตุการณ์',
    detailsForMarshal: 'รายละเอียดเพิ่มเติมถึง Marshal',
    liveMarshalQueue: 'คิวงาน Marshal เรียลไทม์',
    balanceDueLabel: 'ยอดค้างชำระ',
    noChargesYet: 'ยังไม่มีรายการค่าใช้จ่ายในล็อกเกอร์',
    kaffKoffKiosksBtn: 'Kaff & Koff / ซุ้มหลุม 9 & 14',
    chaletBtn: 'ห้องอาหาร The Chalet',
    clearSelectedItems: 'ล้างรายการที่เลือก',

    lockerNumber: 'เลขล็อกเกอร์',
    cartNumber: 'หมายเลขรถกอล์ฟ',
    golferName: 'ชื่อนักกอล์ฟ',
    quickRoundMenu: 'สั่งด่วนระหว่างรอบ (Kaff & Koff / ซุ้มหลุม 9 & 14)',
    chaletPreOrderMenu: 'ห้องอาหาร The Chalet (ช่วงพักครึ่ง / หลังจบ 18 หลุม)',
    deliveryTurnHouse: 'ส่งที่ซุ้มน้ำกลางสนาม',
    deliveryPostRound: 'จองโต๊ะทานหลังจบหลุม 18',
    addToOrder: 'เพิ่ม',
    submitOrder: 'ส่งออเดอร์เข้าครัว',
    activeOrders: 'สถานะออเดอร์เรียลไทม์',
    statusPending: 'รอรับออเดอร์',
    statusCooking: 'กำลังปรุง',
    statusReady: 'พร้อมเสิร์ฟ',
    statusDelivered: 'ส่งเรียบร้อย',
    etaMins: 'นาที',

    issueSlowPlay: 'แจ้งก๊วนหน้าตีช้า (Slow Play)',
    issueCartIssue: 'รถกอล์ฟขัดข้อง',
    issueIceTowel: 'ขอผ้าเย็นและน้ำแข็งเพิ่ม',
    issueMedical: 'เหตุฉุกเฉินทางการแพทย์',
    dispatchMarshal: 'ส่งคำร้องถึง Marshal ทันที',
    ticketOpen: 'รอรับงาน',
    ticketInProgress: 'กำลังเข้าพื้นที่',
    ticketResolved: 'ดำเนินการแล้ว',

    assignedCaddie: 'แคดดี้ประจำก๊วน',
    digitalTipTitle: 'มอบทิปแคดดี้ (รวมบิลล็อกเกอร์)',
    customAmount: 'ระบุจำนวน (บาท)',
    sendTip: 'ยืนยันมอบทิป',
    lockerBillTotal: 'ยอดรวมบิลล็อกเกอร์',

    bookingTitle: 'เลือกวัน เวลาออกรอบ และเรตราคา',
    closedMondayNotice: 'ปิดบริการทุกวันจันทร์ — ปรับปรุงสนาม',
    minTwoPlayersError: 'กฎสนาม Alpine: จองออกรอบขั้นต่ำ 2 ท่าน (ไม่อนุญาตผู้เล่นเดี่ยวหรือผู้ติดตามเดินในสนาม) และใช้แคดดี้กับรถกอล์ฟทุกก๊วน',
    visitorRate: 'บุคคลทั่วไป (Visitor)',
    membersGuestRate: 'แขกของสมาชิก (Member Guest)',
    peakRateBadge: 'Peak แชมเปียนชิพเช้า',
    smartOffPeakBadge: 'AI เรตสายพิเศษ (-17%)',
    standardRateBadge: 'เรตมาตรฐาน',
    selectPreferredCaddie: 'เลือกแคดดี้ตามภาษาที่ถนัด',
    confirmBooking: 'ยืนยันการจองออกรอบ',
    mandatoryPolicyNote: 'แคดดี้ (฿400) และรถกอล์ฟ (฿800/ท่าน) เป็นภาคบังคับ • ขั้นต่ำ 2 ท่าน/ก๊วน',
    operatingScheduleLabel: 'เปิดบริการวันอังคาร–อาทิตย์ (06:00–20:00)',
    weekendHolidayLabel: 'เสาร์–อาทิตย์ / วันหยุด',
    weekdayLabel: 'วันธรรมดา',
    golfersMin2Label: 'จำนวนผู้เล่น (ขั้นต่ำ 2 ท่าน)',
    leadGolferNameLabel: 'ชื่อหัวหน้าก๊วน',
    phoneLineLabel: 'เบอร์โทร / LINE ติดต่อ',
    aiDynamicSlotsTitle: 'ช่วงเวลาออกรอบ (AI Dynamic Pricing)',
    liveYieldActive: 'ราคาอัจฉริยะเรียลไทม์',
    rateBreakdownTitle: 'สรุปค่าใช้จ่ายทางการ (THB)',
    greenFeeLabel: 'ค่ากรีนฟี (Green Fee)',
    aiDiscountLabel: 'ส่วนลด AI Off-Peak',
    mandatoryCartLabel: 'ค่ารถกอล์ฟ (Golf Cart)',
    mandatoryCaddieLabel: 'ค่าแคดดี้ (Caddie Fee)',
    clubRentalLabel: 'เช่าชุดไม้กอล์ฟ (ตัวเลือก)',
    ownClubsOption: 'นำไม้กอล์ฟมาเอง (฿0)',
    standardRentalOption: 'ชุดไม้มาตรฐาน (฿1,500 / ท่าน)',
    tourRentalOption: 'ชุดไม้ Tour Pro (฿2,000 / ท่าน)',
    totalThbLabel: 'ยอดรวมสุทธิ (THB)',
    recommendedTipNote: 'ทิปแคดดี้แนะนำ: ฿400–฿500+',
    bookingConfirmedTitle: 'จองเวลาออกรอบสำเร็จ & ซิงค์ CRM แล้ว',

    commandTitle: 'ศูนย์บัญชาการบริหารสนาม Alpine',
    tabFleet: 'คุมรถกอล์ฟ & Marshal',
    tabKds: 'จอรับออเดอร์ครัว (KDS)',
    tabCrm: 'ฐานข้อมูลสมาชิก CRM',
    tabRevenue: 'วิเคราะห์รายได้ผู้บริหาร',
    tabLeaderboard: 'Leaderboard ทัวร์นาเมนต์',
    liveSimulation: 'จำลองสถานการณ์สด',
    stopLiveSimulation: 'หยุดการจำลองสด',
    geofenceActive: 'ล็อกความเร็วอัตโนมัติ 10 km/h',
    exportCsv: 'ส่งออกไฟล์บัญชี CSV',
    clubhouseTvMode: 'โหมดจอทีวีคลับเฮาส์',
    exitTvMode: 'ออกจากโหมดจอทีวี',
    fleetBenchmarkTitle: 'ติดตามรถกอล์ฟ 18 หลุม & มาตรฐาน Pace of Play (เป้า 4 ชม. 15 นาที)',
    activeCartFleet: 'รถกอล์ฟที่กำลังออกรอบ',
    gpsSpeedSynced: 'เชื่อมต่อ GPS & Speed Geofence',
    golferDispatchQueue: 'คิวแจ้งเหตุจากนักกอล์ฟ',
    acceptDispatch: 'รับงานทันที',
    resolveTicket: 'ปิดงาน',
    colCart: 'รถกอล์ฟ',
    colHole: 'หลุม',
    colFlight: 'ก๊วน / ชื่อ',
    colElapsedTarget: 'เวลาจริง / เป้าหมาย',
    colSpeedGeofence: 'ความเร็ว / Geofence',
    colPace: 'สถานะ Pace',
    paceSlow: 'ช้ากว่ากำหนด (>4h15m)',
    paceWatch: 'เฝ้าระวัง',
    paceOnPace: 'ตามเวลาปกติ',
    kdsChaletTitle: '1. ห้องอาหาร The Chalet',
    kdsKaffTitle: '2. Kaff & Koff',
    kdsKiosksTitle: '3. ซุ้มน้ำกลางสนาม (หลุม 5, 9, 14)',
    kdsNoTickets: 'ไม่มีออเดอร์ค้างในครัวจุดนี้',
    crmAllMembers: 'สมาชิกทั้งหมด',
    crmSearchPlaceholder: 'ค้นหาชื่อ รหัสสมาชิก เบอร์โทร...',
    crmColCode: 'รหัสสมาชิก',
    crmColNameContact: 'ชื่อ & ข้อมูลติดต่อ',
    crmColTier: 'ประเภทสมาชิก',
    crmColRounds: 'จำนวนรอบ',
    crmColTotalSpend: 'ยอดใช้จ่ายรวม',
    crmColPreferredCaddie: 'แคดดี้ประจำ',
    crmColLineAction: 'ส่งสิทธิ์ LINE OA',
    revTotalDaily: 'รายได้รวมวันนี้',
    revGreenFees: 'ค่ากรีนฟี (Green Fees)',
    revCartsCaddies: 'รถกอล์ฟ & แคดดี้',
    revChaletDining: 'ห้องอาหาร The Chalet',
    revKaffKiosks: 'Kaff & Koff + ซุ้มน้ำ',
    revHourlyUtilTitle: 'อัตราการใช้สนามรายชั่วโมง (Tee Sheet 06:00 – 14:00)',
    revYieldSimTitle: 'จำลองรายได้ AI Dynamic Yield',
    revYieldSimDesc: 'ประเมินรายได้เพิ่มจากช่วงเวลา Off-Peak กลางวัน (+18% ถึง +25%) ด้วย AI Smart Pricing',
    lbTitle: 'Alpine Championship Invitational · Live Leaderboard (Par 72)',
    lbSub: 'อัปเดตสกอร์เรียลไทม์จาก Caddie HUD',

    heritageToggleTitle: 'ไลน์การตีระดับแชมป์โลก',
    heritageSubtitle: 'กลยุทธ์แชมป์ Johnnie Walker Classic',
    applyHeritageTarget: 'เล็งจุดวางลูกแบบโปร',

    weatherLighting: 'แสงและอากาศ',
    timeOfDay: 'ช่วงเวลาของวัน',
    sunAngle: 'มุมดวงอาทิตย์',
    shadowCast: 'ทิศทางเงา',
    morningFog: 'หมอกยามเช้า',
    rainEffect: 'ฝนตก',
    clearSky: 'ฟ้าโปร่ง',
    resetLabel: 'รีเซ็ต',
    lightLabel: 'ความสว่าง',
    atmosphericEffects: 'เอฟเฟกต์บรรยากาศสนาม',

    smartClubEngine: 'แนะนำไม้กอล์ฟอัจฉริยะ',
    optimalClub: 'ไม้ที่แนะนำ',
    currentLie: 'สภาพพื้นลูก (Lie)',
    playsLike: 'Plays Like',

    selectExperienceTitle: 'เลือกรูปแบบหน้าจอเข้าใช้งาน',
    selectExperienceSubtitle: 'ออกแบบให้ใช้งานได้ทั้งบนแท็บเล็ตติดรถกอล์ฟ และบนมือถือส่วนตัวเมื่อเดินเข้า Fairway หรือ Green',
    recommendedBadge: 'แท็บเล็ตรถกอล์ฟ · แนะนำ',
    pocketBadge: 'มือถือพกพา',
    cartTabletTitle: 'โหมดแท็บเล็ตรถกอล์ฟ & คลับเฮาส์',
    cartTabletSubtitle: 'หน้าจอกว้างเต็มรูปแบบ สำหรับติดหน้ารถกอล์ฟและจอผู้บริหาร',
    cartTabletFeature1: 'ดูแผนที่ดาวเทียม 2D และภูมิประเทศ 3D เต็มตาชัดเจน',
    cartTabletFeature2: 'ครบทุกเครื่องมือ: แนะนำไม้กอล์ฟ สโลปกรีน และศูนย์บัญชาการ',
    cartTabletFeature3: 'รองรับการสัมผัส ซูมเข้า-ออก และใช้งานแนวนอนบนรถกอล์ฟทุกคัน',
    cartTabletCta: 'เข้าใช้งานโหมดรถกอล์ฟ / PC',
    mobileCompanionTitle: 'โหมดมือถือสำหรับนักกอล์ฟ',
    mobileCompanionSubtitle: 'พกพาสะดวก เช็กระยะ Pin และสั่งบริการได้แม้อยู่บน Fairway หรือ Green',
    mobileFeature1: 'ดูระยะธงและวางแผนช็อตด้วยมือเดียวเมื่อเดินห่างจากรถกอล์ฟ',
    mobileFeature2: 'สั่งอาหารซุ้มน้ำ เรียก Marshal และโอนทิปแคดดี้ผ่านมือถือทันที',
    mobileFeature3: 'สลับกลับเป็นมุมมองแท็บเล็ตได้ตลอดเวลาจากแถบด้านบน',
    mobileCompanionCta: 'เข้าใช้งานโหมดมือถือ',
    keepCurrentDisplay: 'ใช้งานรูปแบบหน้าจอเดิมต่อ',

    welcomeOfficialBadge: 'ระบบ Digital Twin สนาม Alpine อย่างเป็นทางการ',
    welcomeHeroLine1: 'วางแผนทุกหลุมอย่างแม่นยำ',
    welcomeHeroLine2: 'ก่อนทีออฟที่ Alpine',
    welcomeHeroSub: 'สำรวจสนามแชมเปียนชิพ 18 หลุมด้วยภาพ 3 มิติและดาวเทียมจริง คำนวณระยะตาม Slope ลม และ Lie พร้อมระบบสมาชิกและตัดบิลล็อกเกอร์อัตโนมัติ',
    welcomeLaunch3D: 'เปิดแผนที่ 3 มิติ',
    welcomeBookTee: 'จองเวลาออกรอบ',
    welcome2DSatellite: 'แผนที่ 2D',
    welcomeFeat1Title: 'ครบทั้ง 18 หลุม',
    welcomeFeat2Title: 'คำนวณ Plays-Like',
    welcomeFeat2Sub: 'วัด Slope, Lie และลมจริง',
    welcomeFeat3Title: 'อัปเดตตำแหน่ง Pin',
    welcomeFeat3Sub: 'โซนกรีนและค่า Stimpmeter สด',
    welcomeFeat4Title: 'จองออกรอบโดยตรง',
    welcomeFeat4Sub: 'สิทธิพิเศษสมาชิก & เลือกแคดดี้',
    welcomeNav3D: 'แผนที่ 3D',
    welcomeNavPlanner: 'วางแผนช็อต',
    welcomeNavTeeTimes: 'จองออกรอบ',
    welcomeNavCaddie: 'Caddie HUD',
    welcomeNavContour: 'สโลปกรีน',
    holesCountLabel: '18 หลุม',
    yardsWord: 'หลา',
    quickJumpTitle: 'เลือกข้ามไปหลุม (1–18)',
    displayModeLabel: 'โหมดหน้าจอ',
    cartMobilePicker: 'เลือกจอ รถกอล์ฟ / มือถือ',
    cartPcShort: 'รถกอล์ฟ / PC',
    stimpBreakSub: 'Stimp & ไลน์เบรก',
    folioHudSub: 'บิลล็อกเกอร์ & HUD สด',
    viewLabel: 'มุมภาพ',
    photoGreenShort: 'กรีน',
    photoClubhouseShort: 'คลับเฮาส์',
    photoAerialShort: 'มุมสูง',

    memberLoginBtn: 'เข้าสู่ระบบสมาชิก',
    memberPassActive: 'บัตรสมาชิก',
    memberModalTitle: 'ระบบสมาชิก Alpine & บัตรชำระเงิน',
    memberModalSubtitle: 'เข้าสู่ระบบด้วยรหัสสมาชิกหรือเลขล็อกเกอร์ เพื่อซิงค์รถกอล์ฟ แคดดี้ และบัตรที่ผูกไว้',
    memberIdLabel: 'รหัสสมาชิก หรือ เลขล็อกเกอร์',
    memberPinLabel: 'รหัส PIN 4 หลัก',
    memberQuickPasses: 'รหัสทดลองใช้งานสมาชิก',
    memberSignInCta: 'ยืนยันเข้าสู่ระบบสมาชิก',
    memberSignOutCta: 'ออกจากระบบสมาชิก',
    memberCardOnFile: 'บัตรเครดิตที่ผูกไว้',
    memberCreditAccount: 'บัญชีเครดิตสมาชิก',
    memberLockerCashier: 'ชำระที่เคาน์เตอร์ล็อกเกอร์',
    settleFolioCta: 'อนุมัติชำระยอดบิลล็อกเกอร์',
    folioSettledLabel: 'ชำระแล้ว',
    manageCardCta: 'แก้ไขบัตร',
    memberSystemBadge: 'ระบบสมาชิกและตัดบัญชีภายใน Alpine',
    clubSettlementTitle: 'วิธีชำระค่าบริการและบิลล็อกเกอร์',
    cardEditorNotice: 'อัปเดตบัตรเครดิตที่ผูกไว้ (เก็บเฉพาะ Token ที่เข้ารหัสเท่านั้น)',
    cancelLabel: 'ยกเลิก',
    saveCardToken: 'บันทึกบัตร',
    folioBalanceTitle: 'ยอดบิลล็อกเกอร์',

    shotTrajectoryTitle: 'วิถีช็อต & ระยะ Plays-Like',
    selectHoleStrategy: 'เลือกแผนการเล่นประจำหลุม',
    targetLabel: 'เป้าหมาย:',
    twoShotRun: 'แผน 2 ช็อต',
    birdieHunt: 'ลุ้น Birdie (-1)',
    twoShotTooltip: 'บุกเข้าหา Pin โดยตรง (ความเสี่ยงสูง)',
    threeShotRun: 'แผน 3 ช็อต',
    tacticalParEven: 'วางตัวเก็บ Par (Even)',
    threeShotTooltip: 'ตีวางตัวเข้า Fairway ปลอดภัย (ความเสี่ยงต่ำ)',
    practiceShotSim: 'โหมดซ้อมตีจำลอง (Practice Shot)',
    practiceShotSub: 'ทดลองตีปรับแรงสวิงและ Slice / Hook',
    hitBallCta: 'ซ้อมตีเลย ⚡',
    pureStrikeLie: 'พื้นลูกสมบูรณ์ (Pure Lie)',
    liePenaltySuffix: 'ลดระยะจาก Lie',
    lieTee: 'Tee',
    lieFairway: 'Fairway',
    lieRough: 'Rough',
    lieBunker: 'Bunker',
    lieGreen: 'Green',
    altLabel: 'สำรอง',
    shot1TeeToTarget: 'ช็อต 1: Tee สู่เป้าหมาย',
    shot2BirdiePutt: 'ช็อต 2: พัตต์ Birdie',
    feetUnit: 'ฟุต',
    onePuttWindow: 'ระยะหวังผล 1 พัตต์',
    slopeWord: 'Slope',
    targetPinPos: 'ตำแหน่งเป้าหมายบนหลุม',
    attackPin: 'เล็งตรงเข้า Pin',
    clickMapAdjust: 'คลิกบนแผนที่เพื่อขยับจุดเล็ง',
    layupSpotBtn: '1. จุด Layup',
    greenPitchBtn: '2. จุดขึ้น Green',
    shot1TeeLayup: 'ช็อต 1: ตี Layup จาก Tee',
    shot2GreenPitch: 'ช็อต 2: ขึ้น Green',
    shot3ParPutt: 'ช็อต 3: พัตต์เก็บ Par',
    twoPuttTarget: 'เป้า 2 พัตต์เซฟ Par',
    presetLayupZones: 'จุด Layup แนะนำมาตรฐาน',
    windWord: 'ลม',
    windSpeedLabel: 'ความเร็วลม',
    windFromDir: 'ทิศทางลม',
    windCalmMorning: 'ลมสงบยามเช้า',
    windGulfBreeze: 'ลมโชยอ่าวไทย',
    windAfternoonGusts: 'ลมกระโชกบ่าย',
    windMonsoonSquall: 'พายุลมแรง',

    courseIntelligence: 'ข้อมูลเจาะลึกประจำหลุม',
    caddieNotesSlope: 'โน้ตแคดดี้ & สโลปกรีน',
    tabStrategy: 'กลยุทธ์',
    tabElevation: 'ความสูง',
    tabHazards: 'อุปสรรค',
    tabLore: 'ประวัติ',
    tourCaddieAdvice: 'คำแนะนำจาก Tour Caddie',
    expandLabel: 'เปิดดู',
    collapseLabel: 'ซ่อน',
    greenContourSlopeTitle: 'สโลปและคอนทัวร์กรีน',
    inspectSlopeBtn: 'ส่องสโลป',
    depthLabel: 'ความลึก',
    widthLabel: 'ความกว้าง',
    stimpLabel: 'Stimp',
    fallLineBreak: 'ทิศทางไลน์เอียง / เบรก:',
    elevImpactTitle: 'ผลของความต่างระดับต่อระยะ Carry',
    championshipHeritage: 'ประวัติการแข่งขันระดับแชมเปียนชิพ',
    dangerHigh: 'เสี่ยงสูง',
    dangerMedium: 'ปานกลาง',
    dangerLow: 'ต่ำ',
    hazardsOnHole: 'จุดอันตรายในหลุมนี้',
    clubChoiceLabel: 'ไม้ที่โปรเลือกใช้:',
    elevProfileTitle: 'กราฟความลาดชันของหลุม',
    teeVsTargetVsGreen: 'เทียบระดับ Tee · จุดเล็ง · Green',
    crossSectionLabel: 'ภาพตัดขวาง',
    clickCurveSetTarget: 'คลิกบนกราฟเพื่อย้ายจุดเล็ง',
    resetPinBtn: 'รีเซ็ตไปที่ Pin',

    greenContourModalSub: 'วิเคราะห์ความลาดชัน & ไลน์พัตต์บนกรีน 3 มิติ',
    greenTelemetryTitle: 'ข้อมูลเทเลเมทรีกรีน',
    stimpmeterLabel: 'ความเร็ว Stimpmeter',
    slopeGradeLabel: 'ความชันกรีน (Slope)',
    elevChangeLabel: 'ระดับสูง-ต่ำ (Elev.)',
    dailyPinPosition: 'ตำแหน่ง Pin วันนี้',
    centerB2Label: 'Center (B2)',
    tapGreenBreakHint: 'แตะจุดใดก็ได้บนกรีนเพื่อดูทิศทางเบรกและระยะพัตต์เข้าหลุม',
    approachTargetTitle: 'ระยะเข้ากรีน',
    greenDepthLabel: 'ความลึกกรีน',
    greenWidthLabel: 'ความกว้างกรีน',
    selectedPuttLine: 'ระยะพัตต์ที่เลือก',
    greenLegendNote: 'แถบสีไล่จากเขียวมรกต (จุดต่ำด้านหน้า) ไปยังทองอำพัน (สันกรีนด้านสูง) เพื่ออ่านไลน์ได้ทันที',

    opsAdminSub: 'ศูนย์ควบคุมการเปิดสนามและปักธงประจำวัน',
    opsDailyPinTitle: 'กำหนดตำแหน่ง Pin ประจำวัน',
    opsHolePinZone: 'โซน Pin ประจำหลุม',
    frontPinLabel: 'Front Pin (หน้ากรีน)',
    frontPinSub: 'ตีเข้าหาธงง่ายขึ้น (ระยะสั้นลง)',
    centerPinLabel: 'Center (B2) — จุดมาตรฐานทอง',
    centerPinSub: 'กลางกรีนสมดุลทุกทิศทาง',
    backPinLabel: 'Back Pin (หลังกรีน)',
    backPinSub: 'ธงลึกบนชั้นหลัง (ต้อง Carry เต็ม)',
    stimpmeterSpeedLabel: 'ความเร็ว Stimpmeter',
    courseStatusLabel: 'สถานะสนามวันนี้',
    statusOpenPlay: 'เปิดให้บริการปกติ (Open)',
    statusTournamentPace: 'โหมดคุมเวลาทัวร์นาเมนต์',
    statusCartPathOnly: 'รถกอล์ฟวิ่งเฉพาะทางคอนกรีต',
    publishLiveBtn: 'เผยแพร่ข้อมูลสดให้นักกอล์ฟทุกคน',

    controlsGuideTitle: 'คู่มือปุ่มควบคุมและการใช้งาน',
    controlsGuideSub: 'การใช้งานคีย์บอร์ด เมาส์ และสัมผัสหน้าจอสำหรับโหมด 2D และ 3D',
    tabMobileTouch: 'มือถือ & สัมผัส',
    tab2DSatellite: 'แผนที่ 2D',
    tab3DPhoto: 'แผนที่ 3D',
    pressEscPrefix: 'กดปุ่ม',
    toCloseSuffix: 'เพื่อปิด',
    mobileGesturesTitle: 'การใช้งานบนหน้าจอสัมผัส',
    moveCrosshair: 'ย้ายจุดเล็งเป้าหมาย',
    moveCrosshairDesc: 'แตะตรงจุดใดก็ได้บน Fairway, Green หรือ Rough เพื่อคำนวณระยะตีใหม่ทันที',
    singleTap: 'แตะ 1 ครั้ง',
    panHole: 'เลื่อนดูแผนที่รอบหลุม',
    panHoleDesc: 'ใช้นิ้วเดียวลากบนแผนที่เพื่อสำรวจจุดทีออฟ บ่อน้ำ และกรีน',
    oneFingerDrag: 'ลาก 1 นิ้ว',
    zoomInOut: 'ซูมเข้า-ออก',
    zoomInOutDesc: 'กางหรือหุบ 2 นิ้วเพื่อดูแนว Bunker และขอบกรีนแบบใกล้ชิด',
    pinchZoom: 'ถ่าง/หุบ 2 นิ้ว',
    panelToolsTitle: 'เครื่องมือจัดการหน้าจอ',
    cleanViewportTitle: 'หน้าต่างควบคุมแบบโปร่งใส',
    cleanViewportDesc: 'สลับระหว่างแผนที่ดาวเทียม 2D และภูมิประเทศ 3D หรือเปิดดูสโลปกรีนและ Caddie HUD ได้ทันที',
    strip18Title: 'แถบหลุม 1–18 ด้านล่าง',
    strip18Desc: 'แตะหมายเลขหลุม 1–18 ด้านล่างเพื่อเปลี่ยนหลุมข้ามไปมาอย่างรวดเร็ว',
    keyNav2DTitle: 'คีย์บอร์ดเลื่อนกล้องในโหมด 2D',
    panNorth: 'เลื่อนขึ้น (เหนือ)',
    panSouth: 'เลื่อนลง (ใต้)',
    panWest: 'เลื่อนซ้าย (ตะวันตก)',
    panEast: 'เลื่อนขวา (ตะวันออก)',
    orWord: 'หรือ',
    turboBoost: 'เร่งความเร็วการเลื่อน (2×)',
    mouseActions2DTitle: 'คำสั่งเมาส์ในโหมด 2D',
    setAimPoint: 'กำหนดจุดเล็ง / จุดตก',
    setAimPointDesc: 'คลิกจุดใดก็ได้บน Fairway หรือ Green เพื่อคำนวณระยะ Carry ทันที',
    clickTap: 'คลิก / แตะ',
    scrollPinchDesc: 'เลื่อนลูกกลิ้งเมาส์หรือหุบ/กางบนทัชแพด',
    scrollPinch: 'Scroll / Pinch',
    flight3DTitle: 'การบังคับกล้องบินในโหมด 3D',
    flyForward: 'บินไปข้างหน้า',
    flyForwardSub: 'ตามทิศหน้ากล้อง',
    flyBackward: 'ถอยหลัง',
    flyBackwardSub: 'ถอยตรงข้ามหน้ากล้อง',
    strafeLeft: 'ขยับออกซ้าย',
    strafeLeftSub: 'เลื่อนด้านข้างซ้าย',
    strafeRight: 'ขยับออกขวา',
    strafeRightSub: 'เลื่อนด้านข้างขวา',
    rotateTilt3DTitle: 'การหมุนมุมมอง & ก้ม-เงยในโหมด 3D',
    rotateLeft: 'หมุนกล้องซ้าย',
    rotateRight: 'หมุนกล้องขวา',
    pitchDown: 'กดมุมกล้องลง',
    pitchUp: 'เงยมุมกล้องขึ้น',
    zoomIn: 'ซูมเข้า',
    zoomOut: 'ซูมออก',
    cinematicPresets3DTitle: 'มุมกล้องอัตโนมัติในโหมด 3D',
    orbit360Title: 'บินวนรอบหลุม 360°',
    orbit360Desc: 'กดปุ่ม Orbit 360° เพื่อชมวิวรอบกรีนและอุปสรรคอัตโนมัติ',
    manualControlTitle: 'ควบคุมเองได้ทันที',
    manualControlDesc: 'กดปุ่มทิศทางใดก็ได้เพื่อเข้าควบคุมกล้องด้วยตัวเอง',
    controlsFooterNote: 'ปุ่มลัดคีย์บอร์ดจะทำงานอัตโนมัติเมื่อไม่ได้พิมพ์ข้อความ',
    gotItBtn: 'เข้าใจแล้ว',

    practiceStudioTitle: 'ห้องซ้อมตีจำลอง (Practice Shot)',
    fullHoleSim: 'จำลองการตีครบทุกช็อตในหลุม',
    shotHistoryTitle: 'ประวัติการตี',
    currentAimTarget: 'ระยะจุดเล็งปัจจุบัน',
    aimedAtCup: 'เล็งตรงเข้าหลุม (Cup)',
    customAim: 'จุดเล็งกำหนดเอง',
    aimPinLabel: 'เล็งเข้า Pin',
    simulatedCarry: 'ระยะ Carry จำลอง',
    puttingStrokePower: 'น้ำหนักการพัตต์',
    swingPowerLabel: 'แรงสวิง (Power)',
    shotShapeLabel: 'วิถีโค้งลูก (Shot Shape)',
    deadStraight: 'ตรงเป๊ะ',
    curvesRight: 'โค้งขวา',
    curvesLeft: 'โค้งซ้าย',
    shapeHook: 'Hook',
    shapeDraw: 'Draw',
    shapeStraight: 'Straight',
    shapeFade: 'Fade',
    shapeSlice: 'Slice',
    ballInFlight: 'ลูกกำลังลอยกลางอากาศ...',
    hitShotLabel: 'ตีช็อตที่',
    inCupBadge: 'ลงหลุม!',
    carryCap: 'CARRY',
    lateralCap: 'ซ้าย/ขวา',
    remainingCap: 'เหลือระยะ',
    obLostTitle: 'ลูกออกนอกเขต (Out of Bounds)',
    retakePenaltyCta: 'ตีซ่อมใหม่ (+1 แต้มปรับ)',
    playNextShotLabel: 'ตีช็อตถัดไป',
    holeFinishedPrefix: 'จบหลุมใน',
    playAgainTeeCta: 'เล่นหลุมนี้ใหม่จาก Tee',
    retakeBtn: 'ตีใหม่',
    replayBtn: 'ดูภาพซ้ำ',
    resetTeeBtn: 'เริ่มที่ Tee',
    useOptimalBtn: 'ใช้ค่าแนะนำ',
    clubSelectedLabel: 'ไม้กอล์ฟที่เลือก',
    typicalLabel: 'ระยะมาตรฐาน',
    estCarryLabel: 'Carry ประมาณ',
    puttGreenBtn: 'ซ้อมพัตต์บน Green',
    puttRollNote: 'ลูกจะกลิ้งเรียบไปตามผิวกรีนโดยไม่ลอยกลางอากาศ',
    turfRollUnaffected: 'ลมไม่กระทบลูกกลิ้ง',
    rollPuttBtn: 'พัตต์ลูก',
    hitBallBtn: 'ตีลูก',

    mapOverlaysTitle: 'ชั้นข้อมูลแผนที่',
    goldFlightArc: 'เส้นวิถีลูกสีทอง',
    yardageRings: 'วงแหวนบอกระยะ',
    hazardPolygons: 'ขอบเขตบ่อน้ำ & Bunker',
    cameraFocusTitle: 'มุมกล้องด่วน',
    fullHoleView: 'ภาพรวมทั้งหลุม',
    teeBoxLabel: 'จุด Tee Off',
    targetZoneLabel: 'จุดเล็งเป้าหมาย',
    greenPinLabel: 'Green & Pin',
    practiceActiveBtn: 'กำลังซ้อมตี',
    practiceShotBtn: 'ซ้อมตี (Practice)',
    yardageHazardAnalysis: 'วิเคราะห์ระยะและอุปสรรค',
    targetCarryLabel: 'ระยะ Carry เป้าหมาย',
    bunkerLabel: 'Bunker',
    waterLabel: 'บ่อน้ำ',
    layupTag: '1. LAYUP',
    pitchTag: '2. PITCH',
    cupTag: '3. หลุม',
    pinTag: 'PIN',
    teeTag: 'TEE',

    mesh3DPreviewTitle: 'ตัวอย่างภูมิประเทศ 3D เสมือนจริง',
    switchTo2DSat: 'สลับไปใช้แผนที่ดาวเทียม 2D',
    viewTeeBtn: 'Tee',
    puttLineBtn: 'Putt Line',
    viewGreenBtn: 'Green',
    viewAerialBtn: 'Aerial',
    orbit360Btn: 'หมุน 360°',
    stopOrbitBtn: 'หยุดหมุน',
    tiltLabel: 'มุมก้ม',
    resetHoleBtn: 'รีเซ็ตหลุม',
    tracingRoll: 'กำลังจำลองการกลิ้งของลูก',
    tracingFlight: 'กำลังจำลองวิถีลูกลอย',
    rolloutLabel: 'ระยะกลิ้ง',
    carryLabel: 'Carry',
    profileLabel: 'พื้นผิว',
    clampedTurf: 'ติดแนบพื้นกรีน',
    apexLabel: 'ความสูงสูงสุด',
    speedLabel: 'ความเร็วลูก',
    holeCompletedBadge: 'จบหลุมสมบูรณ์',
    shotResultTitle: 'ผลลัพธ์ช็อตที่',
    outOfBoundsAlert: '⚠️ ลูกออกนอกเขต OB (+1 แต้มปรับ)',
    hazardDropLabel: 'ปรับจุดตก',
    obRulesNote: 'กติกากอล์ฟ: เมื่อลูกออกนอกเขต OB ต้องตีใหม่จากจุดเดิมพร้อมบวกแต้มปรับ +1 สโตรก',
    retakePlus1: 'ตีใหม่ (+1 สโตรก)',
    restartHoleBtn: 'เริ่มหลุมใหม่',
    distanceToPinLabel: 'ระยะเหลือถึง Pin:',
    tryAgainBtn: 'ลองใหม่',
    terrain3dNote: 'ความสูงภูมิประเทศ 3 มิติ พร้อมระดับอุปสรรคและสโลปจริงของสนาม',
    netElevLabel: 'ต่างระดับสุทธิ',
    planCta: 'วางแผน',
    clickPlanShot: 'คลิกเพื่อวางแผนตี',
    loading3DMesh: 'กำลังโหลดภูมิประเทศ 3D ความละเอียดสูง',
    returning2DSat: 'กำลังสลับกลับสู่แผนที่ดาวเทียม 2D',
    teeElevLabel: 'ความสูง Tee',
    elevChangeShort: 'ความต่างระดับ',
    terrainLabel: 'ภูมิประเทศ 3D',
    calibratedLabel: 'พร้อมใช้งาน',
    streamingLabel: 'กำลังโหลด',
  },

  ja: {
    view2D: '2Dマップ',
    view3D: '3D地形',
    greenContour: 'グリーン傾斜',
    caddieHud: 'キャディHUD',
    courseOps: 'コース管理',
    controls: '操作ガイド',
    home: 'ホーム',
    bookTeeTime: '予約する',
    clubCommand: '運営本部',
    mobileView: 'モバイル',
    pcView: 'PC表示',
    holePrefix: 'HOLE',
    parLabel: 'PAR',
    ydsLabel: 'YDS',
    shotPlannerBtn: 'ショット計画',
    caddieInfoBtn: 'キャディ情報',
    switchToDesktopPc: 'PC / カート画面へ切替',
    bookShort: '予約',

    hudTitle: 'キャディ＆プレーヤー HUD',
    tabScorecard: 'スコア＆距離',
    tabDining: 'コース内飲食',
    tabMarshal: 'マーシャル要請',
    tabCaddieTip: 'キャディ＆チップ',
    front: 'フロント',
    center: 'センター',
    back: 'バック',
    liveScorecard: 'ライブスコアカード',
    toPar: 'パー対比',
    callMarshal: 'マーシャル呼出',
    orderFb: '飲食注文',
    outNine: 'OUT 1–9',
    inNine: 'IN 10–18',
    scoreLabel: 'スコア',
    pinZoneLabel: 'ピン位置',
    kitchenTargetLabel: '配達キッチン:',
    itemsSelectedSuffix: '点選択中',
    ordersCountSuffix: '件',
    ticketsCountSuffix: '件',
    activeHoleLabel: '現在のホール',
    selectDispatchReason: '要請内容を選択',
    detailsForMarshal: 'マーシャルへの詳細メモ',
    liveMarshalQueue: 'マーシャル出動キュー',
    balanceDueLabel: '未精算残高',
    noChargesYet: 'まだ請求明細はありません。',
    kaffKoffKiosksBtn: 'Kaff & Koff / 売店 9番・14番',
    chaletBtn: 'The Chalet レストラン',
    clearSelectedItems: '選択をクリア',

    lockerNumber: 'ロッカー番号',
    cartNumber: 'カート番号',
    golferName: 'プレーヤー名',
    quickRoundMenu: 'スピード注文 (Kaff & Koff / 売店 9番・14番)',
    chaletPreOrderMenu: 'The Chalet レストラン (事前予約・ラウンド後)',
    deliveryTurnHouse: '茶屋キオスクへ配達',
    deliveryPostRound: '18番終了後の席予約',
    addToOrder: '追加',
    submitOrder: 'キッチンへ送信',
    activeOrders: 'リアルタイム調理状況',
    statusPending: '受付済',
    statusCooking: '調理中',
    statusReady: '準備完了',
    statusDelivered: '配達完了',
    etaMins: '分後',

    issueSlowPlay: '前組のスロープレー',
    issueCartIssue: 'カート故障・トラブル',
    issueIceTowel: '氷・冷たいおしぼり追加',
    issueMedical: '緊急医療サポート',
    dispatchMarshal: 'マーシャルを出動させる',
    ticketOpen: '未対応',
    ticketInProgress: '向かっています',
    ticketResolved: '完了',

    assignedCaddie: '担当キャディ',
    digitalTipTitle: 'デジタルチップ（ロッカー精算）',
    customAmount: '金額入力 (THB)',
    sendTip: 'チップを送る',
    lockerBillTotal: '現在のロッカー精算合計',

    bookingTitle: 'ティータイム予約・料金選択',
    closedMondayNotice: '毎週月曜定休（コースメンテナンス）',
    minTwoPlayersError: 'アルパイン規定：2名様以上でのご予約が必須です（1名予約・見学歩行不可）。キャディ・カート必須。',
    visitorRate: 'ビジター料金',
    membersGuestRate: 'メンバー同伴ゲスト',
    peakRateBadge: 'ピーク時間料金',
    smartOffPeakBadge: 'AIオフピーク割引 (-17%)',
    standardRateBadge: '通常料金',
    selectPreferredCaddie: 'キャディ指名（言語対応）',
    confirmBooking: '予約を確定する',
    mandatoryPolicyNote: 'キャディ(฿400)・カート(฿800/名)必須 • 最低2名様より',
    operatingScheduleLabel: '火〜日 営業時間 (06:00–20:00)',
    weekendHolidayLabel: '土日・祝日',
    weekdayLabel: '平日',
    golfersMin2Label: '人数（最低2名）',
    leadGolferNameLabel: '代表者氏名',
    phoneLineLabel: '電話番号 / LINE',
    aiDynamicSlotsTitle: 'AIダイナミック料金ティータイム',
    liveYieldActive: 'ライブ料金連動中',
    rateBreakdownTitle: '料金内訳 (THB)',
    greenFeeLabel: 'グリーンフィー',
    aiDiscountLabel: 'AIオフピーク割引',
    mandatoryCartLabel: 'ゴルフカート（必須）',
    mandatoryCaddieLabel: 'キャディフィー（必須）',
    clubRentalLabel: 'レンタルクラブ（任意）',
    ownClubsOption: '持参クラブ (฿0)',
    standardRentalOption: 'スタンダードセット (฿1,500 / 名)',
    tourRentalOption: 'ツアープロセット (฿2,000 / 名)',
    totalThbLabel: '合計 (THB)',
    recommendedTipNote: '推奨キャディチップ: ฿400–฿500+',
    bookingConfirmedTitle: '予約確定＆CRM連携完了',

    commandTitle: 'アルパイン統合オペレーション本部',
    tabFleet: 'カート隊列・進行管理',
    tabKds: 'キッチン表示 (KDS)',
    tabCrm: '会員CRM管理',
    tabRevenue: '収益・イールド分析',
    tabLeaderboard: 'トーナメント速報',
    liveSimulation: 'ライブシミュレーション',
    stopLiveSimulation: 'シミュレーション停止',
    geofenceActive: '自動速度制限 10 km/h',
    exportCsv: '会計CSVエクスポート',
    clubhouseTvMode: 'クラブハウスTV表示',
    exitTvMode: 'TV表示を終了',
    fleetBenchmarkTitle: '全18ホール カート進行管理（目標 4時間15分）',
    activeCartFleet: '稼働中ゴルフカート',
    gpsSpeedSynced: 'GPS / 速度制限ジオフェンス連携',
    golferDispatchQueue: 'コース内要請キュー',
    acceptDispatch: '出動受付',
    resolveTicket: '完了にする',
    colCart: 'カート',
    colHole: 'ホール',
    colFlight: '組 / 氏名',
    colElapsedTarget: '経過 / 目標',
    colSpeedGeofence: '速度 / 制限',
    colPace: '進行状況',
    paceSlow: '遅延 (>4h15m)',
    paceWatch: '注意',
    paceOnPace: '順調',
    kdsChaletTitle: '1. The Chalet レストラン',
    kdsKaffTitle: '2. Kaff & Koff',
    kdsKiosksTitle: '3. コース内売店 (5・9・14番)',
    kdsNoTickets: '現在このキッチンの注文はありません。',
    crmAllMembers: '全会員',
    crmSearchPlaceholder: '氏名・会員コード・電話番号...',
    crmColCode: '会員コード',
    crmColNameContact: '氏名・連絡先',
    crmColTier: '会員種別',
    crmColRounds: 'ラウンド数',
    crmColTotalSpend: '累計利用額',
    crmColPreferredCaddie: '専属キャディ',
    crmColLineAction: 'LINE OA連携',
    revTotalDaily: '本日総売上',
    revGreenFees: 'グリーンフィー',
    revCartsCaddies: 'カート＆キャディ',
    revChaletDining: 'The Chalet 飲食',
    revKaffKiosks: 'Kaff & Koff + 売店',
    revHourlyUtilTitle: '時間帯別コース稼働率 (06:00 – 14:00)',
    revYieldSimTitle: 'AIダイナミック収益シミュレーター',
    revYieldSimDesc: 'オフピーク時間帯の価格弾力性をシミュレーション（+18%〜+25%収益改善）',
    lbTitle: 'アルパイン選手権 ライブリーダーボード (Par 72)',
    lbSub: 'キャディHUDスコアカードとリアルタイム連動',

    heritageToggleTitle: 'チャンピオン攻略ライン',
    heritageSubtitle: 'ジョニーウォーカー・クラシック優勝戦略',
    applyHeritageTarget: 'プロ狙い地点へ設定',

    weatherLighting: '天候・太陽光',
    timeOfDay: '時間帯',
    sunAngle: '太陽高度',
    shadowCast: '影の向き',
    morningFog: '朝霧',
    rainEffect: '雨',
    clearSky: '快晴',
    resetLabel: 'リセット',
    lightLabel: '照度',
    atmosphericEffects: '天候エフェクト',

    smartClubEngine: 'スマートクラブ推奨',
    optimalClub: '最適クラブ',
    currentLie: '現在のライ',
    playsLike: '体感距離',

    selectExperienceTitle: 'ご利用デバイスを選択',
    selectExperienceSubtitle: 'カート搭載タブレットと、カートを離れた際の手元スマートフォン表示の両方に最適化されています。',
    recommendedBadge: 'カートタブレット・推奨',
    pocketBadge: 'モバイル表示',
    cartTabletTitle: 'カートタブレット＆クラブハウス表示',
    cartTabletSubtitle: 'カートマウントやプロ向けブリーフィング用のワイド表示',
    cartTabletFeature1: '2D衛星マップと3Dフォトリアリスティック地形をフル表示',
    cartTabletFeature2: 'スマートクラブ推奨・グリーン傾斜・クラブ統合管理をすべて利用可能',
    cartTabletFeature3: 'カート車載の横画面タッチ操作とピンチズームに対応',
    cartTabletCta: 'カートタブレットモードで開始',
    mobileCompanionTitle: 'プレーヤーモバイル表示',
    mobileCompanionSubtitle: 'カートから離れて歩いている時も手元で即確認できる片手モード',
    mobileFeature1: 'フェアウェイやグリーン上で残り距離と狙い目を瞬時に確認',
    mobileFeature2: '茶屋注文・マーシャル呼出・キャディチップをスマホから実行',
    mobileFeature3: '上部バーからいつでもタブレット表示へ切り替え可能',
    mobileCompanionCta: 'モバイルモードで開始',
    keepCurrentDisplay: '現在の表示のまま続ける',

    welcomeOfficialBadge: 'アルパイン公式デジタルツイン',
    welcomeHeroLine1: 'すべてのホールを攻略',
    welcomeHeroLine2: 'ティーオフ前の精密戦略',
    welcomeHeroSub: '全18ホールの3D地形と衛星画像、傾斜・風・ライ別のクラブ推奨、会員パスによるロッカー精算までシームレスに体験できます。',
    welcomeLaunch3D: '3Dコース探検を起動',
    welcomeBookTee: 'ティータイム予約',
    welcome2DSatellite: '2D衛星マップ',
    welcomeFeat1Title: '全18ホール対応',
    welcomeFeat2Title: '体感距離テレメトリ',
    welcomeFeat2Sub: '傾斜・ライ・風向を即時計算',
    welcomeFeat3Title: '本日のピン位置',
    welcomeFeat3Sub: 'ピンゾーン＆スティンプ値連携',
    welcomeFeat4Title: '直接予約システム',
    welcomeFeat4Sub: '会員優待＆キャディ指名',
    welcomeNav3D: '3Dマップ',
    welcomeNavPlanner: '攻略プラン',
    welcomeNavTeeTimes: '予約',
    welcomeNavCaddie: 'キャディHUD',
    welcomeNavContour: '傾斜図',
    holesCountLabel: '全18ホール',
    yardsWord: 'ヤード',
    quickJumpTitle: 'ホール切替 (1–18)',
    displayModeLabel: '表示モード',
    cartMobilePicker: 'カート / モバイル切替',
    cartPcShort: 'カート / PC',
    stimpBreakSub: 'スティンプ＆傾斜',
    folioHudSub: '明細＆ライブHUD',
    viewLabel: '視点',
    photoGreenShort: 'グリーン',
    photoClubhouseShort: 'クラブハウス',
    photoAerialShort: '空撮',

    memberLoginBtn: '会員ログイン',
    memberPassActive: '会員パス',
    memberModalTitle: '会員パス＆カード決済設定',
    memberModalSubtitle: '会員コードまたはロッカー番号でログインし、カート・担当キャディ・登録カードを連携します。',
    memberIdLabel: '会員コード / ロッカー番号',
    memberPinLabel: '4桁PINコード',
    memberQuickPasses: 'クイックデモ会員パス',
    memberSignInCta: '会員パスでログイン',
    memberSignOutCta: 'ログアウト',
    memberCardOnFile: '登録クレジットカード',
    memberCreditAccount: '会員サイン掛け勘定',
    memberLockerCashier: 'ロッカー精算デスク',
    settleFolioCta: 'ロッカー明細を精算する',
    folioSettledLabel: '精算済',
    manageCardCta: 'カード変更',
    memberSystemBadge: 'アルパイン会員＆自動精算システム',
    clubSettlementTitle: 'クラブ精算方法の選択',
    cardEditorNotice: '登録カードの更新（トークン化されたマスク番号のみ保存）',
    cancelLabel: 'キャンセル',
    saveCardToken: 'カードを保存',
    folioBalanceTitle: 'ロッカー残高',

    shotTrajectoryTitle: '弾道＆体感距離プランナー',
    selectHoleStrategy: 'ホール攻略プラン選択',
    targetLabel: '目標:',
    twoShotRun: '2ショット攻略',
    birdieHunt: 'バーディ狙い (-1)',
    twoShotTooltip: 'ピンへ直接狙う攻撃的ライン',
    threeShotRun: '3ショット安全策',
    tacticalParEven: 'パーセーブ戦略 (Even)',
    threeShotTooltip: '広いフェアウェイへレイアップ',
    practiceShotSim: '練習ショットシミュレーター',
    practiceShotSub: 'スイング出力やスライス・フックを指定して試打',
    hitBallCta: '打ってみる ⚡',
    pureStrikeLie: 'クリーンライ',
    liePenaltySuffix: 'ライ補正',
    lieTee: 'Tee',
    lieFairway: 'Fairway',
    lieRough: 'Rough',
    lieBunker: 'Bunker',
    lieGreen: 'Green',
    altLabel: '代替',
    shot1TeeToTarget: '第1打: ティーショット',
    shot2BirdiePutt: '第2打: バーディパット',
    feetUnit: 'フィート',
    onePuttWindow: '1パット圏内',
    slopeWord: '傾斜',
    targetPinPos: 'ターゲット位置',
    attackPin: 'ピン狙い',
    clickMapAdjust: 'マップをクリックして調整',
    layupSpotBtn: '1. レイアップ地点',
    greenPitchBtn: '2. グリーンオン地点',
    shot1TeeLayup: '第1打: レイアップ',
    shot2GreenPitch: '第2打: アプローチ',
    shot3ParPutt: '第3打: パーパット',
    twoPuttTarget: '2パット狙い',
    presetLayupZones: '推奨レイアップゾーン',
    windWord: '風',
    windSpeedLabel: '風速',
    windFromDir: '風向',
    windCalmMorning: '穏やかな朝',
    windGulfBreeze: 'タイ湾の微風',
    windAfternoonGusts: '午後の突風',
    windMonsoonSquall: 'スコール強風',

    courseIntelligence: 'コース詳細解析',
    caddieNotesSlope: 'キャディメモ＆グリーン傾斜',
    tabStrategy: '攻略',
    tabElevation: '高低差',
    tabHazards: 'ハザード',
    tabLore: '歴史',
    tourCaddieAdvice: 'ツアーキャディ・アドバイス',
    expandLabel: '展開',
    collapseLabel: '閉じる',
    greenContourSlopeTitle: 'グリーン傾斜＆形状',
    inspectSlopeBtn: '傾斜を見る',
    depthLabel: '奥行き',
    widthLabel: '幅',
    stimpLabel: 'スティンプ',
    fallLineBreak: 'フォールライン / 曲がり:',
    elevImpactTitle: '高低差による飛距離への影響',
    championshipHeritage: 'トーナメント開催史',
    dangerHigh: '高リスク',
    dangerMedium: '中リスク',
    dangerLow: '低リスク',
    hazardsOnHole: '個のハザード',
    clubChoiceLabel: '選択クラブ:',
    elevProfileTitle: '高低差プロファイル',
    teeVsTargetVsGreen: 'ティー・目標・グリーンの標高比較',
    crossSectionLabel: '断面図',
    clickCurveSetTarget: '曲線をクリックして目標を設定',
    resetPinBtn: 'ピンへ戻す',

    greenContourModalSub: '3Dグリーン傾斜＆パット解析',
    greenTelemetryTitle: 'グリーン・テレメトリ',
    stimpmeterLabel: 'スティンプメーター',
    slopeGradeLabel: '平均傾斜',
    elevChangeLabel: '高低差',
    dailyPinPosition: '本日のピン位置',
    centerB2Label: 'センター B2',
    tapGreenBreakHint: 'グリーン上の任意の場所をタップしてパットの曲がりと距離を確認',
    approachTargetTitle: 'アプローチ距離',
    greenDepthLabel: 'グリーン奥行き',
    greenWidthLabel: 'グリーン幅',
    selectedPuttLine: '選択中のパットライン',
    greenLegendNote: '深いエメラルド（低い手前）からアンバーゴールド（高い尾根）への色変化で傾斜を直感的に把握できます。',

    opsAdminSub: 'コース運営管理ダッシュボード',
    opsDailyPinTitle: '本日のピンポジション設定',
    opsHolePinZone: 'ピンゾーン',
    frontPinLabel: 'フロントピン',
    frontPinSub: '手前から攻めやすい位置',
    centerPinLabel: 'センター (B2) — 標準位置',
    centerPinSub: 'バランス良く狙える中央エリア',
    backPinLabel: 'バックピン',
    backPinSub: '奥の棚へのフルキャリーが必要',
    stimpmeterSpeedLabel: 'スティンプ速度設定',
    courseStatusLabel: 'コース営業状況',
    statusOpenPlay: '通常営業中',
    statusTournamentPace: 'トーナメント進行',
    statusCartPathOnly: 'カート道路のみ走行可',
    publishLiveBtn: '全プレーヤーへ即時配信する',

    controlsGuideTitle: '操作＆ナビゲーションガイド',
    controlsGuideSub: '2D・3Dマップにおけるキーボード、マウス、タッチ操作一覧',
    tabMobileTouch: 'モバイル＆タッチ',
    tab2DSatellite: '2D衛星マップ',
    tab3DPhoto: '3Dフォト地形',
    pressEscPrefix: '押す:',
    toCloseSuffix: 'で閉じる',
    mobileGesturesTitle: 'モバイル・タッチ操作',
    moveCrosshair: '狙い地点の移動',
    moveCrosshairDesc: 'フェアウェイやグリーン上をタップすると、着弾目標をその位置へ移動します。',
    singleTap: 'シングルタップ',
    panHole: 'ホール周辺のスクロール',
    panHoleDesc: '1本指でドラッグしてティー、池、グリーンを確認します。',
    oneFingerDrag: '1本指ドラッグ',
    zoomInOut: '拡大・縮小',
    zoomInOutDesc: '2本指でピンチ操作してバンカーやグリーンの詳細を拡大します。',
    pinchZoom: 'ピンチ操作',
    panelToolsTitle: '画面＆コースツール',
    cleanViewportTitle: '表示モード切替',
    cleanViewportDesc: '2D衛星・3D地形の切り替えやグリーン傾斜図、キャディHUDを開けます。',
    strip18Title: '下部 1–18 ホールバー',
    strip18Desc: '下部バーの番号1〜18をタップして即座に別ホールへ移動します。',
    keyNav2DTitle: '2Dマップのキーボード移動',
    panNorth: '北へ移動（上）',
    panSouth: '南へ移動（下）',
    panWest: '西へ移動（左）',
    panEast: '東へ移動（右）',
    orWord: 'または',
    turboBoost: '高速移動 (2倍速)',
    mouseActions2DTitle: '2Dマウス操作',
    setAimPoint: 'ターゲット地点の設定',
    setAimPointDesc: '任意の場所をクリックして正確なキャリー距離を計算',
    clickTap: 'クリック / タップ',
    scrollPinchDesc: 'マウスホイールまたはトラックパッドで拡大縮小',
    scrollPinch: 'スクロール',
    flight3DTitle: '3Dカメラのフライト移動',
    flyForward: '前進',
    flyForwardSub: 'カメラ向きへ',
    flyBackward: '後退',
    flyBackwardSub: 'カメラ反対へ',
    strafeLeft: '左へ平行移動',
    strafeLeftSub: '左方向',
    strafeRight: '右へ平行移動',
    strafeRightSub: '右方向',
    rotateTilt3DTitle: '3Dカメラ回転＆チルト',
    rotateLeft: '左回転',
    rotateRight: '右回転',
    pitchDown: '見下ろす',
    pitchUp: '見上げる',
    zoomIn: 'ズームイン',
    zoomOut: 'ズームアウト',
    cinematicPresets3DTitle: '3Dシネマティック視点',
    orbit360Title: '360°自動旋回フライオーバー',
    orbit360Desc: '3Dツールバーの360°旋回でグリーン周辺を一周',
    manualControlTitle: '即座に手動操作へ復帰',
    manualControlDesc: '移動キーを押すと自動飛行から手動カメラへ切り替わります',
    controlsFooterNote: '入力欄を選択していない状態でキーボード操作が有効になります。',
    gotItBtn: '閉じる',

    practiceStudioTitle: '練習ショットスタジオ',
    fullHoleSim: 'ホール通しシミュレーション',
    shotHistoryTitle: 'ショット履歴',
    currentAimTarget: '現在のターゲット距離',
    aimedAtCup: 'カップ狙い',
    customAim: 'カスタム目標',
    aimPinLabel: 'ピンへ戻す',
    simulatedCarry: '予想キャリー',
    puttingStrokePower: 'パット強さ',
    swingPowerLabel: 'スイング強度',
    shotShapeLabel: '弾道（球筋）',
    deadStraight: 'ストレート',
    curvesRight: '右曲がり',
    curvesLeft: '左曲がり',
    shapeHook: 'フック',
    shapeDraw: 'ドロー',
    shapeStraight: 'ストレート',
    shapeFade: 'フェード',
    shapeSlice: 'スライス',
    ballInFlight: 'ボール飛行中...',
    hitShotLabel: 'ショット実行',
    inCupBadge: 'カップイン',
    carryCap: 'キャリー',
    lateralCap: '左右ブレ',
    remainingCap: '残り距離',
    obLostTitle: 'OB（アウト・オブ・バウンズ）',
    retakePenaltyCta: '打ち直し (+1ペナルティ)',
    playNextShotLabel: '次のショットへ',
    holeFinishedPrefix: 'ホール完了打数:',
    playAgainTeeCta: 'ティーからやり直す',
    retakeBtn: '打ち直す',
    replayBtn: 'リプレイ',
    resetTeeBtn: 'ティーへ戻す',
    useOptimalBtn: '推奨値を使用',
    clubSelectedLabel: '使用クラブ',
    typicalLabel: '標準飛距離',
    estCarryLabel: '予想キャリー',
    puttGreenBtn: 'グリーンパット練習',
    puttRollNote: 'グリーン上では空中弾道なしで芝目を転がります。',
    turfRollUnaffected: '風の影響なし',
    rollPuttBtn: 'パットを打つ',
    hitBallBtn: 'ショットを打つ',

    mapOverlaysTitle: 'マップオーバーレイ',
    goldFlightArc: 'ゴールド弾道線',
    yardageRings: '距離リング',
    hazardPolygons: 'ハザード境界',
    cameraFocusTitle: 'カメラ視点',
    fullHoleView: 'ホール全体表示',
    teeBoxLabel: 'ティーグラウンド',
    targetZoneLabel: 'ターゲット地点',
    greenPinLabel: 'グリーン＆ピン',
    practiceActiveBtn: '練習モード中',
    practiceShotBtn: '練習ショット',
    yardageHazardAnalysis: '距離＆ハザード分析',
    targetCarryLabel: '目標キャリー',
    bunkerLabel: 'バンカー',
    waterLabel: 'ウォーター',
    layupTag: '1. レイアップ',
    pitchTag: '2. アプローチ',
    cupTag: '3. カップ',
    pinTag: 'PIN',
    teeTag: 'TEE',

    mesh3DPreviewTitle: '3D フォトリアリスティックプレビュー',
    switchTo2DSat: '2D衛星マップへ切替',
    viewTeeBtn: 'Tee',
    puttLineBtn: 'パット線',
    viewGreenBtn: 'Green',
    viewAerialBtn: '俯瞰',
    orbit360Btn: '360°旋回',
    stopOrbitBtn: '停止',
    tiltLabel: '角度',
    resetHoleBtn: 'リセット',
    tracingRoll: 'パット転がり解析中',
    tracingFlight: '弾道トレース中',
    rolloutLabel: '転がり距離',
    carryLabel: 'キャリー',
    profileLabel: '状態',
    clampedTurf: '芝面密着',
    apexLabel: '最高到達点',
    speedLabel: '初速',
    holeCompletedBadge: 'ホールアウト',
    shotResultTitle: 'ショット結果',
    outOfBoundsAlert: '⚠️ OB (+1ペナルティ)',
    hazardDropLabel: 'ドロップ処置',
    obRulesNote: 'ゴルフ規則：OBの場合は1罰打を付加して元の場所から打ち直します。',
    retakePlus1: '打ち直し (+1打)',
    restartHoleBtn: 'ホールをやり直す',
    distanceToPinLabel: 'ピンまで残り:',
    tryAgainBtn: 'やり直す',
    terrain3dNote: '実測地形データに基づく3D高低差およびハザード情報',
    netElevLabel: '高低差',
    planCta: '計画',
    clickPlanShot: 'クリックしてショット計画',
    loading3DMesh: '3Dフォトリアリスティック地形を読み込み中',
    returning2DSat: '2D衛星ビューへ戻っています',
    teeElevLabel: 'ティー標高',
    elevChangeShort: '高低差',
    terrainLabel: '3D地形',
    calibratedLabel: '準備完了',
    streamingLabel: '読込中',
  },

  ko: {
    view2D: '2D 지도',
    view3D: '3D 지형',
    greenContour: '그린 경사',
    caddieHud: '캐디 HUD',
    courseOps: '코스 운영',
    controls: '조작 안내',
    home: '홈',
    bookTeeTime: '티타임 예약',
    clubCommand: '클럽 커맨드',
    mobileView: '모바일',
    pcView: 'PC 화면',
    holePrefix: 'HOLE',
    parLabel: 'PAR',
    ydsLabel: 'YDS',
    shotPlannerBtn: '샷 플래너',
    caddieInfoBtn: '캐디 정보',
    switchToDesktopPc: 'PC / 카트 태블릿 화면으로 전환',
    bookShort: '예약',

    hudTitle: '캐디 & 플레이어 컴패니언 HUD',
    tabScorecard: '스코어 & 거리',
    tabDining: '라운드 식음료',
    tabMarshal: '마샬 호출',
    tabCaddieTip: '캐디 & 팁',
    front: '프론트',
    center: '센터',
    back: '백',
    liveScorecard: '실시간 스코어카드',
    toPar: '투파',
    callMarshal: '마샬 호출',
    orderFb: '식음료 주문',
    outNine: 'OUT 1–9',
    inNine: 'IN 10–18',
    scoreLabel: '스코어',
    pinZoneLabel: '핀 구역',
    kitchenTargetLabel: '배달 주방:',
    itemsSelectedSuffix: '개 선택됨',
    ordersCountSuffix: '건',
    ticketsCountSuffix: '건',
    activeHoleLabel: '현재 홀',
    selectDispatchReason: '호출 사유 선택',
    detailsForMarshal: '마샬 전달 상세 메모',
    liveMarshalQueue: '실시간 마샬 출동 현황',
    balanceDueLabel: '미정산 잔액',
    noChargesYet: '청구된 내역이 없습니다.',
    kaffKoffKiosksBtn: 'Kaff & Koff / 그늘집 9·14번홀',
    chaletBtn: 'The Chalet 레스토랑',
    clearSelectedItems: '선택 항목 비우기',

    lockerNumber: '라커 번호',
    cartNumber: '카트 번호',
    golferName: '골퍼 성명',
    quickRoundMenu: '코스 내 간편 주문 (Kaff & Koff / 그늘집 9·14번홀)',
    chaletPreOrderMenu: 'The Chalet 레스토랑 (사전 주문 / 라운드 후)',
    deliveryTurnHouse: '그늘집 키오스크 배달',
    deliveryPostRound: '18번홀 종료 후 테이블 예약',
    addToOrder: '담기',
    submitOrder: '주방으로 주문 전송',
    activeOrders: '실시간 주문 현황',
    statusPending: '접수 대기',
    statusCooking: '조리 중',
    statusReady: '준비 완료',
    statusDelivered: '전달 완료',
    etaMins: '분 예상',

    issueSlowPlay: '앞팀 경기 지연 (슬로우 플레이)',
    issueCartIssue: '골프 카트 고장',
    issueIceTowel: '얼음 및 냉타월 추가 요청',
    issueMedical: '응급 의료 지원 요청',
    dispatchMarshal: '마샬 즉시 출동 요청',
    ticketOpen: '접수됨',
    ticketInProgress: '이동 중',
    ticketResolved: '처리 완료',

    assignedCaddie: '전담 캐디 프로필',
    digitalTipTitle: '디지털 캐디 팁 (라커 합산 청구)',
    customAmount: '직접 입력 (THB)',
    sendTip: '디지털 팁 전송',
    lockerBillTotal: '현재 라커 청구 합계',

    bookingTitle: '날짜, 요금제 및 티타임 선택',
    closedMondayNotice: '매주 월요일 휴장 — 코스 정비',
    minTwoPlayersError: '알파인 규정: 최소 2인 이상 예약 필수 (1인 플레이 및 갤러리 도보 불가). 캐디 및 카트 의무.',
    visitorRate: '비회원 (Visitor)',
    membersGuestRate: '회원 동반 게스트',
    peakRateBadge: '피크 챔피언십 요금',
    smartOffPeakBadge: 'AI 스마트 비수기 (-17%)',
    standardRateBadge: '일반 요금',
    selectPreferredCaddie: '선호 캐디 선택 (언어 지원)',
    confirmBooking: '티타임 예약 확정',
    mandatoryPolicyNote: '캐디(฿400) & 카트(฿800/인) 의무 • 최소 2인 이상',
    operatingScheduleLabel: '화–일 운영 시간 (06:00–20:00)',
    weekendHolidayLabel: '주말 / 공휴일',
    weekdayLabel: '주중',
    golfersMin2Label: '인원 (최소 2인)',
    leadGolferNameLabel: '대표 골퍼 성명',
    phoneLineLabel: '연락처 / LINE ID',
    aiDynamicSlotsTitle: 'AI 다이나믹 요금 티타임',
    liveYieldActive: '실시간 요금 적용',
    rateBreakdownTitle: '공식 알파인 요금 내역 (THB)',
    greenFeeLabel: '그린피 (Green Fee)',
    aiDiscountLabel: 'AI 비수기 할인',
    mandatoryCartLabel: '골프 카트 (의무)',
    mandatoryCaddieLabel: '캐디피 (의무)',
    clubRentalLabel: '클럽 렌탈 (선택)',
    ownClubsOption: '개인 클럽 지참 (฿0)',
    standardRentalOption: '스탠다드 렌탈 세트 (฿1,500 / 인)',
    tourRentalOption: '투어 프로 렌탈 세트 (฿2,000 / 인)',
    totalThbLabel: '총 합계 (THB)',
    recommendedTipNote: '권장 캐디 팁: ฿400–฿500+',
    bookingConfirmedTitle: '티타임 예약 확정 및 CRM 연동 완료',

    commandTitle: '알파인 엔터프라이즈 통합 관제실',
    tabFleet: '카트 관제 & 진행',
    tabKds: '주방 디스플레이 (KDS)',
    tabCrm: '회원 CRM',
    tabRevenue: '매출 & 수익 분석',
    tabLeaderboard: '토너먼트 리더보드',
    liveSimulation: '실시간 시뮬레이션',
    stopLiveSimulation: '시뮬레이션 중지',
    geofenceActive: '자동 속도 제한 10 km/h',
    exportCsv: 'POS / 회계 CSV 내보내기',
    clubhouseTvMode: '클럽하우스 TV 모드',
    exitTvMode: 'TV 모드 종료',
    fleetBenchmarkTitle: '전 홀 카트 관제 & 경기 속도 기준 (목표 4시간 15분)',
    activeCartFleet: '운행 중인 카트',
    gpsSpeedSynced: 'GPS / 지오펜스 속도 연동',
    golferDispatchQueue: '골퍼 호출 접수 현황',
    acceptDispatch: '출동 수락',
    resolveTicket: '완료 처리',
    colCart: '카트',
    colHole: '홀',
    colFlight: '팀명',
    colElapsedTarget: '경과 / 목표',
    colSpeedGeofence: '속도 / 제한',
    colPace: '진행 속도',
    paceSlow: '지연 (>4h15m)',
    paceWatch: '주의',
    paceOnPace: '정상 진행',
    kdsChaletTitle: '1. The Chalet 레스토랑',
    kdsKaffTitle: '2. Kaff & Koff',
    kdsKiosksTitle: '3. 그늘집 키오스크 (5·9·14번홀)',
    kdsNoTickets: '대기 중인 주방 주문이 없습니다.',
    crmAllMembers: '전체 회원',
    crmSearchPlaceholder: '이름, 회원코드, 연락처 검색...',
    crmColCode: '회원코드',
    crmColNameContact: '성명 & 연락처',
    crmColTier: '등급',
    crmColRounds: '라운드',
    crmColTotalSpend: '총 이용금액',
    crmColPreferredCaddie: '전담 캐디',
    crmColLineAction: 'LINE OA 발송',
    revTotalDaily: '금일 총 매출',
    revGreenFees: '그린피 매출',
    revCartsCaddies: '카트 & 캐디 매출',
    revChaletDining: 'The Chalet 식음',
    revKaffKiosks: 'Kaff & Koff + 그늘집',
    revHourlyUtilTitle: '시간대별 코스 가동률 (06:00 – 14:00)',
    revYieldSimTitle: 'AI 다이나믹 수익 시뮬레이터',
    revYieldSimDesc: '비수기 낮 시간대 요금 탄력성 시뮬레이션 (+18% ~ +25% 매출 상승)',
    lbTitle: '알파인 챔피언십 실시간 리더보드 (Par 72)',
    lbSub: '캐디 HUD 스코어카드와 실시간 동기화',

    heritageToggleTitle: '챔피언 헤리티지 라인',
    heritageSubtitle: '조니워커 클래식 우승 공략',
    applyHeritageTarget: '프로 타겟 적용',

    weatherLighting: '날씨 및 조명',
    timeOfDay: '시간대',
    sunAngle: '태양 고도',
    shadowCast: '그림자 방향',
    morningFog: '아침 안개',
    rainEffect: '비',
    clearSky: '맑음',
    resetLabel: '초기화',
    lightLabel: '조도',
    atmosphericEffects: '기상 효과',

    smartClubEngine: '스마트 클럽 추천',
    optimalClub: '추천 클럽',
    currentLie: '현재 라이',
    playsLike: '보정 거리',

    selectExperienceTitle: '디스플레이 환경 선택',
    selectExperienceSubtitle: '골프 카트 장착 태블릿과 카트에서 떨어져 이동할 때 쓰는 모바일 화면 모두에 최적화되어 있습니다.',
    recommendedBadge: '카트 태블릿 · 추천',
    pocketBadge: '모바일 컴패니언',
    cartTabletTitle: '카트 태블릿 & 클럽하우스 모드',
    cartTabletSubtitle: '카트 거치대 및 프로 브리핑을 위한 풀 와이드스크린 화면',
    cartTabletFeature1: '2D 위성 지도 및 실사 3D 지형 데이터를 한눈에 확인',
    cartTabletFeature2: '스마트 클럽 추천, 그린 경사도 및 클럽 통합 관제 기능 탑재',
    cartTabletFeature3: '카트 가로 거치 및 터치 줌 제스처 완벽 지원',
    cartTabletCta: '카트 태블릿 모드로 시작',
    mobileCompanionTitle: '골퍼 모바일 모드',
    mobileCompanionSubtitle: '카트에서 벗어나 샷 지점으로 걸어갈 때 바로 보는 휴대용 화면',
    mobileFeature1: '페어웨이와 그린 위에서 한 손으로 핀 거리 및 공략 확인',
    mobileFeature2: '그늘집 주문, 마샬 호출, 캐디 팁 결제를 모바일에서 즉시 실행',
    mobileFeature3: '상단 바에서 언제든 태블릿 모드로 전환 가능',
    mobileCompanionCta: '모바일 모드로 시작',
    keepCurrentDisplay: '현재 화면 모드 유지',

    welcomeOfficialBadge: '알파인 공식 3D 디지털 트윈',
    welcomeHeroLine1: '모든 홀을 완벽 공략',
    welcomeHeroLine2: '티오프 전 스마트 전략',
    welcomeHeroSub: '18개 챔피언십 홀의 3D 지형과 위성 지도, 경사·풍향 기반 클럽 추천, 회원 카드 연동 라커 자동 정산까지 한 번에 이용하세요.',
    welcomeLaunch3D: '3D 코스 탐험 시작',
    welcomeBookTee: '티타임 직접 예약',
    welcome2DSatellite: '2D 위성 지도',
    welcomeFeat1Title: '18홀 전 홀 지원',
    welcomeFeat2Title: '보정 거리 텔레메트리',
    welcomeFeat2Sub: '경사·라이·바람 실시간 반영',
    welcomeFeat3Title: '데일리 핀 위치',
    welcomeFeat3Sub: '그린 구역 및 스팀프 연동',
    welcomeFeat4Title: '다이렉트 티타임 예약',
    welcomeFeat4Sub: '회원 우대 요금 & 캐디 매칭',
    welcomeNav3D: '3D 탐험',
    welcomeNavPlanner: '샷 플래너',
    welcomeNavTeeTimes: '티타임',
    welcomeNavCaddie: '캐디 HUD',
    welcomeNavContour: '그린 경사',
    holesCountLabel: '18홀',
    yardsWord: '야드',
    quickJumpTitle: '홀 바로가기 (1–18)',
    displayModeLabel: '화면 모드',
    cartMobilePicker: '카트 / 모바일 선택',
    cartPcShort: '카트 / PC',
    stimpBreakSub: '스팀프 & 브레이크',
    folioHudSub: '정산 & 라이브 HUD',
    viewLabel: '뷰',
    photoGreenShort: '그린',
    photoClubhouseShort: '클럽하우스',
    photoAerialShort: '항공뷰',

    memberLoginBtn: '회원 로그인',
    memberPassActive: '회원 패스',
    memberModalTitle: '알파인 회원 패스 & 카드 정산',
    memberModalSubtitle: '회원 번호 또는 라커 번호로 로그인하여 카트, 담당 캐디, 등록된 카드를 연동하세요.',
    memberIdLabel: '회원 번호 또는 라커 번호',
    memberPinLabel: '4자리 PIN 번호',
    memberQuickPasses: '데모 회원 빠른 로그인',
    memberSignInCta: '회원 패스 인증',
    memberSignOutCta: '로그아웃',
    memberCardOnFile: '등록 신용카드',
    memberCreditAccount: '회원 후불 계정',
    memberLockerCashier: '라커 데스크 정산',
    settleFolioCta: '라커 청구 내역 결제 승인',
    folioSettledLabel: '결제 완료',
    manageCardCta: '카드 변경',
    memberSystemBadge: '알파인 회원 및 자동 정산 시스템',
    clubSettlementTitle: '클럽 결제 및 자동 정산 수단',
    cardEditorNotice: '등록 카드 정보 변경 (암호화된 토큰만 저장)',
    cancelLabel: '취소',
    saveCardToken: '카드 저장',
    folioBalanceTitle: '라커 잔액',

    shotTrajectoryTitle: '샷 탄도 & 보정 거리 플래너',
    selectHoleStrategy: '홀 공략 전략 선택',
    targetLabel: '목표:',
    twoShotRun: '2샷 공략',
    birdieHunt: '버디 공략 (-1)',
    twoShotTooltip: '핀 직접 공략 (공격적)',
    threeShotRun: '3샷 안전 공략',
    tacticalParEven: '안정적 파 세이브 (Even)',
    threeShotTooltip: '페어웨이 안전 레이업',
    practiceShotSim: '연습 샷 시뮬레이터',
    practiceShotSub: '스윙 강도와 슬라이스/훅 구질을 직접 테스트',
    hitBallCta: '샷 테스트 ⚡',
    pureStrikeLie: '깔끔한 라이 (보정 없음)',
    liePenaltySuffix: '라이 패널티',
    lieTee: 'Tee',
    lieFairway: 'Fairway',
    lieRough: 'Rough',
    lieBunker: 'Bunker',
    lieGreen: 'Green',
    altLabel: '대체',
    shot1TeeToTarget: '샷 1: 티샷 목표',
    shot2BirdiePutt: '샷 2: 버디 퍼트',
    feetUnit: '피트',
    onePuttWindow: '원퍼트 거리',
    slopeWord: '경사',
    targetPinPos: '목표 핀 위치',
    attackPin: '핀 직접 공략',
    clickMapAdjust: '지도를 클릭해 위치 조정',
    layupSpotBtn: '1. 레이업 지점',
    greenPitchBtn: '2. 그린 공략 지점',
    shot1TeeLayup: '샷 1: 티 레이업',
    shot2GreenPitch: '샷 2: 그린 어프로치',
    shot3ParPutt: '샷 3: 파 퍼트',
    twoPuttTarget: '투퍼트 파 목표',
    presetLayupZones: '추천 레이업 지점',
    windWord: '바람',
    windSpeedLabel: '풍속',
    windFromDir: '풍향',
    windCalmMorning: '잔잔한 아침',
    windGulfBreeze: '타이만 산들바람',
    windAfternoonGusts: '오후 돌풍',
    windMonsoonSquall: '강풍 스콜',

    courseIntelligence: '코스 상세 분석',
    caddieNotesSlope: '캐디 노트 & 그린 경사도',
    tabStrategy: '공략',
    tabElevation: '고저차',
    tabHazards: '해저드',
    tabLore: '역사',
    tourCaddieAdvice: '투어 캐디 어드바이스',
    expandLabel: '펼치기',
    collapseLabel: '접기',
    greenContourSlopeTitle: '그린 경사 & 등고선',
    inspectSlopeBtn: '경사 상세보기',
    depthLabel: '길이',
    widthLabel: '너비',
    stimpLabel: '스팀프',
    fallLineBreak: '폴라인 / 브레이크:',
    elevImpactTitle: '고저차가 비거리에 미치는 영향',
    championshipHeritage: '챔피언십 히스토리',
    dangerHigh: '위험 높음',
    dangerMedium: '보통',
    dangerLow: '낮음',
    hazardsOnHole: '개 해저드',
    clubChoiceLabel: '사용 클럽:',
    elevProfileTitle: '고저차 단면 프로파일',
    teeVsTargetVsGreen: '티박스 · 타겟 · 그린 높이 비교',
    crossSectionLabel: '단면도',
    clickCurveSetTarget: '그래프를 클릭해 타겟 설정',
    resetPinBtn: '핀으로 초기화',

    greenContourModalSub: '3D 그린 경사 & 브레이크 분석',
    greenTelemetryTitle: '그린 텔레메트리',
    stimpmeterLabel: '스팀프미터',
    slopeGradeLabel: '평균 경사도',
    elevChangeLabel: '고저 변화',
    dailyPinPosition: '오늘의 핀 위치',
    centerB2Label: '센터 B2',
    tapGreenBreakHint: '그린 표면을 탭하여 핀까지의 거리와 퍼팅 브레이크를 미리 확인하세요',
    approachTargetTitle: '어프로치 타겟',
    greenDepthLabel: '그린 세로 길이',
    greenWidthLabel: '그린 가로 폭',
    selectedPuttLine: '선택된 퍼팅 라인',
    greenLegendNote: '깊은 에메랄드(낮은 앞쪽)에서 앰버 골드(높은 능선)로의 색상 변화를 통해 그린 경사를 한눈에 파악할 수 있습니다.',

    opsAdminSub: '코스 운영 관리자 대시보드',
    opsDailyPinTitle: '데일리 핀 위치 설정',
    opsHolePinZone: '홀 핀 구역',
    frontPinLabel: '프론트 핀',
    frontPinSub: '공략하기 유리한 앞쪽 핀 (짧은 캐리)',
    centerPinLabel: '센터 (B2) — 챔피언십 골드',
    centerPinSub: '균형 잡힌 중앙 그린 위치',
    backPinLabel: '백 핀',
    backPinSub: '깊은 뒷단 배치 (풀 캐리 필요)',
    stimpmeterSpeedLabel: '그린 스피드 (스팀프)',
    courseStatusLabel: '코스 운영 상태',
    statusOpenPlay: '정상 오픈',
    statusTournamentPace: '토너먼트 페이스',
    statusCartPathOnly: '카트 도로 전용',
    publishLiveBtn: '모든 골퍼에게 즉시 적용',

    controlsGuideTitle: '조작 및 내비게이션 안내',
    controlsGuideSub: '2D 및 3D 카메라 모드용 키보드, 마우스, 터치 조작 안내',
    tabMobileTouch: '모바일 & 터치',
    tab2DSatellite: '2D 위성 지도',
    tab3DPhoto: '3D 실사 지형',
    pressEscPrefix: '닫기:',
    toCloseSuffix: '키 입력',
    mobileGesturesTitle: '모바일 제스처: 탭 및 드래그',
    moveCrosshair: '타겟 위치 이동',
    moveCrosshairDesc: '페어웨이, 그린 또는 러프를 탭하면 착지 목표 지점이 이동합니다.',
    singleTap: '한 번 탭',
    panHole: '홀 주변 화면 이동',
    panHoleDesc: '한 손가락으로 지도를 드래그하여 티박스, 해저드, 그린을 살펴보세요.',
    oneFingerDrag: '1손가락 드래그',
    zoomInOut: '확대 / 축소',
    zoomInOutDesc: '두 손가락으로 핀치 줌하여 그린과 벙커 주변을 자세히 확인하세요.',
    pinchZoom: '핀치 줌',
    panelToolsTitle: '패널 및 코스 도구',
    cleanViewportTitle: '뷰포트 전환',
    cleanViewportDesc: '2D 위성과 3D 지형을 자유롭게 전환하고 그린 경사 및 캐디 HUD를 열 수 있습니다.',
    strip18Title: '하단 1–18홀 바',
    strip18Desc: '하단 홀 번호(1–18)를 탭해 원하는 홀로 즉시 이동하세요.',
    keyNav2DTitle: '2D 키보드 카메라 이동',
    panNorth: '북쪽 / 위로 이동',
    panSouth: '남쪽 / 아래로 이동',
    panWest: '서쪽 / 왼쪽 이동',
    panEast: '동쪽 / 오른쪽 이동',
    orWord: '또는',
    turboBoost: '고속 이동 부스트 (2×)',
    mouseActions2DTitle: '2D 마우스 동작',
    setAimPoint: '조준 지점 설정',
    setAimPointDesc: '페어웨이나 그린 클릭 시 정확한 거리와 캐리를 즉시 계산',
    clickTap: '클릭 / 탭',
    scrollPinchDesc: '마우스 휠 스크롤 또는 트랙패드 핀치',
    scrollPinch: '스크롤 / 핀치',
    flight3DTitle: '3D 시점 비행 이동',
    flyForward: '전진 비행',
    flyForwardSub: '카메라 방향',
    flyBackward: '후진 비행',
    flyBackwardSub: '카메라 반대 방향',
    strafeLeft: '왼쪽 이동',
    strafeLeftSub: '좌측 평행 이동',
    strafeRight: '오른쪽 이동',
    strafeRightSub: '우측 평행 이동',
    rotateTilt3DTitle: '3D 회전 및 상하 틸트',
    rotateLeft: '왼쪽 회전',
    rotateRight: '오른쪽 회전',
    pitchDown: '아래로 숙이기',
    pitchUp: '위로 올리기',
    zoomIn: '확대',
    zoomOut: '축소',
    cinematicPresets3DTitle: '3D 시네마틱 프리셋',
    orbit360Title: '360° 자동 회전 비행',
    orbit360Desc: '3D 툴바의 360° 회전을 클릭해 그린 주변을 감상하세요',
    manualControlTitle: '즉시 수동 전환',
    manualControlDesc: '이동 키를 누르면 즉시 직접 카메라를 제어합니다',
    controlsFooterNote: '입력창이 선택되지 않은 상태에서 키보드 단축키가 작동합니다.',
    gotItBtn: '확인',

    practiceStudioTitle: '연습 샷 스튜디오',
    fullHoleSim: '홀 전체 실전 시뮬레이션',
    shotHistoryTitle: '샷 기록',
    currentAimTarget: '현재 조준 목표',
    aimedAtCup: '홀컵 조준',
    customAim: '사용자 지정 목표',
    aimPinLabel: '핀 조준',
    simulatedCarry: '예상 캐리',
    puttingStrokePower: '퍼팅 스트로크 강도',
    swingPowerLabel: '스윙 파워',
    shotShapeLabel: '구질 (Shot Shape)',
    deadStraight: '직선 구질',
    curvesRight: '우측 휨',
    curvesLeft: '좌측 휨',
    shapeHook: '훅',
    shapeDraw: '드로우',
    shapeStraight: '스트레이트',
    shapeFade: '페이드',
    shapeSlice: '슬라이스',
    ballInFlight: '볼 비행 중...',
    hitShotLabel: '샷 실행',
    inCupBadge: '홀인!',
    carryCap: '캐리',
    lateralCap: '좌우 편차',
    remainingCap: '남은 거리',
    obLostTitle: 'OB (아웃 오브 바운즈)',
    retakePenaltyCta: '다시 치기 (+1 벌타)',
    playNextShotLabel: '다음 샷 진행',
    holeFinishedPrefix: '홀 완료 타수:',
    playAgainTeeCta: '티박스에서 다시 플레이',
    retakeBtn: '다시 치기',
    replayBtn: '리플레이',
    resetTeeBtn: '티박스 초기화',
    useOptimalBtn: '추천값 적용',
    clubSelectedLabel: '선택 클럽',
    typicalLabel: '평균 비거리',
    estCarryLabel: '예상 캐리',
    puttGreenBtn: '그린 퍼트 연습',
    puttRollNote: '그린 위에서는 공중 탄도 없이 잔디 결을 따라 굴러갑니다.',
    turfRollUnaffected: '바람 영향 없음',
    rollPuttBtn: '퍼팅 굴리기',
    hitBallBtn: '볼 치기',

    mapOverlaysTitle: '지도 레이어',
    goldFlightArc: '골드 탄도선',
    yardageRings: '거리 원형 가이드',
    hazardPolygons: '해저드 영역 표시',
    cameraFocusTitle: '카메라 포커스',
    fullHoleView: '홀 전체 보기',
    teeBoxLabel: '티박스',
    targetZoneLabel: '타겟 지점',
    greenPinLabel: '그린 & 핀',
    practiceActiveBtn: '연습 모드 실행 중',
    practiceShotBtn: '연습 샷',
    yardageHazardAnalysis: '거리 & 해저드 분석',
    targetCarryLabel: '목표 캐리',
    bunkerLabel: '벙커',
    waterLabel: '워터 해저드',
    layupTag: '1. 레이업',
    pitchTag: '2. 어프로치',
    cupTag: '3. 홀컵',
    pinTag: 'PIN',
    teeTag: 'TEE',

    mesh3DPreviewTitle: '3D 실사 지형 미리보기',
    switchTo2DSat: '2D 위성 지도로 전환',
    viewTeeBtn: 'Tee',
    puttLineBtn: '퍼트 라인',
    viewGreenBtn: 'Green',
    viewAerialBtn: '항공뷰',
    orbit360Btn: '360° 회전',
    stopOrbitBtn: '회전 중지',
    tiltLabel: '기울기',
    resetHoleBtn: '홀 초기화',
    tracingRoll: '퍼팅 구름 추적 중',
    tracingFlight: '탄도 비행 추적 중',
    rolloutLabel: '구름 거리',
    carryLabel: '캐리',
    profileLabel: '상태',
    clampedTurf: '지면 밀착',
    apexLabel: '최고 고도',
    speedLabel: '볼 스피드',
    holeCompletedBadge: '홀 완료',
    shotResultTitle: '샷 결과',
    outOfBoundsAlert: '⚠️ OB (+1 벌타)',
    hazardDropLabel: '해저드 드롭',
    obRulesNote: '골프 규칙: OB 발생 시 1벌타를 추가하고 이전 위치에서 다시 샷을 진행합니다.',
    retakePlus1: '재시도 (+1벌타)',
    restartHoleBtn: '홀 재시작',
    distanceToPinLabel: '핀까지 남은 거리:',
    tryAgainBtn: '다시 시도',
    terrain3dNote: '실제 등고선 및 해저드 고저가 반영된 3D 지형 정보',
    netElevLabel: '고도차',
    planCta: '플랜',
    clickPlanShot: '클릭하여 샷 계획',
    loading3DMesh: '3D 실사 지형 데이터 로딩 중',
    returning2DSat: '2D 위성 지도로 전환 중',
    teeElevLabel: '티박스 고도',
    elevChangeShort: '고도차',
    terrainLabel: '3D 지형',
    calibratedLabel: '보정 완료',
    streamingLabel: '수신 중',
  },
};

export function t(lang: LanguageCode, key: keyof TranslationStrings): string {
  return TRANSLATIONS[lang]?.[key] || TRANSLATIONS.en[key];
}

export function translateWeatherPhase(lang: LanguageCode, phase: string): string {
  const map: Record<string, Record<LanguageCode, string>> = {
    Dawn: { en: 'Dawn', th: 'รุ่งเช้า', ja: '夜明け', ko: '새벽' },
    Morning: { en: 'Morning', th: 'ยามเช้า', ja: '朝', ko: '오전' },
    'Clear Morning': { en: 'Clear Morning', th: 'เช้าฟ้าโปร่ง', ja: '快晴の朝', ko: '맑은 아침' },
    'Morning Mist': { en: 'Morning Mist', th: 'หมอกยามเช้า', ja: '朝霧', ko: '아침 안개' },
    'Solar Noon': { en: 'Solar Noon', th: 'เที่ยงวัน', ja: '正午', ko: '정오' },
    Afternoon: { en: 'Afternoon', th: 'ช่วงบ่าย', ja: '午後', ko: '오후' },
    'Afternoon Light': { en: 'Afternoon Light', th: 'แดดยามบ่าย', ja: '午後の陽光', ko: '오후 햇살' },
    'Golden Hour': { en: 'Golden Hour', th: 'แสงเย็น Golden Hour', ja: 'ゴールデンアワー', ko: '골든아워' },
    Dusk: { en: 'Dusk', th: 'พลบค่ำ', ja: '夕暮れ', ko: '황혼' },
  };
  return map[phase]?.[lang] || phase;
}
