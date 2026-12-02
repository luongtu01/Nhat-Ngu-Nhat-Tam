import React, { useState, useMemo } from 'react';
import {
  Settings, X, Palette, Type, Bell, BellOff, History,
  RefreshCw, Check, Edit3, Trash2, ShieldAlert
} from 'lucide-react';
import { APP_VERSION } from '../lib/constants';
import { APP_THEMES, FONT_SIZE_OPTIONS } from '../lib/themes';

export function SettingsModal({
  initialSection = 'theme',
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
  onClose
}) {
  const [section, setSection] = useState(initialSection);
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
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[88vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="px-4 py-3.5 bg-slate-900 text-white flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Settings className="w-4 h-4 text-amber-300" />
            <h3 className="font-bold text-sm sm:text-base">Cài Đặt Ứng Dụng</h3>
          </div>
          <button onClick={onClose} className="p-1 text-slate-300 hover:text-white rounded-lg">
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
                onClick={() => setSection(btn.id)}
                className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition ${
                  active
                    ? 'bg-rose-600 text-white shadow-xs'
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
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {/* 1. TÙY CHỌN CHỦ ĐỀ (5 BACKGROUND) */}
          {section === 'theme' && (
            <div className="space-y-3">
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Tùy chọn Chủ đề Background (5 giao diện)</h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Lựa chọn này được lưu riêng cho tài khoản của bạn trên thiết bị này. Mặc định hệ thống là Chủ đề 5.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {APP_THEMES.map((th) => {
                  const active = themeId === th.id;
                  return (
                    <button
                      key={th.id}
                      type="button"
                      onClick={() => onSelectTheme(th.id)}
                      className={`p-3 rounded-2xl border-2 text-left transition flex items-start gap-3 ${
                        active
                          ? 'border-rose-600 bg-rose-50/40 shadow-sm'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${th.previewGradient} border border-black/5 flex items-center justify-center text-xl shrink-0`}
                      >
                        {th.emoji}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-bold text-xs sm:text-sm text-slate-900">{th.name}</span>
                          {active && (
                            <span className="inline-flex items-center gap-0.5 text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-600 text-white">
                              <Check className="w-3 h-3" />
                              Đang dùng
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-600 mt-0.5 leading-snug">{th.subtitle}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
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
                          ? 'border-rose-600 bg-rose-50/50'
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

          {/* 3. CHỨC NĂNG THÔNG BÁO */}
          {section === 'notifications' && (
            <div className="space-y-4">
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Chức năng Thông báo ("Bạn có tin mới")</h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Quản lý nhận thông báo từ bạn bè (tin nhắn mới, bài đăng mới, bình luận) và thông báo hệ thống.
                </p>
              </div>

              <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50 flex items-center justify-between gap-4">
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
                        ? 'Đang TẮT thông báo từ bạn bè và bình luận.'
                        : 'Đang BẬT nhận thông báo khi bạn bè nhắn tin, đăng bài hoặc bình luận bài của bạn.'}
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

              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 flex items-start gap-2.5 leading-relaxed">
                <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Lưu ý quan trọng:</strong> Các thông báo hệ thống từ <strong>Admin, Phó Super Admin và Super Admin</strong> sẽ luôn được phát đến tất cả tài khoản người dùng <strong>ngay cả khi bạn đã bật nút "Tắt thông báo"</strong>.
                </span>
              </div>
            </div>
          )}

          {/* 4. LỊCH SỬ ĐĂNG BÀI (XEM, CHỈNH SỬA HOẶC XÓA) */}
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
                                className="px-3.5 py-1.5 rounded-xl bg-rose-600 text-white text-xs font-bold"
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
