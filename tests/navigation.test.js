import { test } from 'node:test';
import assert from 'node:assert/strict';
import { canAdvance, clampIndex, nextIndex, prevIndex } from '../assets/js/navigation.js';

const quizStage = { questions: [{ id: 'q1', prompt: 'p', options: ['a', 'b'], answerIndex: 1 }] };
const readOnly = { questions: [] };

test('canAdvance blocks a quiz stage until it is passed', () => {
  assert.equal(canAdvance(quizStage, {}), false);
  assert.equal(canAdvance(quizStage, { q1: 0 }), false);
  assert.equal(canAdvance(quizStage, { q1: 1 }), true);
});

test('canAdvance allows a read-only stage', () => {
  assert.equal(canAdvance(readOnly, {}), true);
});

test('clampIndex keeps index within bounds', () => {
  assert.equal(clampIndex(-2, 5), 0);
  assert.equal(clampIndex(9, 5), 4);
  assert.equal(clampIndex(3, 5), 3);
});

test('nextIndex advances only when the stage can advance', () => {
  assert.equal(nextIndex(0, 5, quizStage, { q1: 1 }), 1);
  assert.equal(nextIndex(0, 5, quizStage, { q1: 0 }), 0);
  assert.equal(nextIndex(4, 5, readOnly, {}), 4);
});

test('prevIndex moves back and clamps at zero', () => {
  assert.equal(prevIndex(2, 5), 1);
  assert.equal(prevIndex(0, 5), 0);
});
