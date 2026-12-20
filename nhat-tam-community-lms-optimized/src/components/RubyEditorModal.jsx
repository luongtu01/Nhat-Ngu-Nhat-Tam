import React, { useState, useMemo } from 'react';
import { X, Search, Save, RotateCcw, Plus, Trash2, EyeOff } from 'lucide-react';
import {
  resetRubyOverride,
  saveRubyOverride
} from '../lib/rubyOverridesService';

/**
 * Trình chỉnh sửa thẻ Ruby (ふりがな) toàn hệ thống:
 * - Bắt buộc có hộp thoại Xác nhận lại khi mở và trước khi Lưu / Khôi phục.
 * - Hỗ trợ tìm kiếm, sửa cách đọc, thêm từ mới, ẩn Ruby (để trống cách đọc) và khôi phục bản gốc.
 */
export function RubyEditorModal({
  open,
  onClose,
  baseEntries = [],
  overrides = {},
  renderPreview,
  updatedBy = 'Admin'
}) {
  const [search, setSearch] = useState('');
  const [kanjiInput, setKanjiInput] = useState('');
  const [readingInput, setReadingInput] = useState('');
  const [pendingAction, setPendingAction] = useState(null); // { type: 'save' | 'hide' | 'reset', kanji, reading }
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  const overrideList = useMemo(
    () =>
      Object.entries(overrides || {})
        .sort((a, b) => a[0].localeCompare(b[0]))
        .map(([k, v]) => ({ kanji: k, reading: v })),
    [overrides]
  );

  const filteredBase = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return baseEntries.slice(0, 40);
    return baseEntries
      .filter(([k, v]) => k.toLowerCase().includes(q) || v.toLowerCase().includes(q))
      .slice(0, 50);
  }, [baseEntries, search]);

  if (!open) return null;

  const requestSave = (e) => {
    e.preventDefault();
    const k = kanjiInput.trim();
    const r = readingInput.trim();
    if (!k) return;
    setPendingAction({
      type: r ? 'save' : 'hide',
      kanji: k,
      reading: r
    });
  };

  const executePendingAction = async () => {
    if (!pendingAction || saving) return;
    setSaving(true);
    setStatusMsg('');
    try {
      let ok = false;
      if (pendingAction.type === 'reset') {
        ok = await resetRubyOverride(pendingAction.kanji, updatedBy);
        setStatusMsg(ok ? `↺ Đã khôi phục mặc định cho 「${pendingAction.kanji}」.` : 'Đã khôi phục cục bộ.');
      } else {
        ok = await saveRubyOverride(pendingAction.kanji, pendingAction.reading, updatedBy);
        setStatusMsg(
          pendingAction.reading
            ? `✓ Đã cập nhật thẻ Ruby: 「${pendingAction.kanji}」 → 「${pendingAction.reading}」`
            : `✓ Đã ẩn thẻ Ruby cho 「${pendingAction.kanji}」`
        );
        setKanjiInput('');
        setReadingInput('');
      }
      setPendingAction(null);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Chỉnh sửa thẻ Ruby (ふりがな)"
      className="fixed inset-0 z-[120] bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 text-left"
    >
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90dvh] flex flex-col overflow-hidden shadow-2xl border border-amber-300 text-slate-900">
        {/* Header */}
        <div className="px-5 py-3.5 bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 text-slate-950 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-lg">✍️</span>
            <div className="min-w-0">
              <h3 className="font-black text-sm sm:text-base truncate">
                Chỉnh sửa thẻ Ruby (ふりがな) toàn hệ thống
              </h3>
              <p className="text-[11px] font-semibold text-slate-900/80 truncate">
                Chỉ hiển thị ふりがな trên chữ 漢字 — không hiển thị trên カタカナ / ひらがな
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="p-1.5 rounded-xl bg-black/10 hover:bg-black/20 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 sm:p-5 overflow-y-auto space-y-4 flex-1">
          {statusMsg && (
            <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold">
              {statusMsg}
            </div>
          )}

          {/* Form thêm / chỉnh sửa */}
          <form onSubmit={requestSave} className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-3">
            <p className="text-xs font-extrabold text-amber-950 flex items-center gap-1.5">
              <Plus className="w-3.5 h-3.5" />
              <span>Thêm hoặc sửa cách đọc thẻ Ruby</span>
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Chữ 漢字 / Từ gốc
                </label>
                <input
                  type="text"
                  value={kanjiInput}
                  onChange={(e) => setKanjiInput(e.target.value)}
                  placeholder="VD: 電子, 流し, 蛇口..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm font-bold focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Cách đọc ふりがな (để trống nếu muốn ẩn Ruby)
                </label>
                <input
                  type="text"
                  value={readingInput}
                  onChange={(e) => setReadingInput(e.target.value)}
                  placeholder="VD: でんし, ながし, じゃぐち..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>
            </div>

            {kanjiInput.trim() && typeof renderPreview === 'function' && (
              <div className="p-2.5 rounded-xl bg-white border border-amber-200/80 flex items-center justify-between gap-2 text-xs">
                <span className="font-bold text-slate-500">Xem trước hiển thị:</span>
                <span data-ruby-no-dedupe="1" className="text-base font-black text-slate-900 leading-[2.1]">
                  {readingInput.trim()
                    ? renderPreview(kanjiInput.trim(), readingInput.trim())
                    : kanjiInput.trim()}
                </span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-end gap-2">
              {kanjiInput.trim() && (
                <button
                  type="button"
                  onClick={() =>
                    setPendingAction({
                      type: 'hide',
                      kanji: kanjiInput.trim(),
                      reading: ''
                    })
                  }
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold transition"
                >
                  <EyeOff className="w-3.5 h-3.5" />
                  <span>Ẩn Ruby từ này</span>
                </button>
              )}
              <button
                type="submit"
                disabled={!kanjiInput.trim()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-500 disabled:opacity-45 text-slate-950 text-xs font-black shadow-2xs transition"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Lưu thẻ Ruby</span>
              </button>
            </div>
          </form>

          {/* Danh sách đã chỉnh sửa tùy chỉnh */}
          {overrideList.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                Các thẻ Ruby đã chỉnh sửa ({overrideList.length})
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-40 overflow-y-auto pr-1">
                {overrideList.map((item) => (
                  <div
                    key={item.kanji}
                    className="p-2.5 rounded-xl bg-indigo-50/70 border border-indigo-200 flex items-center justify-between gap-2 text-xs"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setKanjiInput(item.kanji);
                        setReadingInput(item.reading);
                      }}
                      className="text-left min-w-0 flex-1"
                    >
                      <span className="font-black text-slate-900">{item.kanji}</span>
                      <span className="mx-1.5 text-slate-400">→</span>
                      <span className="font-bold text-indigo-700">
                        {item.reading ? item.reading : '(Đã ẩn Ruby)'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setPendingAction({
                          type: 'reset',
                          kanji: item.kanji,
                          reading: ''
                        })
                      }
                      title="Khôi phục bản gốc"
                      className="p-1.5 rounded-lg bg-white hover:bg-rose-50 text-rose-600 border border-rose-200 shrink-0"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tra cứu nhanh từ điển hệ thống để bấm vào sửa ngay */}
          <div className="space-y-2">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm từ trong từ điển Ruby để bấm chọn chỉnh sửa..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 max-h-48 overflow-y-auto pr-1">
              {filteredBase.map(([k, v]) => {
                const hasCustom = Object.prototype.hasOwnProperty.call(overrides, k);
                const curReading = hasCustom ? overrides[k] : v;
                return (
                  <button
                    key={k}
                    type="button"
                    onClick={() => {
                      setKanjiInput(k);
                      setReadingInput(curReading);
                    }}
                    className={`p-2 rounded-xl border text-left text-xs transition hover:border-amber-400 ${
                      hasCustom
                        ? 'bg-amber-50 border-amber-300'
                        : 'bg-white border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <p className="font-black text-slate-900 truncate">{k}</p>
                    <p className="text-[11px] font-semibold text-slate-500 truncate">
                      {curReading || '(Ẩn Ruby)'}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold transition"
          >
            Đóng
          </button>
        </div>
      </div>

      {/* Hộp thoại XÁC NHẬN LẠI trước khi lưu / ẩn / khôi phục thẻ Ruby */}
      {pendingAction && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Xác nhận lưu chỉnh sửa thẻ Ruby"
          className="fixed inset-0 z-[130] bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-2xl border border-amber-300 space-y-4">
            <div className="flex items-start gap-2.5">
              <span className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-xl shrink-0">
                ✍️
              </span>
              <div>
                <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                  {pendingAction.type === 'reset'
                    ? 'Xác nhận khôi phục thẻ Ruby'
                    : pendingAction.type === 'hide'
                      ? 'Xác nhận ẩn thẻ Ruby'
                      : 'Xác nhận lưu chỉnh sửa thẻ Ruby'}
                </h4>
                <p className="text-xs text-amber-700 font-bold mt-0.5">
                  「{pendingAction.kanji}」
                  {pendingAction.type === 'save' ? ` → 「${pendingAction.reading}」` : ''}
                </p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-xl p-3 leading-relaxed">
              {pendingAction.type === 'reset'
                ? 'Thẻ Ruby này sẽ được khôi phục về cách đọc mặc định của hệ thống.'
                : pendingAction.type === 'hide'
                  ? 'Thẻ ふりがな của từ này sẽ được ẩn trên toàn hệ thống.'
                  : 'Thay đổi này sẽ được đồng bộ ngay lập tức cho toàn bộ người dùng trên hệ thống.'}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={saving}
                onClick={() => setPendingAction(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
              >
                Hủy
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={executePendingAction}
                className="flex-1 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 disabled:opacity-50 text-slate-950 text-xs font-black transition"
              >
                {saving ? 'Đang lưu...' : 'Xác nhận'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
