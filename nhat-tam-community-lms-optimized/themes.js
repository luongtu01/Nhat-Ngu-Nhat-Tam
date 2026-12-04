export const DEFAULT_THEME_ID = 'theme_5_tet';

export const APP_THEMES = [
  {
    id: 'theme_1_cute',
    order: 1,
    name: 'Chủ đề 1',
    subtitle: 'Giao diện Thân thiện & dễ thương',
    description: 'Tông hồng hoa anh đào kết hợp kem đào mềm mại, bo tròn thân thiện và dịu mắt.',
    emoji: '🌸',
    themeColor: '#db2777',
    swatches: ['#ec4899', '#fbcfe8', '#fed7aa'],
    previewGradient: 'from-pink-300 via-rose-200 to-amber-100',
    bgClass: 'nt-theme-cute bg-gradient-to-br from-pink-50 via-rose-50/90 to-amber-50/80',
    headerClass: 'bg-pink-50/95 border-pink-200',
    tabBarClass: 'bg-pink-100/60 border-pink-200/80',
    bottomNavClass: 'bg-pink-50/95 border-pink-200',
    subTitleClass: 'text-pink-600',
    activeTabDesktopClass: 'border-pink-600 text-pink-700 bg-white',
    activeTabMobileClass: 'text-pink-600 font-bold bg-pink-100/70',
    primaryBtnClass: 'bg-pink-600 hover:bg-pink-700 text-white',
    softBtnClass: 'bg-pink-100 text-pink-800 hover:bg-pink-200 border-pink-200',
    bannerClass: 'bg-gradient-to-br from-pink-500 via-rose-500 to-amber-500 text-white',
    cardClass: 'bg-white/95 border-pink-200/80',
    accentBadgeClass: 'bg-pink-50 text-pink-700 border-pink-200',
    adminHeaderClass: 'bg-gradient-to-br from-pink-800 via-rose-800 to-pink-900 text-white',
    footerBorderClass: 'border-pink-200/90',
    accentDot: 'bg-pink-500'
  },
  {
    id: 'theme_2_nature',
    order: 2,
    name: 'Chủ đề 2',
    subtitle: 'Giao diện Gần gũi thiên nhiên',
    description: 'Tông xanh lá rừng non và xanh ngọc dịu nhẹ, tạo cảm giác thư thái như học giữa thiên nhiên.',
    emoji: '🌿',
    themeColor: '#059669',
    swatches: ['#059669', '#a7f3d0', '#bef264'],
    previewGradient: 'from-emerald-300 via-teal-200 to-lime-100',
    bgClass: 'nt-theme-nature bg-gradient-to-br from-emerald-50 via-teal-50/85 to-lime-50/75',
    headerClass: 'bg-emerald-50/95 border-emerald-200',
    tabBarClass: 'bg-emerald-100/55 border-emerald-200/80',
    bottomNavClass: 'bg-emerald-50/95 border-emerald-200',
    subTitleClass: 'text-emerald-700',
    activeTabDesktopClass: 'border-emerald-600 text-emerald-800 bg-white',
    activeTabMobileClass: 'text-emerald-700 font-bold bg-emerald-100/70',
    primaryBtnClass: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    softBtnClass: 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200 border-emerald-200',
    bannerClass: 'bg-gradient-to-br from-emerald-600 via-teal-600 to-green-700 text-white',
    cardClass: 'bg-white/95 border-emerald-200/80',
    accentBadgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    adminHeaderClass: 'bg-gradient-to-br from-emerald-900 via-teal-900 to-slate-900 text-white',
    footerBorderClass: 'border-emerald-200/90',
    accentDot: 'bg-emerald-500'
  },
  {
    id: 'theme_3_focus',
    order: 3,
    name: 'Chủ đề 3',
    subtitle: 'Giao diện Tập trung học tập',
    description: 'Phong cách tối giản nền giấy kẻ ô nhẹ, tương phản chuẩn mực giúp tập trung tối đa vào việc học.',
    emoji: '📘',
    themeColor: '#1e293b',
    swatches: ['#1e293b', '#4f46e5', '#e2e8f0'],
    previewGradient: 'from-slate-300 via-slate-100 to-indigo-100',
    bgClass: 'nt-theme-focus bg-slate-100',
    headerClass: 'bg-white/95 border-slate-200',
    tabBarClass: 'bg-slate-50 border-slate-200',
    bottomNavClass: 'bg-white/95 border-slate-200',
    subTitleClass: 'text-indigo-700',
    activeTabDesktopClass: 'border-slate-900 text-slate-900 bg-white',
    activeTabMobileClass: 'text-slate-900 font-bold bg-slate-100',
    primaryBtnClass: 'bg-slate-900 hover:bg-slate-800 text-white',
    softBtnClass: 'bg-slate-100 text-slate-800 hover:bg-slate-200 border-slate-300',
    bannerClass: 'bg-gradient-to-br from-slate-800 via-slate-900 to-indigo-950 text-white',
    cardClass: 'bg-white border-slate-200',
    accentBadgeClass: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    adminHeaderClass: 'bg-slate-900 text-white',
    footerBorderClass: 'border-slate-300/80',
    accentDot: 'bg-slate-800'
  },
  {
    id: 'theme_4_energy',
    order: 4,
    name: 'Chủ đề 4',
    subtitle: 'Giao diện Vui nhộn & tươi sáng đầy năng lượng',
    description: 'Tông vàng nắng và cam rực rỡ tràn đầy sinh khí, tiếp thêm cảm hứng học mỗi ngày.',
    emoji: '☀️',
    themeColor: '#ea580c',
    swatches: ['#f97316', '#facc15', '#fef08a'],
    previewGradient: 'from-amber-400 via-yellow-200 to-orange-300',
    bgClass: 'nt-theme-energy bg-gradient-to-br from-amber-50 via-yellow-50/90 to-orange-50/85',
    headerClass: 'bg-amber-50/95 border-amber-200',
    tabBarClass: 'bg-amber-100/60 border-amber-200/80',
    bottomNavClass: 'bg-amber-50/95 border-amber-200',
    subTitleClass: 'text-orange-600',
    activeTabDesktopClass: 'border-orange-500 text-orange-700 bg-white',
    activeTabMobileClass: 'text-orange-600 font-bold bg-amber-100/80',
    primaryBtnClass: 'bg-orange-500 hover:bg-orange-600 text-white',
    softBtnClass: 'bg-amber-100 text-orange-800 hover:bg-amber-200 border-amber-300',
    bannerClass: 'bg-gradient-to-br from-orange-500 via-amber-500 to-yellow-500 text-white',
    cardClass: 'bg-white/95 border-amber-200/90',
    accentBadgeClass: 'bg-amber-50 text-orange-700 border-amber-200',
    adminHeaderClass: 'bg-gradient-to-br from-orange-800 via-amber-800 to-orange-950 text-white',
    footerBorderClass: 'border-amber-200/90',
    accentDot: 'bg-orange-500'
  },
  {
    id: 'theme_5_tet',
    order: 5,
    name: 'Chủ đề 5',
    subtitle: 'Giao diện Ấm áp ngày Tết cổ truyền của Việt Nam',
    description: 'Sắc đỏ son lì xì và vàng hoa mai ấm áp, lan tỏa không khí sum vầy ngày Tết cổ truyền Việt Nam.',
    emoji: '🏮',
    themeColor: '#dc2626',
    swatches: ['#dc2626', '#f59e0b', '#fef2f2'],
    previewGradient: 'from-red-600 via-rose-500 to-amber-400',
    bgClass: 'nt-theme-tet bg-gradient-to-b from-red-50 via-amber-50/85 to-rose-50/90',
    headerClass: 'bg-gradient-to-r from-red-50/95 via-amber-50/90 to-red-50/95 border-red-200',
    tabBarClass: 'bg-red-100/55 border-red-200/80',
    bottomNavClass: 'bg-red-50/95 border-red-200',
    subTitleClass: 'text-red-700',
    activeTabDesktopClass: 'border-red-600 text-red-700 bg-white',
    activeTabMobileClass: 'text-red-700 font-bold bg-red-100/75',
    primaryBtnClass: 'bg-red-600 hover:bg-red-700 text-white',
    softBtnClass: 'bg-red-100/90 text-red-800 hover:bg-red-200 border-red-200',
    bannerClass: 'bg-gradient-to-br from-red-700 via-rose-700 to-amber-600 text-white',
    cardClass: 'bg-white/95 border-red-200/75',
    accentBadgeClass: 'bg-red-50 text-red-700 border-red-200',
    adminHeaderClass: 'bg-gradient-to-br from-red-900 via-rose-900 to-amber-900 text-white',
    footerBorderClass: 'border-red-200/80',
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

export function applyThemeMetaColor(theme) {
  if (typeof document === 'undefined' || !theme) return;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', theme.themeColor || '#dc2626');
  }
}
