export const DEFAULT_THEME_ID = 'theme_5_tet';

export const APP_THEMES = [
  {
    id: 'theme_1_cute',
    order: 1,
    name: 'Chủ đề 1',
    subtitle: 'Giao diện Thân thiện & dễ thương',
    emoji: '🌸',
    previewGradient: 'from-pink-200 via-rose-100 to-amber-100',
    bgClass: 'nt-theme-cute bg-gradient-to-br from-rose-50 via-pink-50/80 to-amber-50/70',
    headerClass: 'bg-white/95 border-pink-200/80',
    tabBarClass: 'bg-pink-50/70 border-pink-100',
    accentDot: 'bg-pink-400'
  },
  {
    id: 'theme_2_nature',
    order: 2,
    name: 'Chủ đề 2',
    subtitle: 'Giao diện Gần gũi thiên nhiên',
    emoji: '🌿',
    previewGradient: 'from-emerald-200 via-teal-100 to-lime-100',
    bgClass: 'nt-theme-nature bg-gradient-to-br from-emerald-50 via-teal-50/70 to-lime-50/60',
    headerClass: 'bg-white/95 border-emerald-200/80',
    tabBarClass: 'bg-emerald-50/70 border-emerald-100',
    accentDot: 'bg-emerald-500'
  },
  {
    id: 'theme_3_focus',
    order: 3,
    name: 'Chủ đề 3',
    subtitle: 'Giao diện Tập trung học tập',
    emoji: '📘',
    previewGradient: 'from-slate-200 via-slate-100 to-indigo-100',
    bgClass: 'nt-theme-focus bg-slate-100/90',
    headerClass: 'bg-white border-slate-200',
    tabBarClass: 'bg-slate-50 border-slate-200/80',
    accentDot: 'bg-slate-700'
  },
  {
    id: 'theme_4_energy',
    order: 4,
    name: 'Chủ đề 4',
    subtitle: 'Giao diện Vui nhộn & tươi sáng đầy năng lượng',
    emoji: '☀️',
    previewGradient: 'from-amber-300 via-yellow-200 to-orange-200',
    bgClass: 'nt-theme-energy bg-gradient-to-br from-amber-50 via-yellow-50/85 to-orange-50/80',
    headerClass: 'bg-white/95 border-amber-200/90',
    tabBarClass: 'bg-amber-50/80 border-amber-100',
    accentDot: 'bg-amber-500'
  },
  {
    id: 'theme_5_tet',
    order: 5,
    name: 'Chủ đề 5',
    subtitle: 'Giao diện Ấm áp ngày Tết cổ truyền của Việt Nam',
    emoji: '🏮',
    previewGradient: 'from-red-600 via-rose-500 to-amber-400',
    bgClass: 'nt-theme-tet bg-gradient-to-b from-red-50 via-amber-50/85 to-rose-50/90',
    headerClass: 'bg-gradient-to-r from-red-50/95 via-white/95 to-amber-50/95 border-red-200/90',
    tabBarClass: 'bg-red-50/75 border-red-100',
    accentDot: 'bg-red-600'
  }
];

export const FONT_SIZE_OPTIONS = [
  { id: 'sm', label: 'Nhỏ', px: 14, desc: 'Hiển thị gọn nhiều thông tin' },
  { id: 'md', label: 'Vừa (Mặc định)', px: 16, desc: 'Cân đối, dễ đọc' },
  { id: 'lg', label: 'Lớn', px: 18, desc: 'Dễ nhìn Kanji & Furigana' },
  { id: 'xl', label: 'Rất lớn', px: 20, desc: 'Tối ưu đọc dài không mỏi mắt' }
];

export function getThemeById(themeId) {
  return APP_THEMES.find((item) => item.id === themeId) || APP_THEMES[4];
}
