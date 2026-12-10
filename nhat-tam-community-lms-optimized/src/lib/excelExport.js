// =============================================================================
// TRÌNH XUẤT BÁO CÁO TỔNG HỢP NÂNG CAO (EXCEL .XLSX & CSV UTF-8) — NHẬT NGỮ NHẤT TÂM
// Hỗ trợ lọc thống kê luyện đề, chuyên cần theo từng Khóa học và từng Lớp phục vụ tổng kết cuối khóa
// =============================================================================

import {
  APP_VERSION,
  CLASS_CATEGORIES,
  MEMBER_TYPE_LABELS,
  ROLE_META,
  formatAppVersion,
  inferClassCategory,
  isAnyAdminRole
} from './constants';
import { isUserOnlineNow } from './realtimeSyncService';

function escapeXml(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '');
}

function escapeCsvCell(val) {
  const str = String(val ?? '');
  if (str.includes('"') || str.includes(',') || str.includes('\n') || str.includes('\r')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function colIndexToLetter(colIdx) {
  let n = colIdx + 1;
  let s = '';
  while (n > 0) {
    const rem = (n - 1) % 26;
    s = String.fromCharCode(65 + rem) + s;
    n = Math.floor((n - 1) / 26);
  }
  return s;
}

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i += 1) {
    let c = i;
    for (let k = 0; k < 8; k += 1) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(bytes) {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i += 1) {
    crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function buildZipStore(entries) {
  const encoder = new TextEncoder();
  const fileRecords = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBytes = encoder.encode(entry.name);
    const dataBytes = typeof entry.content === 'string'
      ? encoder.encode(entry.content)
      : entry.content;
    const checksum = crc32(dataBytes);

    const localHeader = new Uint8Array(30 + nameBytes.length);
    const lhView = new DataView(localHeader.buffer);
    lhView.setUint32(0, 0x04034b50, true);
    lhView.setUint16(4, 20, true);
    lhView.setUint16(6, 0x0800, true);
    lhView.setUint16(8, 0, true);
    lhView.setUint16(10, 0, true);
    lhView.setUint16(12, 0x0021, true);
    lhView.setUint32(14, checksum, true);
    lhView.setUint32(18, dataBytes.length, true);
    lhView.setUint32(22, dataBytes.length, true);
    lhView.setUint16(26, nameBytes.length, true);
    lhView.setUint16(28, 0, true);
    localHeader.set(nameBytes, 30);

    fileRecords.push({
      nameBytes,
      dataBytes,
      checksum,
      offset,
      localHeader
    });

    offset += localHeader.length + dataBytes.length;
  }

  const centralRecords = [];
  let centralSize = 0;

  for (const rec of fileRecords) {
    const cd = new Uint8Array(46 + rec.nameBytes.length);
    const cdView = new DataView(cd.buffer);
    cdView.setUint32(0, 0x02014b50, true);
    cdView.setUint16(4, 20, true);
    cdView.setUint16(6, 20, true);
    cdView.setUint16(8, 0x0800, true);
    cdView.setUint16(10, 0, true);
    cdView.setUint16(12, 0, true);
    cdView.setUint16(14, 0x0021, true);
    cdView.setUint32(16, rec.checksum, true);
    cdView.setUint32(20, rec.dataBytes.length, true);
    cdView.setUint32(24, rec.dataBytes.length, true);
    cdView.setUint16(28, rec.nameBytes.length, true);
    cdView.setUint16(30, 0, true);
    cdView.setUint16(32, 0, true);
    cdView.setUint16(34, 0, true);
    cdView.setUint16(36, 0, true);
    cdView.setUint32(38, 0, true);
    cdView.setUint32(42, rec.offset, true);
    cd.set(rec.nameBytes, 46);

    centralRecords.push(cd);
    centralSize += cd.length;
  }

  const eocd = new Uint8Array(22);
  const eocdView = new DataView(eocd.buffer);
  eocdView.setUint32(0, 0x06054b50, true);
  eocdView.setUint16(4, 0, true);
  eocdView.setUint16(6, 0, true);
  eocdView.setUint16(8, fileRecords.length, true);
  eocdView.setUint16(10, fileRecords.length, true);
  eocdView.setUint32(12, centralSize, true);
  eocdView.setUint32(16, offset, true);
  eocdView.setUint16(20, 0, true);

  const totalBytes = offset + centralSize + eocd.length;
  const out = new Uint8Array(totalBytes);
  let ptr = 0;

  for (const rec of fileRecords) {
    out.set(rec.localHeader, ptr);
    ptr += rec.localHeader.length;
    out.set(rec.dataBytes, ptr);
    ptr += rec.dataBytes.length;
  }
  for (const cd of centralRecords) {
    out.set(cd, ptr);
    ptr += cd.length;
  }
  out.set(eocd, ptr);

  return out;
}

function buildWorksheetXml(rows, colWidths = []) {
  const colsXml = colWidths.length > 0
    ? `<cols>${colWidths
        .map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`)
        .join('')}</cols>`
    : '';

  const rowsXml = rows
    .map((rowCells, rIdx) => {
      const rowNum = rIdx + 1;
      const isTitleRow = rIdx === 0;
      const isHeaderRow = rIdx === 2;
      const cellsXml = rowCells
        .map((cellVal, cIdx) => {
          const ref = `${colIndexToLetter(cIdx)}${rowNum}`;
          const styleIdx = isTitleRow ? 1 : isHeaderRow ? 2 : 0;
          if (typeof cellVal === 'number' && Number.isFinite(cellVal)) {
            return `<c r="${ref}" s="${styleIdx}"><v>${cellVal}</v></c>`;
          }
          return `<c r="${ref}" s="${styleIdx}" t="inlineStr"><is><t xml:space="preserve">${escapeXml(cellVal)}</t></is></c>`;
        })
        .join('');
      return `<row r="${rowNum}"${isHeaderRow ? ' ht="24" customHeight="1"' : ''}>${cellsXml}</row>`;
    })
    .join('');

  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  ${colsXml}
  <sheetData>${rowsXml}</sheetData>
</worksheet>`;
}

function formatDateTimeVi(rawVal) {
  if (!rawVal) return '';
  let d = null;
  if (typeof rawVal?.toDate === 'function') d = rawVal.toDate();
  else d = new Date(rawVal);
  if (!d || Number.isNaN(d.getTime())) return '';
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function extractCourseLabel(cls) {
  if (!cls) return 'Chưa gắn khóa';
  if (cls.course && String(cls.course).trim()) {
    return String(cls.course).trim().normalize('NFC');
  }
  const text = `${cls.code || ''} ${cls.title || ''}`.normalize('NFC');
  const mKhoa = text.match(/kh[oóò]a\s*([0-9]+[a-zA-Z]?)/i);
  if (mKhoa && mKhoa[1]) {
    return `Khóa ${mKhoa[1].toUpperCase()}`;
  }
  const mShort = text.match(/\bK([0-9]{1,3})\b/i);
  if (mShort && mShort[1]) {
    return `Khóa ${mShort[1]}`;
  }
  return 'Chưa gắn khóa';
}

export function getAvailableCourses(classes = []) {
  const set = new Set();
  (classes || []).forEach((cls) => {
    set.add(extractCourseLabel(cls));
  });
  return Array.from(set).sort((a, b) => {
    if (a === 'Chưa gắn khóa') return 1;
    if (b === 'Chưa gắn khóa') return -1;
    const na = parseInt(a.replace(/[^0-9]/g, ''), 10);
    const nb = parseInt(b.replace(/[^0-9]/g, ''), 10);
    if (!Number.isNaN(na) && !Number.isNaN(nb) && na !== nb) return nb - na;
    return a.localeCompare(b, 'vi');
  });
}

function computeAttendanceAndRating({
  attendanceDaysCount,
  totalExamsDone,
  totalQuizScore,
  userPostsCount
}) {
  let attendanceRating = 'Chưa ghi nhận';
  if (attendanceDaysCount >= 10) attendanceRating = 'Chuyên cần cao';
  else if (attendanceDaysCount >= 4) attendanceRating = 'Khá đều';
  else if (attendanceDaysCount >= 1) attendanceRating = 'Ít hoạt động';

  const engagementPoints =
    attendanceDaysCount * 5 +
    totalExamsDone * 12 +
    Math.min(60, Math.floor(totalQuizScore / 10)) +
    userPostsCount * 3;

  let finalSummaryRating = 'Chưa hoạt động';
  if (engagementPoints >= 80) finalSummaryRating = 'Xuất sắc';
  else if (engagementPoints >= 45) finalSummaryRating = 'Tốt';
  else if (engagementPoints >= 20) finalSummaryRating = 'Khá';
  else if (engagementPoints >= 5) finalSummaryRating = 'Cần cố gắng';

  return { attendanceRating, finalSummaryRating };
}

export function buildAccountMasterRecords({
  users = [],
  classes = [],
  posts = [],
  examScores = {},
  examScoresByUser = {},
  quizProgressByUser = {},
  currentUserId = ''
}) {
  const catLabelMap = {};
  CLASS_CATEGORIES.forEach((c) => {
    catLabelMap[c.id] = c.label;
  });

  return (users || []).map((u) => {
    const teachingClasses = (classes || []).filter(
      (c) => Array.isArray(c.teacherIds) && c.teacherIds.includes(u.id)
    );
    const studyingClasses = (classes || []).filter(
      (c) => Array.isArray(c.studentIds) && c.studentIds.includes(u.id)
    );

    const joinedClassMap = new Map();
    teachingClasses.forEach((c) => joinedClassMap.set(c.id, c));
    studyingClasses.forEach((c) => joinedClassMap.set(c.id, c));
    const joinedClasses = Array.from(joinedClassMap.values());

    const isAssigned = joinedClasses.length > 0;
    let classRoleLabel = 'Chưa tham gia lớp';
    if (teachingClasses.length > 0 && studyingClasses.length > 0) {
      classRoleLabel = 'Giáo viên & Học viên';
    } else if (teachingClasses.length > 0) {
      classRoleLabel = 'Giáo viên phụ trách';
    } else if (studyingClasses.length > 0) {
      classRoleLabel = 'Học viên trong lớp';
    }

    const classNamesSummary = isAssigned
      ? joinedClasses.map((c) => `${c.code} (${c.title})`).join('; ')
      : 'Chưa xếp lớp';

    const classIds = joinedClasses.map((c) => c.id);
    const categoryIds = Array.from(new Set(joinedClasses.map((c) => inferClassCategory(c))));
    const courseLabels = isAssigned
      ? Array.from(new Set(joinedClasses.map((c) => extractCourseLabel(c))))
      : [];
    const courseSummary = courseLabels.length > 0 ? courseLabels.join(', ') : '-';

    const classCategoriesSummary = isAssigned
      ? categoryIds.map((cid) => catLabelMap[cid] || cid).join(', ')
      : '-';

    const classSchedulesSummary = isAssigned
      ? Array.from(new Set(joinedClasses.map((c) => c.schedule || ''))).filter(Boolean).join(' | ')
      : '-';

    const userPostsCount = (posts || []).filter(
      (p) =>
        p.authorId === u.id ||
        (p.authorUsername && u.username && p.authorUsername.toLowerCase() === u.username.toLowerCase())
    ).length;

    const userQuizMap = quizProgressByUser?.[u.id] || {};
    const quizEntries = Object.values(userQuizMap);
    const getMasteredList = (rec) =>
      Array.isArray(rec?.masteredQuestionIds)
        ? rec.masteredQuestionIds
        : Array.isArray(rec?.masteredIds)
          ? rec.masteredIds
          : [];
    const quizTopicsCount = quizEntries.filter(
      (rec) => (rec?.score || 0) > 0 || getMasteredList(rec).length > 0
    ).length;
    const quizMasteredCount = quizEntries.reduce(
      (sum, rec) => sum + getMasteredList(rec).length,
      0
    );
    const totalQuizScore = quizEntries.reduce(
      (sum, rec) => sum + (typeof rec?.score === 'number' ? rec.score : 0),
      0
    );

    const mergedUserExams = {
      ...(examScoresByUser?.[u.id] || {}),
      ...(u.id === currentUserId ? (examScores || {}) : {})
    };
    const examEntries = Object.entries(mergedUserExams);
    const jlptExamsDone = examEntries.filter(([k]) => k.startsWith('jlpt_')).length;
    const kaigoExamsDone = examEntries.filter(([k]) => k.startsWith('kaigo_')).length;
    const shakaiExamsDone = examEntries.filter(([k]) => k.startsWith('shakai_')).length;
    const totalExamsDone = examEntries.length;

    let totalExamPctSum = 0;
    let validExamPctCount = 0;
    examEntries.forEach(([, rec]) => {
      const best = typeof rec?.best === 'number' ? rec.best : 0;
      const total = typeof rec?.total === 'number' ? rec.total : 0;
      if (total > 0) {
        totalExamPctSum += Math.round((best / total) * 100);
        validExamPctCount += 1;
      }
    });
    const examAvgPercent = validExamPctCount > 0 ? Math.round(totalExamPctSum / validExamPctCount) : 0;

    const uniqueAttendanceDays = Array.isArray(u.attendanceDays)
      ? Array.from(new Set(u.attendanceDays.filter(Boolean)))
      : [];
    const attendanceDaysCount =
      uniqueAttendanceDays.length > 0
        ? uniqueAttendanceDays.length
        : (u.lastLoginAt || u.lastSeenAt ? 1 : 0);
    const lastActiveLabel = formatDateTimeVi(u.lastLoginAt || u.lastSeenAt) || 'Chưa đăng nhập';

    const { attendanceRating, finalSummaryRating } = computeAttendanceAndRating({
      attendanceDaysCount,
      totalExamsDone,
      totalQuizScore,
      userPostsCount
    });

    const isAdminOrUp = isAnyAdminRole(u.systemRole);
    const classroomPermLabel = isAdminOrUp
      ? 'Mặc định (Quản trị)'
      : u.memberType === 'teacher'
        ? u.classroomAccessApproved
          ? 'Đã cấp quyền vào phòng học'
          : u.classroomAccessRequest?.status === 'pending'
            ? 'Đang xin cấp quyền'
            : 'Chưa cấp quyền'
        : isAssigned
          ? 'Theo lớp đã xếp'
          : 'Chưa xếp lớp';

    const lessonPermLabel = isAdminOrUp
      ? 'Mặc định (Quản trị)'
      : u.memberType === 'teacher'
        ? u.lessonAccessApproved
          ? 'Đã cấp quyền'
          : 'Chưa cấp'
        : '-';

    const vaultPermLabel = isAdminOrUp
      ? 'Mặc định (Quản trị)'
      : u.memberType === 'teacher'
        ? u.docVaultApproved
          ? 'Đã cấp quyền'
          : u.vaultAccessRequest?.status === 'pending'
            ? 'Đang chờ duyệt'
            : 'Chưa cấp'
        : '-';

    return {
      user: u,
      isAssigned,
      assignmentStatusLabel: isAssigned ? 'Đã xếp lớp' : 'Chưa xếp lớp',
      teachingClasses,
      studyingClasses,
      joinedClasses,
      classIds,
      categoryIds,
      courseLabels,
      courseSummary,
      classRoleLabel,
      classNamesSummary,
      classCategoriesSummary,
      classSchedulesSummary,
      memberTypeLabel: MEMBER_TYPE_LABELS[u.memberType || 'member'] || 'Thành viên',
      systemRoleLabel: ROLE_META[u.systemRole]?.label || 'Thành viên',
      classroomPermLabel,
      lessonPermLabel,
      vaultPermLabel,
      userPostsCount,
      quizTopicsCount,
      quizMasteredCount,
      totalQuizScore,
      jlptExamsDone,
      kaigoExamsDone,
      shakaiExamsDone,
      examsCompletedCount: totalExamsDone,
      examAvgPercent,
      attendanceDaysCount,
      lastActiveLabel,
      attendanceRating,
      finalSummaryRating,
      accountStatusLabel: u.accessStatus === 'revoked' ? 'Đã khóa' : 'Đang hoạt động',
      onlineStatusLabel: isUserOnlineNow(u) ? 'Online' : 'Offline',
      createdAtLabel: formatDateTimeVi(u.createdAt) || '-'
    };
  });
}

export function filterAccountRecordsForReport(records = [], filters = {}) {
  const {
    course = 'all',
    category = 'all',
    classId = 'all',
    memberScope = 'all',
    practiceFilter = 'all'
  } = filters || {};

  return (records || []).filter((rec) => {
    if (course !== 'all' && !rec.courseLabels.includes(course)) return false;
    if (category !== 'all' && !rec.categoryIds.includes(category)) return false;
    if (classId !== 'all' && !rec.classIds.includes(classId)) return false;

    if (memberScope === 'student' && rec.user.memberType !== 'student') return false;
    if (memberScope === 'teacher' && rec.user.memberType !== 'teacher') return false;
    if (memberScope === 'assigned' && !rec.isAssigned) return false;
    if (memberScope === 'unassigned' && rec.isAssigned) return false;

    if (practiceFilter === 'practiced' && rec.examsCompletedCount === 0 && rec.totalQuizScore === 0) return false;
    if (practiceFilter === 'not_practiced' && (rec.examsCompletedCount > 0 || rec.totalQuizScore > 0)) return false;
    if (practiceFilter === 'high_attendance' && rec.attendanceDaysCount < 5) return false;

    return true;
  });
}

function buildFilterSummaryText(filters = {}, classes = []) {
  const parts = [];
  if (filters?.course && filters.course !== 'all') parts.push(`Khóa: ${filters.course}`);
  if (filters?.category && filters.category !== 'all') {
    const catObj = CLASS_CATEGORIES.find((c) => c.id === filters.category);
    parts.push(`Trình độ: ${catObj?.label || filters.category}`);
  }
  if (filters?.classId && filters.classId !== 'all') {
    const clsObj = (classes || []).find((c) => c.id === filters.classId);
    parts.push(`Lớp: ${clsObj ? `${clsObj.code} - ${clsObj.title}` : filters.classId}`);
  }
  if (filters?.memberScope && filters.memberScope !== 'all') {
    const map = {
      student: 'Chỉ Học viên',
      teacher: 'Chỉ Giáo viên thiện nguyện',
      assigned: 'Đã xếp lớp',
      unassigned: 'Chưa xếp lớp'
    };
    parts.push(`Đối tượng: ${map[filters.memberScope] || filters.memberScope}`);
  }
  if (filters?.practiceFilter && filters.practiceFilter !== 'all') {
    const map = {
      practiced: 'Đã luyện đề / Quiz',
      not_practiced: 'Chưa luyện đề',
      high_attendance: 'Chuyên cần cao (≥ 5 ngày)'
    };
    parts.push(`Luyện đề/Chuyên cần: ${map[filters.practiceFilter] || filters.practiceFilter}`);
  }
  return parts.length > 0 ? parts.join(' | ') : 'Toàn bộ hệ thống (Tất cả khóa & lớp)';
}

function buildSafeFileSlug(filters = {}, classes = []) {
  const tokens = [];
  if (filters?.course && filters.course !== 'all') {
    tokens.push(filters.course.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zA-Z0-9]+/g, '_'));
  }
  if (filters?.classId && filters.classId !== 'all') {
    const cls = (classes || []).find((c) => c.id === filters.classId);
    if (cls?.code) {
      tokens.push(cls.code.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zA-Z0-9]+/g, '_'));
    }
  } else if (filters?.category && filters.category !== 'all') {
    tokens.push(filters.category);
  }
  return tokens.length > 0 ? `_${tokens.join('_').slice(0, 42)}` : '';
}

const REPORT_HEADERS = [
  'STT',
  'ID tài khoản',
  'Họ và tên',
  'Giới tính',
  'Loại tài khoản',
  'Vai trò hệ thống',
  'Khóa học',
  'Danh mục lớp',
  'Danh sách lớp tham gia',
  'Vai trò trong lớp',
  'Số ngày chuyên cần',
  'Đánh giá chuyên cần',
  'Lần hoạt động gần nhất',
  'Đề JLPT đã làm',
  'Đề 介護 đã làm',
  'Đề 社会 đã làm',
  'Tổng số đề luyện',
  'Tỷ lệ đúng luyện đề (%)',
  'Chủ đề Quiz đã học',
  'Số câu nắm vững (Quiz)',
  'Tổng điểm Quiz',
  'Số bài đăng Cộng đồng',
  'Xếp loại cuối khóa',
  'Trạng thái xếp lớp',
  'Quyền phòng học',
  'Trạng thái tài khoản',
  'Trạng thái Online',
  'Thời gian tạo TK'
];

const REPORT_COL_WIDTHS = [
  6, 18, 24, 10, 22, 18, 14, 16, 36, 20, 16, 18, 20, 14, 14, 14, 15, 18, 16, 18, 15, 16, 18, 15, 22, 16, 13, 20
];

function recordToReportRow(rec, idx) {
  return [
    idx + 1,
    `@${rec.user.username || ''}`,
    rec.user.name || '',
    rec.user.gender || 'Khác',
    rec.memberTypeLabel,
    rec.systemRoleLabel,
    rec.courseSummary,
    rec.classCategoriesSummary,
    rec.classNamesSummary,
    rec.classRoleLabel,
    rec.attendanceDaysCount,
    rec.attendanceRating,
    rec.lastActiveLabel,
    rec.jlptExamsDone,
    rec.kaigoExamsDone,
    rec.shakaiExamsDone,
    rec.examsCompletedCount,
    rec.examsCompletedCount > 0 ? `${rec.examAvgPercent}%` : '0%',
    rec.quizTopicsCount,
    rec.quizMasteredCount,
    rec.totalQuizScore,
    rec.userPostsCount,
    rec.finalSummaryRating,
    rec.assignmentStatusLabel,
    rec.classroomPermLabel,
    rec.accountStatusLabel,
    rec.onlineStatusLabel,
    rec.createdAtLabel
  ];
}

function buildClassSummaryRows(allRecords, classes = [], filters = {}) {
  const catLabelMap = {};
  CLASS_CATEGORIES.forEach((c) => {
    catLabelMap[c.id] = c.label;
  });
  const byUserId = new Map();
  allRecords.forEach((r) => byUserId.set(r.user.id, r));

  const filteredClasses = (classes || []).filter((cls) => {
    if (filters?.course && filters.course !== 'all' && extractCourseLabel(cls) !== filters.course) return false;
    if (filters?.category && filters.category !== 'all' && inferClassCategory(cls) !== filters.category) return false;
    if (filters?.classId && filters.classId !== 'all' && cls.id !== filters.classId) return false;
    return true;
  });

  return filteredClasses.map((cls, idx) => {
    const teacherNames = (cls.teacherIds || [])
      .map((tid) => byUserId.get(tid)?.user?.name)
      .filter(Boolean)
      .join(', ') || 'Chưa phân công';

    const studentRecs = (cls.studentIds || [])
      .map((sid) => byUserId.get(sid))
      .filter(Boolean);

    const totalStudents = studentRecs.length;
    const practicedStudents = studentRecs.filter((r) => r.examsCompletedCount > 0 || r.totalQuizScore > 0).length;
    const totalExams = studentRecs.reduce((s, r) => s + r.examsCompletedCount, 0);
    const avgQuiz = totalStudents > 0
      ? Math.round(studentRecs.reduce((s, r) => s + r.totalQuizScore, 0) / totalStudents)
      : 0;
    const avgAttendance = totalStudents > 0
      ? Number((studentRecs.reduce((s, r) => s + r.attendanceDaysCount, 0) / totalStudents).toFixed(1))
      : 0;
    const activeRatePct = totalStudents > 0 ? Math.round((practicedStudents / totalStudents) * 100) : 0;

    return [
      idx + 1,
      extractCourseLabel(cls),
      catLabelMap[inferClassCategory(cls)] || inferClassCategory(cls),
      cls.code || '',
      cls.title || '',
      cls.schedule || '',
      teacherNames,
      totalStudents,
      practicedStudents,
      totalExams,
      avgQuiz,
      avgAttendance,
      `${activeRatePct}%`
    ];
  });
}

export function downloadAccountsExcelWorkbook({
  users = [],
  classes = [],
  posts = [],
  examScores = {},
  examScoresByUser = {},
  quizProgressByUser = {},
  currentUserId = '',
  filters = {}
}) {
  const allRecords = buildAccountMasterRecords({
    users,
    classes,
    posts,
    examScores,
    examScoresByUser,
    quizProgressByUser,
    currentUserId
  });
  const filteredRecords = filterAccountRecordsForReport(allRecords, filters);
  const unassignedRecords = allRecords.filter((r) => !r.isAssigned);
  const practicedSorted = [...filteredRecords].sort(
    (a, b) =>
      (b.totalQuizScore + b.examsCompletedCount * 20 + b.attendanceDaysCount * 5) -
      (a.totalQuizScore + a.examsCompletedCount * 20 + a.attendanceDaysCount * 5)
  );

  const exportedAtStr = formatDateTimeVi(new Date());
  const verLabel = formatAppVersion(APP_VERSION);
  const filterDesc = buildFilterSummaryText(filters, classes);

  const sheet1Rows = [
    [`BÁO CÁO TỔNG KẾT CUỐI KHÓA — NHẬT NGỮ NHẤT TÂM (${verLabel})`],
    [`Thời gian xuất: ${exportedAtStr} | Bộ lọc: ${filterDesc} | Số tài khoản: ${filteredRecords.length}`],
    REPORT_HEADERS,
    ...filteredRecords.map(recordToReportRow)
  ];

  const classSummaryHeaders = [
    'STT',
    'Khóa học',
    'Danh mục',
    'Mã lớp',
    'Tên lớp học',
    'Lịch học',
    'Giáo viên phụ trách',
    'Sĩ số HV',
    'HV có luyện đề/Quiz',
    'Tổng số đề đã luyện',
    'Điểm Quiz TB / HV',
    'Ngày chuyên cần TB',
    'Tỷ lệ HV tích cực'
  ];
  const classSummaryData = buildClassSummaryRows(allRecords, classes, filters);
  const sheet2Rows = [
    [`THỐNG KÊ CHUYÊN CẦN & LUYỆN ĐỀ THEO TỪNG KHÓA VÀ LỚP (${classSummaryData.length} LỚP)`],
    [`Bộ lọc áp dụng: ${filterDesc} | Xuất lúc: ${exportedAtStr}`],
    classSummaryHeaders,
    ...classSummaryData
  ];

  const practiceHeaders = [
    'Hạng',
    'ID tài khoản',
    'Họ và tên',
    'Loại tài khoản',
    'Khóa học',
    'Lớp tham gia',
    'Số ngày chuyên cần',
    'Đánh giá chuyên cần',
    'Tổng đề luyện (JLPT/介護/社会)',
    'Tỷ lệ đúng TB (%)',
    'Tổng điểm Quiz',
    'Bài đăng Cộng đồng',
    'Xếp loại cuối khóa'
  ];
  const sheet3Rows = [
    [`BẢNG XẾP HẠNG LUYỆN ĐỀ & CHUYÊN CẦN CUỐI KHÓA (${practicedSorted.length} TÀI KHOẢN)`],
    [`Bộ lọc áp dụng: ${filterDesc} | Xuất lúc: ${exportedAtStr}`],
    practiceHeaders,
    ...practicedSorted.map((r, i) => [
      i + 1,
      `@${r.user.username || ''}`,
      r.user.name || '',
      r.memberTypeLabel,
      r.courseSummary,
      r.classNamesSummary,
      r.attendanceDaysCount,
      r.attendanceRating,
      `${r.examsCompletedCount} (${r.jlptExamsDone}/${r.kaigoExamsDone}/${r.shakaiExamsDone})`,
      r.examsCompletedCount > 0 ? `${r.examAvgPercent}%` : '0%',
      r.totalQuizScore,
      r.userPostsCount,
      r.finalSummaryRating
    ])
  ];

  const sheet4Rows = [
    [`DANH SÁCH TÀI KHOẢN CHƯA XẾP LỚP (${unassignedRecords.length} TÀI KHOẢN)`],
    [`Cập nhật lúc: ${exportedAtStr}`],
    REPORT_HEADERS,
    ...unassignedRecords.map(recordToReportRow)
  ];

  const practicedCount = filteredRecords.filter((r) => r.examsCompletedCount > 0 || r.totalQuizScore > 0).length;
  const totalExamsAll = filteredRecords.reduce((s, r) => s + r.examsCompletedCount, 0);
  const totalQuizAll = filteredRecords.reduce((s, r) => s + r.totalQuizScore, 0);
  const avgAttendanceAll = filteredRecords.length > 0
    ? Number((filteredRecords.reduce((s, r) => s + r.attendanceDaysCount, 0) / filteredRecords.length).toFixed(1))
    : 0;

  const sheet5Rows = [
    [`BÁO CÁO THỐNG KÊ TỔNG QUAN CUỐI KHÓA — NHẬT NGỮ NHẤT TÂM (${verLabel})`],
    [`Thời gian xuất: ${exportedAtStr} | Phạm vi: ${filterDesc}`],
    ['STT', 'Chỉ tiêu thống kê', 'Giá trị', 'Ghi chú'],
    [1, 'Số tài khoản thuộc bộ lọc báo cáo', filteredRecords.length, filterDesc],
    [2, 'Số lớp thuộc phạm vi thống kê', classSummaryData.length, 'Bao gồm các lớp khớp khóa & danh mục đã chọn'],
    [3, 'Số tài khoản có tham gia luyện đề / Quiz', practicedCount, 'Có hoàn thành ít nhất 1 đề luyện hoặc có điểm Quiz'],
    [4, 'Tổng số đề thi luyện tập đã hoàn thành', totalExamsAll, 'Bao gồm JLPT, 介護福祉士 và 社会福祉士'],
    [5, 'Tổng điểm tích lũy Quiz (Phúc lợi)', totalQuizAll, 'Tổng điểm cộng dồn trong nhóm lọc'],
    [6, 'Số ngày chuyên cần trung bình / tài khoản', avgAttendanceAll, 'Tính theo số ngày hoạt động ghi nhận tự động'],
    [7, 'Tổng số tài khoản toàn hệ thống', allRecords.length, 'Tất cả vai trò & loại tài khoản'],
    [8, 'Tài khoản CHƯA XẾP LỚP toàn hệ thống', unassignedRecords.length, 'Tài khoản đang chờ phân lớp']
  ];

  const workbookXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>
    <sheet name="Tong ket cuoi khoa" sheetId="1" r:id="rId1"/>
    <sheet name="Thong ke theo Lop" sheetId="2" r:id="rId2"/>
    <sheet name="Luyen de Chuyen can" sheetId="3" r:id="rId3"/>
    <sheet name="Chua xep lop" sheetId="4" r:id="rId4"/>
    <sheet name="Thong ke tong quan" sheetId="5" r:id="rId5"/>
  </sheets>
</workbook>`;

  const workbookRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet3.xml"/>
  <Relationship Id="rId4" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet4.xml"/>
  <Relationship Id="rId5" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet5.xml"/>
  <Relationship Id="rId6" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;

  const rootRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`;

  const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/worksheets/sheet3.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/worksheets/sheet4.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/worksheets/sheet5.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
</Types>`;

  const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <fonts count="3">
    <font><sz val="11"/><name val="Arial"/></font>
    <font><b/><sz val="13"/><color rgb="FF991B1B"/><name val="Arial"/></font>
    <font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Arial"/></font>
  </fonts>
  <fills count="3">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF1E3A8A"/><bgColor indexed="64"/></patternFill></fill>
  </fills>
  <borders count="2">
    <border><left/><right/><top/><bottom/><diagonal/></border>
    <border>
      <left style="thin"><color rgb="FFD1D5DB"/></left>
      <right style="thin"><color rgb="FFD1D5DB"/></right>
      <top style="thin"><color rgb="FFD1D5DB"/></top>
      <bottom style="thin"><color rgb="FFD1D5DB"/></bottom>
      <diagonal/>
    </border>
  </borders>
  <cellStyleXfs count="1">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0"/>
  </cellStyleXfs>
  <cellStyles count="1">
    <cellStyle name="Normal" xfId="0" builtinId="0"/>
  </cellStyles>
  <cellXfs count="3">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1"/>
    <xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/>
    <xf numFmtId="0" fontId="2" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1"/>
  </cellXfs>
</styleSheet>`;

  const zipBytes = buildZipStore([
    { name: '[Content_Types].xml', content: contentTypesXml },
    { name: '_rels/.rels', content: rootRelsXml },
    { name: 'xl/workbook.xml', content: workbookXml },
    { name: 'xl/_rels/workbook.xml.rels', content: workbookRelsXml },
    { name: 'xl/styles.xml', content: stylesXml },
    { name: 'xl/worksheets/sheet1.xml', content: buildWorksheetXml(sheet1Rows, REPORT_COL_WIDTHS) },
    { name: 'xl/worksheets/sheet2.xml', content: buildWorksheetXml(sheet2Rows, [6, 14, 14, 16, 34, 30, 26, 12, 18, 18, 18, 18, 18]) },
    { name: 'xl/worksheets/sheet3.xml', content: buildWorksheetXml(sheet3Rows, [8, 18, 24, 22, 14, 34, 18, 18, 24, 16, 16, 16, 18]) },
    { name: 'xl/worksheets/sheet4.xml', content: buildWorksheetXml(sheet4Rows, REPORT_COL_WIDTHS) },
    { name: 'xl/worksheets/sheet5.xml', content: buildWorksheetXml(sheet5Rows, [8, 38, 16, 48]) }
  ]);

  const slug = buildSafeFileSlug(filters, classes);
  const fileName = `Bao_cao_tong_ket_Nhat_Tam${slug}_${verLabel}.xlsx`;
  const blob = new Blob([zipBytes], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 5000);
  return fileName;
}

export function downloadAccountsCsvReport({
  users = [],
  classes = [],
  posts = [],
  examScores = {},
  examScoresByUser = {},
  quizProgressByUser = {},
  currentUserId = '',
  filters = {}
}) {
  const allRecords = buildAccountMasterRecords({
    users,
    classes,
    posts,
    examScores,
    examScoresByUser,
    quizProgressByUser,
    currentUserId
  });
  const filteredRecords = filterAccountRecordsForReport(allRecords, filters);
  const verLabel = formatAppVersion(APP_VERSION);

  const lines = [
    REPORT_HEADERS.map(escapeCsvCell).join(','),
    ...filteredRecords.map((rec, idx) => recordToReportRow(rec, idx).map(escapeCsvCell).join(','))
  ];
  const csvContent = '\uFEFF' + lines.join('\r\n');

  const slug = buildSafeFileSlug(filters, classes);
  const fileName = `Bao_cao_tong_ket_Nhat_Tam${slug}_${verLabel}.csv`;
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 5000);
  return fileName;
}
