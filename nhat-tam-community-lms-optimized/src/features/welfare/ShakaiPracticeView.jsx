import React, { useState, useMemo } from 'react';
import {
  GraduationCap, ArrowLeft, Award,
  ChevronRight, CheckCircle2, Play, X, Clock, Layers
} from 'lucide-react';
import { getShakaiExamSets } from '../../data/shakaiExamBank';
import { SHAKAI_KNOWLEDGE } from '../../data/welfareData';
import { ExamRunner } from './ExamRunner';
import { RubyText, RubyToggleControl, useRubyEnabled } from '../../components/RubyText';

export function ShakaiPracticeView({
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
  const [activeSet, setActiveSet] = useState(null);
  const [expandedParentSetId, setExpandedParentSetId] = useState(null);
  const [pendingStartSet, setPendingStartSet] = useState(null);
  const [subjectFilter, setSubjectFilter] = useState('all');

  const sets = useMemo(() => getShakaiExamSets(), []);
  const expandedParentSet = useMemo(
    () => sets.find((s) => s.id === expandedParentSetId) || null,
    [sets, expandedParentSetId]
  );

  const isSubjectCompleted = (s) => {
    if (examScores[s.id]) return true;
    if (Array.isArray(s.subSets) && s.subSets.length > 0) {
      return s.subSets.every((sub) => Boolean(examScores[sub.id]));
    }
    return false;
  };

  const activeSets = useMemo(() => sets.filter((s) => !s.comingSoon), [sets]);
  const commonSets = useMemo(() => sets.filter((s) => s.section === 'common'), [sets]);
  const specializedSets = useMemo(() => sets.filter((s) => s.section === 'specialized'), [sets]);
  const completedCount = activeSets.filter(isSubjectCompleted).length;

  if (activeSet) {
    return (
      <div className="max-w-3xl mx-auto">
        <ExamRunner
          t={t}
          currentUser={currentUser}
          showToast={showToast}
          examSet={activeSet}
          trackLabel="社会福祉士"
          accentColor="rose"
          disableRandom
          rubyLevel="N2"
          onBackToSets={() => setActiveSet(null)}
          onSaveScore={onSaveScore}
          onAskAiExplain={onAskAiExplain}
          onOpenReport={onOpenReport}
        />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      <section className="bg-gradient-to-br from-rose-700 via-red-800 to-slate-900 text-white rounded-2xl p-5 shadow-md space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              if (expandedParentSet) {
                setExpandedParentSetId(null);
              } else {
                onBackToHub();
              }
            }}
            className="inline-flex items-center gap-1.5 text-xs font-bold bg-white/15 hover:bg-white/25 px-3 py-1.5 rounded-xl transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{expandedParentSet ? 'Quay lại 17 lĩnh vực' : 'Chọn kỳ thi khác'}</span>
          </button>
          <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white/15 text-rose-100">
            {expandedParentSet ? `${expandedParentSet.subSets?.length || 0} chương • ${expandedParentSet.questions.length} câu` : '17 lĩnh vực (共通12・専門5)'}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
            <GraduationCap className="w-6 h-6 text-rose-200" />
          </div>
          <div>
            <h2 className="font-extrabold text-lg sm:text-xl">
              {expandedParentSet ? (
                <RubyText text={expandedParentSet.title} level="N2" enabled={showRuby} />
              ) : (
                'Luyện đề 社会福祉士'
              )}
            </h2>
            {expandedParentSet?.subtitleVi && (
              <p className="text-xs text-rose-100/90 mt-0.5">{expandedParentSet.subtitleVi}</p>
            )}
          </div>
        </div>
      </section>

      {!expandedParentSet && (
        <div className="bg-white rounded-2xl p-3 border border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setViewMode('sets')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                viewMode === 'sets' ? 'bg-white text-rose-700 shadow-xs' : 'text-slate-600'
              }`}
            >
              17 Lĩnh vực (共通12・専門5)
            </button>
            <button
              type="button"
              onClick={() => setViewMode('knowledge')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                viewMode === 'knowledge' ? 'bg-white text-rose-700 shadow-xs' : 'text-slate-600'
              }`}
            >
              Kiến thức trọng tâm ({SHAKAI_KNOWLEDGE.length})
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <RubyToggleControl enabled={showRuby} onChange={setShowRuby} />
            <span className="text-xs font-semibold text-slate-500">
              Hoàn thành: <strong className="text-rose-700">{completedCount}/{activeSets.length}</strong> môn
            </span>
          </div>
        </div>
      )}

      {expandedParentSet ? (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-3 border border-slate-200 flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold text-rose-800">
              <Layers className="w-4 h-4 text-rose-600" />
              <span>Chọn bộ đề theo từng chương hoặc làm tổng hợp toàn môn</span>
            </div>
            <RubyToggleControl enabled={showRuby} onChange={setShowRuby} />
          </div>

          {/* 4 bộ đề nhỏ theo Chương I, II, III, IV */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {(expandedParentSet.subSets || []).map((sub) => {
              const rec = examScores[sub.id];
              const mins = Math.max(1, Math.round((sub.durationSec || 600) / 60));
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => setPendingStartSet(sub)}
                  className="min-h-[172px] bg-white hover:border-rose-400 hover:shadow-md border border-slate-200 rounded-2xl p-4 text-left transition flex flex-col gap-3 group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-lg bg-rose-50 text-rose-700">
                          {sub.questions.length} câu
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-lg bg-slate-100 text-slate-600">
                          <Clock className="w-3 h-3" />
                          <span>{mins} phút</span>
                        </span>
                      </div>
                      {rec && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>{rec.best}/{rec.total}</span>
                        </span>
                      )}
                    </div>
                    <h3 className="font-extrabold text-slate-900 text-sm group-hover:text-rose-700 transition leading-[1.85]">
                      <RubyText text={sub.title} level="N2" enabled={showRuby} />
                    </h3>
                    {sub.subtitleVi && <p className="text-xs font-medium text-slate-500">{sub.subtitleVi}</p>}
                  </div>

                  <div className="mt-auto pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-rose-700">
                    <span>{rec ? 'Luyện lại chương này' : 'Bắt đầu chương này'}</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Bộ đề tổng hợp toàn môn (100 câu) */}
          {(() => {
            const fullRec = examScores[expandedParentSet.id];
            const fullMins = Math.max(1, Math.round((expandedParentSet.durationSec || 1980) / 60));
            return (
              <button
                type="button"
                onClick={() => setPendingStartSet(expandedParentSet)}
                className="w-full bg-gradient-to-r from-rose-50 via-white to-amber-50/60 hover:border-rose-400 hover:shadow-md border-2 border-rose-200 rounded-2xl p-4 sm:p-5 text-left transition flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-lg bg-rose-600 text-white">
                      Tổng hợp • {expandedParentSet.questions.length} câu
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-lg bg-white border border-slate-200 text-slate-700">
                      <Clock className="w-3 h-3 text-rose-600" />
                      <span>{fullMins} phút</span>
                    </span>
                    {fullRec && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>{fullRec.best}/{fullRec.total}</span>
                      </span>
                    )}
                  </div>
                  <h3 className="font-extrabold text-slate-900 text-sm sm:text-base group-hover:text-rose-700 transition">
                    Làm toàn bộ <RubyText text={expandedParentSet.title} level="N2" enabled={showRuby} /> ({expandedParentSet.subSets?.length || 0} chương)
                  </h3>
                  <p className="text-xs text-slate-600">
                    Ôn tập liền mạch tất cả {expandedParentSet.questions.length} câu 1問1答 xuyên suốt toàn bộ {expandedParentSet.subSets?.length || 0} chương.
                  </p>
                </div>
                <div className="shrink-0 inline-flex items-center gap-1 text-xs font-extrabold text-rose-700">
                  <span>{fullRec ? 'Luyện lại' : 'Bắt đầu'}</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            );
          })()}
        </div>
      ) : viewMode === 'sets' ? (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: `Tất cả (${sets.length})` },
              { id: 'common', label: `共通科目 (${commonSets.length})` },
              { id: 'specialized', label: `専門科目 (${specializedSets.length})` }
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setSubjectFilter(f.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition ${
                  subjectFilter === f.id
                    ? 'bg-rose-600 text-white border-rose-600 shadow-2xs'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-rose-300'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {[
            {
              key: 'common',
              titleJa: '共通科目',
              titleVi: 'Môn chung (12 môn • 共通 01〜12)',
              badgeCls: 'bg-rose-600 text-white',
              items: commonSets
            },
            {
              key: 'specialized',
              titleJa: '専門科目',
              titleVi: 'Môn chuyên ngành (5 môn • 専門 01〜05)',
              badgeCls: 'bg-indigo-600 text-white',
              items: specializedSets
            }
          ]
            .filter((grp) => subjectFilter === 'all' || subjectFilter === grp.key)
            .map((grp) => (
              <div key={grp.key} className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-black px-2.5 py-1 rounded-lg ${grp.badgeCls}`}>
                      {grp.titleJa}
                    </span>
                    <span className="text-xs font-bold text-slate-600">{grp.titleVi}</span>
                  </div>
                  <span className="text-[11px] font-bold text-slate-500">
                    {grp.items.reduce((sum, s) => sum + (s.questions?.length || 0), 0)} câu
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {grp.items.map((s) => {
                    const hasSubSets = Array.isArray(s.subSets) && s.subSets.length > 0;
                    const record = examScores[s.id] || null;
                    const doneSubCount = hasSubSets ? s.subSets.filter((sub) => examScores[sub.id]).length : 0;
                    const mins = Math.max(1, Math.round((s.durationSec || 600) / 60));

                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          if (hasSubSets) {
                            setExpandedParentSetId(s.id);
                          } else {
                            setPendingStartSet(s);
                          }
                        }}
                        className="min-h-[172px] bg-white hover:border-rose-400 hover:shadow-md border border-slate-200 rounded-2xl p-4 text-left transition flex flex-col gap-3 group"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-1.5 flex-wrap">
                            <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-lg bg-rose-50 text-rose-700">
                              {s.questions.length} câu • {mins}p
                            </span>
                            {record ? (
                              <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                                <CheckCircle2 className="w-3 h-3" />
                                <span>{record.best}/{record.total}</span>
                              </span>
                            ) : hasSubSets && doneSubCount > 0 ? (
                              <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                                <span>{doneSubCount}/{s.subSets.length} chương</span>
                              </span>
                            ) : null}
                          </div>
                          <h3 className="font-extrabold text-slate-900 text-sm group-hover:text-rose-700 transition leading-[1.85]">
                            <RubyText text={s.title} level="N2" enabled={showRuby} />
                          </h3>
                          {s.subtitleVi && <p className="text-[11px] font-medium text-slate-500">{s.subtitleVi}</p>}
                        </div>

                        <div className="mt-auto pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-rose-700">
                          <span>{hasSubSets ? `Chọn chương (${s.subSets.length})` : record ? 'Luyện lại' : 'Bắt đầu'}</span>
                          <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
        </div>
      ) : (
        <div className="space-y-3">
          <div className="p-3.5 rounded-2xl bg-amber-50/90 border border-amber-200 text-xs text-amber-950 font-semibold">
            📚 Đã hoàn thiện trọn bộ <strong>17 môn (共通科目 12 môn • 専門科目 5 môn • 1.106 câu 1問1答)</strong> theo đúng mục lục 『社会福祉士の合格教科書 2027』.
          </div>
          {SHAKAI_KNOWLEDGE.map((item) => {
            const jaLines = String(item.summaryJa || '').split('\n').map((l) => l.trim()).filter(Boolean);
            const viLines = String(item.summaryVi || '').split('\n').map((l) => l.trim()).filter(Boolean);
            return (
              <article key={item.id} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3.5">
                <div>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700">
                    <RubyText text={item.subject} level="N2" enabled={showRuby} />
                  </span>
                  <h3 className="font-bold text-slate-900 text-base mt-1.5 leading-[1.9]">
                    <RubyText text={item.titleJa} level="N2" enabled={showRuby} />
                  </h3>
                  <p className="text-xs font-semibold text-rose-700">{item.titleVi}</p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                  {jaLines.map((line, idx) => (
                    <p key={idx} className="text-sm text-slate-800 leading-[2.15] pl-1">
                      <RubyText text={line} level="N2" enabled={showRuby} />
                    </p>
                  ))}
                </div>
                <div className="space-y-1.5 text-xs sm:text-sm text-slate-700 bg-rose-50/40 border border-rose-100 rounded-xl p-3.5">
                  <p className="font-extrabold text-rose-800 text-xs uppercase tracking-wide">Tóm tắt trọng tâm</p>
                  {viLines.map((line, idx) => (
                    <p key={idx} className="leading-relaxed">{line}</p>
                  ))}
                </div>
                <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                  <Award className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span><strong>Điểm hay bẫy:</strong> {item.examTip}</span>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {pendingStartSet && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Xác nhận bắt đầu làm đề"
          className="fixed inset-0 z-[100] bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-rose-200 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
                  <Play className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                    Xác nhận bắt đầu làm đề
                  </h4>
                  <p className="text-xs text-rose-700 font-semibold">
                    社会福祉士 • {pendingStartSet.questions.length} câu • {Math.max(1, Math.round((pendingStartSet.durationSec || 600) / 60))} phút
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
              <p className="font-bold text-slate-900">
                <RubyText text={pendingStartSet.title} level="N2" enabled={showRuby} /> ({pendingStartSet.questions.length} câu hỏi)
              </p>
              <p className="text-xs text-slate-600 mt-1">
                {`Dạng 1問1答 ⭕️ / ❌ theo giáo trình 『社会福祉士の合格教科書 2027』${pendingStartSet.textbookPage ? ` (${pendingStartSet.textbookPage})` : ''}, 20 giây/câu.`}
              </p>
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
                  const chosen = pendingStartSet;
                  setPendingStartSet(null);
                  setActiveSet(chosen);
                }}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-extrabold transition"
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
