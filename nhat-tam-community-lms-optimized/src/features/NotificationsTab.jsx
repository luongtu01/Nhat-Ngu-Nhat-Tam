import React, { useState, useMemo } from 'react';
import {
  Bell, ArrowLeft, CheckCheck, Shield, MessageSquare, Users,
  FileText, Clock, ExternalLink, Video
} from 'lucide-react';

export function NotificationsTab({
  t,
  activeTheme,
  notifications,
  highlightedId,
  onMarkOneRead,
  onMarkAllRead,
  onJumpToSource,
  onBack
}) {
  const [filter, setFilter] = useState('all'); // 'all' | 'unread' | 'admin' | 'friends'

  const filtered = useMemo(() => {
    return notifications.filter((n) => {
      if (filter === 'unread') return !n.read;
      if (filter === 'admin') return Boolean(n.isAdminBroadcast);
      if (filter === 'friends') return !n.isAdminBroadcast;
      return true;
    });
  }, [notifications, filter]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const getTypeMeta = (n) => {
    if (n.isAdminBroadcast) {
      return { label: 'Thông báo từ Quản trị viên', icon: Shield, badgeClass: 'bg-rose-100 text-rose-800', iconBg: 'bg-rose-600 text-white' };
    }
    if (n.type === 'friend_chat') {
      return { label: 'Tin nhắn từ Bạn bè', icon: MessageSquare, badgeClass: 'bg-indigo-100 text-indigo-800', iconBg: 'bg-indigo-600 text-white' };
    }
    if (n.type === 'friend_post') {
      return { label: 'Bài viết mới từ Bạn bè', icon: Users, badgeClass: 'bg-emerald-100 text-emerald-800', iconBg: 'bg-emerald-600 text-white' };
    }
    if (n.type === 'classroom_access_request' || n.type === 'classroom_access_result') {
      return { label: 'Yêu cầu quyền phòng học', icon: Video, badgeClass: 'bg-indigo-100 text-indigo-800', iconBg: 'bg-indigo-600 text-white' };
    }
    if (n.type === 'group_invite' || n.type === 'group_request') {
      return { label: 'Thông báo Nhóm học tập', icon: Users, badgeClass: 'bg-purple-100 text-purple-800', iconBg: 'bg-purple-600 text-white' };
    }
    return { label: 'Bình luận bài viết của bạn', icon: FileText, badgeClass: 'bg-amber-100 text-amber-800', iconBg: 'bg-amber-500 text-white' };
  };

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {/* Header giao diện tất cả thông báo */}
      <div className={`rounded-2xl p-4 sm:p-5 shadow-md space-y-3 ${activeTheme?.bannerClass || 'bg-slate-900 text-white'}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-bold bg-white/15 hover:bg-white/25 px-3 py-1.5 rounded-xl transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.common.back}</span>
          </button>

          {unreadCount > 0 && (
            <button
              type="button"
              onClick={onMarkAllRead}
              className="inline-flex items-center gap-1.5 text-xs font-bold bg-white text-slate-900 hover:bg-slate-100 px-3 py-1.5 rounded-xl shadow-xs transition"
            >
              <CheckCheck className="w-3.5 h-3.5" />
              <span>{t.notifications.markAllRead} ({unreadCount})</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
            <Bell className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-extrabold text-base sm:text-lg">{t.notifications.fullTitle}</h2>
            <p className="text-xs opacity-90">
              Tổng cộng {notifications.length} thông báo • {unreadCount} chưa đọc
            </p>
          </div>
        </div>
      </div>

      {/* Bộ lọc */}
      <div className={`rounded-2xl p-2 border shadow-xs flex items-center gap-1.5 overflow-x-auto ${activeTheme?.cardClass || 'bg-white border-slate-200'}`}>
        {[
          { id: 'all', label: `${t.notifications.filterAll} (${notifications.length})` },
          { id: 'unread', label: `${t.notifications.filterUnread} (${unreadCount})` },
          { id: 'admin', label: t.notifications.filterAdmin },
          { id: 'friends', label: t.notifications.filterFriends }
        ].map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`shrink-0 px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                active
                  ? activeTheme?.primaryBtnClass || 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Danh sách chi tiết từng thông báo */}
      {filtered.length === 0 ? (
        <div className={`rounded-2xl p-10 border text-center space-y-1.5 ${activeTheme?.cardClass || 'bg-white border-slate-200'}`}>
          <Bell className="w-8 h-8 text-slate-300 mx-auto" />
          <p className="font-bold text-sm text-slate-700">Không có thông báo nào trong mục này</p>
          <p className="text-xs text-slate-500">
            Khi có thông báo mới từ Quản trị viên hoặc Bạn bè, nội dung chi tiết sẽ hiển thị đầy đủ tại đây.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((n) => {
            const meta = getTypeMeta(n);
            const Icon = meta.icon;
            const isHighlighted = highlightedId && highlightedId === n.id;

            return (
              <article
                key={n.id}
                onClick={() => { if (!n.read) onMarkOneRead(n.id); }}
                className={`rounded-2xl p-4 sm:p-5 border shadow-xs space-y-3 transition ${
                  isHighlighted
                    ? 'bg-amber-50/80 border-amber-400 ring-2 ring-amber-300'
                    : !n.read
                      ? 'bg-white border-indigo-300 ring-1 ring-indigo-100'
                      : activeTheme?.cardClass || 'bg-white border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${meta.iconBg}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-extrabold text-sm text-slate-900">
                          {!n.headline || n.headline === 'Bạn có tin mới' ? t.notifications.newHeadline : n.headline}
                        </span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${meta.badgeClass}`}>
                          {meta.label}
                        </span>
                        {!n.read && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-600 text-white">
                            Mới
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{new Date(n.createdAt).toLocaleString('vi-VN')}</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Nội dung chi tiết đầy đủ */}
                <div className="p-3.5 rounded-xl bg-slate-50/90 border border-slate-200/80 text-xs sm:text-sm text-slate-800 whitespace-pre-line leading-relaxed">
                  {n.detail}
                </div>

                <div className="flex items-center justify-between gap-2 pt-1">
                  {!n.read ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onMarkOneRead(n.id);
                      }}
                      className="text-xs font-semibold text-indigo-600 hover:underline"
                    >
                      {t.notifications.markRead}
                    </button>
                  ) : (
                    <span className="text-[11px] text-slate-400">{t.notifications.readDone}</span>
                  )}

                  {(!n.isAdminBroadcast || Boolean(n.relatedPostId)) && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onJumpToSource(n);
                      }}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition ${activeTheme?.softBtnClass || 'bg-slate-100 text-slate-800 hover:bg-slate-200'}`}
                    >
                      <span>{n.type === 'friend_chat' ? t.notifications.goToChat : (n.type === 'classroom_access_request' || n.type === 'classroom_access_result' ? (t.tabs?.classes || 'Lớp học') : t.notifications.goToCommunity)}</span>
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
