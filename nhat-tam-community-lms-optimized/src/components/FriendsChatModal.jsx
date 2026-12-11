import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Users, UserPlus, Check, X, MessageSquare, Send, ArrowLeft, Smile, RotateCcw, Trash2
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

export function FriendsChatModal({
  currentUser,
  users,
  friendRequests,
  chatMessages,
  unreadByPeer = {},
  initialChatUserId = null,
  onMarkChatRead,
  onSendFriendRequest,
  onRespondFriendRequest,
  onRemoveFriend,
  onSendMessage,
  onRecallMessage,
  onDeleteMessageForMe,
  onViewProfile,
  onClose
}) {
  const [subTab, setSubTab] = useState(initialChatUserId ? 'chat' : 'friends'); // 'friends' | 'requests' | 'online' | 'chat'
  const [chatPeerId, setChatPeerId] = useState(initialChatUserId);
  const [msgText, setMsgText] = useState('');
  const [showEmojiBar, setShowEmojiBar] = useState(false);
  const [pendingRecallMsg, setPendingRecallMsg] = useState(null);
  const bottomRef = useRef(null);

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

  const incomingRequests = useMemo(
    () =>
      friendRequests.filter(
        (fr) => fr.toId === currentUser.id && fr.status === 'pending'
      ),
    [friendRequests, currentUser.id]
  );

  const onlineOthers = useMemo(
    () => activeUsers.filter((u) => isUserOnlineNow(u)),
    [activeUsers]
  );

  const chatPeer = useMemo(
    () => activeUsers.find((u) => u.id === chatPeerId) || null,
    [activeUsers, chatPeerId]
  );

  const conversation = useMemo(() => {
    if (!chatPeerId) return [];
    return chatMessages.filter(
      (m) =>
        (m.fromId === currentUser.id && m.toId === chatPeerId) ||
        (m.fromId === chatPeerId && m.toId === currentUser.id)
    );
  }, [chatMessages, currentUser.id, chatPeerId]);

  useEffect(() => {
    if (subTab === 'chat' && bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
    if (subTab === 'chat' && chatPeerId && onMarkChatRead) {
      onMarkChatRead(chatPeerId);
    }
  }, [conversation.length, subTab, chatPeerId, onMarkChatRead]);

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

  const openChatWith = (uid) => {
    setChatPeerId(uid);
    setSubTab('chat');
    if (onMarkChatRead) onMarkChatRead(uid);
  };

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!chatPeer || !msgText.trim()) return;
    onSendMessage(chatPeer.id, msgText.trim());
    setMsgText('');
    setShowEmojiBar(false);
  };

  const handleSendSmileyQuick = (emoji) => {
    if (!chatPeer) return;
    onSendMessage(chatPeer.id, emoji);
    setShowEmojiBar(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4"
    >
      <div className="bg-white rounded-2xl max-w-lg w-full h-[82dvh] sm:h-[76dvh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="px-4 py-3.5 bg-slate-900 text-white flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            {subTab === 'chat' ? (
              <button
                type="button"
                onClick={() => setSubTab('friends')}
                className="p-1 hover:bg-white/15 rounded-lg"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            ) : (
              <Users className="w-4 h-4 text-emerald-400 shrink-0" />
            )}
            <div className="min-w-0">
              <h3 className="font-bold text-sm truncate">
                {subTab === 'chat' && chatPeer
                  ? `Chat với ${chatPeer.name}`
                  : 'Bạn bè'}
              </h3>
              {subTab === 'chat' && chatPeer && (
                <p className="text-[11px] text-slate-300 flex items-center gap-1.5">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isUserOnlineNow(chatPeer) ? 'bg-emerald-400' : 'bg-slate-500'
                    }`}
                  />
                  <span>{isUserOnlineNow(chatPeer) ? 'Đang online' : 'Đang offline'}</span>
                </p>
              )}
            </div>
          </div>

          <button onClick={onClose} className="p-1 text-slate-300 hover:text-white rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation tabs khi không ở màn hình chat */}
        {subTab !== 'chat' && (
          <div className="grid grid-cols-3 border-b border-slate-200 bg-slate-50 text-xs font-bold">
            <button
              type="button"
              onClick={() => setSubTab('friends')}
              className={`py-2.5 border-b-2 transition ${
                subTab === 'friends' ? 'border-rose-600 text-rose-700 bg-white' : 'border-transparent text-slate-500'
              }`}
            >
              Bạn bè ({friendsList.length})
            </button>
            <button
              type="button"
              onClick={() => setSubTab('online')}
              className={`py-2.5 border-b-2 transition ${
                subTab === 'online' ? 'border-emerald-600 text-emerald-700 bg-white' : 'border-transparent text-slate-500'
              }`}
            >
              Đang online ({onlineOthers.length})
            </button>
            <button
              type="button"
              onClick={() => setSubTab('requests')}
              className={`py-2.5 border-b-2 transition relative ${
                subTab === 'requests' ? 'border-indigo-600 text-indigo-700 bg-white' : 'border-transparent text-slate-500'
              }`}
            >
              Lời mời ({incomingRequests.length})
            </button>
          </div>
        )}

        {/* TAB 1: DANH SÁCH BẠN BÈ */}
        {subTab === 'friends' && (
          <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
            {friendsList.length === 0 ? (
              <div className="text-center py-10 space-y-2 text-xs text-slate-500">
                <p>Bạn chưa kết nối bạn bè nào.</p>
                <button
                  type="button"
                  onClick={() => setSubTab('online')}
                  className="px-3.5 py-2 rounded-xl bg-rose-600 text-white font-bold"
                >
                  Xem người dùng đang online
                </button>
              </div>
            ) : (
              friendsList.map((friend) => (
                <div
                  key={friend.id}
                  className="p-3 rounded-xl border border-slate-200 bg-white flex items-center justify-between gap-2.5"
                >
                  <button
                    type="button"
                    onClick={() => { onClose(); onViewProfile(friend); }}
                    className="flex items-center gap-2.5 min-w-0 text-left"
                  >
                    <div className="relative shrink-0">
                      {friend.avatarUrl ? (
                        <img
                          src={friend.avatarUrl}
                          alt={friend.name}
                          className="w-10 h-10 rounded-xl object-cover border border-rose-200"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-700 font-bold flex items-center justify-center">
                          {friend.name.slice(0, 1).toUpperCase()}
                        </div>
                      )}
                      <span
                        className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full ring-2 ring-white ${
                          isUserOnlineNow(friend) ? 'bg-emerald-500' : 'bg-slate-300'
                        }`}
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-sm text-slate-900 truncate">{friend.name}</p>
                      <p className="text-[11px] text-slate-500">
                        @{friend.username} • {isUserOnlineNow(friend) ? 'Đang online' : 'Offline'}
                      </p>
                    </div>
                  </button>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => openChatWith(friend.id)}
                      className="relative inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Chat</span>
                      {(unreadByPeer[friend.id] || 0) > 0 && (
                        <span className="ml-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-500 text-white text-[10px] font-extrabold flex items-center justify-center">
                          {unreadByPeer[friend.id] > 99 ? '99+' : unreadByPeer[friend.id]}
                        </span>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveFriend(friend.id)}
                      title="Hủy kết bạn"
                      className="p-1.5 rounded-xl bg-slate-100 text-slate-500 hover:text-rose-600 hover:bg-rose-50"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 2: NGƯỜI DÙNG ĐANG ONLINE (THÊM BẠN / CHAT) */}
        {subTab === 'online' && (
          <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
            {onlineOthers.length === 0 ? (
              <div className="text-center py-10 text-xs text-slate-500">
                Hiện chưa có thành viên khác nào đang online.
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
                      onClick={() => { onClose(); onViewProfile(u); }}
                      className="flex items-center gap-2.5 min-w-0 text-left"
                    >
                      <div className="relative shrink-0">
                        {u.avatarUrl ? (
                          <img
                            src={u.avatarUrl}
                            alt={u.name}
                            className="w-10 h-10 rounded-xl object-cover border border-emerald-200"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 font-bold flex items-center justify-center">
                            {u.name.slice(0, 1).toUpperCase()}
                          </div>
                        )}
                        <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 ring-2 ring-white" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-sm text-slate-900 truncate">{u.name}</p>
                        <p className="text-[11px] text-slate-500 truncate">
                          @{u.username} • {u.gender || 'Khác'}
                        </p>
                      </div>
                    </button>

                    <div className="shrink-0">
                      {rel === 'friend' && (
                        <button
                          type="button"
                          onClick={() => openChatWith(u.id)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-bold"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Chat</span>
                        </button>
                      )}
                      {rel === 'sent' && (
                        <span className="text-[11px] font-semibold px-2.5 py-1 rounded-xl bg-slate-100 text-slate-500">
                          Đã gửi lời mời
                        </span>
                      )}
                      {typeof rel === 'object' && rel.type === 'received' && (
                        <button
                          type="button"
                          onClick={() => onRespondFriendRequest(rel.requestId, 'accepted')}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Đồng ý</span>
                        </button>
                      )}
                      {rel === 'none' && (
                        <button
                          type="button"
                          onClick={() => onSendFriendRequest(u.id)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold"
                        >
                          <UserPlus className="w-3.5 h-3.5" />
                          <span>Thêm bạn</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* TAB 3: LỜI MỜI KẾT BẠN ĐẾN */}
        {subTab === 'requests' && (
          <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
            {incomingRequests.length === 0 ? (
              <div className="text-center py-10 text-xs text-slate-500">
                Bạn không có lời mời kết bạn nào đang chờ.
              </div>
            ) : (
              incomingRequests.map((fr) => {
                const sender = users.find((u) => u.id === fr.fromId);
                if (!sender) return null;
                return (
                  <div
                    key={fr.id}
                    className="p-3 rounded-xl border border-indigo-200 bg-indigo-50/40 flex items-center justify-between gap-2.5"
                  >
                    <div className="min-w-0">
                      <p className="font-bold text-sm text-slate-900 truncate">{sender.name}</p>
                      <p className="text-[11px] text-slate-500">@{sender.username} muốn kết bạn với bạn</p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onRespondFriendRequest(fr.id, 'accepted')}
                        className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Đồng ý</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onRespondFriendRequest(fr.id, 'declined')}
                        className="px-2.5 py-1.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-semibold"
                      >
                        Từ chối
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* TAB 4: CHAT 1-1 VỚI BẠN BÈ + ICON MẶT CƯỜI MÀU VÀNG */}
        {subTab === 'chat' && chatPeer && (
          <>
            <div className="flex-1 overflow-y-auto p-4 space-y-2.5 bg-slate-50">
              {conversation.length === 0 ? (
                <div className="text-center py-10 text-xs text-slate-400">
                  Hai bạn đã kết nối! Hãy gửi lời chào hoặc icon mặt cười 😊 để bắt đầu trò chuyện.
                </div>
              ) : (
                conversation.map((m) => {
                  const mine = m.fromId === currentUser.id;
                  return (
                    <div key={m.id} className={`flex flex-col ${mine ? 'items-end' : 'items-start'}`}>
                      <div
                        className={`max-w-[84%] px-3.5 py-2.5 rounded-2xl text-[13.5px] sm:text-sm leading-[1.6] tracking-[0.005em] whitespace-pre-line break-words ${
                          mine
                            ? 'bg-emerald-100/95 border border-emerald-300 text-slate-900 font-medium rounded-br-sm'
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
                        <span className="text-[10px] text-slate-400">
                          {new Date(m.createdAt).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                        {(onDeleteMessageForMe || (mine && onRecallMessage)) && (
                          <button
                            type="button"
                            onClick={() => setPendingRecallMsg(m)}
                            className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-slate-400 hover:text-rose-600 transition"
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
              <div ref={bottomRef} />
            </div>

            {showEmojiBar && (
              <div className="px-3 py-2 bg-amber-50 border-t border-amber-200 flex items-center justify-around gap-1">
                {YELLOW_SMILEY_ICONS.map((ic) => (
                  <button
                    key={ic.id}
                    type="button"
                    onClick={() => handleSendSmileyQuick(ic.emoji)}
                    title={ic.label}
                    className="w-9 h-9 rounded-xl bg-white hover:bg-amber-100 border border-amber-200 text-xl flex items-center justify-center transition hover:scale-110"
                  >
                    {ic.emoji}
                  </button>
                ))}
              </div>
            )}

            <form onSubmit={handleSendChat} className="p-3 bg-white border-t border-slate-200 flex items-end gap-2">
              <button
                type="button"
                onClick={() => setShowEmojiBar((v) => !v)}
                title="Chọn icon mặt cười màu vàng"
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
                placeholder={`Nhắn tin cho ${chatPeer.name}... (nhập tin nhắn dài thoải mái)`}
                className="flex-1 bg-slate-100 rounded-xl px-3.5 py-2 text-xs sm:text-sm leading-relaxed resize-none focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
              <button
                type="submit"
                disabled={!msgText.trim()}
                className="p-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-50 text-white shrink-0 transition"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </>
        )}
      </div>

      {/* Hộp thoại xác nhận Xoá / Thu hồi tin nhắn */}
      {pendingRecallMsg && (() => {
        const isMineMsg = pendingRecallMsg.fromId === currentUser.id;
        const canRecallNow = isMineMsg && isWithin48Hours(pendingRecallMsg) && Boolean(onRecallMessage);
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
                      onRecallMessage(targetId);
                    }}
                    className="w-full py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 transition"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Thu hồi (với tất cả mọi người)</span>
                  </button>
                )}

                {onDeleteMessageForMe && (
                  <button
                    type="button"
                    onClick={() => {
                      const targetId = pendingRecallMsg.id;
                      setPendingRecallMsg(null);
                      onDeleteMessageForMe(targetId);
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
