import { stagePassed } from './quiz.js';

export function canAdvance(stage, answers) {
  return stagePassed(stage, answers);
}

export function clampIndex(index, total) {
  if (index < 0) return 0;
  if (index > total - 1) return total - 1;
  return index;
}

export function nextIndex(index, total, stage, answers) {
  if (!canAdvance(stage, answers)) return index;
  return clampIndex(index + 1, total);
}

export function prevIndex(index, total) {
  return clampIndex(index - 1, total);
}
