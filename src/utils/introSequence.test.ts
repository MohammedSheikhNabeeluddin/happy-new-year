import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INTRO_DURATION_MS,
  getIntroStage,
  getIntroTextOpacity,
  shouldSkipIntroByUrl,
} from './introSequence';

test('getIntroStage progresses cleanly through every opening phase', () => {
  assert.equal(getIntroStage(0), 'launch');
  assert.equal(getIntroStage(1000), 'launch');
  assert.equal(getIntroStage(1500), 'finale');
  assert.equal(getIntroStage(3500), 'greeting');
  assert.equal(getIntroStage(6000), 'fadeOut');
  assert.equal(getIntroStage(INTRO_DURATION_MS), 'done');
  assert.equal(getIntroStage(9000), 'done');
});

test('getIntroTextOpacity ramps up after the grand burst and fades cleanly at exit', () => {
  assert.equal(getIntroTextOpacity(1000), 0);
  const midFadeIn = getIntroTextOpacity(3525);
  assert.ok(midFadeIn > 0.4 && midFadeIn < 0.6);
  assert.equal(getIntroTextOpacity(4500), 1);
  assert.equal(getIntroTextOpacity(INTRO_DURATION_MS), 0);
});

test('shouldSkipIntroByUrl honors autostart=1 and skipIntro=1', () => {
  assert.equal(shouldSkipIntroByUrl(''), false);
  assert.equal(shouldSkipIntroByUrl('?autostart=1'), true);
  assert.equal(shouldSkipIntroByUrl('?foo=bar&skipIntro=1'), true);
  assert.equal(shouldSkipIntroByUrl('?autostart=0'), false);
});
