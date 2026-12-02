export const APP_VERSION = '2.12.2';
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
    label: 'Người dùng bình thường',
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
