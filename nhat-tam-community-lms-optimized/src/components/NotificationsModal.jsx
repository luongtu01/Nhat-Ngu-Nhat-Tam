import React from 'react';
import {
  Bell, BellOff, X, CheckCheck, Shield, MessageSquare,
  FileText, Users, ArrowRight
} from 'lucide-react';

export function NotificationsModal({
  notifications,
  notificationsMuted,
  onMarkAllRead,
  onClickNotification,
  onOpenSettings,
  onClose
}) {
  const unreadCount = notifications.filter((n) => !n.read).length;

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
      <div className="bg-white rounded-2xl max-w-lg w-full max-h-[84vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        <div className="px-4 py-3.5 bg-slate-900 text-white flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-amber-300" />
            <div>
              <h3 className="font-bold text-sm">Check Nhanh Thông Báo Mới</h3>
              <p className="text-[11px] text-slate-300">
                {unreadCount > 0 ? `Bạn có tin mới (${unreadCount} chưa đọc)` : 'Không có thông báo chưa đọc'}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-slate-300 hover:text-white rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 text-slate-600">
            {notificationsMuted ? (
              <>
                <BellOff className="w-3.5 h-3.5 text-rose-500" />
                <span>Đã tắt thông báo thường (Thông báo Admin vẫn bật)</span>
              </>
            ) : (
              <>
                <Bell className="w-3.5 h-3.5 text-emerald-600" />
                <span>Đang bật tất cả thông báo</span>
              </>
            )}
          </span>
          <div className="flex items-center gap-2 shrink-0">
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
          {notifications.length === 0 ? (
            <div className="py-12 text-center text-xs text-slate-400">
              Chưa có thông báo nào. Khi Admin phát thông báo hoặc bạn bè có hoạt động mới, hệ thống sẽ báo tại đây.
            </div>
          ) : (
            notifications.map((n) => {
              const Icon = getIcon(n);
              return (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => onClickNotification(n)}
                  className={`w-full text-left p-3 rounded-xl border transition flex items-start gap-3 ${
                    n.isAdminBroadcast
                      ? !n.read
                        ? 'bg-rose-50/80 border-rose-300'
                        : 'bg-rose-50/30 border-rose-100'
                      : !n.read
                        ? 'bg-indigo-50/60 border-indigo-200'
                        : 'bg-white border-slate-200 hover:bg-slate-50'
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
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-xs text-slate-900 flex items-center gap-1.5">
                        <span>{n.headline || 'Bạn có tin mới'}</span>
                        {n.isAdminBroadcast && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-rose-600 text-white font-bold">
                            Hệ thống
                          </span>
                        )}
                      </span>
                      {!n.read && <span className="w-2 h-2 rounded-full bg-rose-600 shrink-0" />}
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed">{n.detail}</p>
                    <div className="flex items-center justify-between text-[10px] text-slate-400 pt-0.5">
                      <span>{new Date(n.createdAt).toLocaleString('vi-VN')}</span>
                      <span className="inline-flex items-center gap-0.5 text-indigo-600 font-semibold">
                        <span>Mở xem</span>
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
