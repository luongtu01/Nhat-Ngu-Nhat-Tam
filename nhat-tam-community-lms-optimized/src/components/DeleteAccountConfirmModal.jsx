import React, { useState } from 'react';
import { Trash2, X, AlertTriangle, Loader2 } from 'lucide-react';

export function DeleteAccountConfirmModal({
  t,
  userName,
  username,
  onConfirm,
  onCancel
}) {
  const [deleting, setDeleting] = useState(false);

  const dm = t.deleteAccountModal || {
    title: 'Xác nhận xoá tài khoản',
    warningDesc:
      'Nếu bạn xoá tài khoản, tất cả thông tin về hồ sơ của bạn trên Cộng đồng Nhất Tâm sẽ bị xoá và không thể phục hồi được',
    confirmBtn: 'Xác nhận xoá tài khoản'
  };

  const handleConfirmClick = async () => {
    if (deleting) return;
    setDeleting(true);
    try {
      await onConfirm();
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={dm.title}
      className="fixed inset-0 z-[95] bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white rounded-2xl max-w-md w-full p-5 sm:p-6 shadow-2xl border border-red-200 space-y-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-11 h-11 rounded-xl bg-red-100 text-red-700 flex items-center justify-center shrink-0">
              <Trash2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-red-900 text-base sm:text-lg">
                {dm.title}
              </h3>
              <p className="text-xs text-slate-500">
                {userName} {username ? `(@${username})` : ''}
              </p>
            </div>
          </div>
          <button
            type="button"
            disabled={deleting}
            onClick={onCancel}
            aria-label={t.common.close}
            className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2.5 text-xs sm:text-sm text-red-950 leading-relaxed">
          <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <p className="font-medium">{dm.warningDesc}</p>
        </div>

        <div className="flex gap-2.5 pt-1">
          <button
            type="button"
            disabled={deleting}
            onClick={onCancel}
            className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
          >
            {t.common.cancel}
          </button>
          <button
            type="button"
            disabled={deleting}
            onClick={handleConfirmClick}
            className="flex-1 py-2.5 rounded-xl bg-red-700 hover:bg-red-800 disabled:opacity-60 text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 shadow-sm transition"
          >
            {deleting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Trash2 className="w-4 h-4" />
            )}
            <span>{dm.confirmBtn}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
