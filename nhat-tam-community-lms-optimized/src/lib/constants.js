export const APP_VERSION = '2.12.10';
export const APP_SLOGAN = 'Chia sẻ yêu thương - nâng tầm tri thức';
export const LATEST_POLICY_VERSION = '2026.3';

export const SYSTEM_ROLES = {
  NORMAL_USER: 'normal_user',
  ADMIN: 'admin',
  DEPUTY_SUPER_ADMIN: 'deputy_super_admin',
  SUPER_ADMIN: 'super_admin'
};

export const ROLE_RANK = {
  normal_user: 0,
  admin: 1,
  deputy_super_admin: 2,
  super_admin: 3
};

export const ROLE_META = {
  normal_user: {
    label: 'Thành viên',
    shortLabel: 'Thành viên',
    badgeClass: 'bg-slate-100 text-slate-700',
    description: 'Nhóm mặc định cho tài khoản mới (Học viên & Giáo viên thiện nguyện).'
  },
  admin: {
    label: 'Admin',
    shortLabel: 'Admin',
    badgeClass: 'bg-indigo-100 text-indigo-800',
    description: 'Thêm hoặc xóa Học viên, Giáo viên trong các lớp học; xem Giáo án; tự xóa bài đăng của mình; xử lý báo lỗi & góp ý.'
  },
  deputy_super_admin: {
    label: 'Phó Super Admin',
    shortLabel: 'Phó Super Admin',
    badgeClass: 'bg-purple-100 text-purple-800',
    description: 'Quản lý tất cả người dùng online/offline, thêm/xóa quyền Admin & Phó Super Admin, cấp quyền Giáo án, xóa bài đăng của tất cả người dùng (không thể xóa Super Admin).'
  },
  super_admin: {
    label: 'Super Admin',
    shortLabel: 'Super Admin',
    badgeClass: 'bg-rose-100 text-rose-800',
    description: 'Toàn quyền hệ thống: quản lý người dùng online/offline, thêm/xóa quyền Admin & Phó Super Admin, cấp quyền Giáo án, xóa quyền truy cập và xóa bài đăng của tất cả người dùng.'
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

export const MEMBER_TYPE_LABELS = {
  student: 'Học viên',
  teacher: 'Giáo viên thiện nguyện'
};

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

export function normalizeRole(role) {
  if (role === 'academic_admin') return SYSTEM_ROLES.ADMIN;
  if (Object.values(SYSTEM_ROLES).includes(role)) return role;
  return SYSTEM_ROLES.NORMAL_USER;
}

export function isSuperOrDeputy(role) {
  return role === SYSTEM_ROLES.SUPER_ADMIN || role === SYSTEM_ROLES.DEPUTY_SUPER_ADMIN;
}

export function isAnyAdminRole(role) {
  return role !== SYSTEM_ROLES.NORMAL_USER;
}

export function canUserSeeLessons(user) {
  if (!user) return false;
  if (isAnyAdminRole(user.systemRole)) return true;
  return user.memberType === 'teacher' && Boolean(user.lessonAccessApproved);
}

// Kiểm tra tên nhóm: không chứa ký tự đặc biệt (chỉ chữ cái Unicode, số và khoảng trắng)
export const GROUP_NAME_VALID_REGEX = /^[\p{L}\p{N}\s]+$/u;

export function isValidGroupName(name) {
  const cleaned = String(name || '').trim();
  if (cleaned.length < 2 || cleaned.length > 50) return false;
  return GROUP_NAME_VALID_REGEX.test(cleaned);
}


// 8 danh mục con trong Quản lý lớp học
export const CLASS_CATEGORIES = [
  { id: 'N5', label: 'Lớp N5', badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  { id: 'N4', label: 'Lớp N4', badgeClass: 'bg-teal-50 text-teal-700 border-teal-200' },
  { id: 'N3', label: 'Lớp N3', badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
  { id: 'N2', label: 'Lớp N2', badgeClass: 'bg-blue-50 text-blue-700 border-blue-200' },
  { id: 'N1', label: 'Lớp N1', badgeClass: 'bg-purple-50 text-purple-700 border-purple-200' },
  { id: 'KAIGO', label: 'Lớp 介護', badgeClass: 'bg-rose-50 text-rose-700 border-rose-200' },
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
  if (text.includes('TIẾNG ANH') || text.includes('ENGLISH') || text.includes('TOEIC') || text.includes('IELTS')) return 'ENGLISH';
  if (text.includes('TIẾNG TRUNG') || text.includes('HSK') || text.includes('CHINESE') || text.includes('中文')) return 'CHINESE';
  if (text.includes('N5')) return 'N5';
  if (text.includes('N4')) return 'N4';
  if (text.includes('N3')) return 'N3';
  if (text.includes('N2')) return 'N2';
  if (text.includes('N1')) return 'N1';
  return 'N3';
}
