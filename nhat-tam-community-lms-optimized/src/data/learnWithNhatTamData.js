import { KANJI_N5_LESSONS } from './kanjiN5LessonsData';
import { KANJI_N4_LESSONS } from './kanjiN4LessonsData';
import { KANJI_N3_LESSONS } from './kanjiN3LessonsData';
import { VOCAB_N3_LESSONS } from './vocabN3LessonsData';
import { GRAMMAR_N3_LESSONS } from './grammarN3LessonsData';
import { KANJI_N2_LESSONS } from './kanjiN2LessonsData';
import { VOCAB_N2_LESSONS } from './vocabN2LessonsData';
import { GRAMMAR_N2_LESSONS } from './grammarN2LessonsData';

export const LEARN_LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1'];

export const LEARN_SUBFOLDERS = [
  // N5
  {
    id: 'kanji_N5',
    level: 'N5',
    kind: 'kanji',
    icon: '🈷️',
    colorKey: 'emerald',
    title: { vi: 'Hán tự N5', jp: 'N5 漢字', en: 'N5 Kanji', zh: 'N5 汉字' },
    desc: { vi: '19 bài học từ giáo trình gốc', jp: '全19課', en: '19 Lessons', zh: '共 19 课' }
  },
  {
    id: 'vocab_N5',
    level: 'N5',
    kind: 'vocab',
    icon: '📘',
    colorKey: 'teal',
    title: { vi: 'Từ vựng N5', jp: 'N5 語彙', en: 'N5 Vocabulary', zh: 'N5 词汇' },
    desc: { vi: '', jp: '', en: '', zh: '' }
  },
  {
    id: 'grammar_N5',
    level: 'N5',
    kind: 'grammar',
    icon: '📐',
    colorKey: 'indigo',
    title: { vi: 'Ngữ Pháp N5', jp: 'N5 文法', en: 'N5 Grammar', zh: 'N5 语法' },
    desc: { vi: '', jp: '', en: '', zh: '' }
  },
  // N4
  {
    id: 'kanji_N4',
    level: 'N4',
    kind: 'kanji',
    icon: '🈷️',
    colorKey: 'teal',
    title: { vi: 'Hán tự N4', jp: 'N4 漢字', en: 'N4 Kanji', zh: 'N4 汉字' },
    desc: { vi: '25 bài học (Bài 26–50)', jp: '全25課', en: '25 Lessons', zh: '共 25 课' }
  },
  {
    id: 'vocab_N4',
    level: 'N4',
    kind: 'vocab',
    icon: '📘',
    colorKey: 'indigo',
    title: { vi: 'Từ vựng N4', jp: 'N4 語彙', en: 'N4 Vocabulary', zh: 'N4 词汇' },
    desc: { vi: '', jp: '', en: '', zh: '' }
  },
  {
    id: 'grammar_N4',
    level: 'N4',
    kind: 'grammar',
    icon: '📐',
    colorKey: 'purple',
    title: { vi: 'Ngữ Pháp N4', jp: 'N4 文法', en: 'N4 Grammar', zh: 'N4 语法' },
    desc: { vi: '', jp: '', en: '', zh: '' }
  },
  // N3
  {
    id: 'kanji_N3',
    level: 'N3',
    kind: 'kanji',
    icon: '🈷️',
    colorKey: 'indigo',
    title: { vi: 'Hán tự N3', jp: 'N3 漢字', en: 'N3 Kanji', zh: 'N3 汉字' },
    desc: { vi: 'N3A (Tuần 1–2) • N3B (Tuần 3–4) • N3C (Tuần 5–6) — 42 bài', jp: 'N3A・N3B・N3C 全42課', en: 'N3A • N3B • N3C (42 Lessons)', zh: 'N3A・N3B・N3C 共 42 课' }
  },
  {
    id: 'vocab_N3',
    level: 'N3',
    kind: 'vocab',
    icon: '📘',
    colorKey: 'rose',
    title: { vi: 'Từ vựng N3', jp: 'N3 語彙', en: 'N3 Vocabulary', zh: 'N3 词汇' },
    desc: { vi: 'Trọn bộ 36 bài học', jp: '全36課', en: '36 Complete Lessons', zh: '共 36 课' }
  },
  {
    id: 'grammar_N3',
    level: 'N3',
    kind: 'grammar',
    icon: '📐',
    colorKey: 'emerald',
    title: { vi: 'Ngữ Pháp N3', jp: 'N3 文法', en: 'N3 Grammar', zh: 'N3 语法' },
    desc: { vi: 'Trọn bộ 36 bài học', jp: '全36課', en: '36 Complete Lessons', zh: '共 36 课' }
  },
  // N2
  {
    id: 'kanji_N2',
    level: 'N2',
    kind: 'kanji',
    icon: '🈷️',
    colorKey: 'amber',
    title: { vi: 'Hán tự N2', jp: 'N2 漢字', en: 'N2 Kanji', zh: 'N2 汉字' },
    desc: { vi: '91 bài học (漢字マスターN2)', jp: '全91課', en: '91 Lessons', zh: '共 91 课' }
  },
  {
    id: 'vocab_N2',
    level: 'N2',
    kind: 'vocab',
    icon: '📘',
    colorKey: 'rose',
    title: { vi: 'Từ vựng N2', jp: 'N2 語彙', en: 'N2 Vocabulary', zh: 'N2 词汇' },
    desc: { vi: '38 bài học (929 từ vựng N2)', jp: '全38課', en: '38 Lessons', zh: '共 38 课' }
  },
  {
    id: 'grammar_N2',
    level: 'N2',
    kind: 'grammar',
    icon: '📐',
    colorKey: 'indigo',
    title: { vi: 'Ngữ Pháp N2', jp: 'N2 文法', en: 'N2 Grammar', zh: 'N2 语法' },
    desc: { vi: '12 chương (TRY! N2)', jp: '全12章', en: '12 Chapters', zh: '共 12 章' }
  },
  // N1
  {
    id: 'kanji_N1',
    level: 'N1',
    kind: 'kanji',
    icon: '🈷️',
    colorKey: 'purple',
    title: { vi: 'Hán tự N1', jp: 'N1 漢字', en: 'N1 Kanji', zh: 'N1 汉字' },
    desc: { vi: '', jp: '', en: '', zh: '' }
  },
  {
    id: 'vocab_N1',
    level: 'N1',
    kind: 'vocab',
    icon: '📘',
    colorKey: 'sky',
    title: { vi: 'Từ vựng N1', jp: 'N1 語彙', en: 'N1 Vocabulary', zh: 'N1 词汇' },
    desc: { vi: '', jp: '', en: '', zh: '' }
  },
  {
    id: 'grammar_N1',
    level: 'N1',
    kind: 'grammar',
    icon: '📐',
    colorKey: 'emerald',
    title: { vi: 'Ngữ Pháp N1', jp: 'N1 文法', en: 'N1 Grammar', zh: 'N1 语法' },
    desc: { vi: '', jp: '', en: '', zh: '' }
  }
];

export const ALL_LEARN_LESSONS = [
  ...KANJI_N5_LESSONS,
  ...KANJI_N4_LESSONS,
  ...KANJI_N3_LESSONS,
  ...VOCAB_N3_LESSONS,
  ...GRAMMAR_N3_LESSONS,
  ...KANJI_N2_LESSONS,
  ...VOCAB_N2_LESSONS,
  ...GRAMMAR_N2_LESSONS
];

export function getSubfoldersByLevel(level) {
  return LEARN_SUBFOLDERS.filter((f) => f.level === level);
}

export function getLearnFolderById(folderId) {
  if (!folderId) return null;
  return LEARN_SUBFOLDERS.find((f) => f.id === folderId) || null;
}

export function getLessonsForSubfolder(folderId) {
  if (!folderId) return [];
  return ALL_LEARN_LESSONS.filter((l) => l.folderId === folderId);
}

export function getLearnLessonById(lessonId) {
  if (!lessonId) return null;
  return ALL_LEARN_LESSONS.find((l) => l.id === lessonId) || null;
}

export function getLocalizedLessonField(fieldObj, lang = 'vi') {
  if (!fieldObj) return '';
  if (typeof fieldObj === 'string') return fieldObj;
  return fieldObj[lang] || fieldObj.vi || fieldObj.jp || fieldObj.en || '';
}

export function buildLearnShareUrl(lessonId) {
  if (typeof window === 'undefined' || !lessonId) return '';
  return `${window.location.origin}/?learn=${encodeURIComponent(lessonId)}`;
}

export function buildLearnFolderShareUrl(folderId) {
  if (typeof window === 'undefined' || !folderId) return '';
  return `${window.location.origin}/?learn_folder=${encodeURIComponent(folderId)}`;
}

function safeDecodeParam(raw) {
  const s = String(raw || '').trim();
  if (!s) return '';
  try {
    return decodeURIComponent(s).trim();
  } catch {
    return s;
  }
}

export function getLearnLessonParamFromUrl() {
  if (typeof window === 'undefined') return '';
  try {
    const params = new URLSearchParams(window.location.search || '');
    return safeDecodeParam(params.get('learn') || params.get('lesson') || '');
  } catch {
    return '';
  }
}

export function getLearnFolderParamFromUrl() {
  if (typeof window === 'undefined') return '';
  try {
    const params = new URLSearchParams(window.location.search || '');
    return safeDecodeParam(params.get('learn_folder') || params.get('learnFolder') || '');
  } catch {
    return '';
  }
}

export const getLearnParamFromUrl = getLearnLessonParamFromUrl;
