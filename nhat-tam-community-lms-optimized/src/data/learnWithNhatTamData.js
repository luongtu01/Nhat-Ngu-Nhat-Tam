import { KANJI_N3_LESSONS } from './kanjiN3LessonsData';

// =============================================================================
// CẤU TRÚC THƯ MỤC "HỌC CÙNG NHẤT TÂM":
// Hàng 1: N5 | N4 | N3 | N2 | N1 (xếp thẳng hàng ngang gọn đẹp)
// Trong mỗi cấp độ gồm 2 thư mục con: "Hán tự Nx" và "Từ vựng Nx"
// =============================================================================

export const LEARN_LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1'];

export const LEARN_SUBFOLDERS = [
  {
    id: 'kanji_N5',
    level: 'N5',
    kind: 'kanji',
    icon: '🈷️',
    colorKey: 'emerald',
    title: { vi: 'Hán tự N5', jp: 'N5 漢字', en: 'N5 Kanji', zh: 'N5 汉字' },
    desc: {
      vi: 'Hệ thống Hán tự cơ bản N5 kèm danh sách từ & Flashcard.',
      jp: 'N5基礎漢字リスト＆フラッシュカード。',
      en: 'Essential N5 Kanji word lists & flashcards.',
      zh: 'N5 基础汉字词表与记忆闪卡。'
    }
  },
  {
    id: 'vocab_N5',
    level: 'N5',
    kind: 'vocab',
    icon: '📘',
    colorKey: 'teal',
    title: { vi: 'Từ vựng N5', jp: 'N5 語彙', en: 'N5 Vocabulary', zh: 'N5 词汇' },
    desc: {
      vi: 'Từ vựng giao tiếp & sinh hoạt nền tảng trình độ N5.',
      jp: 'N5基本語彙と日常表現。',
      en: 'Foundational N5 everyday vocabulary.',
      zh: 'N5 日常基础核心词汇。'
    }
  },
  {
    id: 'kanji_N4',
    level: 'N4',
    kind: 'kanji',
    icon: '🈷️',
    colorKey: 'teal',
    title: { vi: 'Hán tự N4', jp: 'N4 漢字', en: 'N4 Kanji', zh: 'N4 汉字' },
    desc: {
      vi: 'Hệ thống Hán tự sơ trung cấp N4 kèm ví dụ thực tế.',
      jp: 'N4漢字リスト＆フラッシュカード。',
      en: 'N4 Kanji word lists & flashcards.',
      zh: 'N4 汉字词表与记忆闪卡。'
    }
  },
  {
    id: 'vocab_N4',
    level: 'N4',
    kind: 'vocab',
    icon: '📘',
    colorKey: 'indigo',
    title: { vi: 'Từ vựng N4', jp: 'N4 語彙', en: 'N4 Vocabulary', zh: 'N4 词汇' },
    desc: {
      vi: 'Từ vựng mở rộng trong học tập và công việc trình độ N4.',
      jp: 'N4語彙と実用表現。',
      en: 'Practical N4 study & workplace vocabulary.',
      zh: 'N4 实用学习与职场词汇。'
    }
  },
  {
    id: 'kanji_N3',
    level: 'N3',
    kind: 'kanji',
    icon: '🈷️',
    colorKey: 'indigo',
    title: { vi: 'Hán tự N3', jp: 'N3 漢字', en: 'N3 Kanji', zh: 'N3 汉字' },
    desc: {
      vi: 'Trọn bộ 42 bài học (Tuần 1–6) biên soạn & hiệu đính từ 漢字テスト — gồm 598 từ vựng kèm âm Hán Việt, giải thích dễ hiểu và Flashcard.',
      jp: '漢字テスト（第1週〜第6週・全42課）準拠。厳選598語とフラッシュカードを収録。',
      en: 'Complete 42 lessons (Weeks 1–6) from Kanji Tests — 598 verified words with explanations & flashcards.',
      zh: '完整收录 42 课（第1–6周）汉字测试精选 598 词，附简明解析与记忆闪卡。'
    }
  },
  {
    id: 'vocab_N3',
    level: 'N3',
    kind: 'vocab',
    icon: '📘',
    colorKey: 'rose',
    title: { vi: 'Từ vựng N3', jp: 'N3 語彙', en: 'N3 Vocabulary', zh: 'N3 词汇' },
    desc: {
      vi: 'Từ vựng trọng tâm trung cấp N3 theo từng chủ đề thực tiễn.',
      jp: 'N3重要語彙と実践フレーズ。',
      en: 'Core N3 intermediate vocabulary by topic.',
      zh: 'N3 中级核心专题词汇。'
    }
  },
  {
    id: 'kanji_N2',
    level: 'N2',
    kind: 'kanji',
    icon: '🈷️',
    colorKey: 'purple',
    title: { vi: 'Hán tự N2', jp: 'N2 漢字', en: 'N2 Kanji', zh: 'N2 汉字' },
    desc: {
      vi: 'Hán tự trung thượng cấp N2 chuyên sâu cho đọc hiểu & công sở.',
      jp: 'N2読解・ビジネス対応の重要漢字。',
      en: 'Upper-intermediate N2 Kanji for reading & work.',
      zh: 'N2 阅读与职场高频汉字。'
    }
  },
  {
    id: 'vocab_N2',
    level: 'N2',
    kind: 'vocab',
    icon: '📘',
    colorKey: 'amber',
    title: { vi: 'Từ vựng N2', jp: 'N2 語彙', en: 'N2 Vocabulary', zh: 'N2 词汇' },
    desc: {
      vi: 'Từ vựng báo chí, hội nghị và đời sống nâng cao trình độ N2.',
      jp: 'N2ニュース・ビジネス重要語彙。',
      en: 'N2 news, formal & workplace vocabulary.',
      zh: 'N2 新闻、商务与进阶词汇。'
    }
  },
  {
    id: 'kanji_N1',
    level: 'N1',
    kind: 'kanji',
    icon: '🈷️',
    colorKey: 'rose',
    title: { vi: 'Hán tự N1', jp: 'N1 漢字', en: 'N1 Kanji', zh: 'N1 汉字' },
    desc: {
      vi: 'Hán tự cao cấp N1 cho học thuật, nghiên cứu và báo chí.',
      jp: 'N1上級漢字・学術語彙。',
      en: 'Advanced N1 academic & editorial Kanji.',
      zh: 'N1 高级学术与报刊汉字。'
    }
  },
  {
    id: 'vocab_N1',
    level: 'N1',
    kind: 'vocab',
    icon: '📘',
    colorKey: 'purple',
    title: { vi: 'Từ vựng N1', jp: 'N1 語彙', en: 'N1 Vocabulary', zh: 'N1 词汇' },
    desc: {
      vi: 'Từ vựng tinh túy và sắc thái diễn đạt đẳng cấp N1.',
      jp: 'N1上級語彙と洗練された表現。',
      en: 'Refined N1 vocabulary and subtle nuances.',
      zh: 'N1 高级精炼词汇与细微辨析。'
    }
  }
];

export const LEARN_WITH_NHAT_TAM_LESSONS = [...KANJI_N3_LESSONS];

export function getSubfoldersByLevel(level) {
  return LEARN_SUBFOLDERS.filter((sf) => sf.level === level);
}

export function getLearnFolderById(folderId) {
  if (!folderId) return null;
  return LEARN_SUBFOLDERS.find((sf) => sf.id === folderId) || null;
}

export function getLessonsForSubfolder(folderId) {
  if (!folderId) return [];
  return LEARN_WITH_NHAT_TAM_LESSONS.filter((l) => l.folderId === folderId);
}

export function getLearnLessonById(lessonId) {
  if (!lessonId) return null;
  return LEARN_WITH_NHAT_TAM_LESSONS.find((l) => l.id === lessonId) || null;
}

export function getLocalizedLessonField(fieldObj, lang = 'vi') {
  if (!fieldObj) return '';
  if (typeof fieldObj === 'string') return fieldObj;
  return fieldObj[lang] || fieldObj.vi || fieldObj.en || '';
}

function getSafeBaseOrigin() {
  return typeof window !== 'undefined' &&
    window.location?.origin &&
    !window.location.origin.includes('localhost') &&
    !window.location.origin.includes('127.0.0.1')
    ? window.location.origin
    : 'https://nhattam.congdong.org';
}

export function buildLearnShareUrl(lessonId) {
  return `${getSafeBaseOrigin()}/?learn=${encodeURIComponent(lessonId)}`;
}

export function buildLearnFolderShareUrl(folderId) {
  return `${getSafeBaseOrigin()}/?learnFolder=${encodeURIComponent(folderId)}`;
}

export function getLearnLessonParamFromUrl() {
  if (typeof window === 'undefined') return '';
  try {
    const params = new URLSearchParams(window.location.search);
    return (params.get('learn') || params.get('lesson') || '').trim();
  } catch {
    return '';
  }
}

export function getLearnFolderParamFromUrl() {
  if (typeof window === 'undefined') return '';
  try {
    const params = new URLSearchParams(window.location.search);
    return (params.get('learnFolder') || '').trim();
  } catch {
    return '';
  }
}
