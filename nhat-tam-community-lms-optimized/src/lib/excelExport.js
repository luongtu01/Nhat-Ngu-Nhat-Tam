// =============================================================================
// TRÌNH XUẤT FILE EXCEL (.XLSX) ĐA TRANG TÍNH (OPENXML) — NHẬT NGỮ NHẤT TÂM
// Tạo trực tiếp tệp .xlsx chuẩn Microsoft Excel / Numbers / Google Sheets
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

// CRC-32 chuẩn cho định dạng tệp ZIP / OOXML (.xlsx)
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

    // Local File Header (30 bytes + filename + data)
    const localHeader = new Uint8Array(30 + nameBytes.length);
    const lhView = new DataView(localHeader.buffer);
    lhView.setUint32(0, 0x04034b50, true); // signature
    lhView.setUint16(4, 20, true); // version needed
    lhView.setUint16(6, 0x0800, true); // UTF-8 flag
    lhView.setUint16(8, 0, true); // compression: 0 (store)
    lhView.setUint16(10, 0, true); // mod time
    lhView.setUint16(12, 0x0021, true); // mod date
    lhView.setUint32(14, checksum, true);
    lhView.setUint32(18, dataBytes.length, true); // compressed size
    lhView.setUint32(22, dataBytes.length, true); // uncompressed size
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
    cdView.setUint16(8, 0x0800, true); // UTF-8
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

export function buildAccountMasterRecords({
  users = [],
  classes = [],
  posts = [],
  examScores = {},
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

    const classCategoriesSummary = isAssigned
      ? Array.from(new Set(joinedClasses.map((c) => catLabelMap[inferClassCategory(c)] || inferClassCategory(c)))).join(', ')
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
    const totalQuizScore = Object.values(userQuizMap).reduce(
      (sum, rec) => sum + (typeof rec?.score === 'number' ? rec.score : 0),
      0
    );

    const examsCompletedCount =
      u.id === currentUserId ? Object.keys(examScores || {}).length : 0;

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
      examsCompletedCount,
      totalQuizScore,
      accountStatusLabel: u.accessStatus === 'revoked' ? 'Đã khóa' : 'Đang hoạt động',
      onlineStatusLabel: isUserOnlineNow(u) ? 'Online' : 'Offline',
      createdAtLabel: formatDateTimeVi(u.createdAt) || '-'
    };
  });
}

export function downloadAccountsExcelWorkbook({
  users = [],
  classes = [],
  posts = [],
  examScores = {},
  quizProgressByUser = {},
  currentUserId = ''
}) {
  const records = buildAccountMasterRecords({
    users,
    classes,
    posts,
    examScores,
    quizProgressByUser,
    currentUserId
  });

  const assignedRecords = records.filter((r) => r.isAssigned);
  const unassignedRecords = records.filter((r) => !r.isAssigned);
  const exportedAtStr = formatDateTimeVi(new Date());
  const verLabel = formatAppVersion(APP_VERSION);

  const headers = [
    'STT',
    'ID tài khoản',
    'Họ và tên',
    'Giới tính',
    'Loại tài khoản',
    'Vai trò hệ thống',
    'Trạng thái xếp lớp',
    'Vai trò trong lớp',
    'Danh sách lớp tham gia',
    'Danh mục lớp',
    'Lịch học',
    'Quyền vào phòng học',
    'Quyền xem giáo án',
    'Quyền Kho tài liệu',
    'Số bài đăng Cộng đồng',
    'Tổng điểm Quiz (Phúc lợi)',
    'Trạng thái tài khoản',
    'Trạng thái Online',
    'Thiết bị',
    'Thời gian tạo tài khoản',
    'Mục tiêu học tập',
    'Giới thiệu bản thân'
  ];

  const colWidths = [
    6, 18, 24, 11, 22, 18, 16, 20, 36, 18, 32, 24, 18, 18, 16, 18, 16, 14, 12, 20, 28, 34
  ];

  const toDataRow = (rec, idx) => [
    idx + 1,
    `@${rec.user.username || ''}`,
    rec.user.name || '',
    rec.user.gender || 'Khác',
    rec.memberTypeLabel,
    rec.systemRoleLabel,
    rec.assignmentStatusLabel,
    rec.classRoleLabel,
    rec.classNamesSummary,
    rec.classCategoriesSummary,
    rec.classSchedulesSummary,
    rec.classroomPermLabel,
    rec.lessonPermLabel,
    rec.vaultPermLabel,
    rec.userPostsCount,
    rec.totalQuizScore,
    rec.accountStatusLabel,
    rec.onlineStatusLabel,
    rec.user.deviceOs || 'Web',
    rec.createdAtLabel,
    rec.user.studyGoal || '',
    rec.user.bio || ''
  ];

  // Sheet 1: Tổng hợp tất cả tài khoản
  const sheet1Rows = [
    [`DANH SÁCH TỔNG HỢP TẤT CẢ TÀI KHOẢN USER — NHẬT NGỮ NHẤT TÂM (${verLabel})`],
    [`Xuất dữ liệu lúc: ${exportedAtStr} | Tổng số tài khoản: ${records.length} | Đã xếp lớp: ${assignedRecords.length} | Chưa xếp lớp: ${unassignedRecords.length}`],
    headers,
    ...records.map(toDataRow)
  ];

  // Sheet 2: Đã xếp lớp
  const sheet2Rows = [
    [`DANH SÁCH TÀI KHOẢN ĐÃ XẾP LỚP (${assignedRecords.length} TÀI KHOẢN)`],
    [`Cập nhật lúc: ${exportedAtStr}`],
    headers,
    ...assignedRecords.map(toDataRow)
  ];

  // Sheet 3: Chưa xếp lớp
  const sheet3Rows = [
    [`DANH SÁCH TÀI KHOẢN CHƯA XẾP LỚP (${unassignedRecords.length} TÀI KHOẢN)`],
    [`Cập nhật lúc: ${exportedAtStr}`],
    headers,
    ...unassignedRecords.map(toDataRow)
  ];

  // Sheet 4: Thống kê tổng quan
  const studentUnassignedCount = unassignedRecords.filter((r) => r.user.memberType === 'student').length;
  const teacherUnassignedCount = unassignedRecords.filter((r) => r.user.memberType === 'teacher').length;
  const sheet4Rows = [
    [`BÁO CÁO THỐNG KÊ TỔNG QUAN HỆ THỐNG — NHẬT NGỮ NHẤT TÂM (${verLabel})`],
    [`Thời gian xuất báo cáo: ${exportedAtStr}`],
    ['STT', 'Chỉ tiêu thống kê', 'Số lượng', 'Ghi chú'],
    [1, 'Tổng số tài khoản trên hệ thống', records.length, 'Bao gồm tất cả vai trò và loại tài khoản'],
    [2, 'Tài khoản ĐÃ XẾP LỚP', assignedRecords.length, 'Đang tham gia giảng dạy hoặc học tập tại ít nhất 1 lớp'],
    [3, 'Tài khoản CHƯA XẾP LỚP', unassignedRecords.length, 'Chưa được thêm vào lớp học nào'],
    [4, 'Học viên chưa xếp lớp', studentUnassignedCount, 'Tài khoản Học viên đang chờ phân lớp'],
    [5, 'Giáo viên thiện nguyện chưa xếp lớp', teacherUnassignedCount, 'Giáo viên thiện nguyện chưa phân công lớp'],
    [6, 'Tổng số lớp học hiện có', (classes || []).length, 'Tất cả danh mục N5–N1, 介護, Tiếng Anh, Tiếng Trung'],
    [7, 'Tài khoản đang Online', records.filter((r) => r.onlineStatusLabel === 'Online').length, 'Đang trực tuyến tại thời điểm xuất file'],
    [8, 'Tài khoản bị khóa truy cập', records.filter((r) => r.accountStatusLabel === 'Đã khóa').length, 'Đang bị thu hồi quyền truy cập']
  ];

  const workbookXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>
    <sheet name="Tong hop tai khoan" sheetId="1" r:id="rId1"/>
    <sheet name="Da xep lop" sheetId="2" r:id="rId2"/>
    <sheet name="Chua xep lop" sheetId="3" r:id="rId3"/>
    <sheet name="Thong ke tong quan" sheetId="4" r:id="rId4"/>
  </sheets>
</workbook>`;

  const workbookRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet3.xml"/>
  <Relationship Id="rId4" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet4.xml"/>
  <Relationship Id="rId5" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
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
    { name: 'xl/worksheets/sheet1.xml', content: buildWorksheetXml(sheet1Rows, colWidths) },
    { name: 'xl/worksheets/sheet2.xml', content: buildWorksheetXml(sheet2Rows, colWidths) },
    { name: 'xl/worksheets/sheet3.xml', content: buildWorksheetXml(sheet3Rows, colWidths) },
    { name: 'xl/worksheets/sheet4.xml', content: buildWorksheetXml(sheet4Rows, [8, 36, 16, 48]) }
  ]);

  const fileName = `Danh_sach_tai_khoan_Nhat_Tam_${verLabel}.xlsx`;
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
