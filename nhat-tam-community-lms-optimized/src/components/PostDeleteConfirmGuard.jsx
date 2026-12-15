import React, { useState, useEffect, useRef } from 'react';
import { Trash2, X } from 'lucide-react';
import { TRANSLATIONS } from '../lib/i18n';
import { loadLocalState } from '../lib/storage';
import { normalizePathname } from '../lib/appRouter';

const DELETE_TITLE_PATTERN = /(xóa bài|xoá bài|xóa bài đăng|xoá bài đăng|delete post|投稿を削除|删除帖子)/i;

function isOnCommunityFeedView() {
  if (typeof window === 'undefined') return false;
  const p = normalizePathname(window.location?.pathname || '/');
  return p === '/' || p === '/congdong' || p === '/feed';
}

export function PostDeleteConfirmGuard() {
  const [pendingTarget, setPendingTarget] = useState(null); // { buttonEl, articleEl, author, excerpt }
  const bypassButtonRef = useRef(null);

  useEffect(() => {
    const handleCaptureClick = (e) => {
      const btn = e.target?.closest?.('button');
      if (!btn) return;
      if (btn.getAttribute('data-native-delete-confirm') === 'true') return;

      // Cho phép đi qua đúng 1 lần sau khi người dùng đã bấm "Xác nhận xóa" trong modal
      if (bypassButtonRef.current && btn === bypassButtonRef.current) {
        bypassButtonRef.current = null;
        return;
      }

      // Chỉ can thiệp nút xóa bài đăng nằm trong thẻ <article> của trang Cộng đồng
      if (!isOnCommunityFeedView()) return;
      const article = btn.closest('article');
      if (!article) return;

      const titleAttr = String(btn.getAttribute('title') || btn.getAttribute('aria-label') || '');
      const hasTrashIcon = Boolean(btn.querySelector('svg.lucide-trash-2, svg.lucide-trash'));
      const btnText = (btn.textContent || '').trim();

      const isPostDeleteBtn =
        DELETE_TITLE_PATTERN.test(titleAttr) ||
        (hasTrashIcon && !btnText && !btn.closest('[role="dialog"]'));

      if (!isPostDeleteBtn) return;

      // Chặn thao tác xóa ngay lập tức và mở hộp thoại xác nhận rõ ràng
      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === 'function') {
        e.stopImmediatePropagation();
      }

      // Trích xuất tên tác giả và đoạn mở đầu bài viết để user kiểm tra tránh xóa nhầm
      const headerButtons = Array.from(article.querySelectorAll('button'));
      const authorEl = headerButtons.find((b) => {
        const txt = (b.textContent || '').trim();
        return txt.length >= 2 && txt.length <= 60 && !b.querySelector('svg.lucide-trash-2');
      });
      const paragraphs = Array.from(article.querySelectorAll('p'));
      const contentEl = paragraphs.find((p) => (p.textContent || '').trim().length >= 8);

      setPendingTarget({
        buttonEl: btn,
        articleEl: article,
        author: (authorEl?.textContent || '').trim(),
        excerpt: (contentEl?.textContent || '').trim().slice(0, 140)
      });
    };

    document.addEventListener('click', handleCaptureClick, true);
    return () => document.removeEventListener('click', handleCaptureClick, true);
  }, []);

  if (!pendingTarget) return null;

  const lang = loadLocalState('nt_lang_v14', 'vi');
  const t = TRANSLATIONS[lang] || TRANSLATIONS.vi;
  const pd = t.postDeleteConfirm || {
    title: 'Xác nhận xóa bài đăng',
    subtitle: 'Tránh thao tác nhầm trên trang Cộng đồng',
    desc: 'Bạn có chắc chắn muốn xóa bài đăng này khỏi Cộng đồng không? Thao tác này không thể khôi phục.',
    confirmBtn: 'Xác nhận xóa'
  };

  const handleConfirmDelete = () => {
    const { buttonEl, articleEl } = pendingTarget;
    setPendingTarget(null);
    if (!buttonEl || !document.contains(buttonEl)) return;

    bypassButtonRef.current = buttonEl;
    buttonEl.click();

    // Nếu FeedTab dùng kiểu xác nhận inline 2 bước ("Xóa | Hủy") sau khi bấm thùng rác, tự động bấm tiếp nút xác nhận inline đó
    setTimeout(() => {
      if (!articleEl || !document.contains(articleEl)) return;
      const inlineConfirmBtn = Array.from(articleEl.querySelectorAll('button')).find((b) => {
        const txt = (b.textContent || '').trim().toLowerCase();
        return (
          (txt === 'xóa' || txt === 'xoá' || txt === 'delete' || txt === '削除' || txt === '删除') &&
          b.className.includes('rose')
        );
      });
      if (inlineConfirmBtn) {
        bypassButtonRef.current = inlineConfirmBtn;
        inlineConfirmBtn.click();
      }
    }, 40);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={pd.title}
      className="fixed inset-0 z-[115] bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-rose-200 space-y-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
              <Trash2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-extrabold text-rose-900 text-sm sm:text-base">
                {pd.title}
              </h4>
              <p className="text-xs text-slate-500">{pd.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setPendingTarget(null)}
            aria-label={t.common.close}
            className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-3.5 rounded-xl bg-rose-50/70 border border-rose-200 space-y-2 text-xs sm:text-sm">
          <p className="text-rose-950 font-medium leading-relaxed">{pd.desc}</p>
          {(pendingTarget.author || pendingTarget.excerpt) && (
            <div className="p-2.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-700 space-y-0.5">
              {pendingTarget.author && (
                <p className="font-bold text-slate-900 truncate">{pendingTarget.author}</p>
              )}
              {pendingTarget.excerpt && (
                <p className="line-clamp-3 break-words">“{pendingTarget.excerpt}”</p>
              )}
            </div>
          )}
        </div>

        <div className="flex gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => setPendingTarget(null)}
            className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
          >
            {t.common.cancel}
          </button>
          <button
            type="button"
            onClick={handleConfirmDelete}
            className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 transition"
          >
            <Trash2 className="w-4 h-4" />
            <span>{pd.confirmBtn}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
