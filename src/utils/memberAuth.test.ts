import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_CRM_MEMBERS, LockerBillEntry } from '../data/alpineClubData';
import {
  authenticateClubMember,
  computeLockerFolioSummary,
  createMaskedCardOnFile,
  formatMaskedCardLabel,
} from './memberAuth';

test('authenticates Corporate Member by memberCode and by lockerNumber', () => {
  const byCode = authenticateClubMember('corp-0042', '2026', INITIAL_CRM_MEMBERS);
  assert.equal(byCode.ok, true);
  if (byCode.ok) {
    assert.equal(byCode.session.name, 'Somchai Viriyaprapaikit');
    assert.equal(byCode.session.lockerNumber, 'A-108');
    assert.equal(byCode.session.cardOnFile.last4, '4821');
  }

  const byLocker = authenticateClubMember('A-104', '1188', INITIAL_CRM_MEMBERS);
  assert.equal(byLocker.ok, true);
  if (byLocker.ok) {
    assert.equal(byLocker.session.memberCode, 'LIFE-0118');
    assert.equal(byLocker.session.preferredSettlement, 'MEMBER_ACCOUNT');
  }
});

test('rejects invalid PIN and unknown Member IDs cleanly', () => {
  const badPin = authenticateClubMember('CORP-0042', '9999', INITIAL_CRM_MEMBERS);
  assert.equal(badPin.ok, false);
  if (!badPin.ok) assert.equal(badPin.code, 'INVALID_PIN');

  const unknown = authenticateClubMember('NO-SUCH-ID', '1234', INITIAL_CRM_MEMBERS);
  assert.equal(unknown.ok, false);
  if (!unknown.ok) assert.equal(unknown.code, 'NOT_FOUND');
});

test('validates masked card updates and formats display label safely', () => {
  const invalid = createMaskedCardOnFile({
    brand: 'VISA',
    last4: '12',
    expiry: '09/28',
    holderName: 'Test Member',
  });
  assert.equal(invalid.ok, false);

  const valid = createMaskedCardOnFile({
    brand: 'MASTERCARD',
    last4: '8899',
    expiry: '10/29',
    holderName: 'Narumol Lamsam',
  });
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(formatMaskedCardLabel(valid.card), 'Mastercard World •••• 8899');
  }
});

test('computes unsettled vs settled locker folio totals accurately', () => {
  const bills: LockerBillEntry[] = [
    {
      id: 'B1',
      lockerNumber: 'A-108',
      category: 'F&B',
      description: 'Kaff & Koff Matcha',
      amountThb: 320,
      createdAt: '2026-12-24T01:00:00Z',
    },
    {
      id: 'B2',
      lockerNumber: 'A-108',
      category: 'CADDIE_TIP',
      description: 'Digital Tip',
      amountThb: 500,
      createdAt: '2026-12-24T02:00:00Z',
    },
    {
      id: 'B3',
      lockerNumber: 'B-219',
      category: 'F&B',
      description: 'Other Locker',
      amountThb: 900,
      createdAt: '2026-12-24T02:10:00Z',
    },
  ];

  const summary = computeLockerFolioSummary('A-108', bills, ['B1']);
  assert.equal(summary.allEntries.length, 2);
  assert.equal(summary.settledEntries.length, 1);
  assert.equal(summary.unsettledEntries.length, 1);
  assert.equal(summary.settledTotalThb, 320);
  assert.equal(summary.unsettledTotalThb, 500);
  assert.equal(summary.grandTotalThb, 820);
});
