import { test } from 'node:test';
import assert from 'node:assert/strict';
import { STAGES } from '../assets/js/content.js';

const EM_DASH = '—';
const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{1F1E6}-\u{1F1FF}\u{FE0F}]/u;

function allStrings(stage) {
  const out = [stage.title, ...stage.body];
  for (const q of stage.questions) {
    out.push(q.prompt, ...q.options);
  }
  return out;
}

test('there is at least one stage and the last has no questions', () => {
  assert.ok(STAGES.length >= 1);
  assert.equal(STAGES[STAGES.length - 1].questions.length, 0);
});

test('stage ids and question ids are unique', () => {
  const stageIds = STAGES.map((s) => s.id);
  assert.equal(new Set(stageIds).size, stageIds.length);
  const questionIds = STAGES.flatMap((s) => s.questions.map((q) => q.id));
  assert.equal(new Set(questionIds).size, questionIds.length);
});

test('every stage has required fields and a non-empty body', () => {
  for (const s of STAGES) {
    assert.equal(typeof s.id, 'string');
    assert.equal(typeof s.title, 'string');
    assert.equal(typeof s.type, 'string');
    assert.ok(Array.isArray(s.body) && s.body.length > 0, `body for ${s.id}`);
    assert.ok(Array.isArray(s.questions), `questions for ${s.id}`);
  }
});

test('every question has at least two options and an in-range answerIndex', () => {
  for (const s of STAGES) {
    for (const q of s.questions) {
      assert.ok(q.options.length >= 2, `options for ${q.id}`);
      assert.ok(Number.isInteger(q.answerIndex), `answerIndex for ${q.id}`);
      assert.ok(q.answerIndex >= 0 && q.answerIndex < q.options.length, `range for ${q.id}`);
    }
  }
});

test('no content string contains an em dash or an emoji', () => {
  for (const s of STAGES) {
    for (const str of allStrings(s)) {
      assert.ok(!str.includes(EM_DASH), `em dash in ${s.id}: ${str}`);
      assert.ok(!EMOJI.test(str), `emoji in ${s.id}: ${str}`);
    }
  }
});
