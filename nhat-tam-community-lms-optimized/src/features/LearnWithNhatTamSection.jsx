import React, { useState, useMemo, useEffect } from 'react';
import {
  ArrowLeft, Share2, Copy, Check, X, Sparkles, BookOpen,
  RotateCw, BookmarkPlus, CheckCircle2, ChevronLeft, ChevronRight,
  Lock, Search, Shuffle, Clock, Lightbulb, Edit3, Plus, Trash2, Loader2, ClipboardCheck, RotateCcw, BarChart3
} from 'lucide-react';
import {
  LEARN_LEVELS,
  buildLearnFolderShareUrl,
  buildLearnShareUrl,
  getLearnFolderById,
  getLearnLessonById,
  getLessonsForSubfolder,
  getLocalizedLessonField,
  getSubfoldersByLevel
} from '../data/learnWithNhatTamData';
import { TOPIC_COLOR_STYLES } from '../data/vocabTopics';
import {
  MEMBER_TYPES,
  getEffectiveSystemRole,
  isAnyAdminRole,
  isSuperOrDeputy
} from '../lib/constants';
import { buildLearnFolderPath, buildLearnLessonPath, buildLearnLevelPath, parseAppUrl, syncBrowserUrl } from '../lib/appRouter';
import { copyTextSafely } from '../lib/deviceNotifications';
import { RubyText, RubyToggleControl, useRubyEnabled } from '../components/RubyText';
import { getVocabN3QuickTest } from '../data/vocabN3QuickTestData';
import { getKanjiN3QuickTest } from '../data/kanjiN3QuickTestData';
import {
  getSpeechVariants,
  preloadJapaneseSpeech,
  speakJapaneseWord,
  stopJapaneseSpeech,
  useSpeechRate
} from '../lib/japaneseSpeech';
import {
  getCachedLearnLessonOverrides,
  mergeLearnLessonWithOverride,
  saveLearnLessonOverride,
  subscribeLearnLessonOverrides
} from '../lib/learnLessonOverridesService';
import {
  formatQuickTestRemainingLabel,
  getCachedKanjiN3QuickTestResults,
  purgeExpiredKanjiN3QuickTestResultsNow,
  submitKanjiN3QuickTestResult,
  subscribeKanjiN3QuickTestResults
} from '../lib/quickTestResultsService';
import {
  ReorderConfirmModals,
  ReorderItemButtons,
  ReorderToolbar,
  useReorderController
} from '../components/ReorderControls';

function shuffleArrayCopy(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function LearnWithNhatTamSection({
  t,
  lang = 'vi',
  currentUser = null,
  classes = [],
  users = [],
  isGuestMode = false,
  lockedLessonId = null,
  lockedFolderId = null,
  initialLessonId = null,
  initialFolderId = null,
  onBackToVocab,
  onSaveWordToPersonal,
  onRequireLogin,
  showToast
}) {
  const lt = t?.learnTogether || {};
  const isCopyExempt = Boolean(
    !isGuestMode && currentUser && isSuperOrDeputy(getEffectiveSystemRole(currentUser))
  );
  // Quyền xem kết quả Test nhanh Hán tự N3: chỉ từ Giáo viên thiện nguyện trở lên (GV thiện nguyện, Phó Admin, Admin, Phó Super Admin, Super Admin)
  const canViewKanjiN3Results = Boolean(
    !isGuestMode &&
      currentUser &&
      (currentUser.memberType === MEMBER_TYPES.TEACHER ||
        isAnyAdminRole(getEffectiveSystemRole(currentUser)))
  );

  const initialResolvedLesson = useMemo(
    () => getLearnLessonById(lockedLessonId || initialLessonId),
    [lockedLessonId, initialLessonId]
  );
  const initialResolvedFolder = useMemo(
    () => getLearnFolderById(lockedFolderId || initialFolderId || initialResolvedLesson?.folderId),
    [lockedFolderId, initialFolderId, initialResolvedLesson]
  );

  const [selectedLevel, setSelectedLevel] = useState(
    () => initialResolvedFolder?.level || initialResolvedLesson?.level || parseAppUrl().learnLevel || 'N3'
  );
  const [selectedFolderId, setSelectedFolderId] = useState(
    () => lockedFolderId || initialFolderId || initialResolvedLesson?.folderId || null
  );
  const [selectedLessonId, setSelectedLessonId] = useState(
    () => lockedLessonId || initialLessonId || null
  );

  const [selectedWeek, setSelectedWeek] = useState(0);
  const [selectedSubLevel, setSelectedSubLevel] = useState('ALL');
  const [lessonSearch, setLessonSearch] = useState('');

  const [studyMode, setStudyMode] = useState('list');
  const [flashcardWords, setFlashcardWords] = useState([]);
  const [cardIdx, setCardIdx] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);
  const [knownWordIds, setKnownWordIds] = useState({});
  const [quickTestQuestions, setQuickTestQuestions] = useState([]);
  const [quickTestAnswers, setQuickTestAnswers] = useState({});
  const [quickTestSubmitted, setQuickTestSubmitted] = useState(false);
  const [pendingQuickTestConfirm, setPendingQuickTestConfirm] = useState(null); // { lesson, isRestart }
  const [showRuby, toggleRubyMode] = useRubyEnabled(true);
  const [showViTranslation, setShowViTranslation] = useState(true);
  const [speakingWordKey, setSpeakingWordKey] = useState('');
  const [speechRate, setSpeechRate] = useSpeechRate(1.0);

  useEffect(() => {
    preloadJapaneseSpeech();
  }, []);

  const handleSpeakVocabWord = (wordObj, variant = 'primary') => {
    if (!wordObj) return;
    const baseKey = String(wordObj.id || wordObj.word || '');
    const playKey = variant === 'alt' ? `${baseKey}__alt` : baseKey;

    // Bấm lại đúng từ đang phát -> dừng phát ngay cho gọn
    if (speakingWordKey === playKey) {
      stopJapaneseSpeech();
      setSpeakingWordKey('');
      return;
    }

    const { primary, alt } = getSpeechVariants(wordObj);
    const speakText = variant === 'alt' ? alt : primary;
    if (!speakText) return;

    const ok = speakJapaneseWord(speakText, {
      audioUrl: variant === 'primary' ? wordObj.audioUrl || '' : '',
      id: wordObj.id || '',
      level: activeLesson?.level || '',
      variant,
      rate: speechRate,
      onStart: () => setSpeakingWordKey(playKey),
      onEnd: () => setSpeakingWordKey((prev) => (prev === playKey ? '' : prev))
    });
    if (!ok && showToast) {
      showToast('Trình duyệt hiện tại chưa hỗ trợ phát âm tiếng Nhật.');
    }
  };

  useEffect(() => {
    return () => {
      setSpeakingWordKey('');
      stopJapaneseSpeech();
    };
  }, [selectedLessonId]);


  const [kanjiN3Results, setKanjiN3Results] = useState(() => getCachedKanjiN3QuickTestResults());
  const [resultsScope, setResultsScope] = useState('current'); // 'current' | 'all'
  const [resultsSearch, setResultsSearch] = useState('');
  const [resultsClassFilter, setResultsClassFilter] = useState('all'); // 'all' | classId | 'unassigned'
  const [resultsTick, setResultsTick] = useState(() => Date.now());

  useEffect(() => subscribeKanjiN3QuickTestResults(setKanjiN3Results), []);

  // Cập nhật bộ đếm 90 phút mỗi 30 giây và tự động dọn sạch kết quả đã hết hạn trên máy chủ
  useEffect(() => {
    if (studyMode !== 'quicktest_results') return undefined;
    purgeExpiredKanjiN3QuickTestResultsNow();
    const timer = setInterval(() => {
      setResultsTick(Date.now());
      purgeExpiredKanjiN3QuickTestResultsNow();
    }, 30000);
    return () => clearInterval(timer);
  }, [studyMode]);

  const [shareTarget, setShareTarget] = useState(null);
  const [copiedMode, setCopiedMode] = useState('');

  // Hộp thoại xác nhận khi user nhấn nút quay lại giao diện trước
  const [pendingBackAction, setPendingBackAction] = useState(null);

  // Đồng bộ nội dung bài học đã chỉnh sửa từ Firestore + trạng thái chỉnh sửa bài học (có 2 lớp xác nhận)
  const canEditLessons = isCopyExempt;
  const [lessonOverrides, setLessonOverrides] = useState(() => getCachedLearnLessonOverrides());
  const [pendingOpenEditLesson, setPendingOpenEditLesson] = useState(null);
  const [editingLesson, setEditingLesson] = useState(null);
  const [editLessonDraft, setEditLessonDraft] = useState({
    title: '',
    summary: '',
    words: []
  });
  const [pendingSaveEditLesson, setPendingSaveEditLesson] = useState(null);
  const [savingLessonEdit, setSavingLessonEdit] = useState(false);

  useEffect(() => subscribeLearnLessonOverrides(setLessonOverrides), []);

  useEffect(() => {
    if (lockedLessonId) {
      const lObj = getLearnLessonById(lockedLessonId);
      setSelectedLessonId(lockedLessonId);
      if (lObj?.folderId) setSelectedFolderId(lObj.folderId);
      if (lObj?.level) setSelectedLevel(lObj.level);
    } else if (lockedFolderId) {
      const fObj = getLearnFolderById(lockedFolderId);
      setSelectedFolderId(lockedFolderId);
      if (fObj?.level) setSelectedLevel(fObj.level);
    }
  }, [lockedLessonId, lockedFolderId]);

  const activeFolder = useMemo(
    () => getLearnFolderById(selectedFolderId),
    [selectedFolderId]
  );

  const activeLesson = useMemo(() => {
    const base = getLearnLessonById(selectedLessonId);
    if (!base) return null;
    return mergeLearnLessonWithOverride(base, lessonOverrides?.[base.id]);
  }, [selectedLessonId, lessonOverrides]);

  useEffect(() => {
    if (activeLesson) {
      setFlashcardWords(activeLesson.words || []);
      setCardIdx(0);
      setCardFlipped(false);
      setStudyMode('list');
      setQuickTestQuestions([]);
      setQuickTestAnswers({});
      setQuickTestSubmitted(false);
    }
  }, [activeLesson]);

  useEffect(() => {
    if (activeLesson) {
      syncBrowserUrl(buildLearnLessonPath(activeLesson.id));
    } else if (activeFolder) {
      syncBrowserUrl(buildLearnFolderPath(activeFolder.id));
    } else if (selectedLevel) {
      syncBrowserUrl(buildLearnLevelPath(selectedLevel));
    }
  }, [activeLesson, activeFolder, selectedLevel]);

  const rawFolderLessons = useMemo(() => {
    if (!selectedFolderId) return [];
    return getLessonsForSubfolder(selectedFolderId).map((base) =>
      mergeLearnLessonWithOverride(base, lessonOverrides?.[base.id])
    );
  }, [selectedFolderId, lessonOverrides]);

  const reorderCtrl = useReorderController({
    scopeKey: `learn_nhattam_${selectedFolderId || 'default'}`,
    items: rawFolderLessons,
    currentUser: isGuestMode ? null : currentUser,
    t,
    showToast
  });

  const orderedFolderLessons = reorderCtrl.orderedItems;

  const availableSubLevels = useMemo(() => {
    const order = ['N3A', 'N3B', 'N3C'];
    const found = Array.from(new Set(rawFolderLessons.map((l) => l.subLevel).filter(Boolean)));
    return order.filter((sl) => found.includes(sl));
  }, [rawFolderLessons]);

  const subLevelFilteredLessons = useMemo(() => {
    return selectedSubLevel === 'ALL'
      ? rawFolderLessons
      : rawFolderLessons.filter((l) => l.subLevel === selectedSubLevel);
  }, [rawFolderLessons, selectedSubLevel]);

  const availableWeeks = useMemo(() => {
    return Array.from(new Set(subLevelFilteredLessons.map((l) => l.week).filter(Boolean))).sort((a, b) => a - b);
  }, [subLevelFilteredLessons]);

  const visibleFolderLessons = useMemo(() => {
    const q = lessonSearch.trim().toLowerCase();
    return orderedFolderLessons
      .filter((l) => (selectedSubLevel === 'ALL' ? true : l.subLevel === selectedSubLevel))
      .filter((l) => (selectedWeek === 0 ? true : l.week === selectedWeek))
      .filter((l) => {
        if (!q) return true;
        const titleStr = getLocalizedLessonField(l.title, lang).toLowerCase();
        if (titleStr.includes(q)) return true;
        return (l.words || []).some(
          (w) =>
            (w.word || '').toLowerCase().includes(q) ||
            (w.reading || '').toLowerCase().includes(q) ||
            (w.hanViet || '').toLowerCase().includes(q) ||
            getLocalizedLessonField(w.meaning, lang).toLowerCase().includes(q)
        );
      });
  }, [orderedFolderLessons, selectedSubLevel, selectedWeek, lessonSearch, lang]);

  const requestGoBack = (destinationLabel, callbackFn) => {
    setPendingBackAction({
      destinationLabel,
      onConfirm: callbackFn
    });
  };

  const requestStartQuickTestForLesson = (lessonObj, isRestart = false) => {
    if (!lessonObj) return;
    if (!isRestart && studyMode === 'quicktest' && quickTestQuestions.length > 0) return;
    setPendingQuickTestConfirm({ lesson: lessonObj, isRestart: Boolean(isRestart) });
  };

  const startQuickTestForLesson = (lessonObj) => {
    if (!lessonObj) return;

    // Ưu tiên bộ đề gốc Somatome cho 42 bài Hán tự N3 (không gắn ふりがな, không giải thích dư thừa)
    const kanjiN3AuthenticTest = getKanjiN3QuickTest(lessonObj.id);
    if (Array.isArray(kanjiN3AuthenticTest) && kanjiN3AuthenticTest.length > 0) {
      setQuickTestQuestions(kanjiN3AuthenticTest);
      setQuickTestAnswers({});
      setQuickTestSubmitted(false);
      setStudyMode('quicktest');
      return;
    }

    // Ưu tiên bộ đề 練習 + 実戦問題 gốc từ 日本語総まとめ N3 語彙 cho 36 bài Từ vựng N3
    const vocabN3AuthenticTest = getVocabN3QuickTest(lessonObj.id);
    if (Array.isArray(vocabN3AuthenticTest) && vocabN3AuthenticTest.length > 0) {
      setQuickTestQuestions(vocabN3AuthenticTest);
      setQuickTestAnswers({});
      setQuickTestSubmitted(false);
      setStudyMode('quicktest');
      return;
    }

    const lessonWords = Array.isArray(lessonObj.words) ? lessonObj.words : [];
    if (lessonWords.length === 0) return;

    // Nguồn đáp án nhiễu từ cùng bài học + các bài khác cùng thư mục
    const pool = [...lessonWords];
    if (pool.length < 4 && lessonObj.folderId) {
      const siblingLessons = getLessonsForSubfolder(lessonObj.folderId);
      siblingLessons.forEach((sib) => {
        if (sib.id !== lessonObj.id) {
          (sib.words || []).forEach((sw) => pool.push(sw));
        }
      });
    }

    const shuffledSource = [...lessonWords].sort(() => Math.random() - 0.5);
    const chosenItems = shuffledSource.slice(0, Math.min(10, shuffledSource.length));

    const generated = chosenItems.map((item, idx) => {
      const correctMeaning = getLocalizedLessonField(item.meaning, lang);
      const distractors = [];
      const seen = new Set([correctMeaning]);
      const shuffledPool = [...pool].sort(() => Math.random() - 0.5);
      for (let i = 0; i < shuffledPool.length && distractors.length < 3; i += 1) {
        const candMeaning = getLocalizedLessonField(shuffledPool[i].meaning, lang);
        if (candMeaning && !seen.has(candMeaning)) {
          seen.add(candMeaning);
          distractors.push(candMeaning);
        }
      }
      const options = [correctMeaning, ...distractors].sort(() => Math.random() - 0.5);
      return {
        id: `qt_${item.id}_${idx}`,
        word: item.word,
        reading: item.reading || '',
        hanViet: item.hanViet || '',
        options,
        correctIndex: options.indexOf(correctMeaning),
        correctMeaning
      };
    });

    setQuickTestQuestions(generated);
    setQuickTestAnswers({});
    setQuickTestSubmitted(false);
    setStudyMode('quicktest');
  };

  const openShareForLesson = (lesson) => {
    if (!lesson) return;
    const folderObj = getLearnFolderById(lesson.folderId);
    const folderPrefix = folderObj ? `${getLocalizedLessonField(folderObj.title, lang)} — ` : '';
    const lessonName = getLocalizedLessonField(lesson.title, lang);
    setCopiedMode('');
    setShareTarget({
      kind: 'lesson',
      id: lesson.id,
      title: `${folderPrefix}${lessonName}`,
      url: buildLearnShareUrl(lesson.id)
    });
  };

  const openShareForFolder = (folder) => {
    if (!folder) return;
    setCopiedMode('');
    setShareTarget({
      kind: 'folder',
      id: folder.id,
      title: getLocalizedLessonField(folder.title, lang),
      url: buildLearnFolderShareUrl(folder.id)
    });
  };

  const buildShareText = (target) => {
    if (!target) return '';
    const introPrefix = lt.shareIntroPrefix || '🌸 Học cùng Nhất Tâm —';
    const introBody =
      lt.shareIntroBody ||
      'Trải nghiệm học tiếng Nhật miễn phí ngay (không cần đăng ký tài khoản):';
    return `${introPrefix} ${target.title}\n${introBody}\n${target.url}`;
  };

  const handleCopyFullShare = async () => {
    if (!shareTarget) return;
    const ok = await copyTextSafely(buildShareText(shareTarget));
    if (ok) {
      setCopiedMode('full');
      if (showToast) showToast(lt.copiedFullToast || '✓ Đã sao chép mô tả & đường link bài học!');
      setTimeout(() => setCopiedMode(''), 2400);
    }
  };

  const handleCopyLinkOnly = async () => {
    if (!shareTarget) return;
    const ok = await copyTextSafely(shareTarget.url);
    if (ok) {
      setCopiedMode('link');
      if (showToast) showToast(lt.copiedLinkToast || '✓ Đã sao chép đường link!');
      setTimeout(() => setCopiedMode(''), 2400);
    }
  };

  const handleNativeShare = async () => {
    if (!shareTarget || typeof navigator === 'undefined' || typeof navigator.share !== 'function') {
      handleCopyFullShare();
      return;
    }
    try {
      await navigator.share({
        title: `${lt.brandTitle || 'Học cùng Nhất Tâm'} — ${shareTarget.title}`,
        text: `${lt.shareIntroPrefix || '🌸 Học cùng Nhất Tâm —'} ${shareTarget.title}\n${lt.shareIntroBody || 'Học tiếng Nhật miễn phí tại Nhật Ngữ Nhất Tâm:'}`,
        url: shareTarget.url
      });
    } catch {
      // Người dùng đóng bảng chia sẻ hệ thống
    }
  };

  const copyProtectionHandlers = isCopyExempt
    ? {}
    : {
        onCopy: (e) => e.preventDefault(),
        onCut: (e) => e.preventDefault(),
        onContextMenu: (e) => e.preventDefault()
      };

  const renderBackConfirmModal = () => {
    if (!pendingBackAction) return null;
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label={lt.confirmBackTitle || 'Xác nhận quay lại'}
        className="fixed inset-0 z-[110] bg-slate-950/65  flex items-center justify-center p-4"
      >
        <div className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-2xl border border-slate-200 space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                <ArrowLeft className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                  {lt.confirmBackTitle || 'Xác nhận quay lại'}
                </h4>
                {pendingBackAction.destinationLabel && (
                  <p className="text-xs text-indigo-700 font-semibold truncate">
                    {pendingBackAction.destinationLabel}
                  </p>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setPendingBackAction(null)}
              className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 border border-slate-200 rounded-xl p-3.5">
            {lt.confirmBackDesc || 'Bạn có chắc chắn muốn quay lại giao diện trước không?'}
          </p>

          <div className="flex gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => setPendingBackAction(null)}
              className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
            >
              {t?.common?.cancel || 'Hủy'}
            </button>
            <button
              type="button"
              onClick={() => {
                const fn = pendingBackAction.onConfirm;
                setPendingBackAction(null);
                if (typeof fn === 'function') fn();
              }}
              className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold transition"
            >
              {lt.confirmBackBtn || 'Xác nhận quay lại'}
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderShareModal = () => {
    if (!shareTarget) return null;
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label={lt.shareModalTitle || 'Chia sẻ bài học'}
        className="fixed inset-0 z-[105] bg-slate-950/65  flex items-center justify-center p-4"
      >
        <div className="bg-white rounded-3xl max-w-md w-full p-5 shadow-2xl border border-rose-200 space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                <Share2 className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                  {lt.shareModalTitle || 'Chia sẻ bài học'}
                </h4>
                <p className="text-xs text-rose-700 font-bold truncate">
                  {shareTarget.title}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShareTarget(null)}
              className="p-1 text-slate-400 hover:text-slate-700 rounded-lg shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold text-slate-600">
              {lt.sharePreviewLabel || 'Nội dung & đường link chia sẻ (nhấn nút bên dưới để sao chép):'}
            </p>
            <div
              className={`p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-800 whitespace-pre-line break-all leading-relaxed ${
                isCopyExempt ? 'select-all' : ''
              }`}
            >
              {buildShareText(shareTarget)}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={handleCopyFullShare}
              className="w-full py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 shadow-sm transition"
            >
              {copiedMode === 'full' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>
                {copiedMode === 'full'
                  ? (lt.copiedBtn || 'Đã sao chép!')
                  : (lt.copyFullBtn || 'Sao chép mô tả & link bài học')}
              </span>
            </button>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleCopyLinkOnly}
                className="flex-1 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition"
              >
                {copiedMode === 'link' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedMode === 'link' ? (lt.copiedBtn || 'Đã sao chép!') : (lt.copyLinkOnlyBtn || 'Chỉ sao chép link')}</span>
              </button>
              {typeof navigator !== 'undefined' && typeof navigator.share === 'function' && (
                <button
                  type="button"
                  onClick={handleNativeShare}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>{lt.nativeShareBtn || 'Gửi qua ứng dụng'}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };


  // --- CHỈNH SỬA NỘI DUNG BÀI HỌC "HỌC CÙNG NHẤT TÂM" (XÁC NHẬN TRƯỚC KHI MỞ & TRƯỚC KHI HOÀN THÀNH) ---
  const requestStartEditLesson = (lessonObj) => {
    if (!canEditLessons || !lessonObj) return;
    setPendingOpenEditLesson(lessonObj);
  };

  const confirmOpenEditLesson = () => {
    if (!pendingOpenEditLesson) return;
    const target = mergeLearnLessonWithOverride(
      pendingOpenEditLesson,
      lessonOverrides?.[pendingOpenEditLesson.id]
    );
    setPendingOpenEditLesson(null);
    setEditingLesson(target);
    setEditLessonDraft({
      title: getLocalizedLessonField(target.title, lang),
      summary: getLocalizedLessonField(target.summary, lang),
      words: (target.words || []).map((w, idx) => ({
        id: w.id || `${target.id}_w_${idx + 1}`,
        word: w.word || '',
        reading: w.reading || '',
        hanViet: w.hanViet || '',
        meaningText: getLocalizedLessonField(w.meaning, lang),
        exampleJa: w.exampleJa || '',
        exampleVi: w.exampleVi || '',
        note: w.note || '',
        audioText: w.audioText || '',
        audioAlt: w.audioAlt || '',
        audioUrl: w.audioUrl || ''
      }))
    });
  };

  const handleUpdateDraftWord = (index, field, value) => {
    setEditLessonDraft((prev) => ({
      ...prev,
      words: prev.words.map((item, idx) => (idx === index ? { ...item, [field]: value } : item))
    }));
  };

  const handleAddDraftWord = () => {
    if (!editingLesson) return;
    setEditLessonDraft((prev) => ({
      ...prev,
      words: [
        ...prev.words,
        {
          id: `${editingLesson.id}_custom_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
          word: '',
          reading: '',
          hanViet: '',
          meaningText: '',
          exampleJa: '',
          exampleVi: '',
          note: ''
        }
      ]
    }));
  };

  const handleRemoveDraftWord = (index) => {
    setEditLessonDraft((prev) => ({
      ...prev,
      words: prev.words.filter((_, idx) => idx !== index)
    }));
  };

  const handleRequestFinishEditLesson = (e) => {
    e.preventDefault();
    if (!editingLesson || !canEditLessons) return;
    const cleanTitle = String(editLessonDraft.title || '').trim();
    if (!cleanTitle) {
      if (showToast) showToast('Vui lòng nhập tiêu đề bài học.');
      return;
    }
    const validWords = (editLessonDraft.words || []).filter((w) => String(w.word || '').trim());
    if (validWords.length === 0) {
      if (showToast) showToast('Bài học cần có ít nhất 1 mục nội dung.');
      return;
    }
    setPendingSaveEditLesson({
      lessonId: editingLesson.id,
      title: cleanTitle,
      summary: String(editLessonDraft.summary || '').trim(),
      words: validWords
    });
  };

  const handleConfirmFinishEditLesson = async () => {
    if (!pendingSaveEditLesson || !editingLesson || savingLessonEdit) return;
    const payload = pendingSaveEditLesson;
    setSavingLessonEdit(true);
    try {
      const baseTitleObj =
        editingLesson.title && typeof editingLesson.title === 'object'
          ? { ...editingLesson.title }
          : { vi: payload.title, jp: payload.title, en: payload.title, zh: payload.title };
      const nextTitleObj = {
        ...baseTitleObj,
        [lang]: payload.title,
        ...(lang === 'vi' ? { vi: payload.title } : {})
      };

      const baseSummaryObj =
        editingLesson.summary && typeof editingLesson.summary === 'object'
          ? { ...editingLesson.summary }
          : { vi: payload.summary, jp: payload.summary, en: payload.summary, zh: payload.summary };
      const nextSummaryObj = {
        ...baseSummaryObj,
        [lang]: payload.summary,
        ...(lang === 'vi' ? { vi: payload.summary } : {})
      };

      const origWordsMap = new Map((editingLesson.words || []).map((w) => [w.id, w]));
      const formattedWords = payload.words.map((w) => {
        const prevW = origWordsMap.get(w.id);
        const prevMeaningObj =
          prevW?.meaning && typeof prevW.meaning === 'object'
            ? { ...prevW.meaning }
            : { vi: w.meaningText, jp: w.meaningText, en: w.meaningText, zh: w.meaningText };
        return {
          id: w.id,
          word: w.word.trim(),
          reading: w.reading.trim(),
          hanViet: w.hanViet.trim(),
          meaning: {
            ...prevMeaningObj,
            [lang]: w.meaningText.trim(),
            ...(lang === 'vi'
              ? {
                  vi: w.meaningText.trim(),
                  en: w.meaningText.trim(),
                  zh: w.meaningText.trim(),
                  jp: w.reading.trim()
                    ? `${w.reading.trim()} — ${w.meaningText.trim()}`
                    : w.meaningText.trim()
                }
              : {})
          },
          exampleJa: w.exampleJa.trim(),
          exampleVi: w.exampleVi.trim(),
          note: w.note.trim(),
          ...(w.audioText ? { audioText: w.audioText.trim() } : {}),
          ...(w.audioAlt ? { audioAlt: w.audioAlt.trim() } : {}),
          ...(w.audioUrl ? { audioUrl: w.audioUrl.trim() } : {})
        };
      });

      const ok = await saveLearnLessonOverride(
        payload.lessonId,
        {
          title: nextTitleObj,
          summary: nextSummaryObj,
          words: formattedWords
        },
        currentUser?.name || 'Admin'
      );

      setPendingSaveEditLesson(null);
      setEditingLesson(null);
      if (showToast) {
        showToast(
          ok
            ? '✓ Đã cập nhật nội dung bài học trên toàn hệ thống!'
            : '✓ Đã lưu chỉnh sửa bài học trên thiết bị.'
        );
      }
    } finally {
      setSavingLessonEdit(false);
    }
  };

  const renderEditLessonModals = () => {
    if (!canEditLessons) return null;
    const isGrammarEditing = editingLesson?.category === 'grammar';
    const isKanjiEditing = editingLesson?.category === 'kanji';

    return (
      <>
        {/* Xác nhận 1: Trước khi mở giao diện chỉnh sửa bài học */}
        {pendingOpenEditLesson && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Xác nhận chỉnh sửa bài học"
            className="fixed inset-0 z-[112] bg-slate-950/80 flex items-center justify-center p-4"
          >
            <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-amber-200 space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                    <span className="text-xl leading-none">✍️</span>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                      Xác nhận chỉnh sửa bài học
                    </h4>
                    <p className="text-xs text-slate-500">
                      Học cùng Nhất Tâm • {pendingOpenEditLesson.level}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setPendingOpenEditLesson(null)}
                  aria-label={t?.common?.close || 'Đóng'}
                  className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 space-y-1 text-xs sm:text-sm text-slate-700 leading-relaxed">
                <p className="font-bold text-slate-900">
                  {getLocalizedLessonField(pendingOpenEditLesson.title, lang)}
                </p>
                <p>
                  Bạn có chắc chắn muốn mở giao diện chỉnh sửa nội dung bài học này không?
                </p>
              </div>

              <div className="flex gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setPendingOpenEditLesson(null)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
                >
                  {t?.common?.cancel || 'Hủy'}
                </button>
                <button
                  type="button"
                  onClick={confirmOpenEditLesson}
                  className="flex-1 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 transition"
                >
                  <span className="text-base leading-none">✍️</span>
                  <span>Xác nhận chỉnh sửa</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal Chỉnh sửa chi tiết nội dung bài học */}
        {editingLesson && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Chỉnh sửa nội dung bài học"
            className="fixed inset-0 z-[113] bg-slate-950/75  flex items-center justify-center p-2.5 sm:p-4"
          >
            <form
              onSubmit={handleRequestFinishEditLesson}
              className="bg-white rounded-3xl max-w-3xl w-full max-h-[92dvh] flex flex-col shadow-2xl border border-amber-200 overflow-hidden"
            >
              <div className="px-5 py-4 bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 text-white flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                    <span className="text-xl leading-none">✍️</span>
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-extrabold text-sm sm:text-base truncate">
                      Chỉnh sửa nội dung bài học
                    </h4>
                    <p className="text-[11px] text-amber-100 truncate">
                      {editingLesson.level} • Tuần {editingLesson.week} - Ngày {editingLesson.day} ({editLessonDraft.words.length} mục)
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingLesson(null)}
                  aria-label={t?.common?.close || 'Đóng'}
                  className="p-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white transition shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-slate-50/70">
                <div className="bg-white rounded-2xl p-4 border border-slate-200 space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Tiêu đề bài học *
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={200}
                      value={editLessonDraft.title}
                      onChange={(e) =>
                        setEditLessonDraft((prev) => ({ ...prev, title: e.target.value }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Mô tả ngắn bài học (tùy chọn)
                    </label>
                    <textarea
                      rows={2}
                      maxLength={400}
                      value={editLessonDraft.summary}
                      onChange={(e) =>
                        setEditLessonDraft((prev) => ({ ...prev, summary: e.target.value }))
                      }
                      placeholder="Tóm tắt trọng tâm bài học..."
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h5 className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                      {isGrammarEditing
                        ? `Danh sách cấu trúc ngữ pháp (${editLessonDraft.words.length})`
                        : `Danh sách từ vựng / Hán tự (${editLessonDraft.words.length})`}
                    </h5>
                    <button
                      type="button"
                      onClick={handleAddDraftWord}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Thêm mục mới</span>
                    </button>
                  </div>

                  {editLessonDraft.words.map((item, idx) => (
                    <div
                      key={item.id}
                      className="bg-white rounded-2xl p-3.5 sm:p-4 border border-slate-200 shadow-2xs space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-lg bg-indigo-50 text-indigo-700">
                          Mục #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemoveDraftWord(idx)}
                          title="Xóa mục này"
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-bold transition"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Xóa</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div>
                          <label className="block text-[11px] font-bold text-slate-600 mb-0.5">
                            {isGrammarEditing ? 'Mẫu ngữ pháp *' : 'Từ vựng / Kanji *'}
                          </label>
                          <input
                            type="text"
                            required
                            value={item.word}
                            onChange={(e) => handleUpdateDraftWord(idx, 'word', e.target.value)}
                            className="w-full px-3 py-1.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-bold focus:outline-none focus:ring-2 focus:ring-amber-500"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-slate-600 mb-0.5">
                            {isGrammarEditing ? 'Cách kết nối' : 'Cách đọc (Hiragana)'}
                          </label>
                          <input
                            type="text"
                            value={item.reading}
                            onChange={(e) => handleUpdateDraftWord(idx, 'reading', e.target.value)}
                            className="w-full px-3 py-1.5 rounded-xl border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                          />
                        </div>

                        {(isKanjiEditing || item.hanViet) && (
                          <div>
                            <label className="block text-[11px] font-bold text-slate-600 mb-0.5">
                              Âm Hán Việt
                            </label>
                            <input
                              type="text"
                              value={item.hanViet}
                              onChange={(e) => handleUpdateDraftWord(idx, 'hanViet', e.target.value)}
                              className="w-full px-3 py-1.5 rounded-xl border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                            />
                          </div>
                        )}

                        <div className={isKanjiEditing || item.hanViet ? '' : 'sm:col-span-2'}>
                          <label className="block text-[11px] font-bold text-slate-600 mb-0.5">
                            Nghĩa tiếng Việt *
                          </label>
                          <input
                            type="text"
                            required
                            value={item.meaningText}
                            onChange={(e) => handleUpdateDraftWord(idx, 'meaningText', e.target.value)}
                            className="w-full px-3 py-1.5 rounded-xl border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-slate-600 mb-0.5">
                            Ví dụ tiếng Nhật
                          </label>
                          <input
                            type="text"
                            value={item.exampleJa}
                            onChange={(e) => handleUpdateDraftWord(idx, 'exampleJa', e.target.value)}
                            className="w-full px-3 py-1.5 rounded-xl border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-slate-600 mb-0.5">
                            Dịch nghĩa ví dụ
                          </label>
                          <input
                            type="text"
                            value={item.exampleVi}
                            onChange={(e) => handleUpdateDraftWord(idx, 'exampleVi', e.target.value)}
                            className="w-full px-3 py-1.5 rounded-xl border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-[11px] font-bold text-slate-600 mb-0.5">
                            Ghi chú / Giải thích thêm
                          </label>
                          <textarea
                            rows={2}
                            value={item.note}
                            onChange={(e) => handleUpdateDraftWord(idx, 'note', e.target.value)}
                            className="w-full px-3 py-1.5 rounded-xl border border-slate-300 text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-amber-500"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-white border-t border-slate-200 flex items-center justify-end gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setEditingLesson(null)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
                >
                  {t?.common?.cancel || 'Hủy'}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 shadow-sm transition"
                >
                  <Check className="w-4 h-4" />
                  <span>Hoàn thành chỉnh sửa</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Xác nhận 2: Trước khi hoàn thành & lưu chỉnh sửa bài học */}
        {pendingSaveEditLesson && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Xác nhận hoàn thành chỉnh sửa bài học"
            className="fixed inset-0 z-[115] bg-slate-950/75  flex items-center justify-center p-4"
          >
            <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-emerald-200 space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                      Xác nhận hoàn thành chỉnh sửa
                    </h4>
                    <p className="text-xs text-slate-500">
                      Nội dung mới sẽ được cập nhật đồng bộ cho tất cả học viên
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={savingLessonEdit}
                  onClick={() => setPendingSaveEditLesson(null)}
                  className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-1.5 text-xs sm:text-sm text-slate-700">
                <p className="font-bold text-slate-900 break-words">
                  {pendingSaveEditLesson.title}
                </p>
                <p className="text-xs text-emerald-900">
                  Tổng số mục nội dung sau chỉnh sửa: <strong>{pendingSaveEditLesson.words.length} mục</strong>
                </p>
                <p className="text-xs text-slate-600 pt-0.5">
                  Bạn có chắc chắn muốn hoàn thành và lưu các thay đổi cho bài học này không?
                </p>
              </div>

              <div className="flex gap-2.5 pt-1">
                <button
                  type="button"
                  disabled={savingLessonEdit}
                  onClick={() => setPendingSaveEditLesson(null)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
                >
                  {t?.common?.cancel || 'Hủy'}
                </button>
                <button
                  type="button"
                  disabled={savingLessonEdit}
                  onClick={handleConfirmFinishEditLesson}
                  className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 transition"
                >
                  {savingLessonEdit && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>Xác nhận lưu</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </>
    );
  };

  // Dòng đầu tiên: 5 thư mục N5 | N4 | N3 | N2 | N1 xếp thẳng 1 hàng ngang
  const renderLevelTopRow = () => {
    if (isGuestMode && (lockedLessonId || lockedFolderId)) return null;
    return (
      <div className="bg-white rounded-2xl p-2 border border-slate-200 shadow-xs space-y-2">
        <div className="flex items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-2 min-w-0">
            {onBackToVocab && (
              <button
                type="button"
                onClick={() => {
                  if (activeLesson && studyMode === 'quicktest') {
                    requestGoBack(t?.tabs?.vocabOnly || 'Từ vựng', onBackToVocab);
                  } else {
                    onBackToVocab();
                  }
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition shrink-0"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{t?.common?.back || 'Quay lại'}</span>
              </button>
            )}
            <span className="font-extrabold text-xs sm:text-sm text-slate-900 truncate flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{lt.brandTitle || 'Học cùng Nhất Tâm'}</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
          {LEARN_LEVELS.map((lv) => {
            const active = selectedLevel === lv;
            const lvFolders = getSubfoldersByLevel(lv);
            const hasContent = lvFolders.some((sf) => getLessonsForSubfolder(sf.id).length > 0);
            return (
              <button
                key={lv}
                type="button"
                onClick={() => {
                  const doSwitchLevel = () => {
                    setSelectedLevel(lv);
                    setSelectedFolderId(null);
                    setSelectedLessonId(null);
                    setSelectedWeek(0);
                    setSelectedSubLevel('ALL');
                    setLessonSearch('');
                  };
                  if (activeLesson && studyMode === 'quicktest') {
                    requestGoBack(`Cấp độ ${lv}`, doSwitchLevel);
                  } else {
                    doSwitchLevel();
                  }
                }}
                className={`relative py-2.5 px-1 rounded-xl border-2 text-center font-extrabold text-xs sm:text-sm transition flex items-center justify-center gap-1 ${
                  active
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                    : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-white hover:border-indigo-300'
                }`}
              >
                <span>{lv}</span>
                {hasContent && (
                  <span
                    className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                      active ? 'bg-amber-300' : 'bg-emerald-500'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  // ===========================================================================
  // CHẾ ĐỘ 3: CHI TIẾT 1 BÀI HỌC (HÁN TỰ / TỪ VỰNG / NGỮ PHÁP + FLASHCARD)
  // ===========================================================================
  if (activeLesson) {
    const isGrammarLesson = activeLesson.category === 'grammar';
    const style = TOPIC_COLOR_STYLES[activeLesson.colorKey] || TOPIC_COLOR_STYLES.indigo;
    const lessonTitle = getLocalizedLessonField(activeLesson.title, lang);
    const lessonSummary = getLocalizedLessonField(activeLesson.summary, lang);
    const folderLabel = activeFolder ? getLocalizedLessonField(activeFolder.title, lang) : activeLesson.level;
    const words = activeLesson.words || [];
    const cardsList = flashcardWords.length > 0 ? flashcardWords : words;
    const currentCard = cardsList[cardIdx] || cardsList[0];
    const masteredCount = words.filter((w) => knownWordIds[w.id]).length;
    const canGoBackToFolderList = !isGuestMode || Boolean(lockedFolderId && !lockedLessonId);

    return (
      <div
        className={`space-y-4 ${!isCopyExempt ? 'nt-copy-protected' : ''}`}
        {...copyProtectionHandlers}
      >
        {renderLevelTopRow()}

        <div className="flex flex-wrap items-center justify-between gap-2">
          {canGoBackToFolderList ? (
            <button
              type="button"
              onClick={() => requestGoBack(folderLabel, () => setSelectedLessonId(null))}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 shadow-2xs transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{folderLabel}</span>
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>{lt.guestViewingBanner || 'Chế độ trải nghiệm dành cho Khách'}</span>
            </span>
          )}

          <div className="flex items-center gap-2">
            {canEditLessons && (
              <button
                type="button"
                onClick={() => requestStartEditLesson(activeLesson)}
                title="Chỉnh sửa nội dung bài học"
                aria-label="Chỉnh sửa nội dung bài học"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-slate-950 border-2 border-amber-700/35 shadow-md ring-2 ring-amber-200/80 text-xs font-black transition active:scale-95"
              >
                <span className="text-base leading-none" aria-hidden="true">✍️</span>
                <span>Sửa</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => openShareForLesson(activeLesson)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold shadow-xs transition"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{lt.shareBtn || 'Chia sẻ'}</span>
            </button>
          </div>
        </div>

        <div className={`rounded-3xl p-5 text-white bg-gradient-to-br ${style.header} shadow-md space-y-3`}>
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center text-2xl shrink-0">
              {activeLesson.icon}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap mb-1">
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-white/25">
                  {folderLabel}
                </span>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-slate-900/35">
                  {activeLesson.subLevel || activeLesson.level}
                </span>
              </div>
              <h2 className="font-extrabold text-base sm:text-lg leading-[1.9]"><RubyText text={lessonTitle} level="N4" enabled={showRuby && activeLesson?.category !== 'kanji'} /></h2>
              {lessonSummary && (
                <p className="text-xs text-white/90 mt-1 leading-[1.9]"><RubyText text={lessonSummary} level="N4" enabled={showRuby && activeLesson?.category !== 'kanji'} /></p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="inline-flex flex-wrap bg-white/15 p-1 rounded-xl text-xs font-bold gap-0.5">
              <button
                type="button"
                onClick={() => {
                  if (studyMode === 'quicktest' && !quickTestSubmitted) {
                    requestGoBack(
                      isGrammarLesson ? (lt.grammarListModeBtn || 'Cấu trúc ngữ pháp') : (lt.listModeBtn || 'Danh sách từ vựng'),
                      () => setStudyMode('list')
                    );
                  } else {
                    setStudyMode('list');
                  }
                }}
                className={`px-3 py-1.5 rounded-lg transition ${
                  studyMode === 'list' ? 'bg-white text-slate-900 shadow-xs' : 'text-white/90 hover:text-white'
                }`}
              >
                {isGrammarLesson
                  ? (lt.grammarListModeBtn || 'Cấu trúc ngữ pháp')
                  : (lt.listModeBtn || 'Danh sách từ vựng')}{' '}
                ({words.length})
              </button>
              <button
                type="button"
                onClick={() => {
                  const goFlashcard = () => {
                    setStudyMode('flashcard');
                    setCardFlipped(false);
                  };
                  if (studyMode === 'quicktest' && !quickTestSubmitted) {
                    requestGoBack(lt.flashcardModeBtn || 'Thẻ ghi nhớ (Flashcard)', goFlashcard);
                  } else {
                    goFlashcard();
                  }
                }}
                className={`px-3 py-1.5 rounded-lg transition ${
                  studyMode === 'flashcard' ? 'bg-white text-slate-900 shadow-xs' : 'text-white/90 hover:text-white'
                }`}
              >
                {lt.flashcardModeBtn || 'Thẻ ghi nhớ (Flashcard)'}
              </button>
              <button
                type="button"
                onClick={() => requestStartQuickTestForLesson(activeLesson, false)}
                className={`px-3 py-1.5 rounded-lg inline-flex items-center gap-1 transition ${
                  studyMode === 'quicktest' ? 'bg-amber-300 text-slate-950 shadow-xs' : 'text-white/95 hover:bg-white/15'
                }`}
              >
                <ClipboardCheck className="w-3.5 h-3.5" />
                <span>Test nhanh</span>
              </button>
              {canViewKanjiN3Results && (
                  <button
                    type="button"
                    onClick={() => {
                      const openResults = () => {
                        setStudyMode('quicktest_results');
                        setResultsScope('current');
                        setResultsTick(Date.now());
                        purgeExpiredKanjiN3QuickTestResultsNow();
                      };
                      if (studyMode === 'quicktest' && !quickTestSubmitted) {
                        requestGoBack('Xem kết quả', openResults);
                      } else {
                        openResults();
                      }
                    }}
                    className={`px-3 py-1.5 rounded-lg inline-flex items-center gap-1 transition ${
                      studyMode === 'quicktest_results'
                        ? 'bg-emerald-300 text-slate-950 shadow-xs'
                        : 'text-white/95 hover:bg-white/15'
                    }`}
                  >
                    <BarChart3 className="w-3.5 h-3.5" />
                    <span>Xem kết quả</span>
                    {(() => {
                      const activeCnt = kanjiN3Results.filter(
                        (r) => r.lessonId === activeLesson.id && (Number(r.expiresAt) || 0) > Date.now()
                      ).length;
                      return activeCnt > 0 ? (
                        <span className="ml-0.5 px-1.5 py-0.2 rounded-full bg-slate-950/20 text-[10px] font-black">
                          {activeCnt}
                        </span>
                      ) : null;
                    })()}
                  </button>
                )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {activeLesson?.category !== 'kanji' && (
                <RubyToggleControl enabled={showRuby} onChange={toggleRubyMode} variant="dark" />
              )}

              <div className="inline-flex items-center gap-1 bg-white/15 px-2 py-1 rounded-xl text-[11px]">
                <span className="font-bold text-white/95">Dịch VI:</span>
                <button
                  type="button"
                  onClick={() => setShowViTranslation(true)}
                  className={`px-1.5 py-0.5 rounded-md font-extrabold transition ${
                    showViTranslation ? 'bg-emerald-300 text-slate-950' : 'text-white/80 hover:text-white'
                  }`}
                >
                  Bật
                </button>
                <button
                  type="button"
                  onClick={() => setShowViTranslation(false)}
                  className={`px-1.5 py-0.5 rounded-md font-extrabold transition ${
                    !showViTranslation ? 'bg-white text-slate-900' : 'text-white/80 hover:text-white'
                  }`}
                >
                  Tắt
                </button>
              </div>

              {activeLesson?.category === 'vocab' && (
                <div className="inline-flex items-center gap-1 bg-white/15 px-2 py-1 rounded-xl text-[11px]">
                  <span className="font-bold text-white/95">Tốc độ:</span>
                  {[1.0, 0.8].map((rVal) => (
                    <button
                      key={rVal}
                      type="button"
                      onClick={() => setSpeechRate(rVal)}
                      className={`px-1.5 py-0.5 rounded-md font-extrabold transition ${
                        speechRate === rVal
                          ? 'bg-sky-300 text-slate-950'
                          : 'text-white/80 hover:text-white'
                      }`}
                    >
                      {rVal === 1.0 ? '1.0×' : '0.8×'}
                    </button>
                  ))}
                </div>
              )}

              <span className="text-xs font-bold bg-white/20 px-3 py-1 rounded-full">
                ✓ {lt.masteredCountLabel || 'Đã thuộc'}: {masteredCount}/{words.length}
              </span>
            </div>
          </div>
        </div>

        {studyMode === 'quicktest_results' && canViewKanjiN3Results ? (
          <div className="bg-white rounded-3xl p-4 sm:p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <span className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <BarChart3 className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-sm sm:text-base">
                    Kết quả Test nhanh — Học cùng Nhất Tâm
                  </h3>
                  <p className="text-xs text-slate-500">
                    Hiển thị kết quả của tất cả thành viên trong vòng 90 phút gần nhất (tự động xóa sau 90 phút để tiết kiệm dung lượng máy chủ).
                  </p>
                </div>
              </div>

              <div className="inline-flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setResultsScope('current')}
                  className={`px-3 py-1.5 rounded-lg transition ${
                    resultsScope === 'current' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Bài hiện tại
                </button>
                <button
                  type="button"
                  onClick={() => setResultsScope('all')}
                  className={`px-3 py-1.5 rounded-lg transition ${
                    resultsScope === 'all' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Tất cả bài học
                </button>
              </div>
            </div>

            {(() => {
              const nowMs = resultsTick || Date.now();
              const activePool = kanjiN3Results.filter(
                (r) => (Number(r.expiresAt) || Number(r.completedAt) + 90 * 60 * 1000) > nowMs
              );
              const scoped = resultsScope === 'current'
                ? activePool.filter((r) => r.lessonId === activeLesson.id)
                : activePool;

              // Ánh xạ userId / username -> danh sách Lớp học mà học viên đang tham gia
              const userIdByUsername = new Map();
              (users || []).forEach((u) => {
                if (u?.username && u?.id) {
                  userIdByUsername.set(String(u.username).trim().toLowerCase(), u.id);
                }
              });

              const classesByUid = new Map();
              const allClassesSorted = [...(classes || [])].sort((a, b) =>
                String(a.code || a.title || '').localeCompare(String(b.code || b.title || ''), 'vi')
              );
              allClassesSorted.forEach((cls) => {
                if (!cls?.id) return;
                const memberIds = new Set([...(cls.studentIds || []), ...(cls.teacherIds || [])]);
                memberIds.forEach((uid) => {
                  const arr = classesByUid.get(uid) || [];
                  arr.push(cls);
                  classesByUid.set(uid, arr);
                });
              });

              const resolveItemClasses = (item) => {
                const direct = item?.userId ? classesByUid.get(item.userId) : null;
                if (direct && direct.length > 0) return direct;
                const uname = String(item?.username || '').trim().toLowerCase();
                const mappedUid = uname ? userIdByUsername.get(uname) : null;
                if (mappedUid && classesByUid.has(mappedUid)) return classesByUid.get(mappedUid);
                return [];
              };

              // Gắn lớp học cho từng lượt nộp bài & lọc theo tìm kiếm
              const q = resultsSearch.trim().toLowerCase();
              const enrichedScoped = scoped.map((r) => {
                const itemClasses = resolveItemClasses(r);
                return { ...r, _classes: itemClasses };
              });

              const searchMatched = enrichedScoped.filter((r) => {
                if (!q) return true;
                const classNamesStr = r._classes.map((c) => `${c.code || ''} ${c.title || ''}`).join(' ').toLowerCase();
                return (
                  (r.userName || '').toLowerCase().includes(q) ||
                  (r.username || '').toLowerCase().includes(q) ||
                  (r.lessonTitle || '').toLowerCase().includes(q) ||
                  classNamesStr.includes(q)
                );
              });

              // Xây dựng các nhóm phân loại tách biệt theo từng Lớp học
              const classBuckets = [];
              allClassesSorted.forEach((cls) => {
                const itemsInClass = searchMatched.filter((r) => r._classes.some((c) => c.id === cls.id));
                if (itemsInClass.length > 0 || resultsClassFilter === cls.id) {
                  classBuckets.push({
                    id: cls.id,
                    label: cls.code ? `${cls.code} • ${cls.title}` : cls.title,
                    category: cls.category || '',
                    items: itemsInClass
                  });
                }
              });

              const unassignedItems = searchMatched.filter((r) => r._classes.length === 0);
              if (unassignedItems.length > 0 || resultsClassFilter === 'unassigned') {
                classBuckets.push({
                  id: 'unassigned',
                  label: 'Chưa xếp lớp / Thành viên tự do',
                  category: '',
                  items: unassignedItems
                });
              }

              const visibleBuckets =
                resultsClassFilter === 'all'
                  ? classBuckets
                  : classBuckets.filter((b) => b.id === resultsClassFilter);

              const displayedItems =
                resultsClassFilter === 'all'
                  ? searchMatched
                  : visibleBuckets.flatMap((b) => b.items);

              const avgPct =
                displayedItems.length > 0
                  ? Math.round(
                      displayedItems.reduce((sum, r) => sum + (Number(r.percent) || 0), 0) /
                        displayedItems.length
                    )
                  : 0;
              const passCnt = displayedItems.filter((r) => (Number(r.percent) || 0) >= 80).length;

              return (
                <>
                  {/* Thanh chọn phân loại học viên theo từng Lớp học */}
                  <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
                    <span className="text-slate-500 mr-1">🏫 Lớp học:</span>
                    <button
                      type="button"
                      onClick={() => setResultsClassFilter('all')}
                      className={`px-3 py-1.5 rounded-xl border transition ${
                        resultsClassFilter === 'all'
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      Tất cả lớp ({searchMatched.length})
                    </button>
                    {allClassesSorted.map((cls) => {
                      const cnt = enrichedScoped.filter((r) => r._classes.some((c) => c.id === cls.id)).length;
                      if (cnt === 0 && resultsClassFilter !== cls.id) return null;
                      return (
                        <button
                          key={cls.id}
                          type="button"
                          onClick={() => setResultsClassFilter(cls.id)}
                          className={`px-3 py-1.5 rounded-xl border transition ${
                            resultsClassFilter === cls.id
                              ? 'bg-indigo-600 text-white border-indigo-600'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-indigo-50'
                          }`}
                        >
                          {cls.code ? `${cls.code} • ` : ''}{cls.title} ({cnt})
                        </button>
                      );
                    })}
                    {enrichedScoped.some((r) => r._classes.length === 0) && (
                      <button
                        type="button"
                        onClick={() => setResultsClassFilter('unassigned')}
                        className={`px-3 py-1.5 rounded-xl border transition ${
                          resultsClassFilter === 'unassigned'
                            ? 'bg-amber-500 text-slate-950 border-amber-500'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-amber-50'
                        }`}
                      >
                        Chưa xếp lớp ({enrichedScoped.filter((r) => r._classes.length === 0).length})
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
                      <p className="text-[11px] font-bold text-slate-500">Lượt nộp (90 phút)</p>
                      <p className="font-black text-lg text-slate-900 mt-0.5">{displayedItems.length}</p>
                    </div>
                    <div className="p-3 rounded-2xl bg-indigo-50 border border-indigo-200">
                      <p className="text-[11px] font-bold text-indigo-700">Điểm trung bình</p>
                      <p className="font-black text-lg text-indigo-900 mt-0.5">{avgPct}%</p>
                    </div>
                    <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200">
                      <p className="text-[11px] font-bold text-emerald-700">Đạt từ 80% trở lên</p>
                      <p className="font-black text-lg text-emerald-900 mt-0.5">{passCnt}</p>
                    </div>
                  </div>

                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={resultsSearch}
                      onChange={(e) => setResultsSearch(e.target.value)}
                      placeholder="Tìm theo tên, ID thành viên, tên lớp học hoặc tên bài học..."
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
                    />
                  </div>

                  {visibleBuckets.length === 0 || displayedItems.length === 0 ? (
                    <div className="py-10 text-center text-xs sm:text-sm text-slate-500 bg-slate-50 rounded-2xl border border-slate-200">
                      Chưa có kết quả Test nhanh nào trong 90 phút gần nhất.
                    </div>
                  ) : (
                    <div className="space-y-3.5 max-h-[60dvh] overflow-y-auto pr-0.5">
                      {visibleBuckets.map((bucket) => {
                        const bAvg =
                          bucket.items.length > 0
                            ? Math.round(
                                bucket.items.reduce((s, x) => s + (Number(x.percent) || 0), 0) /
                                  bucket.items.length
                              )
                            : 0;
                        const isUnassigned = bucket.id === 'unassigned';
                        return (
                          <div
                            key={bucket.id}
                            className={`rounded-2xl border overflow-hidden ${
                              isUnassigned ? 'border-amber-200 bg-amber-50/20' : 'border-indigo-200 bg-white'
                            }`}
                          >
                            <div
                              className={`px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 border-b ${
                                isUnassigned
                                  ? 'bg-amber-50 border-amber-200 text-amber-950'
                                  : 'bg-indigo-50/80 border-indigo-200 text-indigo-950'
                              }`}
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <span className="text-base leading-none shrink-0">
                                  {isUnassigned ? '👤' : '🏫'}
                                </span>
                                <h4 className="font-extrabold text-xs sm:text-sm truncate">
                                  {bucket.label}
                                </h4>
                              </div>
                              <div className="flex items-center gap-1.5 text-[11px] font-bold shrink-0">
                                <span className="px-2 py-0.5 rounded-full bg-white/80 border border-black/10">
                                  {bucket.items.length} lượt nộp
                                </span>
                                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                                  TB {bAvg}%
                                </span>
                              </div>
                            </div>

                            <div className="divide-y divide-slate-100 bg-white">
                              {bucket.items.map((item) => {
                                const pct = Number(item.percent) || 0;
                                const scoreCls =
                                  pct >= 80
                                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                    : pct >= 50
                                      ? 'bg-amber-50 text-amber-800 border-amber-200'
                                      : 'bg-rose-50 text-rose-800 border-rose-200';
                                const timeLabel = item.completedAt
                                  ? new Date(item.completedAt).toLocaleTimeString('vi-VN', {
                                      hour: '2-digit',
                                      minute: '2-digit'
                                    })
                                  : '';
                                return (
                                  <div
                                    key={`${bucket.id}_${item.id}`}
                                    className="p-3.5 hover:bg-slate-50/80 flex flex-wrap items-center justify-between gap-3 transition"
                                  >
                                    <div className="min-w-0 flex-1 space-y-0.5">
                                      <div className="flex items-center gap-2 flex-wrap">
                                        <span className="font-extrabold text-sm text-slate-900 truncate">
                                          {item.userName}
                                        </span>
                                        {item.username && (
                                          <span className="text-[11px] text-slate-500">@{item.username}</span>
                                        )}
                                        {timeLabel && (
                                          <span className="text-[11px] text-slate-400">• Nộp lúc {timeLabel}</span>
                                        )}
                                      </div>
                                      {resultsScope === 'all' && item.lessonTitle && (
                                        <p className="text-xs text-slate-600 truncate">{item.lessonTitle}</p>
                                      )}
                                    </div>

                                    <div className="flex items-center gap-2 shrink-0">
                                      <span className={`px-2.5 py-1 rounded-xl border text-xs font-black ${scoreCls}`}>
                                        {item.correctCount}/{item.totalCount} ({pct}%)
                                      </span>
                                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-100 text-slate-600 text-[11px] font-bold">
                                        <Clock className="w-3 h-3" />
                                        <span>{formatQuickTestRemainingLabel(item, nowMs)}</span>
                                      </span>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </>
              );
            })()}
          </div>
        ) : studyMode === 'quicktest' ? (
          <div className="bg-white rounded-3xl p-4 sm:p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                  <ClipboardCheck className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-sm sm:text-base">
                    Test nhanh bài học ({quickTestQuestions.length} câu)
                  </h3>
                  <p className="text-xs text-slate-500">
                    {quickTestQuestions.some((q) => q.isPracticeBank)
                      ? `練習 (${quickTestQuestions.filter((q) => q.kind === 'r1' || q.kind === 'r2').length} câu) • 実戦問題 (${quickTestQuestions.filter((q) => q.kind && q.kind.startsWith('j')).length} câu) — Đã chọn: ${Object.keys(quickTestAnswers).length}/${quickTestQuestions.length}`
                      : `Đã chọn: ${Object.keys(quickTestAnswers).length}/${quickTestQuestions.length} câu`}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => requestStartQuickTestForLesson(activeLesson, true)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{quickTestQuestions.some((q) => q.isPracticeBank || q.isAuthenticKanji) ? 'Làm lại' : 'Đổi bộ câu hỏi'}</span>
              </button>
            </div>

            {quickTestSubmitted && (
              <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-50 to-indigo-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                    Kết quả Test nhanh
                  </p>
                  <p className="font-black text-lg sm:text-xl text-slate-900">
                    {quickTestQuestions.filter((q) => quickTestAnswers[q.id] === q.correctIndex).length} / {quickTestQuestions.length} câu đúng
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => requestStartQuickTestForLesson(activeLesson, true)}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Làm lại Test nhanh</span>
                </button>
              </div>
            )}

            {quickTestQuestions.some((q) => q.isPracticeBank) ? (
              <div className="space-y-5">
                {(() => {
                  const sections = [];
                  quickTestQuestions.forEach((q, globalIdx) => {
                    const key = q.instructionJa || q.kind || 'default';
                    let sec = sections.find((s) => s.key === key);
                    if (!sec) {
                      sec = {
                        key,
                        kind: q.kind,
                        sectionBadge: q.sectionBadge,
                        sectionTone: q.sectionTone,
                        instructionJa: q.instructionJa,
                        items: []
                      };
                      sections.push(sec);
                    }
                    sec.items.push({ q, globalIdx });
                  });

                  return sections.map((sec, secIdx) => {
                    const headerToneCls =
                      sec.sectionTone === 'teal'
                        ? 'bg-teal-50/90 border-teal-200 text-teal-950'
                        : sec.sectionTone === 'amber'
                          ? 'bg-amber-50/90 border-amber-200 text-amber-950'
                          : sec.sectionTone === 'rose'
                            ? 'bg-rose-50/90 border-rose-200 text-rose-950'
                            : 'bg-indigo-50/90 border-indigo-200 text-indigo-950';
                    const badgeToneCls =
                      sec.sectionTone === 'teal'
                        ? 'bg-teal-600 text-white'
                        : sec.sectionTone === 'amber'
                          ? 'bg-amber-500 text-slate-950'
                          : sec.sectionTone === 'rose'
                            ? 'bg-rose-600 text-white'
                            : 'bg-indigo-600 text-white';

                    return (
                      <section
                        key={sec.key}
                        className="rounded-2xl border border-slate-200/90 bg-slate-50/40 overflow-hidden"
                      >
                        <div className={`px-4 py-3 border-b flex flex-wrap items-center justify-between gap-2 ${headerToneCls}`}>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className={`text-xs font-black px-2.5 py-1 rounded-lg shadow-2xs ${badgeToneCls}`}>
                              <RubyText text={`問題${secIdx + 1}`} level="N4" enabled={showRuby && activeLesson?.category !== 'kanji'} />
                            </span>
                            {sec.sectionBadge && (
                              <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-white/80 border border-black/10 text-slate-700">
                                <RubyText
                                  text={sec.sectionBadge.replace(/・問題\d+$/, '')}
                                  level="N4"
                                  enabled={showRuby && activeLesson?.category !== 'kanji'}
                                />
                              </span>
                            )}
                            {sec.instructionJa && (
                              <p className="font-extrabold text-xs sm:text-sm leading-[1.95]">
                                <RubyText text={sec.instructionJa} level="N4" enabled={showRuby && activeLesson?.category !== 'kanji'} />
                              </p>
                            )}
                          </div>
                          <span className="text-[11px] font-bold text-slate-600 bg-white/75 px-2 py-0.5 rounded-full">
                            {sec.items.length} câu
                          </span>
                        </div>

                        <div className="p-3 sm:p-4 space-y-3">
                          {sec.items.map(({ q, globalIdx }) => {
                            const chosen = quickTestAnswers[q.id];
                            const isCorrect = quickTestSubmitted && chosen === q.correctIndex;
                            return (
                              <div
                                key={q.id}
                                className={`p-3.5 sm:p-4 rounded-2xl border space-y-3 ${
                                  quickTestSubmitted
                                    ? isCorrect
                                      ? 'bg-emerald-50/50 border-emerald-200'
                                      : 'bg-rose-50/50 border-rose-200'
                                    : 'bg-white border-slate-200'
                                }`}
                              >
                                <div className="flex items-start justify-between gap-2">
                                  <div className="flex items-baseline gap-2 flex-wrap min-w-0">
                                    <span className="text-[11px] font-black px-2 py-0.5 rounded-lg bg-slate-900 text-white shrink-0">
                                      Câu {globalIdx + 1}
                                    </span>
                                    <p className="font-extrabold text-sm sm:text-base text-slate-900 leading-[2.05]">
                                      <RubyText text={q.promptJa} level="N4" enabled={showRuby && activeLesson?.category !== 'kanji'} />
                                    </p>
                                  </div>
                                  {quickTestSubmitted && (
                                    <span
                                      className={`text-xs font-extrabold shrink-0 ${
                                        isCorrect ? 'text-emerald-700' : 'text-rose-700'
                                      }`}
                                    >
                                      {isCorrect ? '✓ Chính xác' : '✕ Chưa đúng'}
                                    </span>
                                  )}
                                </div>

                                <div className={q.kind === 'j4' ? 'grid grid-cols-1 gap-2' : 'grid grid-cols-1 sm:grid-cols-2 gap-2'}>
                                  {q.options.map((opt, oIdx) => {
                                    const isPicked = chosen === oIdx;
                                    const isRightOpt = oIdx === q.correctIndex;
                                    let btnCls = 'bg-slate-50/70 border-slate-200 hover:border-indigo-300 hover:bg-white text-slate-800';
                                    if (quickTestSubmitted) {
                                      if (isRightOpt) {
                                        btnCls = 'bg-emerald-50 border-emerald-500 text-emerald-950 ring-1 ring-emerald-400';
                                      } else if (isPicked && !isRightOpt) {
                                        btnCls = 'bg-rose-50 border-rose-400 text-rose-900';
                                      }
                                    } else if (isPicked) {
                                      btnCls = 'bg-indigo-600 border-indigo-600 text-white shadow-xs';
                                    }

                                    const optLabel = q.kind === 'r1'
                                      ? (['a', 'b'][oIdx] || String(oIdx + 1))
                                      : String(oIdx + 1);

                                    return (
                                      <button
                                        key={oIdx}
                                        type="button"
                                        disabled={quickTestSubmitted}
                                        onClick={() =>
                                          setQuickTestAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                                        }
                                        className={`text-left p-3 rounded-xl border text-xs sm:text-sm font-semibold transition flex items-start gap-2 ${btnCls}`}
                                      >
                                        <span
                                          className={`w-5 h-5 rounded-full text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5 ${
                                            !quickTestSubmitted && isPicked
                                              ? 'bg-white/25 text-white'
                                              : 'bg-slate-200/80 text-slate-800'
                                          }`}
                                        >
                                          {optLabel}
                                        </span>
                                        <span className="leading-[1.95]">
                                          <RubyText text={opt} level="N4" enabled={showRuby && activeLesson?.category !== 'kanji'} />
                                        </span>
                                      </button>
                                    );
                                  })}
                                </div>

                                {quickTestSubmitted && q.explanationVi && (
                                  <div className="p-2.5 rounded-xl bg-white/95 border border-slate-200 text-xs text-slate-700 leading-relaxed flex items-start gap-1.5">
                                    <Lightbulb className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                                    <span>
                                      <strong className="text-slate-900">Giải thích: </strong>
                                      {q.explanationVi}
                                    </span>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </section>
                    );
                  });
                })()}
              </div>
            ) : quickTestQuestions.some((q) => q.isAuthenticKanji) ? (
              <div className="space-y-3">
                {quickTestQuestions.map((q, qIdx) => {
                  const chosen = quickTestAnswers[q.id];
                  const isCorrect = quickTestSubmitted && chosen === q.correctIndex;
                  return (
                    <div
                      key={q.id}
                      className={`p-3.5 sm:p-4 rounded-2xl border space-y-3 ${
                        quickTestSubmitted
                          ? isCorrect
                            ? 'bg-emerald-50/50 border-emerald-200'
                            : 'bg-rose-50/50 border-rose-200'
                          : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-baseline gap-2 flex-wrap min-w-0">
                          <span className="text-[11px] font-black px-2 py-0.5 rounded-lg bg-indigo-100 text-indigo-800 shrink-0">
                            Câu {qIdx + 1}
                          </span>
                          <p
                            data-no-auto-translate="true"
                            className="font-extrabold text-sm sm:text-base text-slate-900 leading-relaxed"
                          >
                            {q.promptJa}
                          </p>
                        </div>
                        {quickTestSubmitted && (
                          <span
                            className={`text-xs font-extrabold shrink-0 ${
                              isCorrect ? 'text-emerald-700' : 'text-rose-700'
                            }`}
                          >
                            {isCorrect ? '✓ Chính xác' : '✕ Chưa đúng'}
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options.map((opt, oIdx) => {
                          const isPicked = chosen === oIdx;
                          const isRightOpt = oIdx === q.correctIndex;
                          let btnCls = 'bg-slate-50/70 border-slate-200 hover:border-indigo-300 hover:bg-white text-slate-800';
                          if (quickTestSubmitted) {
                            if (isRightOpt) {
                              btnCls = 'bg-emerald-50 border-emerald-500 text-emerald-950 ring-1 ring-emerald-400';
                            } else if (isPicked && !isRightOpt) {
                              btnCls = 'bg-rose-50 border-rose-400 text-rose-900';
                            }
                          } else if (isPicked) {
                            btnCls = 'bg-indigo-600 border-indigo-600 text-white shadow-xs';
                          }
                          const optLabel = ['a', 'b', 'c', 'd'][oIdx] || String(oIdx + 1);
                          return (
                            <button
                              key={oIdx}
                              type="button"
                              disabled={quickTestSubmitted}
                              onClick={() =>
                                setQuickTestAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                              }
                              className={`text-left p-3 rounded-xl border text-xs sm:text-sm font-semibold transition flex items-start gap-2 ${btnCls}`}
                            >
                              <span
                                className={`w-5 h-5 rounded-full text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5 ${
                                  !quickTestSubmitted && isPicked
                                    ? 'bg-white/25 text-white'
                                    : 'bg-slate-200/80 text-slate-800'
                                }`}
                              >
                                {optLabel}
                              </span>
                              <span data-no-auto-translate="true" className="leading-relaxed">{opt}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-3.5">
                {quickTestQuestions.map((q, qIdx) => {
                  const chosen = quickTestAnswers[q.id];
                  const isCorrect = quickTestSubmitted && chosen === q.correctIndex;
                  return (
                    <div
                      key={q.id}
                      className={`p-4 rounded-2xl border space-y-3 ${
                        quickTestSubmitted
                          ? isCorrect
                            ? 'bg-emerald-50/40 border-emerald-200'
                            : 'bg-rose-50/40 border-rose-200'
                          : 'bg-slate-50/70 border-slate-200'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2 flex-wrap">
                        <div className="flex items-baseline gap-2 flex-wrap">
                          <span className="text-[11px] font-black px-2 py-0.5 rounded-lg bg-indigo-100 text-indigo-800">
                            Câu {qIdx + 1}
                          </span>
                          <span className="font-black text-base sm:text-lg text-slate-900 leading-[1.9]">
                            <RubyText text={q.word} level="N4" enabled={showRuby && activeLesson?.category !== 'kanji'} />
                          </span>
                          {q.reading && (
                            <span className="text-xs font-semibold text-indigo-700">
                              ({q.reading})
                            </span>
                          )}
                          {q.hanViet && (
                            <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-900">
                              {q.hanViet}
                            </span>
                          )}
                        </div>
                        {quickTestSubmitted && (
                          <span
                            className={`text-xs font-extrabold ${
                              isCorrect ? 'text-emerald-700' : 'text-rose-700'
                            }`}
                          >
                            {isCorrect ? '✓ Chính xác' : '✕ Chưa đúng'}
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options.map((opt, oIdx) => {
                          const isPicked = chosen === oIdx;
                          const isRightOpt = oIdx === q.correctIndex;
                          let btnCls = 'bg-white border-slate-200 hover:border-indigo-300 text-slate-800';
                          if (quickTestSubmitted) {
                            if (isRightOpt) {
                              btnCls = 'bg-emerald-50 border-emerald-500 text-emerald-950 ring-1 ring-emerald-400';
                            } else if (isPicked && !isRightOpt) {
                              btnCls = 'bg-rose-50 border-rose-400 text-rose-900';
                            }
                          } else if (isPicked) {
                            btnCls = 'bg-indigo-600 border-indigo-600 text-white shadow-xs';
                          }

                          return (
                            <button
                              key={oIdx}
                              type="button"
                              disabled={quickTestSubmitted}
                              onClick={() =>
                                setQuickTestAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                              }
                              className={`text-left p-3 rounded-xl border text-xs sm:text-sm font-semibold transition flex items-start gap-2 ${btnCls}`}
                            >
                              <span
                                className={`w-5 h-5 rounded-full text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5 ${
                                  !quickTestSubmitted && isPicked
                                    ? 'bg-white/25 text-white'
                                    : 'bg-slate-200/80 text-slate-800'
                                }`}
                              >
                                {['A', 'B', 'C', 'D'][oIdx] || oIdx + 1}
                              </span>
                              <span className="leading-snug">{opt}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {!quickTestSubmitted && quickTestQuestions.length > 0 && (
              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setQuickTestSubmitted(true);
                    if (activeLesson?.id && !isGuestMode && currentUser?.id && quickTestQuestions.length > 0) {
                      const correctCnt = quickTestQuestions.filter(
                        (q) => quickTestAnswers[q.id] === q.correctIndex
                      ).length;
                      submitKanjiN3QuickTestResult({
                        user: currentUser,
                        lessonId: activeLesson.id,
                        lessonTitle: getLocalizedLessonField(activeLesson.title, 'vi') || activeLesson.id,
                        correctCount: correctCnt,
                        totalCount: quickTestQuestions.length
                      });
                    }
                  }}
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow-sm inline-flex items-center gap-1.5 transition"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Nộp bài & Chấm điểm</span>
                </button>
              </div>
            )}
          </div>
        ) : studyMode === 'flashcard' && currentCard ? (
          <div className="max-w-xl mx-auto space-y-3.5">
            <div className="flex items-center justify-between gap-2 px-1">
              <span className="text-xs font-bold text-slate-600">
                {cardIdx + 1} / {cardsList.length}
              </span>
              <button
                type="button"
                onClick={() => {
                  setFlashcardWords(shuffleArrayCopy(words));
                  setCardIdx(0);
                  setCardFlipped(false);
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-bold text-indigo-700 transition"
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>{lt.shuffleCardsBtn || 'Xáo trộn thẻ'}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setCardFlipped((v) => !v)}
              className="w-full min-h-[275px] p-6 rounded-3xl bg-white border-2 border-indigo-200 hover:border-indigo-400 shadow-md text-center flex flex-col items-center justify-center gap-3 transition"
            >
              <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                {cardFlipped
                  ? (lt.flashcardBackLabel || 'Nghĩa, Ví dụ & Giải thích')
                  : (lt.flashcardFrontLabel || 'Mặt trước — Chạm để lật thẻ')}
              </span>

              {!cardFlipped ? (
                <>
                  <div className="flex items-center justify-center gap-2.5 flex-wrap">
                    <p className="font-black text-2xl sm:text-3xl text-slate-900 tracking-wide leading-[1.9]">
                      <RubyText text={currentCard.word} level="N4" enabled={showRuby && activeLesson?.category !== 'kanji'} />
                    </p>
                    {activeLesson?.category === 'vocab' && (
                      <span
                        role="button"
                        tabIndex={0}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSpeakVocabWord(currentCard);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            e.stopPropagation();
                            handleSpeakVocabWord(currentCard);
                          }
                        }}
                        title="Phát âm từ vựng (giọng nữ)"
                        aria-label="Phát âm từ vựng (giọng nữ)"
                        className={`inline-flex items-center justify-center w-9 h-9 rounded-full border text-lg cursor-pointer select-none transition active:scale-95 ${
                          speakingWordKey === String(currentCard.id || currentCard.word || '')
                            ? 'bg-rose-100 border-rose-400 ring-2 ring-rose-300 animate-pulse'
                            : 'bg-indigo-50 hover:bg-indigo-100 border-indigo-200'
                        }`}
                      >
                        🔊
                      </span>
                    )}
                    {activeLesson?.category === 'vocab' && getSpeechVariants(currentCard).alt && (
                      <span
                        role="button"
                        tabIndex={0}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSpeakVocabWord(currentCard, 'alt');
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            e.stopPropagation();
                            handleSpeakVocabWord(currentCard, 'alt');
                          }
                        }}
                        title={`Nghe cách đọc thứ 2: ${getSpeechVariants(currentCard).alt}`}
                        aria-label={`Nghe cách đọc thứ 2: ${getSpeechVariants(currentCard).alt}`}
                        className={`inline-flex items-center justify-center px-2 h-9 rounded-full border text-xs font-black cursor-pointer select-none transition active:scale-95 ${
                          speakingWordKey === `${String(currentCard.id || currentCard.word || '')}__alt`
                            ? 'bg-rose-100 border-rose-400 text-rose-800 ring-2 ring-rose-300 animate-pulse'
                            : 'bg-white hover:bg-indigo-50 border-indigo-200 text-indigo-700'
                        }`}
                      >
                        ②
                      </span>
                    )}
                  </div>
                  {currentCard.hanViet && (
                    <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                      {currentCard.hanViet}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 text-xs text-slate-400 mt-2">
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>{lt.tapToFlip || 'Nhấn vào thẻ để xem giải thích'}</span>
                  </span>
                </>
              ) : (
                <>
                  <div className="space-y-1">
                    <p className="text-sm sm:text-base font-extrabold text-indigo-700">
                      {isGrammarLesson ? `${lt.connectionLabel || 'Kết nối'}: ${currentCard.reading}` : currentCard.reading}
                    </p>
                    <p className="font-extrabold text-base sm:text-lg text-rose-700">
                      {showViTranslation
                        ? getLocalizedLessonField(currentCard.meaning, lang)
                        : '••• (Đang tắt dịch tiếng Việt)'}
                    </p>
                  </div>
                  <div className="w-full p-3 rounded-2xl bg-slate-50 border border-slate-200 text-left space-y-1">
                    <p className="text-xs sm:text-sm font-bold text-slate-900 leading-[2.0]"><RubyText text={currentCard.exampleJa} level="N4" enabled={showRuby && activeLesson?.category !== 'kanji'} excludeKanjiText={currentCard.word} /></p>
                    {showViTranslation && currentCard.exampleVi && <p className="text-xs text-slate-600">🇻🇳 {currentCard.exampleVi}</p>}
                  </div>
                  {currentCard.note && (
                    <div className="w-full p-2.5 rounded-xl bg-amber-50/80 border border-amber-200 text-left text-xs text-amber-950 flex items-start gap-1.5">
                      <Lightbulb className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                      <span className="leading-[1.95]"><RubyText text={currentCard.note} level="N4" enabled={showRuby && activeLesson?.category !== 'kanji'} /></span>
                    </div>
                  )}
                </>
              )}
            </button>

            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                disabled={cardIdx === 0}
                onClick={() => {
                  setCardIdx((i) => Math.max(0, i - 1));
                  setCardFlipped(false);
                }}
                className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 disabled:opacity-40 text-xs font-bold text-slate-700 inline-flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>{lt.prevCardBtn || 'Thẻ trước'}</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setKnownWordIds((prev) => ({ ...prev, [currentCard.id]: !prev[currentCard.id] }))
                }
                className={`px-4 py-2 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 transition ${
                  knownWordIds[currentCard.id]
                    ? 'bg-emerald-600 text-white'
                    : 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {knownWordIds[currentCard.id]
                    ? (lt.markedKnown || 'Đã thuộc')
                    : (lt.markKnown || 'Đánh dấu đã thuộc')}
                </span>
              </button>

              <button
                type="button"
                disabled={cardIdx >= cardsList.length - 1}
                onClick={() => {
                  setCardIdx((i) => Math.min(cardsList.length - 1, i + 1));
                  setCardFlipped(false);
                }}
                className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-xs font-bold text-white inline-flex items-center gap-1"
              >
                <span>{lt.nextCardBtn || 'Thẻ tiếp'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className={isGrammarLesson ? 'space-y-3' : 'grid grid-cols-1 sm:grid-cols-2 gap-3'}>
            {words.map((w, idx) => {
              const isKnown = Boolean(knownWordIds[w.id]);
              const meaningStr = getLocalizedLessonField(w.meaning, lang);
              return (
                <div
                  key={w.id}
                  className={`rounded-2xl p-4 border shadow-2xs space-y-2 transition ${
                    isKnown ? 'bg-emerald-50/50 border-emerald-300' : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
                          #{idx + 1}
                        </span>
                        <span className="font-extrabold text-base text-slate-900 leading-[1.9]"><RubyText text={w.word} level="N4" enabled={showRuby && activeLesson?.category !== 'kanji'} /></span>
                        {!isGrammarLesson && w.reading && (
                          <span className="text-xs font-semibold text-indigo-700">{w.reading}</span>
                        )}
                        {w.hanViet && (
                          <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                            {w.hanViet}
                          </span>
                        )}
                      </div>
                      {isGrammarLesson && w.reading && (
                        <p className="text-xs font-bold text-indigo-700 bg-indigo-50/80 border border-indigo-100 rounded-lg px-2.5 py-1 inline-block">
                          {lt.connectionLabel || 'Kết nối'}: {w.reading}
                        </p>
                      )}
                      <p className="text-xs sm:text-sm font-bold text-rose-700">
                        {showViTranslation ? meaningStr : '••• (Đang tắt dịch tiếng Việt)'}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {activeLesson?.category === 'vocab' && (
                        <button
                          type="button"
                          onClick={() => handleSpeakVocabWord(w)}
                          title="Phát âm từ vựng (giọng nữ)"
                          aria-label="Phát âm từ vựng (giọng nữ)"
                          className={`inline-flex items-center justify-center w-8 h-8 rounded-lg border text-base transition active:scale-95 ${
                            speakingWordKey === String(w.id || w.word || '')
                              ? 'bg-rose-100 border-rose-400 ring-2 ring-rose-300 animate-pulse'
                              : 'bg-indigo-50 hover:bg-indigo-100 border-indigo-200'
                          }`}
                        >
                          🔊
                        </button>
                      )}
                      {activeLesson?.category === 'vocab' && getSpeechVariants(w).alt && (
                        <button
                          type="button"
                          onClick={() => handleSpeakVocabWord(w, 'alt')}
                          title={`Nghe cách đọc thứ 2: ${getSpeechVariants(w).alt}`}
                          aria-label={`Nghe cách đọc thứ 2: ${getSpeechVariants(w).alt}`}
                          className={`inline-flex items-center justify-center w-7 h-8 rounded-lg border text-[11px] font-black transition active:scale-95 ${
                            speakingWordKey === `${String(w.id || w.word || '')}__alt`
                              ? 'bg-rose-100 border-rose-400 text-rose-800 ring-2 ring-rose-300 animate-pulse'
                              : 'bg-white hover:bg-indigo-50 border-indigo-200 text-indigo-700'
                          }`}
                        >
                          ②
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          setKnownWordIds((prev) => ({ ...prev, [w.id]: !prev[w.id] }))
                        }
                        title={lt.markKnown || 'Đánh dấu đã thuộc'}
                        className={`p-1.5 rounded-lg border transition shrink-0 ${
                          isKnown
                            ? 'bg-emerald-600 border-emerald-600 text-white'
                            : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-emerald-600'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 space-y-0.5 text-xs">
                    <p className="font-semibold text-slate-800 leading-[2.0]"><RubyText text={w.exampleJa} level="N4" enabled={showRuby && activeLesson?.category !== 'kanji'} excludeKanjiText={w.word} /></p>
                    {showViTranslation && w.exampleVi && <p className="text-slate-500">🇻🇳 {w.exampleVi}</p>}
                  </div>

                  {w.note && (
                    <div className="p-2 rounded-xl bg-amber-50/70 border border-amber-200/80 text-[11px] text-amber-950 flex items-start gap-1.5 leading-relaxed">
                      <Lightbulb className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                      <span className="leading-[1.9]"><RubyText text={w.note} level="N4" enabled={showRuby && activeLesson?.category !== 'kanji'} /></span>
                    </div>
                  )}

                  {!isGuestMode && onSaveWordToPersonal && (
                    <div className="pt-0.5 flex justify-end">
                      <button
                        type="button"
                        onClick={() =>
                          onSaveWordToPersonal({
                            word: w.word,
                            reading: w.reading,
                            meaning: meaningStr,
                            level: activeLesson.level,
                            example: w.exampleJa,
                            topicId: 'topic_daily'
                          })
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-[11px] font-bold transition"
                      >
                        <BookmarkPlus className="w-3.5 h-3.5" />
                        <span>{lt.saveToPersonalBtn || 'Lưu vào sổ từ cá nhân'}</span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {isGuestMode && (
          <div className="rounded-2xl p-4 sm:p-5 bg-gradient-to-r from-rose-50 via-amber-50/70 to-indigo-50 border border-rose-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <p className="font-extrabold text-sm text-slate-900 flex items-center gap-1.5">
                <Lock className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{lt.guestUnlockTitle || 'Đăng nhập để mở khoá toàn bộ bài học & bộ đề luyện thi miễn phí'}</span>
              </p>
              <p className="text-xs text-slate-600">
                {lt.guestUnlockDesc ||
                  'Bạn đang xem bài học này với tư cách Khách. Đăng nhập bằng ID hoặc tạo tài khoản miễn phí để tham gia Cộng đồng, Lớp học trực tuyến và Kho luyện đề JLPT.'}
              </p>
            </div>
            <button
              type="button"
              onClick={onRequireLogin}
              className="shrink-0 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-extrabold shadow-sm transition"
            >
              {t?.auth?.loginBtn || 'Đăng nhập'}
            </button>
          </div>
        )}

        {renderShareModal()}
        {renderBackConfirmModal()}
        {renderEditLessonModals()}
        {pendingQuickTestConfirm && (() => {
          const targetLesson = pendingQuickTestConfirm.lesson;
          const isRestart = pendingQuickTestConfirm.isRestart;
          const kanjiAuthentic = getKanjiN3QuickTest(targetLesson?.id);
          const authentic = getVocabN3QuickTest(targetLesson?.id);
          const totalQ = Array.isArray(kanjiAuthentic) && kanjiAuthentic.length > 0
            ? kanjiAuthentic.length
            : Array.isArray(authentic) && authentic.length > 0
              ? authentic.length
              : Math.min(10, (targetLesson?.words || []).length);
          const pracCnt = Array.isArray(authentic) ? authentic.filter((q) => q.kind === 'r1' || q.kind === 'r2').length : 0;
          const examCnt = Array.isArray(authentic) ? authentic.filter((q) => q.kind && q.kind.startsWith('j')).length : 0;
          const targetTitle = getLocalizedLessonField(targetLesson?.title, lang);

          return (
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Xác nhận bắt đầu Test nhanh"
              className="fixed inset-0 z-[108] bg-slate-950/80 flex items-center justify-center p-4"
            >
              <div className="bg-white rounded-3xl max-w-md w-full p-5 shadow-2xl border border-amber-200 space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                      <ClipboardCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                        {isRestart ? 'Xác nhận làm lại Test nhanh' : 'Xác nhận bắt đầu Test nhanh'}
                      </h4>
                      <p className="text-xs font-semibold text-amber-700">
                        {targetLesson?.subLevel || targetLesson?.level} • {totalQ} câu hỏi
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPendingQuickTestConfirm(null)}
                    aria-label={t?.common?.close || 'Đóng'}
                    className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs sm:text-sm text-slate-700">
                  <p className="font-bold text-slate-900 leading-[1.8]">{targetTitle}</p>
                  {Array.isArray(authentic) && authentic.length > 0 ? (
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Bài test gồm <strong>{pracCnt} câu 練習</strong> và <strong>{examCnt} câu 実戦問題</strong> được chia theo từng 問題. Bạn đã sẵn sàng bắt đầu làm bài chưa?
                    </p>
                  ) : (
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {isRestart
                        ? 'Các đáp án hiện tại sẽ được đặt lại để bắt đầu lượt Test nhanh mới. Bạn có chắc chắn muốn tiếp tục không?'
                        : `Bài Test nhanh gồm ${totalQ} câu trắc nghiệm kiểm tra kiến thức bài học. Bạn đã sẵn sàng bắt đầu chưa?`}
                    </p>
                  )}
                </div>

                <div className="flex gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setPendingQuickTestConfirm(null)}
                    className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
                  >
                    {t?.common?.cancel || 'Hủy'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const chosenLesson = pendingQuickTestConfirm.lesson;
                      setPendingQuickTestConfirm(null);
                      startQuickTestForLesson(chosenLesson);
                    }}
                    className="flex-1 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 text-xs sm:text-sm font-black shadow-xs transition"
                  >
                    {isRestart ? 'Xác nhận làm lại' : 'Xác nhận bắt đầu'}
                  </button>
                </div>
              </div>
            </div>
          );
        })()}
      </div>
    );
  }

  // ===========================================================================
  // CHẾ ĐỘ 2: BÊN TRONG 1 THƯ MỤC CON (Hán tự / Từ vựng / Ngữ Pháp)
  // ===========================================================================
  if (activeFolder) {
    const style = TOPIC_COLOR_STYLES[activeFolder.colorKey] || TOPIC_COLOR_STYLES.indigo;
    const folderTitle = getLocalizedLessonField(activeFolder.title, lang);
    const folderDesc = getLocalizedLessonField(activeFolder.desc, lang);
    const isGrammarFolder = activeFolder.kind === 'grammar';

    return (
      <div
        className={`space-y-4 ${!isCopyExempt ? 'nt-copy-protected' : ''}`}
        {...copyProtectionHandlers}
      >
        {renderLevelTopRow()}

        <div className="flex flex-wrap items-center justify-between gap-2">
          {!isGuestMode ? (
            <button
              type="button"
              onClick={() =>
                requestGoBack(selectedLevel, () => {
                  setSelectedFolderId(null);
                  setSelectedWeek(0);
                    setSelectedSubLevel('ALL');
                  setLessonSearch('');
                })
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 shadow-2xs transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{selectedLevel}</span>
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>{lt.guestViewingBanner || 'Chế độ trải nghiệm dành cho Khách'}</span>
            </span>
          )}

          <button
            type="button"
            onClick={() => openShareForFolder(activeFolder)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold shadow-xs transition"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{lt.shareBtn || 'Chia sẻ'}</span>
          </button>
        </div>

        <div className={`rounded-3xl p-5 text-white bg-gradient-to-br ${style.header} shadow-md space-y-2`}>
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center text-2xl shrink-0">
              {activeFolder.icon}
            </div>
            <div className="min-w-0">
              <h2 className="font-black text-lg sm:text-xl">{folderTitle}</h2>
              {folderDesc && (
                <p className="text-xs sm:text-sm text-white/90 mt-0.5 leading-relaxed">{folderDesc}</p>
              )}
            </div>
          </div>
        </div>

        {rawFolderLessons.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 sm:p-10 border-2 border-dashed border-slate-200 text-center space-y-3 shadow-2xs">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center">
              <Clock className="w-7 h-7" />
            </div>
            <h3 className="font-extrabold text-base sm:text-lg text-slate-900">
              {lt.comingSoonLabel || 'Đang cập nhật'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
              {lt.comingSoonDesc ||
                'Đội ngũ giáo viên thiện nguyện Nhật Ngữ Nhất Tâm đang biên soạn bộ bài học cho mục này. Vui lòng quay lại sau nhé!'}
            </p>
          </div>
        ) : (
          <>
            <div className="bg-white rounded-2xl p-3 border border-slate-200 shadow-xs space-y-2.5">
              {availableSubLevels.length > 0 && (
                <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 text-xs font-extrabold">
                  {[
                    { id: 'ALL', label: `${t?.common?.all || 'Tất cả'} (${rawFolderLessons.length})` },
                    { id: 'N3A', label: 'N3A (Tuần 1 - 2)' },
                    { id: 'N3B', label: 'N3B (Tuần 3 - 4)' },
                    { id: 'N3C', label: 'N3C (Tuần 5 - 6)' }
                  ].map((tab) => {
                    if (tab.id !== 'ALL' && !availableSubLevels.includes(tab.id)) return null;
                    const active = selectedSubLevel === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          setSelectedSubLevel(tab.id);
                          setSelectedWeek(0);
                        }}
                        className={`shrink-0 px-3.5 py-1.5 rounded-xl border transition ${
                          active
                            ? 'bg-rose-600 text-white border-rose-600 shadow-2xs'
                            : 'bg-rose-50/70 text-rose-800 border-rose-200 hover:bg-rose-100'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              )}
              {availableWeeks.length > 0 && (
                <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => setSelectedWeek(0)}
                    className={`shrink-0 px-3 py-1.5 rounded-xl border transition ${
                      selectedWeek === 0
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {t?.common?.all || 'Tất cả'} ({subLevelFilteredLessons.length})
                  </button>
                  {availableWeeks.map((wk) => (
                    <button
                      key={wk}
                      type="button"
                      onClick={() => setSelectedWeek(wk)}
                      className={`shrink-0 px-3 py-1.5 rounded-xl border transition ${
                        selectedWeek === wk
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {lt.weekPrefix || 'Tuần'} {wk}
                    </button>
                  ))}
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={lessonSearch}
                    onChange={(e) => setLessonSearch(e.target.value)}
                    placeholder={lt.searchLessonPlaceholder || 'Tìm bài học, chữ Hán, từ vựng hoặc cấu trúc...'}
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
                {activeFolder.kind !== 'kanji' && (
                  <RubyToggleControl enabled={showRuby} onChange={toggleRubyMode} />
                )}
                <ReorderToolbar controller={reorderCtrl} t={t} />
              </div>
            </div>

            {visibleFolderLessons.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 border border-slate-200 text-center text-xs text-slate-500">
                {lt.noMatchingLesson || 'Không tìm thấy bài học phù hợp.'}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {visibleFolderLessons.map((lesson, idx) => {
                  const cardStyle = TOPIC_COLOR_STYLES[lesson.colorKey] || TOPIC_COLOR_STYLES.indigo;
                  const titleStr = getLocalizedLessonField(lesson.title, lang);
                  const summaryStr = getLocalizedLessonField(lesson.summary, lang);
                  return (
                    <div
                      key={lesson.id}
                      className={`rounded-2xl p-4 border-2 shadow-2xs transition flex flex-col justify-between gap-3 ${cardStyle.card}`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-xl shrink-0">
                              {lesson.icon}
                            </span>
                            <div className="flex items-center gap-1.5 flex-wrap">
                              {lesson.subLevel && (
                                <span className="text-[11px] font-black px-2 py-0.5 rounded-full bg-rose-600 text-white">
                                  {lesson.subLevel}
                                </span>
                              )}
                              <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${cardStyle.badge}`}>
                                {lt.weekPrefix || 'Tuần'} {lesson.week} • {lt.dayPrefix || 'Ngày'} {lesson.day}
                              </span>
                              <span className="text-[11px] font-semibold text-slate-500">
                                {(lesson.words || []).length}{' '}
                                {isGrammarFolder ? (lt.grammarUnit || 'mẫu') : (lt.wordsUnit || 'từ vựng')}
                              </span>
                            </div>
                          </div>

                          {reorderCtrl.isReordering && (
                            <ReorderItemButtons
                              itemId={lesson.id}
                              index={idx}
                              total={visibleFolderLessons.length}
                              onMove={reorderCtrl.moveItem}
                              t={t}
                            />
                          )}
                        </div>

                        <h3 className="font-extrabold text-sm sm:text-base text-slate-900 leading-[1.9]">
                          <RubyText text={titleStr} level="N4" enabled={showRuby && lesson.category !== 'kanji'} />
                        </h3>
                        {summaryStr && (
                          <p className="text-xs text-slate-600 line-clamp-2 leading-[1.9]">
                            <RubyText text={summaryStr} level="N4" enabled={showRuby && lesson.category !== 'kanji'} />
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                        <button
                          type="button"
                          disabled={reorderCtrl.isReordering}
                          onClick={() => {
                            setSelectedLessonId(lesson.id);
                            setStudyMode('list');
                          }}
                          className="flex-1 py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>{lt.openLessonBtn || 'Vào học ngay'}</span>
                        </button>
                        {canEditLessons && (
                          <button
                            type="button"
                            disabled={reorderCtrl.isReordering}
                            onClick={() => requestStartEditLesson(lesson)}
                            className="py-2 px-3 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-300 disabled:opacity-50 text-amber-900 text-xs font-bold inline-flex items-center justify-center gap-1 transition shrink-0"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>{t?.common?.edit || 'Chỉnh sửa'}</span>
                          </button>
                        )}
                        <button
                          type="button"
                          disabled={reorderCtrl.isReordering}
                          onClick={() => openShareForLesson(lesson)}
                          className="py-2 px-3.5 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 disabled:opacity-50 text-rose-700 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition shrink-0"
                        >
                          <Share2 className="w-3.5 h-3.5" />
                          <span>{lt.shareBtn || 'Chia sẻ'}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}

        {isGuestMode && (
          <div className="rounded-2xl p-4 sm:p-5 bg-gradient-to-r from-rose-50 via-amber-50/70 to-indigo-50 border border-rose-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <p className="font-extrabold text-sm text-slate-900 flex items-center gap-1.5">
                <Lock className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{lt.guestUnlockTitle || 'Đăng nhập để mở khoá toàn bộ bài học & bộ đề luyện thi miễn phí'}</span>
              </p>
              <p className="text-xs text-slate-600">
                {lt.guestUnlockDesc ||
                  'Bạn đang xem mục này với tư cách Khách. Đăng nhập bằng ID hoặc tạo tài khoản miễn phí để sử dụng đầy đủ hệ thống Nhất Tâm.'}
              </p>
            </div>
            <button
              type="button"
              onClick={onRequireLogin}
              className="shrink-0 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-extrabold shadow-sm transition"
            >
              {t?.auth?.loginBtn || 'Đăng nhập'}
            </button>
          </div>
        )}

        {renderShareModal()}
        {renderBackConfirmModal()}
        {renderEditLessonModals()}
        <ReorderConfirmModals controller={reorderCtrl} t={t} />
      </div>
    );
  }

  // ===========================================================================
  // CHẾ ĐỘ 1: MÀN HÌNH CHÍNH "HỌC CÙNG NHẤT TÂM"
  // Dòng 1: N5 | N4 | N3 | N2 | N1 ---> 3 Thư mục con: Hán tự / Từ vựng / Ngữ Pháp
  // ===========================================================================
  const levelSubfolders = getSubfoldersByLevel(selectedLevel);

  return (
    <div
      className={`space-y-4 ${!isCopyExempt ? 'nt-copy-protected' : ''}`}
      {...copyProtectionHandlers}
    >
      {renderLevelTopRow()}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {levelSubfolders.map((sf) => {
          const sfLessons = getLessonsForSubfolder(sf.id);
          const hasData = sfLessons.length > 0;
          const style = TOPIC_COLOR_STYLES[sf.colorKey] || TOPIC_COLOR_STYLES.indigo;
          const titleStr = getLocalizedLessonField(sf.title, lang);
          const descStr = getLocalizedLessonField(sf.desc, lang);

          return (
            <div
              key={sf.id}
              className={`rounded-3xl p-5 border-2 shadow-sm hover:shadow-md transition flex flex-col justify-between gap-4 ${style.card}`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center text-2xl shrink-0">
                    {sf.icon}
                  </div>
                  {hasData ? (
                    <span className={`text-[11px] font-extrabold px-2.5 py-1 rounded-full ${style.badge}`}>
                      {sfLessons.length} {lt.lessonsUnit || 'bài học'}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
                      <Clock className="w-3 h-3" />
                      <span>{lt.comingSoonLabel || 'Đang cập nhật'}</span>
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="font-extrabold text-base sm:text-lg text-slate-900">
                    {titleStr}
                  </h3>
                  {hasData ? (
                    descStr && (
                      <p className="text-xs text-slate-600 mt-1 font-semibold leading-relaxed">
                        {descStr}
                      </p>
                    )
                  ) : (
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      {lt.comingSoonLabel || 'Đang cập nhật'}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedFolderId(sf.id);
                    setSelectedWeek(0);
                    setSelectedSubLevel('ALL');
                    setLessonSearch('');
                  }}
                  className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition ${
                    hasData
                      ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-2xs'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  {hasData ? (
                    <>
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{lt.openFolderBtn || 'Mở thư mục'}</span>
                    </>
                  ) : (
                    <>
                      <Clock className="w-3.5 h-3.5" />
                      <span>{lt.comingSoonLabel || 'Đang cập nhật'}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => openShareForFolder(sf)}
                  className="py-2.5 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-xs font-bold inline-flex items-center justify-center gap-1 transition shrink-0"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>{lt.shareBtn || 'Chia sẻ'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {renderShareModal()}
      {renderBackConfirmModal()}
    </div>
  );
}
