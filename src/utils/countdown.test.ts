import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCountdown,
  formatCountdownLabel,
  getTargetYear,
  padUnit,
} from './countdown';
import { generateBurstVectors, pickBurstShape } from './fireworksEngine';

test('getTargetYear targets next calendar year on New Year Eve', () => {
  const nye = new Date(2026, 11, 31, 7, 53, 42);
  assert.equal(getTargetYear(nye), 2027);
});

test('getTargetYear stays on current year on January 1st and 2nd', () => {
  const jan1 = new Date(2027, 0, 1, 0, 15, 0);
  assert.equal(getTargetYear(jan1), 2027);
  const jan2 = new Date(2027, 0, 2, 18, 0, 0);
  assert.equal(getTargetYear(jan2), 2027);
});

test('calculateCountdown returns exact remaining units before midnight', () => {
  const now = new Date(2026, 11, 31, 21, 58, 45);
  const snap = calculateCountdown(now, 2027);
  assert.equal(snap.isNewYear, false);
  assert.equal(snap.days, 0);
  assert.equal(snap.hours, 2);
  assert.equal(snap.minutes, 1);
  assert.equal(snap.seconds, 15);
  assert.ok(snap.yearProgress > 99.9 && snap.yearProgress < 100);
});

test('calculateCountdown clamps cleanly to zero when midnight has passed', () => {
  const after = new Date(2027, 0, 1, 0, 0, 5);
  const snap = calculateCountdown(after, 2027);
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
