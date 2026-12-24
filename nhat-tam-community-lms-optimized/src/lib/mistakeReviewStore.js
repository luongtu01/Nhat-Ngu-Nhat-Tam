import { loadAuthSession, loadLocalState, saveLocalState } from './storage';

const MISTAKE_STORAGE_PREFIX = 'nt_exam_mistakes_v1_';
const MAX_STORED_MISTAKES = 300;
const listeners = new Set();

function resolveStorageKey(userId = null) {
  const uid = userId || loadAuthSession() || 'guest';
  return `${MISTAKE_STORAGE_PREFIX}${uid}`;
}

function notifyAll() {
  const current = loadMistakeQuestions();
  listeners.forEach((cb) => {
    try {
      cb(current);
    } catch {}
  });
}

function normalizeTrackId(question, trackLabel = '') {
  const rawTrack = String(question?.track || '').toLowerCase();
  const rawId = String(question?.id || '').toLowerCase();
  const lbl = String(trackLabel || '').toLowerCase();

  if (rawTrack === 'jlpt' || rawId.startsWith('jlpt_') || lbl.includes('jlpt')) return 'jlpt';
  if (rawTrack.includes('kaigo') || rawId.startsWith('kaigo_') || lbl.includes('介護') || lbl.includes('kaigo')) {
    return 'kaigo_fukushishi';
  }
  if (rawTrack.includes('shakai') || rawId.startsWith('shakai_') || lbl.includes('社会') || lbl.includes('shakai')) {
    return 'shakai_fukushishi';
  }
  return 'jlpt';
}

export function loadMistakeQuestions(userId = null) {
  const list = loadLocalState(resolveStorageKey(userId), []);
  return Array.isArray(list) ? list : [];
}

export function subscribeMistakeQuestions(callback) {
  listeners.add(callback);
  callback(loadMistakeQuestions());
  return () => {
    listeners.delete(callback);
  };
}

export function recordMistakeQuestion(question, { trackLabel = '', examCode = '', userId = null } = {}) {
  if (!question?.id || !question?.questionJa) return;
  const key = resolveStorageKey(userId);
  const current = loadMistakeQuestions(userId);
  const track = normalizeTrackId(question, trackLabel);
  const now = Date.now();

  const existingIdx = current.findIndex((item) => item && item.id === question.id);
  const nextItem = {
    id: question.id,
    track,
    level: question.level || '',
    subject: question.subject || '',
    type: question.type || 'knowledge',
    selectCount: question.selectCount || 1,
    isTrueFalse: Boolean(question.isTrueFalse),
    refCode: question.refCode || '',
    questionJa: question.questionJa,
    optionsJa: Array.isArray(question.optionsJa) ? [...question.optionsJa] : [],
    correctIndices: Array.isArray(question.correctIndices) ? [...question.correctIndices] : [0],
    explanationJa: question.explanationJa || '',
    explanationVi: question.explanationVi || '',
    examCode: examCode || question.examCode || '',
    trackLabel: trackLabel || '',
    wrongCount: existingIdx >= 0 ? (Number(current[existingIdx].wrongCount) || 1) + 1 : 1,
    lastWrongAt: now
  };

  const nextList = [nextItem, ...current.filter((item) => item && item.id !== question.id)].slice(
    0,
    MAX_STORED_MISTAKES
  );
  saveLocalState(key, nextList);
  notifyAll();
}

export function removeMistakeQuestion(questionId, userId = null) {
  if (!questionId) return;
  const key = resolveStorageKey(userId);
  const current = loadMistakeQuestions(userId);
  const nextList = current.filter((item) => item && item.id !== questionId);
  if (nextList.length !== current.length) {
    saveLocalState(key, nextList);
    notifyAll();
  }
}

export function clearMistakeQuestions(trackFilter = 'all', userId = null) {
  const key = resolveStorageKey(userId);
  const current = loadMistakeQuestions(userId);
  const nextList =
    trackFilter === 'all'
      ? []
      : current.filter((item) => item && item.track !== trackFilter);
  saveLocalState(key, nextList);
  notifyAll();
}
