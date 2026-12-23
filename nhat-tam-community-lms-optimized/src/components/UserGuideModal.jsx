import React from 'react';
import {
  X, BookOpen, Video, GraduationCap,
  Phone, ArrowRight, Sparkles, Lock, CheckCircle2, Hash, Compass
} from 'lucide-react';

function CommunityVisualCard() {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-rose-50 via-white to-amber-50/70 border border-rose-200/80 p-3.5 space-y-2.5 shadow-2xs">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-rose-600 text-white text-[11px] font-extrabold flex items-center justify-center">
            NT
          </div>
          <div>
            <p className="text-[11px] font-extrabold text-slate-900">Học viên Nhất Tâm</p>
            <p className="text-[10px] text-slate-400">Vừa xong • Cộng đồng</p>
          </div>
        </div>
        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 border border-rose-200">
          #Hỏi &amp; đáp
        </span>
      </div>
      <div className="rounded-xl bg-white border border-slate-200/90 p-2.5 text-[11px] text-slate-700 leading-relaxed">
        Mọi người cho em hỏi cách phân biệt <strong>〜おかげで</strong> và <strong>〜せいで</strong> trong đề N3 ạ? 🙏
      </div>
      <div className="flex flex-wrap items-center gap-1.5">
        {['#Hỏi & đáp', '#JLPT', '#介護', '#社会', '+ Tạo chủ đề mới'].map((tag, i) => (
          <span
            key={tag}
            className={`text-[10px] font-bold px-2 py-0.5 rounded-lg border ${
              i === 1
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white text-slate-600 border-slate-200'
            }`}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

function ClassesVisualCard() {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-indigo-50 via-white to-sky-50/70 border border-indigo-200/80 p-3.5 space-y-2.5 shadow-2xs">
      <div className="grid grid-cols-3 gap-1.5 text-center">
        <div className="p-2 rounded-xl bg-blue-900 text-white shadow-2xs">
          <span className="text-sm block">🇯🇵</span>
          <span className="text-[10px] font-extrabold">Tiếng Nhật</span>
          <span className="block text-[9px] text-sky-200">N5 – N1</span>
        </div>
        <div className="p-2 rounded-xl bg-white border border-slate-200 text-slate-800">
          <span className="text-sm block">🩺</span>
          <span className="text-[10px] font-extrabold">Lớp 介護</span>
          <span className="block text-[9px] text-slate-500">Điều dưỡng</span>
        </div>
        <div className="p-2 rounded-xl bg-white border border-slate-200 text-slate-800">
          <span className="text-sm block">📖</span>
          <span className="text-[10px] font-extrabold">Tự học</span>
          <span className="block text-[9px] text-slate-500">Top 10 Quiz</span>
        </div>
      </div>

      <div className="rounded-xl bg-white border border-slate-200 p-2.5 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-800">
              N3A • Khóa 20
            </span>
            <span className="text-[10px] font-bold text-emerald-700">21:00 ~ 22:30 JST</span>
          </div>
          <p className="text-[11px] font-bold text-slate-900 truncate mt-1">
            Lớp Ôn Thi N3 Tổng Hợp
          </p>
        </div>
        <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-50 border border-amber-300 text-amber-900 text-[10px] font-extrabold">
          <Lock className="w-3 h-3" />
          <span>Cần cấp quyền</span>
        </span>
      </div>

      <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-amber-50/90 border border-amber-200 text-[10.5px] text-amber-950 font-semibold">
        <span className="text-sm leading-none shrink-0" aria-hidden="true">☎️</span>
        <span>Nhấn nút ☎️ Liên hệ Admin ở góc dưới trái để được hỗ trợ xếp lớp miễn phí</span>
      </div>
    </div>
  );
}

function WelfareVisualCard() {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-emerald-50 via-white to-amber-50/70 border border-emerald-200/80 p-3.5 space-y-2.5 shadow-2xs">
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-xl bg-indigo-50/90 border border-indigo-200 p-2.5 text-center space-y-1">
          <span className="text-lg block leading-none">🈴</span>
          <p className="text-[10.5px] font-extrabold text-indigo-950 leading-tight">Trung tâm Luyện đề</p>
          <p className="text-[9.5px] text-indigo-700 font-semibold">JLPT • 介護 • 社会</p>
        </div>
        <div className="rounded-xl bg-emerald-50/90 border border-emerald-200 p-2.5 text-center space-y-1">
          <span className="text-lg block leading-none">📒</span>
          <p className="text-[10.5px] font-extrabold text-emerald-950 leading-tight">Tài liệu học tập</p>
          <p className="text-[9.5px] text-emerald-700 font-semibold">Chọn lọc</p>
        </div>
        <div className="rounded-xl bg-amber-50/90 border border-amber-300 p-2.5 text-center space-y-1">
          <span className="text-lg block leading-none">👑</span>
          <p className="text-[10.5px] font-extrabold text-amber-950 leading-tight">Bảng xếp hạng</p>
          <p className="text-[9.5px] text-amber-800 font-semibold">21 bộ Quiz</p>
        </div>
      </div>

      <div className="rounded-xl bg-white border border-emerald-200 p-2.5 space-y-1 text-[10.5px]">
        <div className="flex items-center gap-1.5 font-extrabold text-emerald-800">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
          <span>Giải thích chi tiết 100%</span>
        </div>
        <p className="text-slate-600 leading-snug">
          Ôn thi JLPT (N5–N1), 介護福祉士.
        </p>
      </div>
    </div>
  );
}

function StudyToolsVisualCard() {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-teal-50 via-white to-sky-50/70 border border-teal-200/80 p-3.5 space-y-2 shadow-2xs">
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-xl bg-white border border-slate-200 p-2.5 space-y-1">
          <div className="flex items-center gap-1.5">
            <span className="text-sm">📘</span>
            <p className="text-[11px] font-extrabold text-slate-900">Từ vựng cá nhân</p>
          </div>
          <p className="text-[10px] text-slate-600 leading-snug">
            Lưu từ mới theo chủ đề N5–N1, 介護, 社会 để ôn tập mọi lúc.
          </p>
        </div>
        <div className="rounded-xl bg-emerald-100/90 border border-emerald-300 p-2.5 space-y-1">
          <div className="flex items-center gap-1.5">
            <span className="text-sm">💬</span>
            <p className="text-[11px] font-extrabold text-emerald-950">Bảng xếp hạng &amp; Chat</p>
          </div>
          <p className="text-[10px] text-emerald-900 leading-snug">
            Lập nhóm tự học, nhắn tin dễ đọc &amp; thu hồi tin nhắn tức thì.
          </p>
        </div>
      </div>
    </div>
  );
}

export function UserGuideModal({
  open,
  onClose,
  onNavigateTab,
  onOpenContactAdmin,
  activeTheme,
  t
}) {
  if (!open) return null;

  const primaryBtn = activeTheme?.primaryBtnClass || 'bg-rose-600 hover:bg-rose-700 text-white';

  const jumpTo = (tabId) => {
    onClose();
    if (onNavigateTab) onNavigateTab(tabId);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Hướng dẫn sử dụng Cộng đồng"
      className="fixed inset-0 z-[95] bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
    >
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90dvh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header hướng dẫn */}
        <div className="px-5 py-4 bg-gradient-to-r from-blue-900 via-indigo-900 to-sky-800 text-white flex items-start justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
              <Compass className="w-6 h-6 text-sky-200" />
            </div>
            <div className="min-w-0">
              <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/15 text-[10px] font-extrabold text-amber-200 mb-0.5">
                <Sparkles className="w-3 h-3" />
                <span>Cẩm nang học tập trực quan</span>
              </div>
              <h3 className="font-extrabold text-base sm:text-lg leading-snug">
                Hướng dẫn sử dụng Cộng đồng
              </h3>
              <p className="text-xs text-sky-100/90 mt-0.5">
                Các tính năng nổi bật giúp bạn học tiếng Nhật hiệu quả mỗi ngày
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t?.common?.close || 'Đóng'}
            className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nội dung 4 thẻ hướng dẫn kèm minh họa giao diện */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-slate-50/70">
          {/* 1. Cộng đồng */}
          <section className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
                  <Hash className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                    1. Đăng bài &amp; hỏi đáp kèm Hashtag trên Cộng đồng
                  </h4>
                  <p className="text-xs text-slate-500">
                    Kết nối cùng cộng đồng học viên &amp; giáo viên thiện nguyện
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => jumpTo('feed')}
                className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-bold transition"
              >
                <span>Mở ngay</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            <CommunityVisualCard />

            <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
              Bạn có thể đăng câu hỏi tiếng Nhật, chia sẻ mẹo học tập, đính kèm hình ảnh và gắn hashtag để mọi người dễ dàng tìm thấy và hỗ trợ nhanh nhất.
            </p>
          </section>

          {/* 2. Lớp học */}
          <section className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                  <Video className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                    2. Xem toàn bộ Lớp học &amp; Cách đăng ký tham gia lớp
                  </h4>
                  <p className="text-xs text-slate-500">
                    Lớp tiếng Nhật (N5–N1), Lớp 介護 và Lớp Tự học trực tuyến miễn phí
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => jumpTo('classes')}
                className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-[11px] font-bold transition"
              >
                <span>Xem lớp</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            <ClassesVisualCard />

            <div className="space-y-1.5 text-xs sm:text-[13px] text-slate-700 leading-relaxed">
              <p>
                • Trong tab <strong>Lớp học</strong>, bạn có thể xem đầy đủ danh sách tất cả các lớp đang mở theo từng trình độ cùng lịch học chuẩn giờ Nhật Bản (<strong>21:00 ~ 22:30 JST</strong>).
              </p>
              <p className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 font-medium">
                <strong>Lưu ý quan trọng:</strong> Để vào phòng học trực tuyến của lớp, tài khoản của bạn cần được <strong>cấp quyền xếp lớp</strong>. Hãy nhấn nút <strong>☎️ Liên hệ Admin</strong> để gửi nguyện vọng và được hỗ trợ xếp lớp hoàn toàn miễn phí!
              </p>
            </div>
          </section>

          {/* 3. Phúc lợi */}
          <section className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                    3. Luyện đề chuyên sâu trong tab Luyện đề
                  </h4>
                  <p className="text-xs text-slate-500">
                    Tự ôn luyện mỗi ngày với kho đề thi, tài liệu &amp; Quiz có giải thích chi tiết
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => jumpTo('welfare')}
                className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-[11px] font-bold transition"
              >
                <span>Học ngay</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            <WelfareVisualCard />

            <ul className="space-y-1.5 text-xs sm:text-[13px] text-slate-700 leading-relaxed">
              <li>
                • <strong>🈴 Trung tâm Luyện đề:</strong> Thực hành 100 bộ đề JLPT (N5–N1), 10 bộ đề 介護福祉士 kèm lời giải chi tiết từng câu.
              </li>
              <li>
                • <strong>📒 Tài liệu học tập:</strong> Mở và tải các giáo trình, đường dẫn học tập hữu ích được Ban quản trị chọn lọc chia sẻ.
              </li>
              <li>
                • <strong>👑 Bảng xếp hạng (Quiz):</strong> Làm nhanh 20 câu ngẫu nhiên mỗi chủ đề, và đua Top cùng cộng đồng.
              </li>
            </ul>
          </section>

          {/* 4. Từ vựng, Nhóm & Liên hệ Admin */}
          <section className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                  4. Bảng xếp hạng, Từ vựng &amp; Nhắn tin tiện lợi
                </h4>
                <p className="text-xs text-slate-500">
                  Cá nhân hóa việc học và trao đổi mọi lúc trên điện thoại
                </p>
              </div>
            </div>

            <StudyToolsVisualCard />

            <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
              Đua Top tại tab Bảng xếp hạng, học từ mới cùng Tài liệu học tập trong mục Từ vựng, nhắn tin thoải mái và gửi yêu cầu bất cứ lúc nào qua nút ☎️ Liên hệ Admin.
            </p>
          </section>
        </div>

        {/* Footer hành động nhanh */}
        <div className="p-4 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 shrink-0">
          {onOpenContactAdmin && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenContactAdmin();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-950 text-xs font-extrabold transition"
            >
              <Phone className="w-3.5 h-3.5 text-amber-700" />
              <span>☎️ Liên hệ Admin xin vào lớp</span>
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className={`ml-auto px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold shadow-xs transition ${primaryBtn}`}
          >
            {t?.common?.understood || 'Đã hiểu, bắt đầu học ngay'}
          </button>
        </div>
      </div>
    </div>
  );
}
