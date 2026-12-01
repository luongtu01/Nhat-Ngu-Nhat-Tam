import React, { useState, useMemo, useEffect } from 'react';
import {
  GraduationCap, HeartHandshake, BookOpen, CheckCircle2, X,
  RotateCcw, Sparkles, Flag, Plus, Clock, Award, AlertCircle,
  ChevronLeft, ChevronRight
} from 'lucide-react';
import { TranslatableText } from '../components/TranslatableText';
import {
  JLPT_KNOWLEDGE, SHAKAI_KNOWLEDGE, KAIGO_KNOWLEDGE
} from '../data/welfareData';

const TRACKS = [
  {
    id: 'jlpt',
    label: 'Luyện đề JLPT',
    shortDesc: 'Ngữ pháp, kính ngữ & đọc hiểu N4–N1',
    icon: BookOpen,
    accentRing: 'ring-indigo-500 text-indigo-700 bg-indigo-50/70'
  },
  {
    id: 'kaigo_fukushishi',
    label: 'Luyện đề 介護福祉士',
    shortDesc: 'Kiến thức chăm sóc, y tế & trắc nghiệm',
    icon: HeartHandshake,
    accentRing: 'ring-emerald-500 text-emerald-700 bg-emerald-50/70'
  },
  {
    id: 'shakai_fukushishi',
    label: 'Luyện đề 社会福祉士',
    shortDesc: '19 môn thi, câu 1–2 đáp án & 事例問題',
    icon: GraduationCap,
    accentRing: 'ring-rose-500 text-rose-700 bg-rose-50/70'
  }
];

export function WelfareTab({
  t,
  selectedTrack,
  onSelectTrack,
  questions,
  onAddQuestion,
  onAskAiExplain,
  onOpenReport,
  showToast
}) {
  const track = selectedTrack || 'jlpt';
  const [subMode, setSubMode] = useState('exam'); // 'exam' | 'knowledge' | 'add'
  const [focusView, setFocusView] = useState(true); // Mặc định tối giản: tập trung 1 câu/lần
  const [focusIndex, setFocusIndex] = useState(0);
  const [subjectFilter, setSubjectFilter] = useState('ALL');

  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [checkedMap, setCheckedMap] = useState({});
  const [mockRunning, setMockRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(600);
  const [mockSubmitted, setMockSubmitted] = useState(false);

  // Form thêm câu hỏi mới
  const [newSubject, setNewSubject] = useState('');
  const [newType, setNewType] = useState('knowledge');
  const [newSelectCount, setNewSelectCount] = useState(1);
  const [newQuestionJa, setNewQuestionJa] = useState('');
  const [newOptions, setNewOptions] = useState(['', '', '', '', '']);
  const [newCorrectIndices, setNewCorrectIndices] = useState([0]);
  const [newExplanationJa, setNewExplanationJa] = useState('');
  const [newExplanationVi, setNewExplanationVi] = useState('');

  useEffect(() => {
    setSubjectFilter('ALL');
    setFocusIndex(0);
    setSelectedAnswers({});
    setCheckedMap({});
    setMockRunning(false);
    setMockSubmitted(false);
  }, [track]);

  useEffect(() => {
    if (!mockRunning || mockSubmitted) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setMockSubmitted(true);
          setMockRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [mockRunning, mockSubmitted]);

  const knowledgeList = useMemo(() => {
    if (track === 'jlpt') return JLPT_KNOWLEDGE;
    if (track === 'kaigo_fukushishi') return KAIGO_KNOWLEDGE;
    return SHAKAI_KNOWLEDGE;
  }, [track]);

  const activeTrackMeta = TRACKS.find((item) => item.id === track) || TRACKS[0];

  const trackQuestions = useMemo(
    () => questions.filter((q) => q.track === track),
    [questions, track]
  );

  const subjects = useMemo(() => {
    const set = new Set([
      ...knowledgeList.map((k) => k.subject),
      ...trackQuestions.map((q) => q.subject)
    ]);
    return ['ALL', ...Array.from(set)];
  }, [knowledgeList, trackQuestions]);

  const filteredKnowledge = useMemo(
    () => knowledgeList.filter((k) => subjectFilter === 'ALL' || k.subject === subjectFilter),
    [knowledgeList, subjectFilter]
  );

  const filteredQuestions = useMemo(
    () => trackQuestions.filter((q) => subjectFilter === 'ALL' || q.subject === subjectFilter),
    [trackQuestions, subjectFilter]
  );

  const safeFocusIndex = Math.min(focusIndex, Math.max(0, filteredQuestions.length - 1));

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

  const isQuestionCorrect = (q) => {
    const chosen = [...(selectedAnswers[q.id] || [])].sort((a, b) => a - b);
    const correct = [...q.correctIndices].sort((a, b) => a - b);
    return chosen.length === correct.length && chosen.every((v, idx) => v === correct[idx]);
  };

  const handleStartMock = () => {
    setSelectedAnswers({});
    setCheckedMap({});
    setMockSubmitted(false);
    setFocusIndex(0);
    setSecondsLeft(Math.max(300, filteredQuestions.length * 90));
    setMockRunning(true);
  };

  const handleSubmitMock = () => {
    setMockSubmitted(true);
    setMockRunning(false);
    const allChecked = {};
    filteredQuestions.forEach((q) => { allChecked[q.id] = true; });
    setCheckedMap(allChecked);
  };

  const handleResetPractice = () => {
    setSelectedAnswers({});
    setCheckedMap({});
    setMockRunning(false);
    setMockSubmitted(false);
    setFocusIndex(0);
  };

  const correctTotal = filteredQuestions.filter((q) => checkedMap[q.id] && isQuestionCorrect(q)).length;
  const attemptedTotal = filteredQuestions.filter((q) => checkedMap[q.id]).length;
  const progressPercent =
    filteredQuestions.length > 0
      ? Math.round((attemptedTotal / filteredQuestions.length) * 100)
      : 0;

  const formatClock = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleCreateQuestion = (e) => {
    e.preventDefault();
    const cleanedOpts = newOptions.map((o) => o.trim()).filter(Boolean);
    if (!newQuestionJa.trim() || cleanedOpts.length < 3 || newCorrectIndices.length !== newSelectCount) {
      showToast(`Vui lòng nhập đề bài, tối thiểu 3 đáp án và chọn đúng ${newSelectCount} đáp án đúng!`);
      return;
    }

    onAddQuestion({
      id: 'custom_q_' + Date.now(),
      track,
      subject:
        newSubject.trim() ||
        (track === 'jlpt'
          ? 'JLPT Tự soạn'
          : track === 'kaigo_fukushishi'
            ? '介護福祉士 復習・対策'
            : '社会福祉士 専門科目'),
      type: newType,
      selectCount: newSelectCount,
      questionJa: newQuestionJa.trim(),
      optionsJa: cleanedOpts,
      correctIndices: newCorrectIndices.filter((i) => i < cleanedOpts.length),
      explanationJa: newExplanationJa.trim() || '自分で追加した問題です。',
      explanationVi: newExplanationVi.trim() || 'Câu hỏi tự soạn để ôn tập & luyện thi.'
    });

    setNewQuestionJa('');
    setNewOptions(['', '', '', '', '']);
    setNewCorrectIndices([0]);
    setNewExplanationJa('');
    setNewExplanationVi('');
    setSubMode('exam');
  };

  const questionsToRender = focusView
    ? filteredQuestions.slice(safeFocusIndex, safeFocusIndex + 1)
    : filteredQuestions;

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Header tối giản: tập trung hoàn toàn vào 3 mục luyện đề liên kết với Menu */}
      <section className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-bold text-slate-900 text-base sm:text-lg tracking-tight">
              Ôn tập & Luyện đề tập trung
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Chọn kỳ thi bên dưới hoặc truy cập nhanh từ tab Menu — không gian học tối giản, dễ đọc.
            </p>
          </div>
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 self-start sm:self-center">
            {filteredQuestions.length} câu hỏi • {filteredKnowledge.length} chủ điểm
          </span>
        </div>

        {/* 3 thẻ chọn chuyên mục: JLPT / 介護福祉士 / 社会福祉士 */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {TRACKS.map((item) => {
            const Icon = item.icon;
            const active = track === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTrack(item.id)}
                className={`p-3.5 rounded-xl text-left border transition ${
                  active
                    ? `border-transparent ring-2 ${item.accentRing}`
                    : 'border-slate-200 bg-slate-50/50 hover:bg-white text-slate-700'
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-xs sm:text-sm">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">{item.shortDesc}</p>
              </button>
            );
          })}
        </div>

        {/* Thanh điều hướng phụ gọn gàng */}
        <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl self-start">
            {[
              { id: 'exam', label: 'Luyện đề' },
              { id: 'knowledge', label: 'Kiến thức' },
              { id: 'add', label: '+ Thêm câu' }
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setSubMode(m.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  subMode === m.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {subMode === 'exam' && (
              <button
                type="button"
                onClick={() => setFocusView((v) => !v)}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition ${
                  focusView
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {focusView ? 'Chế độ: 1 câu / màn hình' : 'Chế độ: Xem danh sách'}
              </button>
            )}

            <select
              value={subjectFilter}
              onChange={(e) => {
                setSubjectFilter(e.target.value);
                setFocusIndex(0);
              }}
              className="text-xs font-medium bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700"
            >
              {subjects.map((sub) => (
                <option key={sub} value={sub}>
                  {sub === 'ALL' ? 'Tất cả chuyên đề' : sub}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* CHẾ ĐỘ 1: KIẾN THỨC TRỌNG TÂM */}
      {subMode === 'knowledge' && (
        <div className="space-y-3.5">
          {filteredKnowledge.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs space-y-3.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                    {item.subject}
                  </span>
                  <h3 className="font-bold text-slate-900 text-base mt-2">{item.titleJa}</h3>
                  <p className="text-xs font-medium text-rose-700 mt-0.5">{item.titleVi}</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onOpenReport({
                      targetType: 'welfare_knowledge',
                      targetId: item.id,
                      targetLabel: `${activeTrackMeta.label} — ${item.titleJa}`,
                      defaultCategory: 'app_bug'
                    })
                  }
                  title="Báo lỗi nội dung"
                  className="text-slate-400 hover:text-rose-600 p-1"
                >
                  <Flag className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/70">
                <TranslatableText
                  text={item.summaryJa}
                  t={t}
                  defaultTarget="vi"
                  className="text-sm text-slate-800 leading-relaxed"
                />
              </div>

              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                <strong className="text-slate-900">Tóm tắt:</strong> {item.summaryVi}
              </p>

              <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/80 text-xs text-amber-950 flex items-start gap-2">
                <Award className="w-4 h-4 shrink-0 text-amber-600 mt-0.5" />
                <span>
                  <strong>Điểm cần nhớ:</strong> {item.examTip || item.reviewCheck}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* CHẾ ĐỘ 2: LUYỆN ĐỀ TỐI GIẢN */}
      {subMode === 'exam' && (
        <div className="space-y-4">
          {/* Thanh tiến độ & Thi thử gọn nhẹ */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-xs space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-3">
                <span className="font-bold text-slate-900">{activeTrackMeta.label}</span>
                <span className="text-slate-600">
                  Đúng <strong className="text-emerald-600">{correctTotal}</strong> / {attemptedTotal} câu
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
                    <span>Thi thử bấm giờ</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmitMock}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                  >
                    Nộp bài
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleResetPractice}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold inline-flex items-center gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Làm lại</span>
                </button>
              </div>
            </div>

            {/* Thanh tiến độ mảnh, tối giản */}
            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-rose-500 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {questionsToRender.map((q) => {
            const realIndex = filteredQuestions.findIndex((item) => item.id === q.id);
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
                      Câu {realIndex + 1} / {filteredQuestions.length}
                    </span>
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                      {q.subject}
                    </span>
                    <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                      q.selectCount === 2 ? 'bg-rose-50 text-rose-700' : 'bg-emerald-50 text-emerald-700'
                    }`}>
                      Chọn {q.selectCount} đáp án
                    </span>
                    {q.type === 'case_study' && (
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800">
                        事例問題
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenReport({
                        targetType: 'exam_question',
                        targetId: q.id,
                        targetLabel: `${activeTrackMeta.label} — Câu #${realIndex + 1}`,
                        defaultCategory: 'app_bug'
                      })
                    }
                    title="Báo lỗi câu hỏi"
                    className="text-slate-400 hover:text-rose-600 p-1"
                  >
                    <Flag className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Câu hỏi với khoảng thở rộng dễ tập trung */}
                <TranslatableText
                  text={q.questionJa}
                  t={t}
                  defaultTarget="vi"
                  className="text-[15px] font-semibold text-slate-900 leading-relaxed whitespace-pre-line"
                />

                {/* Các phương án */}
                <div className="space-y-2.5 pt-1">
                  {q.optionsJa.map((opt, idx) => {
                    const picked = chosen.includes(idx);
                    const isAnswer = q.correctIndices.includes(idx);

                    let optionStyle = 'border-slate-200 hover:border-slate-400 bg-white';
                    if (isChecked) {
                      if (isAnswer) {
                        optionStyle = 'border-emerald-500 bg-emerald-50/70 text-emerald-950';
                      } else if (picked && !isAnswer) {
                        optionStyle = 'border-rose-500 bg-rose-50/70 text-rose-950';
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
                      className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:bg-slate-200 disabled:text-slate-400 text-white text-xs sm:text-sm font-bold transition"
                    >
                      Kiểm tra đáp án
                    </button>
                  </div>
                )}

                {isChecked && (
                  <div className={`p-4 rounded-xl border space-y-2.5 text-xs sm:text-sm ${
                    isRight ? 'bg-emerald-50/60 border-emerald-200' : 'bg-rose-50/60 border-rose-200'
                  }`}>
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className={`font-bold flex items-center gap-1.5 ${
                        isRight ? 'text-emerald-800' : 'text-rose-800'
                      }`}>
                        {isRight ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                        {isRight
                          ? 'Chính xác!'
                          : `Chưa đúng — Đáp án đúng: ${q.correctIndices.map((i) => `(${i + 1})`).join(', ')}`}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onAskAiExplain(
                            `Giải thích chi tiết câu hỏi thuộc mục "${activeTrackMeta.label}" sau đây và phân tích tại sao đáp án ${q.correctIndices.map((i) => i + 1).join(', ')} là đúng:\n${q.questionJa}\n${q.optionsJa.map((o, i) => `${i + 1}. ${o}`).join('\n')}`
                          )
                        }
                        className="inline-flex items-center gap-1 text-[11px] font-bold px-3 py-1.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800"
                      >
                        <Sparkles className="w-3 h-3" />
                        <span>Hỏi Gia sư Ngọc Lâm giải thích</span>
                      </button>
                    </div>
                    <p className="text-slate-800 leading-relaxed"><strong>解説 (JP):</strong> {q.explanationJa}</p>
                    <p className="text-slate-700 leading-relaxed"><strong>Giải thích (VI):</strong> {q.explanationVi}</p>
                  </div>
                )}

                {/* Thanh chuyển câu Trước / Sau trong Chế độ Tập trung */}
                {focusView && filteredQuestions.length > 1 && (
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

                    <div className="flex items-center gap-1.5">
                      {filteredQuestions.map((fq, idx) => (
                        <button
                          key={fq.id}
                          type="button"
                          onClick={() => setFocusIndex(idx)}
                          aria-label={`Câu ${idx + 1}`}
                          className={`w-2.5 h-2.5 rounded-full transition ${
                            idx === safeFocusIndex
                              ? 'bg-slate-900 scale-110'
                              : checkedMap[fq.id]
                                ? isQuestionCorrect(fq)
                                  ? 'bg-emerald-400'
                                  : 'bg-rose-400'
                                : 'bg-slate-200 hover:bg-slate-300'
                          }`}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      disabled={safeFocusIndex >= filteredQuestions.length - 1}
                      onClick={() => setFocusIndex((i) => Math.min(filteredQuestions.length - 1, i + 1))}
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
      )}

      {/* CHẾ ĐỘ 3: THÊM CÂU HỎI MỚI */}
      {subMode === 'add' && (
        <form onSubmit={handleCreateQuestion} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3.5">
          <h3 className="font-bold text-slate-900 text-sm sm:text-base flex items-center gap-2">
            <Plus className="w-4 h-4 text-rose-600" />
            <span>Thêm câu hỏi mới vào mục {activeTrackMeta.label}</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Chuyên đề / Môn học</label>
              <input
                type="text"
                value={newSubject}
                onChange={(e) => setNewSubject(e.target.value)}
                placeholder={track === 'jlpt' ? 'VD: JLPT N2 — Ngữ pháp' : 'VD: 刑事司法と福祉'}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Dạng câu hỏi</label>
              <select
                value={newType}
                onChange={(e) => setNewType(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
              >
                <option value="knowledge">Kiến thức (知識問題)</option>
                <option value="case_study">Tình huống / Đọc hiểu (事例問題)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Số đáp án đúng</label>
              <select
                value={newSelectCount}
                onChange={(e) => {
                  const cnt = Number(e.target.value);
                  setNewSelectCount(cnt);
                  setNewCorrectIndices(cnt === 2 ? [0, 1] : [0]);
                }}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
              >
                <option value={1}>Chọn 1 đáp án</option>
                <option value={2}>Chọn 2 đáp án</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Nội dung câu hỏi (Tiếng Nhật) *</label>
            <textarea
              rows={3}
              required
              value={newQuestionJa}
              onChange={(e) => setNewQuestionJa(e.target.value)}
              placeholder="Nhập đề bài tiếng Nhật..."
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700">
              Các phương án (tick chọn {newSelectCount} đáp án đúng):
            </label>
            {newOptions.map((val, idx) => {
              const isSelectedCorrect = newCorrectIndices.includes(idx);
              return (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={isSelectedCorrect}
                    onChange={() => {
                      if (newSelectCount === 1) {
                        setNewCorrectIndices([idx]);
                      } else if (isSelectedCorrect) {
                        setNewCorrectIndices(newCorrectIndices.filter((i) => i !== idx));
                      } else if (newCorrectIndices.length < 2) {
                        setNewCorrectIndices([...newCorrectIndices, idx]);
                      }
                    }}
                    className="rounded text-emerald-600 focus:ring-emerald-500"
                  />
                  <input
                    type="text"
                    value={val}
                    onChange={(e) => {
                      const next = [...newOptions];
                      next[idx] = e.target.value;
                      setNewOptions(next);
                    }}
                    placeholder={`Lựa chọn ${idx + 1}`}
                    className="flex-1 px-3 py-1.5 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Giải thích tiếng Nhật (解説)</label>
              <textarea
                rows={2}
                value={newExplanationJa}
                onChange={(e) => setNewExplanationJa(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Giải thích tiếng Việt</label>
              <textarea
                rows={2}
                value={newExplanationVi}
                onChange={(e) => setNewExplanationVi(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold"
          >
            Lưu câu hỏi vào {activeTrackMeta.label}
          </button>
        </form>
      )}
    </div>
  );
}
