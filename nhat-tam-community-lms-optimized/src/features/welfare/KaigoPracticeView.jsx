import React, { useState, useMemo } from 'react';
import {
  HeartHandshake, ArrowLeft, Award,
  ChevronRight, CheckCircle2, Play, X
} from 'lucide-react';
import { getKaigoExamSets } from '../../data/kaigoExamBank';
import { KAIGO_KNOWLEDGE } from '../../data/welfareData';
import { ExamRunner } from './ExamRunner';
import { RubyText, RubyToggleControl, useRubyEnabled } from '../../components/RubyText';

export function KaigoPracticeView({
  t,
  currentUser = null,
  showToast,
  examScores = {},
  onSaveScore,
  onBackToHub,
  onAskAiExplain,
  onOpenReport
}) {
  const [viewMode, setViewMode] = useState('sets');
  const [showRuby, setShowRuby] = useRubyEnabled(true);
  const [activeSetId, setActiveSetId] = useState(null);
  const [pendingStartSet, setPendingStartSet] = useState(null);

  const sets = useMemo(() => getKaigoExamSets(), []);
  const activeSet = useMemo(
    () => sets.find((s) => s.id === activeSetId) || null,
    [sets, activeSetId]
  );

  const completedCount = sets.filter((s) => examScores[s.id]).length;

  if (activeSet) {
    return (
      <div className="max-w-3xl mx-auto">
        <ExamRunner
          t={t}
          currentUser={currentUser}
          showToast={showToast}
          examSet={activeSet}
          trackLabel="介護福祉士"
          accentColor="emerald"
          disableRandom
          rubyLevel="N3"
          onBackToSets={() => setActiveSetId(null)}
          onSaveScore={onSaveScore}
          onAskAiExplain={onAskAiExplain}
          onOpenReport={onOpenReport}
        />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      <section className="bg-gradient-to-br from-emerald-700 via-teal-800 to-slate-900 text-white rounded-2xl p-5 shadow-md space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBackToHub}
            className="inline-flex items-center gap-1.5 text-xs font-bold bg-white/15 hover:bg-white/25 px-3 py-1.5 rounded-xl transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Chọn kỳ thi khác</span>
          </button>
          <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white/15 text-emerald-100">
            13 lĩnh vực (科目別 1〜13)
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
            <HeartHandshake className="w-6 h-6 text-emerald-200" />
          </div>
          <h2 className="font-extrabold text-lg sm:text-xl">Luyện đề 介護福祉士</h2>
        </div>
      </section>

      <div className="bg-white rounded-2xl p-3 border border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setViewMode('sets')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
              viewMode === 'sets' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-600'
            }`}
          >
            13 Lĩnh vực (科目別 1〜13)
          </button>
          <button
            type="button"
            onClick={() => setViewMode('knowledge')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
              viewMode === 'knowledge' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-600'
            }`}
          >
            Ôn kiến thức cốt lõi ({KAIGO_KNOWLEDGE.length})
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <RubyToggleControl enabled={showRuby} onChange={setShowRuby} />
          <span className="text-xs font-semibold text-slate-500">
          Hoàn thành: <strong className="text-emerald-700">{completedCount}/{sets.length}</strong> bộ đề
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
                className="bg-white hover:border-emerald-400 hover:shadow-md border border-slate-200 rounded-2xl p-4 text-left transition flex flex-col justify-between gap-3 group"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-lg bg-emerald-50 text-emerald-700">
                      {s.questions.length} câu • {Math.max(1, Math.round((s.durationSec || 600) / 60))}p
                    </span>
                    {record && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>{record.best}/{record.total}</span>
                      </span>
                    )}
                  </div>
                  <h3 className="font-extrabold text-slate-900 text-sm group-hover:text-emerald-700 transition">
                    <RubyText text={s.title} level="N3" enabled={showRuby} />
                  </h3>
                  {s.subtitleVi && <p className="text-[11px] font-medium text-slate-500">{s.subtitleVi}</p>}
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-700">
                  <span>{record ? 'Luyện lại' : 'Bắt đầu'}</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="space-y-3">
          {KAIGO_KNOWLEDGE.map((item) => (
            <article key={item.id} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3">
              <div>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                  {item.subject}
                </span>
                <h3 className="font-bold text-slate-900 text-base mt-1.5 leading-[1.9]"><RubyText text={item.titleJa} level="N3" enabled={showRuby} /></h3>
                <p className="text-xs font-semibold text-emerald-700">{item.titleVi}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                {String(item.summaryJa || '').split('\n').filter(Boolean).map((line, idx) => (
                  <p key={idx} className="text-sm text-slate-800 leading-[2.15]">
                    <RubyText text={line} level="N3" enabled={showRuby} />
                  </p>
                ))}
              </div>
              <div className="space-y-1.5 text-xs sm:text-sm text-slate-700 bg-emerald-50/40 border border-emerald-100 rounded-xl p-3.5">
                <p className="font-extrabold text-emerald-800 text-xs uppercase tracking-wide">Tóm tắt trọng tâm</p>
                {String(item.summaryVi || '').split('\n').filter(Boolean).map((line, idx) => (
                  <p key={idx} className="leading-relaxed">{line}</p>
                ))}
              </div>
              <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                <Award className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span><strong>Điểm cần nhớ:</strong> {item.reviewCheck}</span>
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
          className="fixed inset-0 z-[100] bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-emerald-200 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <Play className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                    Xác nhận bắt đầu làm đề
                  </h4>
                  <p className="text-xs text-emerald-700 font-semibold">
                    介護福祉士 • {pendingStartSet.questions.length} câu • {Math.max(1, Math.round((pendingStartSet.durationSec || 600) / 60))} phút
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPendingStartSet(null)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700">
              <p className="font-bold text-slate-900"><RubyText text={pendingStartSet.title} level="N3" enabled={showRuby} /> ({pendingStartSet.questions.length} câu hỏi)</p>
              <p className="text-xs text-slate-600 mt-1">Dạng 1問1答 theo dữ liệu gốc 第36回・第37回・第38回 (20 giây/câu kiến thức, 35 giây/câu tình huống, kèm ふりがな N3+).</p>
            </div>

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setPendingStartSet(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={() => {
                  const chosenId = pendingStartSet.id;
                  setPendingStartSet(null);
                  setActiveSetId(chosenId);
                }}
                className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold transition"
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
