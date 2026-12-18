import React, { useState, useMemo, useRef } from 'react';
import {
  Settings, X, Palette, Type, Bell, BellOff, History,
  RefreshCw, Check, Edit3, Trash2, ShieldAlert, Eye, ArrowLeft,
  Smartphone, Users, Video, GraduationCap
} from 'lucide-react';
import { APP_VERSION, formatAppVersion, getEffectiveSystemRole, isSuperOrDeputy } from '../lib/constants';
import { activeFirebaseProjectId, canSyncFromProductionToTest, firebaseIsolationWarning, isOfficialProductionHost } from '../lib/firebase';
import { syncAllProductionDataToTest } from '../lib/prodToTestSyncService';
import { APP_THEMES, FONT_SIZE_OPTIONS, getThemeById } from '../lib/themes';
import {
  getOsNotificationSupport, isIosDevice, requestOsNotificationPermission,
  showOsScreenNotification
} from '../lib/deviceNotifications';

export function SettingsModal({
  t,
  initialSection = 'theme',
  activeTheme,
  currentUser,
  themeId,
  onSelectTheme,
  fontSizePx,
  onSelectFontSize,
  osScreenNotificationsEnabled = true,
  onToggleOsScreenNotifications,
  notificationsMuted,
  onToggleNotificationsMuted,
  posts,
  onEditPost,
  onDeletePost,
  isAppInstalled = false,
  hasUpdateAvailable,
  checkingUpdate,
  onCheckUpdate,
  onClose,
  showToast
}) {
  const [section, setSection] = useState(initialSection);
  const detailPanelRef = useRef(null);
  const [previewThemeId, setPreviewThemeId] = useState(null);
  const [pendingApplyTheme, setPendingApplyTheme] = useState(null);
  const [confirmSyncProdModal, setConfirmSyncProdModal] = useState(false);
  const [syncingProdToTest, setSyncingProdToTest] = useState(false);
  const [syncProdProgress, setSyncProdProgress] = useState(null);
  const [syncProdResult, setSyncProdResult] = useState(null);
  const [syncProdError, setSyncProdError] = useState('');
  const [osNotiStatus, setOsNotiStatus] = useState(() => getOsNotificationSupport());

  const [editingPostId, setEditingPostId] = useState(null);
  const [editContent, setEditContent] = useState('');
  const [editTag, setEditTag] = useState('Hỏi đáp');
  const [pendingDeletePost, setPendingDeletePost] = useState(null);

  const st = t.settings;

  const myPosts = useMemo(
    () =>
      posts.filter(
        (p) =>
          p.authorId === currentUser.id ||
          (p.authorUsername && p.authorUsername === currentUser.username)
      ),
    [posts, currentUser]
  );

  const previewTheme = previewThemeId ? getThemeById(previewThemeId) : null;
  const primaryBtn = activeTheme?.primaryBtnClass || 'bg-rose-600 hover:bg-rose-700 text-white';

  const startEdit = (post) => {
    setEditingPostId(post.id);
    setEditContent(post.content || '');
    setEditTag(post.tag || 'Hỏi đáp');
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editingPostId || !editContent.trim()) return;
    await onEditPost(editingPostId, editContent.trim(), editTag);
    setEditingPostId(null);
  };

  const handleEnableOsNotifications = async () => {
    const res = await requestOsNotificationPermission();
    setOsNotiStatus(getOsNotificationSupport());
    if (res.granted) {
      await showOsScreenNotification({
        title: t.notifications.newHeadline,
        body: t.appName,
        tag: 'nhat-tam-welcome-noti'
      });
      if (showToast) showToast(st.enableOsNotiBtn + ' ✓');
    } else if (res.needsIosInstall && showToast) {
      showToast(t.installModal.iosStep1);
    }
  };

  const handleTestOsNotification = async () => {
    const ok = await showOsScreenNotification({
      title: t.notifications.newHeadline,
      body: `${t.appName} — ${t.slogan}`,
      tag: 'nhat-tam-test-' + Date.now()
    });
    if (showToast) {
      showToast(ok ? '✓ ' + st.testOsNotiBtn : st.enableOsNotiBtn);
    }
  };

  const currentThemeObj = useMemo(() => getThemeById(themeId), [themeId]);

  const navButtons = [
    {
      id: 'theme',
      label: st.tabTheme,
      sub: currentThemeObj?.name || '',
      iconText: '🎨'
    },
    {
      id: 'font',
      label: st.tabFont,
      sub: `${fontSizePx}px`,
      iconText: 'T'
    },
    {
      id: 'notifications',
      label: st.tabNoti,
      sub: osScreenNotificationsEnabled && !notificationsMuted ? 'Bật' : 'Tùy chỉnh',
      iconText: '🛎️'
    },
    {
      id: 'history',
      label: st.tabHistory,
      sub: `${myPosts.length}`,
      iconText: '📝'
    },
    {
      id: 'update',
      label: st.tabUpdate,
      sub: formatAppVersion(APP_VERSION),
      iconText: '🔄'
    }
  ];

  const handleSelectSection = (secId) => {
    setSection(secId);
    setPreviewThemeId(null);
    if (typeof window !== 'undefined' && window.innerWidth < 768 && detailPanelRef.current) {
      setTimeout(() => {
        detailPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
    >
      <div className="bg-white rounded-t-3xl sm:rounded-2xl max-w-3xl w-full h-[94dvh] sm:h-[85dvh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        <div className={`px-5 py-4 flex items-center justify-between gap-2 shrink-0 ${activeTheme?.adminHeaderClass || 'bg-slate-900 text-white'}`}>
          <div className="flex items-center gap-2.5">
            <Settings className="w-5 h-5 text-amber-300" />
            <h3 className="font-extrabold text-base sm:text-lg">{st.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.common.close}
            className="p-1.5 opacity-85 hover:opacity-100 hover:bg-white/15 rounded-xl transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Giao diện hoàn chỉnh & đầy đủ: 1 hàng dọc bên trái trên PC, và cuộn liền mạch không bị bóp hẹp trên điện thoại */}
        <div className="flex-1 overflow-y-auto md:overflow-hidden flex flex-col md:flex-row">
          <nav
            aria-label={st.title}
            className="p-4 bg-slate-50/90 border-b md:border-b-0 md:border-r border-slate-200 md:w-64 md:shrink-0 md:overflow-y-auto flex flex-col gap-2"
          >
            {navButtons.map((btn) => {
              const active = section === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => handleSelectSection(btn.id)}
                  className={`w-full px-4 py-3 rounded-xl text-sm font-bold flex items-center justify-between gap-2.5 text-left transition border ${
                    active
                      ? `${primaryBtn} border-transparent shadow-sm`
                      : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-6 text-center text-base font-extrabold shrink-0" aria-hidden="true">
                      {btn.iconText}
                    </span>
                    <span className="truncate">{btn.label}</span>
                  </div>
                  {btn.sub && (
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${
                        active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {btn.sub}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div
            ref={detailPanelRef}
            className="flex-1 md:overflow-y-auto p-4 sm:p-6 pb-safe space-y-4 bg-white"
          >
          {section === 'theme' && (
            previewTheme ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setPreviewThemeId(null)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-xl"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>{st.chooseAnotherTheme}</span>
                  </button>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full">
                    <Eye className="w-3.5 h-3.5" />
                    <span>{st.previewLabel}</span>
                  </span>
                </div>

                <div>
                  <h4 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
                    <span className="text-xl">{previewTheme.emoji}</span>
                    <span>{previewTheme.name} — {previewTheme.subtitle}</span>
                  </h4>
                  <p className="text-xs text-slate-500 mt-1">{previewTheme.description}</p>
                </div>

                <div className={`rounded-2xl border-2 border-slate-300 overflow-hidden shadow-lg ${previewTheme.bgClass}`}>
                  <div className={`px-3.5 py-2.5 border-b flex items-center justify-between gap-2 ${previewTheme.headerClass}`}>
                    <div className="flex items-center gap-2">
                      <img src="/logo.png" alt="Logo" className="w-7 h-7 rounded-lg bg-white p-0.5 border border-black/5" />
                      <div className="leading-tight">
                        <p className="font-bold text-xs text-slate-900">{t.appName}</p>
                        <p className={`text-[10px] font-bold ${previewTheme.subTitleClass}`}>{t.appSubName}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      {!isAppInstalled && (
                        <span className={`text-[10px] font-bold px-2 py-1 rounded-md border ${previewTheme.softBtnClass}`}>
                          {t.installBtn}
                        </span>
                      )}
                      <span className={`text-[10px] font-bold px-2 py-1 rounded-md ${previewTheme.primaryBtnClass}`}>
                        {t.tabs.menu}
                      </span>
                    </div>
                  </div>

                  <div className="p-3.5 space-y-2.5">
                    <div className={`rounded-xl p-3 shadow-xs ${previewTheme.bannerClass}`}>
                      <p className="text-[10px] font-bold opacity-90">{t.slogan}</p>
                      <p className="font-extrabold text-xs mt-0.5">{t.freeNoticeTitle}</p>
                    </div>
                    <div className={`rounded-xl p-3 border space-y-2 ${previewTheme.cardClass}`}>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-slate-900">{t.feed.title}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${previewTheme.accentBadgeClass}`}>
                          #{t.feed.tags.qa}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600">{t.freeNoticeBody}</p>
                      <div className="flex justify-end">
                        <span className={`text-[11px] font-bold px-3 py-1 rounded-lg ${previewTheme.primaryBtnClass}`}>
                          {t.feed.postBtn}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className={`px-3 py-2 border-t flex items-center justify-around text-[10px] ${previewTheme.bottomNavClass}`}>
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg ${previewTheme.activeTabMobileClass}`}>
                      <Users className="w-3 h-3" /> {t.tabs.feed}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <Video className="w-3 h-3" /> {t.tabs.classes}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <GraduationCap className="w-3 h-3" /> {t.tabs.welfare}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setPreviewThemeId(null)}
                    className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold"
                  >
                    {t.common.cancel}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPendingApplyTheme(previewTheme)}
                    className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 shadow-sm transition ${previewTheme.primaryBtnClass}`}
                  >
                    <Check className="w-4 h-4" />
                    <span>{st.applyThemeBtn}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {APP_THEMES.map((th) => {
                    const active = themeId === th.id;
                    return (
                      <button
                        key={th.id}
                        type="button"
                        onClick={() => setPreviewThemeId(th.id)}
                        className={`p-3 rounded-2xl border-2 text-left transition flex items-start gap-3 ${
                          active
                            ? 'border-slate-900 bg-slate-50 shadow-sm'
                            : 'border-slate-200 hover:border-slate-400 bg-white'
                        }`}
                      >
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${th.previewGradient} border border-black/5 flex items-center justify-center text-xl shrink-0`}>
                          {th.emoji}
                        </div>
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-center justify-between gap-1">
                            <span className="font-bold text-xs sm:text-sm text-slate-900">{th.name}</span>
                            {active ? (
                              <span className="inline-flex items-center gap-0.5 text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-900 text-white">
                                <Check className="w-3 h-3" />
                                {st.usingBadge}
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-indigo-600">
                                <Eye className="w-3 h-3" />
                                {st.previewBtn}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-600 leading-snug">{th.subtitle}</p>
                          <div className="flex items-center gap-1 pt-0.5">
                            {th.swatches.map((hex, i) => (
                              <span key={i} className="w-3.5 h-3.5 rounded-full border border-black/10" style={{ backgroundColor: hex }} />
                            ))}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )
          )}

          {section === 'font' && (
            <div className="space-y-4">
              <div>
                <h4 className="font-bold text-slate-900 text-sm">{st.fontTitle}</h4>
                <p className="text-xs text-slate-500 mt-0.5">{st.fontDesc}</p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {FONT_SIZE_OPTIONS.map((opt) => {
                  const active = fontSizePx === opt.px;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onSelectFontSize(opt.px)}
                      className={`p-3 rounded-xl border-2 text-left transition ${
                        active ? 'border-slate-900 bg-slate-50' : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <p className="font-bold text-xs text-slate-900">{opt.label}</p>
                      <p className="text-[11px] text-rose-600 font-semibold mt-0.5">{opt.px}px</p>
                    </button>
                  );
                })}
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                  <span>13px – 22px</span>
                  <span className="text-rose-600 font-bold">{fontSizePx}px</span>
                </div>
                <input
                  type="range"
                  min={13}
                  max={22}
                  step={1}
                  value={fontSizePx}
                  onChange={(e) => onSelectFontSize(Number(e.target.value))}
                  className="w-full accent-rose-600"
                />
                <div className="p-3 rounded-xl bg-white border border-slate-200 mt-2">
                  <p className="text-sm text-slate-800 leading-relaxed">
                    {t.orgFullName} — 思いやりを大切に、毎日少しずつ日本語を勉強しましょう。
                  </p>
                </div>
              </div>
            </div>
          )}

          {section === 'notifications' && (
            <div className="space-y-3.5">
              <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        osScreenNotificationsEnabled
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-slate-200 text-slate-500'
                      }`}
                    >
                      <Smartphone className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-sm text-slate-900">{st.osNotiTitle}</p>
                      <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                        {osScreenNotificationsEnabled ? st.osNotiOnDesc : st.osNotiOffDesc}
                      </p>
                    </div>
                  </div>

                  {/* Công tắc Bật / Tắt thông báo trên màn hình (Mặc định luôn BẬT khi tải app) */}
                  <button
                    type="button"
                    role="switch"
                    aria-checked={osScreenNotificationsEnabled}
                    onClick={async () => {
                      const nextVal = !osScreenNotificationsEnabled;
                      if (onToggleOsScreenNotifications) {
                        onToggleOsScreenNotifications(nextVal);
                      }
                      if (nextVal && osNotiStatus.permission === 'default') {
                        await handleEnableOsNotifications();
                      }
                    }}
                    className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition ${
                      osScreenNotificationsEnabled ? 'bg-emerald-600' : 'bg-slate-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
                        osScreenNotificationsEnabled ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {osScreenNotificationsEnabled && (
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-200/80">
                    {osNotiStatus.permission !== 'granted' ? (
                      <button
                        type="button"
                        onClick={handleEnableOsNotifications}
                        className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition ${primaryBtn}`}
                      >
                        <Bell className="w-3.5 h-3.5" />
                        <span>{st.enableOsNotiBtn}</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleTestOsNotification}
                        className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 transition"
                      >
                        <Bell className="w-3.5 h-3.5" />
                        <span>{st.testOsNotiBtn}</span>
                      </button>
                    )}
                    {isIosDevice() && osNotiStatus.needsIosInstall && (
                      <span className="text-[11px] font-semibold px-2.5 py-1.5 rounded-xl bg-amber-100 text-amber-900">
                        iOS 16.4+ PWA
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Thông báo trên ứng dụng (Mặc định BẬT) */}
              <div className="p-4 rounded-2xl border border-slate-200 bg-white flex items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${!notificationsMuted ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-500'}`}>
                    {!notificationsMuted ? <Bell className="w-5 h-5" /> : <BellOff className="w-5 h-5" />}
                  </div>
                  <div>
                    <p className="font-bold text-sm text-slate-900">{st.inAppNotiTitle}</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {!notificationsMuted ? st.inAppNotiOnDesc : st.inAppNotiOffDesc}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={!notificationsMuted}
                  onClick={onToggleNotificationsMuted}
                  className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition ${
                    !notificationsMuted ? 'bg-emerald-600' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
                      !notificationsMuted ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 flex items-start gap-2 leading-relaxed">
                <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>{st.adminNotiNote}</span>
              </div>
            </div>
          )}

          {section === 'history' && (
            <div className="space-y-3">
              <div>
                <h4 className="font-bold text-slate-900 text-sm">{st.historyTitle} ({myPosts.length})</h4>
                <p className="text-xs text-slate-500 mt-0.5">{st.historyDesc}</p>
              </div>
              {myPosts.length === 0 ? (
                <div className="p-8 rounded-2xl border border-slate-200 bg-slate-50 text-center text-xs text-slate-500">
                  {st.historyEmpty}
                </div>
              ) : (
                <div className="space-y-3">
                  {myPosts.map((post) => {
                    const isEditing = editingPostId === post.id;
                    return (
                      <div key={post.id} className="p-3.5 rounded-2xl border border-slate-200 bg-white space-y-2.5">
                        {isEditing ? (
                          <form onSubmit={handleSaveEdit} className="space-y-2.5">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-bold text-indigo-700">{t.common.edit}</span>
                              <select
                                value={editTag}
                                onChange={(e) => setEditTag(e.target.value)}
                                className="text-xs bg-slate-100 rounded-lg px-2 py-1 text-slate-700"
                              >
                                <option value="Hỏi & đáp">{t.feed.tags.qa}</option>
                                <option value="Thông báo">{t.feed.tags.notice}</option>
                                <option value="JLPT">{t.feed.tags.jlptTip}</option>
                                <option value="社会">{t.feed.tags.shakai}</option>
                                <option value="介護">{t.feed.tags.kaigo}</option>
                                {editTag &&
                                  !['Hỏi & đáp', 'Hỏi đáp', 'Thông báo', 'JLPT', 'Mẹo JLPT', '社会', '社会福祉士', '介護', '介護福祉士'].includes(editTag) && (
                                    <option value={editTag}>{editTag}</option>
                                  )}
                              </select>
                            </div>
                            <textarea
                              rows={3}
                              required
                              maxLength={5000}
                              value={editContent}
                              onChange={(e) => setEditContent(e.target.value)}
                              className="w-full rounded-xl border border-slate-300 p-2.5 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                            />
                            <div className="flex justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => setEditingPostId(null)}
                                className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold"
                              >
                                {t.common.cancel}
                              </button>
                              <button type="submit" className={`px-3.5 py-1.5 rounded-xl text-xs font-bold ${primaryBtn}`}>
                                {t.common.save}
                              </button>
                            </div>
                          </form>
                        ) : (
                          <>
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2 text-xs">
                                <span className="font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                                  #{post.tag}
                                </span>
                                <span className="text-slate-400">{post.time}</span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => startEdit(post)}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 text-xs font-semibold"
                                >
                                  <Edit3 className="w-3 h-3" />
                                  <span>{t.common.edit}</span>
                                </button>
                                <button
                                  type="button"
                                  data-native-delete-confirm="true"
                                  onClick={() => setPendingDeletePost(post)}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100 text-xs font-semibold transition"
                                >
                                  <Trash2 className="w-3 h-3" />
                                  <span>{t.common.delete}</span>
                                </button>
                              </div>
                            </div>
                            <p className="text-xs sm:text-sm text-slate-800 whitespace-pre-line leading-relaxed">
                              {post.content}
                            </p>
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {section === 'update' && (
            <div className="space-y-4">
              <div>
                <h4 className="font-bold text-slate-900 text-sm">{st.updateTitle}</h4>
                <p className="text-xs text-slate-500 mt-0.5">{st.updateDesc}</p>
                <p className="text-xs font-semibold text-emerald-700 mt-1">
                  {st.updateFixNote || 'Đã fix các lỗi xuất hiện trong phiên bản cũ'}
                </p>
              </div>
              <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="font-bold text-sm text-slate-900">
                    {t.appName} — {formatAppVersion(APP_VERSION)}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {hasUpdateAvailable ? t.menu.updateReady : `${t.menu.updateCurrent} ${formatAppVersion(APP_VERSION)}`}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={checkingUpdate}
                  onClick={onCheckUpdate}
                  className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs font-bold transition"
                >
                  <RefreshCw className={`w-4 h-4 ${checkingUpdate ? 'animate-spin' : ''}`} />
                  <span>{checkingUpdate ? st.checkingBtn : st.checkUpdateBtn}</span>
                </button>
              </div>

              {!isOfficialProductionHost && isSuperOrDeputy(getEffectiveSystemRole(currentUser)) && (
                <div className="p-4 rounded-2xl border-2 border-indigo-200 bg-indigo-50/50 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <h5 className="font-extrabold text-indigo-950 text-xs sm:text-sm">
                        🔄 {st.prodToTestSyncTitle || 'Đồng bộ dữ liệu từ Bản Chính sang Bản Test'}
                      </h5>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        {st.prodToTestSyncDesc ||
                          'Sao chép toàn bộ tài khoản, hồ sơ, bài đăng, lớp học, nhóm, kho tài liệu, điểm Quiz và cấu hình từ Bản Chính sang cơ sở dữ liệu Test. Chốt chặn 1 chiều luôn giữ nguyên: dữ liệu chạy trên Bản Test tuyệt đối không xuất hiện trên Bản Chính.'}
                      </p>
                      <p className="text-[11px] font-semibold text-indigo-800">
                        DB Test: <strong>{activeFirebaseProjectId}</strong>
                      </p>
                    </div>
                  </div>

                  {firebaseIsolationWarning && (
                    <div className="p-3 rounded-xl bg-amber-50 border border-amber-300 text-xs text-amber-950 flex items-start gap-2">
                      <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>{firebaseIsolationWarning}</span>
                    </div>
                  )}

                  {syncingProdToTest && syncProdProgress && (
                    <div className="p-3 rounded-xl bg-white border border-indigo-200 space-y-1.5 text-xs">
                      <div className="flex items-center justify-between font-bold text-indigo-900">
                        <span>
                          ({syncProdProgress.stepIndex}/{syncProdProgress.totalSteps}) {syncProdProgress.collectionLabel}
                        </span>
                        <span>{syncProdProgress.totalDocsWritten} bản ghi</span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-indigo-600 transition-all duration-200"
                          style={{
                            width: `${Math.round((syncProdProgress.stepIndex / syncProdProgress.totalSteps) * 100)}%`
                          }}
                        />
                      </div>
                    </div>
                  )}

                  {syncProdError && (
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 font-semibold">
                      {syncProdError}
                    </div>
                  )}

                  {syncProdResult && (
                    <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2 text-xs text-emerald-950">
                      <p className="font-extrabold text-emerald-800">
                        ✓ {st.prodToTestSyncDone || 'Đã đồng bộ xong toàn bộ dữ liệu từ Bản Chính sang Bản Test!'} ({syncProdResult.totalDocsWritten} bản ghi)
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 max-h-40 overflow-y-auto text-[11px] bg-white/90 p-2 rounded-lg border border-emerald-100">
                        {syncProdResult.collections.map((c) => (
                          <div key={c.id} className="flex items-center justify-between gap-2 px-1.5 py-0.5">
                            <span className="truncate text-slate-700">{c.label}</span>
                            <span className={`font-bold shrink-0 ${c.ok ? 'text-emerald-700' : 'text-rose-600'}`}>
                              {c.ok ? `${c.count}` : 'Lỗi'}
                            </span>
                          </div>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => window.location.reload()}
                        className="w-full py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition"
                      >
                        {st.reloadAfterSyncBtn || 'Tải lại trang để áp dụng dữ liệu mới'}
                      </button>
                    </div>
                  )}

                  <button
                    type="button"
                    disabled={syncingProdToTest || !canSyncFromProductionToTest}
                    onClick={() => {
                      setSyncProdError('');
                      setConfirmSyncProdModal(true);
                    }}
                    className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs transition"
                  >
                    <RefreshCw className={`w-4 h-4 ${syncingProdToTest ? 'animate-spin' : ''}`} />
                    <span>
                      {syncingProdToTest
                        ? (st.prodToTestSyncingBtn || 'Đang đồng bộ dữ liệu...')
                        : (st.prodToTestSyncBtn || 'Đồng bộ dữ liệu Bản Chính → Bản Test')}
                    </span>
                  </button>
                </div>
              )}
            </div>
          )}
          </div>
        </div>
      </div>
      {/* Hộp thoại xác nhận xóa bài đăng trong Lịch sử bài đăng */}
      {pendingDeletePost && onDeletePost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.postDeleteConfirm?.title || 'Xác nhận xóa bài đăng'}
          className="fixed inset-0 z-[75] bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-rose-200 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
                  <Trash2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-rose-900 text-sm sm:text-base">
                    {t.postDeleteConfirm?.title || 'Xác nhận xóa bài đăng'}
                  </h4>
                  <p className="text-xs text-slate-500">#{pendingDeletePost.tag || 'Hỏi & đáp'}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPendingDeletePost(null)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-3.5 rounded-xl bg-rose-50/70 border border-rose-200 space-y-2 text-xs sm:text-sm">
              <p className="text-rose-950 font-medium leading-relaxed">
                {t.postDeleteConfirm?.desc || 'Bạn có chắc chắn muốn xóa bài đăng này khỏi Cộng đồng không? Thao tác này không thể khôi phục.'}
              </p>
              <p className="text-xs text-slate-700 line-clamp-3 whitespace-pre-line break-words bg-white rounded-lg p-2.5 border border-rose-100">
                {pendingDeletePost.content || '[Bài đăng hình ảnh]'}
              </p>
            </div>
            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setPendingDeletePost(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                {t.common.cancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  const idToDel = pendingDeletePost.id;
                  setPendingDeletePost(null);
                  onDeletePost(idToDel);
                }}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-extrabold transition"
              >
                {t.postDeleteConfirm?.confirmBtn || 'Xác nhận xóa'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hộp thoại xác nhận lại khi user nhấn "Áp dụng chủ đề" */}
      {pendingApplyTheme && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={st.confirmApplyThemeTitle || 'Xác nhận áp dụng giao diện hệ thống'}
          className="fixed inset-0 z-[70] bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${pendingApplyTheme.previewGradient} border border-black/10 flex items-center justify-center text-xl shrink-0`}>
                  {pendingApplyTheme.emoji}
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                    {st.confirmApplyThemeTitle || 'Xác nhận áp dụng giao diện hệ thống'}
                  </h4>
                  <p className="text-xs font-semibold text-indigo-700">
                    {pendingApplyTheme.name}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPendingApplyTheme(null)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 border border-slate-200 rounded-xl p-3.5">
              {st.confirmApplyThemeDesc || 'Bạn có chắc chắn muốn áp dụng giao diện này cho toàn bộ hệ thống không?'}
            </p>

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setPendingApplyTheme(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                {t.common.cancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  const chosenId = pendingApplyTheme.id;
                  setPendingApplyTheme(null);
                  setPreviewThemeId(null);
                  onSelectTheme(chosenId);
                }}
                className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 shadow-sm transition ${pendingApplyTheme.primaryBtnClass}`}
              >
                <Check className="w-4 h-4" />
                <span>{st.confirmApplyThemeBtn || 'Xác nhận áp dụng'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmSyncProdModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[80] bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-indigo-200 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                  <RefreshCw className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                    {st.confirmProdToTestTitle || 'Xác nhận đồng bộ Bản Chính → Bản Test'}
                  </h4>
                  <p className="text-xs text-indigo-700 font-semibold">
                    {st.confirmProdToTestSub || 'Đồng bộ 1 chiều • Giữ nguyên chốt chặn bảo vệ Bản Chính'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setConfirmSyncProdModal(false)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 border border-slate-200 rounded-xl p-3.5">
              {st.confirmProdToTestDesc ||
                'Hệ thống sẽ đọc toàn bộ dữ liệu từ Bản Chính và cập nhật sang cơ sở dữ liệu Bản Test. Mọi dữ liệu chạy trên Bản Test vẫn được cách ly hoàn toàn và không xuất hiện trên Bản Chính.'}
            </p>

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setConfirmSyncProdModal(false)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                {t.common.cancel}
              </button>
              <button
                type="button"
                onClick={async () => {
                  setConfirmSyncProdModal(false);
                  setSyncingProdToTest(true);
                  setSyncProdResult(null);
                  setSyncProdError('');
                  try {
                    const res = await syncAllProductionDataToTest((prog) => setSyncProdProgress(prog));
                    setSyncProdResult(res);
                    if (showToast) {
                      showToast(`✓ Đã đồng bộ ${res.totalDocsWritten} bản ghi từ Bản Chính sang Bản Test!`);
                    }
                  } catch (err) {
                    setSyncProdError(err?.message || 'Không thể đồng bộ dữ liệu lúc này.');
                  } finally {
                    setSyncingProdToTest(false);
                  }
                }}
                className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold transition"
              >
                {st.confirmProdToTestBtn || 'Bắt đầu đồng bộ'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
