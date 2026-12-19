const PENDING_DEEP_ROUTE_KEY = 'nt_pending_deep_route_v1';

const KIND_SLUG_TO_ID = {
  'han-tu': 'kanji',
  'kanji': 'kanji',
  'tu-vung': 'vocab',
  'vocab': 'vocab',
  'ngu-phap': 'grammar',
  'grammar': 'grammar'
};

const KIND_ID_TO_SLUG = {
  kanji: 'han-tu',
  vocab: 'tu-vung',
  grammar: 'ngu-phap'
};

export function normalizePathname(rawPath = '/') {
  const cleaned = String(rawPath || '/')
    .split('?')[0]
    .split('#')[0]
    .replace(/\/+/g, '/')
    .replace(/\/$/, '');
  return cleaned || '/';
}

export function parseAppUrl(rawPathname = null, rawSearch = null) {
  const pathname = normalizePathname(
    rawPathname !== null
      ? rawPathname
      : (typeof window !== 'undefined' ? window.location?.pathname : '/')
  );
  const searchStr =
    rawSearch !== null
      ? rawSearch
      : (typeof window !== 'undefined' ? window.location?.search || '' : '');

  let queryLearnLesson = '';
  let queryLearnFolder = '';
  try {
    const params = new URLSearchParams(searchStr);
    queryLearnLesson = (params.get('learn') || params.get('lesson') || '').trim();
    queryLearnFolder = (params.get('learn_folder') || params.get('learnFolder') || '').trim();
    const queryDokkai = (params.get('dokkai') || '').trim();
    if (queryDokkai) {
      return {
        pathname,
        tab: 'lessons',
        lessonsSection: 'lessons',
        lessonsSubTab: 'plans',
        dokkaiLessonId: queryDokkai,
        isExplicitDeepLink: true
      };
    }
  } catch {
    // Bỏ qua
  }

  const segments = pathname
    .split('/')
    .filter(Boolean)
    .map((s) => decodeURIComponent(s).trim());

  const s0 = (segments[0] || '').toLowerCase();
  const s1 = (segments[1] || '').toLowerCase();
  const s2 = (segments[2] || '').toLowerCase();
  const s3 = (segments[3] || '').toLowerCase();

  // Tương thích ngược với link cũ ?learn=... hoặc ?learnFolder=...
  if (queryLearnLesson || queryLearnFolder) {
    return {
      pathname,
      tab: 'lessons',
      lessonsSection: 'vocab',
      openLearnWithNhatTam: true,
      learnLessonId: queryLearnLesson,
      learnFolderId: queryLearnFolder,
      learnLevel: '',
      isExplicitDeepLink: true
    };
  }

  // 1. Trang chủ / Cộng đồng
  if (!s0 || s0 === 'congdong' || s0 === 'feed') {
    return {
      pathname: s0 ? `/${s0}` : '/',
      tab: 'feed',
      isExplicitDeepLink: s0 === 'congdong' || s0 === 'feed'
    };
  }

  // 2. Lớp học: /lophoc | /lophoc/tieng-nhat/n5..n1 | /lophoc/kaigo | /lophoc/tu-hoc
  if (s0 === 'lophoc' || s0 === 'classes') {
    let classMainCategory = 'japanese';
    let classJlptLevel = '';
    if (s1 === 'kaigo') {
      classMainCategory = 'kaigo';
    } else if (s1 === 'tu-hoc' || s1 === 'tuhoc' || s1 === 'self-study') {
      classMainCategory = 'self_study';
    } else if (s1 === 'tieng-nhat' || s1 === 'tiengnhat' || s1 === 'japanese') {
      classMainCategory = 'japanese';
      if (['n5', 'n4', 'n3', 'n2', 'n1'].includes(s2)) {
        classJlptLevel = s2.toUpperCase();
      }
    } else if (['n5', 'n4', 'n3', 'n2', 'n1'].includes(s1)) {
      classMainCategory = 'japanese';
      classJlptLevel = s1.toUpperCase();
    }
    return {
      pathname,
      tab: 'classes',
      classMainCategory,
      classJlptLevel,
      isExplicitDeepLink: true
    };
  }

  // 3. Phúc lợi: /phucloi | /phucloi/luyen-de(/jlpt|kaigo|shakai) | /phucloi/tai-lieu | /phucloi/bang-xep-hang
  if (s0 === 'phucloi' || s0 === 'welfare') {
    let welfareFolder = null; // null | 'exams' | 'materials' | 'leaderboard'
    let welfareTrack = null;  // null | 'jlpt' | 'kaigo_fukushishi' | 'shakai_fukushishi'
    if (s1 === 'luyen-de' || s1 === 'luyende' || s1 === 'exams') {
      welfareFolder = 'exams';
      if (s2 === 'jlpt') welfareTrack = 'jlpt';
      else if (s2 === 'kaigo' || s2 === 'kaigo-fukushishi') welfareTrack = 'kaigo_fukushishi';
      else if (s2 === 'shakai' || s2 === 'shakai-fukushishi') welfareTrack = 'shakai_fukushishi';
      else if (s2 === 'so-tay-cau-sai' || s2 === 'mistakes') welfareTrack = 'mistake_notebook';
    } else if (s1 === 'tai-lieu' || s1 === 'tailieu' || s1 === 'materials') {
      welfareFolder = 'materials';
    } else if (s1 === 'bang-xep-hang' || s1 === 'bangxephang' || s1 === 'leaderboard') {
      welfareFolder = 'leaderboard';
    }
    return {
      pathname,
      tab: 'welfare',
      welfareFolder,
      welfareTrack,
      isExplicitDeepLink: true
    };
  }

  // 4. Nhóm học tập: /nhom
  if (s0 === 'nhom' || s0 === 'groups') {
    return {
      pathname,
      tab: 'groups',
      isExplicitDeepLink: true
    };
  }

  // 5. Từ vựng & Học cùng Nhất Tâm:
  //    /tuvung
  //    /tuvung/hoc-cung-nhat-tam
  //    /tuvung/hoc-cung-nhat-tam/n3
  //    /tuvung/hoc-cung-nhat-tam/n3/han-tu | tu-vung | ngu-phap
  //    /tuvung/hoc-cung-nhat-tam/bai/<lessonId>
  if (s0 === 'tuvung' || s0 === 'vocab') {
    const isLearnTogether =
      s1 === 'hoc-cung-nhat-tam' || s1 === 'hoccungnhattam' || s1 === 'learn';
    let learnLevel = '';
    let learnFolderId = '';
    let learnLessonId = '';

    if (isLearnTogether) {
      if ((s2 === 'bai' || s2 === 'lesson') && segments[3]) {
        learnLessonId = segments[3];
      } else if (['n5', 'n4', 'n3', 'n2', 'n1'].includes(s2)) {
        learnLevel = s2.toUpperCase();
        const kindId = KIND_SLUG_TO_ID[s3];
        if (kindId) {
          learnFolderId = `${kindId}_${learnLevel}`;
        }
      }
    }

    return {
      pathname,
      tab: 'lessons',
      lessonsSection: 'vocab',
      openLearnWithNhatTam: isLearnTogether,
      learnLevel,
      learnFolderId,
      learnLessonId,
      isExplicitDeepLink: true
    };
  }

  // 6. Tài liệu & Giáo án: /tailieu | /tailieu/giao-an | /tailieu/kho-tai-lieu
  if (s0 === 'tailieu' || s0 === 'lessons' || s0 === 'materials') {
    let lessonsSubTab = null; // 'plans' | 'vault'
    if (s1 === 'kho-tai-lieu' || s1 === 'khotailieu' || s1 === 'vault') {
      lessonsSubTab = 'vault';
    } else if (s1 === 'giao-an' || s1 === 'giaoan' || s1 === 'plans') {
      lessonsSubTab = 'plans';
    }
    return {
      pathname,
      tab: 'lessons',
      lessonsSection: 'lessons',
      lessonsSubTab,
      isExplicitDeepLink: true
    };
  }

  // 7. Quản trị: /quantri | /quantri/nguoi-dung | /quantri/lop-hoc | /quantri/vi-pham | /quantri/bao-cao
  if (s0 === 'quantri' || s0 === 'admin') {
    let adminSection = null;
    if (s1 === 'nguoi-dung' || s1 === 'users') adminSection = 'users';
    else if (s1 === 'lop-hoc' || s1 === 'classes') adminSection = 'classes';
    else if (s1 === 'vi-pham' || s1 === 'violations') adminSection = 'violations';
    else if (s1 === 'bao-cao' || s1 === 'reports') adminSection = 'reports';
    return {
      pathname,
      tab: 'admin',
      adminSection,
      isExplicitDeepLink: true
    };
  }

  // 8. Giới thiệu Nhất Tâm / Thông báo / Hướng dẫn sử dụng
  if (s0 === 'gioithieu' || s0 === 'about') {
    return { pathname, tab: 'about', isExplicitDeepLink: true };
  }
  if (s0 === 'thongbao' || s0 === 'notifications') {
    return { pathname, tab: 'notifications', isExplicitDeepLink: true };
  }
  if (s0 === 'huong-dan' || s0 === 'huongdan' || s0 === 'guide') {
    return { pathname, tab: 'guide', isExplicitDeepLink: true };
  }

  return {
    pathname: '/',
    tab: 'feed',
    isExplicitDeepLink: false
  };
}

export function buildLearnLessonPath(lessonId) {
  if (!lessonId) return '/tuvung/hoc-cung-nhat-tam';
  return `/tuvung/hoc-cung-nhat-tam/bai/${encodeURIComponent(lessonId)}`;
}

export function buildLearnFolderPath(folderId) {
  if (!folderId) return '/tuvung/hoc-cung-nhat-tam';
  const match = String(folderId).match(/^(kanji|vocab|grammar)_(N[1-5])$/i);
  if (match) {
    const kindSlug = KIND_ID_TO_SLUG[match[1].toLowerCase()] || match[1].toLowerCase();
    const lvSlug = match[2].toLowerCase();
    return `/tuvung/hoc-cung-nhat-tam/${lvSlug}/${kindSlug}`;
  }
  return '/tuvung/hoc-cung-nhat-tam';
}

export function buildLearnLevelPath(level) {
  const lv = String(level || '').trim().toLowerCase();
  if (['n5', 'n4', 'n3', 'n2', 'n1'].includes(lv)) {
    return `/tuvung/hoc-cung-nhat-tam/${lv}`;
  }
  return '/tuvung/hoc-cung-nhat-tam';
}

let isApplyingRoute = false;

export function setRouterApplyingFlag(val) {
  isApplyingRoute = Boolean(val);
}

export function isRouterApplying() {
  return isApplyingRoute;
}

export function syncBrowserUrl(nextPath, { replace = false } = {}) {
  if (typeof window === 'undefined' || isApplyingRoute) return;
  const cleanTarget = normalizePathname(nextPath);
  const current = normalizePathname(window.location?.pathname || '/');
  // Giữ nguyên URL khi đang ở màn hình đăng nhập và đã lưu đường dẫn đích chờ đăng nhập
  if (current === cleanTarget && !window.location?.search) return;
  try {
    if (replace) {
      window.history.replaceState({ ntPath: cleanTarget }, '', cleanTarget);
    } else {
      window.history.pushState({ ntPath: cleanTarget }, '', cleanTarget);
    }
  } catch {
    // Bỏ qua nếu môi trường chặn History API
  }
}

export function savePendingDeepPath(path) {
  if (typeof sessionStorage === 'undefined') return;
  try {
    const norm = normalizePathname(path);
    if (norm && norm !== '/' && norm !== '/congdong') {
      sessionStorage.setItem(PENDING_DEEP_ROUTE_KEY, norm);
    }
  } catch {}
}

export function consumePendingDeepPath() {
  if (typeof sessionStorage === 'undefined') return '';
  try {
    const saved = sessionStorage.getItem(PENDING_DEEP_ROUTE_KEY) || '';
    if (saved) sessionStorage.removeItem(PENDING_DEEP_ROUTE_KEY);
    return saved;
  } catch {
    return '';
  }
}
