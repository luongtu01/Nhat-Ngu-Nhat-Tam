import React, { useState, useEffect, useMemo } from 'react';
import { recordMistakeQuestion, removeMistakeQuestion } from '../../lib/mistakeReviewStore';
import {
  CheckCircle2, X, RotateCcw, Clock,
  AlertCircle, ChevronLeft, ChevronRight, ArrowLeft, Award, Lightbulb
} from 'lucide-react';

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

export function ExamRunner({
  t,
  examSet,
  trackLabel,
  accentColor = 'indigo', // 'indigo' | 'emerald' | 'rose'
  onBackToSets,
  onReshuffleAttempt,
  onSaveScore,
  isMistakeReviewMode = false
}) {
  const [focusIndex, setFocusIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [checkedMap, setCheckedMap] = useState({});
  const [mockRunning, setMockRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(examSet.durationSec || 1800);
  const [mockSubmitted, setMockSubmitted] = useState(false);
  const [reviewFilter, setReviewFilter] = useState('all'); // 'all' | 'wrong' | 'correct'
  const [confirmExitOpen, setConfirmExitOpen] = useState(false);
  const [localQuestions, setLocalQuestions] = useState(() => examSet.questions || []);

  const attemptIdentity = examSet.attemptKey || examSet.id;

  // Đồng bộ & reset hoàn chỉnh mỗi khi bắt đầu một lượt làm bài mới (hoặc bộ đề mới)
  useEffect(() => {
    setLocalQuestions(examSet.questions || []);
    setFocusIndex(0);
    setSelectedAnswers({});
    setCheckedMap({});
    setMockRunning(false);
    setMockSubmitted(false);
    setReviewFilter('all');
    setSecondsLeft(examSet.durationSec || 1800);
  }, [attemptIdentity, examSet.durationSec, examSet.questions]);

  // Đếm ngược thời gian thi chuẩn React StrictMode (không gọi setState chéo trong updater)
  useEffect(() => {
    if (!mockRunning || mockSubmitted) return undefined;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [mockRunning, mockSubmitted]);

  // Tự động nộp bài & chấm điểm khi hết giờ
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
    }
  }, [mockRunning, mockSubmitted, secondsLeft, localQuestions]);

  const isQuestionCorrect = (q, ansMap = selectedAnswers) => {
    const chosen = [...(ansMap[q.id] || [])].sort((a, b) => a - b);
    const correct = [...(q.correctIndices || [])].sort((a, b) => a - b);
    return chosen.length === correct.length && chosen.every((v, idx) => v === correct[idx]);
  };

  const correctTotal = localQuestions.filter((q) => checkedMap[q.id] && isQuestionCorrect(q)).length;
  const attemptedTotal = localQuestions.filter((q) => checkedMap[q.id]).length;
  const wrongTotal = attemptedTotal - correctTotal;
  const progressPercent =
    localQuestions.length > 0 ? Math.round((attemptedTotal / localQuestions.length) * 100) : 0;

  // Tự động lưu câu làm sai vào Sổ tay ôn tập (hoặc gỡ khỏi sổ tay khi đã trả lời đúng trong chế độ ôn câu sai)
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

  // Tự động lưu điểm cao nhất khi đã chấm xong toàn bộ câu hỏi của bộ đề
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
    if (typeof onReshuffleAttempt === 'function' && !startTimer) {
      onReshuffleAttempt();
      return;
    }
    setLocalQuestions((prev) => randomizeQuestionsLocal(prev));
    setSelectedAnswers({});
    setCheckedMap({});
    setMockSubmitted(false);
    setReviewFilter('all');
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
  };

  const formatClock = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const currentVisiblePos = useMemo(() => {
    if (filteredIndices.length === 0) return -1;
    const exact = filteredIndices.indexOf(focusIndex);
    return exact >= 0 ? exact : 0;
  }, [filteredIndices, focusIndex]);

  const activeQuestionIndex =
    currentVisiblePos >= 0 ? filteredIndices[currentVisiblePos] : -1;
  const activeQuestion =
    activeQuestionIndex >= 0 ? localQuestions[activeQuestionIndex] : null;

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
      {/* Thanh quay lại & Thông tin bộ đề gọn gàng, tập trung tối đa */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setConfirmExitOpen(true)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-xl transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Danh sách bộ đề</span>
          </button>

          <div className="flex items-center gap-1.5 flex-wrap">
            {mockRunning ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-mono font-extrabold">
                <Clock className="w-3.5 h-3.5" />
                <span>{formatClock(secondsLeft)}</span>
              </span>
            ) : (
              <button
                type="button"
                onClick={() => triggerFreshAttempt(true)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition"
              >
                <Clock className="w-3.5 h-3.5" />
                <span>Thi bấm giờ</span>
              </button>
            )}

            {mockRunning && !mockSubmitted && (
              <button
                type="button"
                onClick={handleSubmitMock}
                className={`px-3 py-1.5 rounded-xl text-white text-xs font-bold transition ${btnColors[accentColor] || btnColors.indigo}`}
              >
                Nộp bài & Chấm điểm
              </button>
            )}

            <button
              type="button"
              onClick={() => triggerFreshAttempt(false)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition"
              title="Xáo trộn ngẫu nhiên và làm lại từ đầu"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Làm lại</span>
            </button>
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-900 text-white">
              {trackLabel}
            </span>
            <span className="text-xs font-bold text-slate-600">{examSet.code}</span>
            <span className="text-[11px] font-semibold text-slate-500">
              • {localQuestions.length} câu
            </span>
          </div>
          <h3 className="font-extrabold text-slate-900 text-sm sm:text-base">{examSet.title}</h3>
          <p className="text-xs text-slate-500">{examSet.focus}</p>
        </div>

        {/* Thanh tiến độ */}
        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-300 ${barColors[accentColor] || barColors.indigo}`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Bộ lọc ôn lại Câu sai / Câu đúng sau khi đã có câu được chấm */}
        {attemptedTotal > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-0.5 text-xs font-bold">
            {[
              { id: 'all', label: `Tất cả (${localQuestions.length})` },
              { id: 'wrong', label: `Câu sai (${wrongTotal})` },
              { id: 'correct', label: `Câu đúng (${correctTotal})` }
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setReviewFilter(f.id);
                  setFocusIndex(0);
                }}
                className={`px-2.5 py-1 rounded-full border transition ${
                  reviewFilter === f.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        )}

        {/* Thông báo kết quả khi hoàn thành 100% */}
        {localQuestions.length > 0 && attemptedTotal === localQuestions.length && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-2 flex-wrap text-xs text-emerald-900">
            <span className="font-bold inline-flex items-center gap-1.5">
              <Award className="w-4 h-4 text-emerald-600" />
              Hoàn thành bộ đề: {correctTotal}/{localQuestions.length} câu đúng ({Math.round((correctTotal / localQuestions.length) * 100)}%)
            </span>
            <span className="text-[11px] font-semibold text-emerald-700">Đã lưu điểm cao nhất</span>
          </div>
        )}
      </div>

      {/* Câu hỏi hiện tại */}
      {!activeQuestion ? (
        <div className="bg-white rounded-2xl p-8 border border-slate-200 text-center space-y-2 text-xs text-slate-600">
          <p className="font-bold text-slate-800">
            {reviewFilter === 'wrong'
              ? 'Tuyệt vời! Bạn không có câu sai nào trong bộ đề này.'
              : 'Không có câu hỏi nào trong bộ lọc này.'}
          </p>
          <button
            type="button"
            onClick={() => setReviewFilter('all')}
            className="px-3.5 py-1.5 rounded-xl bg-slate-900 text-white font-bold text-xs"
          >
            Xem lại tất cả câu hỏi
          </button>
        </div>
      ) : (() => {
        const q = activeQuestion;
        const chosen = selectedAnswers[q.id] || [];
        const isChecked = Boolean(checkedMap[q.id]);
        const isRight = isChecked && isQuestionCorrect(q);
        const correctOptionTexts = (q.correctIndices || [])
          .map((ci) => q.optionsJa?.[ci])
          .filter(Boolean);
        const chosenOptionTexts = chosen
          .map((ci) => q.optionsJa?.[ci])
          .filter(Boolean);

        return (
          <article
            key={q.id}
            className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs space-y-3.5"
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-slate-900 text-white">
                  Câu {activeQuestionIndex + 1} / {localQuestions.length}
                </span>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700">
                  {q.subject}
                </span>
                {q.selectCount > 1 && (
                  <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900">
                    Chọn {q.selectCount} đáp án
                  </span>
                )}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
              <p className="text-sm sm:text-[15px] font-semibold text-slate-900 whitespace-pre-line leading-relaxed">
                {q.questionJa}
              </p>
            </div>

            <div className="space-y-2">
              {(q.optionsJa || []).map((opt, optIdx) => {
                const isSelected = chosen.includes(optIdx);
                const isAnswer = (q.correctIndices || []).includes(optIdx);

                let style = 'bg-white border-slate-200 hover:border-slate-400 text-slate-800';
                if (isChecked) {
                  if (isAnswer) style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
                  else if (isSelected && !isAnswer) style = 'bg-rose-50 border-rose-400 text-rose-900';
                  else style = 'bg-slate-50/60 border-slate-200 text-slate-400';
                } else if (isSelected) {
                  style = 'bg-indigo-50 border-indigo-500 text-indigo-950 font-semibold';
                }

                return (
                  <button
                    key={optIdx}
                    type="button"
                    onClick={() => toggleOption(q, optIdx)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm flex items-start justify-between gap-2.5 transition ${style}`}
                  >
                    <span className="leading-relaxed">
                      <strong className="mr-1.5">({optIdx + 1})</strong>
                      {opt}
                    </span>
                    {isChecked && isAnswer && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />}
                    {isChecked && isSelected && !isAnswer && <X className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />}
                  </button>
                );
              })}
            </div>

            {!mockRunning && !isChecked && (
              <div className="flex items-center justify-between gap-2 pt-1">
                <span className="text-[11px] text-slate-400">
                  {q.selectCount > 1
                    ? `Đã chọn ${chosen.length}/${q.selectCount} đáp án`
                    : ''}
                </span>
                <button
                  type="button"
                  disabled={chosen.length < (q.selectCount || 1)}
                  onClick={() => {
                    setCheckedMap({ ...checkedMap, [q.id]: true });
                    syncMistakeForQuestion(q, selectedAnswers);
                  }}
                  className={`px-4 py-2 rounded-xl disabled:opacity-40 text-white text-xs font-bold transition ${btnColors[accentColor] || btnColors.indigo}`}
                >
                  Kiểm tra đáp án
                </button>
              </div>
            )}

            {isChecked && (
              <div
                className={`p-3.5 rounded-xl border text-xs space-y-2 ${
                  isRight ? 'bg-emerald-50/70 border-emerald-200' : 'bg-rose-50/70 border-rose-200'
                }`}
              >
                <div className="flex items-center gap-1.5 font-bold">
                  {isRight ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  )}
                  <span className={isRight ? 'text-emerald-800' : 'text-rose-800'}>
                    {isRight
                      ? (isMistakeReviewMode ? 'Chính xác! Đã gỡ khỏi Sổ tay câu làm sai.' : 'Chính xác!')
                      : `Chưa đúng — Đáp án đúng: ${correctOptionTexts.join(' / ')}`}
                  </span>
                </div>

                {!isRight && chosenOptionTexts.length > 0 && (
                  <div className="p-2.5 rounded-lg bg-white/85 border border-rose-200 text-rose-950 space-y-1">
                    <p className="font-bold text-rose-700">❌ Vì sao chưa đúng:</p>
                    <p className="leading-relaxed">
                      Bạn đã chọn <strong>“{chosenOptionTexts.join(' / ')}”</strong>, nhưng đáp án phù hợp về ngữ nghĩa và ngữ pháp trong câu phải là <strong>“{correctOptionTexts.join(' / ')}”</strong>.
                    </p>
                  </div>
                )}

                <div className="p-2.5 rounded-lg bg-white/90 border border-slate-200 space-y-1.5">
                  <p className="font-bold text-indigo-800 inline-flex items-center gap-1">
                    <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                    <span>Giải thích chi tiết:</span>
                  </p>
                  {q.explanationJa && (
                    <p className="text-slate-800 font-medium leading-relaxed">{q.explanationJa}</p>
                  )}
                  {q.explanationVi && (
                    <p className="text-slate-700 leading-relaxed">{q.explanationVi}</p>
                  )}
                </div>
              </div>
            )}
          </article>
        );
      })()}

      {/* Thanh chuyển câu Trước / Sau & nhảy nhanh câu 1..20 */}
      {filteredIndices.length > 0 && (
        <div className="bg-white rounded-2xl p-3 border border-slate-200 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              disabled={currentVisiblePos <= 0}
              onClick={() => setFocusIndex(filteredIndices[Math.max(0, currentVisiblePos - 1)])}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-xs font-bold text-slate-700"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Câu trước</span>
            </button>

            <span className="text-xs font-bold text-slate-600">
              {currentVisiblePos + 1} / {filteredIndices.length}
            </span>

            <button
              type="button"
              disabled={currentVisiblePos >= filteredIndices.length - 1}
              onClick={() =>
                setFocusIndex(
                  filteredIndices[Math.min(filteredIndices.length - 1, currentVisiblePos + 1)]
                )
              }
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-xs font-bold text-white"
            >
              <span>Câu tiếp</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center justify-center gap-1.5 flex-wrap pt-1 border-t border-slate-100">
            {filteredIndices.map((realIdx) => {
              const qItem = localQuestions[realIdx];
              const done = Boolean(checkedMap[qItem.id]);
              const ok = done && isQuestionCorrect(qItem);
              const hasSelection = (selectedAnswers[qItem.id] || []).length > 0;
              const isActive = realIdx === activeQuestionIndex;
              return (
                <button
                  key={qItem.id}
                  type="button"
                  onClick={() => setFocusIndex(realIdx)}
                  aria-label={`Câu ${realIdx + 1}`}
                  className={`w-7 h-7 rounded-lg text-[11px] font-bold transition ${
                    isActive
                      ? 'bg-slate-900 text-white ring-2 ring-indigo-300'
                      : done
                        ? ok
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                          : 'bg-rose-100 text-rose-800 border border-rose-300'
                        : hasSelection
                          ? 'bg-indigo-100 text-indigo-800 border border-indigo-200'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {realIdx + 1}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Hộp thoại xác nhận quay lại Danh sách bộ đề */}
      {confirmExitOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Xác nhận quay lại Danh sách bộ đề"
          className="fixed inset-0 z-[95] bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                  Xác nhận quay lại Danh sách bộ đề
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">{examSet.code}</p>
              </div>
              <button
                type="button"
                onClick={() => setConfirmExitOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 border border-slate-200 rounded-xl p-3">
              Bạn có chắc chắn muốn quay lại danh sách bộ đề không? Các câu trả lời chưa chấm của lượt này sẽ không được lưu.
            </p>

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setConfirmExitOpen(false)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                Ở lại làm tiếp
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmExitOpen(false);
                  if (onBackToSets) onBackToSets();
                }}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-extrabold transition"
              >
                Quay lại
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
