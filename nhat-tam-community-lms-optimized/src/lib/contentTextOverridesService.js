import { doc, onSnapshot, setDoc, serverTimestamp } from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import { getEnvCollection } from './envNamespace';
import { loadLocalState, saveLocalState } from './storage';

const DOKKAI_OVERRIDES_DOC_ID = 'nt_config_dokkai_overrides_v1';
const LOCAL_DOKKAI_OVERRIDES_KEY = 'nt_dokkai_overrides_v1';

const EXAM_OVERRIDES_DOC_ID = 'nt_config_exam_question_overrides_v1';
const LOCAL_EXAM_OVERRIDES_KEY = 'nt_exam_question_overrides_v1';

// =============================================================================
// A. ĐỌC HIỂU N3 OVERRIDES (N3A / N3B / N3C)
// =============================================================================
let cachedDokkaiMap = loadLocalState(LOCAL_DOKKAI_OVERRIDES_KEY, {});
if (!cachedDokkaiMap || typeof cachedDokkaiMap !== 'object') cachedDokkaiMap = {};
let unsubDokkaiPrimary = null;
let unsubDokkaiFallback = null;
const dokkaiListeners = new Set();

function notifyDokkai() {
  dokkaiListeners.forEach((cb) => {
    try {
      cb(cachedDokkaiMap);
    } catch {
      // Bỏ qua lỗi callback đơn lẻ
    }
  });
}

function setDokkaiMap(incoming, replace = false) {
  if (!incoming || typeof incoming !== 'object') return;
  cachedDokkaiMap = replace ? { ...incoming } : { ...cachedDokkaiMap, ...incoming };
  saveLocalState(LOCAL_DOKKAI_OVERRIDES_KEY, cachedDokkaiMap);
  notifyDokkai();
}

function ensureDokkaiSub() {
  if (!isFirebaseConfigured || !db) return;
  if (!unsubDokkaiPrimary) {
    unsubDokkaiPrimary = onSnapshot(
      doc(db, getEnvCollection('systemConfigs'), DOKKAI_OVERRIDES_DOC_ID),
      (snap) => {
        if (!snap.exists()) return;
        const data = snap.data() || {};
        if (data.items && typeof data.items === 'object') {
          setDokkaiMap(data.items, true);
        }
      },
      (err) => console.warn('[DokkaiEdit] primary sub:', err?.code || err?.message)
    );
  }
  if (!unsubDokkaiFallback) {
    unsubDokkaiFallback = onSnapshot(
      doc(db, getEnvCollection('classes'), DOKKAI_OVERRIDES_DOC_ID),
      (snap) => {
        if (!snap.exists()) return;
        const data = snap.data() || {};
        if (data.items && typeof data.items === 'object') {
          setDokkaiMap(data.items, true);
        }
      },
      () => {}
    );
  }
}

export function getCachedDokkaiOverrides() {
  return cachedDokkaiMap;
}

export function subscribeDokkaiOverrides(callback) {
  dokkaiListeners.add(callback);
  callback(cachedDokkaiMap);
  ensureDokkaiSub();
  return () => {
    dokkaiListeners.delete(callback);
    if (dokkaiListeners.size === 0) {
      if (unsubDokkaiPrimary) {
        unsubDokkaiPrimary();
        unsubDokkaiPrimary = null;
      }
      if (unsubDokkaiFallback) {
        unsubDokkaiFallback();
        unsubDokkaiFallback = null;
      }
    }
  };
}

export function mergeDokkaiLessonWithOverride(baseLesson, override) {
  if (!baseLesson) return null;
  if (!override || typeof override !== 'object') return baseLesson;
  return {
    ...baseLesson,
    titleJa: typeof override.titleJa === 'string' ? override.titleJa : baseLesson.titleJa,
    titleVi: typeof override.titleVi === 'string' ? override.titleVi : baseLesson.titleVi,
    paragraphs: Array.isArray(override.paragraphs) ? override.paragraphs : baseLesson.paragraphs,
    translationVi: typeof override.translationVi === 'string' ? override.translationVi : baseLesson.translationVi,
    questions: Array.isArray(override.questions) ? override.questions : baseLesson.questions,
    editedAt: override.editedAt || null,
    editedBy: override.editedBy || ''
  };
}

async function persistDokkaiMap(nextMap, updatedBy = '') {
  if (!isFirebaseConfigured || !db) return true;
  try {
    await setDoc(
      doc(db, getEnvCollection('systemConfigs'), DOKKAI_OVERRIDES_DOC_ID),
      { items: nextMap, updatedBy: String(updatedBy || ''), updatedAt: serverTimestamp() },
      { merge: true }
    );
    return true;
  } catch (err) {
    console.warn('[DokkaiEdit] primary write fallback:', err?.code || err?.message);
    try {
      await setDoc(
        doc(db, getEnvCollection('classes'), DOKKAI_OVERRIDES_DOC_ID),
        {
          id: DOKKAI_OVERRIDES_DOC_ID,
          recordType: 'dokkai_overrides_config',
          items: nextMap,
          updatedBy: String(updatedBy || ''),
          updatedAt: serverTimestamp()
        },
        { merge: true }
      );
      return true;
    } catch (fallbackErr) {
      console.error('[DokkaiEdit] save failed:', fallbackErr);
      return false;
    }
  }
}

export async function saveDokkaiOverride(lessonId, payload, updatedBy = '') {
  if (!lessonId || !payload) return false;
  const nextMap = {
    ...cachedDokkaiMap,
    [lessonId]: {
      ...payload,
      editedBy: String(updatedBy || ''),
      editedAt: Date.now()
    }
  };
  setDokkaiMap(nextMap, true);
  return persistDokkaiMap(nextMap, updatedBy);
}

export async function resetDokkaiOverride(lessonId, updatedBy = '') {
  if (!lessonId) return false;
  const nextMap = { ...cachedDokkaiMap };
  delete nextMap[lessonId];
  setDokkaiMap(nextMap, true);
  return persistDokkaiMap(nextMap, updatedBy);
}

// =============================================================================
// B. TRUNG TÂM LUYỆN ĐỀ THI OVERRIDES (JLPT / 介護福祉士 / 社会福祉士)
// =============================================================================
let cachedExamMap = loadLocalState(LOCAL_EXAM_OVERRIDES_KEY, {});
if (!cachedExamMap || typeof cachedExamMap !== 'object') cachedExamMap = {};
let unsubExamPrimary = null;
let unsubExamFallback = null;
const examListeners = new Set();

function notifyExam() {
  examListeners.forEach((cb) => {
    try {
      cb(cachedExamMap);
    } catch {
      // Bỏ qua lỗi callback đơn lẻ
    }
  });
}

function setExamMap(incoming, replace = false) {
  if (!incoming || typeof incoming !== 'object') return;
  cachedExamMap = replace ? { ...incoming } : { ...cachedExamMap, ...incoming };
  saveLocalState(LOCAL_EXAM_OVERRIDES_KEY, cachedExamMap);
  notifyExam();
}

function ensureExamSub() {
  if (!isFirebaseConfigured || !db) return;
  if (!unsubExamPrimary) {
    unsubExamPrimary = onSnapshot(
      doc(db, getEnvCollection('systemConfigs'), EXAM_OVERRIDES_DOC_ID),
      (snap) => {
        if (!snap.exists()) return;
        const data = snap.data() || {};
        if (data.items && typeof data.items === 'object') {
          setExamMap(data.items, true);
        }
      },
      (err) => console.warn('[ExamEdit] primary sub:', err?.code || err?.message)
    );
  }
  if (!unsubExamFallback) {
    unsubExamFallback = onSnapshot(
      doc(db, getEnvCollection('classes'), EXAM_OVERRIDES_DOC_ID),
      (snap) => {
        if (!snap.exists()) return;
        const data = snap.data() || {};
        if (data.items && typeof data.items === 'object') {
          setExamMap(data.items, true);
        }
      },
      () => {}
    );
  }
}

export function getCachedExamQuestionOverrides() {
  return cachedExamMap;
}

export function subscribeExamQuestionOverrides(callback) {
  examListeners.add(callback);
  callback(cachedExamMap);
  ensureExamSub();
  return () => {
    examListeners.delete(callback);
    if (examListeners.size === 0) {
      if (unsubExamPrimary) {
        unsubExamPrimary();
        unsubExamPrimary = null;
      }
      if (unsubExamFallback) {
        unsubExamFallback();
        unsubExamFallback = null;
      }
    }
  };
}

export function mergeExamQuestionWithOverride(baseQ, override) {
  if (!baseQ) return null;
  if (!override || typeof override !== 'object') return baseQ;
  return {
    ...baseQ,
    subject: typeof override.subject === 'string' ? override.subject : baseQ.subject,
    questionJa: typeof override.questionJa === 'string' ? override.questionJa : baseQ.questionJa,
    optionsJa: Array.isArray(override.optionsJa) ? override.optionsJa : baseQ.optionsJa,
    correctIndices: Array.isArray(override.correctIndices) && override.correctIndices.length > 0
      ? override.correctIndices
      : baseQ.correctIndices,
    explanationJa: typeof override.explanationJa === 'string' ? override.explanationJa : baseQ.explanationJa,
    explanationVi: typeof override.explanationVi === 'string' ? override.explanationVi : baseQ.explanationVi,
    editedAt: override.editedAt || null,
    editedBy: override.editedBy || ''
  };
}

async function persistExamMap(nextMap, updatedBy = '') {
  if (!isFirebaseConfigured || !db) return true;
  try {
    await setDoc(
      doc(db, getEnvCollection('systemConfigs'), EXAM_OVERRIDES_DOC_ID),
      { items: nextMap, updatedBy: String(updatedBy || ''), updatedAt: serverTimestamp() },
      { merge: true }
    );
    return true;
  } catch (err) {
    console.warn('[ExamEdit] primary write fallback:', err?.code || err?.message);
    try {
      await setDoc(
        doc(db, getEnvCollection('classes'), EXAM_OVERRIDES_DOC_ID),
        {
          id: EXAM_OVERRIDES_DOC_ID,
          recordType: 'exam_overrides_config',
          items: nextMap,
          updatedBy: String(updatedBy || ''),
          updatedAt: serverTimestamp()
        },
        { merge: true }
      );
      return true;
    } catch (fallbackErr) {
      console.error('[ExamEdit] save failed:', fallbackErr);
      return false;
    }
  }
}

export async function saveExamQuestionOverride(questionId, payload, updatedBy = '') {
  if (!questionId || !payload) return false;
  const nextMap = {
    ...cachedExamMap,
    [questionId]: {
      ...payload,
      editedBy: String(updatedBy || ''),
      editedAt: Date.now()
    }
  };
  setExamMap(nextMap, true);
  return persistExamMap(nextMap, updatedBy);
}

export async function resetExamQuestionOverride(questionId, updatedBy = '') {
  if (!questionId) return false;
  const nextMap = { ...cachedExamMap };
  delete nextMap[questionId];
  setExamMap(nextMap, true);
  return persistExamMap(nextMap, updatedBy);
}


// =============================================================================
// C. GIÁO ÁN KAIWA (2026–2027) OVERRIDES
// =============================================================================
const KAIWA_OVERRIDES_DOC_ID = 'nt_config_kaiwa_overrides_v1';
const LOCAL_KAIWA_OVERRIDES_KEY = 'nt_kaiwa_overrides_v1';

let cachedKaiwaMap = loadLocalState(LOCAL_KAIWA_OVERRIDES_KEY, {});
if (!cachedKaiwaMap || typeof cachedKaiwaMap !== 'object') cachedKaiwaMap = {};
let unsubKaiwaPrimary = null;
let unsubKaiwaFallback = null;
const kaiwaListeners = new Set();

function notifyKaiwa() {
  kaiwaListeners.forEach((cb) => {
    try {
      cb(cachedKaiwaMap);
    } catch {
      // Bỏ qua lỗi callback đơn lẻ
    }
  });
}

function setKaiwaMap(incoming, replace = false) {
  if (!incoming || typeof incoming !== 'object') return;
  cachedKaiwaMap = replace ? { ...incoming } : { ...cachedKaiwaMap, ...incoming };
  saveLocalState(LOCAL_KAIWA_OVERRIDES_KEY, cachedKaiwaMap);
  notifyKaiwa();
}

function ensureKaiwaSub() {
  if (!isFirebaseConfigured || !db) return;
  if (!unsubKaiwaPrimary) {
    unsubKaiwaPrimary = onSnapshot(
      doc(db, getEnvCollection('systemConfigs'), KAIWA_OVERRIDES_DOC_ID),
      (snap) => {
        if (!snap.exists()) return;
        const data = snap.data() || {};
        if (data.items && typeof data.items === 'object') {
          setKaiwaMap(data.items, true);
        }
      },
      (err) => console.warn('[KaiwaEdit] primary sub:', err?.code || err?.message)
    );
  }
  if (!unsubKaiwaFallback) {
    unsubKaiwaFallback = onSnapshot(
      doc(db, getEnvCollection('classes'), KAIWA_OVERRIDES_DOC_ID),
      (snap) => {
        if (!snap.exists()) return;
        const data = snap.data() || {};
        if (data.items && typeof data.items === 'object') {
          setKaiwaMap(data.items, true);
        }
      },
      () => {}
    );
  }
}

export function getCachedKaiwaOverrides() {
  return cachedKaiwaMap;
}

export function subscribeKaiwaOverrides(callback) {
  kaiwaListeners.add(callback);
  callback(cachedKaiwaMap);
  ensureKaiwaSub();
  return () => {
    kaiwaListeners.delete(callback);
    if (kaiwaListeners.size === 0) {
      if (unsubKaiwaPrimary) {
        unsubKaiwaPrimary();
        unsubKaiwaPrimary = null;
      }
      if (unsubKaiwaFallback) {
        unsubKaiwaFallback();
        unsubKaiwaFallback = null;
      }
    }
  };
}

export function mergeKaiwaLessonWithOverride(baseLesson, override) {
  if (!baseLesson) return null;
  const baseDialogues = Array.isArray(baseLesson.dialogues) && baseLesson.dialogues.length >= 2
    ? baseLesson.dialogues
    : [baseLesson.dialogue || [], baseLesson.dialogue2 || []];
  if (!override || typeof override !== 'object') {
    return { ...baseLesson, dialogues: baseDialogues, dialogue: baseDialogues[0] || [] };
  }
  const mergedDialogues = [0, 1].map((idx) => {
    if (Array.isArray(override.dialogues) && Array.isArray(override.dialogues[idx])) {
      return override.dialogues[idx];
    }
    if (idx === 0 && Array.isArray(override.dialogue)) {
      return override.dialogue;
    }
    return baseDialogues[idx] || [];
  });
  return {
    ...baseLesson,
    titleJa: typeof override.titleJa === 'string' ? override.titleJa : baseLesson.titleJa,
    titleVi: typeof override.titleVi === 'string' ? override.titleVi : baseLesson.titleVi,
    goalVi: typeof override.goalVi === 'string' ? override.goalVi : baseLesson.goalVi,
    dialogues: mergedDialogues,
    dialogue: mergedDialogues[0] || [],
    editedAt: override.editedAt || null,
    editedBy: override.editedBy || ''
  };
}

async function persistKaiwaMap(nextMap, updatedBy = '') {
  if (!isFirebaseConfigured || !db) return true;
  try {
    await setDoc(
      doc(db, getEnvCollection('systemConfigs'), KAIWA_OVERRIDES_DOC_ID),
      { items: nextMap, updatedBy: String(updatedBy || ''), updatedAt: serverTimestamp() },
      { merge: true }
    );
    return true;
  } catch (err) {
    console.warn('[KaiwaEdit] primary write fallback:', err?.code || err?.message);
    try {
      await setDoc(
        doc(db, getEnvCollection('classes'), KAIWA_OVERRIDES_DOC_ID),
        {
          id: KAIWA_OVERRIDES_DOC_ID,
          recordType: 'kaiwa_overrides_config',
          items: nextMap,
          updatedBy: String(updatedBy || ''),
          updatedAt: serverTimestamp()
        },
        { merge: true }
      );
      return true;
    } catch (fallbackErr) {
      console.error('[KaiwaEdit] save failed:', fallbackErr);
      return false;
    }
  }
}

export async function saveKaiwaOverride(lessonId, payload, updatedBy = '') {
  if (!lessonId || !payload) return false;
  const nextMap = {
    ...cachedKaiwaMap,
    [lessonId]: {
      ...payload,
      editedBy: String(updatedBy || ''),
      editedAt: Date.now()
    }
  };
  setKaiwaMap(nextMap, true);
  return persistKaiwaMap(nextMap, updatedBy);
}

export async function resetKaiwaOverride(lessonId, updatedBy = '') {
  if (!lessonId) return false;
  const nextMap = { ...cachedKaiwaMap };
  delete nextMap[lessonId];
  setKaiwaMap(nextMap, true);
  return persistKaiwaMap(nextMap, updatedBy);
}
