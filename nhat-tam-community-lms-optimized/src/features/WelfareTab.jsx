import React, { lazy, Suspense } from 'react';
import {
  BookOpen, HeartHandshake, GraduationCap, ChevronRight,
  Loader2, ExternalLink
} from 'lucide-react';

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
  selectedTrack, // null (Hub) | 'jlpt' | 'kaigo_fukushishi' | 'shakai_fukushishi'
  onSelectTrack,
  examScores,
  onSaveScore,
  onAskAiExplain,
  onOpenReport
}) {
  // Khi đã chọn 1 trong 3 kỳ thi → mở giao diện chuyên biệt hoàn toàn tách riêng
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

  // Màn hình chọn phân hệ trong tab Phúc lợi (3 thẻ lớn tách biệt rõ ràng)
  const jlptDone = Object.keys(examScores).filter((k) => k.startsWith('jlpt_')).length;
  const kaigoDone = Object.keys(examScores).filter((k) => k.startsWith('kaigo_')).length;
  const shakaiDone = Object.keys(examScores).filter((k) => k.startsWith('shakai_')).length;

  const hubs = [
    {
      id: 'jlpt',
      title: 'Luyện đề JLPT',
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
      title: 'Luyện đề 介護福祉士',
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
      title: 'Luyện đề 社会福祉士',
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
      <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs space-y-1">
        <h2 className="font-extrabold text-slate-900 text-lg sm:text-xl">
          Trung tâm Luyện đề Phúc lợi & Nhật ngữ
        </h2>
        <p className="text-xs sm:text-sm text-slate-500">
          Chọn một phân hệ bên dưới để mở không gian luyện đề riêng biệt, tối giản và tập trung cao độ.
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
                  <span>Vào giao diện luyện đề</span>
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
