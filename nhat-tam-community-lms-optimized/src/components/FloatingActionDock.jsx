import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  X, CheckCheck, Shield, Users, FileText, ExternalLink,
  MessageSquare, UserPlus, Check, ArrowLeft, Smile, Send, Maximize2, Video, RotateCcw, Trash2
} from 'lucide-react';
import { YELLOW_SMILEY_ICONS } from '../lib/constants';
import { isUserOnlineNow } from '../lib/realtimeSyncService';

const RECALL_WINDOW_MS = 48 * 60 * 60 * 1000;

function isWithin48Hours(msg) {
  if (!msg) return false;
  const ts = typeof msg.ts === 'number' ? msg.ts : new Date(msg.createdAt || 0).getTime();
  if (!ts || Number.isNaN(ts)) return false;
  return Date.now() - ts <= RECALL_WINDOW_MS;
}

export function FloatingActionDock({
  t,
  activeTheme,
  currentUser,
  users,
  openPanel,
  onChangeOpenPanel,
  notifications,
  unreadNotificationCount,
  adminBroadcasts = [],
  onMarkOneNotificationRead,
  onMarkAllNotificationsRead,
  onJumpToNotificationSource,
  onOpenFullNotificationsPage,
  friendRequests,
  chatMessages,
  unreadByPeer,
  unreadChatCount,
  activeChatPeerId,
  onSelectChatPeer,
  onMarkChatRead,
  onSendFriendRequest,
  onRespondFriendRequest,
  onRemoveFriend,
  onSendChatMessage,
  onRecallChatMessage,
  onDeleteChatMessageForMe,
  onViewProfile
}) {
  const dockRef = useRef(null);
  const chatBottomRef = useRef(null);

  const [notiFilter, setNotiFilter] = useState('all'); // 'all' | 'unread' | 'friends'
  // 4 mục trong tab 💬 Chat & Bạn bè: 'admin' | 'friends' | 'online' | 'requests'
  const [chatListTab, setChatListTab] = useState('friends');
  const [msgText, setMsgText] = useState('');
  const [showEmojiBar, setShowEmojiBar] = useState(false);
  const [pendingRecallMsg, setPendingRecallMsg] = useState(null);

  useEffect(() => {
    if (!openPanel) return undefined;
    const handleOutside = (e) => {
      if (dockRef.current && !dockRef.current.contains(e.target)) {
        onChangeOpenPanel(null);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') onChangeOpenPanel(null);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside, { passive: true });
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [openPanel, onChangeOpenPanel]);

  const activeUsers = useMemo(
    () => users.filter((u) => u.id !== currentUser.id && u.accessStatus !== 'revoked'),
    [users, currentUser.id]
  );

  const acceptedFriendIds = useMemo(() => {
    const ids = new Set();
    friendRequests.forEach((fr) => {
      if (fr.status !== 'accepted') return;
      if (fr.fromId === currentUser.id) ids.add(fr.toId);
      if (fr.toId === currentUser.id) ids.add(fr.fromId);
    });
    return ids;
  }, [friendRequests, currentUser.id]);

  const friendsList = useMemo(
    () =>
      activeUsers
        .filter((u) => acceptedFriendIds.has(u.id))
        .sort((a, b) => {
          const unreadDiff = (unreadByPeer[b.id] || 0) - (unreadByPeer[a.id] || 0);
          if (unreadDiff !== 0) return unreadDiff;
          return Number(Boolean(isUserOnlineNow(b))) - Number(Boolean(isUserOnlineNow(a)));
        }),
    [activeUsers, acceptedFriendIds, unreadByPeer]
  );

  const onlineOthers = useMemo(
    () => activeUsers.filter((u) => isUserOnlineNow(u)),
    [activeUsers]
  );

  const incomingRequests = useMemo(
    () => friendRequests.filter((fr) => fr.toId === currentUser.id && fr.status === 'pending'),
    [friendRequests, currentUser.id]
  );

  const unreadAdminCount = useMemo(
    () => adminBroadcasts.filter((n) => !n.read).length,
    [adminBroadcasts]
  );

  const totalChatDockBadge = unreadChatCount + unreadAdminCount + incomingRequests.length;

  const chatPeer = useMemo(
    () => (activeChatPeerId ? activeUsers.find((u) => u.id === activeChatPeerId) || null : null),
    [activeUsers, activeChatPeerId]
  );

  const conversation = useMemo(() => {
    if (!activeChatPeerId) return [];
    return chatMessages.filter(
      (m) =>
        (m.fromId === currentUser.id && m.toId === activeChatPeerId) ||
        (m.fromId === activeChatPeerId && m.toId === currentUser.id)
    );
  }, [chatMessages, currentUser.id, activeChatPeerId]);

  useEffect(() => {
    if (openPanel === 'chat' && activeChatPeerId) {
      if (onMarkChatRead) onMarkChatRead(activeChatPeerId);
      if (chatBottomRef.current) {
        chatBottomRef.current.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [openPanel, activeChatPeerId, conversation.length, onMarkChatRead]);

  const filteredNotifications = useMemo(() => {
    return notifications.filter((n) => {
      if (notiFilter === 'unread') return !n.read;
      if (notiFilter === 'friends') return !n.isAdminBroadcast;
      return true;
    });
  }, [notifications, notiFilter]);

  const getRelation = (otherId) => {
    if (acceptedFriendIds.has(otherId)) return 'friend';
    const sent = friendRequests.find(
      (fr) => fr.fromId === currentUser.id && fr.toId === otherId && fr.status === 'pending'
    );
    if (sent) return 'sent';
    const received = friendRequests.find(
      (fr) => fr.fromId === otherId && fr.toId === currentUser.id && fr.status === 'pending'
    );
    if (received) return { type: 'received', requestId: received.id };
    return 'none';
  };

  const getNotiIconMeta = (n) => {
    if (n.type === 'classroom_access_request' || n.type === 'classroom_access_result') return { icon: Video, cls: 'bg-indigo-600 text-white' };
    if (n.type === 'friend_post') return { icon: Users, cls: 'bg-emerald-600 text-white' };
    if (n.type === 'group_invite' || n.type === 'group_request') return { icon: Users, cls: 'bg-purple-600 text-white' };
    return { icon: FileText, cls: 'bg-amber-500 text-white' };
  };

  const handleToggleNotifications = () => {
    if (openPanel === 'notifications') {
      onChangeOpenPanel(null);
    } else {
      onChangeOpenPanel('notifications');
    }
  };

  const handleToggleChat = () => {
    if (openPanel === 'chat') {
      onChangeOpenPanel(null);
    } else {
      const unreadPeers = Object.keys(unreadByPeer || {}).filter((pid) => unreadByPeer[pid] > 0);
      if (unreadPeers.length === 1) {
        onSelectChatPeer(unreadPeers[0]);
        if (onMarkChatRead) onMarkChatRead(unreadPeers[0]);
      } else if (!activeChatPeerId) {
        onSelectChatPeer(null);
        if (incomingRequests.length > 0 && unreadChatCount === 0 && unreadAdminCount === 0) {
          setChatListTab('requests');
        } else if (unreadAdminCount > 0 && unreadChatCount === 0) {
          setChatListTab('admin');
        }
      }
      onChangeOpenPanel('chat');
    }
  };

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!chatPeer || !msgText.trim()) return;
    onSendChatMessage(chatPeer.id, msgText.trim());
    setMsgText('');
    setShowEmojiBar(false);
  };

  const handleSendSmileyQuick = (emoji) => {
    if (!chatPeer) return;
    onSendChatMessage(chatPeer.id, emoji);
    setShowEmojiBar(false);
  };

  const nt = t.notifications;
  const cd = t.chatDock;

  return (
    <div
      ref={dockRef}
      className="fixed right-2.5 sm:right-4 md:right-6 bottom-[calc(4.35rem+env(safe-area-inset-bottom,0px))] md:bottom-6 z-40 flex flex-col items-end"
    >
      {/* POPOVER THẢ BAY LÊN: 🌐 THÔNG BÁO (Từ bạn bè & Cộng đồng) */}
      {openPanel === 'notifications' && (
        <div
          role="menu"
          aria-label={nt.fullTitle}
          className="nt-fly-up mb-3 w-[330px] sm:w-[375px] max-w-[calc(100vw-20px)] max-h-[64dvh] bg-white rounded-2xl shadow-2xl border border-slate-200/95 flex flex-col overflow-hidden"
        >
          <div className={`px-3.5 py-3 flex items-center justify-between gap-2 ${activeTheme?.adminHeaderClass || 'bg-slate-900 text-white'}`}>
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-base leading-none" aria-hidden="true">🌐</span>
              <div className="min-w-0">
                <h3 className="font-bold text-sm truncate">{nt.fullTitle}</h3>
                <p className="text-[11px] opacity-85 truncate">
                  {unreadNotificationCount > 0 ? `${unreadNotificationCount} ${nt.filterUnread.toLowerCase()}` : nt.noUnread}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              {unreadNotificationCount > 0 && (
                <button
                  type="button"
                  onClick={onMarkAllNotificationsRead}
                  title={nt.markAllRead}
                  className="p-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white transition"
                >
                  <CheckCheck className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  onChangeOpenPanel(null);
                  onOpenFullNotificationsPage(null);
                }}
                title={nt.openAll}
                className="p-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white transition"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onChangeOpenPanel(null)}
                aria-label={t.common.close}
                className="p-1 rounded-lg hover:bg-white/15 text-white/85"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="px-2.5 py-2 bg-slate-50 border-b border-slate-200 flex items-center gap-1.5 text-xs font-bold">
            {[
              { id: 'all', label: `${nt.filterAll} (${notifications.length})` },
              { id: 'unread', label: `${nt.filterUnread} (${unreadNotificationCount})` },
              { id: 'friends', label: nt.filterFriends }
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setNotiFilter(item.id)}
                className={`px-2.5 py-1.5 rounded-lg transition ${
                  notiFilter === item.id
                    ? 'bg-sky-600 text-white shadow-xs'
                    : 'text-slate-700 hover:bg-slate-200/70'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-2.5 space-y-2 bg-slate-50/40">
            {filteredNotifications.length === 0 ? (
              <div className="py-10 text-center text-xs text-slate-400">
                {nt.noUnread}
              </div>
            ) : (
              filteredNotifications.map((n) => {
                const meta = getNotiIconMeta(n);
                const Icon = meta.icon;
                return (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => {
                      onMarkOneNotificationRead(n.id);
                      onChangeOpenPanel(null);
                      onJumpToNotificationSource(n);
                    }}
                    className={`w-full text-left p-3 rounded-xl border transition flex items-start gap-2.5 ${
                      !n.read
                        ? 'bg-sky-50/85 border-sky-200'
                        : 'bg-white border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${meta.cls}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="font-bold text-xs text-slate-900 truncate">
                          {!n.headline || n.headline === 'Bạn có tin mới' ? nt.newHeadline : n.headline}
                        </span>
                        {!n.read && <span className="w-2 h-2 rounded-full bg-rose-600 shrink-0" />}
                      </div>
                      <p className="text-[13px] text-slate-800 leading-relaxed whitespace-pre-line break-words">
                        {n.detail}
                      </p>
                      <div className="flex items-center justify-between text-[11px] text-slate-500 pt-0.5">
                        <span>{new Date(n.createdAt).toLocaleString()}</span>
                        <ExternalLink className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                      </div>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* POPOVER THẢ BAY LÊN: 💬 CHAT & BẠN BÈ (4 MỤC: Từ Admin | Bạn bè | Online | Lời mời) */}
      {openPanel === 'chat' && (
        <div
          role="menu"
          aria-label={cd.title}
          className="nt-fly-up mb-3 w-[345px] sm:w-[410px] max-w-[calc(100vw-20px)] h-[72dvh] max-h-[640px] bg-white rounded-2xl shadow-2xl border border-slate-200/95 flex flex-col overflow-hidden"
        >
          <div className="px-3.5 py-3 bg-gradient-to-r from-emerald-100 via-teal-50 to-green-100 border-b border-emerald-200 text-emerald-950 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              {chatPeer ? (
                <button
                  type="button"
                  onClick={() => {
                    onSelectChatPeer(null);
                    setShowEmojiBar(false);
                  }}
                  className="p-1.5 hover:bg-emerald-200/70 text-emerald-900 rounded-lg transition"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
              ) : (
                <span className="text-base leading-none" aria-hidden="true">💬</span>
              )}
              <div className="min-w-0">
                <h3 className="font-extrabold text-sm sm:text-base text-emerald-950 truncate tracking-tight">
                  {chatPeer ? chatPeer.name : cd.title}
                </h3>
                {chatPeer ? (
                  <p className="text-xs font-semibold text-emerald-800 flex items-center gap-1.5">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isUserOnlineNow(chatPeer) ? 'bg-emerald-600' : 'bg-slate-400'
                      }`}
                    />
                    <span>{isUserOnlineNow(chatPeer) ? t.common.online : t.common.offline}</span>
                  </p>
                ) : (
                  <p className="text-xs font-medium text-emerald-800">
                    {unreadChatCount > 0
                      ? `${unreadChatCount} tin nhắn chưa đọc`
                      : incomingRequests.length > 0
                        ? `${incomingRequests.length} lời mời kết bạn`
                        : unreadAdminCount > 0
                          ? `${unreadAdminCount} thông báo mới từ Admin`
                          : `${friendsList.length} bạn bè`}
                  </p>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onChangeOpenPanel(null)}
              aria-label={t.common.close}
              className="p-1.5 hover:bg-emerald-200/70 rounded-lg text-emerald-900 transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {chatPeer ? (
            <>
              <div className="flex-1 overflow-y-auto p-3.5 space-y-2.5 bg-slate-50">
                {conversation.length === 0 ? (
                  <div className="py-10 text-center text-sm text-slate-500">
                    Gửi lời chào hoặc icon 😊 để bắt đầu trò chuyện với {chatPeer.name}!
                  </div>
                ) : (
                  conversation.map((m) => {
                    const mine = m.fromId === currentUser.id;
                    return (
                      <div key={m.id} className={`flex flex-col ${mine ? 'items-end' : 'items-start'}`}>
                        <div
                          className={`max-w-[86%] px-3.5 py-2.5 rounded-2xl text-[14px] sm:text-[14.5px] leading-[1.6] tracking-[0.005em] whitespace-pre-line break-words shadow-2xs ${
                            mine
                              ? 'bg-emerald-100/95 border border-emerald-300 text-slate-900 font-medium rounded-br-sm'
                              : 'bg-white border border-slate-200/95 text-slate-900 font-normal rounded-bl-sm'
                          }`}
                        >
                          <span>{m.text}</span>
                          {mine && m.readByReceiver && (
                            <span
                              title="Đã đọc"
                              aria-label="Đã đọc"
                              className="inline-block ml-1 text-[8px] opacity-90 align-sub translate-y-[2px] leading-none select-none"
                            >
                              ✅
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 mt-0.5 px-1">
                          <span className="text-[11px] text-slate-500">
                            {new Date(m.createdAt).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                          </span>
                          {(onDeleteChatMessageForMe || (mine && onRecallChatMessage)) && (
                            <button
                              type="button"
                              onClick={() => setPendingRecallMsg(m)}
                              className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-slate-400 hover:text-rose-600 transition"
                              title={mine && isWithin48Hours(m) ? 'Thu hồi / Xoá tin nhắn' : 'Xoá tin nhắn'}
                            >
                              <Trash2 className="w-3 h-3" />
                              <span>Xoá</span>
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
                <div ref={chatBottomRef} />
              </div>

              {showEmojiBar && (
                <div className="px-2.5 py-1.5 bg-amber-50 border-t border-amber-200 flex items-center justify-around gap-1">
                  {YELLOW_SMILEY_ICONS.map((ic) => (
                    <button
                      key={ic.id}
                      type="button"
                      onClick={() => handleSendSmileyQuick(ic.emoji)}
                      title={ic.label}
                      className="w-8 h-8 rounded-lg bg-white hover:bg-amber-100 border border-amber-200 text-lg flex items-center justify-center transition hover:scale-110"
                    >
                      {ic.emoji}
                    </button>
                  ))}
                </div>
              )}

              <form onSubmit={handleSendChat} className="p-2.5 bg-white border-t border-slate-200 flex items-end gap-1.5">
                <button
                  type="button"
                  onClick={() => setShowEmojiBar((v) => !v)}
                  className={`p-2 rounded-xl border transition shrink-0 ${
                    showEmojiBar
                      ? 'bg-amber-100 border-amber-300 text-amber-700'
                      : 'bg-amber-50 border-amber-200 text-amber-600 hover:bg-amber-100'
                  }`}
                >
                  <Smile className="w-4 h-4" />
                </button>
                <textarea
                  rows={4}
                  maxLength={2000}
                  value={msgText}
                  onChange={(e) => setMsgText(e.target.value)}
                  onKeyDown={(e) => {
                    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                      e.preventDefault();
                      handleSendChat(e);
                    }
                  }}
                  placeholder={`Nhắn cho ${chatPeer.name}... (nhập tối đa 2000 ký tự)`}
                  className="flex-1 min-w-0 bg-slate-100 rounded-xl px-3 py-2 text-sm text-slate-900 placeholder:text-slate-500 leading-relaxed resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <button
                  type="submit"
                  disabled={!msgText.trim()}
                  className="p-2.5 rounded-xl bg-emerald-200 hover:bg-emerald-300 border border-emerald-300 disabled:opacity-50 text-emerald-950 font-bold shrink-0 transition"
                  title="Gửi tin nhắn"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </>
          ) : (
            <>
              <div className="grid grid-cols-4 border-b border-slate-200 bg-slate-50 text-[11px] sm:text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setChatListTab('admin')}
                  className={`py-2.5 px-1 border-b-2 transition flex items-center justify-center gap-1 ${
                    chatListTab === 'admin'
                      ? 'border-rose-600 text-rose-700 bg-white'
                      : 'border-transparent text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="truncate">{cd.fromAdmin}</span>
                  {unreadAdminCount > 0 && (
                    <span className="min-w-[16px] h-4 px-1 rounded-full bg-rose-600 text-white text-[10px] font-extrabold flex items-center justify-center">
                      {unreadAdminCount}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setChatListTab('friends')}
                  className={`py-2.5 px-1 border-b-2 transition flex items-center justify-center gap-1 ${
                    chatListTab === 'friends'
                      ? 'border-emerald-600 text-emerald-700 bg-white'
                      : 'border-transparent text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="truncate">{cd.friends}</span>
                  <span className="text-[10px] opacity-80">({friendsList.length})</span>
                </button>

                <button
                  type="button"
                  onClick={() => setChatListTab('online')}
                  className={`py-2.5 px-1 border-b-2 transition flex items-center justify-center gap-1 ${
                    chatListTab === 'online'
                      ? 'border-emerald-600 text-emerald-700 bg-white'
                      : 'border-transparent text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="truncate">{cd.online}</span>
                  <span className="text-[10px] opacity-80">({onlineOthers.length})</span>
                </button>

                <button
                  type="button"
                  onClick={() => setChatListTab('requests')}
                  className={`py-2.5 px-1 border-b-2 transition flex items-center justify-center gap-1 ${
                    chatListTab === 'requests'
                      ? 'border-indigo-600 text-indigo-700 bg-white'
                      : 'border-transparent text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="truncate">{cd.requests}</span>
                  {incomingRequests.length > 0 && (
                    <span className="min-w-[16px] h-4 px-1 rounded-full bg-indigo-600 text-white text-[10px] font-extrabold flex items-center justify-center">
                      {incomingRequests.length}
                    </span>
                  )}
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-3 space-y-2.5 bg-slate-50/60">
                {chatListTab === 'admin' && (
                  <>
                    {unreadAdminCount > 0 && (
                      <div className="flex justify-end px-1">
                        <button
                          type="button"
                          onClick={() =>
                            adminBroadcasts.forEach((item) => {
                              if (!item.read) onMarkOneNotificationRead(item.id);
                            })
                          }
                          className="text-xs font-bold text-rose-700 hover:underline shrink-0"
                        >
                          {nt.markAllRead}
                        </button>
                      </div>
                    )}

                    {adminBroadcasts.length === 0 ? (
                      <div className="py-10 text-center text-sm text-slate-500">
                        {cd.noAdminBroadcasts}
                      </div>
                    ) : (
                      adminBroadcasts.map((item) => {
                        const displayHeadline =
                          !item.headline || item.headline === 'Bạn có tin mới'
                            ? nt.newHeadline
                            : item.headline;
                        const hasLinkedPost = Boolean(item.relatedPostId);
                        return (
                          <div
                            key={item.id}
                            onClick={() => {
                              if (!item.read) onMarkOneNotificationRead(item.id);
                              if (hasLinkedPost) {
                                onChangeOpenPanel(null);
                                onJumpToNotificationSource(item);
                              }
                            }}
                            className={`p-3.5 rounded-xl border transition cursor-pointer space-y-1.5 ${
                              !item.read
                                ? 'bg-rose-50/90 border-rose-300 shadow-2xs'
                                : 'bg-white border-slate-200 hover:bg-slate-50'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-1.5 font-bold text-xs text-rose-700">
                                <Shield className="w-3.5 h-3.5 shrink-0" />
                                <span>{displayHeadline}</span>
                              </span>
                              {!item.read && (
                                <span className="w-2.5 h-2.5 rounded-full bg-rose-600 shrink-0" />
                              )}
                            </div>
                            <p className="text-[13.5px] sm:text-sm text-slate-900 leading-relaxed whitespace-pre-line break-words">
                              {item.detail}
                            </p>
                            <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 pt-0.5">
                              <span>{new Date(item.createdAt).toLocaleString('vi-VN')}</span>
                              {hasLinkedPost && (
                                <span className="inline-flex items-center gap-1 font-bold text-rose-600">
                                  <span>{cd.viewOriginalPost || 'Xem bài viết gốc'}</span>
                                  <ExternalLink className="w-3 h-3 shrink-0" />
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })
                    )}
                  </>
                )}

                {chatListTab === 'friends' && (
                  friendsList.length === 0 ? (
                    <div className="py-10 text-center space-y-2.5 text-sm text-slate-600">
                      <p>Bạn chưa kết nối bạn bè nào.</p>
                      <button
                        type="button"
                        onClick={() => setChatListTab('online')}
                        className="px-4 py-2 rounded-xl bg-emerald-100 hover:bg-emerald-200 border border-emerald-300 text-emerald-950 font-bold text-xs transition"
                      >
                        Xem người đang online
                      </button>
                    </div>
                  ) : (
                    friendsList.map((friend) => {
                      const unread = unreadByPeer[friend.id] || 0;
                      const lastMsg = [...chatMessages]
                        .reverse()
                        .find(
                          (m) =>
                            (m.fromId === currentUser.id && m.toId === friend.id) ||
                            (m.fromId === friend.id && m.toId === currentUser.id)
                        );
                      return (
                        <div
                          key={friend.id}
                          className={`p-3 rounded-xl border flex items-center justify-between gap-2.5 transition ${
                            unread > 0 ? 'bg-emerald-50/85 border-emerald-300' : 'bg-white border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              onSelectChatPeer(friend.id);
                              if (onMarkChatRead) onMarkChatRead(friend.id);
                            }}
                            className="flex items-center gap-3 min-w-0 flex-1 text-left"
                          >
                            <div className="relative shrink-0">
                              {friend.avatarUrl ? (
                                <img
                                  src={friend.avatarUrl}
                                  alt={friend.name}
                                  className="w-10 h-10 rounded-xl object-cover border border-emerald-200"
                                />
                              ) : (
                                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 font-bold text-sm flex items-center justify-center">
                                  {friend.name.slice(0, 1).toUpperCase()}
                                </div>
                              )}
                              <span
                                className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full ring-2 ring-white ${
                                  isUserOnlineNow(friend) ? 'bg-emerald-500' : 'bg-slate-300'
                                }`}
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="font-bold text-sm text-slate-900 truncate">{friend.name}</p>
                              <p className={`text-[13px] truncate ${unread > 0 ? 'font-bold text-emerald-900' : 'text-slate-600'}`}>
                                {lastMsg ? lastMsg.text : `@${friend.username}`}
                              </p>
                            </div>
                          </button>

                          <div className="flex items-center gap-1.5 shrink-0">
                            {unread > 0 && (
                              <span className="min-w-[22px] h-5 px-1.5 rounded-full bg-rose-600 text-white text-xs font-extrabold flex items-center justify-center">
                                {unread > 99 ? '99+' : unread}
                              </span>
                            )}
                            <button
                              type="button"
                              onClick={() => {
                                onSelectChatPeer(friend.id);
                                if (onMarkChatRead) onMarkChatRead(friend.id);
                              }}
                              className="p-2 rounded-xl bg-emerald-100 hover:bg-emerald-200 border border-emerald-300 text-emerald-900 transition"
                              title="Chat"
                            >
                              <MessageSquare className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )
                )}

                {chatListTab === 'online' && (
                  onlineOthers.length === 0 ? (
                    <div className="py-10 text-center text-sm text-slate-500">
                      Chưa có thành viên khác đang online.
                    </div>
                  ) : (
                    onlineOthers.map((u) => {
                      const rel = getRelation(u.id);
                      return (
                        <div
                          key={u.id}
                          className="p-3 rounded-xl border border-slate-200 bg-white flex items-center justify-between gap-2.5"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              onChangeOpenPanel(null);
                              onViewProfile(u);
                            }}
                            className="flex items-center gap-2.5 min-w-0 text-left"
                          >
                            <div className="relative shrink-0">
                              {u.avatarUrl ? (
                                <img src={u.avatarUrl} alt={u.name} className="w-9 h-9 rounded-xl object-cover border" />
                              ) : (
                                <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 font-bold text-sm flex items-center justify-center">
                                  {u.name.slice(0, 1).toUpperCase()}
                                </div>
                              )}
                              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 ring-2 ring-white" />
                            </div>
                            <div className="min-w-0">
                              <p className="font-bold text-sm text-slate-900 truncate">{u.name}</p>
                              <p className="text-xs text-slate-600 truncate">@{u.username}</p>
                            </div>
                          </button>

                          <div className="shrink-0">
                            {rel === 'friend' && (
                              <button
                                type="button"
                                onClick={() => onSelectChatPeer(u.id)}
                                className="px-3 py-1.5 rounded-xl bg-emerald-100 hover:bg-emerald-200 border border-emerald-300 text-emerald-950 text-xs font-bold transition"
                              >
                                Chat
                              </button>
                            )}
                            {rel === 'sent' && (
                              <span className="text-xs text-slate-500 font-semibold">Đã gửi</span>
                            )}
                            {typeof rel === 'object' && rel.type === 'received' && (
                              <button
                                type="button"
                                onClick={() => onRespondFriendRequest(rel.requestId, 'accepted')}
                                className="px-3 py-1.5 rounded-xl bg-emerald-100 hover:bg-emerald-200 border border-emerald-300 text-emerald-950 text-xs font-bold transition"
                              >
                                Đồng ý
                              </button>
                            )}
                            {rel === 'none' && (
                              <button
                                type="button"
                                onClick={() => onSendFriendRequest(u.id)}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-600 text-white text-xs font-bold"
                              >
                                <UserPlus className="w-3.5 h-3.5" />
                                <span>Kết bạn</span>
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })
                  )
                )}

                {chatListTab === 'requests' && (
                  incomingRequests.length === 0 ? (
                    <div className="py-10 text-center text-sm text-slate-500">
                      Không có lời mời kết bạn nào.
                    </div>
                  ) : (
                    incomingRequests.map((fr) => {
                      const sender = users.find((u) => u.id === fr.fromId);
                      if (!sender) return null;
                      return (
                        <div
                          key={fr.id}
                          className="p-3 rounded-xl border border-indigo-200 bg-indigo-50/70 flex items-center justify-between gap-2.5"
                        >
                          <div className="min-w-0">
                            <p className="font-bold text-sm text-slate-900 truncate">{sender.name}</p>
                            <p className="text-xs text-slate-600">@{sender.username}</p>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => onRespondFriendRequest(fr.id, 'accepted')}
                              className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold inline-flex items-center gap-1"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>Đồng ý</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onRespondFriendRequest(fr.id, 'declined')}
                              className="px-2.5 py-1.5 rounded-xl bg-slate-200 text-slate-800 text-xs font-semibold"
                            >
                              Hủy
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )
                )}
              </div>
            </>
          )}
        </div>
      )}

      {/* 2 NÚT NỔI GÓC DƯỚI BÊN PHẢI: 🌐 THÔNG BÁO (60%) & 💬 CHAT (50%) */}
      <div className="flex flex-col items-center gap-2.5">
        <button
          type="button"
          onClick={handleToggleNotifications}
          aria-expanded={openPanel === 'notifications'}
          aria-haspopup="menu"
          aria-label={nt.fullTitle}
          title={nt.fullTitle}
          className={`relative w-12 h-12 rounded-full border backdrop-blur-xs shadow-lg flex items-center justify-center active:scale-95 transition ${
            openPanel === 'notifications'
              ? 'bg-sky-600 border-sky-300 ring-4 ring-sky-300/40'
              : 'bg-sky-600/60 hover:bg-sky-600/85 border-sky-400/60'
          }`}
        >
          <span className="text-xl leading-none select-none opacity-90" aria-hidden="true">🌐</span>
          {unreadNotificationCount > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-rose-600 text-white text-[11px] font-extrabold flex items-center justify-center ring-2 ring-white shadow-sm">
              {unreadNotificationCount > 99 ? '99+' : unreadNotificationCount}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={handleToggleChat}
          aria-expanded={openPanel === 'chat'}
          aria-haspopup="menu"
          aria-label="Chat"
          title="Chat"
          className={`relative w-12 h-12 rounded-full border backdrop-blur-xs shadow-lg flex items-center justify-center active:scale-95 transition ${
            openPanel === 'chat'
              ? 'bg-emerald-200 border-emerald-400 text-emerald-950 ring-4 ring-emerald-200/80'
              : 'bg-emerald-100/95 hover:bg-emerald-200 border-emerald-300 text-emerald-950'
          }`}
        >
          <span className="text-xl leading-none select-none" aria-hidden="true">💬</span>
          {totalChatDockBadge > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-rose-600 text-white text-[11px] font-extrabold flex items-center justify-center ring-2 ring-white shadow-sm">
              {totalChatDockBadge > 99 ? '99+' : totalChatDockBadge}
            </span>
          )}
        </button>
      </div>

      {/* Hộp thoại xác nhận Xoá / Thu hồi tin nhắn (trong 48h có 2 lựa chọn: Thu hồi với mọi người & Chỉ xoá với tôi) */}
      {pendingRecallMsg && (() => {
        const isMineMsg = pendingRecallMsg.fromId === currentUser.id;
        const canRecallNow = isMineMsg && isWithin48Hours(pendingRecallMsg) && Boolean(onRecallChatMessage);
        return (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Xác nhận xoá tin nhắn"
            className="fixed inset-0 z-[98] bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <div className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-2xl border border-rose-200 space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                    {canRecallNow ? <RotateCcw className="w-5 h-5" /> : <Trash2 className="w-5 h-5" />}
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                      {canRecallNow ? 'Thu hồi hoặc xoá tin nhắn' : 'Xác nhận xoá tin nhắn'}
                    </h4>
                    <p className="text-xs text-slate-500">
                      {canRecallNow
                        ? 'Trong vòng 48 giờ, bạn có thể thu hồi với tất cả mọi người hoặc chỉ xoá ở phía mình'
                        : 'Tin nhắn sẽ biến mất hoàn toàn trên giao diện của bạn'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setPendingRecallMsg(null)}
                  className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1">
                <p className="line-clamp-3 whitespace-pre-line break-words font-medium text-slate-900">
                  “{pendingRecallMsg.text}”
                </p>
                {isMineMsg && !canRecallNow && (
                  <p className="text-[11px] text-slate-500">
                    Tin nhắn đã gửi quá 48 giờ nên chỉ có thể xoá ở phía bạn.
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2 pt-1">
                {canRecallNow && (
                  <button
                    type="button"
                    onClick={() => {
                      const targetId = pendingRecallMsg.id;
                      setPendingRecallMsg(null);
                      onRecallChatMessage(targetId);
                    }}
                    className="w-full py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 transition"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Thu hồi (với tất cả mọi người)</span>
                  </button>
                )}

                {onDeleteChatMessageForMe && (
                  <button
                    type="button"
                    onClick={() => {
                      const targetId = pendingRecallMsg.id;
                      setPendingRecallMsg(null);
                      onDeleteChatMessageForMe(targetId);
                    }}
                    className={`w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 transition ${
                      canRecallNow
                        ? 'bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300'
                        : 'bg-rose-600 hover:bg-rose-700 text-white'
                    }`}
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Chỉ xoá với tôi</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setPendingRecallMsg(null)}
                  className="w-full py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
                >
                  Hủy
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
