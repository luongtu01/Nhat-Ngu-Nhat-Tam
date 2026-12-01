import React, { useState } from 'react';
import {
  Send, Heart, MessageSquare, Flag, User,
  ShieldAlert, HeartHandshake
} from 'lucide-react';
import { TranslatableText } from '../components/TranslatableText';
import { APP_SLOGAN, ROLE_META, SYSTEM_ROLES } from '../lib/constants';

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
  users,
  currentUser,
  onAddPost,
  onToggleLike,
  onAddComment,
  onViewProfile,
  onOpenReport
}) {
  const [newPostText, setNewPostText] = useState('');
  const [newPostTag, setNewPostTag] = useState('Hỏi đáp');
  const [commentInputs, setCommentInputs] = useState({});
  const [quickText, setQuickText] = useState('');
  const [showQuickTranslator, setShowQuickTranslator] = useState(false);

  const handleSubmitPost = (e) => {
    e.preventDefault();
    if (!newPostText.trim()) return;
    onAddPost(newPostText.trim(), newPostTag);
    setNewPostText('');
  };

  const handleComment = (postId) => {
    const text = (commentInputs[postId] || '').trim();
    if (!text) return;
    onAddComment(postId, text);
    setCommentInputs({ ...commentInputs, [postId]: '' });
  };

  const openAuthorProfile = (authorId) => {
    const u = users.find((item) => item.id === authorId);
    if (u) onViewProfile(u);
  };

  const currentUserBadge = getCommunityRoleLabel(currentUser);

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      {/* Banner nhấn mạnh Logo, Slogan "Chia sẻ yêu thương - nâng tầm tri thức" & Cảnh báo lừa đảo */}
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
            <h2 className="font-extrabold text-sm sm:text-base mt-1 leading-snug">
              {t.freeNoticeTitle}
            </h2>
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

      {/* Khung đăng bài */}
      <form onSubmit={handleSubmitPost} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 space-y-2.5">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => onViewProfile(currentUser)}
            className="text-xs font-semibold text-slate-700 hover:text-rose-600 inline-flex items-center gap-1.5"
          >
            <User className="w-3.5 h-3.5 text-rose-600" />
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
          value={newPostText}
          onChange={(e) => setNewPostText(e.target.value)}
          placeholder={t.newPostPlaceholder}
          className="w-full rounded-xl border border-slate-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
        />

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold px-4 py-2 rounded-xl transition"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{t.postBtn}</span>
          </button>
        </div>
      </form>

      {/* Công cụ dịch nhanh đoạn văn tự nhập */}
      {showQuickTranslator && (
        <div className="bg-indigo-50/60 border border-indigo-200 rounded-2xl p-4 space-y-2.5">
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
      {posts.map((post) => {
        const authorObj = users.find((u) => u.id === post.authorId);
        const displayBadge = getCommunityRoleLabel(authorObj, post.roleBadge);

        return (
          <article key={post.id} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={() => openAuthorProfile(post.authorId)}
                    className="font-bold text-sm text-slate-900 hover:text-rose-600 hover:underline"
                  >
                    {post.author}
                  </button>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-rose-50 text-rose-700">
                    {displayBadge}
                  </span>
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                    #{post.tag}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">{post.time}</p>
              </div>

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
                className="text-slate-400 hover:text-rose-600 p-1 rounded-lg hover:bg-rose-50 transition"
              >
                <Flag className="w-3.5 h-3.5" />
              </button>
            </div>

            <TranslatableText text={post.content} t={t} defaultTarget="vi" />

            <div className="pt-2 border-t border-slate-100 flex items-center gap-4">
              <button
                type="button"
                onClick={() => onToggleLike(post.id)}
                className={`flex items-center gap-1.5 text-xs font-semibold transition ${
                  post.liked ? 'text-rose-600' : 'text-slate-500 hover:text-rose-600'
                }`}
              >
                <Heart className={`w-4 h-4 ${post.liked ? 'fill-rose-600' : ''}`} />
                <span>{post.likes} Thích</span>
              </button>
              <span className="flex items-center gap-1.5 text-xs text-slate-500">
                <MessageSquare className="w-4 h-4" />
                <span>{post.comments.length} Bình luận</span>
              </span>
            </div>

            <div className="space-y-2 pt-1">
              {post.comments.map((c) => (
                <div key={c.id} className="bg-slate-50 rounded-xl px-3 py-2 text-xs">
                  <button
                    type="button"
                    onClick={() => openAuthorProfile(c.authorId)}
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
      })}
    </div>
  );
}
