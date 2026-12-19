import React, { useState, useMemo, useEffect } from 'react';
import {
  ArrowLeft, BookOpen, CheckCircle2, Copy, Check, Eye, EyeOff, RotateCcw, Save,
  FileText, GraduationCap, HelpCircle, Languages, Link2, Lock,
  Search, Share2, Sparkles, X, ZoomIn, ZoomOut
} from 'lucide-react';
import {
  DOKKAI_N3_LESSONS,
  DOKKAI_N3_TIERS,
  buildDokkaiShareUrl,
  getDokkaiLessonById,
  getDokkaiLessonsByTier
} from '../data/dokkaiN3Data';
import {
  MEMBER_TYPES,
  getEffectiveSystemRole,
  isAnyAdminRole,
  isSuperOrDeputy
} from '../lib/constants';
import { copyTextSafely } from '../lib/deviceNotifications';
import { RubyText, RubyToggleControl, useRubyEnabled } from '../components/RubyText';
import {
  getCachedDokkaiOverrides,
  mergeDokkaiLessonWithOverride,
  resetDokkaiOverride,
  saveDokkaiOverride,
  subscribeDokkaiOverrides
} from '../lib/contentTextOverridesService';

const TIER_STYLES = {
  N3A: {
    pillActive: 'bg-indigo-600 text-white border-indigo-600 shadow-xs',
    pillIdle: 'bg-white text-indigo-800 border-indigo-200 hover:bg-indigo-50',
    badge: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    header: 'from-indigo-700 via-blue-700 to-indigo-800'
  },
  N3B: {
    pillActive: 'bg-emerald-600 text-white border-emerald-600 shadow-xs',
    pillIdle: 'bg-white text-emerald-800 border-emerald-200 hover:bg-emerald-50',
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    header: 'from-emerald-700 via-teal-700 to-emerald-800'
  },
  N3C: {
    pillActive: 'bg-rose-600 text-white border-rose-600 shadow-xs',
    pillIdle: 'bg-white text-rose-800 border-rose-200 hover:bg-rose-50',
    badge: 'bg-rose-100 text-rose-800 border-rose-200',
    header: 'from-rose-700 via-pink-700 to-rose-800'
  }
};

const FONT_SIZE_STEPS = [
  { id: 'sm', label: 'Nhỏ', textCls: 'text-sm leading-7', viCls: 'text-xs leading-6' },
  { id: 'md', label: 'Vừa', textCls: 'text-base sm:text-lg leading-8', viCls: 'text-xs sm:text-sm leading-6' },
  { id: 'lg', label: 'Lớn (Dạy học)', textCls: 'text-lg sm:text-xl leading-9', viCls: 'text-sm sm:text-base leading-7' },
  { id: 'xl', label: 'Rất lớn', textCls: 'text-xl sm:text-2xl leading-10', viCls: 'text-base leading-7' }
];

// Quyền Bật/Tắt bản dịch tiếng Việt: chỉ dành cho Học viên trở lên (Học viên, Giáo viên thiện nguyện, Phó Admin, Admin, Phó Super Admin, Super Admin)
export function canUseDokkaiVietnameseToggle(user, isGuestMode = false) {
  if (isGuestMode || !user) return false;
  if (isAnyAdminRole(getEffectiveSystemRole(user))) return true;
  return user.memberType === MEMBER_TYPES.STUDENT || user.memberType === MEMBER_TYPES.TEACHER;
}

export function DokkaiN3Section({
  t,
  currentUser = null,
  isGuestMode = false,
  lockedLessonId = '',
  onBack = null,
  showToast
}) {
  const isCopyExempt = Boolean(
    !isGuestMode && currentUser && isSuperOrDeputy(getEffectiveSystemRole(currentUser))
  );
  const canToggleVi = canUseDokkaiVietnameseToggle(currentUser, isGuestMode);

  const [selectedTier, setSelectedTier] = useState('N3A');
  const [selectedLessonId, setSelectedLessonId] = useState(lockedLessonId || '');
  const [detailTab, setDetailTab] = useState('reading'); // 'reading' | 'summary'
  const [showViTranslation, setShowViTranslation] = useState(false);
  const [showRuby, toggleRubyMode] = useRubyEnabled(true);
  const [fontStepIdx, setFontStepIdx] = useState(1);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [revealedQuestions, setRevealedQuestions] = useState({});
  const [shareTarget, setShareTarget] = useState(null);
  const [copiedMode, setCopiedMode] = useState('');
  const [pendingBackToList, setPendingBackToList] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [dokkaiOverrides, setDokkaiOverrides] = useState(() => getCachedDokkaiOverrides());
  const [pendingConfirmEditLesson, setPendingConfirmEditLesson] = useState(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editDraft, setEditDraft] = useState(null);
  const [savingEdit, setSavingEdit] = useState(false);

  // Chỉ Phó Super Admin và Super Admin mới thấy nút chỉnh sửa văn bản
  const canEditDokkai = isCopyExempt;

  useEffect(() => subscribeDokkaiOverrides(setDokkaiOverrides), []);

  const activeLesson = useMemo(() => {
    const raw = getDokkaiLessonById(lockedLessonId || selectedLessonId);
    if (!raw) return null;
    return mergeDokkaiLessonWithOverride(raw, dokkaiOverrides[raw.id]);
  }, [lockedLessonId, selectedLessonId, dokkaiOverrides]);

  const tierLessons = useMemo(() => {
    const base = getDokkaiLessonsByTier(selectedTier).map((l) =>
      mergeDokkaiLessonWithOverride(l, dokkaiOverrides[l.id])
    );
    const q = searchQuery.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (l) =>
        (l.titleJa || '').toLowerCase().includes(q) ||
        (l.titleVi || '').toLowerCase().includes(q) ||
        (l.code || '').toLowerCase().includes(q) ||
        (l.type || '').toLowerCase().includes(q)
    );
  }, [selectedTier, searchQuery, dokkaiOverrides]);

  const copyProtectionHandlers = isCopyExempt
    ? {}
    : {
        onCopy: (e) => e.preventDefault(),
        onCut: (e) => e.preventDefault(),
        onContextMenu: (e) => e.preventDefault(),
        onDragStart: (e) => e.preventDefault()
      };

  const openLesson = (lesson) => {
    if (!lesson) return;
    setSelectedLessonId(lesson.id);
    setDetailTab('reading');
    setShowViTranslation(false);
    setSelectedAnswers({});
    setRevealedQuestions({});
  };

  const openEditModal = (lesson) => {
    if (!canEditDokkai || !lesson) return;
    const mergedJa = (lesson.paragraphs || []).map((p) => String(p.ja || '')).join('\n\n');
    const mergedVi =
      lesson.translationVi ||
      (lesson.paragraphs || []).map((p) => String(p.vi || '').trim()).filter(Boolean).join(' ');
    setEditDraft({
      id: lesson.id,
      code: lesson.code,
      titleJa: lesson.titleJa || '',
      titleVi: lesson.titleVi || '',
      bodyJa: mergedJa,
      translationVi: mergedVi,
      questions: (lesson.questions || []).map((q) => ({
        ...q,
        options: (q.options || []).map((o) => ({ ...o }))
      }))
    });
    setEditModalOpen(true);
  };

  const handleSaveDokkaiEdit = async (e) => {
    e.preventDefault();
    if (!canEditDokkai || !editDraft || savingEdit) return;
    setSavingEdit(true);
    try {
      const nextParagraphs = String(editDraft.bodyJa || '')
        .split(/\n\s*\n/)
        .map((chunk) => ({ ja: chunk.trim(), vi: '' }))
        .filter((p) => p.ja);
      const ok = await saveDokkaiOverride(
        editDraft.id,
        {
          titleJa: editDraft.titleJa.trim(),
          titleVi: editDraft.titleVi.trim(),
          paragraphs: nextParagraphs.length > 0 ? nextParagraphs : [{ ja: editDraft.bodyJa, vi: '' }],
          translationVi: editDraft.translationVi.trim(),
          questions: editDraft.questions
        },
        currentUser?.name || currentUser?.username || 'Admin'
      );
      setEditModalOpen(false);
      setEditDraft(null);
      if (showToast) {
        showToast(ok ? '✓ Đã lưu chỉnh sửa bài Đọc hiểu lên hệ thống!' : 'Đã lưu cục bộ (chưa đồng bộ được đám mây).');
      }
    } finally {
      setSavingEdit(false);
    }
  };

  const handleResetDokkaiEdit = async () => {
    if (!canEditDokkai || !editDraft || savingEdit) return;
    setSavingEdit(true);
    try {
      await resetDokkaiOverride(editDraft.id, currentUser?.name || 'Admin');
      setEditModalOpen(false);
      setEditDraft(null);
      if (showToast) showToast('↺ Đã khôi phục nguyên bản bài Đọc hiểu.');
    } finally {
      setSavingEdit(false);
    }
  };

  const openShareModal = (lesson) => {
    if (!lesson) return;
    setCopiedMode('');
    setShareTarget({
      id: lesson.id,
      title: `${lesson.code}: ${lesson.titleJa} (${lesson.titleVi})`,
      url: buildDokkaiShareUrl(lesson.id)
    });
  };

  const handleCopyShare = async (mode) => {
    if (!shareTarget) return;
    const text =
      mode === 'full'
        ? `📖 Đọc hiểu N3 — Nhật Ngữ Nhất Tâm\n${shareTarget.title}\nXem trực tiếp bài đọc hiểu tại đây:\n${shareTarget.url}`
        : shareTarget.url;
    const ok = await copyTextSafely(text);
    if (ok) {
      setCopiedMode(mode);
      if (showToast) {
        showToast(
          mode === 'full'
            ? '✓ Đã sao chép mô tả & đường link bài đọc hiểu!'
            : '✓ Đã sao chép đường link bài đọc hiểu!'
        );
      }
      setTimeout(() => setCopiedMode(''), 2200);
    }
  };

  const renderShareModal = () => {
    if (!shareTarget) return null;
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Chia sẻ bài đọc hiểu N3"
        className="fixed inset-0 z-[105] bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
      >
        <div className="bg-white rounded-3xl max-w-md w-full p-5 shadow-2xl border border-slate-200 space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
                <Share2 className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                  Chia sẻ bài Đọc hiểu N3
                </h4>
                <p className="text-xs text-slate-500 truncate">{shareTarget.title}</p>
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

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1.5">
            <p className="font-bold text-slate-800">Đường liên kết trực tiếp (chỉ xem bài này):</p>
            <p className="font-mono text-[11px] text-indigo-700 break-all bg-white p-2 rounded-lg border border-slate-200">
              {shareTarget.url}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleCopyShare('link')}
              className="py-2.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition"
            >
              {copiedMode === 'link' ? <Check className="w-4 h-4" /> : <Link2 className="w-4 h-4" />}
              <span>{copiedMode === 'link' ? 'Đã chép link!' : 'Sao chép link'}</span>
            </button>
            <button
              type="button"
              onClick={() => handleCopyShare('full')}
              className="py-2.5 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition"
            >
              {copiedMode === 'full' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copiedMode === 'full' ? 'Đã chép nội dung!' : 'Chép kèm tiêu đề'}</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  // ===========================================================================
  // CHẾ ĐỘ CHI TIẾT 1 BÀI ĐỌC HIỂU N3 (DỄ ĐỌC, DỄ DẠY HỌC + BẬT/TẮT DỊCH + TÓM TẮT)
  // ===========================================================================
  if (activeLesson) {
    const tierStyle = TIER_STYLES[activeLesson.tier] || TIER_STYLES.N3A;
    const fontCfg = FONT_SIZE_STEPS[fontStepIdx] || FONT_SIZE_STEPS[1];
    const isLockedSingleView = Boolean(lockedLessonId);

    return (
      <div
        className={`space-y-4 ${!isCopyExempt ? 'nt-copy-protected' : ''}`}
        {...copyProtectionHandlers}
      >
        {/* Thanh điều hướng & công cụ trình chiếu cho Giáo viên thiện nguyện */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          {!isLockedSingleView ? (
            <button
              type="button"
              onClick={() => setPendingBackToList(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 shadow-2xs transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Danh sách Đọc hiểu {activeLesson.tier}</span>
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900">
              <BookOpen className="w-3.5 h-3.5 text-amber-600" />
              <span>Bài Đọc hiểu N3 được chia sẻ</span>
            </span>
          )}

          <div className="flex flex-wrap items-center gap-2">
            {/* Chỉnh cỡ chữ trình chiếu dạy học */}
            <div className="inline-flex items-center gap-1 bg-white border border-slate-200 rounded-xl px-2 py-1 shadow-2xs">
              <button
                type="button"
                disabled={fontStepIdx <= 0}
                onClick={() => setFontStepIdx((i) => Math.max(0, i - 1))}
                title="Giảm cỡ chữ"
                className="p-1 rounded-lg hover:bg-slate-100 disabled:opacity-35 text-slate-700"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="text-[11px] font-bold text-slate-600 px-1">{fontCfg.label}</span>
              <button
                type="button"
                disabled={fontStepIdx >= FONT_SIZE_STEPS.length - 1}
                onClick={() => setFontStepIdx((i) => Math.min(FONT_SIZE_STEPS.length - 1, i + 1))}
                title="Tăng cỡ chữ dạy học"
                className="p-1 rounded-lg hover:bg-slate-100 disabled:opacity-35 text-slate-700"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>

            {canEditDokkai && (
              <button
                type="button"
                onClick={() => setPendingConfirmEditLesson(activeLesson)}
                title="Chỉnh sửa văn bản bài đọc"
                aria-label="Chỉnh sửa văn bản bài đọc"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-slate-950 border-2 border-amber-700/35 shadow-md ring-2 ring-amber-200/80 text-xs font-black transition active:scale-95"
              >
                <span className="text-base leading-none">✍️</span>
                <span>Sửa</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => openShareModal(activeLesson)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold shadow-xs transition"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Chia sẻ</span>
            </button>
          </div>
        </div>

        {/* Header bài đọc hiểu */}
        <div className={`rounded-3xl p-5 text-white bg-gradient-to-br ${tierStyle.header} shadow-md space-y-3`}>
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-white/25">
                  {activeLesson.code}
                </span>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-950/35">
                  {activeLesson.type}
                </span>
              </div>
              <h2 className="font-black text-lg sm:text-xl leading-snug"><RubyText text={activeLesson.titleJa} level="N3" enabled={showRuby} /></h2>
              <p className="text-xs sm:text-sm text-white/90 font-semibold">{activeLesson.titleVi}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            {/* Tab chuyển đổi: Bài đọc hiểu | Tóm tắt ngữ pháp */}
            <div className="inline-flex bg-white/15 p-1 rounded-xl text-xs font-bold">
              <button
                type="button"
                onClick={() => setDetailTab('reading')}
                className={`px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5 transition ${
                  detailTab === 'reading' ? 'bg-white text-slate-900 shadow-xs' : 'text-white/90 hover:text-white'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Bài đọc & Câu hỏi</span>
              </button>
              <button
                type="button"
                onClick={() => setDetailTab('summary')}
                className={`px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5 transition ${
                  detailTab === 'summary' ? 'bg-white text-slate-900 shadow-xs' : 'text-white/90 hover:text-white'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Tóm tắt ({(activeLesson.grammarSummary || []).length} mẫu ngữ pháp)</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* 2 nút chọn Bật / Tắt thẻ Ruby (ふりがな) cho tất cả bài đọc hiểu */}
              <div className="inline-flex items-center gap-1.5 bg-slate-950/30 border border-white/20 rounded-xl px-2.5 py-1 text-xs">
                <span className="font-bold text-white/95">ふりがな (Ruby):</span>
                <button
                  type="button"
                  onClick={() => toggleRubyMode(true)}
                  className={`px-2.5 py-1 rounded-lg font-extrabold transition ${
                    showRuby
                      ? 'bg-amber-300 text-slate-950 shadow-xs'
                      : 'text-white/80 hover:bg-white/15'
                  }`}
                >
                  Bật
                </button>
                <button
                  type="button"
                  onClick={() => toggleRubyMode(false)}
                  className={`px-2.5 py-1 rounded-lg font-extrabold transition ${
                    !showRuby
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-white/80 hover:bg-white/15'
                  }`}
                >
                  Tắt
                </button>
              </div>

              {/* 2 nút chọn Bật / Tắt bản dịch tiếng Việt — chỉ dành cho Học viên trở lên */}
              {detailTab === 'reading' && (
                canToggleVi ? (
                  <div className="inline-flex items-center gap-1.5 bg-slate-950/30 border border-white/20 rounded-xl px-2.5 py-1 text-xs">
                    <Languages className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    <span className="font-bold text-white/95 hidden sm:inline">Dịch tiếng Việt:</span>
                    <button
                      type="button"
                      onClick={() => setShowViTranslation(true)}
                      className={`px-2.5 py-1 rounded-lg font-extrabold transition ${
                        showViTranslation
                          ? 'bg-emerald-400 text-slate-950 shadow-xs'
                          : 'text-white/80 hover:bg-white/15'
                      }`}
                    >
                      Bật
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowViTranslation(false)}
                      className={`px-2.5 py-1 rounded-lg font-extrabold transition ${
                        !showViTranslation
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-white/80 hover:bg-white/15'
                      }`}
                    >
                      Tắt
                    </button>
                  </div>
                ) : (
                  <span className="inline-flex items-center gap-1.5 bg-slate-950/30 border border-white/20 rounded-xl px-3 py-1.5 text-[11px] font-bold text-amber-200">
                    <Lock className="w-3.5 h-3.5 shrink-0" />
                    <span>Bật/Tắt bản dịch dành cho Học viên trở lên</span>
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        {detailTab === 'reading' ? (
          <div className="space-y-4">
            {/* Nội dung bài đọc nguyên bản (không đánh số đoạn) + Bản dịch tiếng Việt gộp chung 1 đoạn bên dưới */}
            <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200 shadow-sm space-y-5">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-indigo-700 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4" />
                  <span>Nội dung bài đọc (本文)</span>
                </h3>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-3.5">
                {(activeLesson.paragraphs || []).map((para, pIdx) => (
                  <p
                    key={pIdx}
                    className={`text-slate-900 font-medium whitespace-pre-line leading-[2.25] ${fontCfg.textCls}`}
                  >
                    <RubyText text={para.ja} level="N3" enabled={showRuby} />
                  </p>
                ))}
              </div>

              {canToggleVi && showViTranslation && (() => {
                const mergedVi =
                  activeLesson.translationVi ||
                  (activeLesson.paragraphs || [])
                    .map((p) => String(p.vi || '').trim())
                    .filter(Boolean)
                    .join(' ');
                if (!mergedVi) return null;
                return (
                  <div className="p-4 sm:p-5 rounded-2xl border-l-4 border-emerald-500 bg-emerald-50/75 space-y-1.5">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-800">
                      🇻🇳 Bản dịch tiếng Việt
                    </p>
                    <p className={`text-emerald-950 font-medium whitespace-pre-line ${fontCfg.viCls}`}>
                      {mergedVi}
                    </p>
                  </div>
                );
              })()}
            </div>

            {/* Từ vựng trọng tâm trong bài đọc */}
            {(activeLesson.vocabNotes || []).length > 0 && (
              <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm space-y-3">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
                  Từ vựng trọng tâm trong bài ({activeLesson.vocabNotes.length})
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeLesson.vocabNotes.map((v, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-amber-50/60 border border-amber-200/80 flex items-baseline justify-between gap-2 flex-wrap"
                    >
                      <div>
                        <span className="font-extrabold text-slate-900 text-sm leading-[1.9]"><RubyText text={v.word} level="N3" enabled={showRuby} /></span>
                        {v.reading && (
                          <span className="text-xs text-indigo-700 font-semibold ml-1.5">
                            ({v.reading})
                          </span>
                        )}
                      </div>
                      <span className="text-xs font-semibold text-slate-700">{v.meaning}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Câu hỏi đọc hiểu kèm bật/tắt đáp án & giải thích dạy học */}
            {(activeLesson.questions || []).length > 0 && (
              <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-rose-700 flex items-center gap-1.5">
                  <HelpCircle className="w-4 h-4" />
                  <span>Câu hỏi đọc hiểu ({activeLesson.questions.length} câu)</span>
                </h3>

                {activeLesson.questions.map((q, qIdx) => {
                  const chosen = selectedAnswers[q.id];
                  const isRevealed = Boolean(revealedQuestions[q.id]);
                  return (
                    <div
                      key={q.id}
                      className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3"
                    >
                      <div className="space-y-1">
                        <p className="font-extrabold text-slate-900 text-sm sm:text-base leading-relaxed">
                          問{qIdx + 1}. {q.promptJa}
                        </p>
                        {canToggleVi && showViTranslation && q.promptVi && (
                          <p className="text-xs text-emerald-800 font-semibold">
                            🇻🇳 {q.promptVi}
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {(q.options || []).map((opt, oIdx) => {
                          const isSelected = chosen === oIdx;
                          const isCorrectOpt = oIdx === q.correctIndex;
                          let cls = 'bg-white border-slate-200 hover:border-indigo-300 text-slate-800';
                          if (isRevealed) {
                            if (isCorrectOpt) {
                              cls = 'bg-emerald-50 border-emerald-500 text-emerald-950 ring-1 ring-emerald-400';
                            } else if (isSelected && !isCorrectOpt) {
                              cls = 'bg-rose-50 border-rose-400 text-rose-900';
                            }
                          } else if (isSelected) {
                            cls = 'bg-indigo-50 border-indigo-500 text-indigo-950 ring-1 ring-indigo-300';
                          }

                          return (
                            <button
                              key={oIdx}
                              type="button"
                              onClick={() =>
                                setSelectedAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                              }
                              className={`text-left p-3 rounded-xl border text-xs sm:text-sm font-semibold transition space-y-1 ${cls}`}
                            >
                              <div className="flex items-start gap-2">
                                <span className="w-5 h-5 rounded-full bg-slate-200/80 text-slate-800 text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">
                                  {opt.label}
                                </span>
                                <span className="leading-snug">{opt.ja}</span>
                              </div>
                              {canToggleVi && showViTranslation && opt.vi && (
                                <p className="pl-7 text-[11px] text-emerald-800 font-medium">
                                  {opt.vi}
                                </p>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedQuestions((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition"
                        >
                          {isRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          <span>{isRevealed ? 'Ẩn đáp án & giải thích' : 'Xem đáp án & giải thích'}</span>
                        </button>

                        {isRevealed && (
                          <span className="text-xs font-extrabold text-emerald-700 inline-flex items-center gap-1">
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Đáp án đúng: {q.options?.[q.correctIndex]?.label}</span>
                          </span>
                        )}
                      </div>

                      {isRevealed && q.explanationVi && (
                        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-950 leading-relaxed">
                          <strong>Giải thích:</strong> {q.explanationVi}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          /* MỤC TÓM TẮT: TỔNG HỢP CÁC MẪU NGỮ PHÁP ĐẶC TRƯNG TRONG BÀI ĐỌC HIỂU */
          <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
              <h3 className="font-extrabold text-sm sm:text-base text-slate-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>Tóm tắt mẫu ngữ pháp đặc trưng trong bài đọc</span>
              </h3>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                {(activeLesson.grammarSummary || []).length} mẫu
              </span>
            </div>

            <div className="space-y-3">
              {(activeLesson.grammarSummary || []).map((g, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-black text-indigo-800 text-sm sm:text-base">
                      {idx + 1}. <RubyText text={g.pattern} level="N3" enabled={showRuby} />
                    </span>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-lg bg-white border border-slate-200 text-slate-600">
                      <RubyText text={g.connection} level="N3" enabled={showRuby} />
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-rose-700">
                    Ý nghĩa: {g.meaningVi}
                  </p>
                  {g.usageInText && (
                    <div className="p-2.5 rounded-xl bg-white border border-indigo-100 text-xs sm:text-sm text-slate-800">
                      <span className="text-[11px] font-extrabold text-indigo-600 uppercase mr-1.5">
                        Trong bài:
                      </span>
                      <span className="font-semibold"><RubyText text={g.usageInText} level="N3" enabled={showRuby} /></span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {pendingBackToList && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Xác nhận quay lại danh sách bài đọc hiểu"
            className="fixed inset-0 z-[106] bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <div className="bg-white rounded-3xl max-w-md w-full p-5 shadow-2xl border border-indigo-200 space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                    <ArrowLeft className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                      Xác nhận quay lại
                    </h4>
                    <p className="text-xs text-indigo-700 font-semibold">
                      Danh sách Đọc hiểu {activeLesson.tier}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setPendingBackToList(false)}
                  className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                Bạn có chắc chắn muốn rời khỏi bài đọc hiện tại để quay về <strong>Danh sách Đọc hiểu {activeLesson.tier}</strong> không?
              </p>
              <div className="flex gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setPendingBackToList(false)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
                >
                  {t?.common?.cancel || 'Hủy'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPendingBackToList(false);
                    setSelectedLessonId('');
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold transition"
                >
                  Xác nhận quay lại
                </button>
              </div>
            </div>
          </div>
        )}

        {canEditDokkai && pendingConfirmEditLesson && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Xác nhận chỉnh sửa bài Đọc hiểu"
            className="fixed inset-0 z-[108] bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-amber-200 space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-xl shrink-0">✍️</span>
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                      Xác nhận chỉnh sửa văn bản
                    </h4>
                    <p className="text-xs text-amber-700 font-semibold">{pendingConfirmEditLesson.code}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setPendingConfirmEditLesson(null)}
                  className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                Bạn có chắc chắn muốn mở trình chỉnh sửa văn bản cho bài Đọc hiểu này không?
              </p>
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setPendingConfirmEditLesson(null)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const target = pendingConfirmEditLesson;
                    setPendingConfirmEditLesson(null);
                    openEditModal(target);
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 text-xs sm:text-sm font-black transition"
                >
                  Xác nhận chỉnh sửa
                </button>
              </div>
            </div>
          </div>
        )}

        {canEditDokkai && editModalOpen && editDraft && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Chỉnh sửa văn bản bài Đọc hiểu"
            className="fixed inset-0 z-[110] bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
          >
            <form
              onSubmit={handleSaveDokkaiEdit}
              className="bg-white rounded-3xl max-w-3xl w-full max-h-[90dvh] flex flex-col overflow-hidden shadow-2xl border border-amber-300"
            >
              <div className="px-5 py-3.5 bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-lg shrink-0">✍️</span>
                  <h4 className="font-black text-sm sm:text-base truncate">
                    Chỉnh sửa văn bản — {editDraft.code}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setEditModalOpen(false)}
                  className="p-1.5 rounded-xl bg-black/10 hover:bg-black/20 transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 overflow-y-auto space-y-4 flex-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Tiêu đề tiếng Nhật</label>
                    <input
                      type="text"
                      value={editDraft.titleJa}
                      onChange={(e) => setEditDraft((d) => ({ ...d, titleJa: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Tiêu đề tiếng Việt</label>
                    <input
                      type="text"
                      value={editDraft.titleVi}
                      onChange={(e) => setEditDraft((d) => ({ ...d, titleVi: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Nội dung bài đọc tiếng Nhật (本文)
                  </label>
                  <textarea
                    rows={7}
                    value={editDraft.bodyJa}
                    onChange={(e) => setEditDraft((d) => ({ ...d, bodyJa: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-emerald-800 mb-1">
                    🇻🇳 Bản dịch tiếng Việt (gộp chung 1 đoạn)
                  </label>
                  <textarea
                    rows={4}
                    value={editDraft.translationVi}
                    onChange={(e) => setEditDraft((d) => ({ ...d, translationVi: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-emerald-300 bg-emerald-50/40 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                {/* Chỉnh sửa các câu hỏi của bài đọc */}
                <div className="space-y-3 pt-2 border-t border-slate-200">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                    Câu hỏi & Đáp án ({editDraft.questions.length} câu)
                  </p>
                  {editDraft.questions.map((q, qIdx) => (
                    <div key={q.id || qIdx} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-black text-indigo-700">問{qIdx + 1}</span>
                        <label className="text-xs font-bold text-slate-700 inline-flex items-center gap-1.5">
                          <span>Đáp án đúng:</span>
                          <select
                            value={q.correctIndex}
                            onChange={(e) => {
                              const nextIdx = Number(e.target.value);
                              setEditDraft((d) => ({
                                ...d,
                                questions: d.questions.map((item, i) =>
                                  i === qIdx ? { ...item, correctIndex: nextIdx } : item
                                )
                              }));
                            }}
                            className="px-2 py-1 rounded-lg border border-slate-300 bg-white text-xs font-extrabold"
                          >
                            {(q.options || []).map((o, oi) => (
                              <option key={oi} value={oi}>Đáp án {o.label || oi + 1}</option>
                            ))}
                          </select>
                        </label>
                      </div>
                      <textarea
                        rows={2}
                        value={q.promptJa || ''}
                        onChange={(e) => {
                          const val = e.target.value;
                          setEditDraft((d) => ({
                            ...d,
                            questions: d.questions.map((item, i) =>
                              i === qIdx ? { ...item, promptJa: val } : item
                            )
                          }));
                        }}
                        placeholder="Nội dung câu hỏi tiếng Nhật..."
                        className="w-full px-3 py-1.5 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm"
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {(q.options || []).map((opt, oi) => (
                          <div key={oi} className="flex items-center gap-1.5">
                            <span className="w-6 h-6 rounded-lg bg-slate-200 text-slate-800 text-xs font-black flex items-center justify-center shrink-0">
                              {opt.label || oi + 1}
                            </span>
                            <input
                              type="text"
                              value={opt.ja || ''}
                              onChange={(e) => {
                                const val = e.target.value;
                                setEditDraft((d) => ({
                                  ...d,
                                  questions: d.questions.map((item, i) =>
                                    i === qIdx
                                      ? {
                                          ...item,
                                          options: item.options.map((o2, k) =>
                                            k === oi ? { ...o2, ja: val } : o2
                                          )
                                        }
                                      : item
                                  )
                                }));
                              }}
                              className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs"
                            />
                          </div>
                        ))}
                      </div>
                      <textarea
                        rows={2}
                        value={q.explanationVi || ''}
                        onChange={(e) => {
                          const val = e.target.value;
                          setEditDraft((d) => ({
                            ...d,
                            questions: d.questions.map((item, i) =>
                              i === qIdx ? { ...item, explanationVi: val } : item
                            )
                          }));
                        }}
                        placeholder="Giải thích đáp án (tiếng Việt)..."
                        className="w-full px-3 py-1.5 rounded-xl border border-slate-300 bg-white text-xs"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 shrink-0">
                {dokkaiOverrides[editDraft.id] ? (
                  <button
                    type="button"
                    disabled={savingEdit}
                    onClick={handleResetDokkaiEdit}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Khôi phục bản gốc</span>
                  </button>
                ) : (
                  <span />
                )}

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditModalOpen(false)}
                    className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold transition"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    disabled={savingEdit}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-slate-950 text-xs sm:text-sm font-black shadow-xs transition"
                  >
                    <Save className="w-4 h-4" />
                    <span>{savingEdit ? 'Đang lưu...' : 'Lưu thay đổi'}</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}

        {renderShareModal()}
      </div>
    );
  }

  // ===========================================================================
  // DANH SÁCH BÀI ĐỌC HIỂU N3 THEO 3 CẤP ĐỘ: N3A | N3B | N3C
  // ===========================================================================
  const activeTierMeta = DOKKAI_N3_TIERS.find((item) => item.id === selectedTier) || DOKKAI_N3_TIERS[0];

  return (
    <div
      className={`space-y-4 ${!isCopyExempt ? 'nt-copy-protected' : ''}`}
      {...copyProtectionHandlers}
    >
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-4 sm:p-5 shadow-md space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold transition shrink-0"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Quay lại</span>
              </button>
            )}
            <div className="min-w-0">
              <h2 className="font-black text-base sm:text-lg flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-amber-300 shrink-0" />
                <span>Đọc hiểu N3</span>
              </h2>
              <p className="text-xs text-slate-300 mt-0.5">
                {activeTierMeta.subtitle}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <RubyToggleControl enabled={showRuby} onChange={toggleRubyMode} variant="dark" />
            <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-white/15 text-amber-200">
              {DOKKAI_N3_LESSONS.length} bài đọc
            </span>
          </div>
        </div>

        {/* 3 nút chọn cấp độ N3A | N3B | N3C */}
        <div className="grid grid-cols-3 gap-2 pt-1">
          {DOKKAI_N3_TIERS.map((tier) => {
            const active = selectedTier === tier.id;
            const count = getDokkaiLessonsByTier(tier.id).length;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => setSelectedTier(tier.id)}
                className={`py-2.5 px-3 rounded-2xl border-2 text-xs sm:text-sm font-extrabold transition flex items-center justify-center gap-1.5 ${
                  active
                    ? 'bg-white text-slate-900 border-white shadow-sm'
                    : 'bg-white/10 text-white border-white/20 hover:bg-white/20'
                }`}
              >
                <span>{tier.label}</span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full ${
                    active ? 'bg-indigo-100 text-indigo-800' : 'bg-white/15 text-white'
                  }`}
                >
                  {count} bài
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Ô tìm kiếm nhanh bài đọc hiểu */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={`Tìm bài đọc hiểu trong ${selectedTier} theo tiêu đề, số bài...`}
          className="w-full pl-10 pr-3 py-2.5 rounded-2xl bg-white border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-2xs"
        />
      </div>

      {/* Danh sách bài đọc hiểu của cấp độ đang chọn */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {tierLessons.map((lesson) => {
          const style = TIER_STYLES[lesson.tier] || TIER_STYLES.N3A;
          return (
            <div
              key={lesson.id}
              className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs hover:shadow-md transition flex flex-col justify-between gap-3.5"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border ${style.badge}`}>
                    {lesson.code}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500">
                    {lesson.type} • {(lesson.grammarSummary || []).length} mẫu ngữ pháp
                  </span>
                </div>

                <div>
                  <h3 className="font-extrabold text-slate-900 text-sm sm:text-base leading-snug">
                    <RubyText text={lesson.titleJa} level="N3" enabled={showRuby} />
                  </h3>
                  <p className="text-xs text-slate-600 font-semibold mt-0.5">
                    {lesson.titleVi}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2.5 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => openLesson(lesson)}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Mở bài đọc & Dạy học</span>
                </button>
                <button
                  type="button"
                  onClick={() => openShareModal(lesson)}
                  className="py-2.5 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-xs font-bold inline-flex items-center justify-center gap-1 transition shrink-0"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Chia sẻ</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {renderShareModal()}
    </div>
  );
}
