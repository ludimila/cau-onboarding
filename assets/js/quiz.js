export function isCorrect(question, optionIndex) {
  return question.answerIndex === optionIndex;
}

export function allAnswered(stage, answers) {
  const questions = stage.questions || [];
  return questions.every((q) => Object.prototype.hasOwnProperty.call(answers, q.id));
}

export function stagePassed(stage, answers) {
  const questions = stage.questions || [];
  if (questions.length === 0) return true;
  return questions.every((q) => answers[q.id] === q.answerIndex);
}
