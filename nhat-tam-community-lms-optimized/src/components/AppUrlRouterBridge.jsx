import { useEffect, useRef } from 'react';
import {
  consumePendingDeepPath,
  normalizePathname,
  parseAppUrl,
  savePendingDeepPath,
  setRouterApplyingFlag,
  syncBrowserUrl
} from '../lib/appRouter';
import { loadAuthSession } from '../lib/storage';

const TOP_TAB_SLUGS = {
  // VI
  'Cộng đồng': '/congdong',
  'Lớp học': '/lophoc',
  'Luyện đề': '/luyende',
  'Phúc lợi': '/luyende',
  'Bảng xếp hạng': '/bang-xep-hang',
  'Từ vựng': '/tuvung',
  'Tài liệu': '/tailieu',
  'Quản trị': '/quantri',
  'Giới thiệu Nhất Tâm': '/gioithieu',
  'Thông báo': '/thongbao',
  // JP
  'コミュニティ': '/congdong',
  'クラス': '/lophoc',
  '試験対策': '/luyende',
  'ランキング': '/bang-xep-hang',
  '単語帳': '/tuvung',
  '資料': '/tailieu',
  '管理画面': '/quantri',
  '一心について': '/gioithieu',
  // EN
  'Community': '/congdong',
  'Classes': '/lophoc',
  'Exam Prep': '/luyende',
  'Leaderboard': '/bang-xep-hang',
  'Vocabulary': '/tuvung',
  'Materials': '/tailieu',
  'Admin': '/quantri',
  'About Nhat Tam': '/gioithieu',
  // ZH
  '学习社区': '/congdong',
  '课堂': '/lophoc',
  '备考中心': '/luyende',
  '排行榜': '/bang-xep-hang',
  '生词本': '/tuvung',
  '资料': '/tailieu',
  '后台管理': '/quantri',
  '关于一心': '/gioithieu'
};

const CLASSES_MAIN_SLUGS = {
  'Lớp tiếng Nhật': '/lophoc/tieng-nhat',
  'Lớp 介護': '/lophoc/kaigo',
  'Lớp Tự học': '/lophoc/tu-hoc'
};

const ADMIN_SECTION_SLUGS = {
  'Quản lý User': '/quantri/nguoi-dung',
  'Quản lý lớp học': '/quantri/lop-hoc',
  'Vi phạm': '/quantri/vi-pham',
  'Báo cáo': '/quantri/bao-cao'
};

function findButtonByText(container, matchFn) {
  if (!container) return null;
  const buttons = Array.from(container.querySelectorAll('button'));
  return buttons.find((btn) => matchFn((btn.textContent || '').trim())) || null;
}

function applyParsedRouteToDom(parsed) {
  if (!parsed || typeof document === 'undefined') return false;
  const root = document.getElementById('root');
  if (!root) return false;

  // Kiểm tra xem giao diện chính đã render chưa (có header & main)
  const header = root.querySelector('header');
  const main = root.querySelector('main');
  if (!header || !main) return false;

  setRouterApplyingFlag(true);
  try {
    // 1. Điều hướng Tab chính
    if (parsed.tab === 'about') {
      // Nếu đang không ở AboutTab, mở thông qua Menu hoặc trigger nút Giới thiệu
      if (!main.querySelector('[data-nt-about-view="true"]')) {
        const menuBtn = findButtonByText(header, (txt) => txt.includes('Menu'));
        if (menuBtn) {
          menuBtn.click();
          setTimeout(() => {
            const aboutItem = findButtonByText(document.body, (txt) => txt.includes('Giới thiệu Nhất Tâm'));
            if (aboutItem) aboutItem.click();
          }, 30);
        }
      }
      return true;
    }

    if (parsed.tab === 'notifications') {
      const bellBtn = document.querySelector('[data-nt-full-notifications-btn="true"]');
      if (bellBtn) bellBtn.click();
      return true;
    }

    const tabMatchMap = {
      feed: (txt) => ['Cộng đồng', 'コミュニティ', 'Community', '学习社区'].includes(txt),
      classes: (txt) => ['Lớp học', 'クラス', 'Classes', '课堂'].includes(txt),
      welfare: (txt) => ['Luyện đề', 'Phúc lợi', '試験対策', 'Exam Prep', '备考中心'].includes(txt),
      leaderboard: (txt) => ['Bảng xếp hạng', 'ランキング', 'Leaderboard', '排行榜'].includes(txt),
      lessons: (txt) => ['Từ vựng', 'Tài liệu', '単語帳', '資料', 'Vocabulary', 'Materials', '生词本', '资料'].includes(txt),
      admin: (txt) => ['Quản trị', '管理画面', 'Admin', '后台管理'].includes(txt)
    };

    const matcher = tabMatchMap[parsed.tab];
    if (matcher) {
      const targetTabBtn = findButtonByText(root, matcher);
      if (targetTabBtn) {
        targetTabBtn.click();
      } else if (parsed.tab === 'admin') {
        // Admin tab chưa xuất hiện nếu user chưa có quyền hoặc chưa tải xong
        return false;
      }
    }

    // 2. Điều hướng mục con trong tab Lớp học (/lophoc/tieng-nhat/n3, /lophoc/kaigo, /lophoc/tu-hoc)
    if (parsed.tab === 'classes') {
      setTimeout(() => {
        setRouterApplyingFlag(true);
        try {
          const mainArea = document.querySelector('main');
          if (parsed.classMainCategory === 'kaigo') {
            const btn = findButtonByText(mainArea, (txt) => txt.startsWith('🩺') || txt.includes('Lớp 介護'));
            if (btn) btn.click();
          } else if (parsed.classMainCategory === 'self_study') {
            const btn = findButtonByText(mainArea, (txt) => txt.startsWith('📖') || txt.includes('Lớp Tự học'));
            if (btn) btn.click();
          } else if (parsed.classMainCategory === 'japanese') {
            const btn = findButtonByText(mainArea, (txt) => txt.startsWith('🇯🇵') || txt.includes('Lớp tiếng Nhật'));
            if (btn) btn.click();
            if (parsed.classJlptLevel) {
              setTimeout(() => {
                setRouterApplyingFlag(true);
                try {
                  const lvBtn = findButtonByText(
                    document.querySelector('main'),
                    (txt) => txt.includes(parsed.classJlptLevel) && txt.includes('lớp')
                  );
                  if (lvBtn) lvBtn.click();
                } finally {
                  setRouterApplyingFlag(false);
                }
              }, 40);
            }
          }
        } finally {
          setRouterApplyingFlag(false);
        }
      }, 40);
    }

    // 3. Điều hướng mục con trong tab Quản trị (/quantri/nguoi-dung, /quantri/lop-hoc, /quantri/vi-pham, /quantri/bao-cao)
    if (parsed.tab === 'admin' && parsed.adminSection) {
      setTimeout(() => {
        setRouterApplyingFlag(true);
        try {
          const labelMap = {
            users: 'Quản lý User',
            classes: 'Quản lý lớp học',
            violations: 'Vi phạm',
            reports: 'Báo cáo'
          };
          const targetLabel = labelMap[parsed.adminSection];
          if (targetLabel) {
            const secBtn = findButtonByText(document.querySelector('main'), (txt) => txt.startsWith(targetLabel));
            if (secBtn) secBtn.click();
          }
        } finally {
          setRouterApplyingFlag(false);
        }
      }, 60);
    }

    return true;
  } finally {
    setTimeout(() => setRouterApplyingFlag(false), 120);
  }
}

export function AppUrlRouterBridge() {
  const initialRouteRef = useRef(null);
  if (initialRouteRef.current === null) {
    initialRouteRef.current = parseAppUrl();
  }

  // Khôi phục đúng tab & mục con khi tải trang từ bên ngoài hoặc khi người dùng tải lại trang (F5 / Refresh)
  useEffect(() => {
    const initial = initialRouteRef.current;
    const isAuthenticated = Boolean(loadAuthSession());

    // Nếu người dùng chưa đăng nhập mà mở trực tiếp đường link sâu (vd: /lophoc/tieng-nhat/n3),
    // lưu lại đường dẫn để mở ngay sau khi đăng nhập xong
    if (!isAuthenticated && initial?.isExplicitDeepLink && !initial.openLearnWithNhatTam) {
      savePendingDeepPath(initial.pathname);
    }

    let attempts = 0;
    const maxAttempts = 25;

    const tryRestore = () => {
      attempts += 1;
      const authedNow = Boolean(loadAuthSession());
      if (!authedNow) {
        if (attempts < maxAttempts) {
          timerId = setTimeout(tryRestore, 150);
        }
        return;
      }

      const pendingPath = consumePendingDeepPath();
      const targetRoute = pendingPath ? parseAppUrl(pendingPath, '') : initial;

      if (!targetRoute || (!targetRoute.isExplicitDeepLink && targetRoute.tab === 'feed')) {
        return;
      }

      const applied = applyParsedRouteToDom(targetRoute);
      if (applied) {
        syncBrowserUrl(targetRoute.pathname, { replace: true });
      } else if (attempts < maxAttempts) {
        timerId = setTimeout(tryRestore, 160);
      }
    };

    let timerId = setTimeout(tryRestore, 60);
    return () => clearTimeout(timerId);
  }, []);

  // Lắng nghe thao tác click trên toàn hệ thống để đồng bộ thanh địa chỉ URL gọn đẹp (không thêm nút chia sẻ)
  useEffect(() => {
    const handleDocumentClick = (e) => {
      if (!loadAuthSession()) return;
      const btn = e.target?.closest?.('button');
      if (!btn) return;
      const rawText = (btn.textContent || '').replace(/\s+/g, ' ').trim();
      if (!rawText) return;

      // 1. Nút Logo về trang Cộng đồng
      if (btn.closest('header') && rawText.includes('Nhật Ngữ Nhất Tâm') && rawText.includes('Cộng đồng')) {
        syncBrowserUrl('/congdong');
        return;
      }

      // 2. Các Tab điều hướng chính (Desktop Tab Bar & Mobile Bottom Nav)
      const isNavBtn = Boolean(btn.closest('header') || btn.closest('nav'));
      if (isNavBtn) {
        // Loại bỏ số badge ở cuối nếu có (ví dụ: "Nhóm 2" -> "Nhóm")
        const cleanTabLabel = rawText.replace(/\s+\d+$/, '').trim();
        if (TOP_TAB_SLUGS[cleanTabLabel]) {
          syncBrowserUrl(TOP_TAB_SLUGS[cleanTabLabel]);
          return;
        }
        if (rawText.includes('Giới thiệu Nhất Tâm')) {
          syncBrowserUrl('/gioithieu');
          return;
        }
        if (rawText.includes('Check Nhanh Thông Báo') || rawText.includes('Thông báo')) {
          syncBrowserUrl('/thongbao');
          return;
        }
      }

      // 3. Các mục con bên trong tab Lớp học (/lophoc/...)
      const currentPath = normalizePathname(window.location?.pathname || '/');
      if (currentPath.startsWith('/lophoc')) {
        for (const [labelPrefix, slug] of Object.entries(CLASSES_MAIN_SLUGS)) {
          if (rawText.includes(labelPrefix)) {
            syncBrowserUrl(slug);
            return;
          }
        }
        const jlptMatch = rawText.match(/\b(N[54321])\b.*\blớp\b/i);
        if (jlptMatch) {
          syncBrowserUrl(`/lophoc/tieng-nhat/${jlptMatch[1].toLowerCase()}`);
          return;
        }
      }

      // 4. Các mục con bên trong tab Quản trị (/quantri/...)
      if (currentPath.startsWith('/quantri')) {
        for (const [labelPrefix, slug] of Object.entries(ADMIN_SECTION_SLUGS)) {
          if (rawText.startsWith(labelPrefix)) {
            syncBrowserUrl(slug);
            return;
          }
        }
      }
    };

    // Hỗ trợ nút Back / Forward của trình duyệt
    const handlePopState = () => {
      if (!loadAuthSession()) return;
      const parsed = parseAppUrl();
      applyParsedRouteToDom(parsed);
    };

    document.addEventListener('click', handleDocumentClick, true);
    window.addEventListener('popstate', handlePopState);
    return () => {
      document.removeEventListener('click', handleDocumentClick, true);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  return null;
}
