import { LATEST_POLICY_VERSION, SYSTEM_ROLES } from '../lib/constants';

// SHA-256("Luongtu_1st")
const SUPER_ADMIN_SHA256 = '53fca73df30dcaf041874b17c7ac8a0d1fa8deadbb1b0b972c16d65a86b58669';

export const INITIAL_USERS = [
  {
    id: 'u1',
    username: 'luongtu1st',
    name: 'Lương Tú',
    email: 'admin@nhattam.edu.vn',
    passwordHash: SUPER_ADMIN_SHA256,
    fallbackPlainB64: 'plain_THVvbmd0dV8xc3Q=',
    authProvider: 'id',
    systemRole: SYSTEM_ROLES.SUPER_ADMIN,
    accessStatus: 'active',
    memberType: 'teacher',
    profileCompleted: true,
    bio: 'Quản trị viên hệ thống & giáo viên tình nguyện Nhật Ngữ Nhất Tâm. Đang công tác lĩnh vực 介護福祉士 và ôn luyện 社会福祉士 / スクールソーシャルワーカー tại Nhật Bản.',
    studyGoal: 'Luyện đề 社会福祉士 & 介護福祉士',
    acceptedPolicyVersion: LATEST_POLICY_VERSION,
    acceptedPolicyAt: '2026-11-01T08:00:00.000Z',
    createdAt: '2026-01-10T00:00:00.000Z',
    lastLoginAt: '2026-12-01T08:00:00.000Z'
  },
  {
    id: 'u2',
    username: 'hocvu',
    name: 'Cô Minh Anh',
    email: 'hocvu@nhattam.edu.vn',
    passwordHash: 'demo_academic',
    authProvider: 'email',
    systemRole: SYSTEM_ROLES.ADMIN,
    accessStatus: 'active',
    memberType: 'teacher',
    profileCompleted: true,
    bio: 'Admin phụ trách học vụ & sắp xếp lớp N3-N2 tại Nhật Ngữ Nhất Tâm. Hỗ trợ kết nối giáo viên và học viên vào đúng lớp học.',
    studyGoal: 'Điều phối lớp JLPT N3 / N2',
    acceptedPolicyVersion: LATEST_POLICY_VERSION,
    acceptedPolicyAt: '2026-11-02T09:30:00.000Z',
    createdAt: '2026-02-15T00:00:00.000Z',
    lastLoginAt: '2026-11-30T14:20:00.000Z'
  },
  {
    id: 'u3',
    username: 'hoangnam',
    name: 'Thầy Hoàng Nam',
    email: 'hoangnam.sensei@gmail.com',
    passwordHash: 'demo_teacher',
    authProvider: 'google',
    systemRole: SYSTEM_ROLES.NORMAL_USER,
    accessStatus: 'active',
    memberType: 'teacher',
    profileCompleted: true,
    bio: 'Giáo viên tình nguyện lớp N4-N3, yêu thích giảng dạy ngữ pháp ứng dụng và Kaiwa đời sống tại Nhật.',
    studyGoal: 'Giảng dạy N4/N3 & ôn N1',
    acceptedPolicyVersion: LATEST_POLICY_VERSION,
    acceptedPolicyAt: '2026-11-05T11:00:00.000Z',
    createdAt: '2026-03-01T00:00:00.000Z',
    lastLoginAt: '2026-11-29T19:00:00.000Z'
  },
  {
    id: 'u4',
    username: 'thuha',
    name: 'Nguyễn Thu Hà',
    email: 'thuha.n3@gmail.com',
    passwordHash: 'demo_student',
    authProvider: 'email',
    systemRole: SYSTEM_ROLES.NORMAL_USER,
    accessStatus: 'active',
    memberType: 'student',
    profileCompleted: true,
    bio: 'Học viên lớp N3A khóa 20. Mục tiêu đỗ JLPT N3 kỳ tháng 7 và ôn tập kiến thức 介護福祉士.',
    studyGoal: 'Luyện đề JLPT N3 & 介護福祉士',
    acceptedPolicyVersion: null,
    acceptedPolicyAt: null,
    createdAt: '2026-09-12T00:00:00.000Z',
    lastLoginAt: '2026-11-28T21:15:00.000Z'
  }
];

export const INITIAL_CLASSES = [
  {
    id: 'cl1',
    code: 'N3A - Khóa 20',
    title: 'Lớp Ôn Thi N3 Tổng Hợp (Ngữ pháp & Đọc hiểu)',
    scheduleGroup: 'mon_wed_fri',
    schedule: 'Thứ 2, Thứ 4, Thứ 6 • 21:00 ~ 22:30 (Giờ Nhật Bản)',
    teamsUrl: 'https://teams.microsoft.com/',
    note: 'Tắt mic ngay khi vào phòng. Chuẩn bị sẵn bài tập Tuần 8.',
    teacherIds: ['u2', 'u3'],
    studentIds: ['u4']
  },
  {
    id: 'cl2',
    code: 'N2B - Khóa 18',
    title: 'Lớp Luyện Nghe & Kaiwa Thực Chiến N2',
    scheduleGroup: 'tue_thu_sat',
    schedule: 'Thứ 3, Thứ 5, Thứ 7 • 21:00 ~ 22:30 (Giờ Nhật Bản)',
    teamsUrl: 'https://teams.microsoft.com/',
    note: 'Bài kiểm tra cuối khóa (最終テスト) sẽ mở link vào cuối buổi thứ 7.',
    teacherIds: ['u1', 'u2'],
    studentIds: []
  },
  {
    id: 'cl3',
    code: 'N4C - Khóa 21',
    title: 'Lớp Nền Tảng Sơ Trung Cấp N4',
    scheduleGroup: 'tue_thu_sat',
    schedule: 'Thứ 3, Thứ 5, Thứ 7 • 21:00 ~ 22:30 (Giờ Nhật Bản)',
    teamsUrl: 'https://teams.microsoft.com/',
    note: 'Ôn tập thể bị động và sai khiến.',
    teacherIds: ['u3'],
    studentIds: ['u4']
  }
];

export const INITIAL_POSTS = [
  {
    id: 'p1',
    authorId: 'u1',
    author: 'Lương Tú',
    roleBadge: 'Admin',
    time: '15 phút trước',
    tag: 'Thông báo chung',
    content: '皆さん、こんにちは！今週のN3Aクラスの復習授業は月・水・金の21:00〜22:30（日本時間）に行います。入室前に敬語の予習をしておいてくださいね。',
    likes: 24,
    liked: false,
    comments: [
      { id: 'c1', authorId: 'u4', author: 'Nguyễn Thu Hà', text: 'Dạ em đã xem trước giáo trình rồi ạ, cảm ơn thầy!' }
    ]
  },
  {
    id: 'p2',
    authorId: 'u2',
    author: 'Cô Minh Anh',
    roleBadge: 'Admin',
    time: '2 giờ trước',
    tag: 'Mẹo JLPT',
    content: 'Phân biệt nhanh 〜に違いない (chắc chắn là - chủ quan người nói) và 〜に相違ない (không sai vào đâu được - văn viết trang trọng).\n例：長年の経験から見ても、彼が犯人に相違ない。',
    likes: 18,
    liked: true,
    comments: []
  },
  {
    id: 'p3',
    authorId: 'u1',
    author: 'Lương Tú',
    roleBadge: 'Admin',
    time: 'Hôm qua',
    tag: '社会福祉士',
    content: '社会福祉士国家試験のポイント：日常生活自立支援事業は判断能力が不十分な人が対象で、実施主体は都道府県・指定都市社会福祉協議会です。成年後見制度との違いをしっかり整理しましょう！',
    likes: 31,
    liked: false,
    comments: []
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
    updatedAt: 'Cập nhật bởi Cô Minh Anh',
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

export const INITIAL_REPORTS = [
  {
    id: 'rep_1',
    reporterId: 'u4',
    reporterName: 'Nguyễn Thu Hà',
    group: 'technical_content',
    category: 'app_bug',
    targetType: 'lesson_pdf',
    targetId: 'ls1',
    targetLabel: 'Giáo án N3 - Bài 12: Kính ngữ',
    description: 'Trang 3 file PDF bị gõ nhầm từ 尊敬語 ở mục ví dụ số 2.',
    status: 'in_progress',
    adminNote: 'Admin đã tiếp nhận và đang cập nhật lại bản PDF mới.',
    createdAt: '2026-11-28T14:20:00.000Z'
  }
];
