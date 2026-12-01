// =============================================================================
// Logic kiểm tra giờ mở phòng học theo Giờ Nhật Bản (JST — Asia/Tokyo, UTC+9)
// - Khung giờ mở phòng duy nhất: 21:00 ~ 22:30 (JST)
// - Lịch 1: Thứ 2, Thứ 4, Thứ 6 (days: [1, 3, 5])
// - Lịch 2: Thứ 3, Thứ 5, Thứ 7 (days: [2, 4, 6])
// - Chủ Nhật (day: 0): Không bao giờ hiện thông báo "Đang mở phòng"
// =============================================================================

export const CLASS_SCHEDULES = {
  mon_wed_fri: {
    id: 'mon_wed_fri',
    title: 'Lớp lịch Thứ 2 - Thứ 4 - Thứ 6',
    shortDays: 'Thứ 2, Thứ 4, Thứ 6',
    days: [1, 3, 5],
    timeRange: '21:00 ~ 22:30 (Giờ Nhật Bản)'
  },
  tue_thu_sat: {
    id: 'tue_thu_sat',
    title: 'Lớp lịch Thứ 3 - Thứ 5 - Thứ 7',
    shortDays: 'Thứ 3, Thứ 5, Thứ 7',
    days: [2, 4, 6],
    timeRange: '21:00 ~ 22:30 (Giờ Nhật Bản)'
  }
};

const WEEKDAY_MAP = {
  Sun: { index: 0, vi: 'Chủ Nhật' },
  Mon: { index: 1, vi: 'Thứ 2' },
  Tue: { index: 2, vi: 'Thứ 3' },
  Wed: { index: 3, vi: 'Thứ 4' },
  Thu: { index: 4, vi: 'Thứ 5' },
  Fri: { index: 5, vi: 'Thứ 6' },
  Sat: { index: 6, vi: 'Thứ 7' }
};

const OPEN_START_MINUTES = 21 * 60;      // 21:00 JST = 1260
const OPEN_END_MINUTES = 22 * 60 + 30;   // 22:30 JST = 1350

export function getJstTimeInfo(date = new Date()) {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Tokyo',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });

  const parts = formatter.formatToParts(date);
  const weekdayPart = parts.find((p) => p.type === 'weekday')?.value || 'Sun';
  let hour = Number(parts.find((p) => p.type === 'hour')?.value || 0);
  const minute = Number(parts.find((p) => p.type === 'minute')?.value || 0);
  if (hour === 24) hour = 0;

  const dayMeta = WEEKDAY_MAP[weekdayPart] || WEEKDAY_MAP.Sun;
  const totalMinutes = hour * 60 + minute;
  const isSunday = dayMeta.index === 0;
  const isInTimeWindow =
    totalMinutes >= OPEN_START_MINUTES && totalMinutes <= OPEN_END_MINUTES;

  const hh = String(hour).padStart(2, '0');
  const mm = String(minute).padStart(2, '0');

  return {
    dayIndex: dayMeta.index,
    dayLabelVi: dayMeta.vi,
    hour,
    minute,
    formattedTime: `${hh}:${mm}`,
    totalMinutes,
    isSunday,
    isInTimeWindow
  };
}

export function isScheduleOpenNow(scheduleGroupId, date = new Date()) {
  const jst = getJstTimeInfo(date);
  if (jst.isSunday || !jst.isInTimeWindow) return false;
  const group = CLASS_SCHEDULES[scheduleGroupId];
  if (!group) return false;
  return group.days.includes(jst.dayIndex);
}
