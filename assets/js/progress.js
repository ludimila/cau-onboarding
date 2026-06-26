export const STORAGE_KEY = 'cau-onboarding-progress-v1';

export function emptyState() {
  return { index: 0, completed: [], answers: {} };
}

export function setIndex(state, index) {
  return { ...state, index };
}

export function markStageComplete(state, stageId) {
  if (state.completed.includes(stageId)) return state;
  return { ...state, completed: [...state.completed, stageId] };
}

export function isStageComplete(state, stageId) {
  return state.completed.includes(stageId);
}

export function recordAnswer(state, questionId, optionIndex) {
  return { ...state, answers: { ...state.answers, [questionId]: optionIndex } };
}

export function percentComplete(state, totalStages) {
  if (totalStages <= 0) return 0;
  return Math.round((state.completed.length / totalStages) * 100);
}

export function loadState(storage) {
  const raw = storage.getItem(STORAGE_KEY);
  if (!raw) return emptyState();
  try {
    const parsed = JSON.parse(raw);
    return {
      index: Number.isInteger(parsed.index) ? parsed.index : 0,
      completed: Array.isArray(parsed.completed) ? parsed.completed : [],
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {}
    };
  } catch {
    return emptyState();
  }
}

export function saveState(storage, state) {
  storage.setItem(STORAGE_KEY, JSON.stringify(state));
  return state;
}
