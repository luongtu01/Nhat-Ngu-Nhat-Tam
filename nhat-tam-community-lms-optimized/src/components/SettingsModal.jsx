import React, { useState, useMemo } from 'react';
import {
  Settings, X, Palette, Type, Bell, BellOff, History,
  RefreshCw, Check, Edit3, Trash2, ShieldAlert, Eye, ArrowLeft,
  Smartphone, Users, Video, GraduationCap
} from 'lucide-react';
import { APP_VERSION } from '../lib/constants';
import { APP_THEMES, FONT_SIZE_OPTIONS, getThemeById } from '../lib/themes';
import {
  getOsNotificationSupport, isIosDevice, requestOsNotificationPermission,
  showOsScreenNotification
} from '../lib/deviceNotifications';

export function SettingsModal({
  initialSection = 'theme',
  activeTheme,
  currentUser,
  themeId,
  onSelectTheme,
  fontSizePx,
  onSelectFontSize,
  notificationsMuted,
  onToggleNotificationsMuted,
  posts,
  onEditPost,
  onDeletePost,
  hasUpdateAvailable,
  checkingUpdate,
  onCheckUpdate,
  onClose,
  showToast
}) {
  const [section, setSection] = useState(initialSection);
  const [previewThemeId, setPreviewThemeId] = useState(null);
  const [osNotiStatus, setOsNotiStatus] = useState(() => getOsNotificationSupport());

  const [editingPostId, setEditingPostId] = useState(null);
  const [editContent, setEditContent] = useState('');
  const [editTag, setEditTag] = useState('Hỏi đáp');
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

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
        title: 'Bạn có tin mới',
        body: 'Đã bật thành công thông báo trên màn hình cho Nhật Ngữ Nhất Tâm!',
        tag: 'nhat-tam-welcome-noti'
      });
      if (showToast) showToast('Đã bật thông báo trên màn hình điện thoại!');
    } else if (res.needsIosInstall) {
      if (showToast) {
        showToast('Trên iPhone: Mở bằng Safari → Chia sẻ → Thêm vào MH chính, rồi bật thông báo trong app.');
      }
    } else if (showToast) {
      showToast('Quyền thông báo đang bị chặn. Vui lòng bật lại trong Cài đặt trình duyệt/điện thoại.');
    }
  };

  const handleTestOsNotification = async () => {
    const ok = await showOsScreenNotification({
      title: 'Bạn có tin mới',
      body: 'Kiểm tra thông báo hiển thị trên màn hình điện thoại thành công!',
      tag: 'nhat-tam-test-' + Date.now()
    });
    if (showToast) {
      showToast(ok ? 'Đã gửi thông báo thử ra màn hình!' : 'Vui lòng cấp quyền thông báo trước.');
    }
  };

  const navButtons = [
    { id: 'theme', label: 'Chủ đề', icon: Palette },
    { id: 'font', label: 'Cỡ chữ', icon: Type },
    { id: 'notifications', label: 'Thông báo', icon: Bell },
    { id: 'history', label: `Lịch sử bài (${myPosts.length})`, icon: History },
    { id: 'update', label: 'Cập nhật', icon: RefreshCw }
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4"
    >
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[88dvh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className={`px-4 py-3.5 flex items-center justify-between gap-2 ${activeTheme?.adminHeaderClass || 'bg-slate-900 text-white'}`}>
          <div className="flex items-center gap-2">
            <Settings className="w-4 h-4 text-amber-300" />
            <h3 className="font-bold text-sm sm:text-base">Cài Đặt Ứng Dụng</h3>
          </div>
          <button onClick={onClose} className="p-1 opacity-80 hover:opacity-100 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Pills */}
        <div className="px-3 py-2 bg-slate-50 border-b border-slate-200 flex items-center gap-1.5 overflow-x-auto">
          {navButtons.map((btn) => {
            const Icon = btn.icon;
            const active = section === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => {
                  setSection(btn.id);
                  setPreviewThemeId(null);
                }}
                className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition ${
                  active
                    ? `${primaryBtn} shadow-xs`
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{btn.label}</span>
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 pb-safe space-y-4">
          {/* 1. CHỦ ĐỀ: CHỌN CHỦ ĐỀ -> GIAO DIỆN XEM TRƯỚC -> XÁC NHẬN ÁP DỤNG */}
          {section === 'theme' && (
            previewTheme ? (
              // === GIAO DIỆN XEM TRƯỚC CHỦ ĐỀ ===
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setPreviewThemeId(null)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-xl"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Chọn chủ đề khác</span>
                  </button>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full">
                    <Eye className="w-3.5 h-3.5" />
                    <span>Xem trước giao diện</span>
                  </span>
                </div>

                <div>
                  <h4 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
                    <span className="text-xl">{previewTheme.emoji}</span>
                    <span>{previewTheme.name} — {previewTheme.subtitle}</span>
                  </h4>
                  <p className="text-xs text-slate-500 mt-1">{previewTheme.description}</p>
                </div>

                {/* Khung mô phỏng sống động toàn bộ ứng dụng theo chủ đề đang xem trước */}
                <div className={`rounded-2xl border-2 border-slate-300 overflow-hidden shadow-lg ${previewTheme.bgClass}`}>
                  {/* Mini Header */}
                  <div className={`px-3.5 py-2.5 border-b flex items-center justify-between gap-2 ${previewTheme.headerClass}`}>
                    <div className="flex items-center gap-2">
                      <img src="/logo.png" alt="Logo" className="w-7 h-7 rounded-lg bg-white p-0.5 border border-black/5" />
                      <div className="leading-tight">
                        <p className="font-bold text-xs text-slate-900">Nhật Ngữ Nhất Tâm</p>
                        <p className={`text-[10px] font-bold ${previewTheme.subTitleClass}`}>Cộng đồng</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className={`text-[10px] font-bold px-2 py-1 rounded-md border ${previewTheme.softBtnClass}`}>
                        Tải App
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-1 rounded-md ${previewTheme.primaryBtnClass}`}>
                        Menu
                      </span>
                    </div>
                  </div>

                  {/* Mini Content */}
                  <div className="p-3.5 space-y-2.5">
                    <div className={`rounded-xl p-3 shadow-xs ${previewTheme.bannerClass}`}>
                      <p className="text-[10px] font-bold opacity-90">Chia sẻ yêu thương - nâng tầm tri thức</p>
                      <p className="font-extrabold text-xs mt-0.5">Hoàn toàn miễn phí</p>
                    </div>

                    <div className={`rounded-xl p-3 border space-y-2 ${previewTheme.cardClass}`}>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-slate-900">Bài viết cộng đồng mẫu</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${previewTheme.accentBadgeClass}`}>
                          #Hỏi đáp
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600">
                        Giao diện toàn bộ thanh tiêu đề, nền, thẻ nội dung, nút bấm và thanh điều hướng sẽ đồng bộ theo {previewTheme.name}.
                      </p>
                      <div className="flex justify-end">
                        <span className={`text-[11px] font-bold px-3 py-1 rounded-lg ${previewTheme.primaryBtnClass}`}>
                          Đăng bài
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Mini Bottom Nav */}
                  <div className={`px-3 py-2 border-t flex items-center justify-around text-[10px] ${previewTheme.bottomNavClass}`}>
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg ${previewTheme.activeTabMobileClass}`}>
                      <Users className="w-3 h-3" /> Cộng đồng
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <Video className="w-3 h-3" /> Lớp học
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <GraduationCap className="w-3 h-3" /> Phúc lợi
                    </span>
                  </div>
                </div>

                {/* Xác nhận Áp dụng chủ đề cho toàn bộ hệ thống */}
                <div className="flex gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setPreviewThemeId(null)}
                    className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold"
                  >
                    Hủy
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectTheme(previewTheme.id);
                      setPreviewThemeId(null);
                    }}
                    className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 shadow-sm transition ${previewTheme.primaryBtnClass}`}
                  >
                    <Check className="w-4 h-4" />
                    <span>Áp dụng chủ đề</span>
                  </button>
                </div>
              </div>
            ) : (
              // === DANH SÁCH 5 CHỦ ĐỀ ===
              <div className="space-y-3">
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Chọn Chủ đề giao diện (5 chủ đề)</h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Nhấn vào một chủ đề để mở giao diện <strong>Xem trước</strong>, sau đó bấm <strong>Áp dụng</strong> cho toàn bộ hệ thống.
                  </p>
                </div>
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
                        <div
                          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${th.previewGradient} border border-black/5 flex items-center justify-center text-xl shrink-0`}
                        >
                          {th.emoji}
                        </div>
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-center justify-between gap-1">
                            <span className="font-bold text-xs sm:text-sm text-slate-900">{th.name}</span>
                            {active ? (
                              <span className="inline-flex items-center gap-0.5 text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-900 text-white">
                                <Check className="w-3 h-3" />
                                Đang dùng
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-indigo-600">
                                <Eye className="w-3 h-3" />
                                Xem trước
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-600 leading-snug">{th.subtitle}</p>
                          <div className="flex items-center gap-1 pt-0.5">
                            {th.swatches.map((hex, i) => (
                              <span
                                key={i}
                                className="w-3.5 h-3.5 rounded-full border border-black/10"
                                style={{ backgroundColor: hex }}
                              />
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

          {/* 2. TÙY CHỈNH KÍCH CỠ CHỮ VIẾT & VĂN BẢN */}
          {section === 'font' && (
            <div className="space-y-4">
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Tùy chỉnh kích cỡ chữ viết & văn bản</h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Điều chỉnh kích cỡ hiển thị chữ trên toàn hệ thống cho dễ đọc Kanji và văn bản dài.
                </p>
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
                        active
                          ? 'border-slate-900 bg-slate-50'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <p className="font-bold text-xs text-slate-900">{opt.label}</p>
                      <p className="text-[11px] text-rose-600 font-semibold mt-0.5">{opt.px}px</p>
                      <p className="text-[10px] text-slate-500 mt-1">{opt.desc}</p>
                    </button>
                  );
                })}
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                  <span>Thanh trượt tinh chỉnh (13px – 22px)</span>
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
                  <p className="text-xs text-slate-400 mb-1">Xem trước văn bản:</p>
                  <p className="text-sm text-slate-800 leading-relaxed">
                    Thiện Nguyện Nhật Ngữ Nhất Tâm — 思いやりを大切に、毎日少しずつ日本語を勉強しましょう。
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* 3. THÔNG BÁO (Thông báo màn hình iPhone & Android + Công tắc Tắt thông báo) */}
          {section === 'notifications' && (
            <div className="space-y-3.5">
              {/* Bật thông báo trên màn hình iPhone & Android */}
              <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-sm text-slate-900">
                      Thông báo trên màn hình điện thoại (iPhone & Android)
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                      {osNotiStatus.permission === 'granted'
                        ? 'Đã bật thành công! Bạn sẽ nhận được thông báo "Bạn có tin mới" ngay trên màn hình điện thoại.'
                        : osNotiStatus.needsIosInstall
                          ? 'Trên iPhone: hãy thêm app ra Màn hình chính (Safari → Chia sẻ → Thêm vào MH chính), mở lại từ biểu tượng app để bật thông báo màn hình.'
                          : 'Cho phép hiển thị biểu ngữ thông báo trực tiếp trên màn hình iPhone và Android.'}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {osNotiStatus.permission !== 'granted' ? (
                    <button
                      type="button"
                      onClick={handleEnableOsNotifications}
                      className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition ${primaryBtn}`}
                    >
                      <Bell className="w-3.5 h-3.5" />
                      <span>Bật thông báo màn hình</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleTestOsNotification}
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 transition"
                    >
                      <Bell className="w-3.5 h-3.5" />
                      <span>Gửi thử thông báo màn hình</span>
                    </button>
                  )}
                  {isIosDevice() && osNotiStatus.needsIosInstall && (
                    <span className="text-[11px] font-semibold px-2.5 py-1.5 rounded-xl bg-amber-100 text-amber-900">
                      Yêu cầu iOS 16.4+ & mở từ Màn hình chính
                    </span>
                  )}
                </div>
              </div>

              {/* Nút tùy chọn Tắt thông báo */}
              <div className="p-4 rounded-2xl border border-slate-200 bg-white flex items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      notificationsMuted ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-700'
                    }`}
                  >
                    {notificationsMuted ? <BellOff className="w-5 h-5" /> : <Bell className="w-5 h-5" />}
                  </div>
                  <div>
                    <p className="font-bold text-sm text-slate-900">Tắt thông báo</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {notificationsMuted
                        ? 'Đang tắt thông báo từ bạn bè và bình luận.'
                        : 'Đang bật nhận thông báo từ bạn bè và bình luận.'}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={notificationsMuted}
                  onClick={onToggleNotificationsMuted}
                  className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition ${
                    notificationsMuted ? 'bg-rose-600' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
                      notificationsMuted ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 flex items-start gap-2 leading-relaxed">
                <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  Thông báo quan trọng từ <strong>Admin, Phó Super Admin và Super Admin</strong> luôn được gửi tới tất cả thành viên.
                </span>
              </div>
            </div>
          )}

          {/* 4. LỊCH SỬ ĐĂNG BÀI */}
          {section === 'history' && (
            <div className="space-y-3">
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Lịch sử đăng bài của bạn ({myPosts.length})</h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Xem lại toàn bộ bài viết đã đăng, chỉnh sửa nội dung hoặc xóa trực tiếp khỏi hệ thống.
                </p>
              </div>

              {myPosts.length === 0 ? (
                <div className="p-8 rounded-2xl border border-slate-200 bg-slate-50 text-center text-xs text-slate-500">
                  Bạn chưa có bài đăng nào trên hệ thống.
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
                              <span className="text-xs font-bold text-indigo-700">Đang chỉnh sửa bài đăng</span>
                              <select
                                value={editTag}
                                onChange={(e) => setEditTag(e.target.value)}
                                className="text-xs bg-slate-100 rounded-lg px-2 py-1 text-slate-700"
                              >
                                <option value="Hỏi đáp">Hỏi đáp</option>
                                <option value="Thông báo">Thông báo</option>
                                <option value="Mẹo JLPT">Mẹo JLPT</option>
                                <option value="社会福祉士">社会福祉士</option>
                                <option value="介護福祉士">介護福祉士</option>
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
                                Hủy
                              </button>
                              <button
                                type="submit"
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold ${primaryBtn}`}
                              >
                                Lưu thay đổi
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
                                <span className="text-slate-400">{post.time || 'Vừa xong'}</span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => startEdit(post)}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 text-xs font-semibold"
                                >
                                  <Edit3 className="w-3 h-3" />
                                  <span>Sửa</span>
                                </button>
                                {confirmDeleteId === post.id ? (
                                  <div className="inline-flex items-center gap-1 bg-rose-50 border border-rose-200 rounded-lg px-2 py-1 text-xs">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        onDeletePost(post.id);
                                        setConfirmDeleteId(null);
                                      }}
                                      className="font-bold text-rose-700"
                                    >
                                      Xóa
                                    </button>
                                    <span className="text-slate-300">|</span>
                                    <button
                                      type="button"
                                      onClick={() => setConfirmDeleteId(null)}
                                      className="text-slate-500"
                                    >
                                      Hủy
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteId(post.id)}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100 text-xs font-semibold"
                                  >
                                    <Trash2 className="w-3 h-3" />
                                    <span>Xóa</span>
                                  </button>
                                )}
                              </div>
                            </div>
                            <p className="text-xs sm:text-sm text-slate-800 whitespace-pre-line leading-relaxed">
                              {post.content}
                            </p>
                            {Array.isArray(post.images) && post.images.length > 0 && (
                              <div className="grid grid-cols-2 gap-2 pt-1">
                                {post.images.map((src, idx) => (
                                  <img
                                    key={idx}
                                    src={src}
                                    alt={`Ảnh đính kèm ${idx + 1}`}
                                    className="w-full h-24 object-cover rounded-xl border border-slate-200"
                                  />
                                ))}
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* 5. CẬP NHẬT PHIÊN BẢN MỚI */}
          {section === 'update' && (
            <div className="space-y-4">
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Cập nhật phiên bản mới</h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Kiểm tra và áp dụng bản nâng cấp mới nhất ngay bên trong ứng dụng mà không cần tải lại app.
                </p>
              </div>

              <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="font-bold text-sm text-slate-900">
                    Nhật Ngữ Nhất Tâm — Phiên bản v{APP_VERSION}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {hasUpdateAvailable
                      ? 'Đã phát hiện phiên bản nâng cấp mới sẵn sàng cài đặt!'
                      : 'Hệ thống sẽ tự động hỏi khi có phiên bản mới trên máy chủ.'}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={checkingUpdate}
                  onClick={onCheckUpdate}
                  className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs font-bold transition"
                >
                  <RefreshCw className={`w-4 h-4 ${checkingUpdate ? 'animate-spin' : ''}`} />
                  <span>{checkingUpdate ? 'Đang kiểm tra...' : 'Kiểm tra & Cập nhật ngay'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
