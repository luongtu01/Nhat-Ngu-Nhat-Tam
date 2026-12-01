import React from 'react';
import {
  HeartHandshake, ShieldAlert, Flag, Calendar, Users, BookOpen,
  GraduationCap, Award, Mail, ExternalLink, ArrowRight, CheckCircle2,
  Sparkles, Globe
} from 'lucide-react';
import { APP_SLOGAN } from '../lib/constants';

const HIGHLIGHTS = [
  { label: 'Ngày thành lập', value: '14/04/2020', sub: 'Khởi nguồn từ 3 thành viên', icon: Calendar },
  { label: 'Khóa học miễn phí', value: '15+ khóa', sub: '3 khóa/năm • 4 tháng/khóa', icon: BookOpen },
  { label: 'Quy mô lớp học', value: '278+ lớp', sub: 'Trình độ N5, N4, N3, N2', icon: GraduationCap },
  { label: 'Cộng đồng gắn kết', value: '2.509+ lượt', sub: 'Học viên • 868+ lượt GV', icon: Users }
];

const TIMELINE = [
  {
    period: '03/2020',
    title: 'Khởi xướng ý tưởng',
    desc: '3 thành viên ban đầu lên ý tưởng xây dựng nhóm dạy tiếng Nhật thiện nguyện online miễn phí.'
  },
  {
    period: '14/04/2020',
    title: 'Chính thức thành lập',
    desc: 'Chiêu mộ đội ngũ Admin đầu tiên, thành lập Thiện Nguyện Nhật Ngữ Nhất Tâm (一心日本語ボランティア会).'
  },
  {
    period: '01/06/2020',
    title: 'Khai giảng Khóa 1',
    desc: 'Tuyển giáo viên, xây dựng giáo án chung, thi xếp lớp và khai giảng khóa học online miễn phí đầu tiên.'
  },
  {
    period: 'Hiện nay',
    title: 'Phát triển bền vững',
    desc: 'Duy trì đều đặn các khóa học (tổng kết Khóa 15 đạt 278 lớp, 2.509 lượt học viên; tiếp tục mở rộng Khóa 20+), đội ngũ 21+ Admin, các buổi offline và nền tảng học tập Nhất Tâm.'
  }
];

const OPERATING_STEPS = [
  'Tìm kiếm & kết nối các anh chị tình nguyện viên có tâm huyết giảng dạy tiếng Nhật.',
  'Tổ chức chia sẻ, luyện tập phương pháp đứng lớp trước khi phân công giảng dạy.',
  'Xây dựng hệ thống giáo án và phương pháp giảng dạy chuẩn chung cho toàn nhóm.',
  'Tuyển học viên, tổ chức thi đầu vào và xếp lớp phù hợp theo trình độ (N5, N4, N3, N2).',
  'Duy trì dự án lâu dài, ổn định theo chu kỳ 4 tháng / khóa (3 khóa / năm).'
];

const VALUES = [
  {
    role: 'Đối với Học viên',
    accent: 'border-emerald-200 bg-emerald-50/50',
    titleColor: 'text-emerald-800',
    points: [
      'Học tập, rèn luyện tiếng Nhật hoàn toàn miễn phí.',
      'Nhận lời khuyên thực tế từ các sensei về công việc, học tập và cuộc sống tại Nhật.',
      'Giao lưu, kết bạn và tìm thêm động lực phát triển bản thân.'
    ]
  },
  {
    role: 'Đối với Giáo viên tình nguyện',
    accent: 'border-indigo-200 bg-indigo-50/50',
    titleColor: 'text-indigo-800',
    points: [
      'Trau dồi kỹ năng giảng dạy tiếng Nhật và kỹ năng mềm (làm việc nhóm, thuyết trình, xử lý tình huống).',
      'Kết nối cộng đồng sensei tại Nhật Bản và Việt Nam để sẻ chia kinh nghiệm.',
      'Tự tin hơn và lan tỏa năng lượng sống tích cực khi giúp đỡ người khác.'
    ]
  },
  {
    role: 'Đối với Đội ngũ Admin',
    accent: 'border-rose-200 bg-rose-50/50',
    titleColor: 'text-rose-800',
    points: [
      'Rèn luyện năng lực quản lý, lập kế hoạch, truyền tải thông tin và giải quyết vấn đề.',
      'Đóng góp thiết thực cho cộng đồng người Việt xa xứ và quê hương.',
      'Mở rộng mạng lưới bạn bè, đồng đội chất lượng cho cuộc sống và sự nghiệp.'
    ]
  }
];

export function AboutTab({ t, onNavigateTab, onOpenReport }) {
  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* 1. Hero Card — Giới thiệu tổng quan ngắn gọn */}
      <section className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
        <div className="bg-gradient-to-br from-rose-600 via-rose-700 to-red-700 text-white p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white p-1.5 shadow-lg ring-4 ring-white/20 shrink-0">
              <img
                src="/logo.png"
                alt="Logo Thiện Nguyện Nhật Ngữ Nhất Tâm"
                className="w-full h-full object-contain rounded-xl"
              />
            </div>
            <div className="space-y-1.5 min-w-0">
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white/15 border border-white/25 text-[11px] font-bold text-amber-200">
                <HeartHandshake className="w-3.5 h-3.5 shrink-0" />
                <span>{t?.slogan || APP_SLOGAN}</span>
              </div>
              <h2 className="font-extrabold text-lg sm:text-2xl leading-tight tracking-tight">
                Thiện Nguyện Nhật Ngữ Nhất Tâm
              </h2>
              <p className="text-xs sm:text-sm text-rose-100 font-medium">
                一心日本語ボランティア会 • Thành lập ngày 14/04/2020
              </p>
            </div>
          </div>

          <p className="mt-4 text-xs sm:text-sm text-rose-50 leading-relaxed bg-white/10 border border-white/15 rounded-xl p-3.5">
            <strong>Thiện Nguyện Nhật Ngữ Nhất Tâm</strong> là tổ chức tình nguyện tự phát chuyên giảng dạy tiếng Nhật trực tuyến <strong>hoàn toàn miễn phí</strong> và phi lợi nhuận — <strong>không nhận tài trợ</strong> từ các Nghiệp đoàn, công ty XKLĐ hay tổ chức thương mại nào. Mái nhà chung Nhất Tâm hướng đến hỗ trợ người Việt vượt qua rào cản ngôn ngữ và gắn kết cộng đồng nghĩa tình tại Nhật Bản.
          </p>
        </div>

        {/* Thông báo hoàn toàn miễn phí & chống lừa đảo */}
        <div className="p-4 bg-amber-50/90 border-t border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2 text-xs text-amber-950 leading-relaxed">
            <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <span>
              <strong>Cảnh giác lừa đảo:</strong> Mọi lớp học và hoạt động tại Nhất Tâm đều <strong className="text-rose-700">miễn phí 100%</strong>. Nếu phát hiện mạo danh thu phí, hãy báo ngay cho Admin.
            </span>
          </div>
          <button
            type="button"
            onClick={() =>
              onOpenReport({
                targetType: 'scam_alert',
                targetId: 'about_free_notice',
                targetLabel: 'Báo cáo hành vi lừa đảo / mạo danh thu phí',
                defaultCategory: 'violation_report'
              })
            }
            className="shrink-0 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition"
          >
            <Flag className="w-3.5 h-3.5" />
            <span>Báo cáo cho Admin</span>
          </button>
        </div>
      </section>

      {/* 2. Dấu ấn nổi bật (4 con số dễ nhớ) */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
        {HIGHLIGHTS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="bg-white rounded-2xl p-3.5 border border-slate-200/90 shadow-xs space-y-1"
            >
              <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                <Icon className="w-4 h-4" />
              </div>
              <p className="font-extrabold text-base sm:text-lg text-slate-900 pt-1">{item.value}</p>
              <p className="text-xs font-bold text-slate-700">{item.label}</p>
              <p className="text-[11px] text-slate-500 leading-snug">{item.sub}</p>
            </div>
          );
        })}
      </section>

      {/* 3. Mục tiêu & Hình thức hoạt động */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs space-y-3">
          <h3 className="font-bold text-slate-900 text-sm sm:text-base flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-rose-600" />
            <span>Mục tiêu cốt lõi</span>
          </h3>
          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong>Dạy tiếng Nhật miễn phí</strong> cho người Việt gặp khó khăn trong công việc và sinh hoạt do rào cản ngôn ngữ.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong>Kết nối & nâng đỡ tinh thần</strong> cho những người con Việt Nam đang học tập, làm việc xa quê tại Nhật Bản.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong>Mở rộng hoạt động cộng đồng</strong> như giao lưu offline, xây dựng các nhóm tự học ngoài tiếng Nhật (介護・社会福祉士...).
              </span>
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs space-y-3">
          <h3 className="font-bold text-slate-900 text-sm sm:text-base flex items-center gap-2">
            <Award className="w-4 h-4 text-indigo-600" />
            <span>Hình thức hoạt động</span>
          </h3>
          <ol className="space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
            {OPERATING_STEPS.map((step, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-indigo-50 text-indigo-700 font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. Hành trình phát triển */}
      <section className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs space-y-3.5">
        <h3 className="font-bold text-slate-900 text-sm sm:text-base flex items-center gap-2">
          <Calendar className="w-4 h-4 text-rose-600" />
          <span>Hành trình hình thành & phát triển</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {TIMELINE.map((item) => (
            <div key={item.period} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-md bg-rose-600 text-white">
                  {item.period}
                </span>
                <span className="font-bold text-xs sm:text-sm text-slate-900">{item.title}</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Giá trị đem lại cho từng thành viên */}
      <section className="space-y-3">
        <h3 className="font-bold text-slate-900 text-sm sm:text-base px-1">
          Giá trị Nhất Tâm mang lại
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {VALUES.map((v) => (
            <div key={v.role} className={`rounded-2xl p-4 border space-y-2.5 ${v.accent}`}>
              <h4 className={`font-bold text-xs sm:text-sm ${v.titleColor}`}>{v.role}</h4>
              <ul className="space-y-1.5 text-xs text-slate-700 leading-relaxed list-disc pl-4">
                {v.points.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Kênh liên hệ chính thức & Nút đi tiếp */}
      <section className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs space-y-4">
        <h3 className="font-bold text-slate-900 text-sm sm:text-base flex items-center gap-2">
          <Globe className="w-4 h-4 text-indigo-600" />
          <span>Kênh thông tin chính thức của Nhất Tâm</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
          <a
            href="https://www.facebook.com/ThienNguyenNhatNguNhatTam"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl border border-slate-200 hover:border-blue-400 hover:bg-blue-50/40 transition flex items-center justify-between gap-2"
          >
            <div className="min-w-0">
              <p className="font-bold text-slate-900">Fanpage Facebook</p>
              <p className="text-[11px] text-blue-700 truncate">ThienNguyenNhatNguNhatTam</p>
            </div>
            <ExternalLink className="w-4 h-4 text-slate-400 shrink-0" />
          </a>

          <a
            href="mailto:nhatngunhattam2020@gmail.com"
            className="p-3 rounded-xl border border-slate-200 hover:border-rose-400 hover:bg-rose-50/40 transition flex items-center justify-between gap-2"
          >
            <div className="min-w-0">
              <p className="font-bold text-slate-900">Email liên hệ</p>
              <p className="text-[11px] text-rose-700 truncate">nhatngunhattam2020@gmail.com</p>
            </div>
            <Mail className="w-4 h-4 text-slate-400 shrink-0" />
          </a>

          <a
            href="https://www.tiktok.com/@tnnhatngunhatam"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl border border-slate-200 hover:border-slate-500 hover:bg-slate-50 transition flex items-center justify-between gap-2"
          >
            <div className="min-w-0">
              <p className="font-bold text-slate-900">TikTok</p>
              <p className="text-[11px] text-slate-600 truncate">@tnnhatngunhatam</p>
            </div>
            <ExternalLink className="w-4 h-4 text-slate-400 shrink-0" />
          </a>
        </div>

        <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => onNavigateTab('feed')}
            className="flex-1 min-w-[140px] py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition"
          >
            <span>Vào Cộng đồng</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab('classes')}
            className="flex-1 min-w-[140px] py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition"
          >
            <span>Xem Lớp học</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
