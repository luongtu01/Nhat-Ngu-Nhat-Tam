import React, { useState, useEffect } from 'react';
import {
  CheckCircle2, X, RotateCcw, Sparkles, Clock,
  AlertCircle, ChevronLeft, ChevronRight, ArrowLeft, ExternalLink, Award
} from 'lucide-react';
import { TranslatableText } from '../../components/TranslatableText';

export function ExamRunner({
  t,
  examSet,
  trackLabel,
  accentColor = 'indigo', // 'indigo' | 'emerald' | 'rose'
  onBackToSets,
  onSaveScore,
  onAskAiExplain,
  onOpenReport
}) {
  const [focusView, setFocusView] = useState(true);
  const [focusIndex, setFocusIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [checkedMap, setCheckedMap] = useState({});
  const [mockRunning, setMockRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(examSet.durationSec || 900);
  const [mockSubmitted, setMockSubmitted] = useState(false);

  const questions = examSet.questions || [];

  useEffect(() => {
    setFocusIndex(0);
    setSelectedAnswers({});
    setCheckedMap({});
    setMockRunning(false);
    setMockSubmitted(false);
    setSecondsLeft(examSet.durationSec || 900);
  }, [examSet.id, examSet.durationSec]);

  useEffect(() => {
    if (!mockRunning || mockSubmitted) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setMockSubmitted(true);
          setMockRunning(false);
          const allChecked = {};
          questions.forEach((q) => { allChecked[q.id] = true; });
          setCheckedMap(allChecked);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [mockRunning, mockSubmitted, questions]);

  const isQuestionCorrect = (q, ansMap = selectedAnswers) => {
    const chosen = [...(ansMap[q.id] || [])].sort((a, b) => a - b);
    const correct = [...q.correctIndices].sort((a, b) => a - b);
    return chosen.length === correct.length && chosen.every((v, idx) => v === correct[idx]);
  };

  const correctTotal = questions.filter((q) => checkedMap[q.id] && isQuestionCorrect(q)).length;
  const attemptedTotal = questions.filter((q) => checkedMap[q.id]).length;
  const progressPercent =
    questions.length > 0 ? Math.round((attemptedTotal / questions.length) * 100) : 0;

  // Tự động lưu điểm cao nhất khi đã chấm xong toàn bộ câu hỏi của bộ đề
  useEffect(() => {
    if (questions.length > 0 && attemptedTotal === questions.length && onSaveScore) {
      onSaveScore(examSet.id, correctTotal, questions.length);
    }
  }, [attemptedTotal, correctTotal, questions.length, examSet.id, onSaveScore]);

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

  const handleStartMock = () => {
    setSelectedAnswers({});
    setCheckedMap({});
    setMockSubmitted(false);
    setFocusIndex(0);
    setSecondsLeft(examSet.durationSec || 900);
    setMockRunning(true);
  };

  const handleSubmitMock = () => {
    setMockSubmitted(true);
    setMockRunning(false);
    const allChecked = {};
    questions.forEach((q) => { allChecked[q.id] = true; });
    setCheckedMap(allChecked);
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setCheckedMap({});
    setMockRunning(false);
    setMockSubmitted(false);
    setFocusIndex(0);
    setSecondsLeft(examSet.durationSec || 900);
  };

  const formatClock = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const safeFocusIndex = Math.min(focusIndex, Math.max(0, questions.length - 1));
  const questionsToRender = focusView
    ? questions.slice(safeFocusIndex, safeFocusIndex + 1)
    : questions;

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
      {/* Thanh quay lại & Thông tin bộ đề */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBackToSets}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-xl transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Danh sách bộ đề</span>
          </button>

          <div className="flex items-center gap-2 flex-wrap">
            {examSet.refUrl && (
              <a
                href={examSet.refUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700"
              >
                <span>Đối chiếu đề gốc</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
            <button
              type="button"
              onClick={() => setFocusView((v) => !v)}
              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-semibold border transition ${
                focusView
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {focusView ? '1 câu / màn hình' : 'Xem toàn bộ đề'}
            </button>
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-900 text-white">
              {examSet.code}
            </span>
            {examSet.examCycle && (
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800">
                {examSet.examCycle}
              </span>
            )}
          </div>
          <h3 className="font-bold text-slate-900 text-sm sm:text-base mt-1.5">{examSet.title}</h3>
          <p className="text-xs text-slate-500 mt-0.5">{examSet.focus || examSet.sourceNote}</p>
        </div>

        {/* Điều khiển bấm giờ & Tiến độ */}
        <div className="pt-2 border-t border-slate-100 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-3">
              <span className="font-semibold text-slate-700">
                Đúng <strong className="text-emerald-600">{correctTotal}</strong> / {attemptedTotal} câu đã chấm (Tổng {questions.length} câu)
              </span>
              {mockRunning && (
                <span className="inline-flex items-center gap-1 font-bold px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-700">
                  <Clock className="w-3.5 h-3.5" />
                  {formatClock(secondsLeft)}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {!mockRunning ? (
                <button
                  type="button"
                  onClick={handleStartMock}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center gap-1"
                >
                  <Clock className="w-3.5 h-3.5" />
                  <span>Thi bấm giờ</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmitMock}
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                >
                  Nộp bài & Chấm điểm
                </button>
              )}
              <button
                type="button"
                onClick={handleReset}
                className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold inline-flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Làm lại</span>
              </button>
            </div>
          </div>

          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${barColors[accentColor] || barColors.indigo}`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Thông báo kết quả khi hoàn thành 100% */}
        {attemptedTotal === questions.length && questions.length > 0 && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-bold">
              <Award className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                Hoàn thành bộ đề: {correctTotal}/{questions.length} câu đúng ({Math.round((correctTotal / questions.length) * 100)}%)
              </span>
            </span>
            <span className="text-[11px] font-semibold text-emerald-700">Đã lưu điểm cao nhất</span>
          </div>
        )}
      </div>

      {/* Câu hỏi */}
      {questionsToRender.map((q) => {
        const realIndex = questions.findIndex((item) => item.id === q.id);
        const chosen = selectedAnswers[q.id] || [];
        const isChecked = !!checkedMap[q.id];
        const isRight = isChecked && isQuestionCorrect(q);

        return (
          <div
            key={q.id}
            className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/90 shadow-xs space-y-4"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-slate-900 text-white">
                  Câu {realIndex + 1} / {questions.length}
                </span>
                <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                  {q.subject}
                </span>
                <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                  q.selectCount === 2 ? 'bg-rose-50 text-rose-700' : 'bg-emerald-50 text-emerald-700'
                }`}>
                  Chọn {q.selectCount} đáp án
                </span>
                {q.type === 'case_study' && (
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800">
                    事例・読解
                  </span>
                )}
                {q.refCode && (
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                    Đối chiếu: {q.refCode}
                  </span>
                )}
              </div>
            </div>

            <TranslatableText
              text={q.questionJa}
              t={t}
              defaultTarget="vi"
              className="text-[15px] font-semibold text-slate-900 leading-relaxed whitespace-pre-line"
            />

            <div className="space-y-2.5 pt-1">
              {q.optionsJa.map((opt, idx) => {
                const picked = chosen.includes(idx);
                const isAnswer = q.correctIndices.includes(idx);

                let optionStyle = 'border-slate-200 hover:border-slate-400 bg-white';
                if (isChecked) {
                  if (isAnswer) {
                    optionStyle = 'border-emerald-500 bg-emerald-50/75 text-emerald-950';
                  } else if (picked && !isAnswer) {
                    optionStyle = 'border-rose-500 bg-rose-50/75 text-rose-950';
                  }
                } else if (picked) {
                  optionStyle = 'border-slate-900 bg-slate-50 text-slate-900 ring-1 ring-slate-900';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => toggleOption(q, idx)}
                    className={`w-full text-left p-3.5 rounded-xl border text-sm transition flex items-start gap-3 ${optionStyle}`}
                  >
                    <span className={`shrink-0 w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${
                      picked ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {idx + 1}
                    </span>
                    <span className="flex-1 leading-relaxed">{opt}</span>
                    {isChecked && isAnswer && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />}
                    {isChecked && picked && !isAnswer && <X className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />}
                  </button>
                );
              })}
            </div>

            {!mockRunning && !isChecked && (
              <div className="flex items-center justify-between pt-2">
                <span className="text-xs text-slate-500">
                  Đã chọn {chosen.length}/{q.selectCount} đáp án
                </span>
                <button
                  type="button"
                  disabled={chosen.length !== q.selectCount}
                  onClick={() => setCheckedMap({ ...checkedMap, [q.id]: true })}
                  className={`px-5 py-2 rounded-xl disabled:bg-slate-200 disabled:text-slate-400 text-white text-xs sm:text-sm font-bold transition ${
                    btnColors[accentColor] || btnColors.indigo
                  }`}
                >
                  Kiểm tra đáp án
                </button>
              </div>
            )}

            {isChecked && (() => {
              const correctNums = q.correctIndices.map((i) => `(${i + 1})`).join(', ');
              const chosenNums = chosen.length > 0 ? chosen.map((i) => `(${i + 1})`).join(', ') : 'Chưa chọn';
              const chosenSummary = chosen.map((i) => q.optionsJa[i]).filter(Boolean).join(' / ');
              const correctSummary = q.correctIndices.map((i) => q.optionsJa[i]).filter(Boolean).join(' / ');
              return (
                <div className={`p-4 rounded-xl border space-y-2.5 text-xs sm:text-sm ${
                  isRight ? 'bg-emerald-50/60 border-emerald-200' : 'bg-rose-50/60 border-rose-200'
                }`}>
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className={`font-bold flex items-center gap-1.5 ${
                      isRight ? 'text-emerald-800' : 'text-rose-800'
                    }`}>
                      {isRight ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                      {isRight
                        ? `Chính xác! (Đáp án ${correctNums})`
                        : `Chưa đúng — Bạn chọn ${chosenNums} • Đáp án đúng: ${correctNums}`}
                    </span>
                    <button
                      type="button"
                      onClick={() => onAskAiExplain(q.questionJa)}
                      className="inline-flex items-center gap-1 text-[11px] font-bold px-3 py-1.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800"
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>Tra từ/ngữ pháp với Gia sư Ngọc Lâm</span>
                    </button>
                  </div>

                  {!isRight && (
                    <div className="p-3 rounded-xl bg-rose-100/75 border border-rose-200 text-rose-950 text-xs leading-relaxed">
                      <p className="font-extrabold mb-0.5">❌ Vì sao chưa đúng:</p>
                      <p>
                        {chosenSummary
                          ? `Lựa chọn ${chosenNums} (“${chosenSummary}”) chưa đúng với ngữ cảnh, ngữ pháp hoặc kiến thức chuẩn của câu hỏi. Đáp án chính xác phải là ${correctNums} (“${correctSummary}”).`
                          : `Bạn chưa chọn đủ ${q.selectCount} đáp án đúng. Đáp án chính xác là ${correctNums} (“${correctSummary}”).`}
                      </p>
                    </div>
                  )}

                  <div className="p-3 rounded-xl bg-white/85 border border-slate-200/80 space-y-1.5">
                    <p className="text-slate-800 leading-relaxed">
                      <strong className="text-indigo-800">💡 Giải thích (VI):</strong> {q.explanationVi}
                    </p>
                    {q.explanationJa && (
                      <p className="text-slate-600 text-xs leading-relaxed">
                        <strong>📘 解説 (JP):</strong> {q.explanationJa}
                      </p>
                    )}
                  </div>
                </div>
              );
            })()}

            {/* Thanh chuyển câu Trước / Sau */}
            {focusView && questions.length > 1 && (
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  type="button"
                  disabled={safeFocusIndex === 0}
                  onClick={() => setFocusIndex((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-700 text-xs font-semibold"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Câu trước</span>
                </button>

                <div className="flex items-center gap-1.5 flex-wrap justify-center">
                  {questions.map((fq, idx) => (
                    <button
                      key={fq.id}
                      type="button"
                      onClick={() => setFocusIndex(idx)}
                      aria-label={`Câu ${idx + 1}`}
                      className={`w-2.5 h-2.5 rounded-full transition ${
                        idx === safeFocusIndex
                          ? 'bg-slate-900 scale-125'
                          : checkedMap[fq.id]
                            ? isQuestionCorrect(fq)
                              ? 'bg-emerald-500'
                              : 'bg-rose-400'
                            : 'bg-slate-200 hover:bg-slate-300'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  disabled={safeFocusIndex >= questions.length - 1}
                  onClick={() => setFocusIndex((i) => Math.min(questions.length - 1, i + 1))}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-white text-xs font-semibold"
                >
                  <span>Câu tiếp</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
