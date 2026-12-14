import React, { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import {
  X, CheckCheck, Shield, Users, FileText, ExternalLink, Video,
  MessageSquare, UserPlus, Check, ArrowLeft, Smile, Send, Maximize2, RotateCcw
} from 'lucide-react';
import { YELLOW_SMILEY_ICONS } from '../lib/constants';
import { isUserOnlineNow } from '../lib/realtimeSyncService';
import { showOsScreenNotification } from '../lib/deviceNotifications';

const CHAT_RECALL_WINDOW_MS = 48 * 60 * 60 * 1000; // 48 giờ

function isWithinRecallWindow(msg) {
  if (!msg) return false;
  const msgTime =
    (typeof msg.ts === 'number' && msg.ts > 0 ? msg.ts : 0) ||
    (msg.createdAt ? Date.parse(msg.createdAt) : 0);
  if (!msgTime || Number.isNaN(msgTime)) return true;
  return Date.now() - msgTime <= CHAT_RECALL_WINDOW_MS;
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
  onViewProfile
}) {
  const dockRef = useRef(null);
  const chatBottomRef = useRef(null);
  const seenNotiIdsRef = useRef(null);

  const [notiFilter, setNotiFilter] = useState('all'); // 'all' | 'unread' | 'friends'
  // 4 mục trong tab 💬 Chat & Bạn bè: 'admin' | 'friends' | 'online' | 'requests'
  const [chatListTab, setChatListTab] = useState('friends');
  const [msgText, setMsgText] = useState('');
  const [showEmojiBar, setShowEmojiBar] = useState(false);
  const [pendingRecallMsg, setPendingRecallMsg] = useState(null);

  useEffect(() => {
    if (openPanel !== 'notifications' && openPanel !== 'chat') return undefined;
    const openedAt = Date.now();
    const handleOutside = (e) => {
      if (Date.now() - openedAt < 220) return;
      if (e.target?.closest?.('[data-nt-star-hub="true"]')) return;
      if (dockRef.current && !dockRef.current.contains(e.target)) {
        onChangeOpenPanel(null);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        if (pendingRecallMsg) {
          setPendingRecallMsg(null);
        } else {
          onChangeOpenPanel(null);
        }
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside, { passive: true });
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [openPanel, onChangeOpenPanel, pendingRecallMsg]);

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

  // Đẩy thông báo mới ra màn hình điện thoại (iOS / Android) khi có thông báo mới thực sự
  useEffect(() => {
    const allItems = [...(notifications || []), ...(adminBroadcasts || [])];
    if (seenNotiIdsRef.current === null) {
      seenNotiIdsRef.current = new Set(allItems.map((n) => n?.id).filter(Boolean));
      return;
    }
    for (const item of allItems) {
      if (!item?.id || seenNotiIdsRef.current.has(item.id)) continue;
      seenNotiIdsRef.current.add(item.id);
      if (!item.read) {
        showOsScreenNotification({
          title: item.headline || t?.notifications?.newHeadline || 'Bạn có thông báo mới',
          body: item.detail || '',
          notificationId: item.id,
          chatPeerId: item.type === 'friend_chat' ? item.relatedUserId || null : null
        });
      }
    }
  }, [notifications, adminBroadcasts, t]);

  // Phát tổng số lượng thông báo & trạng thái mở panel sang nút trung tâm ⭐
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const payload = {
      notiBadge: unreadNotificationCount || 0,
      chatBadge: totalChatDockBadge || 0,
      openPanel: openPanel || null
    };
    window.__ntDockCounts = payload;
    window.dispatchEvent(new CustomEvent('nt:dock-counts-changed', { detail: payload }));
  }, [unreadNotificationCount, totalChatDockBadge, openPanel]);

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
    if (n.type === 'classroom_access_request' || n.type === 'classroom_access_result') {
      return { icon: Video, cls: 'bg-indigo-600 text-white' };
    }
    if (n.type === 'friend_post') return { icon: Users, cls: 'bg-emerald-600 text-white' };
    if (n.type === 'group_invite' || n.type === 'group_request') {
      return { icon: Users, cls: 'bg-purple-600 text-white' };
    }
    return { icon: FileText, cls: 'bg-amber-500 text-white' };
  };

  const handleToggleNotifications = useCallback(() => {
    if (openPanel === 'notifications') {
      onChangeOpenPanel(null);
    } else {
      onChangeOpenPanel('notifications');
    }
  }, [openPanel, onChangeOpenPanel]);

  const handleToggleChat = useCallback(() => {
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
  }, [
    openPanel,
    onChangeOpenPanel,
    unreadByPeer,
    onSelectChatPeer,
    onMarkChatRead,
    activeChatPeerId,
    incomingRequests.length,
    unreadChatCount,
    unreadAdminCount
  ]);

  // Lắng nghe lệnh mở 💬 Chat hoặc 🌐 Thông báo từ vòng xoay nút ⭐️
  useEffect(() => {
    const handleDockOpenEvent = (evt) => {
      const targetPanel = evt?.detail?.panel;
      if (targetPanel === 'notifications') {
        onChangeOpenPanel('notifications');
      } else if (targetPanel === 'chat') {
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
      } else if (targetPanel === null) {
        onChangeOpenPanel(null);
      }
    };
    window.addEventListener('nt:dock-open', handleDockOpenEvent);
    return () => {
      window.removeEventListener('nt:dock-open', handleDockOpenEvent);
    };
  }, [handleToggleNotifications, handleToggleChat, onChangeOpenPanel]);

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

  const isVisible =
    openPanel === 'notifications' || openPanel === 'chat' || Boolean(pendingRecallMsg);

  if (!isVisible) return null;

  return (
    <div
      ref={dockRef}
      onMouseDown={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
      onClick={(e) => e.stopPropagation()}
      className="fixed left-2.5 sm:left-4 md:left-6 bottom-[calc(4.45rem+env(safe-area-inset-bottom,0px))] md:bottom-6 z-[55] flex flex-col items-start"
    >
      {/* POPOVER THẢ BAY LÊN: 🌐 THÔNG BÁO (Từ bạn bè & Cộng đồng) */}
      {openPanel === 'notifications' && (
        <div
          role="menu"
          aria-label={nt.fullTitle}
          className="nt-fly-up-left w-[330px] sm:w-[375px] max-w-[calc(100vw-20px)] max-h-[66dvh] bg-white rounded-2xl shadow-2xl border border-slate-200/95 flex flex-col overflow-hidden"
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
                title={nt.viewAllBtn}
                className="p-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white transition"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onChangeOpenPanel(null)}
                aria-label={t.common.close}
                className="p-1.5 rounded-lg hover:bg-white/15 text-white/90"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 3 Bộ lọc nhanh (Không bao gồm "Từ Admin" vì đã chuyển sang mục 💬) */}
          <div className="px-3 py-2 bg-slate-50 border-b border-slate-200 flex items-center gap-1.5 overflow-x-auto text-[11px] font-bold">
            {[
              { id: 'all', label: nt.filterAll },
              { id: 'unread', label: nt.filterUnread },
              { id: 'friends', label: nt.filterFriends }
            ].map((tabItem) => (
              <button
                key={tabItem.id}
                type="button"
                onClick={() => setNotiFilter(tabItem.id)}
                className={`px-2.5 py-1 rounded-full transition whitespace-nowrap ${
                  notiFilter === tabItem.id
                    ? 'bg-slate-900 text-white'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {tabItem.label}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
            {filteredNotifications.length === 0 ? (
              <div className="py-10 px-4 text-center text-xs text-slate-500">
                {nt.empty}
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
                      if (!n.read) onMarkOneNotificationRead(n.id);
                      onChangeOpenPanel(null);
                      if (onJumpToNotificationSource) {
                        onJumpToNotificationSource(n);
                      } else {
                        onOpenFullNotificationsPage(n.id);
                      }
                    }}
                    className={`w-full px-3.5 py-3 text-left flex items-start gap-2.5 hover:bg-slate-50 transition ${
                      !n.read ? 'bg-sky-50/55' : 'bg-white'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${meta.cls}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-xs text-slate-900 truncate">
                          {!n.headline || n.headline === 'Bạn có tin mới' ? nt.newHeadline : n.headline}
                        </span>
                        {!n.read && <span className="w-2 h-2 rounded-full bg-rose-600 shrink-0" />}
                      </div>
                      <p className="text-[11px] text-slate-700 leading-relaxed line-clamp-2 break-words">
                        {n.detail}
                      </p>
                      <p className="text-[10px] text-slate-400">
                        {new Date(n.createdAt).toLocaleString('vi-VN')}
                      </p>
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
          className="nt-fly-up-left w-[345px] sm:w-[410px] max-w-[calc(100vw-20px)] h-[70dvh] max-h-[620px] bg-white rounded-2xl shadow-2xl border border-emerald-200/95 flex flex-col overflow-hidden"
        >
          <div className="px-3.5 py-3 bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-950 border-b border-emerald-200 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              {chatPeer ? (
                <button
                  type="button"
                  onClick={() => {
                    onSelectChatPeer(null);
                    setShowEmojiBar(false);
                  }}
                  className="p-1 hover:bg-emerald-200/70 text-emerald-900 rounded-lg"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
              ) : (
                <span className="text-base leading-none" aria-hidden="true">💬</span>
              )}
              <div className="min-w-0">
                <h3 className="font-bold text-sm sm:text-base truncate">
                  {chatPeer ? chatPeer.name : cd.title}
                </h3>
                {chatPeer ? (
                  <p className="text-xs text-emerald-800 flex items-center gap-1.5">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isUserOnlineNow(chatPeer) ? 'bg-emerald-500' : 'bg-slate-400'
                      }`}
                    />
                    <span>{isUserOnlineNow(chatPeer) ? t.common.online : t.common.offline}</span>
                  </p>
                ) : (
                  <p className="text-xs text-emerald-800 font-medium">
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
              className="p-1 hover:bg-emerald-200/70 rounded-lg text-emerald-900"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {chatPeer ? (
            <>
              <div className="flex-1 overflow-y-auto p-3.5 space-y-2.5 bg-emerald-50/35">
                {conversation.length === 0 ? (
                  <div className="py-10 text-center text-sm text-slate-500">
                    Gửi lời chào hoặc icon 😊 để bắt đầu trò chuyện với {chatPeer.name}!
                  </div>
                ) : (
                  conversation.map((m) => {
                    const mine = m.fromId === currentUser.id;
                    const canRecall = mine && onRecallChatMessage && isWithinRecallWindow(m);
                    return (
                      <div key={m.id} className={`flex flex-col ${mine ? 'items-end' : 'items-start'}`}>
                        <div
                          className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-[13.5px] sm:text-sm leading-[1.6] whitespace-pre-line break-words shadow-2xs ${
                            mine
                              ? 'bg-emerald-100 border border-emerald-200/90 text-slate-900 font-medium rounded-br-sm'
                              : 'bg-white border border-slate-200 text-slate-900 rounded-bl-sm'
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
                          {canRecall && (
                            <button
                              type="button"
                              onClick={() => setPendingRecallMsg(m)}
                              className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-slate-400 hover:text-rose-600 transition"
                              title="Thu hồi tin nhắn (trong vòng 48 giờ)"
                            >
                              <RotateCcw className="w-3 h-3" />
                              <span>Thu hồi</span>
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

              <form onSubmit={handleSendChat} className="p-2.5 bg-white border-t border-emerald-100 flex items-end gap-1.5">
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
                  className="flex-1 min-w-0 bg-emerald-50/60 border border-emerald-200/80 rounded-xl px-3 py-2 text-sm text-slate-900 placeholder:text-slate-500 leading-relaxed resize-none focus:outline-none focus:ring-2 focus:ring-emerald-400"
                />
                <button
                  type="submit"
                  disabled={!msgText.trim()}
                  className="p-2.5 rounded-xl bg-emerald-200 hover:bg-emerald-300 border border-emerald-300 disabled:opacity-50 text-emerald-950 shrink-0 transition"
                  title="Gửi tin nhắn"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </>
          ) : (
            <>
              <div className="grid grid-cols-4 border-b border-slate-200 bg-emerald-50/40 text-[11px] sm:text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setChatListTab('admin')}
                  className={`py-2.5 px-1 border-b-2 transition flex items-center justify-center gap-1 ${
                    chatListTab === 'admin'
                      ? 'border-rose-600 text-rose-700 bg-white'
                      : 'border-transparent text-slate-700 hover:bg-white/70'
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
                      ? 'border-emerald-500 text-emerald-700 bg-white'
                      : 'border-transparent text-slate-700 hover:bg-white/70'
                  }`}
                >
                  <span className="truncate">{cd.friends}</span>
                  <span className="text-[10px] opacity-75">({friendsList.length})</span>
                </button>

                <button
                  type="button"
                  onClick={() => setChatListTab('online')}
                  className={`py-2.5 px-1 border-b-2 transition flex items-center justify-center gap-1 ${
                    chatListTab === 'online'
                      ? 'border-emerald-500 text-emerald-700 bg-white'
                      : 'border-transparent text-slate-700 hover:bg-white/70'
                  }`}
                >
                  <span className="truncate">{cd.online}</span>
                  <span className="text-[10px] opacity-75">({onlineOthers.length})</span>
                </button>

                <button
                  type="button"
                  onClick={() => setChatListTab('requests')}
                  className={`py-2.5 px-1 border-b-2 transition flex items-center justify-center gap-1 ${
                    chatListTab === 'requests'
                      ? 'border-emerald-500 text-emerald-700 bg-white'
                      : 'border-transparent text-slate-700 hover:bg-white/70'
                  }`}
                >
                  <span className="truncate">{cd.requests}</span>
                  {incomingRequests.length > 0 && (
                    <span className="min-w-[16px] h-4 px-1 rounded-full bg-rose-600 text-white text-[10px] font-extrabold flex items-center justify-center">
                      {incomingRequests.length}
                    </span>
                  )}
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-3 space-y-2">
                {/* MỤC 1: TỪ ADMIN (1 CHIỀU — CHỈ XEM THÔNG BÁO TỪ ADMIN) */}
                {chatListTab === 'admin' && (
                  <div className="space-y-2.5">
                    <div className="px-3 py-2 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-between gap-2 text-xs text-rose-800">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <Shield className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                        <span className="font-semibold truncate">{nt.filterAdmin}</span>
                      </div>
                      {unreadAdminCount > 0 && (
                        <button
                          type="button"
                          onClick={() =>
                            adminBroadcasts.forEach((item) => {
                              if (!item.read) onMarkOneNotificationRead(item.id);
                            })
                          }
                          className="shrink-0 text-[11px] font-bold text-rose-700 hover:underline"
                        >
                          {nt.markAllRead}
                        </button>
                      )}
                    </div>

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
                        return (
                          <div
                            key={item.id}
                            onClick={() => {
                              if (!item.read) onMarkOneNotificationRead(item.id);
                            }}
                            className={`p-3.5 rounded-2xl border space-y-1.5 transition cursor-pointer ${
                              !item.read
                                ? 'bg-rose-50/75 border-rose-300 shadow-2xs'
                                : 'bg-white border-slate-200 hover:bg-slate-50'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-rose-800">
                                <Shield className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                                <span>{displayHeadline}</span>
                              </span>
                              {!item.read && (
                                <span className="w-2.5 h-2.5 rounded-full bg-rose-600 shrink-0" />
                              )}
                            </div>
                            <p className="text-[13.5px] sm:text-sm text-slate-900 leading-relaxed whitespace-pre-line break-words">
                              {item.detail}
                            </p>
                            <div className="flex items-center justify-between gap-2 pt-0.5">
                              <span className="text-[11px] text-slate-500">
                                {new Date(item.createdAt).toLocaleString('vi-VN')}
                              </span>
                              {item.relatedPostId && onJumpToNotificationSource && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    if (!item.read) onMarkOneNotificationRead(item.id);
                                    onChangeOpenPanel(null);
                                    onJumpToNotificationSource(item);
                                  }}
                                  className="inline-flex items-center gap-1 text-xs font-bold text-indigo-700 hover:underline"
                                >
                                  <ExternalLink className="w-3.5 h-3.5" />
                                  <span>{cd.viewOriginalPost || 'Xem bài viết gốc'}</span>
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                )}

                {/* MỤC 2: BẠN BÈ */}
                {chatListTab === 'friends' && (
                  friendsList.length === 0 ? (
                    <div className="py-10 text-center space-y-2.5 text-sm text-slate-500">
                      <p>Bạn chưa kết nối bạn bè nào.</p>
                      <button
                        type="button"
                        onClick={() => setChatListTab('online')}
                        className="px-3.5 py-2 rounded-xl bg-emerald-50 text-emerald-700 font-bold text-xs"
                      >
                        Xem người đang online
                      </button>
                    </div>
                  ) : (
                    friendsList.map((friend) => {
                      const online = isUserOnlineNow(friend);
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
                          className={`p-2.5 rounded-xl border flex items-center justify-between gap-2.5 transition ${
                            unread > 0 ? 'bg-emerald-50/85 border-emerald-300' : 'bg-white border-slate-200 hover:bg-slate-50'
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
                                  className="w-10 h-10 rounded-xl object-cover border border-slate-200"
                                />
                              ) : (
                                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 font-bold text-sm flex items-center justify-center">
                                  {friend.name.slice(0, 1).toUpperCase()}
                                </div>
                              )}
                              <span
                                className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full ring-2 ring-white ${
                                  online ? 'bg-emerald-500' : 'bg-slate-300'
                                }`}
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="font-bold text-sm text-slate-900 truncate">{friend.name}</p>
                              <p className="text-xs text-slate-500 truncate">
                                {lastMsg ? lastMsg.text : `@${friend.username}`}
                              </p>
                            </div>
                          </button>

                          <div className="flex items-center gap-1.5 shrink-0">
                            {unread > 0 && (
                              <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-rose-600 text-white text-[11px] font-extrabold flex items-center justify-center">
                                {unread}
                              </span>
                            )}
                            <button
                              type="button"
                              onClick={() => {
                                onSelectChatPeer(friend.id);
                                if (onMarkChatRead) onMarkChatRead(friend.id);
                              }}
                              className="p-2 rounded-xl bg-emerald-100 hover:bg-emerald-200 border border-emerald-300 text-emerald-900"
                            >
                              <MessageSquare className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )
                )}

                {/* MỤC 3: ONLINE */}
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
                          className="p-2.5 rounded-xl border border-slate-200 bg-white flex items-center justify-between gap-2.5"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              onChangeOpenPanel(null);
                              onViewProfile(u);
                            }}
                            className="flex items-center gap-2.5 min-w-0 flex-1 text-left"
                          >
                            <div className="relative shrink-0">
                              {u.avatarUrl ? (
                                <img src={u.avatarUrl} alt={u.name} className="w-10 h-10 rounded-xl object-cover border" />
                              ) : (
                                <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 font-bold text-sm flex items-center justify-center">
                                  {u.name.slice(0, 1).toUpperCase()}
                                </div>
                              )}
                              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
                            </div>
                            <div className="min-w-0">
                              <p className="font-bold text-sm text-slate-900 truncate">{u.name}</p>
                              <p className="text-xs text-slate-500 truncate">@{u.username}</p>
                            </div>
                          </button>

                          {rel === 'friend' && (
                            <button
                              type="button"
                              onClick={() => onSelectChatPeer(u.id)}
                              className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shrink-0"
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
                              className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shrink-0"
                            >
                              Đồng ý
                            </button>
                          )}
                          {rel === 'none' && (
                            <button
                              type="button"
                              onClick={() => onSendFriendRequest(u.id)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-600 text-white text-xs font-bold shrink-0"
                            >
                              <UserPlus className="w-3.5 h-3.5" />
                              <span>Kết bạn</span>
                            </button>
                          )}
                        </div>
                      );
                    })
                  )
                )}

                {/* MỤC 4: LỜI MỜI KẾT BẠN */}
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
                          className="p-3 rounded-xl border border-rose-200 bg-rose-50/40 flex items-center justify-between gap-2"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              onChangeOpenPanel(null);
                              onViewProfile(sender);
                            }}
                            className="min-w-0 text-left"
                          >
                            <p className="font-bold text-sm text-slate-900 truncate">{sender.name}</p>
                            <p className="text-xs text-slate-500 truncate">@{sender.username}</p>
                          </button>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => onRespondFriendRequest(fr.id, 'accepted')}
                              className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold inline-flex items-center gap-1"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>Đồng ý</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onRespondFriendRequest(fr.id, 'declined')}
                              className="px-2.5 py-1.5 rounded-xl bg-slate-200 text-slate-700 text-xs font-semibold"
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

      {/* Hộp thoại xác nhận thu hồi tin nhắn trong vòng 48 giờ (xóa hoàn toàn khỏi hệ thống) */}
      {pendingRecallMsg && onRecallChatMessage && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[98] bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-2xl border border-rose-200 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                  <RotateCcw className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                    Xác nhận thu hồi tin nhắn
                  </h4>
                  <p className="text-xs text-slate-500">
                    Tin nhắn sẽ biến mất hoàn toàn trên hệ thống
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
              <p className="text-[11px] text-rose-700">
                Thao tác này không thể khôi phục và tin nhắn sẽ bị xóa với cả người nhận.
              </p>
            </div>

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setPendingRecallMsg(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={() => {
                  const targetId = pendingRecallMsg.id;
                  setPendingRecallMsg(null);
                  onRecallChatMessage(targetId);
                }}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold transition"
              >
                Xác nhận thu hồi
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
