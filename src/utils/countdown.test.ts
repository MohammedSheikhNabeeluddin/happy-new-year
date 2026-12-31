import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BANGLADESH_TIMEZONE_LABEL,
  calculateCountdown,
  formatCountdownLabel,
  getTargetMidnight,
  getTargetYear,
  padUnit,
} from './countdown';
import { generateBurstVectors, pickBurstShape } from './fireworksEngine';

test('getTargetMidnight resolves to 00:00:00 GMT+6 (18:00:00 UTC Dec 31)', () => {
  const midnight = getTargetMidnight(2027);
  assert.equal(midnight.toISOString(), '2026-12-31T18:00:00.000Z');
});

test('getTargetYear targets next calendar year in Bangladesh time before midnight', () => {
  // 2026-12-31T17:59:00Z is 2026-12-31 23:59:00 in Bangladesh (GMT+6)
  const before = new Date('2026-12-31T17:59:00.000Z');
  assert.equal(getTargetYear(before), 2027);
});

test('getTargetYear stays on arrived year on January 1st and 2nd in Bangladesh (GMT+6)', () => {
  // 2026-12-31T18:00:00Z is 2027-01-01 00:00:00 in Bangladesh (11:30 PM Dec 31 in India)
  const bangladeshMidnight = new Date('2026-12-31T18:00:00.000Z');
  assert.equal(getTargetYear(bangladeshMidnight), 2027);
  const jan2Bd = new Date('2027-01-02T17:59:59.000Z');
  assert.equal(getTargetYear(jan2Bd), 2027);
});

test('calculateCountdown returns exact remaining units against Bangladesh GMT+6', () => {
  // 2026-12-31T15:58:45Z is 2026-12-31 21:58:45 in Bangladesh (2h 1m 15s left)
  const now = new Date('2026-12-31T15:58:45.000Z');
  const snap = calculateCountdown(now, 2027);
  assert.equal(snap.isNewYear, false);
  assert.equal(snap.days, 0);
  assert.equal(snap.hours, 2);
  assert.equal(snap.minutes, 1);
  assert.equal(snap.seconds, 15);
  assert.equal(snap.timezoneLabel, BANGLADESH_TIMEZONE_LABEL);
  assert.ok(snap.yearProgress > 99.9 && snap.yearProgress < 100);
});

test('calculateCountdown celebrates at 23:30 IST (00:00 Bangladesh GMT+6)', () => {
  const ist1130pm = new Date('2026-12-31T23:30:00+05:30');
  const snap = calculateCountdown(ist1130pm, 2027);
  assert.equal(snap.isNewYear, true);
  assert.equal(snap.days, 0);
  assert.equal(snap.hours, 0);
  assert.equal(snap.minutes, 0);
  assert.equal(snap.seconds, 0);
  assert.equal(snap.yearProgress, 100);
  assert.equal(formatCountdownLabel(snap), 'Welcome 2027');
});

test('padUnit pads single digits with a leading zero', () => {
  assert.equal(padUnit(0), '00');
  assert.equal(padUnit(7), '07');
  assert.equal(padUnit(12), '12');
});

test('generateBurstVectors produces finite bounded velocities for all shapes', () => {
  const fixedRng = () => 0.5;
  for (const shape of ['chrysanthemum', 'willow', 'ring', 'heart'] as const) {
    const pts = generateBurstVectors(shape, 40, 4, fixedRng);
    assert.equal(pts.length, 40);
    for (const p of pts) {
      assert.ok(Number.isFinite(p.vx));
      assert.ok(Number.isFinite(p.vy));
      assert.ok(p.life > 0);
      assert.ok(p.size > 0);
    }
  }
  assert.equal(pickBurstShape(1), 'heart');
});
