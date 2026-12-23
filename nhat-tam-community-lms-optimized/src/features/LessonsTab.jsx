import React, { useState, useEffect, useMemo, lazy, Suspense } from 'react';
import {
  Eye, FileText, BookOpen, Lock, Sparkles,
  Trash2, Plus, Search, ArrowLeft, FolderPlus, ChevronRight, Download, ExternalLink
} from 'lucide-react';
import { canUserAccessDocumentVault, canUserSeeLessons, canUserSeeMaterialsTab } from '../lib/constants';
import { detectFileCategory, formatFileSize, triggerVaultFileDownload } from '../lib/documentVaultService';
import { DOKKAI_N3_LESSONS } from '../data/dokkaiN3Data';
import { LESSON_LEVELS } from '../data/lessonsArchive';
import { TOPIC_COLOR_STYLES } from '../data/vocabTopics';
import { getLearnFolderById, getLearnFolderParamFromUrl, getLearnLessonById, getLearnLessonParamFromUrl } from '../data/learnWithNhatTamData';
import { parseAppUrl, syncBrowserUrl } from '../lib/appRouter';
import { loadLocalState } from '../lib/storage';
import {
  ReorderConfirmModals,
  ReorderItemButtons,
  ReorderToolbar,
  useReorderController
} from '../components/ReorderControls';

const DocumentVaultSection = lazy(() =>
  import('./DocumentVaultSection').then((m) => ({ default: m.DocumentVaultSection }))
);
const LearnWithNhatTamSection = lazy(() =>
  import('./LearnWithNhatTamSection').then((m) => ({ default: m.LearnWithNhatTamSection }))
);
const DokkaiN3Section = lazy(() =>
  import('./DokkaiN3Section').then((m) => ({ default: m.DokkaiN3Section }))
);
const KaiwaLessonsSection = lazy(() =>
  import('./KaiwaLessonsSection').then((m) => ({ default: m.KaiwaLessonsSection }))
);

const STUDY_MATERIAL_TYPE_META = {
  pdf: { label: 'PDF', badge: 'bg-rose-100 text-rose-700' },
  word: { label: 'Word', badge: 'bg-blue-100 text-blue-700' },
  excel: { label: 'Excel', badge: 'bg-emerald-100 text-emerald-700' },
  slide: { label: 'Slide', badge: 'bg-amber-100 text-amber-800' },
  image: { label: 'Ảnh', badge: 'bg-purple-100 text-purple-700' },
  audio: { label: 'Audio', badge: 'bg-cyan-100 text-cyan-700' },
  other: { label: 'Tệp', badge: 'bg-slate-100 text-slate-700' }
};

function SectionSpinner() {
  return (
    <div className="py-12 flex items-center justify-center text-xs font-semibold text-slate-500">
      Đang tải nội dung...
    </div>
  );
}

const COLOR_OPTIONS = ['rose', 'emerald', 'indigo', 'teal', 'amber', 'purple'];
const EMOJI_OPTIONS = ['📌', '🌸', '📘', '🩺', '⚖️', '🗣️', '🇯🇵', '⭐'];

export function LessonsTab({
  t,
  lessons = [],
  classes = [],
  users = [],
  vaultFolders = [],
  vaultFiles = [],
  hasMoreVaultFiles = false,
  loadingMoreVaultFiles = false,
  onLoadMoreVaultFiles,
  vocabTopics = [],
  vocabList = [],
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
  onUnshareVaultFileToWelfare,
  onAddVocabTopic,
  onDeleteVocabTopic,
  onAddVocab,
  onDeleteVocab,
  showToast
}) {
  const canSeeLessons = canUserSeeLessons(currentUser);
  const canAccessVault = canUserAccessDocumentVault(currentUser);
  const canSeeMaterials = canUserSeeMaterialsTab(currentUser);

  const urlLearnLessonId = useMemo(() => {
    const param = getLearnLessonParamFromUrl();
    return getLearnLessonById(param) ? param : '';
  }, []);
  const urlLearnFolderId = useMemo(() => {
    const param = getLearnFolderParamFromUrl();
    return getLearnFolderById(param) ? param : '';
  }, []);
  const hasUrlLearnEntry = Boolean(urlLearnLessonId || urlLearnFolderId);

  const initialParsedRoute = useMemo(() => parseAppUrl(), []);

  const [section, setSection] = useState(() => {
    if (hasUrlLearnEntry || initialParsedRoute.lessonsSection === 'vocab') return 'vocab';
    if (initialParsedRoute.lessonsSection === 'lessons' && canSeeMaterials) return 'lessons';
    return canSeeMaterials ? 'lessons' : 'vocab';
  });
  const [lessonsSubTab, setLessonsSubTab] = useState(() => {
    if (initialParsedRoute.lessonsSubTab === 'vault' && canAccessVault) return 'vault';
    if (initialParsedRoute.lessonsSubTab === 'plans' && canSeeLessons) return 'plans';
    return canAccessVault && !canSeeLessons ? 'vault' : 'plans';
  });
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [lessonLevel, setLessonLevel] = useState('N3');
  const [lessonQuery, setLessonQuery] = useState('');

  const [openLearnWithNhatTam, setOpenLearnWithNhatTam] = useState(() =>
    Boolean(hasUrlLearnEntry || initialParsedRoute.openLearnWithNhatTam)
  );
  const [openPersonalVocabFolder, setOpenPersonalVocabFolder] = useState(false);
  const [openStudyMaterialsFolder, setOpenStudyMaterialsFolder] = useState(() =>
    Boolean(initialParsedRoute.openStudyMaterials)
  );
  const [studyMaterialQuery, setStudyMaterialQuery] = useState('');
  const [openDokkaiN3, setOpenDokkaiN3] = useState(false);
  const [openKaiwa, setOpenKaiwa] = useState(false);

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

  const activeLang = loadLocalState('nt_lang_v14', 'vi');

  useEffect(() => {
    if (forcedSubTab === 'vault' && canAccessVault) {
      setSection('lessons');
      setLessonsSubTab('vault');
      setSelectedLesson(null);
      setOpenLearnWithNhatTam(false);
      setOpenStudyMaterialsFolder(false);
    }
  }, [forcedSubTab, canAccessVault]);

  useEffect(() => {
    if (!canSeeMaterials && section === 'lessons') {
      setSection('vocab');
      setSelectedLesson(null);
    }
    if (!canSeeLessons && canAccessVault && lessonsSubTab === 'plans') {
      setLessonsSubTab('vault');
    }
  }, [canSeeMaterials, canSeeLessons, canAccessVault, section, lessonsSubTab]);

  useEffect(() => {
    if (section === 'lessons' && canSeeMaterials) {
      syncBrowserUrl(lessonsSubTab === 'vault' ? '/tailieu/kho-tai-lieu' : '/tailieu/giao-an');
    } else if (section === 'vocab' && openStudyMaterialsFolder) {
      syncBrowserUrl('/tuvung/tai-lieu-hoc-tap');
    } else if (section === 'vocab' && !openLearnWithNhatTam) {
      syncBrowserUrl('/tuvung');
    }
  }, [section, lessonsSubTab, canSeeMaterials, openLearnWithNhatTam, openStudyMaterialsFolder]);

  const activeTopic = useMemo(
    () => vocabTopics.find((tp) => tp.id === selectedTopicId) || null,
    [vocabTopics, selectedTopicId]
  );

  const filteredLessonsRaw = useMemo(() => {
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

  const lessonsReorderCtrl = useReorderController({
    scopeKey: 'lessons_plans_list',
    items: filteredLessonsRaw,
    currentUser,
    t,
    showToast
  });

  const vocabTopicsReorderCtrl = useReorderController({
    scopeKey: 'vocab_topics_list',
    items: vocabTopics,
    currentUser,
    t,
    showToast
  });

  const sharedStudyMaterialsRaw = useMemo(() => {
    const q = studyMaterialQuery.trim().toLowerCase();
    return (vaultFiles || [])
      .filter((item) => Boolean(item?.sharedToWelfare))
      .filter((item) => {
        if (!q) return true;
        return (
          (item.name || '').toLowerCase().includes(q) ||
          (item.note || '').toLowerCase().includes(q) ||
          (item.uploaderName || '').toLowerCase().includes(q)
        );
      })
      .sort((a, b) => (b.sharedToWelfareAt || b.ts || 0) - (a.sharedToWelfareAt || a.ts || 0));
  }, [vaultFiles, studyMaterialQuery]);

  const materialsReorderCtrl = useReorderController({
    scopeKey: 'welfare_shared_materials',
    items: sharedStudyMaterialsRaw,
    currentUser,
    t,
    showToast
  });

  const filteredLessons = lessonsReorderCtrl.orderedItems;
  const orderedVocabTopics = vocabTopicsReorderCtrl.orderedItems;
  const sharedStudyMaterials = materialsReorderCtrl.orderedItems;

  const wordsInActiveTopic = useMemo(() => {
    if (!selectedTopicId) return [];
    const q = vocabQuery.trim().toLowerCase();
    return vocabList
      .filter((v) => (v.topicId || 'topic_daily') === selectedTopicId)
      .filter((v) => {
        if (!q) return true;
        return (
          (v.word || '').toLowerCase().includes(q) ||
          (v.reading || '').toLowerCase().includes(q) ||
          (v.meaning || '').toLowerCase().includes(q)
        );
      });
  }, [vocabList, selectedTopicId, vocabQuery]);

  const handleCreateTopicSubmit = (e) => {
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
    if (createdId) setSelectedTopicId(createdId);
  };

  const handleAddVocabSubmit = (e) => {
    e.preventDefault();
    if (!word.trim() || !meaning.trim()) return;
    const finalTopicId = selectedTopicId || targetTopicId || vocabTopics[0]?.id || 'topic_daily';
    onAddVocab({
      word: word.trim(),
      reading: reading.trim(),
      meaning: meaning.trim(),
      level,
      example: example.trim(),
      topicId: finalTopicId
    });
    setWord('');
    setReading('');
    setMeaning('');
    setExample('');
    setShowAddVocab(false);
  };

  const lt = t?.learnTogether || {};

  return (
    <div className="space-y-4">
      {canSeeMaterials && (
        <div className="bg-white/95 p-1.5 rounded-2xl border border-slate-200 inline-flex gap-1 shadow-xs">
          <button
            type="button"
            onClick={() => {
              setSection('lessons');
              setOpenLearnWithNhatTam(false);
              setOpenStudyMaterialsFolder(false);
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
              section === 'lessons' ? 'bg-slate-900 text-white shadow' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            <span>{t.lessons.lessonsTab}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSection('vocab');
              setSelectedLesson(null);
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
              section === 'vocab' ? 'bg-indigo-600 text-white shadow' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>{t.lessons.vocabTab}</span>
          </button>
        </div>
      )}

      {section === 'lessons' && canSeeMaterials && (
        <div className="space-y-4">
          {canSeeLessons && canAccessVault && (
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => {
                  setLessonsSubTab('plans');
                  setSelectedLesson(null);
                  setOpenDokkaiN3(false);
                  setOpenKaiwa(false);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border transition ${
                  lessonsSubTab === 'plans'
                    ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Giáo án bài giảng</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setLessonsSubTab('vault');
                  setSelectedLesson(null);
                  setOpenDokkaiN3(false);
                  setOpenKaiwa(false);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border transition ${
                  lessonsSubTab === 'vault'
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <FolderPlus className="w-3.5 h-3.5" />
                <span>{t.lessons.vaultTab || 'Kho tài liệu'} ({(vaultFiles || []).length})</span>
              </button>
            </div>
          )}

          {lessonsSubTab === 'vault' && canAccessVault && (
            <Suspense fallback={<SectionSpinner />}><DocumentVaultSection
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
              onUnshareVaultFileToWelfare={onUnshareVaultFileToWelfare}
              showToast={showToast}
            /></Suspense>
          )}

          {lessonsSubTab === 'plans' && canSeeLessons && (
            openDokkaiN3 ? (
              <Suspense fallback={<SectionSpinner />}><DokkaiN3Section
                t={t}
                currentUser={currentUser}
                isGuestMode={false}
                onBack={() => setOpenDokkaiN3(false)}
                showToast={showToast}
              /></Suspense>
            ) : openKaiwa ? (
              <Suspense fallback={<SectionSpinner />}><KaiwaLessonsSection
                currentUser={currentUser}
                onBack={() => setOpenKaiwa(false)}
                showToast={showToast}
              /></Suspense>
            ) : !selectedLesson ? (
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-4 sm:p-5 space-y-3 shadow-md">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {LESSON_LEVELS.map((lv) => (
                        <button
                          key={lv}
                          type="button"
                          onClick={() => { setLessonLevel(lv); setOpenDokkaiN3(false); setOpenKaiwa(false); }}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                            lessonLevel === lv
                              ? 'bg-white text-slate-900 shadow-xs'
                              : 'bg-white/10 text-slate-200 hover:bg-white/20'
                          }`}
                        >
                          {lv}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-300 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={lessonQuery}
                      onChange={(e) => setLessonQuery(e.target.value)}
                      placeholder="Tìm bài giảng theo chủ đề, cấp độ (N5–N1, 介護福祉士, 社会福祉士)..."
                      className="w-full pl-9 pr-3 py-2 rounded-xl bg-white/10 border border-white/20 text-xs sm:text-sm text-white placeholder:text-slate-300 focus:bg-white focus:text-slate-900 focus:placeholder:text-slate-400 focus:outline-none transition"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap justify-end gap-2">
                  <ReorderToolbar controller={lessonsReorderCtrl} t={t} />
                </div>

                {/* Mục Giáo án bài giảng (Hội thoại) — CHỈ hiển thị trong mục N3 */}
                {lessonLevel === 'N3' && (
                  <button
                    type="button"
                    onClick={() => {
                      setOpenDokkaiN3(false);
                      setOpenKaiwa(true);
                    }}
                    className="w-full text-left rounded-2xl p-4 sm:p-5 bg-gradient-to-r from-teal-700 via-emerald-700 to-teal-800 text-white shadow-md hover:shadow-lg transition flex items-center justify-between gap-3 group"
                  >
                    <div className="space-y-1">
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-white/20">
                        <span>💬</span>
                        <span>Hội thoại • N3A • N3B • N3C</span>
                      </div>
                      <h3 className="font-black text-base sm:text-lg">
                        Giáo án bài giảng
                      </h3>
                    </div>
                    <span className="shrink-0 px-3.5 py-2 rounded-xl bg-white text-teal-900 text-xs font-extrabold group-hover:translate-x-0.5 transition-transform">
                      Mở giáo án →
                    </span>
                  </button>
                )}

                {lessonLevel === 'N3' && (
                  <div className="bg-gradient-to-r from-indigo-700 via-blue-700 to-teal-600 text-white rounded-3xl p-5 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center text-2xl shrink-0">
                        📖
                      </div>
                      <div className="min-w-0 space-y-1">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-white/25">
                            N3 • Giáo án bài giảng
                          </span>
                          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-300 text-slate-950">
                            N3A • N3B • N3C ({DOKKAI_N3_LESSONS.length} bài)
                          </span>
                        </div>
                        <h3 className="font-black text-base sm:text-lg leading-snug">
                          Đọc hiểu N3
                        </h3>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setOpenDokkaiN3(true)}
                      className="shrink-0 inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-2xl bg-white hover:bg-indigo-50 text-indigo-800 text-xs sm:text-sm font-extrabold shadow-sm transition"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>Mở</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {filteredLessons.length === 0 ? (
                  lessonLevel !== 'N3' ? (
                    <div className="bg-white/95 rounded-2xl p-8 border border-slate-200 text-center text-xs text-slate-500">
                      Không tìm thấy bài giảng phù hợp với từ khóa của bạn.
                    </div>
                  ) : null
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredLessons.map((ls, idx) => (
                      <div
                        key={ls.id}
                        className="bg-white/95 rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm flex flex-col justify-between gap-3"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-lg bg-indigo-50 text-indigo-700">
                                {ls.level}
                              </span>
                              {ls.category && (
                                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-lg bg-slate-100 text-slate-600">
                                  {ls.category}
                                </span>
                              )}
                            </div>
                            <span className="text-[11px] text-slate-400">{ls.duration}</span>
                          </div>
                          <h3 className="font-bold text-slate-900 text-sm sm:text-base leading-snug">
                            {ls.title}
                          </h3>
                          <p className="text-xs text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">
                            {ls.objectives}
                          </p>
                        </div>

                        {lessonsReorderCtrl.isReordering ? (
                          <div className="pt-2 border-t border-slate-100 flex justify-end">
                            <ReorderItemButtons
                              itemId={ls.id}
                              index={idx}
                              total={filteredLessons.length}
                              onMove={lessonsReorderCtrl.moveItem}
                              t={t}
                            />
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setSelectedLesson(ls)}
                            className="w-full py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>{t.lessons.openLesson}</span>
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div
                onContextMenu={(e) => {
                  e.preventDefault();
                  showToast('Tính năng sao chép bị vô hiệu hóa để bảo vệ bản quyền giáo án!');
                }}
                className="relative bg-white rounded-2xl p-5 sm:p-7 border border-slate-200 shadow-lg overflow-hidden no-select space-y-5"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex flex-wrap items-center justify-center gap-16 opacity-[0.06] -rotate-24 select-none overflow-hidden"
                >
                  {Array.from({ length: 12 }).map((_, i) => (
                    <span key={i} className="text-lg font-black text-rose-800 whitespace-nowrap">
                      {currentUser.name} • @{currentUser.username} • NHẤT TÂM LMS
                    </span>
                  ))}
                </div>

                <div className="relative z-10 flex items-center justify-between gap-2 pb-3 border-b border-slate-100 flex-wrap">
                  <button
                    type="button"
                    onClick={() => setSelectedLesson(null)}
                    className="text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 px-3 py-1.5 rounded-lg"
                  >
                    {t.lessons.backToLessons}
                  </button>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                    {selectedLesson.level} • {selectedLesson.duration}
                  </span>
                </div>

                <div className="relative z-10 space-y-4">
                  <div>
                    <p className="text-xs font-semibold text-indigo-700">
                      Bản quyền Thiện Nguyện Nhật Ngữ Nhất Tâm • {selectedLesson.level}
                    </p>
                    <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-1">
                      {selectedLesson.title}
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">
                      <FileText className="w-3.5 h-3.5 inline mr-1" />
                      {selectedLesson.pdfFilename} • {selectedLesson.updatedAt}
                    </p>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1.5">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Mục tiêu bài giảng
                    </h3>
                    <p className="text-sm text-slate-800 leading-relaxed">{selectedLesson.objectives}</p>
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Tiến trình lên lớp chi tiết ({selectedLesson.duration})
                    </h3>
                    {selectedLesson.slides.map((step, i) => (
                      <div key={i} className="p-3.5 rounded-xl border border-slate-200 bg-white/95 text-sm text-slate-800 leading-relaxed">
                        {step}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      )}

      {section === 'vocab' && (
        openLearnWithNhatTam ? (
          <Suspense fallback={<SectionSpinner />}><LearnWithNhatTamSection
            t={t}
            lang={activeLang}
            currentUser={currentUser}
            classes={classes}
            users={users}
            isGuestMode={false}
            initialLessonId={urlLearnLessonId || null}
            initialFolderId={urlLearnFolderId || null}
            onBackToVocab={() => setOpenLearnWithNhatTam(false)}
            onSaveWordToPersonal={(entry) => {
              if (onAddVocab) onAddVocab(entry);
            }}
            showToast={showToast}
          /></Suspense>
        ) : activeTopic ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => {
                  setSelectedTopicId(null);
                  setVocabQuery('');
                  setShowAddVocab(false);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 shadow-xs"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{t.lessons.allTopics || 'Tất cả chủ đề'}</span>
              </button>

              {!activeTopic.isSystem && (
                <button
                  type="button"
                  onClick={() => {
                    onDeleteVocabTopic(activeTopic.id);
                    setSelectedTopicId(null);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Xóa chủ đề</span>
                </button>
              )}
            </div>

            {(() => {
              const style = TOPIC_COLOR_STYLES[activeTopic.colorKey] || TOPIC_COLOR_STYLES.indigo;
              return (
                <div className={`rounded-2xl p-5 text-white bg-gradient-to-br ${style.header} shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-3`}>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center text-2xl shrink-0">
                      {activeTopic.icon || '📘'}
                    </div>
                    <div>
                      <h2 className="font-extrabold text-base sm:text-lg">{activeTopic.name}</h2>
                      <p className="text-xs text-white/90 mt-0.5">
                        {activeTopic.description} • {wordsInActiveTopic.length} từ
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowAddVocab((v) => !v)}
                    className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-white text-slate-900 hover:bg-slate-100 text-xs font-extrabold shadow-xs transition"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{t.lessons.addWordBtn}</span>
                  </button>
                </div>
              );
            })()}

            {showAddVocab && (
              <form onSubmit={handleAddVocabSubmit} className="bg-white/95 rounded-2xl p-4 border-2 border-indigo-200 shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <p className="sm:col-span-2 text-xs font-bold text-indigo-800">
                  Thêm từ mới vào chủ đề &ldquo;{activeTopic.name}&rdquo;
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
                  <option value="介護">介護</option>
                  <option value="福祉">福祉</option>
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
                  className="sm:col-span-2 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
                >
                  Lưu từ mới vào kho cá nhân
                </button>
              </form>
            )}

            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={vocabQuery}
                onChange={(e) => setVocabQuery(e.target.value)}
                placeholder={`Tìm từ trong chủ đề ${activeTopic.name}...`}
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            {wordsInActiveTopic.length === 0 ? (
              <div className="bg-white/95 rounded-2xl p-8 border border-slate-200 text-center space-y-2">
                <p className="text-sm font-bold text-slate-700">Chưa có từ vựng nào trong chủ đề này</p>
                <button
                  type="button"
                  onClick={() => setShowAddVocab(true)}
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold"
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
                        <span className="font-bold text-slate-900 text-base">{v.word}</span>
                        {v.reading && <span className="text-xs text-slate-500 ml-2">{v.reading}</span>}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                          {v.level}
                        </span>
                        <button
                          type="button"
                          onClick={() => onDeleteVocab(v.id)}
                          className="p-1 text-slate-400 hover:text-rose-600 rounded-lg"
                          title="Xóa từ"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm font-medium text-rose-700">{v.meaning}</p>
                    {v.example && (
                      <div className="pt-1 border-t border-slate-100 space-y-1">
                        <p className="text-xs text-slate-600 italic">{v.example}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : openStudyMaterialsFolder ? (
          <div className="max-w-4xl mx-auto space-y-4">
            <div className="bg-gradient-to-r from-emerald-800 via-teal-800 to-slate-900 text-white rounded-3xl p-5 shadow-lg space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setOpenStudyMaterialsFolder(false)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold bg-white/15 hover:bg-white/25 px-3 py-1.5 rounded-xl transition"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{t.common.back || 'Quay lại'}</span>
                </button>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/15">
                  {sharedStudyMaterials.length} tài liệu học tập
                </span>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-3xl leading-none shrink-0" aria-hidden="true">📒</span>
                <div>
                  <h2 className="font-extrabold text-lg sm:text-xl">
                    {t.welfare.folderMaterialsTitle || 'Tài liệu học tập'}
                  </h2>
                  <p className="text-xs sm:text-sm text-emerald-100 mt-0.5 leading-relaxed">
                    {t.welfare.folderMaterialsDesc ||
                      'Kho tài liệu học tập chọn lọc được chia sẻ công khai từ Kho tài liệu Nhất Tâm.'}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={studyMaterialQuery}
                  onChange={(e) => setStudyMaterialQuery(e.target.value)}
                  placeholder="Tìm tên tài liệu học tập hoặc ghi chú..."
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-2xl bg-white border border-slate-200 text-xs sm:text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
              <ReorderToolbar controller={materialsReorderCtrl} t={t} />
            </div>

            {sharedStudyMaterials.length === 0 ? (
              <div className="bg-white rounded-2xl p-10 border border-slate-200 text-center space-y-2">
                <div className="text-3xl">📒</div>
                <p className="font-bold text-sm text-slate-800">
                  Chưa có tài liệu học tập nào được chia sẻ tại đây
                </p>
                <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                  Các tài liệu học tập từ Kho tài liệu sau khi được Admin chia sẻ sẽ hiển thị tại mục này để tất cả thành viên cùng học tập.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {sharedStudyMaterials.map((item, idx) => {
                  const catKey = item.category || detectFileCategory(item.name, item.mimeType);
                  const meta = STUDY_MATERIAL_TYPE_META[catKey] || STUDY_MATERIAL_TYPE_META.other;
                  return (
                    <div
                      key={item.id}
                      className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs hover:shadow-md transition flex flex-col justify-between gap-3"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        {item.coverUrl ? (
                          <img
                            src={item.coverUrl}
                            alt={item.name}
                            className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0 shadow-2xs"
                          />
                        ) : (
                          <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 font-extrabold text-[11px] ${meta.badge}`}>
                            {meta.label}
                          </div>
                        )}
                        <div className="min-w-0 flex-1 space-y-1">
                          <h3 className="font-extrabold text-sm text-slate-900 break-words leading-snug">
                            {item.name}
                          </h3>
                          <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500">
                            <span>{formatFileSize(item.sizeBytes)}</span>
                            <span>•</span>
                            <span>Chia sẻ bởi {item.sharedToWelfareBy || item.uploaderName}</span>
                          </div>
                          {item.note && (
                            <p className="text-xs text-slate-600 whitespace-pre-line line-clamp-4">{item.note}</p>
                          )}
                        </div>
                      </div>

                      {materialsReorderCtrl.isReordering ? (
                        <div className="pt-2 border-t border-slate-100 flex justify-end">
                          <ReorderItemButtons
                            itemId={item.id}
                            index={idx}
                            total={sharedStudyMaterials.length}
                            onMove={materialsReorderCtrl.moveItem}
                            t={t}
                          />
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            const ok = triggerVaultFileDownload(item);
                            if (!ok && showToast) {
                              showToast('Không thể mở tài liệu này trên thiết bị hiện tại.');
                            }
                          }}
                          className="w-full py-2.5 px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition"
                        >
                          {item.externalUrl ? (
                            <>
                              <ExternalLink className="w-3.5 h-3.5" />
                              <span>Mở & Xem tài liệu</span>
                            </>
                          ) : (
                            <>
                              <Download className="w-3.5 h-3.5" />
                              <span>Tải về & Xem</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ) : !openPersonalVocabFolder ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Thư mục 1: Học cùng Nhất Tâm */}
            <div className="rounded-3xl p-5 bg-gradient-to-br from-rose-600 via-pink-600 to-amber-500 text-white shadow-md flex flex-col justify-between gap-4">
              <div className="flex items-start gap-3 min-w-0">
                <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center text-2xl shrink-0">
                  ✨
                </div>
                <div className="min-w-0 space-y-1">
                  <span className="inline-block text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-white/20">
                    Thư mục 1
                  </span>
                  <h2 className="font-black text-base sm:text-lg leading-snug">
                    {lt.brandTitle || 'Học cùng Nhất Tâm'}
                  </h2>
                  <p className="text-xs text-rose-50 leading-relaxed">
                    Hán tự, Từ vựng, Ngữ pháp theo cấp độ N5–N1 kèm Thẻ ghi nhớ & Test nhanh.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpenLearnWithNhatTam(true)}
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-2xl bg-white hover:bg-rose-50 text-rose-700 text-xs sm:text-sm font-extrabold shadow-sm transition"
              >
                <Sparkles className="w-4 h-4" />
                <span>Mở {lt.brandTitle || 'Học cùng Nhất Tâm'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Thư mục 2: Kho từ vựng (Kho từ vựng cá nhân theo chủ đề - 5 chủ đề hệ thống) */}
            <div className="rounded-3xl p-5 bg-white border-2 border-indigo-200 shadow-sm flex flex-col justify-between gap-4">
              <div className="flex items-start gap-3 min-w-0">
                <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center text-2xl shrink-0">
                  📚
                </div>
                <div className="min-w-0 space-y-1">
                  <span className="inline-block text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                    Thư mục 2
                  </span>
                  <h2 className="font-black text-base sm:text-lg text-slate-900 leading-snug">
                    Kho từ vựng
                  </h2>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {t.lessons.personalVocabTitle} ({vocabTopics.length} chủ đề • {vocabList.length} từ đã lưu).
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpenPersonalVocabFolder(true)}
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold shadow-sm transition"
              >
                <BookOpen className="w-4 h-4" />
                <span>Mở Kho từ vựng</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Thư mục 3: 📒 Tài liệu học tập (chuyển từ Tab Phúc lợi sang) */}
            <div className="rounded-3xl p-5 bg-white border-2 border-emerald-200 shadow-sm flex flex-col justify-between gap-4">
              <div className="flex items-start gap-3 min-w-0">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center text-2xl shrink-0">
                  📒
                </div>
                <div className="min-w-0 space-y-1">
                  <span className="inline-block text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    Thư mục 3 • {sharedStudyMaterials.length} tài liệu
                  </span>
                  <h2 className="font-black text-base sm:text-lg text-slate-900 leading-snug">
                    {t.welfare.folderMaterialsTitle || 'Tài liệu học tập'}
                  </h2>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {t.welfare.folderMaterialsDesc || 'Kho tài liệu học tập chọn lọc được chia sẻ công khai cho toàn thể cộng đồng Nhất Tâm.'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpenStudyMaterialsFolder(true)}
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow-sm transition"
              >
                <FileText className="w-4 h-4" />
                <span>Mở {t.welfare.folderMaterialsTitle || 'Tài liệu học tập'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setOpenPersonalVocabFolder(false)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 shadow-2xs transition"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Quay lại</span>
              </button>
              <span className="text-xs font-extrabold text-indigo-700">
                Kho từ vựng • {vocabTopics.length} chủ đề
              </span>
            </div>

            <div className="bg-white/95 rounded-2xl p-4 border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-bold text-slate-900 text-sm sm:text-base flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-indigo-600" />
                  <span>{t.lessons.personalVocabTitle}</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Của <strong>{currentUser.name}</strong> • {vocabTopics.length} chủ đề • {vocabList.length} từ đã lưu
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <ReorderToolbar controller={vocabTopicsReorderCtrl} t={t} />
                <button
                  type="button"
                  onClick={() => {
                    setShowAddTopic((v) => !v);
                    setShowAddVocab(false);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition"
                >
                  <FolderPlus className="w-3.5 h-3.5" />
                  <span>{t.lessons.createTopicBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowAddVocab((v) => !v);
                    setShowAddTopic(false);
                    if (!targetTopicId && vocabTopics[0]) setTargetTopicId(vocabTopics[0].id);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{t.lessons.addWordBtn}</span>
                </button>
              </div>
            </div>

            {showAddTopic && (
              <form
                onSubmit={handleCreateTopicSubmit}
                className="bg-white/95 rounded-2xl p-4 border-2 border-slate-300 shadow-sm space-y-3"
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
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-1">
                    <span className="text-[11px] font-semibold text-slate-500">Biểu tượng:</span>
                    {EMOJI_OPTIONS.map((em) => (
                      <button
                        key={em}
                        type="button"
                        onClick={() => setNewTopicEmoji(em)}
                        className={`w-7 h-7 rounded-lg text-sm flex items-center justify-center ${
                          newTopicEmoji === em ? 'bg-slate-900 text-white' : 'bg-slate-100 hover:bg-slate-200'
                        }`}
                      >
                        {em}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-[11px] font-semibold text-slate-500">Màu:</span>
                    {COLOR_OPTIONS.map((c) => {
                      const st = TOPIC_COLOR_STYLES[c];
                      return (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setNewTopicColor(c)}
                          className={`w-5 h-5 rounded-full ${st.dot} ${
                            newTopicColor === c ? 'ring-2 ring-offset-2 ring-slate-900' : 'opacity-70'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
                >
                  Tạo chủ đề mới
                </button>
              </form>
            )}

            {showAddVocab && (
              <form
                onSubmit={handleAddVocabSubmit}
                className="bg-white/95 rounded-2xl p-4 border-2 border-indigo-200 shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-2.5"
              >
                <select
                  value={targetTopicId || vocabTopics[0]?.id || 'topic_daily'}
                  onChange={(e) => setTargetTopicId(e.target.value)}
                  className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white font-semibold"
                >
                  {orderedVocabTopics.map((tp) => (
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
                  <option value="介護">介護</option>
                  <option value="福祉">福祉</option>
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
                  className="sm:col-span-2 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
                >
                  Lưu vào kho từ vựng cá nhân
                </button>
              </form>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {orderedVocabTopics.map((topic, idx) => {
                const count = vocabList.filter((v) => (v.topicId || 'topic_daily') === topic.id).length;
                const style = TOPIC_COLOR_STYLES[topic.colorKey] || TOPIC_COLOR_STYLES.indigo;
                return (
                  <div
                    key={topic.id}
                    className={`rounded-2xl p-4 border-2 text-left transition shadow-xs hover:shadow-md flex flex-col justify-between gap-3 ${style.card}`}
                  >
                    <button
                      type="button"
                      disabled={vocabTopicsReorderCtrl.isReordering}
                      onClick={() => setSelectedTopicId(topic.id)}
                      className="text-left space-y-2 w-full"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-2xl">{topic.icon || '📘'}</span>
                        <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${style.badge}`}>
                          {count} từ
                        </span>
                      </div>
                      <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                        {topic.name}
                      </h3>
                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {topic.description}
                      </p>
                    </button>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-700">
                      {vocabTopicsReorderCtrl.isReordering ? (
                        <ReorderItemButtons
                          itemId={topic.id}
                          index={idx}
                          total={orderedVocabTopics.length}
                          onMove={vocabTopicsReorderCtrl.moveItem}
                          t={t}
                        />
                      ) : (
                        <>
                          <span>{topic.isSystem ? 'Chủ đề hệ thống' : 'Chủ đề cá nhân'}</span>
                          <ChevronRight className="w-4 h-4" />
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )
      )}

      <ReorderConfirmModals controller={lessonsReorderCtrl} t={t} />
      <ReorderConfirmModals controller={vocabTopicsReorderCtrl} t={t} />
      <ReorderConfirmModals controller={materialsReorderCtrl} t={t} />
    </div>
  );
}
