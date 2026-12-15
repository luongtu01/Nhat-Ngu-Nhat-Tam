import React, { useState, useRef, useEffect, useMemo, memo } from 'react';
import {
  Send, MessageSquare, User, Trash2, Smile,
  HeartHandshake, UserPlus, Loader2,
  AlertCircle, Image as ImageIcon, X, RefreshCw, ChevronDown
} from 'lucide-react';
import {
  MEMBER_TYPE_BADGE_CLASS,
  POST_REACTION_ICONS,
  canUserPinPosts,
  getEffectiveSystemRole,
  getMemberTypeLabel,
  isAnyAdminRole
} from '../lib/constants';
import {
  IMAGE_LIMITS, getImageQuotaStatus, processAndModerateImage, recordUploadedImages
} from '../lib/imageUtils';
import { isUserOnlineNow } from '../lib/realtimeSyncService';
import { loadLocalState, saveLocalState } from '../lib/storage';

function getCommunityRoleLabel(user, fallbackBadge, t) {
  if (user && isAnyAdminRole(getEffectiveSystemRole(user))) {
    return 'Admin';
  }
  if (
    fallbackBadge === 'Super Admin' ||
    fallbackBadge === 'Phó Super Admin' ||
    fallbackBadge === 'Admin Học vụ' ||
    fallbackBadge === 'Phó Admin' ||
    fallbackBadge === 'Admin'
  ) {
    return 'Admin';
  }
  if (user?.memberType) {
    return getMemberTypeLabel(user.memberType, t);
  }
  return t?.common?.member || fallbackBadge || 'Thành viên';
}

function getDisplayPostTag(rawTag, ft) {
  if (!rawTag || rawTag === 'Hỏi & đáp' || rawTag === 'Hỏi đáp') return ft.tags.qa;
  if (rawTag === 'Thông báo') return ft.tags.notice;
  if (rawTag === 'JLPT' || rawTag === 'Mẹo JLPT') return ft.tags.jlptTip;
  if (rawTag === '社会' || rawTag === '社会福祉士') return ft.tags.shakai;
  if (rawTag === '介護' || rawTag === '介護福祉士') return ft.tags.kaigo;
  return rawTag;
}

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
  commentInput,
  onChangeCommentInput,
  onSubmitComment,
  onRequestDeletePost,
  onRequestDeleteComment,
  onTogglePinPost,
  onToggleReaction,
  onOpenChatWithUser,
  onSendFriendRequest,
  onOpenAuthorProfile,
  onOpenLightbox
}) {
  const displayAuthorName = authorObj?.name || post.author || 'Thành viên';
  const isAdminAuthor =
    (authorObj && isAnyAdminRole(authorObj.systemRole)) ||
    post.roleBadge === 'Admin' ||
    post.roleBadge === 'Phó Admin';
  const memberTypeKey = authorObj?.memberType || '';
  const memberTypeLabel = memberTypeKey ? getMemberTypeLabel(memberTypeKey, t) : '';
  const displayBadge = getCommunityRoleLabel(authorObj, post.roleBadge, t);

  const avatarSrc = authorObj?.avatarUrl || post.authorAvatar || '';
  const authorOnline = isUserOnlineNow(authorObj);
  const isOwnPost =
    (Boolean(currentUser?.id) && post.authorId === currentUser.id) ||
    (Boolean(post.authorUsername) &&
      Boolean(currentUser?.username) &&
      post.authorUsername.toLowerCase() === currentUser.username.toLowerCase());
  // Phó Admin, Admin, Phó Super Admin, Super Admin có quyền quản lý / xóa tất cả bài đăng trên Cộng đồng
  const allowDelete = isAnyAdminRole(getEffectiveSystemRole(currentUser)) || isOwnPost;
  // Chỉ Super Admin, Phó Super Admin và Admin mới có quyền ghim bài đăng lên đầu trang Cộng đồng
  const allowPin = canUserPinPosts(currentUser);
  const isPinned = Boolean(post.pinned);

  const reactions = post.reactions || {};
  const comments = Array.isArray(post.comments) ? post.comments : [];
  const images = Array.isArray(post.images) ? post.images : [];

  const myActiveIcon = POST_REACTION_ICONS.find((ic) => {
    const list = reactions[ic.id] || [];
    return list.includes(currentUserKey) || list.includes(currentUser.id);
  });

  return (
    <article
      id={`post-${post.id}`}
      className={`rounded-2xl p-4 shadow-xs border space-y-3 ${
        isPinned ? 'ring-2 ring-amber-400/80 border-amber-300 bg-amber-50/30' : cardCls
      }`}
    >
      {isPinned && (
        <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-amber-200/80 text-[11px] font-extrabold text-amber-800">
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden="true">📌</span>
            <span>Bài đăng được ghim lên đầu trang</span>
          </span>
        </div>
      )}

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
              <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                #{getDisplayPostTag(post.tag, ft)}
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

          {allowPin && onTogglePinPost && (
            <button
              type="button"
              onClick={() => onTogglePinPost(post)}
              title={isPinned ? 'Bỏ ghim bài đăng' : 'Ghim bài đăng lên đầu trang'}
              aria-label={isPinned ? 'Bỏ ghim bài đăng' : 'Ghim bài đăng lên đầu trang'}
              className={`p-1.5 rounded-lg text-xs leading-none transition ${
                isPinned
                  ? 'bg-amber-200/90 ring-1 ring-amber-400 shadow-2xs'
                  : 'opacity-70 hover:opacity-100 hover:bg-amber-50'
              }`}
            >
              📌
            </button>
          )}

          {allowDelete && onRequestDeletePost && (
            <button
              type="button"
              data-native-delete-confirm="true"
              onClick={(e) => {
                e.stopPropagation();
                onRequestDeletePost(post);
              }}
              title={t.common.delete}
              aria-label={t.common.delete}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition shrink-0"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {post.content && (
        <p data-no-auto-translate="true" className="text-sm text-slate-800 leading-relaxed whitespace-pre-line break-words">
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
        {comments.map((c) => {
          const isOwnComment =
            (Boolean(c.authorId) && Boolean(currentUser?.id) && c.authorId === currentUser.id) ||
            (Boolean(c.authorUsername) &&
              Boolean(currentUser?.username) &&
              c.authorUsername.toLowerCase() === currentUser.username.toLowerCase());
          const canDeleteThisComment =
            Boolean(onRequestDeleteComment) &&
            (isOwnComment || isAnyAdminRole(getEffectiveSystemRole(currentUser)));

          return (
            <div
              id={`comment-${c.id}`}
              key={c.id}
              className="bg-slate-50 rounded-xl px-3 py-2 text-xs flex items-start justify-between gap-2 group"
            >
              <div className="min-w-0 flex-1 leading-relaxed">
                <button
                  type="button"
                  onClick={() => onOpenAuthorProfile(c.authorId, c.authorUsername)}
                  className="font-bold text-slate-800 hover:underline mr-1.5"
                >
                  {c.author}:
                </button>
                <span data-no-auto-translate="true" className="text-slate-700 break-words">
                  {c.text}
                </span>
              </div>
              {canDeleteThisComment && (
                <button
                  type="button"
                  data-native-delete-confirm="true"
                  onClick={(e) => {
                    e.stopPropagation();
                    onRequestDeleteComment({ postId: post.id, comment: c });
                  }}
                  title={t.commentDeleteConfirm?.btnTitle || 'Xóa bình luận'}
                  aria-label={t.commentDeleteConfirm?.btnTitle || 'Xóa bình luận'}
                  className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          );
        })}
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

const CREATE_NEW_TOPIC_VALUE = '__CREATE_NEW_TOPIC__';

function renderHighlightedFreeNotice(text) {
  const str = String(text || '');
  const parts = str.split(/(Giảng dạy|Học tập)/g);
  return parts.map((part, idx) =>
    part === 'Giảng dạy' || part === 'Học tập' ? (
      <strong key={idx} className="font-extrabold">
        {part}
      </strong>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

export const FeedTab = memo(function FeedTab({
  t,
  activeTheme,
  posts,
  feedFocusTarget = null,
  postsLoading = false,
  postsSyncError = '',
  onRetryPostsSync,
  hasMorePosts = false,
  loadingMorePosts = false,
  onLoadMorePosts,
  users,
  currentUser,
  acceptedFriendIds,
  onAddPost,
  onDeletePost,
  onTogglePinPost,
  onToggleReaction,
  onAddComment,
  onDeleteComment,
  onRecordViolation,
  onOpenChatWithUser,
  onSendFriendRequest,
  onViewProfile,
  showToast
}) {
  const [newPostText, setNewPostText] = useState('');
  const [newPostTag, setNewPostTag] = useState('Hỏi & đáp');
  const [customTopics, setCustomTopics] = useState(() =>
    loadLocalState(`nt_custom_post_topics_v1_${currentUser.id}`, [])
  );
  const [showNewTopicInput, setShowNewTopicInput] = useState(false);
  const [newTopicName, setNewTopicName] = useState('');

  const [pendingImages, setPendingImages] = useState([]);
  const [checkingImages, setCheckingImages] = useState(false);
  const [submittingPost, setSubmittingPost] = useState(false);
  const [commentInputs, setCommentInputs] = useState({});
  const [openPickerPostId, setOpenPickerPostId] = useState(null);
  const [pendingDeletePost, setPendingDeletePost] = useState(null);
  const [pendingDeleteComment, setPendingDeleteComment] = useState(null);
  const [pendingPinPost, setPendingPinPost] = useState(null);
  const [lightboxImage, setLightboxImage] = useState(null);

  const imageInputRef = useRef(null);
  const ft = t.feed;

  useEffect(() => {
    setCustomTopics(loadLocalState(`nt_custom_post_topics_v1_${currentUser.id}`, []));
  }, [currentUser.id]);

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

  // Sắp xếp bài đăng: các bài được ghim (pinned: true) luôn đứng đầu trang Cộng đồng
  const sortedPosts = useMemo(() => {
    const pinned = [];
    const unpinned = [];
    (posts || []).forEach((p) => {
      if (p?.pinned) pinned.push(p);
      else unpinned.push(p);
    });
    pinned.sort((a, b) => (b.pinnedAt || 0) - (a.pinnedAt || 0));
    return [...pinned, ...unpinned];
  }, [posts]);

  const allAvailableCustomTopics = useMemo(() => {
    const builtInSet = new Set([
      'Hỏi & đáp', 'Hỏi đáp', 'Thông báo', 'JLPT', 'Mẹo JLPT',
      '社会', '社会福祉士', '介護', '介護福祉士'
    ]);
    const merged = new Set(Array.isArray(customTopics) ? customTopics : []);
    (posts || []).forEach((p) => {
      if (p?.tag && !builtInSet.has(p.tag)) {
        merged.add(p.tag);
      }
    });
    return Array.from(merged);
  }, [customTopics, posts]);

  const primaryBtn = activeTheme?.primaryBtnClass || 'bg-rose-600 hover:bg-rose-700 text-white';
  const cardCls = activeTheme?.cardClass || 'bg-white/95 border-slate-200';
  const bannerCls = activeTheme?.bannerClass || 'bg-gradient-to-br from-red-700 via-rose-700 to-amber-600 text-white';
  const badgeCls = activeTheme?.accentBadgeClass || 'bg-rose-50 text-rose-700 border-rose-200';

  const handleTagSelectChange = (e) => {
    const val = e.target.value;
    if (val === CREATE_NEW_TOPIC_VALUE) {
      setShowNewTopicInput(true);
      setNewTopicName('');
      return;
    }

    setNewPostTag(val);
    setShowNewTopicInput(false);
  };

  const handleCreateCustomTopic = () => {
    const cleaned = newTopicName.trim().replace(/^#+/, '').slice(0, 40);
    if (!cleaned) return;

    const nextList = Array.from(new Set([...(customTopics || []), cleaned]));
    setCustomTopics(nextList);
    saveLocalState(`nt_custom_post_topics_v1_${currentUser.id}`, nextList);
    setNewPostTag(cleaned);
    setNewTopicName('');
    setShowNewTopicInput(false);
  };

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

    const safeTag = newPostTag;

    const quota = getImageQuotaStatus(currentUser.id);
    const finalImages = pendingImages.slice(0, Math.min(IMAGE_LIMITS.MAX_PER_POST, quota.remainingNow));

    setSubmittingPost(true);
    try {
      const ok = await onAddPost(newPostText.trim(), safeTag, finalImages);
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
        <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-start gap-2 min-w-0 flex-1">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <span className="break-words">{postsSyncError}</span>
          </div>
          {onRetryPostsSync && (
            <button
              type="button"
              onClick={onRetryPostsSync}
              className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-[11px] transition"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Tải lại bảng tin</span>
            </button>
          )}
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
          {renderHighlightedFreeNotice(t.freeNoticeBody)}
        </p>
      </section>

      {/* Khung đăng bài + Chọn chủ đề + Tạo chủ đề mới + Chia sẻ hình ảnh */}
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
            value={showNewTopicInput ? CREATE_NEW_TOPIC_VALUE : newPostTag}
            onChange={handleTagSelectChange}
            className="text-xs font-semibold bg-slate-100 rounded-lg px-2.5 py-1.5 text-slate-800 border border-slate-200"
          >
            <option value="Hỏi & đáp">{ft.tags.qa}</option>
            <option value="Thông báo">{ft.tags.notice}</option>
            <option value="JLPT">{ft.tags.jlptTip}</option>
            <option value="社会">{ft.tags.shakai}</option>
            <option value="介護">{ft.tags.kaigo}</option>
            {allAvailableCustomTopics.map((ct) => (
              <option key={ct} value={ct}>
                {ct}
              </option>
            ))}
            <option value={CREATE_NEW_TOPIC_VALUE}>
              {ft.tags.createTopicOption || '+ (Tạo chủ đề mới)'}
            </option>
          </select>
        </div>

        {/* Ô nhập tên chủ đề mới khi user chọn "+ (Tạo chủ đề mới)" */}
        {showNewTopicInput && (
          <div className="p-2.5 rounded-xl bg-indigo-50/70 border border-indigo-200 flex items-center gap-2">
            <input
              type="text"
              maxLength={40}
              value={newTopicName}
              onChange={(e) => setNewTopicName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleCreateCustomTopic();
                }
              }}
              placeholder={ft.tags.newTopicPlaceholder || 'Nhập tên chủ đề mới...'}
              className="flex-1 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="button"
              onClick={handleCreateCustomTopic}
              className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shrink-0"
            >
              {ft.tags.addTopicBtn || 'Thêm'}
            </button>
            <button
              type="button"
              onClick={() => {
                setShowNewTopicInput(false);
                setNewTopicName('');
              }}
              className="px-2.5 py-1.5 rounded-lg bg-slate-200 text-slate-700 text-xs font-semibold shrink-0"
            >
              {t.common.cancel}
            </button>
          </div>
        )}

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

      {/* Danh sách bài viết (bài ghim 📌 luôn hiển thị ở đầu trang Cộng đồng) */}
      {postsLoading && sortedPosts.length === 0 ? (
        <div className={`rounded-2xl p-8 border flex flex-col items-center justify-center gap-2 text-xs text-slate-500 ${cardCls}`}>
          <Loader2 className="w-6 h-6 text-rose-600 animate-spin" />
          <span>{t.common.loading}</span>
        </div>
      ) : sortedPosts.length === 0 ? (
        <div className={`rounded-2xl p-8 border text-center space-y-1.5 ${cardCls}`}>
          <p className="font-bold text-sm text-slate-800">{ft.emptyTitle}</p>
          <p className="text-xs text-slate-500">{ft.emptyDesc}</p>
        </div>
      ) : (
        sortedPosts.map((post) => {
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
              commentInput={commentInputs[post.id] || ''}
              onChangeCommentInput={handleChangeCommentInput}
              onSubmitComment={handleComment}
              onRequestDeletePost={onDeletePost ? setPendingDeletePost : null}
              onRequestDeleteComment={onDeleteComment ? setPendingDeleteComment : null}
              onTogglePinPost={onTogglePinPost ? setPendingPinPost : null}
              onToggleReaction={onToggleReaction}
              onOpenChatWithUser={onOpenChatWithUser}
              onSendFriendRequest={onSendFriendRequest}
              onOpenAuthorProfile={openAuthorProfile}
              onOpenLightbox={setLightboxImage}
            />
          );
        })
      )}

      {/* Phân trang / Tải thêm bài viết cho Bảng tin Cộng đồng */}
      {sortedPosts.length > 0 && (
        <div className="pt-1 pb-2 flex flex-col items-center gap-2">
          {hasMorePosts && onLoadMorePosts ? (
            <button
              type="button"
              disabled={loadingMorePosts}
              onClick={onLoadMorePosts}
              className="w-full sm:w-auto px-5 py-2.5 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 shadow-xs text-xs sm:text-sm font-bold text-slate-800 inline-flex items-center justify-center gap-2 disabled:opacity-60 transition"
            >
              {loadingMorePosts ? (
                <Loader2 className="w-4 h-4 animate-spin text-rose-600" />
              ) : (
                <ChevronDown className="w-4 h-4 text-rose-600" />
              )}
              <span>
                {loadingMorePosts ? 'Đang tải thêm bài viết...' : 'Tải thêm bài viết cũ hơn (+20)'}
              </span>
            </button>
          ) : (
            <p className="text-[11px] text-slate-400 font-medium">
              Đã hiển thị tất cả {sortedPosts.length} bài viết trên Cộng đồng
            </p>
          )}
        </div>
      )}

      {/* Hộp thoại xác nhận Xóa bài đăng trên Cộng đồng */}
      {pendingDeletePost && onDeletePost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.postDeleteConfirm?.title || 'Xác nhận xóa bài đăng'}
          className="fixed inset-0 z-[100] bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-rose-200 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
                  <Trash2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-rose-900 text-sm sm:text-base">
                    {t.postDeleteConfirm?.title || 'Xác nhận xóa bài đăng'}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {pendingDeletePost.author || 'Thành viên'} • #{pendingDeletePost.tag || 'Hỏi & đáp'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPendingDeletePost(null)}
                aria-label={t.common.close}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-rose-50/70 border border-rose-200 space-y-2 text-xs sm:text-sm">
              <p className="text-rose-950 font-medium leading-relaxed">
                {t.postDeleteConfirm?.desc || 'Bạn có chắc chắn muốn xóa bài đăng này khỏi Cộng đồng không? Thao tác này không thể khôi phục.'}
              </p>
              <p data-no-auto-translate="true" className="text-xs text-slate-700 line-clamp-3 whitespace-pre-line break-words bg-white rounded-lg p-2.5 border border-rose-100">
                {pendingDeletePost.content || '[Bài đăng hình ảnh]'}
              </p>
            </div>

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setPendingDeletePost(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                {t.common.cancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  const idToDelete = pendingDeletePost.id;
                  setPendingDeletePost(null);
                  onDeletePost(idToDelete);
                }}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 transition"
              >
                <Trash2 className="w-4 h-4" />
                <span>{t.postDeleteConfirm?.confirmBtn || 'Xác nhận xóa'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hộp thoại xác nhận Xóa bình luận trên Cộng đồng */}
      {pendingDeleteComment && onDeleteComment && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.commentDeleteConfirm?.title || 'Xác nhận xóa bình luận'}
          className="fixed inset-0 z-[100] bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-rose-200 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
                  <Trash2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-rose-900 text-sm sm:text-base">
                    {t.commentDeleteConfirm?.title || 'Xác nhận xóa bình luận'}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {pendingDeleteComment.comment?.author || 'Thành viên'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPendingDeleteComment(null)}
                aria-label={t.common.close}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-rose-50/70 border border-rose-200 space-y-2 text-xs sm:text-sm">
              <p className="text-rose-950 font-medium leading-relaxed">
                {t.commentDeleteConfirm?.desc || 'Bạn có chắc chắn muốn xóa bình luận này không? Thao tác này không thể khôi phục.'}
              </p>
              <p data-no-auto-translate="true" className="text-xs text-slate-700 line-clamp-3 whitespace-pre-line break-words bg-white rounded-lg p-2.5 border border-rose-100">
                “{pendingDeleteComment.comment?.text || ''}”
              </p>
            </div>

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setPendingDeleteComment(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                {t.common.cancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  const { postId, comment } = pendingDeleteComment;
                  setPendingDeleteComment(null);
                  onDeleteComment(postId, comment.id);
                }}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 transition"
              >
                <Trash2 className="w-4 h-4" />
                <span>{t.commentDeleteConfirm?.confirmBtn || 'Xác nhận xóa'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hộp thoại xác nhận Ghim / Bỏ ghim bài viết */}
      {pendingPinPost && onTogglePinPost && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[95] bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-amber-200 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 text-lg">
                  <span aria-hidden="true">📌</span>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                    {pendingPinPost.pinned ? 'Xác nhận bỏ ghim bài viết' : 'Xác nhận ghim bài viết'}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {pendingPinPost.author || 'Thành viên'} • #{pendingPinPost.tag || 'Hỏi & đáp'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPendingPinPost(null)}
                aria-label={t.common.close}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/80 space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <p className="font-medium text-slate-900">
                {pendingPinPost.pinned
                  ? 'Bạn có chắc chắn muốn bỏ ghim bài viết này khỏi đầu trang Cộng đồng không?'
                  : 'Bạn có chắc chắn muốn ghim bài viết này lên đầu trang Cộng đồng không?'}
              </p>
              <p className="text-xs text-slate-600 line-clamp-3 whitespace-pre-line break-words bg-white/80 rounded-lg p-2.5 border border-amber-100">
                {pendingPinPost.content || '[Bài đăng hình ảnh]'}
              </p>
            </div>

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setPendingPinPost(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                {t.common.cancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  const targetId = pendingPinPost.id;
                  setPendingPinPost(null);
                  onTogglePinPost(targetId);
                }}
                className="flex-1 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-bold transition"
              >
                {pendingPinPost.pinned ? 'Xác nhận bỏ ghim' : 'Xác nhận ghim'}
              </button>
            </div>
          </div>
        </div>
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
