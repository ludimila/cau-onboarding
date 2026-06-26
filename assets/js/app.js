import { STAGES } from './content.js';
import {
  loadState, saveState, setIndex, markStageComplete, recordAnswer, percentComplete
} from './progress.js';
import { isCorrect } from './quiz.js';
import { canAdvance, clampIndex, nextIndex, prevIndex } from './navigation.js';

const storage = window.localStorage;
let state = loadState(storage);
// Guard against a stored index that no longer maps to a stage (for example if
// the content changed under the same storage key); an out-of-range index would
// otherwise make render() read an undefined stage and blank the page.
state = setIndex(state, clampIndex(state.index, STAGES.length));

const el = (id) => document.getElementById(id);
const refs = {
  fill: el('progress-fill'),
  progressLabel: el('progress-label'),
  counter: el('stage-counter'),
  type: el('stage-type'),
  title: el('stage-title'),
  body: el('stage-body'),
  questions: el('stage-questions'),
  back: el('back-button'),
  next: el('next-button')
};

function persist() {
  saveState(storage, state);
}

function renderProgress() {
  const pct = percentComplete(state, STAGES.length);
  refs.fill.style.width = pct + '%';
  refs.progressLabel.textContent = pct + '% complete';
  const bar = refs.fill.parentElement;
  bar.setAttribute('aria-valuemin', '0');
  bar.setAttribute('aria-valuemax', '100');
  bar.setAttribute('aria-valuenow', String(pct));
}

function renderBody(stage) {
  refs.body.replaceChildren();
  for (const paragraph of stage.body) {
    const p = document.createElement('p');
    p.textContent = paragraph;
    refs.body.appendChild(p);
  }
}

function renderQuestions(stage) {
  refs.questions.replaceChildren();
  for (const question of stage.questions) {
    const wrap = document.createElement('div');
    wrap.className = 'question';

    const prompt = document.createElement('p');
    prompt.className = 'question-prompt';
    prompt.textContent = question.prompt;
    wrap.appendChild(prompt);

    const feedback = document.createElement('p');
    feedback.className = 'feedback';

    question.options.forEach((label, optionIndex) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option';
      btn.textContent = label;

      const already = state.answers[question.id];
      if (already !== undefined) {
        applyAnswerStyles(btn, question, optionIndex, already, feedback);
      }

      btn.addEventListener('click', () => {
        state = recordAnswer(state, question.id, optionIndex);
        persist();
        Array.from(wrap.querySelectorAll('.option')).forEach((o, i) => {
          o.disabled = false;
          o.classList.remove('correct', 'incorrect');
          applyAnswerStyles(o, question, i, optionIndex, feedback);
        });
        lockOptionsIfCorrect(wrap, question);
        updateNextEnabled(stage);
      });

      wrap.appendChild(btn);
    });

    lockOptionsIfCorrect(wrap, question);
    wrap.appendChild(feedback);
    refs.questions.appendChild(wrap);
  }
}

function applyAnswerStyles(button, question, optionIndex, selectedIndex, feedback) {
  const correct = isCorrect(question, selectedIndex);
  if (optionIndex === selectedIndex) {
    button.classList.add(correct ? 'correct' : 'incorrect');
    button.disabled = correct;
    feedback.textContent = correct ? 'Correct' : 'Not quite. Try another option.';
    feedback.className = 'feedback ' + (correct ? 'correct' : 'incorrect');
  }
}

function lockOptionsIfCorrect(wrap, question) {
  const answer = state.answers[question.id];
  if (answer !== undefined && isCorrect(question, answer)) {
    Array.from(wrap.querySelectorAll('.option')).forEach((o) => {
      o.disabled = true;
    });
  }
}

function updateNextEnabled(stage) {
  const last = state.index === STAGES.length - 1;
  refs.next.disabled = last || !canAdvance(stage, state.answers);
  refs.back.disabled = state.index === 0;
  refs.next.textContent = last ? 'Done' : 'Next';
}

function render() {
  const stage = STAGES[state.index];
  // Reaching the final stage completes the orientation, so mark it done and
  // let progress reach 100 percent. The final stage has no knowledge check.
  if (state.index === STAGES.length - 1) {
    state = markStageComplete(state, stage.id);
    persist();
  }
  refs.counter.textContent = 'Stage ' + (state.index + 1) + ' of ' + STAGES.length;
  refs.type.textContent = stage.type;
  refs.title.textContent = stage.title;
  renderBody(stage);
  renderQuestions(stage);
  renderProgress();
  updateNextEnabled(stage);
}

refs.next.addEventListener('click', () => {
  const stage = STAGES[state.index];
  if (!canAdvance(stage, state.answers)) return;
  state = markStageComplete(state, stage.id);
  const target = nextIndex(state.index, STAGES.length, stage, state.answers);
  state = setIndex(state, target);
  persist();
  render();
  window.scrollTo({ top: 0 });
});

refs.back.addEventListener('click', () => {
  state = setIndex(state, prevIndex(state.index, STAGES.length));
  persist();
  render();
  window.scrollTo({ top: 0 });
});

render();
