import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import { getEnvCollection } from './envNamespace';
import { loadLocalState, saveLocalState } from './storage';

const LEARN_OVERRIDES_DOC_ID = 'nt_config_learn_lessons_overrides_v1';
const LOCAL_OVERRIDES_KEY = 'nt_learn_lesson_overrides_v1';

let cachedOverrides = loadLocalState(LOCAL_OVERRIDES_KEY, {});
const LOCAL_OVERRIDES_FETCHED_AT_KEY = 'nt_learn_lesson_overrides_fetched_at_v1';
const LEARN_OVERRIDES_TTL_MS = 30 * 60 * 1000;
let inFlightLearnFetch = null;
const listeners = new Set();

function notifyAll() {
  listeners.forEach((cb) => {
    try {
      cb(cachedOverrides);
    } catch {}
  });
}

function mergeIncomingMap(incoming) {
  if (!incoming || typeof incoming !== 'object') return;
  cachedOverrides = { ...cachedOverrides, ...incoming };
  saveLocalState(LOCAL_OVERRIDES_KEY, cachedOverrides);
  notifyAll();
}

async function ensureSharedSubscription() {
  if (!isFirebaseConfigured || !db) return;
  const lastAt = Number(loadLocalState(LOCAL_OVERRIDES_FETCHED_AT_KEY, 0)) || 0;
  if (lastAt > 0 && Date.now() - lastAt < LEARN_OVERRIDES_TTL_MS) return;
  if (inFlightLearnFetch) return;

  inFlightLearnFetch = (async () => {
    try {
      const snap = await getDoc(doc(db, getEnvCollection('systemConfigs'), LEARN_OVERRIDES_DOC_ID));
      if (snap.exists() && snap.data()?.lessons && typeof snap.data().lessons === 'object') {
        mergeIncomingMap(snap.data().lessons);
      } else {
        const fb = await getDoc(doc(db, getEnvCollection('classes'), LEARN_OVERRIDES_DOC_ID)).catch(() => null);
        if (fb?.exists() && fb.data()?.lessons && typeof fb.data().lessons === 'object') {
          mergeIncomingMap(fb.data().lessons);
        }
      }
      saveLocalState(LOCAL_OVERRIDES_FETCHED_AT_KEY, Date.now());
    } catch (err) {
      console.warn('[LearnEdit] fetch:', err?.code || err?.message);
    } finally {
      inFlightLearnFetch = null;
    }
  })();
}

export function getCachedLearnLessonOverrides() {
  return cachedOverrides;
}

export function subscribeLearnLessonOverrides(callback) {
  listeners.add(callback);
  callback(cachedOverrides);
  ensureSharedSubscription();
  return () => {
    listeners.delete(callback);
  };
}

export function mergeLearnLessonWithOverride(baseLesson, override) {
  if (!baseLesson) return null;
  if (!override || typeof override !== 'object') return baseLesson;

  const nextTitle =
    override.title && typeof override.title === 'object'
      ? { ...(typeof baseLesson.title === 'object' ? baseLesson.title : {}), ...override.title }
      : typeof override.title === 'string' && override.title.trim()
        ? {
            ...(typeof baseLesson.title === 'object' ? baseLesson.title : {}),
            vi: override.title.trim(),
            jp: override.title.trim(),
            en: override.title.trim(),
            zh: override.title.trim()
          }
        : baseLesson.title;

  const nextSummary =
    override.summary && typeof override.summary === 'object'
      ? { ...(typeof baseLesson.summary === 'object' ? baseLesson.summary : {}), ...override.summary }
      : typeof override.summary === 'string'
        ? {
            ...(typeof baseLesson.summary === 'object' ? baseLesson.summary : {}),
            vi: override.summary,
            jp: override.summary,
            en: override.summary,
            zh: override.summary
          }
        : baseLesson.summary;

  const nextWords = Array.isArray(override.words) ? override.words : baseLesson.words;

  return {
    ...baseLesson,
    title: nextTitle,
    summary: nextSummary,
    words: nextWords,
    editedAt: override.editedAt || baseLesson.editedAt || null,
    editedBy: override.editedBy || baseLesson.editedBy || ''
  };
}

export async function saveLearnLessonOverride(lessonId, overridePayload, updatedBy = '') {
  if (!lessonId || !overridePayload) return false;
  const cleanPayload = {
    title: overridePayload.title,
    summary: overridePayload.summary,
    words: Array.isArray(overridePayload.words)
      ? overridePayload.words
          .map((w, idx) => ({
            id: String(w.id || `${lessonId}_w_${idx + 1}`),
            word: String(w.word || '').trim(),
            reading: String(w.reading || '').trim(),
            ...(w.hanViet && String(w.hanViet).trim() ? { hanViet: String(w.hanViet).trim() } : {}),
            meaning:
              w.meaning && typeof w.meaning === 'object'
                ? w.meaning
                : {
                    vi: String(w.meaning || '').trim(),
                    jp: String(w.meaning || '').trim(),
                    en: String(w.meaning || '').trim(),
                    zh: String(w.meaning || '').trim()
                  },
            exampleJa: String(w.exampleJa || '').trim(),
            exampleVi: String(w.exampleVi || '').trim(),
            note: String(w.note || '').trim()
          }))
          .filter((w) => w.word)
      : [],
    editedAt: Date.now(),
    editedBy: String(updatedBy || 'Admin')
  };

  const nextMap = { ...cachedOverrides, [lessonId]: cleanPayload };
  cachedOverrides = nextMap;
  saveLocalState(LOCAL_OVERRIDES_KEY, nextMap);
  notifyAll();

  if (!isFirebaseConfigured || !db) return true;

  try {
    await setDoc(
      doc(db, getEnvCollection('systemConfigs'), LEARN_OVERRIDES_DOC_ID),
      {
        lessons: { [lessonId]: cleanPayload },
        updatedBy: cleanPayload.editedBy,
        updatedAt: serverTimestamp()
      },
      { merge: true }
    );
    return true;
  } catch (primaryErr) {
    console.warn('[LearnEdit] primary save fallback:', primaryErr?.code || primaryErr?.message);
    try {
      await setDoc(
        doc(db, getEnvCollection('classes'), LEARN_OVERRIDES_DOC_ID),
        {
          id: LEARN_OVERRIDES_DOC_ID,
          recordType: 'learn_lessons_overrides_config',
          lessons: { [lessonId]: cleanPayload },
          updatedBy: cleanPayload.editedBy,
          updatedAt: serverTimestamp()
        },
        { merge: true }
      );
      return true;
    } catch (fallbackErr) {
      console.error('[LearnEdit] save failed:', fallbackErr);
      return false;
    }
  }
}
