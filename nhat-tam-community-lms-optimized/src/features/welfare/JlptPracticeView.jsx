import React, { useState, useMemo } from 'react';
import {
  BookOpen, ArrowLeft, Award, ChevronRight, CheckCircle2, X, Clock
} from 'lucide-react';
import {
  JLPT_LEVELS,
  getJlptExamSets
} from '../../data/jlptExamBank';
import { JLPT_KNOWLEDGE } from '../../data/welfareData';
import { ExamRunner } from './ExamRunner';
import { RubyText, RubyToggleControl, useRubyEnabled } from '../../components/RubyText';

export function JlptPracticeView({
  t,
  currentUser = null,
  showToast,
  examScores = {},
  onSaveScore,
  onBackToHub,
  onAskAiExplain,
  onOpenReport
}) {
  const [level, setLevel] = useState('N3');
  const [showRuby, setShowRuby] = useRubyEnabled(true);
  const [viewMode, setViewMode] = useState('sets');
  const [pendingStartSet, setPendingStartSet] = useState(null);
  const [activeExamSet, setActiveExamSet] = useState(null);

  const sets = useMemo(() => getJlptExamSets(level), [level]);
  const completedInLevel = sets.filter((s) => examScores[s.id]).length;

  const handleConfirmStartExam = () => {
    if (!pendingStartSet) return;
    setActiveExamSet({
      ...pendingStartSet,
      attemptKey: `${pendingStartSet.id}_${Date.now()}`
    });
    setPendingStartSet(null);
  };

  if (activeExamSet) {
    return (
      <div className="max-w-3xl mx-auto">
        <ExamRunner
          t={t}
          currentUser={currentUser}
          showToast={showToast}
          examSet={activeExamSet}
          trackLabel={`JLPT ${level}`}
          accentColor="indigo"
          rubyLevel="N4"
          disableRandom
          onBackToSets={() => setActiveExamSet(null)}
          onReshuffleAttempt={null}
          onSaveScore={onSaveScore}
          onAskAiExplain={onAskAiExplain}
          onOpenReport={onOpenReport}
        />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-5">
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
            {sets.length} bộ đề / cấp độ
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
            <BookOpen className="w-6 h-6 text-indigo-200" />
          </div>
          <h2 className="font-extrabold text-lg sm:text-xl">Luyện đề JLPT (N5 – N1)</h2>
        </div>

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

      <div className="bg-white rounded-2xl p-3 border border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setViewMode('sets')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
              viewMode === 'sets' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600'
            }`}
          >
            {sets.length} Bộ đề {level}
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

        <div className="flex flex-wrap items-center gap-2">
          <RubyToggleControl enabled={showRuby} onChange={setShowRuby} />
          <span className="text-xs font-semibold text-slate-500">
          Đã hoàn thành: <strong className="text-indigo-700">{completedInLevel}/{sets.length}</strong> bộ đề {level}
        </span>
        </div>
      </div>

      {viewMode === 'sets' ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {sets.map((s) => {
            const record = examScores[s.id];
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setPendingStartSet(s)}
                className="bg-white hover:border-indigo-400 hover:shadow-md border border-slate-200 rounded-2xl p-4 text-left transition flex flex-col justify-between gap-3 group"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-lg bg-indigo-50 text-indigo-700">
                      {level}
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
                  <h3 className="font-extrabold text-slate-900 text-sm sm:text-base group-hover:text-indigo-700 transition">
                    {s.title}
                  </h3>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-indigo-600">
                  <span>{record ? 'Luyện lại' : 'Bắt đầu'}</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="space-y-3">
          {JLPT_KNOWLEDGE.filter((item) => item.level === level).map((item) => (
            <article key={item.id} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3">
              <div>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                  {item.subject}
                </span>
                <h3 className="font-bold text-slate-900 text-base mt-1.5 leading-[1.9]"><RubyText text={item.titleJa} level="N4" enabled={showRuby} /></h3>
                <p className="text-xs font-semibold text-indigo-700">{item.titleVi}</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                <p className="text-sm text-slate-800 whitespace-pre-line leading-[2.1]"><RubyText text={item.summaryJa} level="N4" enabled={showRuby} /></p>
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
                    JLPT {level} • {pendingStartSet.title} • {pendingStartSet.questions.length} câu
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
              <p className="text-xs text-indigo-700 font-medium inline-flex items-center gap-1.5 pt-0.5">
                <Clock className="w-3.5 h-3.5 shrink-0" />
                <span>Thời gian thi bấm giờ: {Math.round((pendingStartSet.durationSec || 1800) / 60)} phút.</span>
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
                className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold transition"
              >
                Xác nhận bắt đầu
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
