import React, { useState, useEffect, useMemo, lazy, Suspense } from 'react';
import {
  BookOpen, HeartHandshake, GraduationCap, ChevronRight,
  Loader2, ArrowLeft, BookmarkCheck, Trash2, Shuffle, X
} from 'lucide-react';
import { RubyText, RubyToggleControl, useRubyEnabled } from '../components/RubyText';
import { ExamRunner } from './welfare/ExamRunner';
import { clearMistakeQuestions, subscribeMistakeQuestions } from '../lib/mistakeReviewStore';
import { parseAppUrl, syncBrowserUrl } from '../lib/appRouter';
import { SHAKAI_EXAM_SETS } from '../data/shakaiExamBank';
import { KAIGO_EXAM_SETS } from '../data/kaigoExamBank';

const JlptPracticeView = lazy(() =>
  import('./welfare/JlptPracticeView').then((m) => ({ default: m.JlptPracticeView }))
);
const KaigoPracticeView = lazy(() =>
  import('./welfare/KaigoPracticeView').then((m) => ({ default: m.KaigoPracticeView }))
);
const ShakaiPracticeView = lazy(() =>
  import('./welfare/ShakaiPracticeView').then((m) => ({ default: m.ShakaiPracticeView }))
);

function ViewLoader() {
  return (
    <div className="py-16 flex flex-col items-center justify-center gap-2 text-xs text-slate-500">
      <Loader2 className="w-6 h-6 text-rose-600 animate-spin" />
      <span>Đang mở giao diện luyện đề...</span>
    </div>
  );
}

export function WelfareTab({
  t,
  selectedTrack,
  onSelectTrack,
  examScores,
  onSaveScore,
  onAskAiExplain,
  onOpenReport,
  vaultFiles = [],
  users = [],
  currentUser,
  quizProgressByUser = {},
  onCommitQuizResult,
  onViewProfile,
  showToast
}) {
  const initialWelfareRoute = useMemo(() => parseAppUrl(), []);
  const [mistakeList, setMistakeList] = useState([]);
  const [mistakeFilterTrack, setMistakeFilterTrack] = useState('all');
  const [showRuby, setShowRuby] = useRubyEnabled(true);
  const [activeMistakeExamSet, setActiveMistakeExamSet] = useState(null);
  const [confirmClearMistakes, setConfirmClearMistakes] = useState(false);

  useEffect(() => subscribeMistakeQuestions(setMistakeList), []);

  useEffect(() => {
    if (!selectedTrack && initialWelfareRoute.welfareTrack && onSelectTrack) {
      onSelectTrack(initialWelfareRoute.welfareTrack);
    }
  }, [initialWelfareRoute.welfareTrack, onSelectTrack, selectedTrack]);

  useEffect(() => {
    if (selectedTrack === 'jlpt') {
      syncBrowserUrl('/luyende/jlpt');
    } else if (selectedTrack === 'kaigo_fukushishi') {
      syncBrowserUrl('/luyende/kaigo');
    } else if (selectedTrack === 'shakai_fukushishi') {
      syncBrowserUrl('/luyende/shakai');
    } else if (selectedTrack === 'mistake_notebook') {
      syncBrowserUrl('/luyende/so-tay-cau-sai');
    } else {
      syncBrowserUrl('/luyende');
    }
  }, [selectedTrack]);

  if (selectedTrack === 'jlpt') {
    return (
      <Suspense fallback={<ViewLoader />}>
        <JlptPracticeView
          t={t}
          currentUser={currentUser}
          showToast={showToast}
          examScores={examScores}
          onSaveScore={onSaveScore}
          onBackToHub={() => onSelectTrack(null)}
          onAskAiExplain={onAskAiExplain}
          onOpenReport={onOpenReport}
        />
      </Suspense>
    );
  }

  if (selectedTrack === 'kaigo_fukushishi') {
    return (
      <Suspense fallback={<ViewLoader />}>
        <KaigoPracticeView
          t={t}
          currentUser={currentUser}
          showToast={showToast}
          examScores={examScores}
          onSaveScore={onSaveScore}
          onBackToHub={() => onSelectTrack(null)}
          onAskAiExplain={onAskAiExplain}
          onOpenReport={onOpenReport}
        />
      </Suspense>
    );
  }

  if (selectedTrack === 'shakai_fukushishi') {
    return (
      <Suspense fallback={<ViewLoader />}>
        <ShakaiPracticeView
          t={t}
          currentUser={currentUser}
          showToast={showToast}
          examScores={examScores}
          onSaveScore={onSaveScore}
          onBackToHub={() => onSelectTrack(null)}
          onAskAiExplain={onAskAiExplain}
          onOpenReport={onOpenReport}
        />
      </Suspense>
    );
  }


  if (selectedTrack === 'mistake_notebook') {
    const filteredMistakes =
      mistakeFilterTrack === 'all'
        ? mistakeList
        : mistakeList.filter((m) => m.track === mistakeFilterTrack);

    const startMistakePractice = () => {
      if (filteredMistakes.length === 0) return;
      const copy = [...filteredMistakes];
      for (let i = copy.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      setActiveMistakeExamSet({
        id: `mistake_review_${mistakeFilterTrack}`,
        attemptKey: `mistake_${Date.now()}`,
        code: 'Sổ tay câu sai',
        title:
          mistakeFilterTrack === 'jlpt'
            ? 'Ôn tập câu làm sai — JLPT (N5–N1)'
            : mistakeFilterTrack === 'kaigo_fukushishi'
              ? 'Ôn tập câu làm sai — 介護福祉士'
              : mistakeFilterTrack === 'shakai_fukushishi'
                ? 'Ôn tập câu làm sai — 社会福祉士'
                : 'Ôn tập tất cả câu làm sai',
        focus: 'Trả lời đúng để tự động gỡ câu khỏi Sổ tay câu làm sai',
        durationSec: Math.max(600, copy.length * 90),
        questions: copy
      });
    };

    if (activeMistakeExamSet) {
      return (
        <div className="max-w-3xl mx-auto">
          <ExamRunner
            t={t}
            currentUser={currentUser}
            showToast={showToast}
            examSet={activeMistakeExamSet}
            trackLabel="📕 Sổ tay câu làm sai"
            accentColor="rose"
            isMistakeReviewMode
            onBackToSets={() => setActiveMistakeExamSet(null)}
            onReshuffleAttempt={startMistakePractice}
            onSaveScore={null}
          />
        </div>
      );
    }

    const jlptErrCnt = mistakeList.filter((m) => m.track === 'jlpt').length;
    const kaigoErrCnt = mistakeList.filter((m) => m.track === 'kaigo_fukushishi').length;
    const shakaiErrCnt = mistakeList.filter((m) => m.track === 'shakai_fukushishi').length;

    return (
      <div className="max-w-4xl mx-auto space-y-4">
        <div className="bg-gradient-to-r from-rose-700 via-rose-800 to-slate-900 text-white rounded-3xl p-5 shadow-md space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => onSelectTrack(null)}
              className="inline-flex items-center gap-1.5 text-xs font-bold bg-white/15 hover:bg-white/25 px-3 py-1.5 rounded-xl transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Chọn kỳ thi khác</span>
            </button>
            <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-white/15">
              {mistakeList.length} câu cần ôn lại
            </span>
          </div>

          <div className="flex items-start gap-3">
            <span className="text-3xl leading-none shrink-0" aria-hidden="true">📕</span>
            <div>
              <h2 className="font-extrabold text-lg sm:text-xl">
                Sổ tay ôn tập câu làm sai
              </h2>
              <p className="text-xs sm:text-sm text-rose-100 mt-0.5 leading-relaxed">
                Tự động lưu lại các câu bạn trả lời sai từ JLPT, 介護福祉士 và 社会福祉士 để luyện riêng trước ngày thi. Khi làm đúng lại, câu sẽ tự động được gỡ khỏi sổ tay.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-3.5 border border-slate-200 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
            {[
              { id: 'all', label: `Tất cả (${mistakeList.length})` },
              { id: 'jlpt', label: `JLPT (${jlptErrCnt})` },
              { id: 'kaigo_fukushishi', label: `介護福祉士 (${kaigoErrCnt})` },
              { id: 'shakai_fukushishi', label: `社会福祉士 (${shakaiErrCnt})` }
            ].map((tabItem) => (
              <button
                key={tabItem.id}
                type="button"
                onClick={() => setMistakeFilterTrack(tabItem.id)}
                className={`px-3 py-1.5 rounded-xl border transition ${
                  mistakeFilterTrack === tabItem.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {tabItem.label}
              </button>
            ))}
          </div>

          {filteredMistakes.length > 0 && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={startMistakePractice}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold shadow-xs transition"
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>Ôn tập ngay ({filteredMistakes.length} câu)</span>
              </button>
              <button
                type="button"
                onClick={() => setConfirmClearMistakes(true)}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-700 text-xs font-bold transition"
                title="Xóa danh sách câu sai đang lọc"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Xóa</span>
              </button>
            </div>
          )}
        </div>

        {filteredMistakes.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 border border-slate-200 text-center space-y-2">
            <div className="text-3xl">🎉</div>
            <p className="font-bold text-sm text-slate-800">
              Chưa có câu làm sai nào trong mục này!
            </p>
            <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
              Khi bạn làm đề trong JLPT, 介護福祉士 hoặc 社会福祉士, bất kỳ câu nào chọn sai sẽ tự động được lưu vào đây để ôn lại.
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {filteredMistakes.map((m, idx) => (
              <div
                key={m.id}
                className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs space-y-2"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-lg bg-slate-900 text-white">
                      #{idx + 1}
                    </span>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-lg bg-rose-50 text-rose-700 border border-rose-200">
                      {m.examCode || m.trackLabel || m.track}
                    </span>
                    {m.subject && (
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-lg bg-slate-100 text-slate-600 leading-[1.8]">
                        <RubyText text={m.subject} level="N3" enabled={showRuby && !/漢字読み|表記/.test(m.subject || '')} />
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] font-bold text-amber-700">
                    Sai {m.wrongCount || 1} lần
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-900 line-clamp-3 whitespace-pre-line leading-[2.05]">
                  <RubyText text={m.questionJa} level="N3" enabled={showRuby} skipBracketed={/漢字読み|表記/.test(m.subject || '')} />
                </p>
              </div>
            ))}
          </div>
        )}

        {confirmClearMistakes && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-[105] bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <div className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-2xl border border-rose-200 space-y-4">
              <div className="flex items-start justify-between gap-2">
                <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                  Xác nhận xóa Sổ tay câu sai
                </h4>
                <button
                  type="button"
                  onClick={() => setConfirmClearMistakes(false)}
                  className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-xl p-3">
                Bạn có chắc chắn muốn xóa toàn bộ {filteredMistakes.length} câu làm sai trong bộ lọc hiện tại không?
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmClearMistakes(false)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={() => {
                    clearMistakeQuestions(mistakeFilterTrack);
                    setConfirmClearMistakes(false);
                    if (showToast) showToast('✓ Đã xóa danh sách câu làm sai đã chọn.');
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold"
                >
                  Xác nhận xóa
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  const safeExamScores = examScores || {};
  const jlptDone = Math.min(
    75,
    Object.keys(safeExamScores).filter((k) => /^jlpt_n[1-5]_set_\d+$/.test(k)).length
  );
  const kaigoDone = KAIGO_EXAM_SETS.filter((s) => {
    if (safeExamScores[s.id]) return true;
    if (Array.isArray(s.subSets) && s.subSets.length > 0) {
      return s.subSets.every((sub) => Boolean(safeExamScores[sub.id]));
    }
    return false;
  }).length;
  const shakaiDone = SHAKAI_EXAM_SETS.filter((s) => {
    if (s.comingSoon) return false;
    if (safeExamScores[s.id]) return true;
    if (Array.isArray(s.subSets) && s.subSets.length > 0) {
      return s.subSets.every((sub) => Boolean(safeExamScores[sub.id]));
    }
    return false;
  }).length;

    const tracks = [
      {
        id: 'jlpt',
        title: t.welfare.jlptTitle,
        badge: '75 Bộ đề (N5 – N1)',
        desc: '15 bộ đề chuẩn (20 câu/đề, theo thứ tự) cho mỗi cấp độ N5, N4, N3, N2, N1 sát định dạng kỳ thi chính thức (文字・語彙・文法・★・読解).',
        progress: `${jlptDone}/75 bộ đề đã làm`,
        icon: BookOpen,
        gradient: 'from-indigo-600 to-blue-700',
        border: 'border-indigo-200 hover:border-indigo-400',
        badgeCls: 'bg-indigo-50 text-indigo-700'
      },
      {
        id: 'kaigo_fukushishi',
        title: t.welfare.kaigoTitle,
        badge: '13 Lĩnh vực (科目別 1〜13)',
        desc: '13 lĩnh vực 介護',
        progress: `${kaigoDone}/13 lĩnh vực đã làm`,
        icon: HeartHandshake,
        gradient: 'from-emerald-600 to-teal-700',
        border: 'border-emerald-200 hover:border-emerald-400',
        badgeCls: 'bg-emerald-50 text-emerald-700'
      },
      {
        id: 'shakai_fukushishi',
        title: t.welfare.shakaiTitle,
        badge: '17 Lĩnh vực (共通12・専門5)',
        desc: 'Trọn bộ 17 lĩnh vực 社会 chuẩn mục lục 合格教科書 (共通科目 12 môn • 専門科目 5 môn).',
        progress: `${shakaiDone}/17 lĩnh vực đã làm`,
        icon: GraduationCap,
        gradient: 'from-rose-600 to-red-700',
        border: 'border-rose-200 hover:border-rose-400',
        badgeCls: 'bg-rose-50 text-rose-700'
      }
    ];

    return (
      <div className="max-w-4xl mx-auto space-y-5">
        <div className="bg-slate-900 text-white rounded-3xl p-5 sm:p-6 shadow-md space-y-3">
          <div className="flex flex-wrap items-center justify-end gap-2">
            <RubyToggleControl enabled={showRuby} onChange={setShowRuby} variant="dark" />
          </div>

          <div className="flex items-start gap-3">
            <span className="text-3xl leading-none shrink-0" aria-hidden="true">🈴</span>
            <div>
              <h2 className="font-extrabold text-lg sm:text-xl">{t.welfare.hubTitle}</h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                {t.welfare.folderExamsDesc}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {tracks.map((tr) => {
            const Icon = tr.icon;
            return (
              <button
                key={tr.id}
                type="button"
                onClick={() => onSelectTrack(tr.id)}
                className={`bg-white rounded-2xl border-2 p-5 text-left shadow-sm hover:shadow-md transition flex flex-col justify-between gap-4 group ${tr.border}`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${tr.gradient} text-white flex items-center justify-center shadow-sm`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className={`text-[11px] font-extrabold px-2.5 py-1 rounded-full leading-[1.8] ${tr.badgeCls}`}>
                      <RubyText text={tr.badge} level="N3" enabled={showRuby} />
                    </span>
                  </div>

                  <div>
                    <h3 className="font-extrabold text-slate-900 text-base leading-[1.9] group-hover:text-rose-700 transition">
                      <RubyText text={tr.title} level="N3" enabled={showRuby} />
                    </h3>
                    <p className="text-xs text-slate-600 mt-1.5 leading-[1.95]"><RubyText text={tr.desc} level="N3" enabled={showRuby} /></p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 space-y-2">
                  <p className="text-[11px] font-bold text-slate-500">{tr.progress}</p>
                  <div className="flex items-center justify-between text-xs font-extrabold text-slate-900 group-hover:text-rose-600">
                    <span>{t.welfare.enterBtn}</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Sổ tay ôn tập câu làm sai (JLPT / 介護福祉士 / 社会福祉士) */}
        <button
          type="button"
          onClick={() => onSelectTrack('mistake_notebook')}
          className="w-full bg-gradient-to-r from-rose-50 via-amber-50/70 to-white hover:border-rose-400 border-2 border-rose-200 rounded-2xl p-4 sm:p-5 text-left shadow-xs hover:shadow-md transition flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
        >
          <div className="flex items-start gap-3.5 min-w-0">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-rose-600 to-orange-500 text-white flex items-center justify-center shrink-0 shadow-sm">
              <BookmarkCheck className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-extrabold text-slate-900 text-sm sm:text-base group-hover:text-rose-700 transition">
                  📕 Sổ tay ôn tập câu làm sai
                </h3>
                <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-rose-600 text-white">
                  {mistakeList.length} câu cần ôn
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Tự động lưu danh sách các câu bạn trả lời sai từ JLPT, 介護福祉士 và 社会福祉士 để luyện lại tập trung trước ngày thi chính thức.
              </p>
            </div>
          </div>

          <div className="shrink-0 inline-flex items-center gap-1 text-xs font-extrabold text-rose-700">
            <span>Mở sổ tay</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </button>
      </div>
    );
}
