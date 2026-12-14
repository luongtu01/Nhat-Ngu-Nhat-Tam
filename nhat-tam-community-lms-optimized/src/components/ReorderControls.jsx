import React, { useState, useCallback, useEffect } from 'react';
import {
  ArrowUpDown, ArrowUp, ArrowDown, ChevronsUp, ChevronsDown, Check, X, ShieldAlert
} from 'lucide-react';
import { getEffectiveSystemRole, isSuperOrDeputy } from '../lib/constants';
import {
  applyDisplayOrder,
  getCachedDisplayOrderMap,
  saveDisplayOrderForScope,
  subscribeDisplayOrders
} from '../lib/orderManagerService';

export function useDisplayOrderMap() {
  const [orderMap, setOrderMap] = useState(() => getCachedDisplayOrderMap());
  useEffect(() => subscribeDisplayOrders(setOrderMap), []);
  return orderMap;
}

export function useReorderController({
  scopeKey,
  items = [],
  currentUser,
  t,
  showToast
}) {
  const canReorder = isSuperOrDeputy(getEffectiveSystemRole(currentUser));
  const orderMap = useDisplayOrderMap();

  const [isReordering, setIsReordering] = useState(false);
  const [draftIds, setDraftIds] = useState([]);
  const [confirmStartOpen, setConfirmStartOpen] = useState(false);
  const [confirmSaveOpen, setConfirmSaveOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const savedOrderedIds = orderMap?.[scopeKey] || [];
  const orderedItems = isReordering
    ? applyDisplayOrder(items, draftIds)
    : applyDisplayOrder(items, savedOrderedIds);

  useEffect(() => {
    setIsReordering(false);
    setDraftIds([]);
    setConfirmStartOpen(false);
    setConfirmSaveOpen(false);
  }, [scopeKey]);

  const requestStartReorder = useCallback(() => {
    if (!canReorder || items.length < 2) return;
    setConfirmStartOpen(true);
  }, [canReorder, items.length]);

  const confirmStartReorder = useCallback(() => {
    const currentOrder = applyDisplayOrder(items, savedOrderedIds).map((it) => String(it.id));
    setDraftIds(currentOrder);
    setConfirmStartOpen(false);
    setIsReordering(true);
  }, [items, savedOrderedIds]);

  const cancelReorder = useCallback(() => {
    setIsReordering(false);
    setDraftIds([]);
    setConfirmSaveOpen(false);
  }, []);

  const moveItem = useCallback((itemId, direction) => {
    const targetId = String(itemId);
    setDraftIds((prev) => {
      const idx = prev.indexOf(targetId);
      if (idx === -1) return prev;
      const next = [...prev];
      if (direction === 'up' && idx > 0) {
        [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
      } else if (direction === 'down' && idx < next.length - 1) {
        [next[idx + 1], next[idx]] = [next[idx], next[idx + 1]];
      } else if (direction === 'top' && idx > 0) {
        next.splice(idx, 1);
        next.unshift(targetId);
      } else if (direction === 'bottom' && idx < next.length - 1) {
        next.splice(idx, 1);
        next.push(targetId);
      }
      return next;
    });
  }, []);

  const requestSaveReorder = useCallback(() => {
    if (!isReordering) return;
    setConfirmSaveOpen(true);
  }, [isReordering]);

  const confirmSaveReorder = useCallback(async () => {
    if (!canReorder || saving) return;
    setSaving(true);
    try {
      await saveDisplayOrderForScope(scopeKey, draftIds, currentUser?.name || 'Admin');
      setConfirmSaveOpen(false);
      setIsReordering(false);
      if (showToast) {
        showToast(t?.reorder?.savedToast || '✓ Đã lưu thứ tự sắp xếp vị trí thành công!');
      }
    } finally {
      setSaving(false);
    }
  }, [canReorder, saving, scopeKey, draftIds, currentUser?.name, showToast, t?.reorder?.savedToast]);

  return {
    canReorder,
    isReordering,
    orderedItems,
    confirmStartOpen,
    setConfirmStartOpen,
    confirmSaveOpen,
    setConfirmSaveOpen,
    saving,
    requestStartReorder,
    confirmStartReorder,
    cancelReorder,
    moveItem,
    requestSaveReorder,
    confirmSaveReorder
  };
}

export function ReorderToolbar({
  controller,
  t,
  label = ''
}) {
  if (!controller?.canReorder || (controller.orderedItems?.length || 0) < 2) return null;
  const rt = t?.reorder || {};

  if (!controller.isReordering) {
    return (
      <button
        type="button"
        onClick={controller.requestStartReorder}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 text-xs font-bold transition shrink-0"
      >
        <ArrowUpDown className="w-3.5 h-3.5" />
        <span>{label || rt.startBtn || 'Sắp xếp vị trí'}</span>
      </button>
    );
  }

  return (
    <div className="w-full p-2.5 sm:p-3 rounded-2xl bg-amber-50 border-2 border-amber-300 flex flex-wrap items-center justify-between gap-2 shadow-xs">
      <div className="flex items-center gap-2 text-xs font-extrabold text-amber-950">
        <ArrowUpDown className="w-4 h-4 text-amber-700 shrink-0" />
        <span>{rt.activeModeBanner || 'Đang ở chế độ sắp xếp vị trí — dùng mũi tên ↑ ↓ để di chuyển'}</span>
      </div>
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={controller.cancelReorder}
          className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 text-xs font-bold transition"
        >
          {t?.common?.cancel || 'Hủy'}
        </button>
        <button
          type="button"
          onClick={controller.requestSaveReorder}
          className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-xs transition"
        >
          <Check className="w-3.5 h-3.5" />
          <span>{rt.saveBtn || 'Lưu hoàn thành sắp xếp'}</span>
        </button>
      </div>
    </div>
  );
}

export function ReorderItemButtons({
  itemId,
  index,
  total,
  onMove,
  t
}) {
  const rt = t?.reorder || {};
  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="inline-flex items-center gap-1 bg-amber-50 border border-amber-200 rounded-xl p-1 shrink-0"
    >
      <span className="text-[10px] font-extrabold text-amber-900 px-1.5 select-none">
        #{index + 1}
      </span>
      <button
        type="button"
        disabled={index === 0}
        onClick={() => onMove(itemId, 'top')}
        title={rt.moveTop || 'Đưa lên đầu'}
        className="p-1 rounded-lg bg-white hover:bg-amber-100 disabled:opacity-35 text-slate-700 border border-amber-200/80 transition"
      >
        <ChevronsUp className="w-3.5 h-3.5" />
      </button>
      <button
        type="button"
        disabled={index === 0}
        onClick={() => onMove(itemId, 'up')}
        title={rt.moveUp || 'Lên trên'}
        className="p-1 rounded-lg bg-white hover:bg-amber-100 disabled:opacity-35 text-slate-700 border border-amber-200/80 transition"
      >
        <ArrowUp className="w-3.5 h-3.5" />
      </button>
      <button
        type="button"
        disabled={index >= total - 1}
        onClick={() => onMove(itemId, 'down')}
        title={rt.moveDown || 'Xuống dưới'}
        className="p-1 rounded-lg bg-white hover:bg-amber-100 disabled:opacity-35 text-slate-700 border border-amber-200/80 transition"
      >
        <ArrowDown className="w-3.5 h-3.5" />
      </button>
      <button
        type="button"
        disabled={index >= total - 1}
        onClick={() => onMove(itemId, 'bottom')}
        title={rt.moveBottom || 'Đưa xuống cuối'}
        className="p-1 rounded-lg bg-white hover:bg-amber-100 disabled:opacity-35 text-slate-700 border border-amber-200/80 transition"
      >
        <ChevronsDown className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

export function ReorderConfirmModals({ controller, t }) {
  if (!controller) return null;
  const rt = t?.reorder || {};

  return (
    <>
      {controller.confirmStartOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[105] bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-amber-200 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                  <ArrowUpDown className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                    {rt.confirmStartTitle || 'Xác nhận bắt đầu sắp xếp vị trí'}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {rt.adminOnlySubtitle || 'Chức năng dành riêng cho Phó Super Admin & Super Admin'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => controller.setConfirmStartOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-amber-50/70 border border-amber-200 rounded-xl p-3.5">
              {rt.confirmStartDesc ||
                'Bạn có chắc chắn muốn bật chế độ sắp xếp lại vị trí dữ liệu / tài liệu trong mục này không?'}
            </p>

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => controller.setConfirmStartOpen(false)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                {t?.common?.cancel || 'Hủy'}
              </button>
              <button
                type="button"
                onClick={controller.confirmStartReorder}
                className="flex-1 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-extrabold transition"
              >
                {rt.confirmStartBtn || 'Bắt đầu sắp xếp'}
              </button>
            </div>
          </div>
        </div>
      )}

      {controller.confirmSaveOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[105] bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-emerald-200 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                    {rt.confirmSaveTitle || 'Xác nhận lưu vị trí đã sắp xếp'}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {rt.syncAllDevicesNote || 'Thứ tự mới sẽ được đồng bộ tới tất cả thiết bị'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                disabled={controller.saving}
                onClick={() => controller.setConfirmSaveOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-emerald-50/70 border border-emerald-200 rounded-xl p-3.5">
              {rt.confirmSaveDesc ||
                'Bạn có chắc chắn muốn lưu hoàn thành thứ tự sắp xếp vị trí này trên toàn hệ thống không?'}
            </p>

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                disabled={controller.saving}
                onClick={() => controller.setConfirmSaveOpen(false)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                {rt.keepEditingBtn || 'Quay lại chỉnh tiếp'}
              </button>
              <button
                type="button"
                disabled={controller.saving}
                onClick={controller.confirmSaveReorder}
                className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 transition"
              >
                <Check className="w-4 h-4" />
                <span>{rt.confirmSaveBtn || 'Xác nhận lưu'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
