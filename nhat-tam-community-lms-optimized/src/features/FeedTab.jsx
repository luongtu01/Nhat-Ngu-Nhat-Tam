import React, { useState, useRef } from 'react';
import {
  Send, MessageSquare, Flag, User, Trash2, Smile,
  ShieldAlert, HeartHandshake, Users, UserPlus, Loader2,
  AlertCircle, Image as ImageIcon, X
} from 'lucide-react';
import { TranslatableText } from '../components/TranslatableText';
import {
  APP_SLOGAN, SYSTEM_ROLES, YELLOW_SMILEY_ICONS, isSuperOrDeputy
} from '../lib/constants';
import {
  IMAGE_LIMITS, getImageQuotaStatus, processAndModerateImage, recordUploadedImages
} from '../lib/imageUtils';

function getCommunityRoleLabel(user, fallbackBadge) {
  if (
    user?.systemRole === SYSTEM_ROLES.SUPER_ADMIN ||
    user?.systemRole === SYSTEM_ROLES.DEPUTY_SUPER_ADMIN ||
    user?.systemRole === SYSTEM_ROLES.ADMIN
  ) {
    return 'Admin';
  }
  if (fallbackBadge === 'Super Admin' || fallbackBadge === 'Phó Super Admin' || fallbackBadge === 'Admin Học vụ') {
    return 'Admin';
  }
  return fallbackBadge || 'Thành viên';
}

export function FeedTab({
  t,
  posts,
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
  onOpenReport,
  showToast
}) {
  const [newPostText, setNewPostText] = useState('');
  const [newPostTag, setNewPostTag] = useState('Hỏi đáp');
  const [pendingImages, setPendingImages] = useState([]); // Array of dataUrl strings (max 2)
  const [checkingImages, setCheckingImages] = useState(false);
  const [submittingPost, setSubmittingPost] = useState(false);
  const [commentInputs, setCommentInputs] = useState({});
  const [quickText, setQuickText] = useState('');
  const [showQuickTranslator, setShowQuickTranslator] = useState(false);
  const [openPickerPostId, setOpenPickerPostId] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [lightboxImage, setLightboxImage] = useState(null);

  const imageInputRef = useRef(null);

  const handleSelectImages = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (files.length === 0) return;

    // Kiểm tra hạn mức ngầm (2/bài, 20/ngày, 100/tuần) — KHÔNG hiển thị thông báo hạn mức
    const quota = getImageQuotaStatus(currentUser.id);
    const perPostRemaining = Math.max(0, IMAGE_LIMITS.MAX_PER_POST - pendingImages.length);
    const allowedSlots = Math.min(perPostRemaining, quota.remainingNow);
    if (allowedSlots <= 0) {
      return;
    }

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
              excerpt: newPostText.trim() || `Tệp ảnh: ${file.name || 'image'}`
            });
          }
          if (showToast && result.blocked) {
            showToast('Hình ảnh không đạt tiêu chuẩn cộng đồng (nhạy cảm / vi phạm) và đã bị hệ thống chặn.');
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

    // Kiểm tra lại quota ngầm trước khi gửi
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

  const handleComment = (postId) => {
    const text = (commentInputs[postId] || '').trim();
    if (!text) return;
    onAddComment(postId, text);
    setCommentInputs({ ...commentInputs, [postId]: '' });
  };

  const openAuthorProfile = (authorId, authorUsername) => {
    const u = users.find(
      (item) =>
        (authorId && item.id === authorId) ||
        (authorUsername && item.username === authorUsername)
    );
    if (u) onViewProfile(u);
  };

  const isPostOwner = (post) =>
    post.authorId === currentUser.id ||
    (Boolean(post.authorUsername) && post.authorUsername === currentUser.username);

  const canDeletePost = (post) => {
    if (isSuperOrDeputy(currentUser.systemRole)) return true;
    return isPostOwner(post);
  };

  const currentUserKey = currentUser.username || currentUser.id;
  const currentUserBadge = getCommunityRoleLabel(currentUser);
  const quotaNow = getImageQuotaStatus(currentUser.id);
  const canAttachMoreImages =
    pendingImages.length < IMAGE_LIMITS.MAX_PER_POST && quotaNow.remainingNow > 0;

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      {/* Thanh tiêu đề Cộng đồng */}
      <div className="bg-white/95 rounded-2xl px-4 py-3 border border-slate-200/90 shadow-xs flex flex-wrap items-center justify-between gap-2.5">
        <h2 className="font-extrabold text-slate-900 text-base">Cộng đồng</h2>

        <button
          type="button"
          onClick={() => onOpenFriendsModal(null)}
          className="relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition"
        >
          <Users className="w-3.5 h-3.5 text-emerald-400" />
          <span>Bạn bè</span>
          {pendingFriendCount > 0 && (
            <span className="ml-0.5 px-1.5 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-extrabold">
              +{pendingFriendCount}
            </span>
          )}
        </button>
      </div>

      {/* Thông báo lỗi kết nối Firestore (nếu có) */}
      {postsSyncError && (
        <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <span>{postsSyncError}</span>
        </div>
      )}

      {/* Banner Logo, Slogan & Cảnh báo hoàn toàn miễn phí */}
      <section className="rounded-2xl bg-gradient-to-br from-rose-600 via-rose-700 to-red-700 text-white p-4 sm:p-5 shadow-md space-y-3">
        <div className="flex items-center gap-3.5">
          <div className="w-14 h-14 rounded-2xl bg-white p-1.5 shadow-md shrink-0 ring-2 ring-white/30">
            <img
              src="/logo.png"
              alt="Logo Nhật Ngữ Nhất Tâm"
              className="w-full h-full object-contain rounded-xl"
            />
          </div>
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 border border-white/25 text-[11px] font-extrabold text-amber-200">
              <HeartHandshake className="w-3.5 h-3.5 shrink-0" />
              <span>{t.slogan || APP_SLOGAN}</span>
            </div>
            <h3 className="font-extrabold text-sm sm:text-base mt-1 leading-snug">
              {t.freeNoticeTitle}
            </h3>
          </div>
        </div>

        <div className="rounded-xl bg-white/12 border border-white/20 p-3 text-xs leading-relaxed text-rose-50 space-y-2">
          <p className="flex items-start gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
            <span>{t.freeNoticeBody}</span>
          </p>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() =>
                onOpenReport({
                  targetType: 'scam_alert',
                  targetId: 'community_free_notice',
                  targetLabel: 'Báo cáo hành vi lừa đảo / mạo danh thu phí',
                  defaultCategory: 'violation_report'
                })
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-[11px] shadow-xs transition"
            >
              <Flag className="w-3.5 h-3.5" />
              <span>Báo cáo lừa đảo / thu phí cho Admin</span>
            </button>
          </div>
        </div>
      </section>

      {/* Khung đăng bài + Chia sẻ hình ảnh */}
      <form onSubmit={handleSubmitPost} className="bg-white/95 rounded-2xl p-4 shadow-xs border border-slate-200 space-y-2.5">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => onViewProfile(currentUser)}
            className="text-xs font-semibold text-slate-700 hover:text-rose-600 inline-flex items-center gap-2"
          >
            {currentUser.avatarUrl ? (
              <img
                src={currentUser.avatarUrl}
                alt={currentUser.name}
                className="w-6 h-6 rounded-full object-cover border border-rose-200"
              />
            ) : (
              <User className="w-3.5 h-3.5 text-rose-600" />
            )}
            <span>
              {currentUser.name} •{' '}
              <span className="text-rose-600">{currentUserBadge}</span>
            </span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowQuickTranslator((v) => !v)}
              className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
            >
              {showQuickTranslator ? 'Ẩn khung dịch nhanh' : 'Dịch đoạn văn nhanh'}
            </button>
            <select
              value={newPostTag}
              onChange={(e) => setNewPostTag(e.target.value)}
              className="text-xs bg-slate-100 rounded-lg px-2 py-1 text-slate-700"
            >
              <option value="Hỏi đáp">Hỏi đáp</option>
              <option value="Thông báo">Thông báo</option>
              <option value="Mẹo JLPT">Mẹo JLPT</option>
              <option value="社会福祉士">社会福祉士</option>
              <option value="介護福祉士">介護福祉士</option>
            </select>
          </div>
        </div>

        <textarea
          rows={3}
          maxLength={5000}
          value={newPostText}
          onChange={(e) => setNewPostText(e.target.value)}
          placeholder={t.newPostPlaceholder}
          className="w-full rounded-xl border border-slate-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
        />

        {/* Xem trước hình ảnh đính kèm */}
        {pendingImages.length > 0 && (
          <div className="grid grid-cols-2 gap-2">
            {pendingImages.map((src, idx) => (
              <div key={idx} className="relative rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                <img
                  src={src}
                  alt={`Ảnh xem trước ${idx + 1}`}
                  className="w-full h-36 object-cover"
                />
                <button
                  type="button"
                  onClick={() => handleRemovePendingImage(idx)}
                  aria-label="Xóa ảnh"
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
              accept="image/*"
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
              <span>{checkingImages ? 'Đang kiểm tra ảnh...' : 'Thêm hình ảnh'}</span>
            </button>
          </div>

          <button
            type="submit"
            disabled={submittingPost || checkingImages || (!newPostText.trim() && pendingImages.length === 0)}
            className="inline-flex items-center gap-1.5 bg-rose-600 hover:bg-rose-700 disabled:bg-slate-300 text-white text-xs font-semibold px-4 py-2 rounded-xl transition"
          >
            {submittingPost ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Send className="w-3.5 h-3.5" />
            )}
            <span>{submittingPost ? 'Đang đăng...' : t.postBtn}</span>
          </button>
        </div>
      </form>

      {/* Công cụ dịch nhanh */}
      {showQuickTranslator && (
        <div className="bg-indigo-50/80 border border-indigo-200 rounded-2xl p-4 space-y-2.5">
          <p className="text-xs font-bold text-indigo-900">
            Công cụ Dịch thuật Văn bản nhanh (bản dịch sẽ hiển thị ngay bên dưới văn bản gốc)
          </p>
          <textarea
            rows={2}
            value={quickText}
            onChange={(e) => setQuickText(e.target.value)}
            placeholder="Dán câu tiếng Nhật hoặc đoạn đề thi 介護・社会福祉士 vào đây..."
            className="w-full rounded-xl border border-indigo-200 bg-white p-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          {quickText.trim() && (
            <div className="bg-white p-3 rounded-xl border border-indigo-100">
              <TranslatableText text={quickText.trim()} t={t} defaultTarget="vi" />
            </div>
          )}
        </div>
      )}

      {/* Danh sách bài viết */}
      {postsLoading ? (
        <div className="bg-white/95 rounded-2xl p-8 border border-slate-200/90 flex flex-col items-center justify-center gap-2 text-xs text-slate-500">
          <Loader2 className="w-6 h-6 text-rose-600 animate-spin" />
          <span>Đang tải bài đăng cộng đồng...</span>
        </div>
      ) : posts.length === 0 ? (
        <div className="bg-white/95 rounded-2xl p-8 border border-slate-200/90 text-center space-y-1.5">
          <p className="font-bold text-sm text-slate-800">Chưa có bài đăng nào trong Cộng đồng</p>
          <p className="text-xs text-slate-500">
            Hãy là người đầu tiên chia sẻ bài viết, hình ảnh học tập hoặc câu hỏi với cộng đồng Nhất Tâm!
          </p>
        </div>
      ) : (
        posts.map((post) => {
          const authorObj = users.find(
            (u) =>
              (post.authorId && u.id === post.authorId) ||
              (post.authorUsername && u.username === post.authorUsername)
          );
          const displayBadge = getCommunityRoleLabel(authorObj, post.roleBadge);
          const avatarSrc = authorObj?.avatarUrl || post.authorAvatar || '';
          const isOwnPost = isPostOwner(post);
          const allowDelete = canDeletePost(post);
          const isFriendWithAuthor = authorObj ? acceptedFriendIds.has(authorObj.id) : false;
          const reactions = post.reactions || {};
          const comments = Array.isArray(post.comments) ? post.comments : [];
          const images = Array.isArray(post.images) ? post.images : [];

          return (
            <article key={post.id} className="bg-white/95 rounded-2xl p-4 shadow-xs border border-slate-200 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2.5 min-w-0">
                  <button
                    type="button"
                    onClick={() => openAuthorProfile(post.authorId, post.authorUsername)}
                    className="shrink-0 mt-0.5"
                  >
                    {avatarSrc ? (
                      <img
                        src={avatarSrc}
                        alt={post.author}
                        className="w-9 h-9 rounded-xl object-cover border border-rose-200"
                      />
                    ) : (
                      <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-700 font-bold text-sm flex items-center justify-center">
                        {(post.author || 'U').slice(0, 1).toUpperCase()}
                      </div>
                    )}
                  </button>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <button
                        type="button"
                        onClick={() => openAuthorProfile(post.authorId, post.authorUsername)}
                        className="font-bold text-sm text-slate-900 hover:text-rose-600 hover:underline inline-flex items-center gap-1.5"
                      >
                        {authorObj?.isOnline && (
                          <span className="w-2 h-2 rounded-full bg-emerald-500" title="Đang online" />
                        )}
                        <span>{post.author}</span>
                      </button>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-rose-50 text-rose-700">
                        {displayBadge}
                      </span>
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                        #{post.tag}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">{post.time || 'Vừa xong'}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  {!isOwnPost && authorObj && (
                    isFriendWithAuthor ? (
                      <button
                        type="button"
                        onClick={() => onOpenChatWithUser(authorObj.id)}
                        title="Chat với bạn bè"
                        className="p-1.5 rounded-lg text-indigo-600 hover:bg-indigo-50 transition"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onSendFriendRequest(authorObj.id)}
                        title="Thêm bạn"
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
                          Xóa
                        </button>
                        <span className="text-slate-300">|</span>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="text-[11px] text-slate-500 hover:text-slate-800"
                        >
                          Hủy
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(post.id)}
                        title="Xóa bài đăng"
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )
                  )}

                  {!isOwnPost && (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenReport({
                          targetType: 'post',
                          targetId: post.id,
                          targetLabel: `Bài viết của ${post.author} (#${post.tag})`,
                          defaultCategory: 'violation_report'
                        })
                      }
                      title="Báo cáo vi phạm"
                      className="text-slate-400 hover:text-rose-600 p-1.5 rounded-lg hover:bg-rose-50 transition"
                    >
                      <Flag className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {post.content && <TranslatableText text={post.content} t={t} defaultTarget="vi" />}

              {/* Hiển thị hình ảnh bài đăng */}
              {images.length > 0 && (
                <div className={`grid gap-2 ${images.length === 1 ? 'grid-cols-1' : 'grid-cols-2'}`}>
                  {images.map((src, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setLightboxImage(src)}
                      className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50 block text-left"
                    >
                      <img
                        src={src}
                        alt={`Ảnh bài đăng ${idx + 1}`}
                        loading="lazy"
                        className={`w-full object-cover hover:opacity-95 transition ${
                          images.length === 1 ? 'max-h-80' : 'h-44'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Tương tác icon mặt cười màu vàng */}
              <div className="pt-2 border-t border-slate-100 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenPickerPostId((prev) => (prev === post.id ? null : post.id))
                    }
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 text-xs font-bold transition"
                  >
                    <Smile className="w-3.5 h-3.5 text-amber-600" />
                    <span>Tương tác</span>
                  </button>

                  {YELLOW_SMILEY_ICONS.map((ic) => {
                    const userIds = reactions[ic.id] || [];
                    if (userIds.length === 0) return null;
                    const reactedByMe =
                      userIds.includes(currentUserKey) || userIds.includes(currentUser.id);
                    return (
                      <button
                        key={ic.id}
                        type="button"
                        onClick={() => onToggleReaction(post.id, ic.id)}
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
                    <span>{comments.length} Bình luận</span>
                  </span>
                </div>

                {openPickerPostId === post.id && (
                  <div className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-amber-50 border border-amber-200 shadow-sm">
                    {YELLOW_SMILEY_ICONS.map((ic) => {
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
                  <div key={c.id} className="bg-slate-50 rounded-xl px-3 py-2 text-xs">
                    <button
                      type="button"
                      onClick={() => openAuthorProfile(c.authorId, c.authorUsername)}
                      className="font-bold text-slate-800 hover:text-rose-600 mr-1.5"
                    >
                      {c.author}:
                    </button>
                    <span className="text-slate-700">{c.text}</span>
                  </div>
                ))}
                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="text"
                    value={commentInputs[post.id] || ''}
                    onChange={(e) => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
                    onKeyDown={(e) => e.key === 'Enter' && handleComment(post.id)}
                    placeholder="Viết bình luận..."
                    className="flex-1 bg-slate-100 rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
                  />
                  <button
                    type="button"
                    onClick={() => handleComment(post.id)}
                    className="p-1.5 rounded-xl bg-rose-600 text-white hover:bg-rose-700"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          );
        })
      )}

      {/* Lightbox xem ảnh phóng to */}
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
            className="absolute top-4 right-4 p-2 rounded-full bg-white/15 text-white hover:bg-white/25"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={lightboxImage}
            alt="Ảnh phóng to"
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[88vh] rounded-2xl shadow-2xl object-contain"
          />
        </div>
      )}
    </div>
  );
}
