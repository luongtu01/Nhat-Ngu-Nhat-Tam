import React from 'react';
import {
  Bell, BellOff, X, CheckCheck, Shield, MessageSquare,
  FileText, Users, ArrowRight
} from 'lucide-react';

export function NotificationsModal({
  activeTheme,
  notifications,
  notificationsMuted,
  onMarkAllRead,
  onOpenFullNotifications,
  onOpenSettings,
  onClose
}) {
  const unreadCount = notifications.filter((n) => !n.read).length;
  const recentList = notifications.slice(0, 6);
  const primaryBtn = activeTheme?.primaryBtnClass || 'bg-rose-600 hover:bg-rose-700 text-white';

  const getIcon = (n) => {
    if (n.isAdminBroadcast) return Shield;
    if (n.type === 'friend_chat') return MessageSquare;
    if (n.type === 'friend_post') return Users;
    return FileText;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4"
    >
      <div className="bg-white rounded-2xl max-w-lg w-full max-h-[84dvh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        <div className={`px-4 py-3.5 flex items-center justify-between gap-2 ${activeTheme?.adminHeaderClass || 'bg-slate-900 text-white'}`}>
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-amber-300" />
            <div>
              <h3 className="font-bold text-sm">Check Nhanh Thông Báo Mới</h3>
              <p className="text-[11px] opacity-85">
                {unreadCount > 0 ? `Bạn có tin mới (${unreadCount} chưa đọc)` : 'Không có thông báo chưa đọc'}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 opacity-80 hover:opacity-100 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 text-slate-600">
            {notificationsMuted ? (
              <>
                <BellOff className="w-3.5 h-3.5 text-rose-500" />
                <span>Đã tắt thông báo bạn bè</span>
              </>
            ) : (
              <>
                <Bell className="w-3.5 h-3.5 text-emerald-600" />
                <span>Đang bật thông báo</span>
              </>
            )}
          </span>
          <div className="flex items-center gap-2.5 shrink-0">
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={onMarkAllRead}
                className="inline-flex items-center gap-1 text-indigo-600 hover:underline font-bold"
              >
                <CheckCheck className="w-3.5 h-3.5" />
                <span>Đọc hết</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenSettings('notifications');
              }}
              className="text-slate-500 hover:text-slate-900 font-semibold"
            >
              Cài đặt
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3.5 space-y-2">
          {recentList.length === 0 ? (
            <div className="py-10 text-center text-xs text-slate-400">
              Chưa có thông báo nào.
            </div>
          ) : (
            recentList.map((n) => {
              const Icon = getIcon(n);
              return (
                <div
                  key={n.id}
                  className={`p-3 rounded-xl border transition flex items-start gap-3 ${
                    n.isAdminBroadcast
                      ? !n.read
                        ? 'bg-rose-50/80 border-rose-300'
                        : 'bg-rose-50/30 border-rose-100'
                      : !n.read
                        ? 'bg-indigo-50/60 border-indigo-200'
                        : 'bg-white border-slate-200'
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      n.isAdminBroadcast
                        ? 'bg-rose-600 text-white'
                        : 'bg-indigo-100 text-indigo-700'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-xs text-slate-900 flex items-center gap-1.5">
                        <span>{n.headline || 'Bạn có tin mới'}</span>
                        {n.isAdminBroadcast && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-rose-600 text-white font-bold">
                            Admin
                          </span>
                        )}
                      </span>
                      {!n.read && <span className="w-2 h-2 rounded-full bg-rose-600 shrink-0" />}
                    </div>
                    <p className="text-xs text-slate-700 line-clamp-2 leading-relaxed">{n.detail}</p>
                    <div className="flex items-center justify-between text-[10px] text-slate-400 pt-0.5">
                      <span>{new Date(n.createdAt).toLocaleString('vi-VN')}</span>
                      <button
                        type="button"
                        onClick={() => onOpenFullNotifications(n.id)}
                        className="inline-flex items-center gap-1 text-xs text-indigo-600 hover:text-indigo-800 font-bold"
                      >
                        <span>Mở xem</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Nút Mở xem tất cả thông báo ở giao diện chi tiết mới */}
        <div className="p-3 bg-slate-50 border-t border-slate-200 pb-safe">
          <button
            type="button"
            onClick={() => onOpenFullNotifications(null)}
            className={`w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition ${primaryBtn}`}
          >
            <span>Mở xem tất cả thông báo ({notifications.length})</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
