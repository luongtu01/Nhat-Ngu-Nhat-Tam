import React, { useState, useMemo, lazy, Suspense } from 'react';
import {
  BookOpen, HeartHandshake, GraduationCap, ChevronRight,
  Loader2, ExternalLink, ArrowLeft, Download, Search
} from 'lucide-react';
import { detectFileCategory, formatFileSize, triggerVaultFileDownload } from '../lib/documentVaultService';
import { WelfareLeaderboardView } from './welfare/WelfareLeaderboardView';

const JlptPracticeView = lazy(() =>
  import('./welfare/JlptPracticeView').then((m) => ({ default: m.JlptPracticeView }))
);
const KaigoPracticeView = lazy(() =>
  import('./welfare/KaigoPracticeView').then((m) => ({ default: m.KaigoPracticeView }))
);
const ShakaiPracticeView = lazy(() =>
  import('./welfare/ShakaiPracticeView').then((m) => ({ default: m.ShakaiPracticeView }))
);

const FILE_TYPE_META = {
  pdf: { label: 'PDF', badge: 'bg-rose-100 text-rose-700' },
  word: { label: 'Word', badge: 'bg-blue-100 text-blue-700' },
  excel: { label: 'Excel', badge: 'bg-emerald-100 text-emerald-700' },
  slide: { label: 'Slide', badge: 'bg-amber-100 text-amber-800' },
  image: { label: 'Ảnh', badge: 'bg-purple-100 text-purple-700' },
  audio: { label: 'Audio', badge: 'bg-cyan-100 text-cyan-700' },
  other: { label: 'Tệp', badge: 'bg-slate-100 text-slate-700' }
};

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
  const [activeFolder, setActiveFolder] = useState(() => (selectedTrack ? 'exams' : null));
  const [materialQuery, setMaterialQuery] = useState('');

  const sharedStudyMaterials = useMemo(() => {
    const q = materialQuery.trim().toLowerCase();
    return (vaultFiles || [])
      .filter((item) => Boolean(item?.sharedToWelfare))
      .filter((item) => {
        if (!q) return true;
        return (
          (item.name || '').toLowerCase().includes(q) ||
          (item.note || '').toLowerCase().includes(q) ||
          (item.uploaderName || '').toLowerCase().includes(q)
        );
      });
  }, [vaultFiles, materialQuery]);

  if (selectedTrack === 'jlpt') {
    return (
      <Suspense fallback={<ViewLoader />}>
        <JlptPracticeView
          t={t}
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
          examScores={examScores}
          onSaveScore={onSaveScore}
          onBackToHub={() => onSelectTrack(null)}
          onAskAiExplain={onAskAiExplain}
          onOpenReport={onOpenReport}
        />
      </Suspense>
    );
  }

  if (activeFolder === 'leaderboard') {
    return (
      <WelfareLeaderboardView
        users={users}
        currentUser={currentUser}
        quizProgressByUser={quizProgressByUser}
        onCommitQuizResult={onCommitQuizResult}
        onBackToFolders={() => setActiveFolder(null)}
        onViewProfile={onViewProfile}
      />
    );
  }

  if (activeFolder === 'materials') {
    return (
      <div className="max-w-4xl mx-auto space-y-4">
        <div className="bg-white rounded-2xl p-5 border border-emerald-200 shadow-xs space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setActiveFolder(null)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-xl transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{t.welfare.backToWelfareFolders}</span>
            </button>

            <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              {sharedStudyMaterials.length} tài liệu học tập
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-2xl shrink-0">
              📒
            </div>
            <div>
              <h2 className="font-extrabold text-slate-900 text-lg sm:text-xl">
                {t.welfare.folderMaterialsTitle}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                {t.welfare.folderMaterialsDesc}
              </p>
            </div>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={materialQuery}
              onChange={(e) => setMaterialQuery(e.target.value)}
              placeholder="Tìm tên tài liệu học tập hoặc ghi chú..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>
        </div>

        {sharedStudyMaterials.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 border border-slate-200 text-center space-y-2">
            <span className="text-3xl block">📒</span>
            <p className="font-bold text-sm text-slate-800">
              Chưa có tài liệu học tập nào được chia sẻ tại đây
            </p>
            <p className="text-xs text-slate-500">
              Các tài liệu học tập từ Kho tài liệu sau khi được Admin chia sẻ sẽ hiển thị tại mục này để tất cả thành viên cùng học tập.
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {sharedStudyMaterials.map((item) => {
              const catKey = item.category || detectFileCategory(item.name, item.mimeType);
              const meta = FILE_TYPE_META[catKey] || FILE_TYPE_META.other;
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-extrabold text-[11px] ${meta.badge}`}>
                      {meta.label}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-sm text-slate-900 break-words leading-snug">
                        {item.name}
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5 mt-1 text-xs text-slate-500">
                        <span>{formatFileSize(item.sizeBytes)}</span>
                        <span>•</span>
                        <span>Chia sẻ bởi {item.sharedToWelfareBy || item.uploaderName}</span>
                      </div>
                      {item.note && (
                        <p className="text-xs text-slate-600 mt-1">{item.note}</p>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const ok = triggerVaultFileDownload(item);
                      if (!ok && showToast) {
                        showToast('Không thể mở tài liệu này trên thiết bị hiện tại.');
                      }
                    }}
                    className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition"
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
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  if (activeFolder === 'exams') {
    const jlptDone = Object.keys(examScores).filter((k) => k.startsWith('jlpt_')).length;
    const kaigoDone = Object.keys(examScores).filter((k) => k.startsWith('kaigo_')).length;
    const shakaiDone = Object.keys(examScores).filter((k) => k.startsWith('shakai_')).length;

    const hubs = [
      {
        id: 'jlpt',
        title: t.welfare.jlptTitle,
        badge: '100 Bộ đề (N5 – N1)',
        desc: '20 bộ đề chất lượng cho mỗi cấp độ N5, N4, N3, N2, N1 bám sát định dạng kỳ thi chính thức (文字・語彙・文法・★・読解) và kho đề Nhất Tâm.',
        progress: `${jlptDone}/100 bộ đề đã làm`,
        icon: BookOpen,
        cardClass: 'border-indigo-200 hover:border-indigo-400',
        iconWrap: 'bg-indigo-600 text-white',
        badgeClass: 'bg-indigo-50 text-indigo-700',
        ctaClass: 'bg-indigo-600 hover:bg-indigo-700 text-white'
      },
      {
        id: 'kaigo_fukushishi',
        title: t.welfare.kaigoTitle,
        badge: '10 Bộ đề (第29回〜第38回)',
        desc: '10 bộ đề chuẩn Quốc gia đối chiếu trực tiếp kaigofukushi.kakomonn.com — phủ đủ 4 lĩnh vực, 医療的ケア, 認知症 và 総合問題.',
        progress: `${kaigoDone}/10 bộ đề đã làm`,
        refLabel: 'kaigofukushi.kakomonn.com',
        icon: HeartHandshake,
        cardClass: 'border-emerald-200 hover:border-emerald-400',
        iconWrap: 'bg-emerald-600 text-white',
        badgeClass: 'bg-emerald-50 text-emerald-700',
        ctaClass: 'bg-emerald-600 hover:bg-emerald-700 text-white'
      },
      {
        id: 'shakai_fukushishi',
        title: t.welfare.shakaiTitle,
        badge: '10 Bộ đề (第29回〜第38回)',
        desc: '10 bộ đề chuẩn Quốc gia theo 新カリキュラム 19 môn đối chiếu shakaifukushi.kakomonn.com — hỗ trợ câu 1–2 đáp án và 事例問題.',
        progress: `${shakaiDone}/10 bộ đề đã làm`,
        refLabel: 'shakaifukushi.kakomonn.com',
        icon: GraduationCap,
        cardClass: 'border-rose-200 hover:border-rose-400',
        iconWrap: 'bg-rose-600 text-white',
        badgeClass: 'bg-rose-50 text-rose-700',
        ctaClass: 'bg-rose-600 hover:bg-rose-700 text-white'
      }
    ];

    return (
      <div className="max-w-4xl mx-auto space-y-5">
        <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs space-y-2.5">
          <button
            type="button"
            onClick={() => setActiveFolder(null)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-xl transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.welfare.backToWelfareFolders}</span>
          </button>

          <h2 className="font-extrabold text-slate-900 text-lg sm:text-xl flex items-center gap-2">
            <span>🈴</span>
            <span>{t.welfare.hubTitle}</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            {t.welfare.hubSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {hubs.map((hub) => {
            const Icon = hub.icon;
            return (
              <div
                key={hub.id}
                className={`bg-white rounded-2xl p-5 border-2 shadow-xs flex flex-col justify-between gap-4 transition ${hub.cardClass}`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shadow-xs ${hub.iconWrap}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${hub.badgeClass}`}>
                      {hub.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-extrabold text-slate-900 text-base">{hub.title}</h3>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{hub.desc}</p>
                  </div>

                  {hub.refLabel && (
                    <div className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200/70">
                      <ExternalLink className="w-3 h-3 shrink-0" />
                      <span className="truncate">{hub.refLabel}</span>
                    </div>
                  )}
                </div>

                <div className="space-y-2.5 pt-2 border-t border-slate-100">
                  <p className="text-[11px] font-semibold text-slate-500">{hub.progress}</p>
                  <button
                    type="button"
                    onClick={() => onSelectTrack(hub.id)}
                    className={`w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition ${hub.ctaClass}`}
                  >
                    <span>{t.welfare.enterBtn}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const mainFolders = [
    {
      id: 'exams',
      emoji: '🈴',
      title: t.welfare.folderExamsTitle,
      badge: '120 Bộ đề',
      desc: t.welfare.folderExamsDesc,
      cardCls: 'border-indigo-200 hover:border-indigo-400 bg-gradient-to-b from-indigo-50/50 to-white',
      iconBg: 'bg-indigo-100 border-indigo-200',
      badgeCls: 'bg-indigo-600 text-white',
      btnCls: 'bg-indigo-600 hover:bg-indigo-700 text-white'
    },
    {
      id: 'materials',
      emoji: '📒',
      title: t.welfare.folderMaterialsTitle,
      badge: `${sharedStudyMaterials.length} Tài liệu`,
      desc: t.welfare.folderMaterialsDesc,
      cardCls: 'border-emerald-200 hover:border-emerald-400 bg-gradient-to-b from-emerald-50/50 to-white',
      iconBg: 'bg-emerald-100 border-emerald-200',
      badgeCls: 'bg-emerald-600 text-white',
      btnCls: 'bg-emerald-600 hover:bg-emerald-700 text-white'
    },
    {
      id: 'leaderboard',
      emoji: '👑',
      title: t.welfare.folderLeaderboardTitle,
      badge: '21 Bộ sưu tập Quiz',
      desc: t.welfare.folderLeaderboardDesc,
      cardCls: 'border-amber-300 hover:border-amber-500 bg-gradient-to-b from-amber-50/70 to-white',
      iconBg: 'bg-amber-100 border-amber-300',
      badgeCls: 'bg-amber-500 text-slate-950',
      btnCls: 'bg-gradient-to-r from-amber-500 to-rose-600 hover:from-amber-600 hover:to-rose-700 text-white'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs space-y-1">
        <h2 className="font-extrabold text-slate-900 text-lg sm:text-xl">
          {t.tabs.welfare} — {t.appName}
        </h2>
        <p className="text-xs sm:text-sm text-slate-500">
          Chọn một trong 3 thư mục học tập và thi đua bên dưới để bắt đầu.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {mainFolders.map((folder) => (
          <button
            key={folder.id}
            type="button"
            onClick={() => setActiveFolder(folder.id)}
            className={`rounded-3xl p-5 border-2 shadow-xs text-left flex flex-col justify-between gap-5 transition group ${folder.cardCls}`}
          >
            <div className="space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center text-3xl shadow-2xs group-hover:scale-105 transition ${folder.iconBg}`}>
                  {folder.emoji}
                </div>
                <span className={`text-[11px] font-extrabold px-2.5 py-1 rounded-full ${folder.badgeCls}`}>
                  {folder.badge}
                </span>
              </div>

              <div>
                <h3 className="font-extrabold text-slate-900 text-base sm:text-lg">
                  {folder.title}
                </h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  {folder.desc}
                </p>
              </div>
            </div>

            <div className={`w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition ${folder.btnCls}`}>
              <span>{t.welfare.enterFolderBtn}</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
