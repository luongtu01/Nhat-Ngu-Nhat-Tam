import React, { useState, useMemo, useEffect } from 'react';
import {
  ArrowLeft, BookOpen, Eye, EyeOff, Languages, MessageSquare, Plus, RotateCcw,
  Save, Search, Sparkles, Trash2, Users, X, ZoomIn, ZoomOut
} from 'lucide-react';
import { KAIWA_LESSONS_2026, KAIWA_TIERS } from '../data/kaiwaLessonsData';
import {
  MEMBER_TYPES,
  getEffectiveSystemRole,
  isAnyAdminRole
} from '../lib/constants';
import {
  getCachedKaiwaOverrides,
  mergeKaiwaLessonWithOverride,
  resetKaiwaOverride,
  saveKaiwaOverride,
  subscribeKaiwaOverrides
} from '../lib/contentTextOverridesService';
import { RubyText, RubyToggleControl, useRubyEnabled } from '../components/RubyText';

const FONT_STEPS = [
  { label: 'Nhỏ', jaCls: 'text-sm leading-8', viCls: 'text-xs leading-6' },
  { label: 'Vừa', jaCls: 'text-base sm:text-lg leading-9', viCls: 'text-xs sm:text-sm leading-6' },
  { label: 'Lớn', jaCls: 'text-lg sm:text-xl leading-10', viCls: 'text-sm sm:text-base leading-7' }
];

export function KaiwaLessonsSection({
  currentUser = null,
  onBack = null,
  showToast
}) {
  const canEditKaiwa = Boolean(
    currentUser &&
      (currentUser.memberType === MEMBER_TYPES.TEACHER ||
        isAnyAdminRole(getEffectiveSystemRole(currentUser)))
  );

  const [kaiwaOverrides, setKaiwaOverrides] = useState(() => getCachedKaiwaOverrides());
  const [selectedTier, setSelectedTier] = useState('ALL');
  const [selectedLessonId, setSelectedLessonId] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showDialogues, setShowDialogues] = useState([true, true]);
  const [showRuby, toggleRubyMode] = useRubyEnabled(true);
  const [showVi, setShowVi] = useState(true);
  const [fontIdx, setFontIdx] = useState(1);

  const [pendingConfirmEdit, setPendingConfirmEdit] = useState(null);
  const [editDraft, setEditDraft] = useState(null);
  const [savingEdit, setSavingEdit] = useState(false);

  useEffect(() => subscribeKaiwaOverrides(setKaiwaOverrides), []);



  const mergedLessons = useMemo(
    () =>
      KAIWA_LESSONS_2026.map((l) =>
        mergeKaiwaLessonWithOverride(l, kaiwaOverrides[l.id])
      ),
    [kaiwaOverrides]
  );

  const filteredLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return mergedLessons.filter((l) => {
      if (selectedTier !== 'ALL' && l.tier !== selectedTier) return false;
      if (!q) return true;
      return (
        (l.titleJa || '').toLowerCase().includes(q) ||
        (l.titleVi || '').toLowerCase().includes(q) ||
        (l.topic || '').toLowerCase().includes(q) ||
        (l.grammar || '').toLowerCase().includes(q) ||
        (l.vocab || '').toLowerCase().includes(q) ||
        (l.code || '').toLowerCase().includes(q)
      );
    });
  }, [mergedLessons, selectedTier, searchQuery]);

  const activeLesson = useMemo(
    () => mergedLessons.find((l) => l.id === selectedLessonId) || null,
    [mergedLessons, selectedLessonId]
  );

  const openEditorAfterConfirm = (payload) => {
    const lesson = payload?.lesson || payload;
    const dlgIdx = typeof payload?.dlgIdx === 'number' ? payload.dlgIdx : 0;
    if (!canEditKaiwa || !lesson) return;
    const list = Array.isArray(lesson.dialogues) && lesson.dialogues.length >= 2
      ? lesson.dialogues
      : [lesson.dialogue || [], []];
    const targetLines = Array.isArray(list[dlgIdx]) ? list[dlgIdx] : [];
    setEditDraft({
      id: lesson.id,
      dlgIdx,
      allDialogues: list.map((d) => (Array.isArray(d) ? d.map((l) => ({ ...l })) : [])),
      code: lesson.code,
      titleJa: lesson.titleJa || '',
      titleVi: lesson.titleVi || '',
      goalVi: lesson.goalVi || '',
      dialogue: targetLines.map((line) => ({
        speaker: line.speaker || '',
        ja: line.ja || '',
        vi: line.vi || ''
      }))
    });
    setPendingConfirmEdit(null);
  };

  const handleSaveKaiwaEdit = async (e) => {
    e.preventDefault();
    if (!canEditKaiwa || !editDraft || savingEdit) return;
    setSavingEdit(true);
    try {
      const cleanedDialogue = (editDraft.dialogue || [])
        .map((line) => ({
          speaker: String(line.speaker || '').trim() || 'A',
          ja: String(line.ja || '').trim(),
          vi: String(line.vi || '').trim()
        }))
        .filter((line) => line.ja);

      const nextDialogues = [0, 1].map((idx) =>
        idx === (editDraft.dlgIdx || 0)
          ? cleanedDialogue
          : (editDraft.allDialogues?.[idx] || [])
      );
      const ok = await saveKaiwaOverride(
        editDraft.id,
        {
          titleJa: editDraft.titleJa.trim(),
          titleVi: editDraft.titleVi.trim(),
          goalVi: editDraft.goalVi.trim(),
          dialogue: nextDialogues[0],
          dialogues: nextDialogues
        },
        currentUser?.name || currentUser?.username || 'Giáo viên'
      );
      setEditDraft(null);
      if (showToast) {
        showToast(ok ? '✓ Đã lưu chỉnh sửa hội thoại mẫu Kaiwa!' : 'Đã lưu cục bộ (chưa đồng bộ được đám mây).');
      }
    } finally {
      setSavingEdit(false);
    }
  };

  const handleResetKaiwaEdit = async () => {
    if (!canEditKaiwa || !editDraft || savingEdit) return;
    setSavingEdit(true);
    try {
      await resetKaiwaOverride(editDraft.id, currentUser?.name || 'Giáo viên');
      setEditDraft(null);
      if (showToast) showToast('↺ Đã khôi phục đoạn hội thoại mẫu về nguyên bản.');
    } finally {
      setSavingEdit(false);
    }
  };

  const fontCfg = FONT_STEPS[fontIdx] || FONT_STEPS[1];

  if (activeLesson) {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              setSelectedLessonId('');
              setShowDialogues([true, true]);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 shadow-2xs transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Danh sách Giáo án Kaiwa</span>
          </button>

          <div className="flex items-center gap-1.5">
            <div className="inline-flex items-center gap-1 bg-white border border-slate-200 rounded-xl px-2 py-1 shadow-2xs">
              <button
                type="button"
                disabled={fontIdx <= 0}
                onClick={() => setFontIdx((i) => Math.max(0, i - 1))}
                title="Giảm cỡ chữ"
                className="p-1 rounded-lg hover:bg-slate-100 disabled:opacity-35 text-slate-700"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="text-[11px] font-bold text-slate-600 px-1">{fontCfg.label}</span>
              <button
                type="button"
                disabled={fontIdx >= FONT_STEPS.length - 1}
                onClick={() => setFontIdx((i) => Math.min(FONT_STEPS.length - 1, i + 1))}
                title="Tăng cỡ chữ"
                className="p-1 rounded-lg hover:bg-slate-100 disabled:opacity-35 text-slate-700"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Header bài giảng Kaiwa */}
        <div className="rounded-3xl p-5 text-white bg-gradient-to-br from-teal-700 via-emerald-700 to-teal-800 shadow-md space-y-3">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-white/25">
                {activeLesson.code}
              </span>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-950/35">
                {activeLesson.topic}
              </span>
            </div>
            <h2 className="font-black text-lg sm:text-xl leading-snug">
              <RubyText text={activeLesson.titleJa} level="N4" enabled={showRuby} />
            </h2>
            <p className="text-xs sm:text-sm text-white/90 font-semibold">{activeLesson.titleVi}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            {/* Bật / Tắt ふりがな (Ruby) */}
            <div className="inline-flex items-center gap-1.5 bg-slate-950/30 border border-white/20 rounded-xl px-2.5 py-1 text-xs">
              <span className="font-bold text-white/95">ふりがな (Ruby):</span>
              <button
                type="button"
                onClick={() => toggleRubyMode(true)}
                className={`px-2 py-0.5 rounded-lg font-extrabold transition ${
                  showRuby ? 'bg-amber-300 text-slate-950 shadow-xs' : 'text-white/80 hover:bg-white/15'
                }`}
              >
                Bật
              </button>
              <button
                type="button"
                onClick={() => toggleRubyMode(false)}
                className={`px-2 py-0.5 rounded-lg font-extrabold transition ${
                  !showRuby ? 'bg-white text-slate-900 shadow-xs' : 'text-white/80 hover:bg-white/15'
                }`}
              >
                Tắt
              </button>
            </div>

            {/* Bật / Tắt Dịch tiếng Việt */}
            <div className="inline-flex items-center gap-1.5 bg-slate-950/30 border border-white/20 rounded-xl px-2.5 py-1 text-xs">
              <Languages className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span className="font-bold text-white/95 hidden sm:inline">Dịch tiếng Việt:</span>
              <button
                type="button"
                onClick={() => setShowVi(true)}
                className={`px-2 py-0.5 rounded-lg font-extrabold transition ${
                  showVi ? 'bg-emerald-400 text-slate-950 shadow-xs' : 'text-white/80 hover:bg-white/15'
                }`}
              >
                Bật
              </button>
              <button
                type="button"
                onClick={() => setShowVi(false)}
                className={`px-2 py-0.5 rounded-lg font-extrabold transition ${
                  !showVi ? 'bg-white text-slate-900 shadow-xs' : 'text-white/80 hover:bg-white/15'
                }`}
              >
                Tắt
              </button>
            </div>
          </div>
        </div>

        {/* Mục tiêu, Ngữ pháp & Từ vựng trọng tâm */}
        <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
            <Sparkles className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
            <p>
              <strong className="text-slate-900">Mục tiêu bài giảng:</strong> {activeLesson.goalVi}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {activeLesson.grammar && (
              <div className="p-3 rounded-2xl bg-indigo-50/70 border border-indigo-100 space-y-1">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-700 flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Ngữ pháp trọng tâm (文法)</span>
                </p>
                <p className="text-xs sm:text-sm font-bold text-slate-900 leading-relaxed">
                  <RubyText text={activeLesson.grammar} level="N4" enabled={showRuby} />
                </p>
              </div>
            )}
            {activeLesson.vocab && (
              <div className="p-3 rounded-2xl bg-teal-50/70 border border-teal-100 space-y-1">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-teal-700">
                  Từ vựng gợi ý (言葉)
                </p>
                <p className="text-xs sm:text-sm font-bold text-slate-900 leading-relaxed">
                  <RubyText text={activeLesson.vocab} level="N4" enabled={showRuby} />
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Tình huống đóng vai (ロールプレイ 1 & 2) */}
        {Array.isArray(activeLesson.roleplays) && activeLesson.roleplays.length > 0 && (
          <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200 shadow-xs space-y-3">
            <h3 className="font-extrabold text-slate-900 text-sm sm:text-base flex items-center gap-2">
              <Users className="w-4 h-4 text-indigo-600" />
              <span>Tình huống thực hành trên lớp (ロールプレイ)</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeLesson.roleplays.map((rp, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5 text-xs sm:text-sm">
                  <p className="font-extrabold text-indigo-800">{rp.title}</p>
                  <div className="space-y-0.5">
                    <p className="text-slate-900 font-semibold leading-[2.05]">
                      <strong className="text-indigo-700 mr-1">A：</strong>
                      <RubyText text={rp.roleAJa || rp.roleA} level="N4" enabled={showRuby} />
                    </p>
                    {showVi && rp.roleAVi && (
                      <p className="text-[11px] sm:text-xs text-slate-500">🇻🇳 {rp.roleAVi}</p>
                    )}
                  </div>
                  <div className="space-y-0.5 pt-1 border-t border-slate-200/70">
                    <p className="text-slate-900 font-semibold leading-[2.05]">
                      <strong className="text-teal-700 mr-1">B：</strong>
                      <RubyText text={rp.roleBJa || rp.roleB} level="N4" enabled={showRuby} />
                    </p>
                    {showVi && rp.roleBVi && (
                      <p className="text-[11px] sm:text-xs text-slate-500">🇻🇳 {rp.roleBVi}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 2 Đoạn hội thoại mẫu ứng với 2 tình huống ロールプレイ１ & ロールプレイ２ */}
        {[0, 1].map((dlgIdx) => {
          const lessonDialogues = Array.isArray(activeLesson.dialogues) && activeLesson.dialogues.length >= 2
            ? activeLesson.dialogues
            : [activeLesson.dialogue || [], []];
          const lines = Array.isArray(lessonDialogues[dlgIdx]) ? lessonDialogues[dlgIdx] : [];
          const isShown = Boolean(showDialogues[dlgIdx]);
          const rpMeta = activeLesson.roleplays?.[dlgIdx];
          const rpTitle = rpMeta?.title || `ロールプレイ${dlgIdx === 0 ? '１' : '２'}`;

          return (
            <div key={dlgIdx} className="bg-white rounded-3xl p-4 sm:p-6 border border-slate-200 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2 flex-wrap min-w-0">
                  <MessageSquare className={`w-5 h-5 shrink-0 ${dlgIdx === 0 ? 'text-teal-600' : 'text-indigo-600'}`} />
                  <h3 className="font-extrabold text-slate-900 text-sm sm:text-base">
                    Đoạn hội thoại mẫu {dlgIdx + 1}
                  </h3>
                  <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${dlgIdx === 0 ? 'bg-teal-50 text-teal-800 border border-teal-200' : 'bg-indigo-50 text-indigo-800 border border-indigo-200'}`}>
                    <RubyText text={rpTitle} level="N4" enabled={showRuby} />
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setShowDialogues((prev) =>
                        prev.map((val, i) => (i === dlgIdx ? !val : val))
                      )
                    }
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold border transition ${
                      isShown
                        ? 'bg-slate-900 text-white border-slate-900 hover:bg-slate-800'
                        : 'bg-teal-50 text-teal-800 border-teal-200 hover:bg-teal-100'
                    }`}
                  >
                    {isShown ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>{isShown ? 'Ẩn hội thoại' : 'Hiện hội thoại'}</span>
                  </button>

                  {canEditKaiwa && (
                    <button
                      type="button"
                      onClick={() => setPendingConfirmEdit({ lesson: activeLesson, dlgIdx })}
                      title={`Chỉnh sửa đoạn hội thoại mẫu ${dlgIdx + 1}`}
                      aria-label={`Chỉnh sửa đoạn hội thoại mẫu ${dlgIdx + 1}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-slate-950 border-2 border-amber-700/35 shadow-md ring-2 ring-amber-200/80 text-xs font-black transition active:scale-95"
                    >
                      <span className="text-base leading-none">✍️</span>
                      <span>Sửa</span>
                    </button>
                  )}
                </div>
              </div>

              {!isShown ? (
                <div className="py-8 px-4 rounded-2xl bg-slate-50 border border-dashed border-slate-300 text-center space-y-2">
                  <p className="text-sm font-bold text-slate-700">
                    Đoạn hội thoại mẫu đang được ẩn để học viên luyện nói tự nhiên
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      setShowDialogues((prev) =>
                        prev.map((val, i) => (i === dlgIdx ? true : val))
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-extrabold transition"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Hiện hội thoại mẫu</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {lines.map((line, idx) => {
                    const isFirstSpeaker = idx % 2 === 0;
                    const primaryTone = dlgIdx === 0
                      ? (isFirstSpeaker ? 'bg-teal-50/50 border-teal-200/80' : 'bg-slate-50 border-slate-200/80')
                      : (isFirstSpeaker ? 'bg-indigo-50/50 border-indigo-200/80' : 'bg-slate-50 border-slate-200/80');
                    const badgeTone = dlgIdx === 0
                      ? (isFirstSpeaker ? 'bg-teal-600 text-white' : 'bg-slate-800 text-white')
                      : (isFirstSpeaker ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-white');
                    return (
                      <div key={idx} className={`p-3.5 sm:p-4 rounded-2xl border space-y-1 ${primaryTone}`}>
                        <span className={`inline-block text-[11px] font-black px-2.5 py-0.5 rounded-lg ${badgeTone}`}>
                          {line.speaker}
                        </span>
                        <p className={`font-bold text-slate-900 ${fontCfg.jaCls}`}>
                          <RubyText text={line.ja} level="N4" enabled={showRuby} />
                        </p>
                        {showVi && line.vi && (
                          <p className={`text-slate-600 font-medium ${fontCfg.viCls}`}>
                            🇻🇳 {line.vi}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        {/* Hộp thoại XÁC NHẬN LẠI trước khi chỉnh sửa hội thoại mẫu */}
        {canEditKaiwa && pendingConfirmEdit && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Xác nhận chỉnh sửa đoạn hội thoại mẫu"
            className="fixed inset-0 z-[110] bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-amber-200 space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-xl shrink-0">
                    ✍️
                  </span>
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                      Xác nhận chỉnh sửa hội thoại mẫu
                    </h4>
                    <p className="text-xs text-amber-700 font-semibold">{pendingConfirmEdit.lesson?.code || pendingConfirmEdit.code} • Hội thoại mẫu {(pendingConfirmEdit.dlgIdx ?? 0) + 1}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setPendingConfirmEdit(null)}
                  className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                Bạn có chắc chắn muốn mở trình chỉnh sửa đoạn hội thoại mẫu của bài giảng này không? Các thay đổi sau khi lưu sẽ được cập nhật trực tiếp lên hệ thống.
              </p>
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setPendingConfirmEdit(null)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={() => openEditorAfterConfirm(pendingConfirmEdit)}
                  className="flex-1 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 text-xs sm:text-sm font-black transition"
                >
                  Xác nhận chỉnh sửa
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal Chỉnh sửa đoạn hội thoại mẫu */}
        {canEditKaiwa && editDraft && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Chỉnh sửa giáo án Kaiwa"
            className="fixed inset-0 z-[115] bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
          >
            <form
              onSubmit={handleSaveKaiwaEdit}
              className="bg-white rounded-3xl max-w-3xl w-full max-h-[90dvh] flex flex-col overflow-hidden shadow-2xl border border-amber-300"
            >
              <div className="px-5 py-3.5 bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-lg">✍️</span>
                  <h4 className="font-black text-sm sm:text-base truncate">
                    Chỉnh sửa hội thoại mẫu {(editDraft.dlgIdx ?? 0) + 1} — {editDraft.code}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setEditDraft(null)}
                  className="p-1.5 rounded-xl bg-black/10 hover:bg-black/20 transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 overflow-y-auto space-y-4 flex-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Tiêu đề tiếng Nhật</label>
                    <input
                      type="text"
                      value={editDraft.titleJa}
                      onChange={(e) => setEditDraft((d) => ({ ...d, titleJa: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Tiêu đề tiếng Việt</label>
                    <input
                      type="text"
                      value={editDraft.titleVi}
                      onChange={(e) => setEditDraft((d) => ({ ...d, titleVi: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Mục tiêu bài giảng</label>
                  <input
                    type="text"
                    value={editDraft.goalVi}
                    onChange={(e) => setEditDraft((d) => ({ ...d, goalVi: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <div className="space-y-3 pt-2 border-t border-slate-200">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                      Các lượt hội thoại ({editDraft.dialogue.length})
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setEditDraft((d) => ({
                          ...d,
                          dialogue: [...d.dialogue, { speaker: 'A', ja: '', vi: '' }]
                        }))
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-800 text-xs font-bold"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Thêm lượt thoại</span>
                    </button>
                  </div>

                  {editDraft.dialogue.map((line, idx) => (
                    <div key={idx} className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <input
                          type="text"
                          value={line.speaker}
                          onChange={(e) => {
                            const val = e.target.value;
                            setEditDraft((d) => ({
                              ...d,
                              dialogue: d.dialogue.map((l, i) => (i === idx ? { ...l, speaker: val } : l))
                            }));
                          }}
                          placeholder="Tên nhân vật..."
                          className="w-36 px-2.5 py-1 rounded-lg border border-slate-300 bg-white text-xs font-bold"
                        />
                        {editDraft.dialogue.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              setEditDraft((d) => ({
                                ...d,
                                dialogue: d.dialogue.filter((_, i) => i !== idx)
                              }))
                            }
                            className="p-1 text-rose-500 hover:bg-rose-50 rounded-lg"
                            title="Xóa lượt thoại này"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      <textarea
                        rows={2}
                        value={line.ja}
                        onChange={(e) => {
                          const val = e.target.value;
                          setEditDraft((d) => ({
                            ...d,
                            dialogue: d.dialogue.map((l, i) => (i === idx ? { ...l, ja: val } : l))
                          }));
                        }}
                        placeholder="Lời thoại tiếng Nhật..."
                        className="w-full px-3 py-1.5 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm"
                      />
                      <textarea
                        rows={2}
                        value={line.vi}
                        onChange={(e) => {
                          const val = e.target.value;
                          setEditDraft((d) => ({
                            ...d,
                            dialogue: d.dialogue.map((l, i) => (i === idx ? { ...l, vi: val } : l))
                          }));
                        }}
                        placeholder="Bản dịch tiếng Việt..."
                        className="w-full px-3 py-1.5 rounded-xl border border-emerald-300 bg-emerald-50/40 text-xs sm:text-sm"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 shrink-0">
                {kaiwaOverrides[editDraft.id] ? (
                  <button
                    type="button"
                    disabled={savingEdit}
                    onClick={handleResetKaiwaEdit}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Khôi phục bản gốc</span>
                  </button>
                ) : (
                  <span />
                )}

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditDraft(null)}
                    className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold transition"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    disabled={savingEdit}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-500 disabled:opacity-50 text-slate-950 text-xs sm:text-sm font-black shadow-xs transition"
                  >
                    <Save className="w-4 h-4" />
                    <span>{savingEdit ? 'Đang lưu...' : 'Lưu thay đổi'}</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 shadow-2xs transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Quay lại Giáo án bài giảng</span>
          </button>
        )}
      </div>

      <div className="rounded-3xl p-5 text-white bg-gradient-to-br from-teal-700 via-emerald-700 to-slate-900 shadow-md space-y-2">
        <div className="flex items-center gap-2">
          <span className="text-2xl">💬</span>
          <div>
            <h2 className="font-black text-lg sm:text-xl">Giáo án Kaiwa theo chủ đề</h2>
            <p className="text-xs sm:text-sm text-teal-100">
              Trọn bộ 6 tuần: N3A • N3B • N3C
            </p>
          </div>
        </div>
      </div>

      {/* Bộ lọc N3A / N3B / N3C + Bật/Tắt Ruby */}
      <div className="flex flex-wrap items-center justify-between gap-2">
      <div className="flex flex-wrap gap-1.5">
        {KAIWA_TIERS.map((tier) => {
          const count =
            tier.id === 'ALL'
              ? mergedLessons.length
              : mergedLessons.filter((l) => l.tier === tier.id).length;
          return (
            <button
              key={tier.id}
              type="button"
              onClick={() => setSelectedTier(tier.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition ${
                selectedTier === tier.id
                  ? 'bg-teal-700 text-white border-teal-700 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-teal-50'
              }`}
            >
              {tier.label} ({count})
            </button>
          );
        })}
      </div>
      <RubyToggleControl enabled={showRuby} onChange={toggleRubyMode} />
      </div>

      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Tìm bài giảng Kaiwa theo chủ đề, ngữ pháp hoặc từ vựng..."
          className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 bg-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {filteredLessons.map((lesson) => (
          <button
            key={lesson.id}
            type="button"
            onClick={() => {
              setSelectedLessonId(lesson.id);
              setShowDialogues([true, true]);
            }}
            className="bg-white hover:border-teal-400 hover:shadow-md border border-slate-200 rounded-2xl p-4 text-left transition flex flex-col justify-between gap-2.5 group"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-lg bg-teal-50 text-teal-800 border border-teal-200/70">
                  {lesson.code}
                </span>
                <span className="text-[11px] font-semibold text-slate-500">{lesson.topic}</span>
              </div>
              <h3 className="font-extrabold text-slate-900 text-sm leading-[1.9] group-hover:text-teal-700 transition">
                <RubyText text={lesson.titleJa} level="N4" enabled={showRuby} />
              </h3>
              <p className="text-xs text-slate-600 line-clamp-2">{lesson.titleVi}</p>
            </div>
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-teal-700">
              <span className="truncate max-w-[68%] text-[11px] text-slate-500 font-semibold">
                {lesson.grammar}
              </span>
              <span className="shrink-0">Mở bài →</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
