import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALPINE_CLUB_FACTS,
  ALPINE_MENU_ITEMS,
  INITIAL_CADDIES,
  isAlpineMondayClosed,
  isAlpineWeekendDay,
  calculateAlpineBookingQuote,
  computeExecutiveRevenue,
  buildDailyCloseCsvString,
  getHeritageTipForHole,
} from './alpineClubData';

test('Alpine Club facts and caddie/menu seeds match real Pathum Thani specification', () => {
  assert.equal(ALPINE_CLUB_FACTS.par, 72);
  assert.equal(ALPINE_CLUB_FACTS.totalYards, 7100);
  assert.equal(ALPINE_CLUB_FACTS.policies.minPlayers, 2);
  assert.equal(INITIAL_CADDIES.length, 8);
  assert.ok(ALPINE_MENU_ITEMS.some((m) => m.defaultKitchen === 'THE_CHALET' && m.priceThb === 480));
  assert.ok(ALPINE_MENU_ITEMS.some((m) => m.defaultKitchen === 'KAFF_KOFF' && m.priceThb === 160));
});

test('Alpine booking engine enforces Monday closure, minimum 2 golfers, Member Guest & AI Off-Peak pricing', () => {
  // Day 1, 8, 15, 22 are Mondays -> closed
  assert.equal(isAlpineMondayClosed(1), true);
  assert.equal(isAlpineMondayClosed(8), true);
  assert.equal(isAlpineMondayClosed(2), false);

  // Day 6 (Sat) is weekend
  assert.equal(isAlpineWeekendDay(6), true);
  assert.equal(isAlpineWeekendDay(2), false);

  // Solo booking fails policy
  const solo = calculateAlpineBookingQuote({
    players: 1,
    dayOfMonth: 2,
    slotTime: '07:10 AM',
    rateType: 'VISITOR',
    clubRental: 'NONE',
  });
  assert.equal(solo.isPolicyValid, false);

  // Monday booking fails policy
  const monday = calculateAlpineBookingQuote({
    players: 4,
    dayOfMonth: 8,
    slotTime: '07:10 AM',
    rateType: 'VISITOR',
    clubRental: 'NONE',
  });
  assert.equal(monday.isPolicyValid, false);

  // Weekday Visitor AI Smart Off-Peak (11:30 AM) = 4,600 green + 800 cart + 400 caddie = 5,800 * 2 = 11,600
  const weekdayOffPeak = calculateAlpineBookingQuote({
    players: 2,
    dayOfMonth: 2,
    slotTime: '11:30 AM',
    rateType: 'VISITOR',
    clubRental: 'NONE',
  });
  assert.equal(weekdayOffPeak.isPolicyValid, true);
  assert.equal(weekdayOffPeak.effectiveGreenFeePerPlayer, 4600);
  assert.equal(weekdayOffPeak.totalThb, 11600);

  // Member's Guest Weekend Morning (07:10 AM) = 4,000 + 800 + 400 = 5,200 * 2 = 10,400
  const memberGuestWeekendAm = calculateAlpineBookingQuote({
    players: 2,
    dayOfMonth: 6,
    slotTime: '07:10 AM',
    rateType: 'MEMBERS_GUEST',
    clubRental: 'NONE',
  });
  assert.equal(memberGuestWeekendAm.effectiveGreenFeePerPlayer, 4000);
  assert.equal(memberGuestWeekendAm.totalThb, 10400);

  // Member's Guest Weekend Late (11:30 AM) = 3,600
  const memberGuestWeekendLate = calculateAlpineBookingQuote({
    players: 2,
    dayOfMonth: 6,
    slotTime: '11:30 AM',
    rateType: 'MEMBERS_GUEST',
    clubRental: 'NONE',
  });
  assert.equal(memberGuestWeekendLate.effectiveGreenFeePerPlayer, 3600);
});

test('Executive Revenue BI and CSV export calculate totals accurately', () => {
  const rev = computeExecutiveRevenue({
    bookings: [],
    orders: [],
    lockerBills: [],
    aiYieldBoostPct: 20,
  });
  assert.ok(rev.totalDailyThb > 500000);
  assert.equal(rev.hourlyUtilization.length, 9);
  const csv = buildDailyCloseCsvString(rev, '2026-12-23');
  assert.ok(csv.includes('TOTAL GROSS DAILY REVENUE (THB)'));
  assert.ok(csv.includes(String(rev.totalDailyThb)));
});

test('Championship Heritage Line provides Johnnie Walker Classic data for all 18 holes', () => {
  for (let h = 1; h <= 18; h++) {
    const tip = getHeritageTipForHole(h);
    assert.equal(tip.holeNumber, h);
    assert.ok(tip.proPlayer.length > 0);
    assert.ok(tip.recommendedClub.length > 0);
    assert.ok(tip.targetPoint.lat > 14.1 && tip.targetPoint.lng > 100.7);
  }
});
