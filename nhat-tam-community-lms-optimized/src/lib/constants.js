export const APP_VERSION = 'Ver.sw01.73';

// Chuẩn hóa tên phiên bản gốc Ver.sw01 (và các bản nâng cấp Ver.sw01.1, Ver.sw01.2...), loại bỏ hoàn toàn chữ "vsw01"
export function formatAppVersion(version) {
  const raw = String(version || APP_VERSION).trim();
  if (!raw || raw === 'mới nhất') return raw;
  if (/^Ver\./i.test(raw)) return raw;
  if (/^v?sw01/i.test(raw)) return raw.replace(/^v?sw01/i, 'Ver.sw01');
  return raw.startsWith('v') ? raw : `Ver.${raw}`;
}
export const APP_SLOGAN = 'Chia sẻ yêu thương - nâng tầm tri thức';
export const APP_RELEASE_NOTES = {
  version: APP_VERSION,
  headline: 'Dọn sạch toàn bộ lỗi reading N3/N2 (1.868 từ) & nâng cấp phát âm MP3 ưu tiên + dự phòng giọng nữ mượt trên iOS, Android và PC!',
  highlights: [
    {
      icon: '🧹',
      title: 'Dọn sạch lỗi reading, OCR & thêm trường audioText riêng cho 1.868 từ vựng N3 & N2',
      desc: 'Sửa sạch 321 mục từ N2 bị mất okurigana, dính chữ OCR/tiếng Việt, lỗi biến âm (返品, 分別, 従業員, 中小企業, 店舗, 審判, 罰金, 分類, 暗算, 技術的に, 犠牲にする...) và thêm đủ する cho động từ nhóm 3 cùng 75 cách đọc phụ audioAlt cho N3.'
    },
    {
      icon: '🔊',
      title: 'Kiến trúc phát âm lai MP3 ưu tiên + fallback giọng nữ mượt mà trên iOS, Android & PC',
      desc: 'Tái sử dụng 1 HTMLAudioElement duy nhất giữ mở khóa trên iOS Safari, cache lỗi 404 tự chuyển tức thì về giọng nữ Web Speech API, sửa cleanSingleSegment() giữ nguyên (お)/(アルミ)/(洗濯用)... và bỏ trễ bất đồng bộ trên iOS.'
    },
    {
      icon: '🎚️',
      title: 'Thêm nút chỉnh tốc độ 1.0× / 0.8× & nút nghe cách đọc phụ ② cho từ N3 có dấu ／',
      desc: 'Lưu tùy chọn tốc độ đọc bền vững trên thiết bị và kèm sẵn script scripts/export-tts-manifest.mjs để xuất danh sách 1.943 clip MP3 khi cần tạo âm thanh phòng thu.'
    }
  ]
};

export const LATEST_POLICY_VERSION = '2026.3';

export const SYSTEM_ROLES = {
  NORMAL_USER: 'normal_user',
  DEPUTY_ADMIN: 'deputy_admin',
  ADMIN: 'admin',
  DEPUTY_SUPER_ADMIN: 'deputy_super_admin',
  SUPER_ADMIN: 'super_admin'
};

export const ROLE_RANK = {
  normal_user: 0,
  deputy_admin: 1,
  admin: 2,
  deputy_super_admin: 3,
  super_admin: 4
};

export const ROLE_META = {
  normal_user: {
    label: 'Thành viên',
    shortLabel: 'Thành viên',
    badgeClass: 'bg-slate-100 text-slate-700',
    description: 'Nhóm mặc định cho tài khoản mới (Thành viên, Học viên & Giáo viên thiện nguyện).'
  },
  deputy_admin: {
    label: 'Phó Admin',
    shortLabel: 'Phó Admin',
    badgeClass: 'bg-sky-100 text-sky-800',
    description: 'Quản lý & xóa tất cả bài đăng và bình luận trên trang cộng đồng, sử dụng hashtag Thông báo, xóa tài khoản thành viên và xem Giáo án / Kho tài liệu.'
  },
  admin: {
    label: 'Admin',
    shortLabel: 'Admin',
    badgeClass: 'bg-indigo-100 text-indigo-800',
    description: 'Bao gồm toàn bộ quyền của Phó Admin (quản lý & xóa bài đăng, bình luận cộng đồng), ghim bài đăng, quản lý lớp học, xem Giáo án & cấp quyền Kho tài liệu.'
  },
  deputy_super_admin: {
    label: 'Phó Super Admin',
    shortLabel: 'Phó Super Admin',
    badgeClass: 'bg-purple-100 text-purple-800',
    description: 'Quản lý toàn bộ người dùng, đặt lại mật khẩu, thay đổi tài khoản & vai trò, ghim & xóa tất cả bài đăng và bình luận, chỉnh sửa bài học, cấp quyền Giáo án & Kho tài liệu.'
  },
  super_admin: {
    label: 'Super Admin',
    shortLabel: 'Super Admin',
    badgeClass: 'bg-rose-100 text-rose-800',
    description: 'Toàn quyền hệ thống: quản lý người dùng, đặt lại mật khẩu, xóa tài khoản, thay đổi tài khoản & vai trò, ghim & xóa bài đăng và bình luận, chỉnh sửa bài học, cấp quyền Giáo án & Kho tài liệu.'
  }
};

export const GENDER_OPTIONS = ['Nam', 'Nữ', 'Khác'];

// Bộ icon tương tác bài viết: Like (👍) & Trái tim (❤️) nằm phía trước bộ icon mặt cười màu vàng
export const POST_REACTION_ICONS = [
  { id: 'like', emoji: '👍', label: 'Like' },
  { id: 'heart', emoji: '❤️', label: 'Trái tim' },
  { id: 'smile', emoji: '😊', label: 'Vui vẻ' },
  { id: 'grin', emoji: '😄', label: 'Hào hứng' },
  { id: 'joy', emoji: '😂', label: 'Cười lớn' },
  { id: 'love', emoji: '🥰', label: 'Yêu thích' },
  { id: 'wink', emoji: '😉', label: 'Nháy mắt' },
  { id: 'hug', emoji: '🤗', label: 'Ủng hộ' }
];

export const YELLOW_SMILEY_ICONS = POST_REACTION_ICONS.slice(2);

// Đồng bộ 3 loại tài khoản trên toàn hệ thống: Thành viên, Học viên, Giáo viên thiện nguyện
export const MEMBER_TYPES = {
  MEMBER: 'member',
  STUDENT: 'student',
  TEACHER: 'teacher'
};

export const MEMBER_TYPE_LABELS = {
  member: 'Thành viên',
  student: 'Học viên',
  teacher: 'Giáo viên thiện nguyện'
};

export const MEMBER_TYPE_BADGE_CLASS = {
  member: 'bg-sky-50 text-sky-700 border border-sky-200',
  student: 'bg-amber-50 text-amber-800 border border-amber-200',
  teacher: 'bg-emerald-50 text-emerald-700 border border-emerald-200'
};

export function getMemberTypeLabel(memberType, t = null) {
  if (memberType === 'teacher') return t?.common?.teacher || MEMBER_TYPE_LABELS.teacher;
  if (memberType === 'student') return t?.common?.student || MEMBER_TYPE_LABELS.student;
  if (memberType === 'member') return t?.common?.member || MEMBER_TYPE_LABELS.member;
  return '';
}

export const REPORT_CATEGORIES = [
  { id: 'app_bug', group: 'technical_content', label: 'Báo lỗi' },
  { id: 'violation_report', group: 'policy_privacy', label: 'Báo cáo vi phạm' },
  { id: 'app_feedback', group: 'technical_content', label: 'Góp ý cải tiến app' }
];

export const REPORT_STATUS_META = {
  pending: { label: 'Chờ xử lý', className: 'bg-amber-100 text-amber-800' },
  in_progress: { label: 'Đang kiểm tra', className: 'bg-blue-100 text-blue-800' },
  resolved: { label: 'Đã khắc phục', className: 'bg-emerald-100 text-emerald-800' },
  rejected: { label: 'Từ chối / Đóng', className: 'bg-slate-100 text-slate-600' }
};

export const PRIMARY_SUPER_ADMIN_USERNAME = 'luongtu1st';

export function normalizeRole(role) {
  const raw = String(role || '').trim().toLowerCase();
  if (!raw) return SYSTEM_ROLES.NORMAL_USER;
  if (raw === 'academic_admin' || raw === 'admin' || raw === 'quản trị viên') return SYSTEM_ROLES.ADMIN;
  if (raw === 'deputy_admin' || raw === 'phó admin' || raw === 'pho admin') return SYSTEM_ROLES.DEPUTY_ADMIN;
  if (raw === 'deputy_super_admin' || raw === 'phó super admin' || raw === 'pho super admin') return SYSTEM_ROLES.DEPUTY_SUPER_ADMIN;
  if (raw === 'super_admin' || raw === 'super admin') return SYSTEM_ROLES.SUPER_ADMIN;
  if (Object.values(SYSTEM_ROLES).includes(raw)) return raw;
  return SYSTEM_ROLES.NORMAL_USER;
}

export function isPrimarySuperAdmin(user) {
  if (!user) return false;
  const uname = String(user.username || '').trim().toLowerCase();
  return uname === PRIMARY_SUPER_ADMIN_USERNAME && normalizeRole(user.systemRole) === SYSTEM_ROLES.SUPER_ADMIN;
}

export function getEffectiveSystemRole(user) {
  if (!user) return SYSTEM_ROLES.NORMAL_USER;
  const normalized = normalizeRole(user.systemRole);
  if (normalized === SYSTEM_ROLES.SUPER_ADMIN && !isPrimarySuperAdmin(user)) {
    return SYSTEM_ROLES.DEPUTY_SUPER_ADMIN;
  }
  return normalized;
}

export function isSuperOrDeputy(role) {
  return role === SYSTEM_ROLES.SUPER_ADMIN || role === SYSTEM_ROLES.DEPUTY_SUPER_ADMIN;
}

// Phó Admin, Admin, Phó Super Admin, Super Admin
export function isAnyAdminRole(role) {
  const normalized = normalizeRole(role);
  return (
    normalized === SYSTEM_ROLES.DEPUTY_ADMIN ||
    normalized === SYSTEM_ROLES.ADMIN ||
    normalized === SYSTEM_ROLES.DEPUTY_SUPER_ADMIN ||
    normalized === SYSTEM_ROLES.SUPER_ADMIN
  );
}

// Quyền ghim bài đăng lên đầu trang cộng đồng: Super Admin, Phó Super Admin và Admin
export function canUserPinPosts(user) {
  if (!user) return false;
  return (
    user.systemRole === SYSTEM_ROLES.SUPER_ADMIN ||
    user.systemRole === SYSTEM_ROLES.DEPUTY_SUPER_ADMIN ||
    user.systemRole === SYSTEM_ROLES.ADMIN
  );
}

// Quyền xem mục Giáo án mẫu (Phó Admin trở lên hoặc Giáo viên thiện nguyện được cấp quyền)
export function canUserSeeLessons(user) {
  if (!user) return false;
  if (isAnyAdminRole(user.systemRole)) return true;
  return user.memberType === 'teacher' && Boolean(user.lessonAccessApproved);
}

// Quyền NHÌN THẤY & TRUY CẬP Kho tài liệu:
// Trừ tài khoản Học viên và tài khoản Thành viên (không phải Phó Admin/Admin) ra, tất cả các loại tài khoản khác đều được xem & truy cập
export function canUserAccessDocumentVault(user) {
  if (!user) return false;
  if (isAnyAdminRole(user.systemRole)) return true;
  if (user.memberType === 'student' || user.memberType === 'member' || !user.memberType) {
    return false;
  }
  return true;
}

// Quyền hiện tab "Tài liệu" (chứa Giáo án & Kho tài liệu)
export function canUserSeeMaterialsTab(user) {
  return canUserSeeLessons(user) || canUserAccessDocumentVault(user);
}

// Quyền TẢI LÊN (upload) & TẢI XUỐNG (download) trong Kho tài liệu:
// Super Admin, Phó Super Admin, Admin, Phó Admin hoặc tài khoản được cấp quyền (docVaultApproved)
export function canUserTransferVaultFiles(user) {
  if (!user) return false;
  if (isAnyAdminRole(user.systemRole)) return true;
  return canUserAccessDocumentVault(user) && Boolean(user.docVaultApproved);
}

// Kiểm tra tên nhóm: không chứa ký tự đặc biệt (chỉ chữ cái Unicode, số và khoảng trắng)
export const GROUP_NAME_VALID_REGEX = /^[\p{L}\p{N}\s]+$/u;

export function isValidGroupName(name) {
  const cleaned = String(name || '').trim();
  if (cleaned.length < 2 || cleaned.length > 50) return false;
  return GROUP_NAME_VALID_REGEX.test(cleaned);
}

// Danh mục con trong Quản lý lớp học & Tab Lớp học
export const CLASS_CATEGORIES = [
  { id: 'N5', label: 'Lớp N5', badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  { id: 'N4', label: 'Lớp N4', badgeClass: 'bg-teal-50 text-teal-700 border-teal-200' },
  { id: 'N3', label: 'Lớp N3', badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
  { id: 'N2', label: 'Lớp N2', badgeClass: 'bg-blue-50 text-blue-700 border-blue-200' },
  { id: 'N1', label: 'Lớp N1', badgeClass: 'bg-purple-50 text-purple-700 border-purple-200' },
  { id: 'KAIGO', label: 'Lớp 介護', badgeClass: 'bg-rose-50 text-rose-700 border-rose-200' },
  { id: 'SELF_STUDY', label: 'Lớp Tự học', badgeClass: 'bg-cyan-50 text-cyan-800 border-cyan-200' },
  { id: 'ENGLISH', label: 'Lớp tiếng Anh', badgeClass: 'bg-amber-50 text-amber-800 border-amber-200' },
  { id: 'CHINESE', label: 'Lớp tiếng Trung', badgeClass: 'bg-red-50 text-red-700 border-red-200' }
];

export function inferClassCategory(cls) {
  if (!cls) return 'N3';
  if (cls.category && CLASS_CATEGORIES.some((c) => c.id === cls.category)) {
    return cls.category;
  }
  const text = `${cls.code || ''} ${cls.title || ''}`.toUpperCase();
  if (text.includes('介護') || text.includes('KAIGO')) return 'KAIGO';
  if (text.includes('TỰ HỌC') || text.includes('SELF STUDY') || text.includes('SELF_STUDY') || text.includes('自習') || text.includes('自学')) return 'SELF_STUDY';
  if (text.includes('TIẾNG ANH') || text.includes('ENGLISH') || text.includes('TOEIC') || text.includes('IELTS')) return 'ENGLISH';
  if (text.includes('TIẾNG TRUNG') || text.includes('HSK') || text.includes('CHINESE') || text.includes('中文')) return 'CHINESE';
  if (text.includes('N5')) return 'N5';
  if (text.includes('N4')) return 'N4';
  if (text.includes('N3')) return 'N3';
  if (text.includes('N2')) return 'N2';
  if (text.includes('N1')) return 'N1';
  return 'N3';
}
