import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  emptyState, setIndex, markStageComplete, isStageComplete,
  recordAnswer, percentComplete, loadState, saveState, STORAGE_KEY
} from '../assets/js/progress.js';

function fakeStorage(initial) {
  const m = new Map(Object.entries(initial || {}));
  return {
    getItem: (k) => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => m.set(k, String(v)),
    dump: () => Object.fromEntries(m)
  };
}

test('emptyState has index 0, no completed, no answers', () => {
  assert.deepEqual(emptyState(), { index: 0, completed: [], answers: {} });
});

test('setIndex updates index without mutating input', () => {
  const s0 = emptyState();
  const s1 = setIndex(s0, 3);
  assert.equal(s1.index, 3);
  assert.equal(s0.index, 0);
});

test('markStageComplete adds id once', () => {
  let s = emptyState();
  s = markStageComplete(s, 'welcome');
  s = markStageComplete(s, 'welcome');
  assert.deepEqual(s.completed, ['welcome']);
  assert.equal(isStageComplete(s, 'welcome'), true);
  assert.equal(isStageComplete(s, 'tracks'), false);
});

test('recordAnswer stores the selected option index', () => {
  const s = recordAnswer(emptyState(), 'q-mission', 0);
  assert.equal(s.answers['q-mission'], 0);
});

test('percentComplete rounds completed over total', () => {
  let s = emptyState();
  s = markStageComplete(s, 'a');
  s = markStageComplete(s, 'b');
  assert.equal(percentComplete(s, 8), 25);
  assert.equal(percentComplete(s, 0), 0);
});

test('saveState then loadState round-trips through storage', () => {
  const store = fakeStorage();
  let s = emptyState();
  s = markStageComplete(s, 'welcome');
  s = recordAnswer(s, 'q-mission', 0);
  s = setIndex(s, 1);
  saveState(store, s);
  assert.ok(store.dump()[STORAGE_KEY]);
  const loaded = loadState(store);
  assert.deepEqual(loaded, s);
});

test('loadState returns emptyState for missing or corrupt data', () => {
  assert.deepEqual(loadState(fakeStorage()), emptyState());
  assert.deepEqual(loadState(fakeStorage({ [STORAGE_KEY]: 'not json' })), emptyState());
});
