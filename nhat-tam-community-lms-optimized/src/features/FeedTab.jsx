import React, { useState, useRef, useEffect, memo } from 'react';
import {
  Send, MessageSquare, User, Trash2, Smile,
  HeartHandshake, Users, UserPlus, Loader2,
  AlertCircle, Image as ImageIcon, X
} from 'lucide-react';
import {
  MEMBER_TYPE_BADGE_CLASS,
  POST_REACTION_ICONS,
  SYSTEM_ROLES,
  getMemberTypeLabel,
  isSuperOrDeputy
} from '../lib/constants';
import {
  IMAGE_LIMITS, getImageQuotaStatus, processAndModerateImage, recordUploadedImages
} from '../lib/imageUtils';
import { isUserOnlineNow } from '../lib/realtimeSyncService';

function getCommunityRoleLabel(user, fallbackBadge, t) {
  if (
    user?.systemRole === SYSTEM_ROLES.SUPER_ADMIN ||
    user?.systemRole === SYSTEM_ROLES.DEPUTY_SUPER_ADMIN ||
    user?.systemRole === SYSTEM_ROLES.ADMIN
  ) {
    return 'Admin';
  }
  if (
    fallbackBadge === 'Super Admin' ||
    fallbackBadge === 'Phó Super Admin' ||
    fallbackBadge === 'Admin Học vụ' ||
    fallbackBadge === 'Admin'
  ) {
    return 'Admin';
  }
  if (user?.memberType) {
    return getMemberTypeLabel(user.memberType, t);
  }
  return t?.common?.member || fallbackBadge || 'Thành viên';
}

// Memoize từng bài viết để khi user khác online/offline hoặc reload trang không gây giật, rung, lag trên bài viết đang đọc
const PostCard = memo(function PostCard({
  post,
  authorObj,
  t,
  ft,
  activeTheme,
  cardCls,
  badgeCls,
  primaryBtn,
  currentUser,
  currentUserKey,
  isFriendWithAuthor,
  openPickerPostId,
  setOpenPickerPostId,
  confirmDeleteId,
  setConfirmDeleteId,
  commentInput,
  onChangeCommentInput,
  onSubmitComment,
  onDeletePost,
  onToggleReaction,
  onOpenChatWithUser,
  onSendFriendRequest,
  onOpenAuthorProfile,
  onOpenLightbox
}) {
  const displayAuthorName = authorObj?.name || post.author || 'Thành viên';
  const isAdminAuthor =
    authorObj?.systemRole === SYSTEM_ROLES.SUPER_ADMIN ||
    authorObj?.systemRole === SYSTEM_ROLES.DEPUTY_SUPER_ADMIN ||
    authorObj?.systemRole === SYSTEM_ROLES.ADMIN ||
    post.roleBadge === 'Admin';
  const memberTypeKey = authorObj?.memberType || '';
  const memberTypeLabel = memberTypeKey ? getMemberTypeLabel(memberTypeKey, t) : '';
  const displayBadge = getCommunityRoleLabel(authorObj, post.roleBadge, t);

  const avatarSrc = authorObj?.avatarUrl || post.authorAvatar || '';
  const authorOnline = isUserOnlineNow(authorObj);
  const isOwnPost =
    post.authorId === currentUser.id ||
    (Boolean(post.authorUsername) && post.authorUsername === currentUser.username);
  const allowDelete = isSuperOrDeputy(currentUser.systemRole) || isOwnPost;
  const reactions = post.reactions || {};
  const comments = Array.isArray(post.comments) ? post.comments : [];
  const images = Array.isArray(post.images) ? post.images : [];

  const myActiveIcon = POST_REACTION_ICONS.find((ic) => {
    const list = reactions[ic.id] || [];
    return list.includes(currentUserKey) || list.includes(currentUser.id);
  });

  return (
    <article id={`post-${post.id}`} className={`rounded-2xl p-4 shadow-xs border space-y-3 ${cardCls}`}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => onOpenAuthorProfile(post.authorId, post.authorUsername)}
            className="shrink-0 mt-0.5 relative"
          >
            {avatarSrc ? (
              <img
                src={avatarSrc}
                alt={displayAuthorName}
                decoding="async"
                className="w-9 h-9 rounded-xl object-cover border border-slate-200 bg-slate-100"
              />
            ) : (
              <div className={`w-9 h-9 rounded-xl font-bold text-sm flex items-center justify-center ${activeTheme?.softBtnClass || 'bg-rose-50 text-rose-700'}`}>
                {displayAuthorName.slice(0, 1).toUpperCase()}
              </div>
            )}
            {authorOnline && (
              <span
                className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white"
                title={t.common.online}
              />
            )}
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                type="button"
                onClick={() => onOpenAuthorProfile(post.authorId, post.authorUsername)}
                className="font-bold text-sm text-slate-900 hover:underline inline-flex items-center gap-1.5"
              >
                <span>{displayAuthorName}</span>
              </button>
              {isAdminAuthor ? (
                <>
                  <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${badgeCls}`}>
                    Admin
                  </span>
                  {memberTypeLabel && (
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${MEMBER_TYPE_BADGE_CLASS[memberTypeKey] || 'bg-slate-100 text-slate-700'}`}>
                      {memberTypeLabel}
                    </span>
                  )}
                </>
              ) : (
                <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${memberTypeKey ? (MEMBER_TYPE_BADGE_CLASS[memberTypeKey] || badgeCls) : badgeCls}`}>
                  {displayBadge}
                </span>
              )}
              <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                #{post.tag}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">{post.time}</p>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {!isOwnPost && authorObj && (
            isFriendWithAuthor ? (
              <button
                type="button"
                onClick={() => onOpenChatWithUser(authorObj.id)}
                title={t.notifications.goToChat}
                className="p-1.5 rounded-lg text-indigo-600 hover:bg-indigo-50 transition"
              >
                <MessageSquare className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onSendFriendRequest(authorObj.id)}
                title={ft.friendsBtn}
                className="p-1.5 rounded-lg text-emerald-600 hover:bg-emerald-50 transition"
              >
                <UserPlus className="w-3.5 h-3.5" />
              </button>
            )
          )}

          {allowDelete && (
            confirmDeleteId === post.id ? (
              <div className="inline-flex items-center gap-1 bg-rose-50 border border-rose-200 rounded-lg px-2 py-0.5">
                <button
                  type="button"
                  onClick={() => {
                    onDeletePost(post.id);
                    setConfirmDeleteId(null);
                  }}
                  className="text-[11px] font-bold text-rose-700 hover:underline"
                >
                  {t.common.delete}
                </button>
                <span className="text-slate-300">|</span>
                <button
                  type="button"
                  onClick={() => setConfirmDeleteId(null)}
                  className="text-[11px] text-slate-500 hover:text-slate-800"
                >
                  {t.common.cancel}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmDeleteId(post.id)}
                title={t.common.delete}
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )
          )}
        </div>
      </div>

      {post.content && (
        <p className="text-sm text-slate-800 leading-relaxed whitespace-pre-line break-words">
          {post.content}
        </p>
      )}

      {images.length > 0 && (
        <div className={`grid gap-2 ${images.length === 1 ? 'grid-cols-1' : 'grid-cols-2'}`}>
          {images.map((src, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => onOpenLightbox(src)}
              className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100 block text-left"
            >
              <img
                src={src}
                alt={`Post photo ${idx + 1}`}
                loading="lazy"
                decoding="async"
                className={`w-full object-cover hover:opacity-95 transition ${
                  images.length === 1 ? 'max-h-80' : 'h-44'
                }`}
              />
            </button>
          ))}
        </div>
      )}

      {/* Tương tác: chỉ icon, 👍 ❤️ đứng đầu, tối đa 1 icon/user */}
      <div className="pt-2 border-t border-slate-100 space-y-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            aria-label="Reactions"
            onClick={() =>
              setOpenPickerPostId((prev) => (prev === post.id ? null : post.id))
            }
            className={`w-9 h-8 rounded-full border flex items-center justify-center transition ${
              myActiveIcon
                ? 'bg-amber-100 border-amber-400 shadow-xs'
                : 'bg-amber-50 hover:bg-amber-100 border-amber-200 text-amber-600'
            }`}
          >
            {myActiveIcon ? (
              <span className="text-base leading-none">{myActiveIcon.emoji}</span>
            ) : (
              <Smile className="w-4 h-4 text-amber-600" />
            )}
          </button>

          {POST_REACTION_ICONS.map((ic) => {
            const userIds = reactions[ic.id] || [];
            if (userIds.length === 0) return null;
            const reactedByMe =
              userIds.includes(currentUserKey) || userIds.includes(currentUser.id);
            return (
              <button
                key={ic.id}
                type="button"
                onClick={() =>
                  setOpenPickerPostId((prev) => (prev === post.id ? null : post.id))
                }
                title={ic.label}
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold border transition ${
                  reactedByMe
                    ? 'bg-amber-100 border-amber-400 text-amber-900'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-amber-50'
                }`}
              >
                <span className="text-sm leading-none">{ic.emoji}</span>
                <span>{userIds.length}</span>
              </button>
            );
          })}

          <span className="ml-auto flex items-center gap-1 text-xs text-slate-500">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{comments.length} {ft.commentsCount}</span>
          </span>
        </div>

        {openPickerPostId === post.id && (
          <div className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-2xl bg-amber-50 border border-amber-200 shadow-sm">
            {POST_REACTION_ICONS.map((ic) => {
              const list = reactions[ic.id] || [];
              const active = list.includes(currentUserKey) || list.includes(currentUser.id);
              return (
                <button
                  key={ic.id}
                  type="button"
                  title={ic.label}
                  onClick={() => {
                    onToggleReaction(post.id, ic.id);
                    setOpenPickerPostId(null);
                  }}
                  className={`w-9 h-9 rounded-xl text-xl flex items-center justify-center transition hover:scale-110 ${
                    active ? 'bg-amber-200 ring-2 ring-amber-400' : 'bg-white hover:bg-amber-100'
                  }`}
                >
                  {ic.emoji}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Bình luận */}
      <div className="space-y-2 pt-1">
        {comments.map((c) => (
          <div id={`comment-${c.id}`} key={c.id} className="bg-slate-50 rounded-xl px-3 py-2 text-xs">
            <button
              type="button"
              onClick={() => onOpenAuthorProfile(c.authorId, c.authorUsername)}
              className="font-bold text-slate-800 hover:underline mr-1.5"
            >
              {c.author}:
            </button>
            <span className="text-slate-700 break-words">{c.text}</span>
          </div>
        ))}
        <div className="flex items-center gap-2 pt-1">
          <input
            type="text"
            value={commentInput}
            onChange={(e) => onChangeCommentInput(post.id, e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && onSubmitComment(post.id)}
            placeholder={ft.commentPlaceholder}
            className="flex-1 bg-slate-100 rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
          />
          <button
            type="button"
            onClick={() => onSubmitComment(post.id)}
            className={`p-2 rounded-xl ${primaryBtn}`}
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
});

export const FeedTab = memo(function FeedTab({
  t,
  activeTheme,
  posts,
  feedFocusTarget = null,
  postsLoading = false,
  postsSyncError = '',
  users,
  currentUser,
  pendingFriendCount,
  acceptedFriendIds,
  onAddPost,
  onDeletePost,
  onToggleReaction,
  onAddComment,
  onRecordViolation,
  onOpenFriendsModal,
  onOpenChatWithUser,
  onSendFriendRequest,
  onViewProfile,
  showToast
}) {
  const [newPostText, setNewPostText] = useState('');
  const [newPostTag, setNewPostTag] = useState('Hỏi đáp');
  const [pendingImages, setPendingImages] = useState([]);
  const [checkingImages, setCheckingImages] = useState(false);
  const [submittingPost, setSubmittingPost] = useState(false);
  const [commentInputs, setCommentInputs] = useState({});
  const [openPickerPostId, setOpenPickerPostId] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [lightboxImage, setLightboxImage] = useState(null);

  const imageInputRef = useRef(null);
  const ft = t.feed;

  // Khi user nhấn thông báo trong mục "Từ bạn bè", cuộn thẳng tới bài đăng gốc hoặc bình luận gốc và làm nổi bật
  useEffect(() => {
    if (!feedFocusTarget?.postId) return undefined;
    const timer = setTimeout(() => {
      const targetEl =
        (feedFocusTarget.commentId && document.getElementById(`comment-${feedFocusTarget.commentId}`)) ||
        document.getElementById(`post-${feedFocusTarget.postId}`);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        targetEl.classList.add('ring-2', 'ring-rose-500', 'bg-rose-50/80', 'transition-all');
        setTimeout(() => {
          targetEl.classList.remove('ring-2', 'ring-rose-500', 'bg-rose-50/80');
        }, 2800);
      }
    }, 180);
    return () => clearTimeout(timer);
  }, [feedFocusTarget]);

  const primaryBtn = activeTheme?.primaryBtnClass || 'bg-rose-600 hover:bg-rose-700 text-white';
  const cardCls = activeTheme?.cardClass || 'bg-white/95 border-slate-200';
  const bannerCls = activeTheme?.bannerClass || 'bg-gradient-to-br from-red-700 via-rose-700 to-amber-600 text-white';
  const badgeCls = activeTheme?.accentBadgeClass || 'bg-rose-50 text-rose-700 border-rose-200';

  const handleSelectImages = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (files.length === 0) return;

    const quota = getImageQuotaStatus(currentUser.id);
    const perPostRemaining = Math.max(0, IMAGE_LIMITS.MAX_PER_POST - pendingImages.length);
    const allowedSlots = Math.min(perPostRemaining, quota.remainingNow);
    if (allowedSlots <= 0) return;

    const filesToProcess = files.slice(0, allowedSlots);
    setCheckingImages(true);
    try {
      const approved = [];
      for (const file of filesToProcess) {
        const result = await processAndModerateImage(file, {
          maxDim: 900,
          quality: 0.72,
          squareCrop: false
        });
        if (!result.ok) {
          if (result.blocked && onRecordViolation) {
            onRecordViolation({
              userId: currentUser.id,
              userName: currentUser.name,
              username: currentUser.username,
              source: 'post_image',
              reason: result.reason,
              excerpt: newPostText.trim() || `File: ${file.name || 'image'}`
            });
          }
          if (showToast && result.blocked) {
            showToast(result.reason || 'Image blocked by community safety filter.');
          }
          continue;
        }
        approved.push(result.dataUrl);
      }

      if (approved.length > 0) {
        setPendingImages((prev) => [...prev, ...approved].slice(0, IMAGE_LIMITS.MAX_PER_POST));
      }
    } finally {
      setCheckingImages(false);
    }
  };

  const handleRemovePendingImage = (idx) => {
    setPendingImages((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmitPost = async (e) => {
    e.preventDefault();
    if ((!newPostText.trim() && pendingImages.length === 0) || submittingPost || checkingImages) return;

    const quota = getImageQuotaStatus(currentUser.id);
    const finalImages = pendingImages.slice(0, Math.min(IMAGE_LIMITS.MAX_PER_POST, quota.remainingNow));

    setSubmittingPost(true);
    try {
      const ok = await onAddPost(newPostText.trim(), newPostTag, finalImages);
      if (ok !== false) {
        if (finalImages.length > 0) {
          recordUploadedImages(currentUser.id, finalImages.length);
        }
        setNewPostText('');
        setPendingImages([]);
      }
    } finally {
      setSubmittingPost(false);
    }
  };

  const handleChangeCommentInput = (postId, value) => {
    setCommentInputs((prev) => ({ ...prev, [postId]: value }));
  };

  const handleComment = (postId) => {
    const text = (commentInputs[postId] || '').trim();
    if (!text) return;
    onAddComment(postId, text);
    setCommentInputs((prev) => ({ ...prev, [postId]: '' }));
  };

  const openAuthorProfile = (authorId, authorUsername) => {
    const u = users.find(
      (item) =>
        (authorId && item.id === authorId) ||
        (authorUsername && item.username === authorUsername)
    );
    if (u) onViewProfile(u);
  };

  const currentUserKey = currentUser.username || currentUser.id;
  const currentUserBadge = getCommunityRoleLabel(currentUser, null, t);
  const quotaNow = getImageQuotaStatus(currentUser.id);
  const canAttachMoreImages =
    pendingImages.length < IMAGE_LIMITS.MAX_PER_POST && quotaNow.remainingNow > 0;

  return (
    <div className="max-w-2xl mx-auto space-y-4">

      {postsSyncError && (
        <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <span>{postsSyncError}</span>
        </div>
      )}

      {/* Banner Logo & Slogan đồng bộ chủ đề */}
      <section className={`rounded-2xl p-4 sm:p-5 shadow-md space-y-3 ${bannerCls}`}>
        <div className="flex items-center gap-3.5">
          <div className="w-14 h-14 rounded-2xl bg-white p-1.5 shadow-md shrink-0 ring-2 ring-white/30">
            <img src="/logo.png" alt="Logo" className="w-full h-full object-contain rounded-xl" />
          </div>
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 border border-white/25 text-[11px] font-extrabold text-amber-100">
              <HeartHandshake className="w-3.5 h-3.5 shrink-0" />
              <span>{t.slogan}</span>
            </div>
            <h3 className="font-extrabold text-sm sm:text-base mt-1 leading-snug">
              {t.freeNoticeTitle}
            </h3>
          </div>
        </div>

        <p className="rounded-xl bg-white/12 border border-white/20 p-3 text-xs leading-relaxed text-white/95">
          {t.freeNoticeBody}
        </p>
      </section>

      {/* Khung đăng bài + Chia sẻ hình ảnh */}
      <form onSubmit={handleSubmitPost} className={`rounded-2xl p-4 shadow-xs border space-y-2.5 ${cardCls}`}>
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => onViewProfile(currentUser)}
            className="text-xs font-semibold text-slate-700 hover:opacity-80 inline-flex items-center gap-2"
          >
            {currentUser.avatarUrl ? (
              <img
                src={currentUser.avatarUrl}
                alt={currentUser.name}
                className="w-6 h-6 rounded-full object-cover border border-slate-200"
              />
            ) : (
              <User className="w-3.5 h-3.5 text-slate-500" />
            )}
            <span>
              {currentUser.name} •{' '}
              <span className={activeTheme?.subTitleClass || 'text-rose-600'}>{currentUserBadge}</span>
            </span>
          </button>

          <select
            value={newPostTag}
            onChange={(e) => setNewPostTag(e.target.value)}
            className="text-xs bg-slate-100 rounded-lg px-2 py-1 text-slate-700"
          >
            <option value="Hỏi đáp">{ft.tags.qa}</option>
            <option value="Thông báo">{ft.tags.notice}</option>
            <option value="Mẹo JLPT">{ft.tags.jlptTip}</option>
            <option value="社会福祉士">{ft.tags.shakai}</option>
            <option value="介護福祉士">{ft.tags.kaigo}</option>
          </select>
        </div>

        <textarea
          rows={3}
          maxLength={5000}
          value={newPostText}
          onChange={(e) => setNewPostText(e.target.value)}
          placeholder={ft.newPostPlaceholder}
          className="w-full rounded-xl border border-slate-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
        />

        {pendingImages.length > 0 && (
          <div className="grid grid-cols-2 gap-2">
            {pendingImages.map((src, idx) => (
              <div key={idx} className="relative rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                <img src={src} alt={`Preview ${idx + 1}`} className="w-full h-36 object-cover" />
                <button
                  type="button"
                  onClick={() => handleRemovePendingImage(idx)}
                  aria-label={t.common.delete}
                  className="absolute top-1.5 right-1.5 p-1 rounded-full bg-slate-900/75 text-white hover:bg-rose-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between gap-2 pt-0.5">
          <div>
            <input
              ref={imageInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/*"
              multiple
              onChange={handleSelectImages}
              className="hidden"
            />
            <button
              type="button"
              disabled={!canAttachMoreImages || checkingImages}
              onClick={() => imageInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-45 text-slate-700 text-xs font-semibold transition"
            >
              {checkingImages ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-rose-600" />
              ) : (
                <ImageIcon className="w-3.5 h-3.5 text-emerald-600" />
              )}
              <span>{checkingImages ? ft.checkingImages : ft.addImage}</span>
            </button>
          </div>

          <button
            type="submit"
            disabled={submittingPost || checkingImages || (!newPostText.trim() && pendingImages.length === 0)}
            className={`inline-flex items-center gap-1.5 disabled:opacity-45 text-xs font-bold px-4 py-2 rounded-xl transition ${primaryBtn}`}
          >
            {submittingPost ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Send className="w-3.5 h-3.5" />
            )}
            <span>{submittingPost ? ft.posting : ft.postBtn}</span>
          </button>
        </div>
      </form>

      {/* Danh sách bài viết (chỉ hiện loading ở lần nạp đầu tiên khi posts rỗng -> chống giật/rung hoàn toàn) */}
      {postsLoading && posts.length === 0 ? (
        <div className={`rounded-2xl p-8 border flex flex-col items-center justify-center gap-2 text-xs text-slate-500 ${cardCls}`}>
          <Loader2 className="w-6 h-6 text-rose-600 animate-spin" />
          <span>{t.common.loading}</span>
        </div>
      ) : posts.length === 0 ? (
        <div className={`rounded-2xl p-8 border text-center space-y-1.5 ${cardCls}`}>
          <p className="font-bold text-sm text-slate-800">{ft.emptyTitle}</p>
          <p className="text-xs text-slate-500">{ft.emptyDesc}</p>
        </div>
      ) : (
        posts.map((post) => {
          const authorObj = users.find(
            (u) =>
              (post.authorId && u.id === post.authorId) ||
              (post.authorUsername && u.username === post.authorUsername)
          );
          return (
            <PostCard
              key={post.id}
              post={post}
              authorObj={authorObj}
              t={t}
              ft={ft}
              activeTheme={activeTheme}
              cardCls={cardCls}
              badgeCls={badgeCls}
              primaryBtn={primaryBtn}
              currentUser={currentUser}
              currentUserKey={currentUserKey}
              isFriendWithAuthor={authorObj ? acceptedFriendIds.has(authorObj.id) : false}
              openPickerPostId={openPickerPostId}
              setOpenPickerPostId={setOpenPickerPostId}
              confirmDeleteId={confirmDeleteId}
              setConfirmDeleteId={setConfirmDeleteId}
              commentInput={commentInputs[post.id] || ''}
              onChangeCommentInput={handleChangeCommentInput}
              onSubmitComment={handleComment}
              onDeletePost={onDeletePost}
              onToggleReaction={onToggleReaction}
              onOpenChatWithUser={onOpenChatWithUser}
              onSendFriendRequest={onSendFriendRequest}
              onOpenAuthorProfile={openAuthorProfile}
              onOpenLightbox={setLightboxImage}
            />
          );
        })
      )}

      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-[80] bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxImage(null)}
            className="absolute top-4 right-4 pt-safe p-2 rounded-full bg-white/15 text-white hover:bg-white/25"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={lightboxImage}
            alt="Zoomed"
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[85dvh] rounded-2xl shadow-2xl object-contain"
          />
        </div>
      )}
    </div>
  );
});
