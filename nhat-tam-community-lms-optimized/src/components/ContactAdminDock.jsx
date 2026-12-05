import React, { useState, useMemo, useRef, useEffect } from 'react';
import { X, Send, CheckCircle2, Clock, User, Trash2 } from 'lucide-react';
import { SYSTEM_ROLES, isAnyAdminRole } from '../lib/constants';
import { SponsorAdsModal } from './SponsorAdsModal';

export function ContactAdminDock({
  t,
  currentUser,
  users = [],
  open,
  onToggleOpen,
  onClose,
  supportRequests = [],
  onSendSupportRequest,
  onResolveSupportRequest,
  onDeleteSupportRequest,
  onViewProfile
}) {
  const textareaRef = useRef(null);
  const [content, setContent] = useState('');
  const [sending, setSending] = useState(false);
  const [replyDrafts, setReplyDrafts] = useState({});
  const [showAdsModal, setShowAdsModal] = useState(false);
  const [pendingDeleteSupport, setPendingDeleteSupport] = useState(null);
  const [deletingSupport, setDeletingSupport] = useState(false);

  const isAdmin = isAnyAdminRole(currentUser?.systemRole);
  // Vai trò từ Admin trở lên (Admin, Phó Super Admin, Super Admin) có quyền xoá nội dung đã hỗ trợ xong
  const canDeleteResolvedSupport =
    currentUser?.systemRole === SYSTEM_ROLES.ADMIN ||
    currentUser?.systemRole === SYSTEM_ROLES.DEPUTY_SUPER_ADMIN ||
    currentUser?.systemRole === SYSTEM_ROLES.SUPER_ADMIN;

  // Chỉ đóng bằng phím Escape, nút X hoặc bấm lại nút ☎️ — không tự đóng khi chạm vào ô nhập trên điện thoại
  useEffect(() => {
    if (!open) return undefined;
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        if (pendingDeleteSupport) {
          setPendingDeleteSupport(null);
        } else {
          onClose();
        }
      }
    };
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open, onClose, pendingDeleteSupport]);

  const unresolvedCount = useMemo(
    () => (supportRequests || []).filter((r) => r && r.status !== 'resolved').length,
    [supportRequests]
  );

  const visibleRequests = useMemo(() => {
    const list = Array.isArray(supportRequests) ? [...supportRequests] : [];
    const filtered = isAdmin
      ? list
      : list.filter(
          (r) =>
            r.userId === currentUser?.id ||
            (r.username && r.username === currentUser?.username)
        );
    return filtered.sort((a, b) => {
      const aResolved = a.status === 'resolved' ? 1 : 0;
      const bResolved = b.status === 'resolved' ? 1 : 0;
      if (aResolved !== bResolved) return aResolved - bResolved;
      return (b.ts || 0) - (a.ts || 0);
    });
  }, [supportRequests, isAdmin, currentUser]);

  const sd = t.supportDock || {
    buttonTitle: 'Liên hệ Admin',
    title: 'Liên hệ Admin',
    adminSubtitlePending: 'yêu cầu đang chờ hỗ trợ',
    adminSubtitleClear: 'Tất cả yêu cầu đã được hỗ trợ',
    userSubtitle: 'Gửi nội dung cần Admin hỗ trợ trực tiếp',
    inputLabel: 'Nội dung cần hỗ trợ',
    inputPlaceholder: 'Nhập nội dung cần hỗ trợ...',
    sendBtn: 'Gửi yêu cầu hỗ trợ',
    sendingBtn: 'Đang gửi...',
    listHeadingAdmin: 'Danh sách yêu cầu hỗ trợ từ thành viên',
    listHeadingUser: 'Yêu cầu hỗ trợ của bạn',
    emptyAdmin: 'Hiện chưa có yêu cầu hỗ trợ nào.',
    emptyUser: 'Bạn chưa gửi yêu cầu hỗ trợ nào.',
    statusPending: 'Cần hỗ trợ',
    statusResolved: 'Đã hỗ trợ',
    markResolvedBtn: 'Đã hỗ trợ',
    replyPlaceholder: 'Ghi chú phản hồi cho user (tùy chọn)...',
    deleteBtn: 'Xoá nội dung đã hỗ trợ',
    deleteConfirmTitle: 'Xác nhận xoá nội dung đã hỗ trợ',
    deleteConfirmDesc:
      'Bạn có chắc chắn muốn xoá nội dung đã hỗ trợ này khỏi hệ thống để làm mới mục Liên hệ Admin không?',
    deleteConfirmBtn: 'Xác nhận xoá'
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = content.trim();
    if (!trimmed || sending) return;
    setSending(true);
    try {
      if (onSendSupportRequest) {
        await onSendSupportRequest(trimmed);
      }
      setContent('');
    } finally {
      setSending(false);
    }
  };

  const handleConfirmDeleteSupport = async () => {
    if (!pendingDeleteSupport || !onDeleteSupportRequest || deletingSupport) return;
    setDeletingSupport(true);
    try {
      await onDeleteSupportRequest(pendingDeleteSupport.id);
      setPendingDeleteSupport(null);
    } finally {
      setDeletingSupport(false);
    }
  };

  const shouldShakeForAdmin = isAdmin && unresolvedCount > 0;

  return (
    <>
      <div className="fixed left-2.5 sm:left-4 md:left-6 bottom-[calc(4.45rem+env(safe-area-inset-bottom,0px))] md:bottom-6 z-40 flex flex-col items-start">
        {/* GIAO DIỆN THẢ NỔI LÊN KHI NHẤN NÚT ☎️ */}
        {open && (
          <div
            role="dialog"
            aria-modal="false"
            aria-label={sd.title}
            onMouseDown={(e) => e.stopPropagation()}
            onTouchStart={(e) => e.stopPropagation()}
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => e.stopPropagation()}
            className="nt-fly-up-left mb-2.5 w-[325px] sm:w-[375px] max-w-[calc(100vw-20px)] max-h-[65dvh] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden"
          >
            {/* Header gọn đẹp, dễ đọc */}
            <div className="px-3.5 py-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-base leading-none shrink-0" aria-hidden="true">☎️</span>
                <div className="min-w-0">
                  <h3 className="font-extrabold text-sm truncate">{sd.title}</h3>
                  <p className="text-[11px] text-amber-100 truncate">
                    {isAdmin
                      ? unresolvedCount > 0
                        ? `${unresolvedCount} ${sd.adminSubtitlePending}`
                        : sd.adminSubtitleClear
                      : sd.userSubtitle}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.common.close}
                className="p-1 rounded-lg hover:bg-white/15 text-white/90 shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Ô nhập "Nội dung cần hỗ trợ" + nút Gửi */}
            <form
              onSubmit={handleSubmit}
              className="p-3 bg-amber-50/60 border-b border-slate-200 space-y-2 shrink-0"
            >
              <label
                htmlFor="nt-support-content-input"
                className="block text-xs font-extrabold text-slate-800"
              >
                {sd.inputLabel}
              </label>
              <textarea
                id="nt-support-content-input"
                ref={textareaRef}
                rows={2}
                required
                maxLength={1500}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                onMouseDown={(e) => e.stopPropagation()}
                onTouchStart={(e) => e.stopPropagation()}
                onClick={(e) => e.stopPropagation()}
                placeholder={sd.inputPlaceholder}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
              />
              <button
                type="submit"
                disabled={sending || !content.trim()}
                className="w-full py-2 px-3.5 rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-45 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 shadow-2xs transition"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{sending ? sd.sendingBtn : sd.sendBtn}</span>
              </button>
            </form>

            {/* Danh sách hiển thị Tên user + ID + Nội dung cần hỗ trợ */}
            <div className="flex-1 overflow-y-auto p-3 space-y-2.5 bg-slate-50/70">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 px-0.5">
                {isAdmin ? sd.listHeadingAdmin : sd.listHeadingUser} ({visibleRequests.length})
              </p>

              {visibleRequests.length === 0 ? (
                <div className="py-8 text-center text-xs text-slate-500">
                  {isAdmin ? sd.emptyAdmin : sd.emptyUser}
                </div>
              ) : (
                visibleRequests.map((item) => {
                  const isResolved = item.status === 'resolved';
                  const targetUserObj = users.find(
                    (u) =>
                      (item.userId && u.id === item.userId) ||
                      (item.username && u.username === item.username)
                  );

                  return (
                    <div
                      key={item.id}
                      className={`p-3 rounded-xl border space-y-2 transition ${
                        isResolved
                          ? 'bg-white border-slate-200'
                          : 'bg-amber-50/80 border-amber-300 shadow-2xs'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <User className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                            {targetUserObj && onViewProfile ? (
                              <button
                                type="button"
                                onClick={() => {
                                  onClose();
                                  onViewProfile(targetUserObj);
                                }}
                                className="font-extrabold text-xs sm:text-sm text-slate-900 hover:text-rose-600 hover:underline truncate text-left"
                              >
                                {item.userName}
                              </button>
                            ) : (
                              <span className="font-extrabold text-xs sm:text-sm text-slate-900 truncate">
                                {item.userName}
                              </span>
                            )}
                            <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-slate-900 text-white">
                              ID: @{item.username}
                            </span>
                          </div>
                          <p className="text-[10px] text-slate-500 mt-0.5 inline-flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            <span>{new Date(item.createdAt).toLocaleString('vi-VN')}</span>
                          </p>
                        </div>

                        <span
                          className={`shrink-0 text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                            isResolved
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-rose-600 text-white'
                          }`}
                        >
                          {isResolved ? `✓ ${sd.statusResolved}` : sd.statusPending}
                        </span>
                      </div>

                      <p className="text-[13px] sm:text-sm text-slate-900 leading-relaxed whitespace-pre-line break-words bg-white/90 p-2.5 rounded-lg border border-slate-200/80">
                        {item.content}
                      </p>

                      {item.adminReply && (
                        <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 space-y-0.5">
                          <p className="font-bold text-emerald-800">
                            ✓ Phản hồi từ {item.resolvedBy || 'Admin'}:
                          </p>
                          <p className="whitespace-pre-line break-words">{item.adminReply}</p>
                        </div>
                      )}

                      {/* Nút "Đã hỗ trợ" khi yêu cầu đang chờ hỗ trợ */}
                      {isAdmin && !isResolved && (
                        <div className="pt-1 space-y-1.5">
                          <input
                            type="text"
                            value={replyDrafts[item.id] || ''}
                            onChange={(e) =>
                              setReplyDrafts((prev) => ({ ...prev, [item.id]: e.target.value }))
                            }
                            placeholder={sd.replyPlaceholder}
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const note = (replyDrafts[item.id] || '').trim();
                              if (onResolveSupportRequest) {
                                onResolveSupportRequest(item.id, note);
                              }
                              setReplyDrafts((prev) => {
                                const next = { ...prev };
                                delete next[item.id];
                                return next;
                              });
                            }}
                            className="w-full py-1.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1 transition"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>{sd.markResolvedBtn}</span>
                          </button>
                        </div>
                      )}

                      {/* Nút xoá nội dung đã hỗ trợ (chỉ hiển thị cho Admin, Phó Super Admin, Super Admin sau khi đã hỗ trợ xong) */}
                      {canDeleteResolvedSupport && isResolved && (
                        <div className="pt-1 flex justify-end">
                          <button
                            type="button"
                            onClick={() => setPendingDeleteSupport(item)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-bold transition"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>{sd.deleteBtn}</span>
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* CỤM 2 NÚT NỔI GÓC DƯỚI BÊN TRÁI: ♥️ (NGAY PHÍA TRÊN ☎️) & ☎️ (LIÊN HỆ ADMIN) */}
        <div className="flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (open) onClose();
              setShowAdsModal(true);
            }}
            aria-label={t.sponsorAds?.buttonLabel || 'Xem quảng cáo ủng hộ Nhất Tâm'}
            title={t.sponsorAds?.buttonLabel || 'Xem quảng cáo ủng hộ Nhất Tâm'}
            className="relative w-10 h-10 rounded-full border backdrop-blur-xs shadow-md flex items-center justify-center active:scale-95 transition bg-rose-600/50 hover:bg-rose-600/80 border-rose-400/50"
          >
            <span className="text-base leading-none select-none" aria-hidden="true">♥️</span>
          </button>

          <button
            type="button"
            onClick={onToggleOpen}
            aria-expanded={open}
            aria-haspopup="dialog"
            aria-label={sd.buttonTitle}
            title={sd.buttonTitle}
            className={`relative w-10 h-10 rounded-full border shadow-md flex items-center justify-center active:scale-95 transition ${
              open
                ? 'opacity-100 bg-amber-600 border-amber-300 ring-4 ring-amber-300/40'
                : 'opacity-70 hover:opacity-100 bg-amber-500 border-amber-300'
            } ${shouldShakeForAdmin ? 'nt-gentle-shake' : ''}`}
          >
            <span className="text-base leading-none select-none" aria-hidden="true">☎️</span>
            {shouldShakeForAdmin && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-600 text-white text-[10px] font-extrabold flex items-center justify-center ring-2 ring-white shadow-xs">
                {unresolvedCount > 99 ? '99+' : unresolvedCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* GIAO DIỆN XÁC NHẬN TRƯỚC KHI XOÁ NỘI DUNG ĐÃ HỖ TRỢ KHỎI HỆ THỐNG */}
      {pendingDeleteSupport && canDeleteResolvedSupport && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={sd.deleteConfirmTitle}
          onMouseDown={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
          onClick={(e) => e.stopPropagation()}
          className="fixed inset-0 z-[105] bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-red-200 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-red-100 text-red-700 flex items-center justify-center shrink-0">
                  <Trash2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-red-900 text-sm sm:text-base">
                    {sd.deleteConfirmTitle}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {pendingDeleteSupport.userName} (ID: @{pendingDeleteSupport.username})
                  </p>
                </div>
              </div>
              <button
                type="button"
                disabled={deletingSupport}
                onClick={() => setPendingDeleteSupport(null)}
                aria-label={t.common.close}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-red-50/75 border border-red-200 space-y-2 text-xs sm:text-sm">
              <p className="text-red-950 font-medium leading-relaxed">
                {sd.deleteConfirmDesc}
              </p>
              <p className="text-xs text-slate-700 bg-white p-2.5 rounded-lg border border-slate-200 line-clamp-3 break-words">
                “{pendingDeleteSupport.content}”
              </p>
            </div>

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                disabled={deletingSupport}
                onClick={() => setPendingDeleteSupport(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                {t.common.cancel}
              </button>
              <button
                type="button"
                disabled={deletingSupport}
                onClick={handleConfirmDeleteSupport}
                className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 transition"
              >
                <Trash2 className="w-4 h-4" />
                <span>{sd.deleteConfirmBtn}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <SponsorAdsModal
        open={showAdsModal}
        onClose={() => setShowAdsModal(false)}
        t={t}
      />
    </>
  );
}
