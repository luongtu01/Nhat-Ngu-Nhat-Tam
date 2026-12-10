import React, { useState, useEffect, useMemo } from 'react';
import {
  Eye, FileText, BookOpen, Lock,
  Trash2, Plus, Search, ArrowLeft, FolderPlus, ChevronRight
} from 'lucide-react';
import { canUserAccessDocumentVault, canUserSeeLessons, canUserSeeMaterialsTab, getEffectiveSystemRole, isSuperOrDeputy } from '../lib/constants';
import { DocumentVaultSection } from './DocumentVaultSection';
import { LESSON_LEVELS } from '../data/lessonsArchive';
import { TOPIC_COLOR_STYLES } from '../data/vocabTopics';
import { TranslatableText } from '../components/TranslatableText';

const COLOR_OPTIONS = ['rose', 'emerald', 'indigo', 'teal', 'amber', 'purple'];
const EMOJI_OPTIONS = ['📌', '🌸', '📘', '🩺', '⚖️', '🗣️', '🇯🇵', '⭐'];

export function LessonsTab({
  t,
  lessons,
  users,
  vaultFolders,
  vaultFiles,
  hasMoreVaultFiles = false,
  loadingMoreVaultFiles = false,
  onLoadMoreVaultFiles,
  vocabTopics,
  vocabList,
  currentUser,
  onCreateVaultFolder,
  onDeleteVaultFolder,
  onUploadVaultFile,
  onUpdateVaultFile,
  onDeleteVaultFile,
  onToggleVaultPermission,
  forcedSubTab = null,
  onRequestVaultAccess,
  onRespondVaultRequest,
  onShareVaultFileToWelfare,
  onAddVocabTopic,
  onDeleteVocabTopic,
  onAddVocab,
  onDeleteVocab,
  showToast
}) {
  const canSeeLessons = canUserSeeLessons(currentUser);
  const canAccessVault = canUserAccessDocumentVault(currentUser);
  const canSeeMaterials = canUserSeeMaterialsTab(currentUser);
  const canCopyLessonContent = isSuperOrDeputy(getEffectiveSystemRole(currentUser));

  const [section, setSection] = useState(canSeeMaterials ? 'lessons' : 'vocab');
  // Bên trong mục "Giáo án": chuyển đổi giữa "Kho tài liệu" (giống Google Drive) và "Bài giảng"
  const hasLessonPlans = Array.isArray(lessons) && lessons.length > 0;
  const [lessonsSubTab, setLessonsSubTab] = useState(canAccessVault && (!canSeeLessons || !hasLessonPlans) ? 'vault' : 'plans');
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [lessonLevel, setLessonLevel] = useState('Tất cả');
  const [lessonQuery, setLessonQuery] = useState('');

  // State Từ vựng theo chủ đề (mỗi chủ đề 1 giao diện riêng + chủ đề tùy chỉnh cá nhân)
  const [selectedTopicId, setSelectedTopicId] = useState(null);
  const [vocabQuery, setVocabQuery] = useState('');
  const [showAddTopic, setShowAddTopic] = useState(false);
  const [newTopicName, setNewTopicName] = useState('');
  const [newTopicDesc, setNewTopicDesc] = useState('');
  const [newTopicColor, setNewTopicColor] = useState('purple');
  const [newTopicEmoji, setNewTopicEmoji] = useState('📌');

  const [showAddVocab, setShowAddVocab] = useState(false);
  const [word, setWord] = useState('');
  const [reading, setReading] = useState('');
  const [meaning, setMeaning] = useState('');
  const [level, setLevel] = useState('N3');
  const [example, setExample] = useState('');
  const [targetTopicId, setTargetTopicId] = useState('');

  useEffect(() => {
    if (forcedSubTab === 'vault' && canAccessVault) {
      setSection('lessons');
      setLessonsSubTab('vault');
      setSelectedLesson(null);
    }
  }, [forcedSubTab, canAccessVault]);

  useEffect(() => {
    if (!canSeeMaterials && section === 'lessons') {
      setSection('vocab');
      setSelectedLesson(null);
    }
    if ((!canSeeLessons || !hasLessonPlans) && canAccessVault && lessonsSubTab === 'plans') {
      setLessonsSubTab('vault');
    }
  }, [canSeeMaterials, canSeeLessons, hasLessonPlans, canAccessVault, section, lessonsSubTab]);

  const activeTopic = useMemo(
    () => vocabTopics.find((tp) => tp.id === selectedTopicId) || null,
    [vocabTopics, selectedTopicId]
  );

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

  const wordsInActiveTopic = useMemo(() => {
    if (!selectedTopicId) return [];
    const q = vocabQuery.trim().toLowerCase();
    return vocabList
      .filter((v) => (v.topicId || 'topic_daily') === selectedTopicId)
      .filter((v) => {
        if (!q) return true;
        return (
          v.word.toLowerCase().includes(q) ||
          (v.reading || '').toLowerCase().includes(q) ||
          v.meaning.toLowerCase().includes(q) ||
          (v.level || '').toLowerCase().includes(q)
        );
      });
  }, [vocabList, selectedTopicId, vocabQuery]);

  const handleCreateTopic = (e) => {
    e.preventDefault();
    if (!newTopicName.trim()) return;
    const createdId = onAddVocabTopic({
      name: newTopicName.trim(),
      description: newTopicDesc.trim() || 'Chủ đề từ vựng cá nhân tùy chỉnh',
      icon: newTopicEmoji,
      colorKey: newTopicColor
    });
    setNewTopicName('');
    setNewTopicDesc('');
    setShowAddTopic(false);
    if (createdId) {
      setSelectedTopicId(createdId);
    }
  };

  const handleSubmitVocab = (e) => {
    e.preventDefault();
    if (!word.trim() || !meaning.trim()) return;
    const chosenTopic = selectedTopicId || targetTopicId || vocabTopics[0]?.id || 'topic_daily';
    onAddVocab({
      topicId: chosenTopic,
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
    <div className="max-w-4xl mx-auto space-y-4">
      {/* Thanh chuyển đổi Giáo án (gồm Bài giảng & Kho tài liệu) và Từ vựng theo chủ đề */}
      {canSeeMaterials && (
        <div className="bg-white/95 rounded-2xl p-2 border border-slate-200/90 shadow-xs grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => setSection('lessons')}
            className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition ${
              section === 'lessons'
                ? 'bg-blue-900 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Lock className="w-4 h-4" />
            <span>{t.lessons.lessonsTab}</span>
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
            <span>{t.lessons.vocabTab} ({vocabList.length})</span>
          </button>
        </div>
      )}

      {/* MỤC 1: GIÁO ÁN (BÊN TRONG GỒM "BÀI GIẢNG" VÀ "KHO TÀI LIỆU") */}
      {canSeeMaterials && section === 'lessons' && (
        <div className="space-y-4">
          {/* Sub-tab chọn Bài giảng / Kho tài liệu ngay bên trong mục Giáo án (ẩn tab bài giảng khi đã xoá giáo án mẫu) */}
          {canSeeLessons && hasLessonPlans && (
          <div className="bg-white/95 rounded-2xl p-1.5 border border-slate-200 shadow-xs flex items-center gap-1.5">
            {canSeeLessons && (
              <button
                type="button"
                onClick={() => setLessonsSubTab('plans')}
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition ${
                  lessonsSubTab === 'plans'
                    ? 'bg-blue-900 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Giáo án bài giảng ({lessons.length})</span>
              </button>
            )}
            {canAccessVault && (
              <button
                type="button"
                onClick={() => {
                  setLessonsSubTab('vault');
                  setSelectedLesson(null);
                }}
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition ${
                  lessonsSubTab === 'vault'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <span className="text-base leading-none" aria-hidden="true">📚</span>
                <span>{t.lessons.vaultTab || 'Kho tài liệu'} ({(vaultFiles || []).length})</span>
              </button>
            )}
          </div>
          )}

          {lessonsSubTab === 'vault' && canAccessVault ? (
            <DocumentVaultSection
              t={t}
              currentUser={currentUser}
              users={users}
              vaultFolders={vaultFolders}
              vaultFiles={vaultFiles}
              hasMoreVaultFiles={hasMoreVaultFiles}
              loadingMoreVaultFiles={loadingMoreVaultFiles}
              onLoadMoreVaultFiles={onLoadMoreVaultFiles}
              onCreateVaultFolder={onCreateVaultFolder}
              onDeleteVaultFolder={onDeleteVaultFolder}
              onUploadVaultFile={onUploadVaultFile}
              onUpdateVaultFile={onUpdateVaultFile}
              onDeleteVaultFile={onDeleteVaultFile}
              onToggleVaultPermission={onToggleVaultPermission}
              onRequestVaultAccess={onRequestVaultAccess}
              onRespondVaultRequest={onRespondVaultRequest}
              onShareVaultFileToWelfare={onShareVaultFileToWelfare}
              showToast={showToast}
            />
          ) : canSeeLessons ? (
            !selectedLesson ? (
            <>
              <div className="bg-white/95 rounded-2xl p-3.5 border border-slate-200/90 shadow-xs space-y-3">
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
                            ? 'bg-blue-900 text-white'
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
                <div className="bg-white/95 rounded-2xl p-8 border border-slate-200 text-center text-xs text-slate-500">
                  Không tìm thấy bài giảng phù hợp với từ khóa của bạn.
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3">
                  {filteredLessons.map((ls) => (
                    <div
                      key={ls.id}
                      className="bg-white/95 rounded-2xl p-4 border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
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
                          onClick={() => setSelectedLesson(ls)}
                          className="inline-flex items-center gap-1.5 bg-blue-900 hover:bg-blue-800 text-white text-xs font-semibold px-3.5 py-2 rounded-xl"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>{t.lessons.openLesson}</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div
              onContextMenu={
                canCopyLessonContent
                  ? undefined
                  : (e) => {
                      e.preventDefault();
                    }
              }
              className={`relative bg-white rounded-2xl p-5 sm:p-7 border border-slate-300 shadow-md overflow-hidden no-print ${
                canCopyLessonContent ? '' : 'no-select'
              }`}
            >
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
                    {t.lessons.backToLessons}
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
            )
          ) : null}
        </div>
      )}

      {/* MỤC 2: KHO TỪ VỰNG CÁ NHÂN THEO CHỦ ĐỀ (GIAO DIỆN RIÊNG CHO TỪNG CHỦ ĐỀ) */}
      {(!canSeeMaterials || section === 'vocab') && (
        activeTopic ? (
          // === GIAO DIỆN RIÊNG CỦA TỪNG CHỦ ĐỀ ===
          <div className="space-y-4">
            {(() => {
              const style = TOPIC_COLOR_STYLES[activeTopic.colorKey] || TOPIC_COLOR_STYLES.rose;
              return (
                <section className={`rounded-2xl bg-gradient-to-br ${style.header} text-white p-5 shadow-md space-y-3`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedTopicId(null);
                        setVocabQuery('');
                        setShowAddVocab(false);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-bold bg-white/15 hover:bg-white/25 px-3 py-1.5 rounded-xl transition"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Tất cả chủ đề</span>
                    </button>

                    <div className="flex items-center gap-2">
                      {!activeTopic.isSystem && (
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteVocabTopic(activeTopic.id);
                            setSelectedTopicId(null);
                          }}
                          className="inline-flex items-center gap-1 text-xs font-bold bg-black/20 hover:bg-black/35 px-2.5 py-1.5 rounded-xl"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Xóa chủ đề</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setShowAddVocab((v) => !v)}
                        className="inline-flex items-center gap-1 text-xs font-bold bg-white text-slate-900 hover:bg-slate-100 px-3 py-1.5 rounded-xl shadow-xs"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>{t.lessons.addWordBtn}</span>
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center text-2xl shrink-0">
                      {activeTopic.icon || '📘'}
                    </div>
                    <div>
                      <h2 className="font-extrabold text-base sm:text-lg">{activeTopic.name}</h2>
                      <p className="text-xs text-white/85 mt-0.5">
                        {activeTopic.description} • {wordsInActiveTopic.length} từ
                      </p>
                    </div>
                  </div>
                </section>
              );
            })()}

            {showAddVocab && (
              <form
                onSubmit={handleSubmitVocab}
                className="bg-white/95 rounded-2xl p-4 border border-slate-200 shadow-xs grid grid-cols-1 sm:grid-cols-2 gap-2.5"
              >
                <p className="sm:col-span-2 text-xs font-bold text-slate-800">
                  Thêm từ mới vào chủ đề "{activeTopic.name}"
                </p>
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
                  <option value="介護">介護福祉士</option>
                  <option value="福祉">社会福祉士</option>
                  <option value="Cá nhân">Cá nhân</option>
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
                  className="sm:col-span-2 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold"
                >
                  Lưu từ mới vào kho cá nhân
                </button>
              </form>
            )}

            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={vocabQuery}
                onChange={(e) => setVocabQuery(e.target.value)}
                placeholder={`Tìm từ trong chủ đề ${activeTopic.name}...`}
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
              />
            </div>

            {wordsInActiveTopic.length === 0 ? (
              <div className="bg-white/95 rounded-2xl p-8 border border-slate-200 text-center space-y-2">
                <p className="text-sm font-bold text-slate-700">Chưa có từ vựng nào trong chủ đề này</p>
                <button
                  type="button"
                  onClick={() => setShowAddVocab(true)}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Thêm từ đầu tiên</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {wordsInActiveTopic.map((v) => (
                  <div key={v.id} className="bg-white/95 rounded-2xl p-4 border border-slate-200 shadow-xs space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-rose-50 text-rose-700">
                          {v.level}
                        </span>
                        <h3 className="font-bold text-lg text-slate-900 mt-1">{v.word}</h3>
                        {v.reading && <p className="text-xs text-indigo-600 font-medium">{v.reading}</p>}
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
            )}
          </div>
        ) : (
          // === MÀN HÌNH DANH SÁCH CHỦ ĐỀ TỪ VỰNG ===
          <div className="space-y-4">
            <div className="bg-white/95 rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-xs space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div>
                  <h2 className="font-extrabold text-slate-900 text-base sm:text-lg">
                    {t.lessons.personalVocabTitle}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Của <strong>{currentUser.name}</strong> • {vocabTopics.length} chủ đề • {vocabList.length} từ đã lưu
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddTopic((v) => !v);
                      setShowAddVocab(false);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold transition"
                  >
                    <FolderPlus className="w-3.5 h-3.5" />
                    <span>{t.lessons.createTopicBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddVocab((v) => !v);
                      setShowAddTopic(false);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{t.lessons.addWordBtn}</span>
                  </button>
                </div>
              </div>

              {/* Form tạo chủ đề tùy chỉnh cá nhân */}
              {showAddTopic && (
                <form
                  onSubmit={handleCreateTopic}
                  className="pt-3 border-t border-slate-100 space-y-3"
                >
                  <p className="text-xs font-bold text-slate-800">Tạo chủ đề từ vựng tùy chỉnh của riêng bạn</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      required
                      value={newTopicName}
                      onChange={(e) => setNewTopicName(e.target.value)}
                      placeholder="Tên chủ đề (VD: Từ vựng công ty, Bệnh viện...) *"
                      className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                    <input
                      type="text"
                      value={newTopicDesc}
                      onChange={(e) => setNewTopicDesc(e.target.value)}
                      placeholder="Mô tả ngắn (tùy chọn)"
                      className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-semibold text-slate-500">Biểu tượng:</span>
                      {EMOJI_OPTIONS.map((em) => (
                        <button
                          key={em}
                          type="button"
                          onClick={() => setNewTopicEmoji(em)}
                          className={`w-7 h-7 rounded-lg text-sm flex items-center justify-center border ${
                            newTopicEmoji === em ? 'border-rose-500 bg-rose-50' : 'border-slate-200 bg-white'
                          }`}
                        >
                          {em}
                        </button>
                      ))}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-semibold text-slate-500">Màu:</span>
                      {COLOR_OPTIONS.map((ck) => (
                        <button
                          key={ck}
                          type="button"
                          onClick={() => setNewTopicColor(ck)}
                          className={`w-5 h-5 rounded-full ${TOPIC_COLOR_STYLES[ck].dot} ${
                            newTopicColor === ck ? 'ring-2 ring-offset-2 ring-slate-900' : ''
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold"
                  >
                    Tạo chủ đề mới
                  </button>
                </form>
              )}

              {/* Form thêm từ mới chọn chủ đề */}
              {showAddVocab && (
                <form
                  onSubmit={handleSubmitVocab}
                  className="pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                >
                  <select
                    value={targetTopicId || vocabTopics[0]?.id || 'topic_daily'}
                    onChange={(e) => setTargetTopicId(e.target.value)}
                    className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white font-semibold"
                  >
                    {vocabTopics.map((tp) => (
                      <option key={tp.id} value={tp.id}>
                        Chủ đề: {tp.icon} {tp.name}
                      </option>
                    ))}
                  </select>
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
                    <option value="介護">介護福祉士</option>
                    <option value="福祉">社会福祉士</option>
                    <option value="Cá nhân">Cá nhân</option>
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
                    className="sm:col-span-2 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold"
                  >
                    Lưu vào kho từ vựng cá nhân
                  </button>
                </form>
              )}
            </div>

            {/* Lưới các Chủ đề từ vựng (bấm vào từng thẻ để mở giao diện riêng) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {vocabTopics.map((topic) => {
                const style = TOPIC_COLOR_STYLES[topic.colorKey] || TOPIC_COLOR_STYLES.rose;
                const count = vocabList.filter((v) => (v.topicId || 'topic_daily') === topic.id).length;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setSelectedTopicId(topic.id)}
                    className={`rounded-2xl p-4 border-2 text-left shadow-xs transition flex flex-col justify-between gap-3 group ${style.card}`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-2xl">{topic.icon || '📘'}</span>
                        <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${style.badge}`}>
                          {count} từ
                        </span>
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 text-sm">{topic.name}</h3>
                        <p className="text-xs text-slate-500 mt-1 line-clamp-2">{topic.description}</p>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-700 group-hover:text-rose-600">
                      <span>{topic.isSystem ? 'Chủ đề hệ thống' : 'Chủ đề cá nhân'}</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )
      )}
    </div>
  );
}
