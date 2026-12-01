export const APP_VERSION = '2.6.0';
export const APP_SLOGAN = 'Chia sẻ yêu thương - Nâng tầm tri thức';
export const LATEST_POLICY_VERSION = '2026.2';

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
    description: 'Nhóm mặc định cho tài khoản mới (Học viên & Giáo viên tình nguyện).'
  },
  admin: {
    label: 'Admin',
    shortLabel: 'Admin',
    badgeClass: 'bg-indigo-100 text-indigo-800',
    description: 'Thêm hoặc xóa Học viên, Giáo viên trong các lớp học; xử lý báo lỗi & góp ý. Không thể thay đổi hoặc xóa Super Admin và Phó Super Admin.'
  },
  deputy_super_admin: {
    label: 'Phó Super Admin',
    shortLabel: 'Phó Super Admin',
    badgeClass: 'bg-purple-100 text-purple-800',
    description: 'Có toàn bộ quyền quản trị như Super Admin (cấp/hạ bậc quyền Admin, xóa quyền truy cập tài khoản, quản lý lớp & báo cáo), trừ việc thay đổi hoặc xóa quyền Super Admin.'
  },
  super_admin: {
    label: 'Super Admin',
    shortLabel: 'Super Admin',
    badgeClass: 'bg-rose-100 text-rose-800',
    description: 'Toàn quyền hệ thống: cấp quyền Phó Super Admin, Admin, hạ bậc quyền Admin và xóa quyền truy cập của tất cả các tài khoản người dùng.'
  }
};

export const AUTH_PROVIDER_LABELS = {
  id: 'ID hệ thống',
  direct: 'Tạo trực tiếp trên app',
  email: 'Email đã xác thực',
  google: 'Google đã xác thực'
};

export const MEMBER_TYPE_LABELS = {
  student: 'Học viên',
  teacher: 'Giáo viên tình nguyện'
};

export const REPORT_CATEGORIES = [
  {
    id: 'app_bug',
    group: 'technical_content',
    label: 'Báo lỗi'
  },
  {
    id: 'violation_report',
    group: 'policy_privacy',
    label: 'Báo cáo vi phạm'
  },
  {
    id: 'app_feedback',
    group: 'technical_content',
    label: 'Góp ý cải tiến app'
  }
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
