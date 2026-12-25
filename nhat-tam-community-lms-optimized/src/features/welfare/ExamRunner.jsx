import React, { useState, useEffect, useMemo } from 'react';
import { recordMistakeQuestion, removeMistakeQuestion } from '../../lib/mistakeReviewStore';
import { RubyText, RubyToggleControl, useRubyEnabled } from '../../components/RubyText';
import { getEffectiveSystemRole, isSuperOrDeputy } from '../../lib/constants';
import {
  getCachedExamQuestionOverrides,
  mergeExamQuestionWithOverride,
  resetExamQuestionOverride,
  saveExamQuestionOverride,
  subscribeExamQuestionOverrides
} from '../../lib/contentTextOverridesService';
import {
  CheckCircle2, X, RotateCcw, Clock,
  AlertCircle, ChevronLeft, ChevronRight, ArrowLeft, Award, Lightbulb,
  ZoomIn, ZoomOut, LayoutGrid, Flame, Save
} from 'lucide-react';

const FONT_LEVELS = [
  { label: 'Nhỏ', qCls: 'text-sm sm:text-base leading-relaxed', optCls: 'text-xs sm:text-sm leading-relaxed', expCls: 'text-xs leading-relaxed' },
  { label: 'Vừa', qCls: 'text-base sm:text-lg leading-relaxed', optCls: 'text-sm sm:text-base leading-relaxed', expCls: 'text-xs sm:text-sm leading-relaxed' },
  { label: 'Lớn', qCls: 'text-lg sm:text-xl leading-relaxed', optCls: 'text-base sm:text-lg leading-relaxed', expCls: 'text-sm sm:text-base leading-relaxed' },
  { label: 'Rất lớn', qCls: 'text-xl sm:text-2xl leading-loose', optCls: 'text-lg sm:text-xl leading-relaxed', expCls: 'text-base leading-relaxed' }
];

function shuffleLocalArray(arr) {
  const copy = Array.isArray(arr) ? [...arr] : [];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function randomizeQuestionsLocal(rawQuestions) {
  return shuffleLocalArray(rawQuestions).map((q) => {
    // Không bao giờ đảo vị trí 2 nút ⭕️ / ❌ ở câu Đúng/Sai để tránh lệch đáp án
    if (q.isTrueFalse) {
      return { ...q };
    }
    const opts = Array.isArray(q.optionsJa) ? q.optionsJa : [];
    const correctSet = new Set(Array.isArray(q.correctIndices) ? q.correctIndices : [0]);
    const mixed = shuffleLocalArray(opts.map((text, idx) => ({ text, isCorrect: correctSet.has(idx) })));
    const nextCorrectIndices = [];
    mixed.forEach((item, idx) => {
      if (item.isCorrect) nextCorrectIndices.push(idx);
    });
    return {
      ...q,
      optionsJa: mixed.map((item) => item.text),
      correctIndices: nextCorrectIndices
    };
  });
}

function formatClock(secs) {
  const total = Math.max(0, Number(secs) || 0);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (h > 0) {
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

// Lọc sạch các câu dẫn thừa, nhãn lặp & đoạn kiến thức tổng quát không liên quan (áp dụng cho cả Sổ tay câu sai lưu cũ)
function sanitizeExamExplanation(rawText, lang = 'vi') {
  if (!rawText) return '';
  let s = String(rawText).trim();
  if (lang === 'ja') {
    s = s.replace(/^【要点解説】\s*/g, '');
    s = s.replace(/^設問の記述は誤り。\s*正しくは/g, '○ ');
    s = s.replace(/は正しい内容である。?/g, '');
    s = s.replace(/となる。?(?=\n|$)/g, '');
  } else {
    s = s.replace(/^(?:Giải thích|Tại sao sai|Lưu ý)\s*:\s*/i, '');
    s = s.replace(/^Nội dung\s*(?:「[^」]*」)?\s*là chính xác\.?\s*/i, '');
    s = s.replace(/^Nhận định trong câu hỏi chưa chính xác\.?\s*/i, '');
    s = s.replace(/^Kiến thức đúng cần ghi nhớ là\s*:\s*/i, 'Nội dung đúng: ');
  }
  return s.trim();
}

export function ExamRunner({
  t,
  currentUser = null,
  showToast,
  examSet,
  trackLabel,
  accentColor = 'indigo', // 'indigo' | 'emerald' | 'rose'
  onBackToSets,
  onReshuffleAttempt,
  onSaveScore,
  isMistakeReviewMode = false,
  disableRandom = false,
  rubyLevel = 'N4' // 'N4' | 'N3' | 'N2'
}) {
  const [focusIndex, setFocusIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [checkedMap, setCheckedMap] = useState({});
  const [mockRunning, setMockRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(examSet.durationSec || 1800);
  const [mockSubmitted, setMockSubmitted] = useState(false);
  const [reviewFilter, setReviewFilter] = useState('all'); // 'all' | 'wrong' | 'correct'
  const [showSummaryView, setShowSummaryView] = useState(false);
  const [summaryFilter, setSummaryFilter] = useState('all'); // 'all' | 'wrong' | 'correct' | 'unanswered'
  const [confirmExitOpen, setConfirmExitOpen] = useState(false);
  const [fontIdx, setFontIdx] = useState(1);
  const [showRuby, toggleRubyMode] = useRubyEnabled(true);
  const [showViTranslation, setShowViTranslation] = useState(true);
  const [showNavGrid, setShowNavGrid] = useState(false);
  const [localQuestions, setLocalQuestions] = useState(() => examSet.questions || []);
  const [questionOverrides, setQuestionOverrides] = useState(() => getCachedExamQuestionOverrides());
  const [pendingConfirmEditQ, setPendingConfirmEditQ] = useState(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editDraft, setEditDraft] = useState(null);
  const [savingEdit, setSavingEdit] = useState(false);

  // Chỉ Phó Super Admin và Super Admin mới thấy nút chỉnh sửa văn bản trong Trung tâm luyện đề thi
  const canEditExamText = Boolean(
    currentUser && isSuperOrDeputy(getEffectiveSystemRole(currentUser))
  );

  useEffect(() => subscribeExamQuestionOverrides(setQuestionOverrides), []);

  const attemptIdentity = examSet.attemptKey || examSet.id;
  const totalDuration = examSet.durationSec || 1800;
  const fontCfg = FONT_LEVELS[fontIdx] || FONT_LEVELS[1];

  useEffect(() => {
    setLocalQuestions(examSet.questions || []);
    setFocusIndex(0);
    setSelectedAnswers({});
    setCheckedMap({});
    setMockRunning(false);
    setMockSubmitted(false);
    setReviewFilter('all');
    setShowSummaryView(false);
    setSummaryFilter('all');
    setSecondsLeft(examSet.durationSec || 1800);
  }, [attemptIdentity, examSet.durationSec, examSet.questions]);

  useEffect(() => {
    if (!mockRunning || mockSubmitted) return undefined;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [mockRunning, mockSubmitted]);

  const isQuestionCorrect = (q, ansMap = selectedAnswers) => {
    const chosen = [...(ansMap[q.id] || [])].sort((a, b) => a - b);
    const correct = [...(q.correctIndices || [])].sort((a, b) => a - b);
    return chosen.length === correct.length && chosen.every((v, idx) => v === correct[idx]);
  };

  const syncMistakeForQuestion = (q, ansMap = selectedAnswers) => {
    if (!q?.id) return;
    const right = isQuestionCorrect(q, ansMap);
    if (!right) {
      recordMistakeQuestion(q, {
        trackLabel,
        examCode: examSet.code || examSet.id
      });
    } else if (isMistakeReviewMode) {
      removeMistakeQuestion(q.id);
    }
  };

  useEffect(() => {
    if (mockRunning && !mockSubmitted && secondsLeft === 0) {
      setMockSubmitted(true);
      setMockRunning(false);
      const allChecked = {};
      localQuestions.forEach((q) => {
        allChecked[q.id] = true;
        syncMistakeForQuestion(q, selectedAnswers);
      });
      setCheckedMap(allChecked);
      setSummaryFilter('all');
      setShowSummaryView(true);
    }
  }, [mockRunning, mockSubmitted, secondsLeft, localQuestions]);

  const correctTotal = localQuestions.filter((q) => checkedMap[q.id] && isQuestionCorrect(q)).length;
  const attemptedTotal = localQuestions.filter((q) => checkedMap[q.id]).length;
  const answeredCount = localQuestions.filter((q) => (selectedAnswers[q.id] || []).length > 0).length;
  const wrongTotal = attemptedTotal - correctTotal;
  const progressPercent =
    localQuestions.length > 0
      ? Math.round(((mockRunning ? answeredCount : attemptedTotal) / localQuestions.length) * 100)
      : 0;

  const timeRatio = totalDuration > 0 ? Math.max(0, Math.min(100, (secondsLeft / totalDuration) * 100)) : 100;
  const isUrgent = mockRunning && timeRatio <= 10;
  const isWarning = mockRunning && timeRatio > 10 && timeRatio <= 25;

  useEffect(() => {
    if (localQuestions.length > 0 && attemptedTotal === localQuestions.length && onSaveScore && !isMistakeReviewMode) {
      onSaveScore(examSet.id, correctTotal, localQuestions.length);
    }
  }, [attemptedTotal, correctTotal, localQuestions.length, examSet.id, onSaveScore, isMistakeReviewMode]);

  const filteredIndices = useMemo(() => {
    if (reviewFilter === 'all') {
      return localQuestions.map((_, idx) => idx);
    }
    const list = [];
    localQuestions.forEach((q, idx) => {
      if (!checkedMap[q.id]) return;
      const right = isQuestionCorrect(q);
      if (reviewFilter === 'wrong' && !right) list.push(idx);
      if (reviewFilter === 'correct' && right) list.push(idx);
    });
    return list;
  }, [localQuestions, reviewFilter, checkedMap, selectedAnswers]);

  const toggleOption = (q, optIdx) => {
    if (!mockRunning && checkedMap[q.id]) return;
    if (mockSubmitted) return;

    setSelectedAnswers((prev) => {
      const current = prev[q.id] || [];
      if (q.selectCount === 1) {
        return { ...prev, [q.id]: [optIdx] };
      }
      if (current.includes(optIdx)) {
        return { ...prev, [q.id]: current.filter((i) => i !== optIdx) };
      }
      if (current.length >= q.selectCount) {
        return { ...prev, [q.id]: [...current.slice(1), optIdx] };
      }
      return { ...prev, [q.id]: [...current, optIdx] };
    });
  };

  const triggerFreshAttempt = (startTimer = false) => {
    if (!disableRandom && typeof onReshuffleAttempt === 'function' && !startTimer) {
      onReshuffleAttempt();
      return;
    }
    setLocalQuestions(disableRandom ? (examSet.questions || []) : randomizeQuestionsLocal(examSet.questions || []));
    setSelectedAnswers({});
    setCheckedMap({});
    setMockSubmitted(false);
    setReviewFilter('all');
    setShowSummaryView(false);
    setSummaryFilter('all');
    setFocusIndex(0);
    setSecondsLeft(examSet.durationSec || 1800);
    setMockRunning(startTimer);
  };

  const handleSubmitMock = () => {
    setMockSubmitted(true);
    setMockRunning(false);
    const allChecked = {};
    localQuestions.forEach((q) => {
      allChecked[q.id] = true;
      syncMistakeForQuestion(q, selectedAnswers);
    });
    setCheckedMap(allChecked);
    setSummaryFilter('all');
    setShowSummaryView(true);
    try {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {}
  };

  const handleRequestExit = () => {
    const isFinished =
      mockSubmitted || (localQuestions.length > 0 && attemptedTotal === localQuestions.length);
    if (showSummaryView && isFinished) {
      if (onBackToSets) onBackToSets();
      return;
    }
    setConfirmExitOpen(true);
  };

  const handleCompleteExam = () => {
    if (mockRunning && !mockSubmitted) {
      handleSubmitMock();
      return;
    }
    const nextChecked = { ...checkedMap };
    localQuestions.forEach((q) => {
      const hasPicked = (selectedAnswers[q.id] || []).length > 0;
      if (hasPicked && !nextChecked[q.id]) {
        nextChecked[q.id] = true;
        syncMistakeForQuestion(q, selectedAnswers);
      }
    });
    setCheckedMap(nextChecked);
    setSummaryFilter('all');
    setShowSummaryView(true);
    try {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {}
  };

  const currentVisiblePos = useMemo(() => {
    if (filteredIndices.length === 0) return -1;
    const exact = filteredIndices.indexOf(focusIndex);
    return exact >= 0 ? exact : 0;
  }, [filteredIndices, focusIndex]);

  const activeQuestionIndex =
    currentVisiblePos >= 0 ? filteredIndices[currentVisiblePos] : -1;
  const activeQuestion = useMemo(() => {
    if (activeQuestionIndex < 0) return null;
    const baseQ = localQuestions[activeQuestionIndex];
    if (!baseQ) return null;
    return mergeExamQuestionWithOverride(baseQ, questionOverrides[baseQ.id]);
  }, [activeQuestionIndex, localQuestions, questionOverrides]);

  const openQuestionEditor = (q) => {
    if (!canEditExamText || !q) return;
    setEditDraft({
      id: q.id,
      subject: q.subject || '',
      questionJa: q.questionJa || '',
      optionsJa: Array.isArray(q.optionsJa) ? [...q.optionsJa] : [],
      correctIndices: Array.isArray(q.correctIndices) ? [...q.correctIndices] : [0],
      selectCount: q.selectCount || 1,
      explanationJa: q.explanationJa || '',
      explanationVi: q.explanationVi || ''
    });
    setEditModalOpen(true);
  };

  const handleSaveQuestionEdit = async (e) => {
    e.preventDefault();
    if (!canEditExamText || !editDraft || savingEdit) return;
    setSavingEdit(true);
    try {
      const cleanCorrect = editDraft.correctIndices.length > 0 ? editDraft.correctIndices : [0];
      const ok = await saveExamQuestionOverride(
        editDraft.id,
        {
          subject: editDraft.subject.trim(),
          questionJa: editDraft.questionJa,
          optionsJa: editDraft.optionsJa,
          correctIndices: cleanCorrect,
          explanationJa: editDraft.explanationJa,
          explanationVi: editDraft.explanationVi
        },
        currentUser?.name || currentUser?.username || 'Admin'
      );
      setEditModalOpen(false);
      setEditDraft(null);
      if (showToast) {
        showToast(ok ? '✓ Đã lưu chỉnh sửa câu hỏi lên hệ thống!' : 'Đã lưu cục bộ (chưa đồng bộ được đám mây).');
      }
    } finally {
      setSavingEdit(false);
    }
  };

  const handleResetQuestionEdit = async () => {
    if (!canEditExamText || !editDraft || savingEdit) return;
    setSavingEdit(true);
    try {
      await resetExamQuestionOverride(editDraft.id, currentUser?.name || 'Admin');
      setEditModalOpen(false);
      setEditDraft(null);
      if (showToast) showToast('↺ Đã khôi phục câu hỏi về bản gốc.');
    } finally {
      setSavingEdit(false);
    }
  };

  const barColors = {
    indigo: 'bg-indigo-600',
    emerald: 'bg-emerald-600',
    rose: 'bg-rose-600'
  };

  const btnColors = {
    indigo: 'bg-indigo-600 hover:bg-indigo-700',
    emerald: 'bg-emerald-600 hover:bg-emerald-700',
    rose: 'bg-rose-600 hover:bg-rose-700'
  };

  return (
    <div className="space-y-4">
      {/* Thanh phòng thi tập trung (sinh động khi bật Thi bấm giờ) */}
      {mockRunning && !mockSubmitted && (
        <div
          className={`rounded-2xl p-4 text-white shadow-lg border transition-colors ${
            isUrgent
              ? 'bg-gradient-to-r from-rose-700 via-red-600 to-orange-600 border-rose-400'
              : isWarning
                ? 'bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 border-amber-400'
                : 'bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border-indigo-500/40'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isUrgent ? 'bg-white/25 animate-pulse' : 'bg-white/15'}`}>
                <Flame className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-white/80">
                  Chế độ Phòng thi bấm giờ
                </p>
                <p className="text-xs sm:text-sm font-bold">
                  Đã chọn {answeredCount}/{localQuestions.length} câu • Còn lại {localQuestions.length - answeredCount} câu
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className={`px-4 py-2 rounded-xl font-mono text-lg sm:text-xl font-black tracking-wider shadow-inner ${isUrgent ? 'bg-white text-rose-700' : 'bg-white/15 text-white'}`}>
                {formatClock(secondsLeft)}
              </div>
              <button
                type="button"
                onClick={handleSubmitMock}
                className="px-3.5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-black shadow-sm transition"
              >
                Nộp bài
              </button>
            </div>
          </div>

          <div className="mt-3 w-full h-2 rounded-full bg-white/20 overflow-hidden">
            <div
              className={`h-full transition-all duration-700 ${
                isUrgent ? 'bg-white' : isWarning ? 'bg-amber-200' : 'bg-emerald-400'
              }`}
              style={{ width: `${timeRatio}%` }}
            />
          </div>
        </div>
      )}

      {/* Thanh điều khiển chính + Phóng to/Thu nhỏ chữ */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleRequestExit}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-xl transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Danh sách bộ đề</span>
          </button>

          <div className="flex items-center gap-1.5 flex-wrap">
            {/* Phóng to / thu nhỏ cỡ chữ */}
            <div className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 overflow-hidden">
              <button
                type="button"
                onClick={() => setFontIdx((prev) => Math.max(0, prev - 1))}
                disabled={fontIdx === 0}
                title="Thu nhỏ chữ"
                className="px-2 py-1.5 text-slate-700 hover:bg-slate-200/70 disabled:opacity-35 transition"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="px-1.5 text-[11px] font-extrabold text-slate-600 select-none">
                {fontCfg.label}
              </span>
              <button
                type="button"
                onClick={() => setFontIdx((prev) => Math.min(FONT_LEVELS.length - 1, prev + 1))}
                disabled={fontIdx === FONT_LEVELS.length - 1}
                title="Phóng to chữ"
                className="px-2 py-1.5 text-slate-700 hover:bg-slate-200/70 disabled:opacity-35 transition"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Bật / Tắt & Chỉnh sửa thẻ Ruby (ふりがな) */}
            <RubyToggleControl enabled={showRuby} onChange={toggleRubyMode} />

            {/* Bật / Tắt Dịch & Giải thích tiếng Việt */}
            <div className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-2 py-1 text-[11px]">
              <span className="font-bold text-slate-600">Dịch VI:</span>
              <button
                type="button"
                onClick={() => setShowViTranslation(true)}
                className={`px-1.5 py-0.5 rounded-md font-extrabold transition ${
                  showViTranslation ? 'bg-emerald-500 text-white' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Bật
              </button>
              <button
                type="button"
                onClick={() => setShowViTranslation(false)}
                className={`px-1.5 py-0.5 rounded-md font-extrabold transition ${
                  !showViTranslation ? 'bg-slate-800 text-white' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Tắt
              </button>
            </div>

            {!mockRunning && (
              <button
                type="button"
                onClick={() => triggerFreshAttempt(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-extrabold transition"
              >
                <Clock className="w-3.5 h-3.5" />
                <span>Thi bấm giờ ({Math.max(1, Math.round(totalDuration / 60))} phút)</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowNavGrid((v) => !v)}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold transition ${
                showNavGrid ? 'bg-slate-900 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
              title="Mở bảng chọn nhanh câu hỏi"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Bảng câu ({localQuestions.length})</span>
            </button>

            <button
              type="button"
              onClick={() => triggerFreshAttempt(false)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition"
              title={disableRandom ? 'Làm lại bộ đề từ đầu' : 'Xáo trộn ngẫu nhiên và làm lại từ đầu'}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Làm lại</span>
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-900 text-white">
              {trackLabel}
            </span>
            <h3 className="font-extrabold text-slate-900 text-sm sm:text-base leading-[1.8]"><RubyText text={examSet.title} level={rubyLevel || 'N4'} enabled={showRuby} /></h3>
            <span className="text-[11px] font-semibold text-slate-500">
              • {localQuestions.length} câu
            </span>
          </div>
          <span className="text-xs font-bold text-slate-600">{progressPercent}%</span>
        </div>

        {/* Thanh tiến độ */}
        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-300 ${barColors[accentColor] || barColors.indigo}`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Bảng chọn nhanh câu hỏi (đặc biệt tiện cho 115 / 129 câu) */}
        {showNavGrid && (
          <div className="pt-2 border-t border-slate-100">
            <div className="grid grid-cols-10 sm:grid-cols-15 gap-1 max-h-48 overflow-y-auto p-1">
              {localQuestions.map((q, idx) => {
                const isActive = idx === activeQuestionIndex;
                const isChecked = !!checkedMap[q.id];
                const isRight = isChecked && isQuestionCorrect(q);
                const hasSelected = (selectedAnswers[q.id] || []).length > 0;
                let cls = 'bg-slate-100 text-slate-700 hover:bg-slate-200';
                if (isChecked) {
                  cls = isRight ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white';
                } else if (hasSelected) {
                  cls = 'bg-indigo-500 text-white';
                }
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      setReviewFilter('all');
                      setFocusIndex(idx);
                      setShowSummaryView(false);
                    }}
                    className={`h-7 rounded-lg text-[11px] font-extrabold transition ${cls} ${
                      isActive ? 'ring-2 ring-slate-900 ring-offset-1' : ''
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Thanh kết quả nhanh khi đã hoàn thành nhưng đang xem lại từng câu */}
      {!showSummaryView && (mockSubmitted || (localQuestions.length > 0 && attemptedTotal === localQuestions.length)) && (
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-2xl p-4 sm:p-5 shadow-md space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-amber-400/20 text-amber-300 flex items-center justify-center shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-300">Kết quả hoàn thành bộ đề</p>
                <p className="text-lg sm:text-xl font-black">
                  {correctTotal} / {localQuestions.length} câu đúng ({Math.round((correctTotal / Math.max(1, localQuestions.length)) * 100)}%)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                type="button"
                onClick={() => {
                  setSummaryFilter('all');
                  setShowSummaryView(true);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-extrabold transition shadow-xs"
              >
                <Award className="w-3.5 h-3.5" />
                <span>Xem tổng kết</span>
              </button>
              <button
                type="button"
                onClick={() => setReviewFilter('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                  reviewFilter === 'all' ? 'bg-white text-slate-900' : 'bg-white/15 hover:bg-white/25 text-white'
                }`}
              >
                Tất cả ({localQuestions.length})
              </button>
              <button
                type="button"
                onClick={() => setReviewFilter('wrong')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                  reviewFilter === 'wrong' ? 'bg-rose-500 text-white' : 'bg-white/15 hover:bg-white/25 text-white'
                }`}
              >
                Câu sai ({wrongTotal})
              </button>
              <button
                type="button"
                onClick={() => setReviewFilter('correct')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                  reviewFilter === 'correct' ? 'bg-emerald-500 text-white' : 'bg-white/15 hover:bg-white/25 text-white'
                }`}
              >
                Câu đúng ({correctTotal})
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Giao diện Tổng kết & Tóm tắt các câu đã làm */}
      {showSummaryView ? (() => {
        const totalQ = localQuestions.length;
        const unansweredTotal = Math.max(0, totalQ - attemptedTotal);
        const scorePct = totalQ > 0 ? Math.round((correctTotal / totalQ) * 100) : 0;
        const gradeLabel =
          scorePct >= 80
            ? 'Xuất sắc! Bạn nắm rất chắc kiến thức.'
            : scorePct >= 60
              ? 'Khá tốt! Hãy ôn thêm các câu làm sai.'
              : 'Cần ôn tập thêm để đạt mục tiêu đỗ kỳ thi.';
        const scoreBarCls =
          scorePct >= 80 ? 'bg-emerald-400' : scorePct >= 60 ? 'bg-amber-400' : 'bg-rose-400';

        const formatOptLabel = (qObj, indices) => {
          if (!Array.isArray(indices) || indices.length === 0) return '';
          if (qObj.isTrueFalse) {
            return indices.map((i) => (i === 0 ? '⭕️ Đúng' : '❌ Sai')).join(', ');
          }
          return indices
            .map((i) => {
              const txt = qObj.optionsJa?.[i];
              return txt ? `${i + 1}. ${txt}` : `${i + 1}`;
            })
            .join(' • ');
        };

        const summaryRows = localQuestions
          .map((baseQ, idx) => {
            const qObj = mergeExamQuestionWithOverride(baseQ, questionOverrides[baseQ.id]);
            const isCheckedRow = !!checkedMap[qObj.id];
            const isRightRow = isCheckedRow && isQuestionCorrect(qObj);
            const status = !isCheckedRow ? 'unanswered' : isRightRow ? 'correct' : 'wrong';
            return { qObj, idx, status };
          })
          .filter((row) => (summaryFilter === 'all' ? true : row.status === summaryFilter));

        return (
          <div className="space-y-4">
            {/* Thẻ Tổng kết điểm số */}
            <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white rounded-3xl p-5 sm:p-6 shadow-md space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-14 h-14 rounded-2xl bg-amber-400/20 border border-amber-300/30 text-amber-300 flex items-center justify-center shrink-0">
                    <Award className="w-7 h-7" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
                      Tổng kết bài làm
                    </p>
                    <h3 className="text-xl sm:text-2xl font-black">
                      {correctTotal} / {totalQ} câu đúng ({scorePct}%)
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 font-medium">{gradeLabel}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowSummaryView(false)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold transition"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Quay lại câu hỏi</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => triggerFreshAttempt(false)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold transition"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Làm lại bộ đề</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleRequestExit}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white text-slate-900 hover:bg-slate-100 text-xs font-extrabold transition"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Về danh sách bộ đề</span>
                  </button>
                </div>
              </div>

              {/* Thanh tiến độ tổng kết */}
              <div className="w-full h-2.5 bg-white/15 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${scoreBarCls}`}
                  style={{ width: `${scorePct}%` }}
                />
              </div>

              {/* 4 ô thống kê nhanh */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className="rounded-2xl bg-white/10 border border-white/10 p-3 text-center">
                  <p className="text-[11px] font-semibold text-slate-300">Tổng số câu</p>
                  <p className="text-lg font-black text-white mt-0.5">{totalQ}</p>
                </div>
                <div className="rounded-2xl bg-emerald-500/20 border border-emerald-400/30 p-3 text-center">
                  <p className="text-[11px] font-semibold text-emerald-200">Câu đúng</p>
                  <p className="text-lg font-black text-emerald-300 mt-0.5">{correctTotal}</p>
                </div>
                <div className="rounded-2xl bg-rose-500/20 border border-rose-400/30 p-3 text-center">
                  <p className="text-[11px] font-semibold text-rose-200">Câu sai</p>
                  <p className="text-lg font-black text-rose-300 mt-0.5">{wrongTotal}</p>
                </div>
                <div className="rounded-2xl bg-slate-500/20 border border-slate-400/25 p-3 text-center">
                  <p className="text-[11px] font-semibold text-slate-300">Chưa làm</p>
                  <p className="text-lg font-black text-slate-200 mt-0.5">{unansweredTotal}</p>
                </div>
              </div>
            </div>

            {/* Bộ lọc danh sách tóm tắt các câu đã làm */}
            <div className="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-2.5">
              <p className="text-xs sm:text-sm font-extrabold text-slate-900">
                Tóm tắt các câu đã làm ({summaryRows.length}/{totalQ})
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  { id: 'all', label: `Tất cả (${totalQ})`, activeCls: 'bg-slate-900 text-white border-slate-900' },
                  { id: 'wrong', label: `Câu sai (${wrongTotal})`, activeCls: 'bg-rose-600 text-white border-rose-600' },
                  { id: 'correct', label: `Câu đúng (${correctTotal})`, activeCls: 'bg-emerald-600 text-white border-emerald-600' },
                  ...(unansweredTotal > 0
                    ? [{ id: 'unanswered', label: `Chưa làm (${unansweredTotal})`, activeCls: 'bg-amber-600 text-white border-amber-600' }]
                    : [])
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setSummaryFilter(f.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                      summaryFilter === f.id
                        ? f.activeCls
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Danh sách chi tiết từng câu */}
            {summaryRows.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 border border-slate-200 text-center space-y-2">
                <p className="text-sm font-bold text-slate-600">Không có câu hỏi nào trong mục lọc này.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {summaryRows.map(({ qObj, idx, status }) => {
                  const chosenIdx = selectedAnswers[qObj.id] || [];
                  const chosenText = formatOptLabel(qObj, chosenIdx);
                  const correctText = formatOptLabel(qObj, qObj.correctIndices || []);
                  const cleanJa = sanitizeExamExplanation(qObj.explanationJa, 'ja');
                  const cleanVi = sanitizeExamExplanation(qObj.explanationVi, 'vi');
                  const isKanjiReadingQ =
                    /漢字読み|読み方/.test(qObj.subject || '') ||
                    /の読み方/.test(qObj.questionJa || '');
                  const enableSummaryRuby = showRuby && !!rubyLevel && !isKanjiReadingQ;
                  const cardBorder =
                    status === 'correct'
                      ? 'border-emerald-200 bg-white'
                      : status === 'wrong'
                        ? 'border-rose-200 bg-rose-50/20'
                        : 'border-slate-200 bg-slate-50/40';
                  const statusBadge =
                    status === 'correct'
                      ? { txt: '✓ Đúng', cls: 'bg-emerald-100 text-emerald-800 border-emerald-200' }
                      : status === 'wrong'
                        ? { txt: '✕ Sai', cls: 'bg-rose-100 text-rose-800 border-rose-200' }
                        : { txt: 'Chưa làm', cls: 'bg-slate-200/80 text-slate-700 border-slate-300' };

                  return (
                    <article
                      key={qObj.id}
                      className={`rounded-2xl p-4 sm:p-5 border shadow-2xs space-y-3 ${cardBorder}`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-slate-900 text-white">
                            Câu {idx + 1}
                          </span>
                          <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border ${statusBadge.cls}`}>
                            {statusBadge.txt}
                          </span>
                          {qObj.subject && (
                            <span className="text-[11px] font-bold px-2 py-0.5 rounded-lg bg-slate-100 text-slate-600">
                              {qObj.subject}
                            </span>
                          )}
                          {qObj.refCode && (
                            <span className="text-[11px] font-semibold text-slate-400">{qObj.refCode}</span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setReviewFilter('all');
                            setFocusIndex(idx);
                            setShowSummaryView(false);
                          }}
                          className="text-xs font-bold text-indigo-700 hover:text-indigo-900 hover:underline transition"
                        >
                          Xem câu này →
                        </button>
                      </div>

                      <p className={`font-bold text-slate-900 whitespace-pre-line ${enableSummaryRuby ? 'leading-[2.1]' : 'leading-relaxed'} text-sm sm:text-base`}>
                        {enableSummaryRuby ? (
                          <RubyText text={qObj.questionJa} level={rubyLevel || 'N4'} enabled />
                        ) : (
                          String(qObj.questionJa || '').replace(/([一-龥々]+)｛[ぁ-んァ-ヶー]+｝/g, '$1')
                        )}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        <div
                          className={`p-2.5 rounded-xl border ${
                            status === 'correct'
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                              : status === 'wrong'
                                ? 'bg-rose-50 border-rose-200 text-rose-900'
                                : 'bg-slate-100 border-slate-200 text-slate-600'
                          }`}
                        >
                          <span className="font-extrabold">Bạn chọn: </span>
                          <span className="font-semibold">{chosenText || 'Chưa trả lời'}</span>
                        </div>
                        <div className="p-2.5 rounded-xl border bg-emerald-50/80 border-emerald-200 text-emerald-950">
                          <span className="font-extrabold">Đáp án đúng: </span>
                          <span className="font-semibold">{correctText}</span>
                        </div>
                      </div>

                      {(cleanJa || (showViTranslation && cleanVi)) && (
                        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1 text-xs text-slate-700">
                          {cleanJa && (
                            <p className={`whitespace-pre-line font-medium ${enableSummaryRuby ? 'leading-[2.1]' : 'leading-relaxed'}`}>
                              🇯🇵{' '}
                              {enableSummaryRuby ? (
                                <RubyText text={cleanJa} level={rubyLevel || 'N4'} enabled />
                              ) : (
                                cleanJa.replace(/([一-龥々]+)｛[ぁ-んァ-ヶー]+｝/g, '$1')
                              )}
                            </p>
                          )}
                          {showViTranslation && cleanVi && (
                            <p className="whitespace-pre-line font-medium leading-relaxed text-slate-600">
                              🇻🇳 {cleanVi}
                            </p>
                          )}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        );
      })() : !activeQuestion ? (
        <div className="bg-white rounded-2xl p-8 border border-slate-200 text-center space-y-3">
          <p className="text-sm font-bold text-slate-700">
            Không có câu hỏi nào trong bộ lọc hiện tại.
          </p>
          <button
            type="button"
            onClick={() => setReviewFilter('all')}
            className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold"
          >
            Xem lại tất cả câu hỏi
          </button>
        </div>
      ) : (() => {
        const q = activeQuestion;
        const chosen = selectedAnswers[q.id] || [];
        const isChecked = !!checkedMap[q.id];
        const isRight = isChecked && isQuestionCorrect(q);
        const correctSet = new Set(q.correctIndices || []);

        return (
          <article className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-black px-3 py-1 rounded-xl bg-slate-900 text-white">
                  Câu {activeQuestionIndex + 1} / {localQuestions.length}
                </span>
                {q.subject && (
                  <span className="text-xs font-bold px-2.5 py-1 rounded-xl bg-slate-100 text-slate-700 leading-[1.8]">
                    <RubyText text={q.subject} level={rubyLevel || 'N4'} enabled={showRuby && !/漢字読み|表記/.test(q.subject || '')} />
                  </span>
                )}
                {q.selectCount > 1 && (
                  <span className="text-xs font-extrabold px-2.5 py-1 rounded-xl bg-amber-100 text-amber-900">
                    Chọn {q.selectCount} đáp án
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                {canEditExamText && (
                  <button
                    type="button"
                    onClick={() => setPendingConfirmEditQ(q)}
                    title="Chỉnh sửa văn bản câu hỏi"
                    aria-label="Chỉnh sửa văn bản câu hỏi"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-slate-950 border-2 border-amber-700/35 shadow-md ring-2 ring-amber-200/80 text-xs font-black transition active:scale-95"
                  >
                    <span className="text-base leading-none">✍️</span>
                    <span>Sửa</span>
                  </button>
                )}
                {q.refCode && (
                  <span className="text-[11px] font-semibold text-slate-400">
                    {q.refCode}
                  </span>
                )}
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-slate-50/90 border border-slate-200/80">
              <p className={`text-slate-900 font-bold whitespace-pre-line ${rubyLevel ? 'leading-[2.3]' : ''} ${fontCfg.qCls}`}>
                <RubyText text={q.questionJa} level={rubyLevel || 'N4'} enabled={showRuby} skipBracketed={/漢字読み|表記/.test(q.subject || '')} />
              </p>
            </div>

            <div className={q.isTrueFalse ? 'grid grid-cols-2 gap-3' : 'space-y-2.5'}>
              {(q.optionsJa || []).map((optText, optIdx) => {
                const picked = chosen.includes(optIdx);
                const isAns = correctSet.has(optIdx);

                let optCls = 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800';
                if (isChecked) {
                  if (isAns) {
                    optCls = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
                  } else if (picked && !isAns) {
                    optCls = 'bg-rose-50 border-rose-400 text-rose-900';
                  } else {
                    optCls = 'bg-slate-50/60 border-slate-200 text-slate-500';
                  }
                } else if (picked) {
                  optCls =
                    accentColor === 'emerald'
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold ring-2 ring-emerald-200'
                      : accentColor === 'rose'
                        ? 'bg-rose-50 border-rose-500 text-rose-950 font-bold ring-2 ring-rose-200'
                        : 'bg-indigo-50 border-indigo-500 text-indigo-950 font-bold ring-2 ring-indigo-200';
                }

                if (q.isTrueFalse) {
                  const oxSymbol = optText === '⭕️' || optText === '❌' ? optText : (optIdx === 0 ? '⭕️' : '❌');
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => toggleOption(q, optIdx)}
                      aria-label={oxSymbol}
                      className={`w-full py-4 px-3 rounded-2xl border-2 transition flex items-center justify-center gap-2.5 ${optCls}`}
                    >
                      <span className="text-3xl sm:text-4xl leading-none select-none">{oxSymbol}</span>
                      {isChecked && isAns && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                      {isChecked && picked && !isAns && <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />}
                    </button>
                  );
                }

                return (
                  <button
                    key={optIdx}
                    type="button"
                    onClick={() => toggleOption(q, optIdx)}
                    className={`w-full text-left p-3.5 sm:p-4 rounded-2xl border-2 transition flex items-start gap-3 ${optCls}`}
                  >
                    <span className="w-7 h-7 rounded-xl bg-slate-900/10 text-slate-900 font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {optIdx + 1}
                    </span>
                    <span className={`flex-1 whitespace-pre-line ${rubyLevel ? 'leading-[2.1]' : ''} ${fontCfg.optCls}`}><RubyText text={optText} level={rubyLevel || 'N4'} enabled={showRuby && !/漢字読み|表記/.test(q.subject || '')} /></span>
                    {isChecked && isAns && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />}
                    {isChecked && picked && !isAns && <AlertCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />}
                  </button>
                );
              })}
            </div>

            {/* Nút Kiểm tra đáp án (khi không ở chế độ Thi bấm giờ) */}
            {!mockRunning && !isChecked && (
              <button
                type="button"
                disabled={chosen.length < (q.selectCount || 1)}
                onClick={() => {
                  setCheckedMap((prev) => ({ ...prev, [q.id]: true }));
                  syncMistakeForQuestion(q, selectedAnswers);
                }}
                className={`w-full py-3 rounded-2xl text-white text-xs sm:text-sm font-extrabold disabled:opacity-45 shadow-sm transition ${btnColors[accentColor] || btnColors.indigo}`}
              >
                Kiểm tra đáp án
              </button>
            )}

            {/* Kiến thức trọng tâm & kiến thức liên quan (không câu dẫn thừa) */}
            {isChecked && (() => {
              const cleanJa = sanitizeExamExplanation(q.explanationJa, 'ja');
              const cleanVi = sanitizeExamExplanation(q.explanationVi, 'vi');
              const isKanjiReadingQuestion =
                /漢字読み|読み方/.test(q.subject || '') ||
                /の読み方/.test(q.questionJa || '');
              const enableExpRuby = showRuby && !isKanjiReadingQuestion;
              const correctLabel = q.isTrueFalse
                ? ((q.optionsJa || [])[(q.correctIndices || [])[0]] || ((q.correctIndices || [])[0] === 0 ? '⭕️' : '❌'))
                : (q.correctIndices || []).map((i) => i + 1).join(', ');

              return (
                <div
                  className={`rounded-2xl p-4 border space-y-2 ${
                    isRight
                      ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                      : 'bg-rose-50/75 border-rose-200 text-rose-950'
                  }`}
                >
                  {!isRight && (
                    <div className="flex items-center gap-1.5 font-extrabold text-xs sm:text-sm text-rose-800">
                      <Lightbulb className="w-4 h-4 shrink-0" />
                      <span>Đáp án đúng: {correctLabel}</span>
                    </div>
                  )}
                  {cleanJa && (
                    <p className={`whitespace-pre-line font-medium ${enableExpRuby && rubyLevel ? 'leading-[2.1]' : ''} ${fontCfg.expCls}`}>
                      🇯🇵{' '}
                      {enableExpRuby ? (
                        <RubyText text={cleanJa} level={rubyLevel || 'N4'} enabled />
                      ) : (
                        cleanJa.replace(/([一-龥々]+)｛[ぁ-んァ-ヶー]+｝/g, '$1')
                      )}
                    </p>
                  )}
                  {showViTranslation && cleanVi && (
                    <p className={`whitespace-pre-line font-medium ${fontCfg.expCls}`}>
                      🇻🇳 {cleanVi}
                    </p>
                  )}
                </div>
              );
            })()}

            {/* Điều hướng Câu trước / Câu tiếp */}
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
              <button
                type="button"
                disabled={currentVisiblePos <= 0}
                onClick={() => {
                  if (currentVisiblePos > 0) setFocusIndex(filteredIndices[currentVisiblePos - 1]);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-800 text-xs sm:text-sm font-bold transition"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Câu trước</span>
              </button>

              <span className="text-xs font-bold text-slate-500">
                {currentVisiblePos + 1} / {filteredIndices.length}
              </span>

              {(() => {
                const isLastVisible = currentVisiblePos >= filteredIndices.length - 1;
                const isAllFinished =
                  localQuestions.length > 0 &&
                  (mockRunning
                    ? answeredCount === localQuestions.length
                    : attemptedTotal === localQuestions.length);
                const showFinishAction = isLastVisible || isAllFinished;

                if (showFinishAction) {
                  return (
                    <button
                      type="button"
                      onClick={handleCompleteExam}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow-xs transition"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Hoàn thành</span>
                    </button>
                  );
                }

                return (
                  <button
                    type="button"
                    onClick={() => {
                      if (currentVisiblePos < filteredIndices.length - 1) {
                        setFocusIndex(filteredIndices[currentVisiblePos + 1]);
                      }
                    }}
                    className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-white text-xs sm:text-sm font-extrabold transition ${btnColors[accentColor] || btnColors.indigo}`}
                  >
                    <span>Câu tiếp</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                );
              })()}
            </div>
          </article>
        );
      })()}

      {/* Hộp thoại Xác nhận lại trước khi chỉnh sửa câu hỏi */}
      {canEditExamText && pendingConfirmEditQ && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Xác nhận chỉnh sửa câu hỏi"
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
                  <p className="text-xs text-amber-700 font-semibold">
                    Câu {activeQuestionIndex + 1} / {localQuestions.length}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPendingConfirmEditQ(null)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed bg-slate-50 border border-slate-200 rounded-xl p-3.5">
              Bạn có chắc chắn muốn mở trình chỉnh sửa văn bản cho câu hỏi này không?
            </p>
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => setPendingConfirmEditQ(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={() => {
                  const target = pendingConfirmEditQ;
                  setPendingConfirmEditQ(null);
                  openQuestionEditor(target);
                }}
                className="flex-1 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 text-xs sm:text-sm font-black transition"
              >
                Xác nhận chỉnh sửa
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hộp thoại chỉnh sửa văn bản câu hỏi (chỉ Phó Super Admin & Super Admin) */}
      {canEditExamText && editModalOpen && editDraft && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Chỉnh sửa văn bản câu hỏi luyện đề"
          className="fixed inset-0 z-[110] bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
        >
          <form
            onSubmit={handleSaveQuestionEdit}
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[90dvh] flex flex-col overflow-hidden shadow-2xl border border-amber-300"
          >
            <div className="px-5 py-3.5 bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-lg shrink-0">✍️</span>
                <h4 className="font-black text-sm sm:text-base truncate">
                  Chỉnh sửa văn bản câu hỏi ({activeQuestionIndex + 1}/{localQuestions.length})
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
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Môn / Phần thi</label>
                <input
                  type="text"
                  value={editDraft.subject}
                  onChange={(e) => setEditDraft((d) => ({ ...d, subject: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nội dung câu hỏi (tiếng Nhật)</label>
                <textarea
                  rows={4}
                  value={editDraft.questionJa}
                  onChange={(e) => setEditDraft((d) => ({ ...d, questionJa: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700">
                  Các đáp án (tích chọn đáp án đúng)
                </label>
                {editDraft.optionsJa.map((opt, idx) => {
                  const isCorrect = editDraft.correctIndices.includes(idx);
                  return (
                    <div key={idx} className="flex items-start gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditDraft((d) => {
                            if ((d.selectCount || 1) === 1) {
                              return { ...d, correctIndices: [idx] };
                            }
                            const exists = d.correctIndices.includes(idx);
                            const next = exists
                              ? d.correctIndices.filter((x) => x !== idx)
                              : [...d.correctIndices, idx];
                            return { ...d, correctIndices: next.length > 0 ? next : [idx] };
                          });
                        }}
                        title="Đánh dấu đáp án đúng"
                        className={`mt-1.5 w-7 h-7 rounded-lg text-xs font-black flex items-center justify-center shrink-0 transition ${
                          isCorrect
                            ? 'bg-emerald-600 text-white shadow-xs'
                            : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                        }`}
                      >
                        {idx + 1}
                      </button>
                      <textarea
                        rows={2}
                        value={opt}
                        onChange={(e) => {
                          const val = e.target.value;
                          setEditDraft((d) => ({
                            ...d,
                            optionsJa: d.optionsJa.map((o, k) => (k === idx ? val : o))
                          }));
                        }}
                        className={`flex-1 px-3 py-1.5 rounded-xl border text-xs sm:text-sm ${
                          isCorrect ? 'border-emerald-400 bg-emerald-50/40' : 'border-slate-300 bg-white'
                        }`}
                      />
                    </div>
                  );
                })}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">🇯🇵 Giải thích tiếng Nhật</label>
                <textarea
                  rows={2}
                  value={editDraft.explanationJa}
                  onChange={(e) => setEditDraft((d) => ({ ...d, explanationJa: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-emerald-800 mb-1">🇻🇳 Giải thích tiếng Việt</label>
                <textarea
                  rows={3}
                  value={editDraft.explanationVi}
                  onChange={(e) => setEditDraft((d) => ({ ...d, explanationVi: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl border border-emerald-300 bg-emerald-50/40 text-xs sm:text-sm"
                />
              </div>
            </div>

            <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 shrink-0">
              {questionOverrides[editDraft.id] ? (
                <button
                  type="button"
                  disabled={savingEdit}
                  onClick={handleResetQuestionEdit}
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

      {/* Hộp thoại xác nhận rời khỏi bài thi */}
      {confirmExitOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Xác nhận quay lại danh sách bộ đề"
          className="fixed inset-0 z-[105] bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <h4 className="font-extrabold text-slate-900 text-base">
                Quay lại danh sách bộ đề?
              </h4>
              <button
                type="button"
                onClick={() => setConfirmExitOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Tiến độ chưa nộp của lượt làm bài hiện tại sẽ được đặt lại. Bạn có chắc chắn muốn quay về danh sách bộ đề không?
            </p>
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmExitOpen(false)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                {t?.common?.cancel || 'Tiếp tục làm bài'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmExitOpen(false);
                  if (onBackToSets) onBackToSets();
                }}
                className="flex-1 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-extrabold transition"
              >
                Xác nhận quay lại
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
