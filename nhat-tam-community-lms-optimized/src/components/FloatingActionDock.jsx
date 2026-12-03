import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  X, CheckCheck, Shield, Users, FileText, ExternalLink,
  MessageSquare, UserPlus, Check, ArrowLeft, Smile, Send, Maximize2
} from 'lucide-react';
import { YELLOW_SMILEY_ICONS } from '../lib/constants';
import { isUserOnlineNow } from '../lib/realtimeSyncService';

export function FloatingActionDock({
  t,
  activeTheme,
  currentUser,
  users,
  // Controlled dock panel: null | 'notifications' | 'chat'
  openPanel,
  onChangeOpenPanel,
  // Notifications props (strictly excludes chat messages)
  notifications,
  unreadNotificationCount,
  onMarkOneNotificationRead,
  onMarkAllNotificationsRead,
  onJumpToNotificationSource,
  onOpenFullNotificationsPage,
  // Chat & Friends props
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
  onViewProfile
}) {
  const dockRef = useRef(null);
  const chatBottomRef = useRef(null);

  // Notification fly-up filter
  const [notiFilter, setNotiFilter] = useState('all'); // 'all' | 'unread' | 'admin'
  // Chat fly-up sub-tab when not inside a 1-1 conversation
  const [chatListTab, setChatListTab] = useState('friends'); // 'friends' | 'online' | 'requests'
  const [msgText, setMsgText] = useState('');
  const [showEmojiBar, setShowEmojiBar] = useState(false);

  // Đóng menu thả bay lên khi click ra ngoài hoặc bấm phím Escape (giống HeaderMenuDropdown)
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
      if (notiFilter === 'admin') return Boolean(n.isAdminBroadcast);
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
    if (n.isAdminBroadcast) return { icon: Shield, cls: 'bg-rose-600 text-white' };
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

  return (
    <div
      ref={dockRef}
      className="fixed right-2.5 sm:right-4 md:right-6 bottom-[calc(4.35rem+env(safe-area-inset-bottom,0px))] md:bottom-6 z-40 flex flex-col items-end"
    >
      {/* ===================== POPOVER THẢ BAY LÊN: 🌐 THÔNG BÁO ===================== */}
      {openPanel === 'notifications' && (
        <div
          role="menu"
          aria-label={nt.fullTitle}
          className="nt-fly-up mb-3 w-[320px] sm:w-[360px] max-w-[calc(100vw-20px)] max-h-[62dvh] bg-white rounded-2xl shadow-2xl border border-slate-200/95 flex flex-col overflow-hidden"
        >
          {/* Header gọn đẹp */}
          <div className={`px-3.5 py-3 flex items-center justify-between gap-2 ${activeTheme?.adminHeaderClass || 'bg-slate-900 text-white'}`}>
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-base leading-none" aria-hidden="true">🌐</span>
              <div className="min-w-0">
                <h3 className="font-bold text-xs sm:text-sm truncate">{nt.fullTitle}</h3>
                <p className="text-[10px] opacity-85 truncate">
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

          {/* Bộ lọc nhanh */}
          <div className="px-2.5 py-2 bg-slate-50 border-b border-slate-200 flex items-center gap-1 text-[11px] font-bold">
            {[
              { id: 'all', label: `${nt.filterAll} (${notifications.length})` },
              { id: 'unread', label: `${nt.filterUnread} (${unreadNotificationCount})` },
              { id: 'admin', label: nt.filterAdmin }
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setNotiFilter(item.id)}
                className={`px-2.5 py-1 rounded-lg transition ${
                  notiFilter === item.id
                    ? 'bg-sky-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-200/70'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Danh sách thông báo dễ đọc */}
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
                    className={`w-full text-left p-2.5 rounded-xl border transition flex items-start gap-2.5 ${
                      n.isAdminBroadcast
                        ? !n.read
                          ? 'bg-rose-50 border-rose-300'
                          : 'bg-rose-50/35 border-rose-100 hover:bg-rose-50/70'
                        : !n.read
                          ? 'bg-sky-50/70 border-sky-200'
                          : 'bg-white border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${meta.cls}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="font-bold text-[11px] text-slate-900 truncate flex items-center gap-1">
                          <span>{n.headline || nt.newHeadline}</span>
                          {n.isAdminBroadcast && (
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-rose-600 text-white font-bold">
                              Admin
                            </span>
                          )}
                        </span>
                        {!n.read && <span className="w-2 h-2 rounded-full bg-rose-600 shrink-0" />}
                      </div>
                      <p className="text-xs text-slate-700 leading-snug whitespace-pre-line break-words">
                        {n.detail}
                      </p>
                      <div className="flex items-center justify-between text-[10px] text-slate-400 pt-0.5">
                        <span>{new Date(n.createdAt).toLocaleString()}</span>
                        <ExternalLink className="w-3 h-3 text-sky-600 shrink-0" />
                      </div>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* ===================== POPOVER THẢ BAY LÊN: 💬 CHAT & BẠN BÈ ===================== */}
      {openPanel === 'chat' && (
        <div
          role="menu"
          aria-label="Chat"
          className="nt-fly-up mb-3 w-[320px] sm:w-[365px] max-w-[calc(100vw-20px)] h-[60dvh] max-h-[520px] bg-white rounded-2xl shadow-2xl border border-slate-200/95 flex flex-col overflow-hidden"
        >
          {/* Header Chat */}
          <div className="px-3.5 py-3 bg-gradient-to-r from-emerald-700 to-green-700 text-white flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              {chatPeer ? (
                <button
                  type="button"
                  onClick={() => {
                    onSelectChatPeer(null);
                    setShowEmojiBar(false);
                  }}
                  className="p-1 hover:bg-white/15 rounded-lg"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
              ) : (
                <span className="text-base leading-none" aria-hidden="true">💬</span>
              )}
              <div className="min-w-0">
                <h3 className="font-bold text-xs sm:text-sm truncate">
                  {chatPeer ? chatPeer.name : 'Chat & Bạn bè'}
                </h3>
                {chatPeer ? (
                  <p className="text-[10px] text-emerald-100 flex items-center gap-1">
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isUserOnlineNow(chatPeer) ? 'bg-emerald-300' : 'bg-white/40'
                      }`}
                    />
                    <span>{isUserOnlineNow(chatPeer) ? t.common.online : t.common.offline}</span>
                  </p>
                ) : (
                  <p className="text-[10px] text-emerald-100">
                    {unreadChatCount > 0 ? `${unreadChatCount} tin nhắn chưa đọc` : `${friendsList.length} bạn bè`}
                  </p>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onChangeOpenPanel(null)}
              aria-label={t.common.close}
              className="p-1 hover:bg-white/15 rounded-lg text-white/85"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* KHI ĐANG TRONG HỘI THOẠI 1-1 */}
          {chatPeer ? (
            <>
              <div className="flex-1 overflow-y-auto p-3 space-y-2 bg-slate-50">
                {conversation.length === 0 ? (
                  <div className="py-10 text-center text-xs text-slate-400">
                    Gửi lời chào hoặc icon 😊 để bắt đầu trò chuyện với {chatPeer.name}!
                  </div>
                ) : (
                  conversation.map((m) => {
                    const mine = m.fromId === currentUser.id;
                    return (
                      <div key={m.id} className={`flex flex-col ${mine ? 'items-end' : 'items-start'}`}>
                        <div
                          className={`max-w-[84%] px-3 py-2 rounded-2xl text-xs sm:text-sm leading-relaxed break-words ${
                            mine
                              ? 'bg-emerald-600 text-white rounded-br-sm'
                              : 'bg-white border border-slate-200 text-slate-800 rounded-bl-sm'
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
                        <span className="text-[9px] text-slate-400 mt-0.5 px-1">
                          {new Date(m.createdAt).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                        </span>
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

              <form onSubmit={handleSendChat} className="p-2.5 bg-white border-t border-slate-200 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setShowEmojiBar((v) => !v)}
                  className={`p-2 rounded-xl border transition ${
                    showEmojiBar
                      ? 'bg-amber-100 border-amber-300 text-amber-700'
                      : 'bg-amber-50 border-amber-200 text-amber-600 hover:bg-amber-100'
                  }`}
                >
                  <Smile className="w-4 h-4" />
                </button>
                <input
                  type="text"
                  value={msgText}
                  onChange={(e) => setMsgText(e.target.value)}
                  placeholder={`Nhắn cho ${chatPeer.name}...`}
                  className="flex-1 min-w-0 bg-slate-100 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <button
                  type="submit"
                  className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </>
          ) : (
            /* DANH SÁCH BẠN BÈ / ONLINE / LỜI MỜI TRONG POPOVER CHAT */
            <>
              <div className="grid grid-cols-3 border-b border-slate-200 bg-slate-50 text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() => setChatListTab('friends')}
                  className={`py-2 border-b-2 transition ${
                    chatListTab === 'friends' ? 'border-emerald-600 text-emerald-700 bg-white' : 'border-transparent text-slate-500'
                  }`}
                >
                  Bạn bè ({friendsList.length})
                </button>
                <button
                  type="button"
                  onClick={() => setChatListTab('online')}
                  className={`py-2 border-b-2 transition ${
                    chatListTab === 'online' ? 'border-emerald-600 text-emerald-700 bg-white' : 'border-transparent text-slate-500'
                  }`}
                >
                  Online ({onlineOthers.length})
                </button>
                <button
                  type="button"
                  onClick={() => setChatListTab('requests')}
                  className={`py-2 border-b-2 transition ${
                    chatListTab === 'requests' ? 'border-indigo-600 text-indigo-700 bg-white' : 'border-transparent text-slate-500'
                  }`}
                >
                  Lời mời ({incomingRequests.length})
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-2.5 space-y-2">
                {chatListTab === 'friends' && (
                  friendsList.length === 0 ? (
                    <div className="py-10 text-center space-y-2 text-xs text-slate-500">
                      <p>Bạn chưa kết nối bạn bè nào.</p>
                      <button
                        type="button"
                        onClick={() => setChatListTab('online')}
                        className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white font-bold text-xs"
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
                          className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 transition ${
                            unread > 0 ? 'bg-emerald-50/70 border-emerald-300' : 'bg-white border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              onSelectChatPeer(friend.id);
                              if (onMarkChatRead) onMarkChatRead(friend.id);
                            }}
                            className="flex items-center gap-2.5 min-w-0 flex-1 text-left"
                          >
                            <div className="relative shrink-0">
                              {friend.avatarUrl ? (
                                <img
                                  src={friend.avatarUrl}
                                  alt={friend.name}
                                  className="w-9 h-9 rounded-xl object-cover border border-emerald-200"
                                />
                              ) : (
                                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 font-bold text-xs flex items-center justify-center">
                                  {friend.name.slice(0, 1).toUpperCase()}
                                </div>
                              )}
                              <span
                                className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full ring-2 ring-white ${
                                  isUserOnlineNow(friend) ? 'bg-emerald-500' : 'bg-slate-300'
                                }`}
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="font-bold text-xs text-slate-900 truncate">{friend.name}</p>
                              <p className={`text-[11px] truncate ${unread > 0 ? 'font-bold text-emerald-800' : 'text-slate-500'}`}>
                                {lastMsg ? lastMsg.text : `@${friend.username}`}
                              </p>
                            </div>
                          </button>

                          <div className="flex items-center gap-1 shrink-0">
                            {unread > 0 && (
                              <span className="min-w-[20px] h-5 px-1 rounded-full bg-rose-600 text-white text-[10px] font-extrabold flex items-center justify-center">
                                {unread > 99 ? '99+' : unread}
                              </span>
                            )}
                            <button
                              type="button"
                              onClick={() => {
                                onSelectChatPeer(friend.id);
                                if (onMarkChatRead) onMarkChatRead(friend.id);
                              }}
                              className="p-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white"
                              title="Chat"
                            >
                              <MessageSquare className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )
                )}

                {chatListTab === 'online' && (
                  onlineOthers.length === 0 ? (
                    <div className="py-10 text-center text-xs text-slate-400">
                      Chưa có thành viên khác đang online.
                    </div>
                  ) : (
                    onlineOthers.map((u) => {
                      const rel = getRelation(u.id);
                      return (
                        <div
                          key={u.id}
                          className="p-2.5 rounded-xl border border-slate-200 bg-white flex items-center justify-between gap-2"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              onChangeOpenPanel(null);
                              onViewProfile(u);
                            }}
                            className="flex items-center gap-2 min-w-0 text-left"
                          >
                            <div className="relative shrink-0">
                              {u.avatarUrl ? (
                                <img src={u.avatarUrl} alt={u.name} className="w-8 h-8 rounded-lg object-cover border" />
                              ) : (
                                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 font-bold text-xs flex items-center justify-center">
                                  {u.name.slice(0, 1).toUpperCase()}
                                </div>
                              )}
                              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
                            </div>
                            <div className="min-w-0">
                              <p className="font-bold text-xs text-slate-900 truncate">{u.name}</p>
                              <p className="text-[10px] text-slate-500 truncate">@{u.username}</p>
                            </div>
                          </button>

                          <div className="shrink-0">
                            {rel === 'friend' && (
                              <button
                                type="button"
                                onClick={() => onSelectChatPeer(u.id)}
                                className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-bold"
                              >
                                Chat
                              </button>
                            )}
                            {rel === 'sent' && (
                              <span className="text-[10px] text-slate-400 font-semibold">Đã gửi</span>
                            )}
                            {typeof rel === 'object' && rel.type === 'received' && (
                              <button
                                type="button"
                                onClick={() => onRespondFriendRequest(rel.requestId, 'accepted')}
                                className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-bold"
                              >
                                Đồng ý
                              </button>
                            )}
                            {rel === 'none' && (
                              <button
                                type="button"
                                onClick={() => onSendFriendRequest(u.id)}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-600 text-white text-[11px] font-bold"
                              >
                                <UserPlus className="w-3 h-3" />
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
                    <div className="py-10 text-center text-xs text-slate-400">
                      Không có lời mời kết bạn nào.
                    </div>
                  ) : (
                    incomingRequests.map((fr) => {
                      const sender = users.find((u) => u.id === fr.fromId);
                      if (!sender) return null;
                      return (
                        <div
                          key={fr.id}
                          className="p-2.5 rounded-xl border border-indigo-200 bg-indigo-50/50 flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <p className="font-bold text-xs text-slate-900 truncate">{sender.name}</p>
                            <p className="text-[10px] text-slate-500">@{sender.username}</p>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => onRespondFriendRequest(fr.id, 'accepted')}
                              className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-bold inline-flex items-center gap-0.5"
                            >
                              <Check className="w-3 h-3" />
                              <span>Đồng ý</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onRespondFriendRequest(fr.id, 'declined')}
                              className="px-2 py-1 rounded-lg bg-slate-200 text-slate-700 text-[11px] font-semibold"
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

      {/* ===================== 2 NÚT NỔI: 🌐 THÔNG BÁO (60%) & 💬 CHAT (50%) ===================== */}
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
              ? 'bg-green-600 border-green-300 ring-4 ring-green-300/40'
              : 'bg-green-600/50 hover:bg-green-600/80 border-green-400/50'
          }`}
        >
          <span className="text-xl leading-none select-none opacity-90" aria-hidden="true">💬</span>
          {unreadChatCount > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-rose-600 text-white text-[11px] font-extrabold flex items-center justify-center ring-2 ring-white shadow-sm">
              {unreadChatCount > 99 ? '99+' : unreadChatCount}
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
