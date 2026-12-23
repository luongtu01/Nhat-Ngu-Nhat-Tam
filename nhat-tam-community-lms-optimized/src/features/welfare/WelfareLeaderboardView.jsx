import React, { useState, useMemo, useEffect } from 'react';
import {
  ArrowLeft, CheckCircle2, XCircle, Play, RotateCcw,
  Award, ChevronRight, X, HelpCircle
} from 'lucide-react';
import {
  ALL_QUIZ_COLLECTIONS,
  MAX_COLLECTION_SCORE,
  POINTS_PER_CORRECT_ANSWER,
  QUESTIONS_PER_COLLECTION,
  getQuizCollectionById,
  getQuizWrongChoiceReason,
  shuffleQuizQuestions
} from '../../data/nhatTamQuizCollections';
import { MEMBER_TYPE_LABELS, ROLE_META, isAnyAdminRole } from '../../lib/constants';
import { RubyText, RubyToggleControl, useRubyEnabled } from '../../components/RubyText';
import { syncBrowserUrl } from '../../lib/appRouter';

function buildShuffledRunQuestions(collection) {
  const shuffledQs = shuffleQuizQuestions(collection.questions);
  return shuffledQs.map((q) => {
    const correctText = q.options[q.correctIndex];
    const shuffledOptions = shuffleQuizQuestions(q.options);
    const newCorrectIndex = shuffledOptions.indexOf(correctText);
    return {
      ...q,
      options: shuffledOptions,
      correctIndex: newCorrectIndex
    };
  });
}

function buildRankedRowsForCollection(users, quizProgressByUser, collectionId, currentUserId) {
  const activeUsers = (users || []).filter((u) => u && u.accessStatus !== 'revoked');
  const rows = activeUsers.map((u) => {
    const rec = quizProgressByUser?.[u.id]?.[collectionId] || {};
    const masteredCount = Array.isArray(rec.masteredQuestionIds)
      ? rec.masteredQuestionIds.length
      : 0;
    const score = Math.min(
      MAX_COLLECTION_SCORE,
      typeof rec.score === 'number' ? rec.score : masteredCount * POINTS_PER_CORRECT_ANSWER
    );
    return {
      user: u,
      score,
      masteredCount,
      updatedAt: typeof rec.updatedAt === 'number' ? rec.updatedAt : 0
    };
  });

  rows.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (a.score > 0 && b.score > 0 && a.updatedAt !== b.updatedAt) {
      return a.updatedAt - b.updatedAt;
    }
    if (a.user.id === currentUserId) return -1;
    if (b.user.id === currentUserId) return 1;
    return String(a.user.name || '').localeCompare(String(b.user.name || ''), 'vi');
  });

  return rows;
}

export function WelfareLeaderboardView({
  users,
  classes = [],
  currentUser,
  quizProgressByUser,
  onCommitQuizResult,
  onBackToFolders = null,
  onViewProfile
}) {
  const [selectedCollectionId, setSelectedCollectionId] = useState(ALL_QUIZ_COLLECTIONS[0].id);
  const [mode, setMode] = useState('board'); // 'board' | 'quiz' | 'result'
  const [runQuestions, setRunQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [lastAttemptSummary, setLastAttemptSummary] = useState(null);
  const [resultFilter, setResultFilter] = useState('all'); // 'all' | 'wrong' | 'correct'
  const [showRuby, setShowRuby] = useRubyEnabled(true);
  const [selectedClassFilter, setSelectedClassFilter] = useState('all'); // 'all' | classId | 'unassigned'

  useEffect(() => {
    syncBrowserUrl('/bang-xep-hang');
  }, []);

  const classFilteredUsers = useMemo(() => {
    const base = Array.isArray(users) ? users : [];
    if (selectedClassFilter === 'all') return base;
    if (selectedClassFilter === 'unassigned') {
      const assignedIds = new Set();
      (classes || []).forEach((cls) => {
        (cls?.studentIds || []).forEach((id) => assignedIds.add(id));
        (cls?.teacherIds || []).forEach((id) => assignedIds.add(id));
      });
      return base.filter((u) => u && !assignedIds.has(u.id));
    }
    const targetCls = (classes || []).find((c) => c?.id === selectedClassFilter);
    if (!targetCls) return base;
    const memberSet = new Set([...(targetCls.studentIds || []), ...(targetCls.teacherIds || [])]);
    return base.filter((u) => u && memberSet.has(u.id));
  }, [users, classes, selectedClassFilter]);

  // Hộp thoại xác nhận chung cho:
  // 1. "Làm Quiz chủ đề này (20 câu)"
  // 2. "Test nhanh"
  // 3. "Thoát lượt làm bài"
  // 4. "Hoàn thành & Xem điểm"
  // 5. "Xem xếp hạng" (nút "Tiếp tục" -> mở giao diện nổi Top 10 giống 💬)
  const [pendingActionConfirm, setPendingActionConfirm] = useState(null);

  // Giao diện nổi thả lên (giống 💬) chỉ hiện 10 vị trí đầu của Bộ sưu tập được chọn
  const [floatingTop10ColId, setFloatingTop10ColId] = useState(null);

  const activeCollection = useMemo(
    () => getQuizCollectionById(selectedCollectionId),
    [selectedCollectionId]
  );

  const myProgressMap = useMemo(
    () => quizProgressByUser?.[currentUser.id] || {},
    [quizProgressByUser, currentUser.id]
  );

  const topicLeaderboard = useMemo(
    () => buildRankedRowsForCollection(classFilteredUsers, quizProgressByUser, selectedCollectionId, currentUser?.id),
    [classFilteredUsers, quizProgressByUser, selectedCollectionId, currentUser?.id]
  );

  const floatingCollection = useMemo(
    () => (floatingTop10ColId ? getQuizCollectionById(floatingTop10ColId) : null),
    [floatingTop10ColId]
  );

  const floatingTop10Rows = useMemo(
    () =>
      floatingTop10ColId
        ? buildRankedRowsForCollection(classFilteredUsers, quizProgressByUser, floatingTop10ColId, currentUser?.id).slice(0, 10)
        : [],
    [classFilteredUsers, quizProgressByUser, floatingTop10ColId, currentUser?.id]
  );

  const myRankIndex = topicLeaderboard.findIndex((r) => r.user.id === currentUser.id);
  const myTopicRow = myRankIndex >= 0 ? topicLeaderboard[myRankIndex] : { score: 0, masteredCount: 0 };

  const executeStartQuiz = (collectionId) => {
    const targetCol = getQuizCollectionById(collectionId);
    setSelectedCollectionId(targetCol.id);
    setFloatingTop10ColId(null);
    setRunQuestions(buildShuffledRunQuestions(targetCol));
    setCurrentIndex(0);
    setSelectedAnswers({});
    setLastAttemptSummary(null);
    setResultFilter('all');
    setMode('quiz');
  };

  const executeFinishQuiz = async () => {
    if (runQuestions.length === 0) return;

    const prevRec = myProgressMap[activeCollection.id] || {};
    const prevMasteredSet = new Set(
      Array.isArray(prevRec.masteredQuestionIds) ? prevRec.masteredQuestionIds : []
    );

    let correctCountInRun = 0;
    const newlyMasteredIds = [];

    runQuestions.forEach((q) => {
      const picked = selectedAnswers[q.id];
      if (picked === q.correctIndex) {
        correctCountInRun += 1;
        if (!prevMasteredSet.has(q.id)) {
          prevMasteredSet.add(q.id);
          newlyMasteredIds.push(q.id);
        }
      }
    });

    const updatedMastered = Array.from(prevMasteredSet);
    const updatedTotalScore = Math.min(
      MAX_COLLECTION_SCORE,
      updatedMastered.length * POINTS_PER_CORRECT_ANSWER
    );
    const newlyEarnedPoints = newlyMasteredIds.length * POINTS_PER_CORRECT_ANSWER;

    if (onCommitQuizResult) {
      await onCommitQuizResult(activeCollection.id, {
        masteredQuestionIds: updatedMastered,
        score: updatedTotalScore,
        updatedAt: Date.now()
      });
    }

    setLastAttemptSummary({
      correctCountInRun,
      totalQuestions: runQuestions.length,
      newlyEarnedPoints,
      newlyMasteredCount: newlyMasteredIds.length,
      updatedTotalScore,
      updatedMasteredCount: updatedMastered.length,
      isFullMastery: updatedTotalScore >= MAX_COLLECTION_SCORE
    });
    setMode('result');
  };

  const requestConfirmStartQuiz = (collectionId, triggerLabel) => {
    const targetCol = getQuizCollectionById(collectionId);
    setPendingActionConfirm({
      type: 'start_quiz',
      collectionId: targetCol.id,
      title: `Xác nhận ${triggerLabel}`,
      message: `Bạn có chắc chắn muốn bắt đầu "${triggerLabel}" (20 câu hỏi ngẫu nhiên) cho bộ sưu tập "${targetCol.title}" không?`,
      confirmLabel: 'Xác nhận',
      confirmBtnClass: 'bg-indigo-600 hover:bg-indigo-700 text-white'
    });
  };

  const requestConfirmExitQuiz = () => {
    setPendingActionConfirm({
      type: 'exit_quiz',
      title: 'Xác nhận thoát lượt làm bài',
      message: 'Bạn có chắc chắn muốn thoát lượt làm bài hiện tại không? Các câu trả lời chưa nộp sẽ không được lưu.',
      confirmLabel: 'Xác nhận thoát',
      confirmBtnClass: 'bg-rose-600 hover:bg-rose-700 text-white'
    });
  };

  const requestConfirmFinishQuiz = () => {
    setPendingActionConfirm({
      type: 'finish_quiz',
      title: 'Xác nhận hoàn thành & xem điểm',
      message: 'Bạn đã chọn đủ 20/20 câu hỏi. Bạn có chắc chắn muốn nộp bài để hoàn thành và xem điểm ngay bây giờ không?',
      confirmLabel: 'Xác nhận',
      confirmBtnClass: 'bg-emerald-600 hover:bg-emerald-700 text-white'
    });
  };

  const requestConfirmViewRanking = (collectionId) => {
    const targetCol = getQuizCollectionById(collectionId);
    setPendingActionConfirm({
      type: 'view_ranking',
      collectionId: targetCol.id,
      title: 'Xác nhận xem Bảng xếp hạng',
      message: `Bạn có muốn mở Bảng xếp hạng Top 10 của bộ sưu tập "${targetCol.title}" không?`,
      confirmLabel: 'Tiếp tục',
      confirmBtnClass: 'bg-amber-600 hover:bg-amber-700 text-white'
    });
  };

  const handleConfirmActionProceed = async () => {
    if (!pendingActionConfirm) return;
    const action = pendingActionConfirm;
    setPendingActionConfirm(null);

    if (action.type === 'start_quiz') {
      executeStartQuiz(action.collectionId);
    } else if (action.type === 'exit_quiz') {
      setMode('board');
    } else if (action.type === 'finish_quiz') {
      await executeFinishQuiz();
    } else if (action.type === 'view_ranking') {
      setSelectedCollectionId(action.collectionId);
      setFloatingTop10ColId(action.collectionId);
    }
  };

  const confirmModalJsx = pendingActionConfirm && (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={pendingActionConfirm.title}
      className="fixed inset-0 z-[110] bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-slate-200 space-y-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                {pendingActionConfirm.title}
              </h4>
              <p className="text-xs text-slate-500">
                Vui lòng xác nhận trước khi thực hiện
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setPendingActionConfirm(null)}
            className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 border border-slate-200 rounded-xl p-3.5">
          {pendingActionConfirm.message}
        </p>

        <div className="flex gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => setPendingActionConfirm(null)}
            className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
          >
            Hủy
          </button>
          <button
            type="button"
            onClick={handleConfirmActionProceed}
            className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition ${pendingActionConfirm.confirmBtnClass}`}
          >
            {pendingActionConfirm.confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );

  // ===========================================================================
  // CHẾ ĐỘ 1: ĐANG LÀM BÀI QUIZ (20 CÂU RANDOM — KHÔNG HIỆN ĐIỂM TỪNG CÂU)
  // ===========================================================================
  if (mode === 'quiz' && runQuestions.length > 0) {
    const currentQ = runQuestions[currentIndex];
    const answeredCount = Object.keys(selectedAnswers).length;
    const allAnswered = answeredCount === runQuestions.length;
    const pickedOption = selectedAnswers[currentQ.id];

    return (
      <>
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={requestConfirmExitQuiz}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-xl transition"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Thoát lượt làm bài</span>
              </button>

              <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-amber-100 text-amber-900">
                Đã chọn: {answeredCount}/{runQuestions.length} câu
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="text-2xl">{activeCollection.icon}</span>
              <div className="min-w-0">
                <h3 className="font-extrabold text-slate-900 text-sm sm:text-base truncate">
                  {activeCollection.title}
                </h3>
                <p className="text-xs text-slate-500">
                  Hoàn thành tất cả {runQuestions.length} câu hỏi ngẫu nhiên để xem tổng điểm
                </p>
              </div>
            </div>

            <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-500 to-rose-600 transition-all duration-300"
                style={{ width: `${Math.round((answeredCount / runQuestions.length) * 100)}%` }}
              />
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {runQuestions.map((qItem, idx) => {
                const isCurrent = idx === currentIndex;
                const isDone = selectedAnswers[qItem.id] !== undefined;
                return (
                  <button
                    key={qItem.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-7 h-7 rounded-lg text-xs font-bold transition ${
                      isCurrent
                        ? 'bg-slate-900 text-white ring-2 ring-amber-400'
                        : isDone
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-rose-600">
                Câu {currentIndex + 1} / {runQuestions.length}
              </span>
              <RubyToggleControl enabled={showRuby} onChange={setShowRuby} />
            </div>

            <h4 className="font-bold text-slate-900 text-base sm:text-lg leading-[2.05]">
              <RubyText text={currentQ.question} level="N4" enabled={showRuby} />
            </h4>

            <div className="space-y-2.5">
              {currentQ.options.map((optText, optIdx) => {
                const isSelected = pickedOption === optIdx;
                const letter = ['A', 'B', 'C', 'D'][optIdx] || String(optIdx + 1);
                return (
                  <button
                    key={optIdx}
                    type="button"
                    onClick={() =>
                      setSelectedAnswers((prev) => ({ ...prev, [currentQ.id]: optIdx }))
                    }
                    className={`w-full p-3.5 rounded-2xl border-2 text-left transition flex items-start gap-3 ${
                      isSelected
                        ? 'border-rose-600 bg-rose-50/70 text-slate-900 shadow-2xs'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 text-slate-800'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-xl text-xs font-extrabold flex items-center justify-center shrink-0 ${
                        isSelected ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {letter}
                    </span>
                    <span className="text-xs sm:text-sm font-medium leading-[1.95] pt-0.5">
                      <RubyText text={optText} level="N4" enabled={showRuby} />
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-700 text-xs font-bold"
              >
                ← Câu trước
              </button>

              {currentIndex < runQuestions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIndex((i) => Math.min(runQuestions.length - 1, i + 1))}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
                >
                  Câu tiếp theo →
                </button>
              ) : (
                <button
                  type="button"
                  disabled={!allAnswered}
                  onClick={requestConfirmFinishQuiz}
                  className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-45 text-white text-xs sm:text-sm font-extrabold shadow-sm transition"
                >
                  {allAnswered
                    ? 'Hoàn thành & Xem điểm'
                    : `Còn ${runQuestions.length - answeredCount} câu chưa chọn`}
                </button>
              )}
            </div>
          </div>
        </div>

        {confirmModalJsx}
      </>
    );
  }

  // ===========================================================================
  // CHẾ ĐỘ 2: KẾT QUẢ SAU KHI HOÀN THÀNH TẤT CẢ 20 CÂU HỎI
  // ===========================================================================
  if (mode === 'result' && lastAttemptSummary) {
    return (
      <>
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="bg-gradient-to-br from-amber-500 via-orange-500 to-rose-600 text-white rounded-3xl p-6 shadow-xl text-center space-y-3">
            <div className="text-4xl">👑</div>
            <h3 className="font-extrabold text-lg sm:text-xl">
              Hoàn thành Bộ sưu tập: {activeCollection.title}
            </h3>

            <div className="grid grid-cols-3 gap-2.5 max-w-lg mx-auto pt-2">
              <div className="bg-white/15 backdrop-blur-xs rounded-2xl p-3 border border-white/25">
                <p className="text-[11px] opacity-90">Trả lời đúng lượt này</p>
                <p className="font-black text-lg sm:text-xl mt-0.5">
                  {lastAttemptSummary.correctCountInRun}/{lastAttemptSummary.totalQuestions}
                </p>
              </div>
              <div className="bg-white/15 backdrop-blur-xs rounded-2xl p-3 border border-white/25">
                <p className="text-[11px] opacity-90">Điểm mới cộng thêm</p>
                <p className="font-black text-lg sm:text-xl mt-0.5 text-amber-200">
                  +{lastAttemptSummary.newlyEarnedPoints} điểm
                </p>
              </div>
              <div className="bg-white/15 backdrop-blur-xs rounded-2xl p-3 border border-white/25">
                <p className="text-[11px] opacity-90">Tổng điểm chủ đề</p>
                <p className="font-black text-lg sm:text-xl mt-0.5">
                  {lastAttemptSummary.updatedTotalScore}/{MAX_COLLECTION_SCORE}
                </p>
              </div>
            </div>

            <p className="text-xs text-white/95 max-w-md mx-auto leading-relaxed">
              {lastAttemptSummary.isFullMastery
                ? '🎉 Chúc mừng bạn đã đạt điểm tối đa 100% (100/100 điểm) của Bộ sưu tập này!'
                : lastAttemptSummary.newlyEarnedPoints > 0
                  ? `Bạn vừa chinh phục thêm ${lastAttemptSummary.newlyMasteredCount} câu hỏi mới (+${lastAttemptSummary.newlyEarnedPoints} điểm). Các câu đã trả lời đúng trước đó sẽ không cộng trùng điểm.`
                  : 'Các câu bạn trả lời đúng trong lượt này đều đã được ghi nhận điểm ở các lần trước. Hãy chinh phục nốt các câu còn lại để đạt 100 điểm nhé!'}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => requestConfirmStartQuiz(activeCollection.id, 'Test nhanh')}
                className="px-4 py-2.5 rounded-xl bg-white text-slate-900 hover:bg-slate-100 text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 shadow-sm"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Test nhanh lại (Xáo trộn câu hỏi)</span>
              </button>
              <button
                type="button"
                onClick={() => setMode('board')}
                className="px-4 py-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-900 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5"
              >
                <span>👑 Xem Bảng xếp hạng chủ đề</span>
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-extrabold text-slate-900 text-sm">
                Chi tiết đáp án & Giải thích ({runQuestions.length} câu hỏi)
              </h4>
              <div className="inline-flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-[11px] font-bold">
                {[
                  { id: 'all', label: `Tất cả (${runQuestions.length})` },
                  { id: 'wrong', label: `Câu sai (${runQuestions.length - lastAttemptSummary.correctCountInRun})` },
                  { id: 'correct', label: `Câu đúng (${lastAttemptSummary.correctCountInRun})` }
                ].map((tabItem) => (
                  <button
                    key={tabItem.id}
                    type="button"
                    onClick={() => setResultFilter(tabItem.id)}
                    className={`px-2.5 py-1 rounded-lg transition ${
                      resultFilter === tabItem.id
                        ? 'bg-slate-900 text-white shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tabItem.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              {runQuestions
                .map((q, idx) => ({ q, idx }))
                .filter(({ q }) => {
                  const isRight = selectedAnswers[q.id] === q.correctIndex;
                  if (resultFilter === 'wrong') return !isRight;
                  if (resultFilter === 'correct') return isRight;
                  return true;
                })
                .map(({ q, idx }) => {
                  const picked = selectedAnswers[q.id];
                  const isRight = picked === q.correctIndex;
                  const wrongReason = !isRight ? getQuizWrongChoiceReason(q, picked) : '';
                  return (
                    <div
                      key={q.id}
                      className={`p-3.5 rounded-xl border text-xs space-y-2 ${
                        isRight ? 'bg-emerald-50/60 border-emerald-200' : 'bg-rose-50/60 border-rose-200'
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        {isRight ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                        )}
                        <p className="font-bold text-slate-900 leading-relaxed">
                          Câu {idx + 1}: <RubyText text={q.question} level="N4" enabled={showRuby} />
                        </p>
                      </div>

                      <div className="pl-6 space-y-1.5">
                        <p className="text-slate-700">
                          Bạn chọn: <strong className={isRight ? 'text-emerald-800' : 'text-rose-700'}>{q.options[picked] || 'Chưa chọn'}</strong>
                          {!isRight && (
                            <span className="block text-emerald-800 font-bold mt-0.5">
                              Đáp án đúng: {q.options[q.correctIndex]}
                            </span>
                          )}
                        </p>

                        {!isRight && wrongReason && (
                          <div className="p-2.5 rounded-lg bg-rose-100/70 border border-rose-200 text-rose-950 leading-relaxed">
                            <span className="font-extrabold">❌ Vì sao chưa đúng: </span>
                            <span>{wrongReason}</span>
                          </div>
                        )}

                        <div className="p-2.5 rounded-lg bg-white/90 border border-slate-200/80 text-slate-700 leading-relaxed">
                          <span className="font-extrabold text-indigo-800">💡 Giải thích: </span>
                          <span><RubyText text={q.explanation || `Đáp án đúng là: ${q.options[q.correctIndex]}.`} level="N4" enabled={showRuby} /></span>
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>

        {confirmModalJsx}
      </>
    );
  }

  // ===========================================================================
  // CHẾ ĐỘ 3: GIAO DIỆN CHÍNH BẢNG XẾP HẠNG 👑 & 21 BỘ SƯU TẬP QUIZ
  // ===========================================================================
  const top3 = topicLeaderboard.slice(0, 3);

  return (
    <>
      <div className="max-w-5xl mx-auto space-y-5">
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-950 text-white rounded-3xl p-5 sm:p-6 shadow-lg space-y-4">
          {typeof onBackToFolders === 'function' && (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={onBackToFolders}
                className="inline-flex items-center gap-1.5 text-xs font-bold bg-white/15 hover:bg-white/25 px-3 py-1.5 rounded-xl transition"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Quay lại</span>
              </button>
            </div>
          )}

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-black text-xl sm:text-2xl flex items-center gap-2.5">
                <span className="text-2xl sm:text-3xl">👑</span>
                <span>Bảng Xếp Hạng Vinh Danh Học Tập Nhất Tâm</span>
              </h2>
              <p className="text-xs sm:text-sm text-indigo-200 leading-relaxed">
                Chinh phục 21 Bộ sưu tập câu hỏi (1 Bộ sưu tập Lịch sử Nhất Tâm & 20 Bộ sưu tập Học tập) để nâng cao thứ hạng của bạn!
              </p>
            </div>

            <div className="bg-white/12 backdrop-blur-xs border border-white/20 rounded-2xl p-3.5 shrink-0 min-w-[230px]">
              <p className="text-[11px] text-amber-200 font-bold">
                Thành tích của bạn ở chủ đề này
              </p>
              <div className="flex items-baseline justify-between gap-3 mt-1">
                <span className="font-black text-xl text-white">
                  {myTopicRow.score}/{MAX_COLLECTION_SCORE} điểm
                </span>
                <span className="text-xs font-extrabold px-2 py-0.5 rounded-lg bg-amber-400 text-slate-950">
                  Hạng #{myRankIndex >= 0 ? myRankIndex + 1 : '-'}
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-white/20 mt-2 overflow-hidden">
                <div
                  className="h-full bg-amber-400 rounded-full"
                  style={{ width: `${myTopicRow.score}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bộ lọc Bảng xếp hạng tách biệt theo từng Lớp học */}
        {(classes || []).length > 0 && (
          <div className="bg-white rounded-2xl p-3 border border-slate-200 shadow-2xs flex flex-wrap items-center gap-1.5 text-xs font-bold">
            <span className="text-slate-500 mr-1">🏫 Lọc theo Lớp học:</span>
            <button
              type="button"
              onClick={() => setSelectedClassFilter('all')}
              className={`px-3 py-1.5 rounded-xl border transition ${
                selectedClassFilter === 'all'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              Tất cả lớp
            </button>
            {(classes || []).map((cls) => (
              <button
                key={cls.id}
                type="button"
                onClick={() => setSelectedClassFilter(cls.id)}
                className={`px-3 py-1.5 rounded-xl border transition ${
                  selectedClassFilter === cls.id
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-indigo-50'
                }`}
              >
                {cls.code ? `${cls.code} • ` : ''}{cls.title}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setSelectedClassFilter('unassigned')}
              className={`px-3 py-1.5 rounded-xl border transition ${
                selectedClassFilter === 'unassigned'
                  ? 'bg-amber-500 text-slate-950 border-amber-500'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-amber-50'
              }`}
            >
              Chưa xếp lớp
            </button>
          </div>
        )}

        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs space-y-3.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1 flex-1 min-w-0">
              <label className="block text-xs font-extrabold uppercase tracking-wider text-indigo-700">
                Chọn chủ đề xếp hạng (21 Bộ sưu tập)
              </label>
              <select
                value={selectedCollectionId}
                onChange={(e) => setSelectedCollectionId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-xs sm:text-sm font-bold text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              >
                {ALL_QUIZ_COLLECTIONS.map((col, idx) => {
                  const uRec = myProgressMap[col.id];
                  const uScore = uRec ? Math.min(MAX_COLLECTION_SCORE, uRec.score || 0) : 0;
                  return (
                    <option key={col.id} value={col.id}>
                      {idx === 0 ? '★ ' : `${String(idx).padStart(2, '0')}. `}
                      {col.title} ({uScore}/{MAX_COLLECTION_SCORE} điểm)
                    </option>
                  );
                })}
              </select>
            </div>

            <button
              type="button"
              onClick={() =>
                requestConfirmStartQuiz(activeCollection.id, 'Làm Quiz chủ đề này (20 câu)')
              }
              className="shrink-0 sm:self-end py-2.5 px-5 rounded-xl bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-700 hover:to-amber-700 text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-md transition"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Làm Quiz chủ đề này (20 câu)</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs text-slate-600">
              {activeCollection.icon} <strong>{activeCollection.title}:</strong> {activeCollection.subtitle}
            </p>
            <RubyToggleControl enabled={showRuby} onChange={setShowRuby} />
          </div>
        </div>

        {top3.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {top3.map((entry, idx) => {
              const rank = idx + 1;
              const u = entry.user;
              const isMe = u.id === currentUser.id;
              const podiumMeta =
                rank === 1
                  ? {
                      medal: '👑',
                      rankLabel: 'HẠNG 1',
                      cardCls: 'bg-gradient-to-b from-amber-50 via-yellow-50/80 to-white border-amber-300 ring-2 ring-amber-300/60',
                      badgeCls: 'bg-amber-500 text-white'
                    }
                  : rank === 2
                    ? {
                        medal: '🥈',
                        rankLabel: 'HẠNG 2',
                        cardCls: 'bg-gradient-to-b from-slate-100 via-slate-50 to-white border-slate-300',
                        badgeCls: 'bg-slate-600 text-white'
                      }
                    : {
                        medal: '🥉',
                        rankLabel: 'HẠNG 3',
                        cardCls: 'bg-gradient-to-b from-orange-50 via-amber-50/40 to-white border-orange-300',
                        badgeCls: 'bg-orange-600 text-white'
                      };

              const roleText = isAnyAdminRole(u.systemRole)
                ? ROLE_META[u.systemRole]?.label || 'Admin'
                : MEMBER_TYPE_LABELS[u.memberType || 'member'] || 'Thành viên';

              return (
                <div
                  key={u.id}
                  className={`rounded-3xl p-4 border-2 shadow-sm text-center flex flex-col items-center justify-between gap-2.5 ${podiumMeta.cardCls}`}
                >
                  <div className="flex items-center gap-1.5">
                    <span className="text-2xl">{podiumMeta.medal}</span>
                    <span className={`text-[11px] font-black px-2.5 py-0.5 rounded-full ${podiumMeta.badgeCls}`}>
                      {podiumMeta.rankLabel}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onViewProfile && onViewProfile(u)}
                    className="flex flex-col items-center gap-1.5 group"
                  >
                    {u.avatarUrl ? (
                      <img
                        src={u.avatarUrl}
                        alt={u.name}
                        className="w-14 h-14 rounded-2xl object-cover border-2 border-white shadow-md group-hover:scale-105 transition"
                      />
                    ) : (
                      <div className="w-14 h-14 rounded-2xl bg-indigo-100 text-indigo-800 font-black text-lg flex items-center justify-center border-2 border-white shadow-md">
                        {(u.name || 'U').slice(0, 1).toUpperCase()}
                      </div>
                    )}
                    <div>
                      <p className="font-extrabold text-sm text-slate-900 group-hover:text-rose-600">
                        {u.name} {isMe && <span className="text-rose-600">(Bạn)</span>}
                      </p>
                      <p className="text-[11px] text-slate-500">{roleText}</p>
                    </div>
                  </button>

                  <div className="w-full pt-1 space-y-1">
                    <p className="font-black text-base text-slate-900">
                      {entry.score} <span className="text-xs font-semibold text-slate-500">/ {MAX_COLLECTION_SCORE} điểm</span>
                    </p>
                    <div className="w-full h-2 rounded-full bg-slate-200/80 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-amber-500 to-rose-600 rounded-full"
                        style={{ width: `${entry.score}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <h3 className="font-extrabold text-slate-900 text-xs sm:text-sm flex items-center gap-1.5">
              <Award className="w-4 h-4 text-amber-600" />
              <span>Thứ hạng thành viên — {activeCollection.title}</span>
            </h3>
            <span className="text-[11px] font-semibold text-slate-500">
              {topicLeaderboard.length} thành viên
            </span>
          </div>

          <div className="divide-y divide-slate-100 max-h-[420px] overflow-y-auto">
            {topicLeaderboard.map((row, idx) => {
              const rank = idx + 1;
              const u = row.user;
              const isMe = u.id === currentUser.id;
              return (
                <div
                  key={u.id}
                  className={`px-4 py-3 flex items-center justify-between gap-3 ${
                    isMe ? 'bg-rose-50/70' : 'hover:bg-slate-50/80'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-7 h-7 rounded-xl text-xs font-black flex items-center justify-center shrink-0 ${
                        rank === 1
                          ? 'bg-amber-400 text-slate-950'
                          : rank === 2
                            ? 'bg-slate-300 text-slate-900'
                            : rank === 3
                              ? 'bg-orange-300 text-slate-950'
                              : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {rank}
                    </span>

                    {u.avatarUrl ? (
                      <img
                        src={u.avatarUrl}
                        alt={u.name}
                        className="w-9 h-9 rounded-xl object-cover border border-slate-200 shrink-0"
                      />
                    ) : (
                      <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center shrink-0">
                        {(u.name || 'U').slice(0, 1).toUpperCase()}
                      </div>
                    )}

                    <div className="min-w-0">
                      <button
                        type="button"
                        onClick={() => onViewProfile && onViewProfile(u)}
                        className="font-bold text-xs sm:text-sm text-slate-900 hover:underline truncate block text-left"
                      >
                        {u.name} {isMe && <span className="text-rose-600 font-extrabold">(Bạn)</span>}
                      </button>
                      <p className="text-[11px] text-slate-500">
                        Đã đúng {row.masteredCount}/{QUESTIONS_PER_COLLECTION} câu ({row.score}%)
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="font-black text-sm text-indigo-700">
                      {row.score} điểm
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="font-extrabold text-slate-900 text-sm sm:text-base px-1">
            Danh sách 21 Bộ sưu tập Quiz trên Nhất Tâm
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {ALL_QUIZ_COLLECTIONS.map((col, idx) => {
              const uRec = myProgressMap[col.id];
              const uScore = uRec ? Math.min(MAX_COLLECTION_SCORE, uRec.score || 0) : 0;
              const isSelected = col.id === selectedCollectionId;
              return (
                <div
                  key={col.id}
                  className={`rounded-2xl p-4 border-2 bg-white shadow-xs flex flex-col justify-between gap-3 transition ${
                    idx === 0
                      ? 'border-rose-300 bg-gradient-to-br from-rose-50/50 to-amber-50/40'
                      : isSelected
                        ? 'border-indigo-500'
                        : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                        {col.badge}
                      </span>
                      <span className="text-xs font-extrabold text-emerald-700">
                        {uScore}/{MAX_COLLECTION_SCORE} điểm
                      </span>
                    </div>
                    <h4 className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
                      <span className="text-lg">{col.icon}</span>
                      <span>{col.title}</span>
                    </h4>
                    <p className="text-xs text-slate-600 line-clamp-2">{col.subtitle}</p>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => requestConfirmViewRanking(col.id)}
                      className="flex-1 py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition"
                    >
                      Xem xếp hạng
                    </button>
                    <button
                      type="button"
                      onClick={() => requestConfirmStartQuiz(col.id, 'Test nhanh')}
                      className="flex-1 py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1 transition"
                    >
                      <span>Test nhanh</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* GIAO DIỆN THẢ NỔI LÊN (GIỐNG MỤC 💬) HIỂN THỊ TOP 10 VỊ TRÍ ĐẦU CỦA BỘ SƯU TẬP */}
      {floatingCollection && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label={`Top 10 Bảng xếp hạng - ${floatingCollection.title}`}
          className="nt-fly-up fixed right-2.5 sm:right-4 md:right-6 bottom-[calc(4.45rem+env(safe-area-inset-bottom,0px))] md:bottom-6 z-[85] w-[345px] sm:w-[410px] max-w-[calc(100vw-20px)] max-h-[68dvh] bg-white rounded-2xl shadow-2xl border border-amber-300 flex flex-col overflow-hidden"
        >
          <div className="px-4 py-3 bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 text-white flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-lg leading-none shrink-0" aria-hidden="true">👑</span>
              <div className="min-w-0">
                <h4 className="font-extrabold text-sm truncate">
                  Top 10 Bảng Xếp Hạng
                </h4>
                <p className="text-[11px] text-amber-100 truncate">
                  {floatingCollection.icon} {floatingCollection.title}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setFloatingTop10ColId(null)}
              aria-label="Đóng"
              className="p-1 rounded-lg hover:bg-white/15 text-white/90 shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-100 bg-slate-50/60">
            {floatingTop10Rows.length === 0 ? (
              <div className="py-10 text-center text-xs text-slate-500">
                Chưa có dữ liệu xếp hạng cho bộ sưu tập này.
              </div>
            ) : (
              floatingTop10Rows.map((row, idx) => {
                const rank = idx + 1;
                const u = row.user;
                const isMe = u.id === currentUser.id;
                const medalBadge =
                  rank === 1
                    ? '👑'
                    : rank === 2
                      ? '🥈'
                      : rank === 3
                        ? '🥉'
                        : `#${rank}`;
                return (
                  <div
                    key={u.id}
                    className={`px-3.5 py-2.5 flex items-center justify-between gap-2.5 ${
                      isMe ? 'bg-rose-50/85' : 'bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-7 h-7 rounded-xl text-xs font-black flex items-center justify-center shrink-0 ${
                          rank === 1
                            ? 'bg-amber-400 text-slate-950'
                            : rank === 2
                              ? 'bg-slate-300 text-slate-900'
                              : rank === 3
                                ? 'bg-orange-300 text-slate-950'
                                : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {medalBadge}
                      </span>

                      {u.avatarUrl ? (
                        <img
                          src={u.avatarUrl}
                          alt={u.name}
                          className="w-8 h-8 rounded-xl object-cover border border-slate-200 shrink-0"
                        />
                      ) : (
                        <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-800 font-bold text-xs flex items-center justify-center shrink-0">
                          {(u.name || 'U').slice(0, 1).toUpperCase()}
                        </div>
                      )}

                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => {
                            setFloatingTop10ColId(null);
                            if (onViewProfile) onViewProfile(u);
                          }}
                          className="font-bold text-xs sm:text-sm text-slate-900 hover:text-rose-600 hover:underline truncate block text-left"
                        >
                          {u.name} {isMe && <span className="text-rose-600 font-extrabold">(Bạn)</span>}
                        </button>
                        <p className="text-[11px] text-slate-500">
                          Đúng {row.masteredCount}/{QUESTIONS_PER_COLLECTION} câu
                        </p>
                      </div>
                    </div>

                    <span className="font-black text-xs sm:text-sm text-indigo-700 shrink-0">
                      {row.score} điểm
                    </span>
                  </div>
                );
              })
            )}
          </div>

          <div className="p-3 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setFloatingTop10ColId(null)}
              className="flex-1 py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
            >
              Đóng
            </button>
            <button
              type="button"
              onClick={() => requestConfirmStartQuiz(floatingCollection.id, 'Test nhanh')}
              className="flex-1 py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1 transition"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Test nhanh</span>
            </button>
          </div>
        </div>
      )}

      {confirmModalJsx}
    </>
  );
}
