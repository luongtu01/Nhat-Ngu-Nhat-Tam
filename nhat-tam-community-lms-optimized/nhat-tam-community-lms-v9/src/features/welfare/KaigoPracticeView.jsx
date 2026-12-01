import React, { useState, useMemo } from 'react';
import {
  HeartHandshake, ArrowLeft, ExternalLink, Award,
  ChevronRight, CheckCircle2, Flag
} from 'lucide-react';
import { KAIGO_REF_URL, getKaigoExamSets } from '../../data/kaigoExamBank';
import { KAIGO_KNOWLEDGE } from '../../data/welfareData';
import { TranslatableText } from '../../components/TranslatableText';
import { ExamRunner } from './ExamRunner';

export function KaigoPracticeView({
  t,
  examScores,
  onSaveScore,
  onBackToHub,
  onAskAiExplain,
  onOpenReport
}) {
  const [viewMode, setViewMode] = useState('sets'); // 'sets' | 'knowledge'
  const [activeSetId, setActiveSetId] = useState(null);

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
          examSet={activeSet}
          trackLabel="Luyện đề 介護福祉士"
          accentColor="emerald"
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
      {/* Header giao diện riêng cho Luyện đề 介護福祉士 */}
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

          <a
            href={KAIGO_REF_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1.5 rounded-xl bg-white text-emerald-900 hover:bg-emerald-50 transition"
          >
            <span>Nguồn đối chiếu: kaigofukushi.kakomonn.com</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
            <HeartHandshake className="w-6 h-6 text-emerald-200" />
          </div>
          <div>
            <h2 className="font-extrabold text-lg sm:text-xl">Luyện đề 介護福祉士 (10 Bộ đề Quốc gia)</h2>
            <p className="text-xs sm:text-sm text-emerald-100 mt-0.5">
              Đối chiếu trực tiếp 10 kỳ thi gần nhất (第29回 〜 第38回) • Đủ 4 lĩnh vực, 医療的ケア & 総合問題.
            </p>
          </div>
        </div>
      </section>

      {/* Thanh chuyển đổi 10 Bộ đề / Sổ tay kiến thức */}
      <div className="bg-white rounded-2xl p-3 border border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setViewMode('sets')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
              viewMode === 'sets' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-600'
            }`}
          >
            10 Bộ đề đối chiếu (第38回〜第29回)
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

        <span className="text-xs font-semibold text-slate-500">
          Hoàn thành: <strong className="text-emerald-700">{completedCount}/10</strong> bộ đề
        </span>
      </div>

      {viewMode === 'sets' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {sets.map((s) => {
            const record = examScores[s.id];
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveSetId(s.id)}
                className="bg-white hover:border-emerald-400 hover:shadow-md border border-slate-200 rounded-2xl p-4 text-left transition flex flex-col justify-between gap-3 group"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-lg bg-emerald-50 text-emerald-700">
                      {s.examCycle}
                    </span>
                    {record ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>{record.best}/{record.total}</span>
                      </span>
                    ) : (
                      <span className="text-[11px] text-slate-400">{s.questions.length} câu</span>
                    )}
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm group-hover:text-emerald-700 transition">
                    {s.title}
                  </h3>
                  <p className="text-xs text-slate-500">{s.focus}</p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-700">
                  <span>{record ? 'Luyện lại bộ đề' : 'Bắt đầu làm đề'}</span>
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
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                    {item.subject}
                  </span>
                  <h3 className="font-bold text-slate-900 text-base mt-1.5">{item.titleJa}</h3>
                  <p className="text-xs font-semibold text-emerald-700">{item.titleVi}</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onOpenReport({
                      targetType: 'kaigo_knowledge',
                      targetId: item.id,
                      targetLabel: `Kiến thức 介護福祉士 — ${item.titleJa}`,
                      defaultCategory: 'app_bug'
                    })
                  }
                  className="text-slate-400 hover:text-rose-600 p-1"
                >
                  <Flag className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                <TranslatableText text={item.summaryJa} t={t} defaultTarget="vi" className="text-sm text-slate-800" />
              </div>
              <p className="text-xs sm:text-sm text-slate-700"><strong>Tóm tắt:</strong> {item.summaryVi}</p>
              <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                <Award className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span><strong>Điểm cần nhớ:</strong> {item.reviewCheck}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
