import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isCorrect, allAnswered, stagePassed } from '../assets/js/quiz.js';

const stage = {
  questions: [
    { id: 'q1', prompt: 'p1', options: ['a', 'b'], answerIndex: 1 },
    { id: 'q2', prompt: 'p2', options: ['a', 'b', 'c'], answerIndex: 0 }
  ]
};
const readOnly = { questions: [] };

test('isCorrect compares against answerIndex', () => {
  assert.equal(isCorrect(stage.questions[0], 1), true);
  assert.equal(isCorrect(stage.questions[0], 0), false);
});

test('allAnswered requires every question to have an entry', () => {
  assert.equal(allAnswered(stage, { q1: 0 }), false);
  assert.equal(allAnswered(stage, { q1: 0, q2: 2 }), true);
});

test('stagePassed is true only when all answers are correct', () => {
  assert.equal(stagePassed(stage, { q1: 1, q2: 0 }), true);
  assert.equal(stagePassed(stage, { q1: 0, q2: 0 }), false);
  assert.equal(stagePassed(stage, { q1: 1 }), false);
});

test('stagePassed is true for a stage with no questions', () => {
  assert.equal(stagePassed(readOnly, {}), true);
  assert.equal(stagePassed({}, {}), true);
});
