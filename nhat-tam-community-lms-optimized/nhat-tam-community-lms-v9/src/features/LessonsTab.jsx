import React, { useState, useEffect, useMemo } from 'react';
import {
  ShieldAlert, Eye, Flag, FileText, BookOpen, Lock,
  Trash2, Plus, Search
} from 'lucide-react';
import { canUserSeeLessons } from '../lib/constants';
import { LESSON_LEVELS } from '../data/lessonsArchive';
import { TranslatableText } from '../components/TranslatableText';

export function LessonsTab({
  t,
  lessons,
  vocabList,
  currentUser,
  onAddVocab,
  onDeleteVocab,
  onOpenReport,
  showToast
}) {
  const canSeeLessons = canUserSeeLessons(currentUser);
  const [section, setSection] = useState(canSeeLessons ? 'lessons' : 'vocab');
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [lessonLevel, setLessonLevel] = useState('Tất cả');
  const [lessonQuery, setLessonQuery] = useState('');

  // State kho Từ vựng
  const [vocabQuery, setVocabQuery] = useState('');
  const [showAddVocab, setShowAddVocab] = useState(false);
  const [word, setWord] = useState('');
  const [reading, setReading] = useState('');
  const [meaning, setMeaning] = useState('');
  const [level, setLevel] = useState('N3');
  const [example, setExample] = useState('');

  useEffect(() => {
    if (!canSeeLessons && section === 'lessons') {
      setSection('vocab');
      setSelectedLesson(null);
    }
  }, [canSeeLessons, section]);

  const filteredLessons = useMemo(() => {
    const q = lessonQuery.trim().toLowerCase();
    return lessons.filter((ls) => {
      if (lessonLevel !== 'Tất cả' && ls.level !== lessonLevel) return false;
      if (!q) return true;
      return (
        ls.title.toLowerCase().includes(q) ||
        (ls.category || '').toLowerCase().includes(q) ||
        ls.objectives.toLowerCase().includes(q)
      );
    });
  }, [lessons, lessonLevel, lessonQuery]);

  const filteredVocab = useMemo(() => {
    const q = vocabQuery.trim().toLowerCase();
    if (!q) return vocabList;
    return vocabList.filter(
      (v) =>
        v.word.toLowerCase().includes(q) ||
        v.reading.toLowerCase().includes(q) ||
        v.meaning.toLowerCase().includes(q) ||
        v.level.toLowerCase().includes(q)
    );
  }, [vocabList, vocabQuery]);

  const handleSubmitVocab = (e) => {
    e.preventDefault();
    if (!word.trim() || !meaning.trim()) return;
    onAddVocab({
      word: word.trim(),
      reading: reading.trim(),
      meaning: meaning.trim(),
      level,
      example: example.trim()
    });
    setWord('');
    setReading('');
    setMeaning('');
    setExample('');
    setShowAddVocab(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {/* Thanh chuyển đổi Giáo án & Từ vựng — CHỈ hiển thị mục Giáo án khi có quyền */}
      {canSeeLessons && (
        <div className="bg-white rounded-2xl p-2 border border-slate-200/90 shadow-xs grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => setSection('lessons')}
            className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition ${
              section === 'lessons'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Lock className="w-4 h-4" />
            <span>Giáo án ({lessons.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setSection('vocab')}
            className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition ${
              section === 'vocab'
                ? 'bg-rose-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Từ vựng ({vocabList.length})</span>
          </button>
        </div>
      )}

      {/* MỤC 1: KHO GIÁO ÁN & BÀI GIẢNG (CHỈ HIỂN THỊ KHI canSeeLessons === true) */}
      {canSeeLessons && section === 'lessons' && (
        <div className="space-y-4">
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 flex items-center gap-2.5 text-xs text-amber-900">
            <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0" />
            <span>{t.watermarkNotice}</span>
          </div>

          {!selectedLesson ? (
            <>
              {/* Bộ lọc cấp độ & tìm kiếm giáo án */}
              <div className="bg-white rounded-2xl p-3.5 border border-slate-200/90 shadow-xs space-y-3">
                <div className="flex items-center gap-1.5 flex-wrap">
                  {LESSON_LEVELS.map((lv) => {
                    const active = lessonLevel === lv;
                    return (
                      <button
                        key={lv}
                        type="button"
                        onClick={() => setLessonLevel(lv)}
                        className={`px-3 py-1 rounded-full text-xs font-bold transition ${
                          active
                            ? 'bg-slate-900 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {lv}
                      </button>
                    );
                  })}
                </div>

                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={lessonQuery}
                    onChange={(e) => setLessonQuery(e.target.value)}
                    placeholder="Tìm bài giảng theo chủ đề, cấp độ (N5–N1, 介護福祉士, 社会福祉士)..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  />
                </div>
              </div>

              {filteredLessons.length === 0 ? (
                <div className="bg-white rounded-2xl p-8 border border-slate-200 text-center text-xs text-slate-500">
                  Không tìm thấy bài giảng phù hợp với từ khóa của bạn.
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3">
                  {filteredLessons.map((ls) => (
                    <div
                      key={ls.id}
                      className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700">
                            {ls.level}
                          </span>
                          {ls.category && (
                            <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                              {ls.category}
                            </span>
                          )}
                          <span className="text-[11px] text-slate-400">{ls.duration}</span>
                        </div>
                        <h3 className="font-bold text-slate-900 text-sm sm:text-base mt-1.5">{ls.title}</h3>
                        <div className="flex flex-wrap items-center gap-2 mt-1">
                          <span className="text-xs text-slate-500">{ls.updatedAt}</span>
                          {ls.pdfFilename && (
                            <span className="inline-flex items-center gap-1 text-[11px] text-rose-700 bg-rose-50 px-2 py-0.5 rounded">
                              <FileText className="w-3 h-3" />
                              {ls.pdfFilename}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            onOpenReport({
                              targetType: 'lesson_pdf',
                              targetId: ls.id,
                              targetLabel: `Giáo án: ${ls.title}`,
                              defaultCategory: 'app_bug'
                            })
                          }
                          className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl border border-slate-200 text-slate-600 hover:text-rose-600 text-xs font-semibold"
                        >
                          <Flag className="w-3.5 h-3.5" />
                          <span>Báo lỗi</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setSelectedLesson(ls)}
                          className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-3.5 py-2 rounded-xl"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Mở bài giảng</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div
              onContextMenu={(e) => {
                e.preventDefault();
                showToast('Tính năng sao chép bị vô hiệu hóa để bảo vệ bản quyền giáo án!');
              }}
              className="relative bg-white rounded-2xl p-5 sm:p-7 border border-slate-300 shadow-md overflow-hidden no-select no-print"
            >
              {/* Watermark động */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex flex-wrap items-center justify-around gap-8 opacity-[0.09] -rotate-12 select-none overflow-hidden"
              >
                {Array.from({ length: 12 }).map((_, idx) => (
                  <span key={idx} className="text-xs font-black text-rose-900 whitespace-nowrap">
                    {currentUser.name} • @{currentUser.username} • NHẤT TÂM LMS
                  </span>
                ))}
              </div>

              <div className="relative z-10 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedLesson(null)}
                    className="text-xs font-semibold text-rose-600 hover:underline"
                  >
                    ← Quay lại danh sách bài giảng
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenReport({
                        targetType: 'lesson_pdf',
                        targetId: selectedLesson.id,
                        targetLabel: `Giáo án: ${selectedLesson.title}`,
                        defaultCategory: 'app_bug'
                      })
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:underline"
                  >
                    <Flag className="w-3.5 h-3.5" />
                    <span>Báo lỗi tài liệu</span>
                  </button>
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700">
                      Bản quyền Thiện Nguyện Nhật Ngữ Nhất Tâm • {selectedLesson.level}
                    </span>
                    {selectedLesson.category && (
                      <span className="text-xs font-medium px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600">
                        {selectedLesson.category}
                      </span>
                    )}
                  </div>
                  <h2 className="font-bold text-lg sm:text-xl text-slate-900 mt-2">
                    {selectedLesson.title}
                  </h2>
                </div>

                <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200">
                  <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500 mb-1">
                    Mục tiêu bài giảng
                  </h4>
                  <TranslatableText text={selectedLesson.objectives} t={t} defaultTarget="ja" compact />
                </div>

                <div className="space-y-2.5">
                  <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500">
                    Tiến trình lên lớp chi tiết ({selectedLesson.duration})
                  </h4>
                  {selectedLesson.slides.map((step, i) => (
                    <div key={i} className="p-3 rounded-xl border border-slate-200 bg-white/80 text-xs sm:text-sm text-slate-800 leading-relaxed">
                      {step}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* MỤC 2: KHO TỪ VỰNG */}
      {(!canSeeLessons || section === 'vocab') && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-xs space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-bold text-slate-900 text-base">
                  Kho Từ Vựng Cá Nhân ({vocabList.length} từ)
                </h2>
                <p className="text-xs text-slate-500">
                  Lưu từ vựng từ Gia sư Ngọc Lâm hoặc tự thêm ghi chú để ôn tập nhanh.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddVocab((v) => !v)}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Thêm từ mới</span>
              </button>
            </div>

            {showAddVocab && (
              <form onSubmit={handleSubmitVocab} className="pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input
                  type="text"
                  required
                  value={word}
                  onChange={(e) => setWord(e.target.value)}
                  placeholder="Từ vựng / Kanji *"
                  className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
                <input
                  type="text"
                  value={reading}
                  onChange={(e) => setReading(e.target.value)}
                  placeholder="Cách đọc (Hiragana)"
                  className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
                <input
                  type="text"
                  required
                  value={meaning}
                  onChange={(e) => setMeaning(e.target.value)}
                  placeholder="Nghĩa tiếng Việt *"
                  className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
                <select
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                >
                  <option value="N5">N5</option>
                  <option value="N4">N4</option>
                  <option value="N3">N3</option>
                  <option value="N2">N2</option>
                  <option value="N1">N1</option>
                  <option value="福祉">社会福祉士</option>
                  <option value="介護">介護福祉士</option>
                </select>
                <input
                  type="text"
                  value={example}
                  onChange={(e) => setExample(e.target.value)}
                  placeholder="Câu ví dụ tiếng Nhật (tùy chọn)"
                  className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
                <button
                  type="submit"
                  className="sm:col-span-2 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
                >
                  Lưu vào sổ tay từ vựng
                </button>
              </form>
            )}

            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={vocabQuery}
                onChange={(e) => setVocabQuery(e.target.value)}
                placeholder="Tìm từ vựng theo Kanji, Hiragana, nghĩa hoặc cấp độ..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {filteredVocab.map((v) => (
              <div key={v.id} className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-rose-50 text-rose-700">
                      {v.level}
                    </span>
                    <h3 className="font-bold text-lg text-slate-900 mt-1">{v.word}</h3>
                    <p className="text-xs text-indigo-600 font-medium">{v.reading}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteVocab(v.id)}
                    className="text-slate-400 hover:text-rose-600 p-1"
                    title="Xóa từ"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs sm:text-sm font-medium text-slate-800">{v.meaning}</p>
                {v.example && (
                  <div className="pt-2 border-t border-slate-100">
                    <TranslatableText
                      text={v.example}
                      t={t}
                      defaultTarget="vi"
                      compact
                      className="text-xs text-slate-600 italic"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
