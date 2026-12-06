import React, { useState, useRef, useEffect } from 'react';
import {
  Menu, ChevronDown, User, BookOpen, HeartHandshake,
  GraduationCap, Flag, RefreshCw, ShieldCheck, Smartphone,
  LogOut, ChevronRight, Bell, Settings, Trash2, Share2
} from 'lucide-react';
import { APP_VERSION, MEMBER_TYPE_BADGE_CLASS, ROLE_META, formatAppVersion, getMemberTypeLabel, isAnyAdminRole } from '../lib/constants';

export function HeaderMenuDropdown({
  t,
  activeTheme,
  currentUser,
  pendingFriendCount = 0,
  unreadNotificationCount = 0,
  isAppInstalled = false,
  hasUpdateAvailable,
  checkingUpdate,
  onOpenProfile,
  onOpenFriends,
  onOpenNotifications,
  onOpenAbout,
  onNavigatePractice,
  onOpenSettings,
  onOpenReport,
  onCheckUpdate,
  onOpenPolicy,
  onOpenInstall,
  onOpenShareApp,
  onRequestDeleteAccount,
  onRequestLogout
}) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  const roleMeta = ROLE_META[currentUser.systemRole] || ROLE_META.normal_user;
  const primaryBtn = activeTheme?.primaryBtnClass || 'bg-rose-600 hover:bg-rose-700 text-white';
  const m = t.menu;

  const runAndClose = (fn) => () => {
    setOpen(false);
    fn();
  };

  const hasBadge = hasUpdateAvailable || unreadNotificationCount > 0;

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={`relative flex items-center justify-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-lg border text-xs font-bold transition whitespace-nowrap ${
          open
            ? `${primaryBtn} border-transparent shadow-xs`
            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
        }`}
      >
        <Menu className="w-3.5 h-3.5 shrink-0" />
        <span>{t.tabs.menu}</span>
        <ChevronDown className={`w-3 h-3 transition-transform ${open ? 'rotate-180' : ''}`} />
        {hasBadge && (
          <span
            aria-label={t.notifications.newHeadline}
            className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-rose-500 ring-2 ring-white animate-pulse"
          />
        )}
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-[305px] sm:w-[325px] max-w-[calc(100vw-20px)] max-h-[78dvh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-slate-200/90 z-50 divide-y divide-slate-100"
        >
          {/* 1. HỒ SƠ (nằm phía trên Giới thiệu Nhất Tâm) */}
          <div className="p-3.5 bg-slate-50/80">
            <div className="flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                {currentUser.avatarUrl ? (
                  <img
                    src={currentUser.avatarUrl}
                    alt={currentUser.name}
                    className="w-10 h-10 rounded-xl object-cover border border-slate-200 shrink-0"
                  />
                ) : (
                  <div className={`w-10 h-10 rounded-xl font-bold text-sm flex items-center justify-center shrink-0 ${activeTheme?.softBtnClass || 'bg-rose-100 text-rose-700'}`}>
                    {currentUser.name.slice(0, 1).toUpperCase()}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="font-bold text-xs sm:text-sm text-slate-900 truncate">{currentUser.name}</p>
                  <p className="text-[11px] text-slate-500 truncate">
                    ID: @{currentUser.username} • {t.auth.genders?.[currentUser.gender] || currentUser.gender || t.auth.genders['Khác']}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={runAndClose(() => onOpenProfile(currentUser))}
                className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition ${primaryBtn}`}
              >
                <User className="w-3 h-3" />
                <span>{m.profileBtn}</span>
              </button>
            </div>
            <div className="flex flex-wrap gap-1 mt-2">
              {isAnyAdminRole(currentUser.systemRole) && (
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${roleMeta.badgeClass}`}>
                  {roleMeta.label}
                </span>
              )}
              {currentUser.memberType ? (
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${MEMBER_TYPE_BADGE_CLASS[currentUser.memberType] || 'bg-slate-100 text-slate-700'}`}>
                  {getMemberTypeLabel(currentUser.memberType, t)}
                </span>
              ) : (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                  {t.common.member}
                </span>
              )}
            </div>
          </div>

          {/* 2. GIỚI THIỆU NHẤT TÂM */}
          <div className="p-1.5">
            <button
              type="button"
              role="menuitem"
              onClick={runAndClose(onOpenAbout)}
              className="w-full px-3 py-2.5 rounded-xl hover:bg-slate-50 flex items-center justify-between gap-2 text-left transition"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className="w-8 h-8 flex items-center justify-center shrink-0 text-xl leading-none select-none"
                  aria-hidden="true"
                >
                  🍀
                </span>
                <div className="min-w-0">
                  <p className="font-bold text-xs text-slate-900 truncate">{m.aboutTitle}</p>
                  <p className="text-[10px] text-slate-500 truncate">{m.aboutSub}</p>
                </div>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            </button>
          </div>

          {/* 3. Check nhanh thông báo mới */}
          <div className="p-1.5 space-y-0.5">
            <button
              type="button"
              role="menuitem"
              onClick={runAndClose(onOpenNotifications)}
              className="w-full px-3 py-2.5 rounded-xl hover:bg-amber-50/70 flex items-center justify-between gap-2 text-left transition"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                  <Bell className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-xs text-slate-900 truncate">{m.quickNotiTitle}</p>
                  <p className="text-[10px] text-slate-500 truncate">
                    {unreadNotificationCount > 0 ? m.quickNotiNew : m.quickNotiSub}
                  </p>
                </div>
              </div>
              {unreadNotificationCount > 0 ? (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-600 text-white shrink-0">
                  {unreadNotificationCount}
                </span>
              ) : (
                <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              )}
            </button>
          </div>

          {/* 4. Luyện đề nhanh */}
          <div className="p-1.5 space-y-0.5">
            <p className="px-3 pt-1 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              {m.quickPracticeHeading}
            </p>
            {[
              { id: 'jlpt', label: t.welfare.jlptTitle, icon: BookOpen, cls: 'bg-indigo-50 text-indigo-600' },
              { id: 'kaigo_fukushishi', label: t.welfare.kaigoTitle, icon: HeartHandshake, cls: 'bg-emerald-50 text-emerald-600' },
              { id: 'shakai_fukushishi', label: t.welfare.shakaiTitle, icon: GraduationCap, cls: 'bg-rose-50 text-rose-600' }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="menuitem"
                  onClick={runAndClose(() => onNavigatePractice(item.id))}
                  className="w-full px-3 py-2 rounded-xl hover:bg-slate-50 flex items-center justify-between gap-2 text-left transition"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${item.cls}`}>
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <span className="font-semibold text-xs text-slate-800 truncate">{item.label}</span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                </button>
              );
            })}
          </div>

          {/* 5. Cài đặt, Cập nhật, Báo cáo & Phản hồi vi phạm, Chính sách, Tải App */}
          <div className="p-1.5 space-y-0.5">
            <button
              type="button"
              role="menuitem"
              onClick={runAndClose(() => onOpenSettings('theme'))}
              className="w-full px-3 py-2 rounded-xl hover:bg-indigo-50/70 flex items-center justify-between gap-2 text-left transition"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0">
                  <Settings className="w-3.5 h-3.5" />
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-xs text-slate-900 truncate">{m.settingsTitle}</p>
                  <p className="text-[10px] text-slate-400 truncate">{m.settingsSub}</p>
                </div>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            </button>

            <button
              type="button"
              role="menuitem"
              disabled={checkingUpdate}
              onClick={runAndClose(onCheckUpdate)}
              className="w-full px-3 py-2 rounded-xl hover:bg-emerald-50/70 flex items-center justify-between gap-2 text-left transition"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                  <RefreshCw className={`w-3.5 h-3.5 ${checkingUpdate ? 'animate-spin' : ''}`} />
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-xs text-slate-800 truncate">{m.updateTitle}</p>
                  <p className="text-[10px] text-slate-400">
                    {hasUpdateAvailable ? m.updateReady : `${m.updateCurrent} ${formatAppVersion(APP_VERSION)}`}
                  </p>
                </div>
              </div>
              {hasUpdateAvailable && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-600 text-white shrink-0">
                  NEW
                </span>
              )}
            </button>

            {onOpenShareApp && (
              <button
                type="button"
                role="menuitem"
                onClick={runAndClose(onOpenShareApp)}
                className="w-full px-3 py-2 rounded-xl hover:bg-sky-50/70 flex items-center justify-between gap-2 text-left transition"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-sky-50 text-sky-700 flex items-center justify-center shrink-0">
                    <Share2 className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-xs text-slate-800 truncate">
                      {m.shareWithFriendsTitle || 'Giới thiệu với bạn bè'}
                    </p>
                    <p className="text-[10px] text-slate-400 truncate">
                      {m.shareWithFriendsSub || 'Chia sẻ link Cộng đồng Nhất Tâm'}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              </button>
            )}

            <button
              type="button"
              role="menuitem"
              onClick={runAndClose(() =>
                onOpenReport({
                  targetType: 'general',
                  targetId: 'menu',
                  targetLabel: m.reportTitle,
                  defaultCategory: 'app_bug'
                })
              )}
              className="w-full px-3 py-2 rounded-xl hover:bg-slate-50 flex items-center gap-2.5 text-left transition"
            >
              <div className="w-7 h-7 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                <Flag className="w-3.5 h-3.5" />
              </div>
              <span className="font-semibold text-xs text-slate-800">{m.reportTitle}</span>
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={runAndClose(onOpenPolicy)}
              className="w-full px-3 py-2 rounded-xl hover:bg-slate-50 flex items-center gap-2.5 text-left transition"
            >
              <div className="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-3.5 h-3.5" />
              </div>
              <span className="font-semibold text-xs text-slate-800">{m.policyTitle}</span>
            </button>

            {!isAppInstalled && (
              <button
                type="button"
                role="menuitem"
                onClick={runAndClose(onOpenInstall)}
                className="w-full px-3 py-2 rounded-xl hover:bg-slate-50 flex items-center gap-2.5 text-left transition"
              >
                <div className="w-7 h-7 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                  <Smartphone className="w-3.5 h-3.5" />
                </div>
                <span className="font-semibold text-xs text-slate-800">{m.installTitle}</span>
              </button>
            )}
          </div>

          {/* 6. Xoá tài khoản (không đóng khung, chữ màu đen, thẳng hàng dọc với các mục trên) */}
          {onRequestDeleteAccount && (
            <div className="p-1.5">
              <button
                type="button"
                role="menuitem"
                onClick={runAndClose(onRequestDeleteAccount)}
                className="w-full px-3 py-2 rounded-xl hover:bg-slate-50 flex items-center gap-2.5 text-left transition"
              >
                <div className="w-7 h-7 rounded-lg bg-slate-100 text-slate-800 flex items-center justify-center shrink-0">
                  <Trash2 className="w-3.5 h-3.5" />
                </div>
                <span className="font-semibold text-xs text-slate-900">
                  {m.deleteAccountBtn || 'Xoá tài khoản'}
                </span>
              </button>
            </div>
          )}

          {/* 7. Đăng xuất (cách nút Xoá tài khoản 1 khoảng cách hợp lý) */}
          <div className="p-1.5 pt-3.5">
            <button
              type="button"
              role="menuitem"
              onClick={runAndClose(onRequestLogout)}
              className="w-full px-3 py-2.5 rounded-xl hover:bg-rose-50 text-rose-700 font-bold text-xs flex items-center justify-center gap-2 transition"
            >
              <LogOut className="w-4 h-4" />
              <span>{m.logoutBtn}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
