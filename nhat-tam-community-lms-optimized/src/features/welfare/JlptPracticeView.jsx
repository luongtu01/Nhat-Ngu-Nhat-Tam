import React, { useState, useMemo } from 'react';
import {
  BookOpen, ArrowLeft, Award, ChevronRight, CheckCircle2, X, Shuffle
} from 'lucide-react';
import {
  JLPT_LEVELS,
  JLPT_LEVEL_META,
  getJlptExamSets,
  createRandomizedExamSet
} from '../../data/jlptExamBank';
import { JLPT_KNOWLEDGE } from '../../data/welfareData';
import { ExamRunner } from './ExamRunner';

export function JlptPracticeView({
  t,
  examScores,
  onSaveScore,
  onBackToHub,
  onAskAiExplain,
  onOpenReport
}) {
  const [level, setLevel] = useState('N3');
  const [viewMode, setViewMode] = useState('sets'); // 'sets' | 'knowledge'
  const [pendingStartSet, setPendingStartSet] = useState(null);
  const [activeExamSet, setActiveExamSet] = useState(null);

  const sets = useMemo(() => getJlptExamSets(level), [level]);
  const levelMeta = JLPT_LEVEL_META[level] || JLPT_LEVEL_META.N3;
  const completedInLevel = sets.filter((s) => examScores[s.id]).length;

  const handleConfirmStartExam = () => {
    if (!pendingStartSet) return;
    // Xáo trộn ngẫu nhiên toàn bộ 20 câu hỏi & 4 đáp án ngay khi xác nhận bắt đầu lượt làm bài
    const randomizedSet = createRandomizedExamSet(pendingStartSet);
    setActiveExamSet(randomizedSet);
    setPendingStartSet(null);
  };

  const handleReshuffleCurrentExam = () => {
    setActiveExamSet((prev) => {
      if (!prev) return prev;
      const baseSet = sets.find((s) => s.id === prev.id) || prev;
      return createRandomizedExamSet(baseSet);
    });
  };

  if (activeExamSet) {
    return (
      <div className="max-w-3xl mx-auto">
        <ExamRunner
          t={t}
          examSet={activeExamSet}
          trackLabel={`Luyện đề JLPT ${level}`}
          accentColor="indigo"
          onBackToSets={() => setActiveExamSet(null)}
          onReshuffleAttempt={handleReshuffleCurrentExam}
          onSaveScore={onSaveScore}
          onAskAiExplain={onAskAiExplain}
          onOpenReport={onOpenReport}
        />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Header giao diện riêng cho Luyện đề JLPT */}
      <section className="bg-gradient-to-br from-indigo-700 via-indigo-800 to-slate-900 text-white rounded-2xl p-5 shadow-md space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBackToHub}
            className="inline-flex items-center gap-1.5 text-xs font-bold bg-white/15 hover:bg-white/25 px-3 py-1.5 rounded-xl transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Chọn kỳ thi khác</span>
          </button>
          <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white/15 text-indigo-100">
            100 bộ đề • 20 câu / đề (N5–N1)
          </span>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
            <BookOpen className="w-6 h-6 text-indigo-200" />
          </div>
          <div>
            <h2 className="font-extrabold text-lg sm:text-xl">Luyện đề JLPT (N5 – N1)</h2>
            <p className="text-xs sm:text-sm text-indigo-100 mt-0.5">
              {levelMeta.desc} • {levelMeta.passRule}
            </p>
          </div>
        </div>

        {/* Bộ chọn 5 cấp độ N5 / N4 / N3 / N2 / N1 */}
        <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
          {JLPT_LEVELS.map((lv) => {
            const active = lv === level;
            return (
              <button
                key={lv}
                type="button"
                onClick={() => {
                  setLevel(lv);
                  setActiveExamSet(null);
                  setPendingStartSet(null);
                }}
                className={`py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition ${
                  active
                    ? 'bg-white text-indigo-900 shadow'
                    : 'bg-white/10 text-indigo-100 hover:bg-white/20'
                }`}
              >
                {lv}
              </button>
            );
          })}
        </div>
      </section>

      {/* Thanh chuyển đổi 20 Bộ đề / Kiến thức trọng tâm */}
      <div className="bg-white rounded-2xl p-3 border border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setViewMode('sets')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
              viewMode === 'sets' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600'
            }`}
          >
            20 Bộ đề {level}
          </button>
          <button
            type="button"
            onClick={() => setViewMode('knowledge')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
              viewMode === 'knowledge' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600'
            }`}
          >
            Điểm ngữ pháp trọng tâm
          </button>
        </div>

        <span className="text-xs font-semibold text-slate-500">
          Đã hoàn thành: <strong className="text-indigo-700">{completedInLevel}/20</strong> bộ đề {level}
        </span>
      </div>

      {/* Danh sách 20 Bộ đề JLPT cho cấp độ đang chọn */}
      {viewMode === 'sets' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {sets.map((s) => {
            const record = examScores[s.id];
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setPendingStartSet(s)}
                className="bg-white hover:border-indigo-400 hover:shadow-md border border-slate-200 rounded-2xl p-4 text-left transition flex flex-col justify-between gap-3 group"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-lg bg-indigo-50 text-indigo-700">
                      {s.code}
                    </span>
                    {record ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>{record.best}/{record.total}</span>
                      </span>
                    ) : (
                      <span className="text-[11px] font-semibold text-slate-500">{s.questions.length} câu</span>
                    )}
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm group-hover:text-indigo-700 transition">
                    {s.title}
                  </h3>
                  <p className="text-xs text-slate-500">{s.focus}</p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-indigo-600">
                  <span>{record ? 'Luyện lại bộ đề' : 'Bắt đầu làm đề'}</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="space-y-3">
          {JLPT_KNOWLEDGE.map((item) => (
            <article key={item.id} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                    {item.subject}
                  </span>
                  <h3 className="font-bold text-slate-900 text-base mt-1.5">{item.titleJa}</h3>
                  <p className="text-xs font-semibold text-indigo-700">{item.titleVi}</p>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                <p className="text-sm text-slate-800 whitespace-pre-line leading-relaxed">{item.summaryJa}</p>
              </div>
              <p className="text-xs sm:text-sm text-slate-700"><strong>Tóm tắt:</strong> {item.summaryVi}</p>
              <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                <Award className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span><strong>Mẹo thi:</strong> {item.examTip}</span>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Hộp thoại xác nhận bắt đầu làm đề (xáo trộn ngẫu nhiên 20 câu cho mỗi lượt thi) */}
      {pendingStartSet && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Xác nhận bắt đầu làm đề"
          className="fixed inset-0 z-[95] bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-indigo-200 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                    Xác nhận bắt đầu làm đề
                  </h4>
                  <p className="text-xs font-semibold text-indigo-700">
                    {pendingStartSet.code} • {pendingStartSet.questions.length} câu hỏi
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPendingStartSet(null)}
                aria-label={t?.common?.close || 'Đóng'}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs sm:text-sm text-slate-700">
              <p className="font-bold text-slate-900">{pendingStartSet.title}</p>
              <p className="text-xs text-slate-600">{pendingStartSet.focus}</p>
              <p className="text-xs text-indigo-700 font-medium inline-flex items-center gap-1.5 pt-1">
                <Shuffle className="w-3.5 h-3.5 shrink-0" />
                <span>Thứ tự câu hỏi và 4 đáp án sẽ được xáo trộn ngẫu nhiên cho lượt làm bài này.</span>
              </p>
            </div>

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setPendingStartSet(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                {t?.common?.cancel || 'Hủy'}
              </button>
              <button
                type="button"
                onClick={handleConfirmStartExam}
                className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold transition shadow-sm"
              >
                Bắt đầu làm đề
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
