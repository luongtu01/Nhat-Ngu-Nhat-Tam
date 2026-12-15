import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Users, Plus, BookOpen, Lock, Sparkles, ArrowLeft, UserPlus,
  Check, X, Send, Trash2, LogOut, Clock, ChevronRight, RotateCcw
} from 'lucide-react';
import { getEffectiveSystemRole, isSuperOrDeputy, isValidGroupName } from '../lib/constants';
import { isUserOnlineNow } from '../lib/realtimeSyncService';
import { AiTutorTab } from './AiTutorTab';

const RECALL_WINDOW_MS = 48 * 60 * 60 * 1000;

function isGroupMsgWithin48Hours(msg) {
  if (!msg) return false;
  const ts = typeof msg.ts === 'number' ? msg.ts : new Date(msg.createdAt || 0).getTime();
  if (!ts || Number.isNaN(ts)) return false;
  return Date.now() - ts <= RECALL_WINDOW_MS;
}

export function GroupsTab({
  t,
  activeTheme,
  currentUser,
  users,
  acceptedFriendIds,
  groups,
  onCreateGroup,
  onInviteFriendToGroup,
  onRespondGroupInvite,
  onRequestJoinGroup,
  onRespondJoinRequest,
  onSendGroupMessage,
  onRecallGroupMessage,
  onDeleteGroupMessageForMe,
  onLeaveGroup,
  onDeleteGroup,
  onViewProfile,
  // Gia sư Ngọc Lâm props (chỉ Super Admin / Phó Super Admin mở được chức năng thật)
  aiMode,
  setAiMode,
  aiInput,
  setAiInput,
  aiLoading,
  aiMessages,
  onSendAi,
  onQuickLookup,
  onSaveVocab
}) {
  const [view, setView] = useState('hub'); // 'hub' | 'tutor' | 'group_detail'
  const [listTab, setListTab] = useState('my'); // 'my' | 'discover' | 'invites'
  const [activeGroupId, setActiveGroupId] = useState(null);

  // Create group form
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [groupName, setGroupName] = useState('');
  const [groupDesc, setGroupDesc] = useState('');
  const [nameError, setNameError] = useState('');

  // Inside group state
  const [showInvitePanel, setShowInvitePanel] = useState(false);
  const [groupMsgText, setGroupMsgText] = useState('');
  const [pendingRecallGroupMsg, setPendingRecallGroupMsg] = useState(null);
  const msgEndRef = useRef(null);

  const gt = t.groups;
  const canUseTutorNow = isSuperOrDeputy(getEffectiveSystemRole(currentUser));
  const primaryBtn = activeTheme?.primaryBtnClass || 'bg-rose-600 hover:bg-rose-700 text-white';
  const cardCls = activeTheme?.cardClass || 'bg-white/95 border-slate-200';

  const myGroups = useMemo(
    () => groups.filter((g) => (g.memberIds || []).includes(currentUser.id)),
    [groups, currentUser.id]
  );

  const discoverGroups = useMemo(
    () => groups.filter((g) => !(g.memberIds || []).includes(currentUser.id)),
    [groups, currentUser.id]
  );

  const myInvites = useMemo(
    () => groups.filter((g) => (g.invitedUserIds || []).includes(currentUser.id)),
    [groups, currentUser.id]
  );

  const activeGroup = useMemo(
    () => groups.find((g) => g.id === activeGroupId) || null,
    [groups, activeGroupId]
  );

  const friendsList = useMemo(
    () => users.filter((u) => acceptedFriendIds.has(u.id) && u.accessStatus !== 'revoked'),
    [users, acceptedFriendIds]
  );

  useEffect(() => {
    if (view === 'group_detail' && msgEndRef.current) {
      msgEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [activeGroup?.messages?.length, view]);

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    setNameError('');
    const cleaned = groupName.trim();
    if (!isValidGroupName(cleaned)) {
      setNameError(gt.invalidNameError);
      return;
    }
    const createdId = onCreateGroup(cleaned, groupDesc.trim());
    setGroupName('');
    setGroupDesc('');
    setShowCreateForm(false);
    if (createdId) {
      setActiveGroupId(createdId);
      setView('group_detail');
    }
  };

  const handleSendMsg = (e) => {
    e.preventDefault();
    if (!activeGroup || !groupMsgText.trim()) return;
    onSendGroupMessage(activeGroup.id, groupMsgText.trim());
    setGroupMsgText('');
  };

  // =========================================================================
  // GIAO DIỆN RIÊNG BIỆT 1: GIA SƯ NGỌC LÂM (Req 4 & 5)
  // =========================================================================
  if (view === 'tutor') {
    return (
      <div className="max-w-2xl mx-auto space-y-3">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setView('hub')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-white border border-slate-200 px-3 py-1.5 rounded-xl shadow-xs"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.common.back}</span>
          </button>
          {canUseTutorNow && (
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-purple-100 text-purple-800">
              {gt.adminPreviewBadge}
            </span>
          )}
        </div>

        {canUseTutorNow ? (
          <AiTutorTab
            t={t}
            aiMode={aiMode}
            setAiMode={setAiMode}
            aiInput={aiInput}
            setAiInput={setAiInput}
            aiLoading={aiLoading}
            aiMessages={aiMessages}
            onSendAi={onSendAi}
            onQuickLookup={onQuickLookup}
            onSaveVocab={onSaveVocab}
          />
        ) : (
          <div className={`rounded-2xl p-8 sm:p-10 border shadow-sm text-center space-y-4 ${cardCls}`}>
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-rose-100 to-amber-100 border border-rose-200 flex items-center justify-center">
              <Clock className="w-8 h-8 text-rose-600" />
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-extrabold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{gt.comingSoonBadge}</span>
            </div>
            <h2 className="font-extrabold text-slate-900 text-lg sm:text-xl">
              {gt.tutorCardTitle} — {gt.comingSoonTitle}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
              {gt.comingSoonDesc}
            </p>
            <button
              type="button"
              onClick={() => setView('hub')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${primaryBtn}`}
            >
              {t.common.back}
            </button>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // GIAO DIỆN RIÊNG BIỆT 2: CHI TIẾT NHÓM HỌC TẬP (CHAT, MỜI BẠN, DUYỆT YÊU CẦU)
  // =========================================================================
  if (view === 'group_detail' && activeGroup) {
    const isOwner = activeGroup.ownerId === currentUser.id;
    const members = (activeGroup.memberIds || [])
      .map((uid) => users.find((u) => u.id === uid))
      .filter(Boolean);
    const pendingJoiners = (activeGroup.pendingRequestIds || [])
      .map((uid) => users.find((u) => u.id === uid))
      .filter(Boolean);
    const invitableFriends = friendsList.filter(
      (f) => !(activeGroup.memberIds || []).includes(f.id)
    );
    const messages = Array.isArray(activeGroup.messages) ? activeGroup.messages : [];

    return (
      <div className="max-w-3xl mx-auto space-y-4">
        <div className={`rounded-2xl p-4 border shadow-xs space-y-3 ${cardCls}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setView('hub');
                setShowInvitePanel(false);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-xl"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{t.common.back}</span>
            </button>

            <div className="flex items-center gap-2 flex-wrap">
              {isOwner && (
                <button
                  type="button"
                  onClick={() => setShowInvitePanel((v) => !v)}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition ${primaryBtn}`}
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>{gt.inviteFriendBtn}</span>
                </button>
              )}
              {isOwner ? (
                <button
                  type="button"
                  onClick={() => {
                    onDeleteGroup(activeGroup.id);
                    setView('hub');
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{gt.deleteGroupBtn}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    onLeaveGroup(activeGroup.id);
                    setView('hub');
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-700 text-xs font-bold"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>{gt.leaveGroupBtn}</span>
                </button>
              )}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="font-extrabold text-slate-900 text-base sm:text-lg">{activeGroup.name}</h2>
              {isOwner && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                  {gt.ownerBadge}
                </span>
              )}
            </div>
            {activeGroup.description && (
              <p className="text-xs text-slate-600 mt-0.5">{activeGroup.description}</p>
            )}
          </div>

          {/* Danh sách thành viên */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="text-[11px] font-bold text-slate-500 mr-1">
              {members.length} {gt.membersLabel}:
            </span>
            {members.map((mem) => (
              <button
                key={mem.id}
                type="button"
                onClick={() => onViewProfile(mem)}
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800"
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    isUserOnlineNow(mem) ? 'bg-emerald-500' : 'bg-slate-300'
                  }`}
                />
                <span>{mem.name}</span>
              </button>
            ))}
          </div>

          {/* Mời bạn bè vào nhóm (chỉ trưởng nhóm, bạn bè phải chấp nhận) */}
          {isOwner && showInvitePanel && (
            <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2.5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-indigo-950">{gt.inviteModalTitle}</p>
                <button
                  type="button"
                  onClick={() => setShowInvitePanel(false)}
                  className="text-slate-400 hover:text-slate-700"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {invitableFriends.length === 0 ? (
                <p className="text-xs text-slate-500">{gt.noFriendsToInvite}</p>
              ) : (
                <div className="space-y-1.5">
                  {invitableFriends.map((friend) => {
                    const alreadyInvited = (activeGroup.invitedUserIds || []).includes(friend.id);
                    return (
                      <div
                        key={friend.id}
                        className="p-2 rounded-xl bg-white border border-indigo-100 flex items-center justify-between gap-2 text-xs"
                      >
                        <div className="min-w-0">
                          <span className="font-bold text-slate-900">{friend.name}</span>
                          <span className="text-slate-400 ml-1.5">@{friend.username}</span>
                        </div>
                        {alreadyInvited ? (
                          <span className="text-[11px] font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">
                            {gt.invitedStatus}
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onInviteFriendToGroup(activeGroup.id, friend.id)}
                            className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[11px]"
                          >
                            {gt.inviteFriendBtn}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Duyệt yêu cầu xin tham gia nhóm (dành cho Trưởng nhóm) */}
          {isOwner && pendingJoiners.length > 0 && (
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 space-y-2">
              <p className="text-xs font-bold text-amber-950">
                {gt.pendingRequestsTitle} ({pendingJoiners.length})
              </p>
              <div className="space-y-1.5">
                {pendingJoiners.map((reqUser) => (
                  <div
                    key={reqUser.id}
                    className="p-2 rounded-xl bg-white border border-amber-100 flex items-center justify-between gap-2 text-xs"
                  >
                    <button
                      type="button"
                      onClick={() => onViewProfile(reqUser)}
                      className="font-bold text-slate-900 hover:underline truncate"
                    >
                      {reqUser.name} <span className="font-normal text-slate-400">@{reqUser.username}</span>
                    </button>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onRespondJoinRequest(activeGroup.id, reqUser.id, true)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px]"
                      >
                        <Check className="w-3 h-3" />
                        <span>{gt.approveBtn}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onRespondJoinRequest(activeGroup.id, reqUser.id, false)}
                        className="px-2.5 py-1 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold text-[11px]"
                      >
                        {gt.rejectBtn}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Khung thảo luận nhóm */}
        <div className={`rounded-2xl border shadow-xs overflow-hidden flex flex-col h-[60dvh] ${cardCls}`}>
          <div className="flex-1 overflow-y-auto p-4 space-y-2.5 bg-slate-50/70">
            {messages.length === 0 ? (
              <div className="py-12 text-center text-xs text-slate-400">
                {gt.chatPlaceholder}
              </div>
            ) : (
              messages.map((m) => {
                const mine = m.senderId === currentUser.id;
                return (
                  <div key={m.id} className={`flex flex-col ${mine ? 'items-end' : 'items-start'}`}>
                    {!mine && (
                      <span className="text-[10px] font-bold text-slate-500 px-1 mb-0.5">
                        {m.senderName}
                      </span>
                    )}
                    <div
                      className={`max-w-[84%] px-3.5 py-2 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-line break-words ${
                        mine
                          ? `${primaryBtn} rounded-br-sm`
                          : 'bg-white border border-slate-200 text-slate-800 rounded-bl-sm'
                      }`}
                    >
                      {m.text}
                    </div>
                    {(onDeleteGroupMessageForMe || (mine && onRecallGroupMessage)) && (
                      <button
                        type="button"
                        onClick={() => setPendingRecallGroupMsg(m)}
                        className="mt-0.5 px-1 inline-flex items-center gap-0.5 text-[10px] font-semibold text-slate-400 hover:text-rose-600 transition"
                        title={mine && isGroupMsgWithin48Hours(m) ? 'Thu hồi / Xoá tin nhắn' : 'Xoá tin nhắn'}
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Xoá</span>
                      </button>
                    )}
                  </div>
                );
              })
            )}
            <div ref={msgEndRef} />
          </div>

          <form onSubmit={handleSendMsg} className="p-3 bg-white border-t border-slate-200 flex items-end gap-2">
            <textarea
              rows={4}
              maxLength={2000}
              value={groupMsgText}
              onChange={(e) => setGroupMsgText(e.target.value)}
              onKeyDown={(e) => {
                if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                  e.preventDefault();
                  handleSendMsg(e);
                }
              }}
              placeholder={gt.chatPlaceholder}
              className="flex-1 bg-slate-100 rounded-xl px-3.5 py-2 text-xs sm:text-sm leading-relaxed resize-none focus:outline-none focus:ring-2 focus:ring-rose-500"
            />
            <button
              type="submit"
              disabled={!groupMsgText.trim()}
              className={`p-2.5 rounded-xl disabled:opacity-50 shrink-0 transition ${primaryBtn}`}
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Hộp thoại xác nhận Xoá / Thu hồi tin nhắn nhóm */}
        {pendingRecallGroupMsg && (() => {
          const isMineMsg = pendingRecallGroupMsg.senderId === currentUser.id;
          const canRecallNow = isMineMsg && isGroupMsgWithin48Hours(pendingRecallGroupMsg) && Boolean(onRecallGroupMessage);
          return (
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Xác nhận xoá tin nhắn nhóm"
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
                          ? 'Trong vòng 48 giờ, bạn có thể thu hồi với tất cả thành viên hoặc chỉ xoá ở phía mình'
                          : 'Tin nhắn sẽ biến mất hoàn toàn trên giao diện của bạn'}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPendingRecallGroupMsg(null)}
                    className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1">
                  <p className="line-clamp-3 whitespace-pre-line break-words font-medium text-slate-900">
                    “{pendingRecallGroupMsg.text}”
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
                        const targetId = pendingRecallGroupMsg.id;
                        setPendingRecallGroupMsg(null);
                        onRecallGroupMessage(activeGroup.id, targetId);
                      }}
                      className="w-full py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 transition"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Thu hồi (với tất cả mọi người)</span>
                    </button>
                  )}

                  {onDeleteGroupMessageForMe && (
                    <button
                      type="button"
                      onClick={() => {
                        const targetId = pendingRecallGroupMsg.id;
                        setPendingRecallGroupMsg(null);
                        onDeleteGroupMessageForMe(activeGroup.id, targetId);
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
                    onClick={() => setPendingRecallGroupMsg(null)}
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

  // =========================================================================
  // MÀN HÌNH CHÍNH TAB "NHÓM": THẺ GIA SƯ NGỌC LÂM + TẠO NHÓM & DANH SÁCH NHÓM
  // =========================================================================
  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {/* Header tab Nhóm */}
      <div className={`rounded-2xl p-4 sm:p-5 border shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${cardCls}`}>
        <div>
          <h2 className="font-extrabold text-slate-900 text-base sm:text-lg flex items-center gap-2">
            <Users className="w-5 h-5 text-rose-600" />
            <span>{gt.title}</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">{gt.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => {
            setShowCreateForm((v) => !v);
            setNameError('');
          }}
          className={`shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition ${primaryBtn}`}
        >
          <Plus className="w-4 h-4" />
          <span>{gt.createGroupBtn}</span>
        </button>
      </div>

      {/* Form Tạo nhóm mới (tên nhóm không chứa ký tự đặc biệt) */}
      {showCreateForm && (
        <form onSubmit={handleCreateSubmit} className={`rounded-2xl p-4 sm:p-5 border shadow-sm space-y-3 ${cardCls}`}>
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-900 text-sm">{gt.createGroupBtn}</h3>
            <button type="button" onClick={() => setShowCreateForm(false)} className="text-slate-400 hover:text-slate-700">
              <X className="w-4 h-4" />
            </button>
          </div>

          {nameError && (
            <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
              {nameError}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">{gt.groupNameLabel} *</label>
            <input
              type="text"
              required
              maxLength={50}
              value={groupName}
              onChange={(e) => {
                // Tự động lọc bỏ ký tự đặc biệt ngay khi nhập
                const cleaned = e.target.value.replace(/[^\p{L}\p{N}\s]/gu, '');
                setGroupName(cleaned);
                setNameError('');
              }}
              placeholder={gt.groupNamePlaceholder}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">{gt.groupDescLabel}</label>
            <input
              type="text"
              maxLength={160}
              value={groupDesc}
              onChange={(e) => setGroupDesc(e.target.value)}
              placeholder={gt.groupDescPlaceholder}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowCreateForm(false)}
              className="px-3.5 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold"
            >
              {t.common.cancel}
            </button>
            <button type="submit" className={`px-4 py-2 rounded-xl text-xs font-bold ${primaryBtn}`}>
              {gt.createSubmitBtn}
            </button>
          </div>
        </form>
      )}

      {/* THẺ MỞ GIAO DIỆN RIÊNG BIỆT: GIA SƯ NGỌC LÂM */}
      <button
        type="button"
        onClick={() => setView('tutor')}
        className="w-full text-left rounded-2xl p-4 sm:p-5 bg-gradient-to-r from-slate-900 via-indigo-950 to-rose-900 text-white shadow-md hover:opacity-95 transition flex items-center justify-between gap-3"
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
            <BookOpen className="w-6 h-6 text-amber-300" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-extrabold text-sm sm:text-base">{gt.tutorCardTitle}</h3>
              {canUseTutorNow ? (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-400/20 text-emerald-200 border border-emerald-400/30">
                  Admin Preview
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-200 border border-amber-300/30">
                  <Lock className="w-3 h-3" />
                  <span>{gt.comingSoonBadge}</span>
                </span>
              )}
            </div>
            <p className="text-xs text-slate-200 mt-0.5 line-clamp-2">{gt.tutorCardDesc}</p>
          </div>
        </div>
        <ChevronRight className="w-5 h-5 text-white/70 shrink-0" />
      </button>

      {/* Thanh chuyển đổi Nhóm của tôi / Khám phá / Lời mời */}
      <div className={`rounded-2xl p-2 border shadow-xs grid grid-cols-3 gap-1.5 text-xs font-bold ${cardCls}`}>
        <button
          type="button"
          onClick={() => setListTab('my')}
          className={`py-2 rounded-xl transition ${listTab === 'my' ? primaryBtn : 'text-slate-600 hover:bg-slate-100'}`}
        >
          {gt.myGroupsTab} ({myGroups.length})
        </button>
        <button
          type="button"
          onClick={() => setListTab('discover')}
          className={`py-2 rounded-xl transition ${listTab === 'discover' ? primaryBtn : 'text-slate-600 hover:bg-slate-100'}`}
        >
          {gt.discoverTab} ({discoverGroups.length})
        </button>
        <button
          type="button"
          onClick={() => setListTab('invites')}
          className={`py-2 rounded-xl transition relative ${listTab === 'invites' ? primaryBtn : 'text-slate-600 hover:bg-slate-100'}`}
        >
          <span>{gt.invitesTab} ({myInvites.length})</span>
        </button>
      </div>

      {/* TAB A: NHÓM CỦA TÔI */}
      {listTab === 'my' && (
        myGroups.length === 0 ? (
          <div className={`rounded-2xl p-8 border text-center text-xs text-slate-500 ${cardCls}`}>
            {gt.noGroupsYet}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {myGroups.map((g) => {
              const isOwner = g.ownerId === currentUser.id;
              const pendingCnt = (g.pendingRequestIds || []).length;
              return (
                <div key={g.id} className={`rounded-2xl p-4 border shadow-xs flex flex-col justify-between gap-3 ${cardCls}`}>
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-sm text-slate-900 truncate">{g.name}</span>
                      {isOwner && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 shrink-0">
                          {gt.ownerBadge}
                        </span>
                      )}
                    </div>
                    {g.description && <p className="text-xs text-slate-500 line-clamp-2">{g.description}</p>}
                    <p className="text-[11px] text-slate-500">
                      {(g.memberIds || []).length} {gt.membersLabel}
                      {isOwner && pendingCnt > 0 ? ` • +${pendingCnt} ${gt.requestedBtn}` : ''}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveGroupId(g.id);
                      setView('group_detail');
                    }}
                    className={`w-full py-2 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1 ${primaryBtn}`}
                  >
                    <span>{gt.openGroupBtn}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        )
      )}

      {/* TAB B: KHÁM PHÁ NHÓM (XIN THAM GIA CHỜ DUYỆT) */}
      {listTab === 'discover' && (
        discoverGroups.length === 0 ? (
          <div className={`rounded-2xl p-8 border text-center text-xs text-slate-500 ${cardCls}`}>
            {gt.noGroupsYet}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {discoverGroups.map((g) => {
              const requested = (g.pendingRequestIds || []).includes(currentUser.id);
              const invited = (g.invitedUserIds || []).includes(currentUser.id);
              return (
                <div key={g.id} className={`rounded-2xl p-4 border shadow-xs flex flex-col justify-between gap-3 ${cardCls}`}>
                  <div className="space-y-1">
                    <h3 className="font-bold text-sm text-slate-900">{g.name}</h3>
                    {g.description && <p className="text-xs text-slate-500 line-clamp-2">{g.description}</p>}
                    <p className="text-[11px] text-slate-500">
                      {(g.memberIds || []).length} {gt.membersLabel}
                    </p>
                  </div>
                  {invited ? (
                    <button
                      type="button"
                      onClick={() => onRespondGroupInvite(g.id, true)}
                      className="w-full py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                    >
                      {gt.acceptInviteBtn}
                    </button>
                  ) : requested ? (
                    <div className="w-full py-2 rounded-xl bg-slate-100 text-slate-500 text-xs font-semibold text-center">
                      {gt.requestedBtn}
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onRequestJoinGroup(g.id)}
                      className={`w-full py-2 rounded-xl text-xs font-bold ${primaryBtn}`}
                    >
                      {gt.requestJoinBtn}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )
      )}

      {/* TAB C: LỜI MỜI VÀO NHÓM (CHẤP NHẬN / TỪ CHỐI) */}
      {listTab === 'invites' && (
        myInvites.length === 0 ? (
          <div className={`rounded-2xl p-8 border text-center text-xs text-slate-500 ${cardCls}`}>
            {gt.noInvitesYet}
          </div>
        ) : (
          <div className="space-y-2.5">
            {myInvites.map((g) => {
              const owner = users.find((u) => u.id === g.ownerId);
              return (
                <div
                  key={g.id}
                  className={`rounded-2xl p-4 border shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${cardCls}`}
                >
                  <div>
                    <h3 className="font-bold text-sm text-slate-900">{g.name}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {gt.ownerBadge}: <strong>{owner?.name || g.ownerName || 'Admin'}</strong> • {(g.memberIds || []).length} {gt.membersLabel}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onRespondGroupInvite(g.id, true)}
                      className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>{gt.acceptInviteBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onRespondGroupInvite(g.id, false)}
                      className="px-3.5 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-semibold"
                    >
                      {gt.declineInviteBtn}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )
      )}
    </div>
  );
}
