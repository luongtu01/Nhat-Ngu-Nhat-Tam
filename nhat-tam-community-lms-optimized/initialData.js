import { LATEST_POLICY_VERSION, SYSTEM_ROLES } from '../lib/constants';

// Tài khoản mặc định hệ thống (mật khẩu lưu dạng băm SHA-256)
export const INITIAL_USERS = [
  {
    id: 'u_super_admin',
    username: 'luongtu1st',
    name: 'Lương Tú',
    gender: 'Nam',
    avatarUrl: '',
    passwordHash: '53fca73df30dcaf041874b17c7ac8a0d1fa8deadbb1b0b972c16d65a86b58669',
    fallbackPlainB64: 'plain_THVvbmd0dV8xc3Q=',
    systemRole: SYSTEM_ROLES.SUPER_ADMIN,
    accessStatus: 'active',
    lessonAccessApproved: true,
    isOnline: false,
    memberType: 'teacher',
    profileCompleted: true,
    bio: 'Quản trị viên hệ thống & giáo viên thiện nguyện Thiện Nguyện Nhật Ngữ Nhất Tâm.',
    studyGoal: 'Ôn tập & Luyện thi 介護・社会福祉士',
    acceptedPolicyVersion: LATEST_POLICY_VERSION,
    acceptedPolicyAt: '2026-11-01T08:00:00.000Z',
    createdAt: '2026-01-10T00:00:00.000Z',
    lastLoginAt: null
  },
  {
    id: 'u_deputy_nhattam2020',
    username: 'nhattam2020',
    name: 'Nhất Tâm 2020',
    gender: 'Khác',
    avatarUrl: '',
    passwordHash: 'f3c018d08c75bdb8be6d4135641538bbeecb9ac9ad8160a893303ee61735f196',
    fallbackPlainB64: 'plain_TmhhdHRhbTIwMjA=',
    systemRole: SYSTEM_ROLES.DEPUTY_SUPER_ADMIN,
    accessStatus: 'active',
    lessonAccessApproved: true,
    isOnline: false,
    memberType: 'teacher',
    profileCompleted: true,
    bio: 'Phó Super Admin điều phối hoạt động cộng đồng Thiện Nguyện Nhật Ngữ Nhất Tâm.',
    studyGoal: 'Quản trị & phát triển cộng đồng Nhất Tâm',
    acceptedPolicyVersion: LATEST_POLICY_VERSION,
    acceptedPolicyAt: '2026-12-01T08:00:00.000Z',
    createdAt: '2026-04-14T00:00:00.000Z',
    lastLoginAt: null
  },
  {
    id: 'u_admin_minhhien03',
    username: 'minhhien03',
    name: 'Minh Hiền',
    gender: 'Nữ',
    avatarUrl: '',
    passwordHash: 'b2998c2068b6699755ec4c9bb08c56ca6756576c93d7409cbbc14fa61c756f4d',
    fallbackPlainB64: 'plain_bWluaGhpZW5AMDM=',
    systemRole: SYSTEM_ROLES.ADMIN,
    accessStatus: 'active',
    lessonAccessApproved: true,
    isOnline: false,
    memberType: 'teacher',
    profileCompleted: true,
    bio: 'Admin phụ trách học vụ và kết nối lớp học tại Thiện Nguyện Nhật Ngữ Nhất Tâm.',
    studyGoal: 'Hỗ trợ lớp học tiếng Nhật thiện nguyện',
    acceptedPolicyVersion: LATEST_POLICY_VERSION,
    acceptedPolicyAt: '2026-12-01T08:00:00.000Z',
    createdAt: '2026-05-01T00:00:00.000Z',
    lastLoginAt: null
  },
  {
    id: 'u_admin_nhattam01',
    username: 'nhattam01',
    name: 'Nhất Tâm 01',
    gender: 'Khác',
    avatarUrl: '',
    passwordHash: 'bf5a981fe93cb2dc720908eced836b56c1d1f3f47eab85221a86a1a28f989861',
    fallbackPlainB64: 'plain_TmhhdHRhbTAx',
    systemRole: SYSTEM_ROLES.ADMIN,
    accessStatus: 'active',
    lessonAccessApproved: true,
    isOnline: false,
    memberType: 'teacher',
    profileCompleted: true,
    bio: 'Admin điều phối lớp học và hỗ trợ thành viên cộng đồng Nhất Tâm.',
    studyGoal: 'Điều phối lớp học & kết nối cộng đồng',
    acceptedPolicyVersion: LATEST_POLICY_VERSION,
    acceptedPolicyAt: '2026-12-01T08:00:00.000Z',
    createdAt: '2026-05-15T00:00:00.000Z',
    lastLoginAt: null
  },
  {
    id: 'u_teacher_kimngan01',
    username: 'kimngan01',
    name: 'Kim Ngân',
    gender: 'Nữ',
    avatarUrl: '',
    passwordHash: '174d6e5e6d995ff632dec1888060f70b7496231191c34c386e555d5d32a46518',
    fallbackPlainB64: 'plain_S2ltbmdhbjAx',
    systemRole: SYSTEM_ROLES.NORMAL_USER,
    accessStatus: 'active',
    lessonAccessApproved: true,
    isOnline: false,
    memberType: 'teacher',
    profileCompleted: true,
    bio: 'Giáo viên thiện nguyện đồng hành giảng dạy tiếng Nhật cùng cộng đồng Nhất Tâm.',
    studyGoal: 'Giảng dạy thiện nguyện & chia sẻ tiếng Nhật',
    acceptedPolicyVersion: LATEST_POLICY_VERSION,
    acceptedPolicyAt: '2026-12-01T08:00:00.000Z',
    createdAt: '2026-06-01T00:00:00.000Z',
    lastLoginAt: null
  },
  {
    id: 'u_student_ngoclam01',
    username: 'ngoclam01',
    name: 'Ngọc Lâm',
    gender: 'Nam',
    avatarUrl: '',
    passwordHash: '29c1b10ef459bd8324ef133cb9f5f4d72fd4974bf353b743a5dc31c04de70f42',
    fallbackPlainB64: 'plain_TmdvY2xhbTAx',
    systemRole: SYSTEM_ROLES.NORMAL_USER,
    accessStatus: 'active',
    lessonAccessApproved: false,
    isOnline: false,
    memberType: 'student',
    profileCompleted: true,
    bio: 'Học viên cộng đồng Thiện Nguyện Nhật Ngữ Nhất Tâm.',
    studyGoal: 'Học tiếng Nhật & luyện đề JLPT',
    acceptedPolicyVersion: LATEST_POLICY_VERSION,
    acceptedPolicyAt: '2026-12-01T08:00:00.000Z',
    createdAt: '2026-06-15T00:00:00.000Z',
    lastLoginAt: null
  }
];

export const INITIAL_POSTS = [];
export const INITIAL_FRIEND_REQUESTS = [];
export const INITIAL_CHAT_MESSAGES = [];
export const INITIAL_REPORTS = [];

export const INITIAL_CLASSES = [
  {
    id: 'cl1',
    category: 'N3',
    code: 'N3A - Khóa 20',
    title: 'Lớp Ôn Thi N3 Tổng Hợp (Ngữ pháp & Đọc hiểu)',
    scheduleGroup: 'mon_wed_fri',
    schedule: 'Thứ 2, Thứ 4, Thứ 6 • 21:00 ~ 22:30 (Giờ Nhật Bản)',
    teamsUrl: 'https://teams.microsoft.com/',
    note: 'Tắt mic ngay khi vào phòng. Chuẩn bị sẵn bài tập trước giờ học.',
    teacherIds: ['u_super_admin', 'u_teacher_kimngan01'],
    studentIds: ['u_student_ngoclam01']
  },
  {
    id: 'cl2',
    category: 'N2',
    code: 'N2B - Khóa 18',
    title: 'Lớp Luyện Nghe & Kaiwa Thực Chiến N2',
    scheduleGroup: 'tue_thu_sat',
    schedule: 'Thứ 3, Thứ 5, Thứ 7 • 21:00 ~ 22:30 (Giờ Nhật Bản)',
    teamsUrl: 'https://teams.microsoft.com/',
    note: 'Vui lòng đổi tên hiển thị đúng cú pháp [Mã lớp - Họ tên].',
    teacherIds: ['u_super_admin', 'u_admin_minhhien03'],
    studentIds: []
  }
];

export const INITIAL_LESSONS = [
  {
    id: 'ls1',
    classId: 'cl1',
    level: 'N3',
    title: 'Giáo án N3 - Bài 12: Kính ngữ trong môi trường công sở Nhật Bản',
    pdfFilename: 'NhatTam_N3_Bai12_Keigo_v2.pdf',
    updatedAt: 'Cập nhật bởi Lương Tú',
    duration: '90 phút',
    objectives: 'Giúp học viên phân biệt chính xác 尊敬語 (Tôn kính ngữ), 謙譲語 (Khiêm nhường ngữ) và 丁寧語 (Lịch sự ngữ) trong giao tiếp qua điện thoại và tiếp khách.',
    slides: [
      '1. Khởi động (10 phút): Tình huống nghe hội thoại lễ tân công ty Nhật và nhận diện lỗi dùng kính ngữ.',
      '2. Trọng tâm ngữ pháp (30 phút): Quy tắc biến đổi お＋Vます＋になる và ご＋Danh từ＋する.',
      '3. Thực hành đóng vai (35 phút): Chia nhóm 2 người luyện tập gọi điện hẹn lịch.',
      '4. Tổng kết & Bài tập về nhà (15 phút): Giao phiếu luyện tập và giải đáp thắc mắc.'
    ]
  },
  {
    id: 'ls2',
    classId: 'cl2',
    level: 'N2',
    title: 'Giáo án N2 - Chuyên đề Đọc hiểu Trung văn & Chủ trương tác giả',
    pdfFilename: 'NhatTam_N2_Dokkai_Chubun.pdf',
    updatedAt: 'Cập nhật bởi Đội ngũ Giáo viên Nhất Tâm',
    duration: '90 phút',
    objectives: 'Nắm vững kỹ thuật tìm từ khóa nối câu (指示語・接続詞) và xác định câu chủ đề ở đoạn mở đầu/kết thúc.',
    slides: [
      '1. Phân tích cấu trúc đoạn văn nghị luận tiếng Nhật (起承転結).',
      '2. Nhận diện bẫy diễn đạt tương đương (言い換え) trong đề thi JLPT N2.',
      '3. Luyện giải trực tiếp 2 bài đọc trung văn có bấm giờ.'
    ]
  }
];

export const INITIAL_VOCAB = [
  { id: 'v1', word: '思いやり', reading: 'おもいやり', meaning: 'Sự quan tâm, thấu hiểu, lòng trắc ẩn', level: 'N3', example: 'お年寄りに対する思いやりが大切です。' },
  { id: 'v2', word: '権利擁護', reading: 'けんりようご', meaning: 'Bảo vệ quyền lợi (Advocacy - thuật ngữ 社会福祉士)', level: '福祉', example: '判断能力が低下した高齢者の権利擁護を支援する。' },
  { id: 'v3', word: '誤嚥性肺炎', reading: 'ごえんせいはいえん', meaning: 'Viêm phổi do sặc/hít nhầm (thuật ngữ 介護福祉士)', level: '介護', example: '食後の口腔ケアは誤嚥性肺炎の予防に効果的です。' },
  { id: 'v4', word: '把握する', reading: 'はあくする', meaning: 'Nắm bắt, hiểu rõ tình hình', level: 'N2', example: '利用者の生活状況を正確に把握する。' }
];
