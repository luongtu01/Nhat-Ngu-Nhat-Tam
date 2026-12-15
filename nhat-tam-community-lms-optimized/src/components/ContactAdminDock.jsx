import React, { useState, useMemo, useRef, useEffect } from 'react';
import { X, Send, CheckCircle2, Clock, User, Trash2 } from 'lucide-react';
import { SYSTEM_ROLES, isAnyAdminRole } from '../lib/constants';
import { saveUserToFirestore } from '../lib/realtimeSyncService';
import { SponsorAdsModal } from './SponsorAdsModal';
import {
  computeUserStarBadge,
  subscribeStarBadgeRecords,
  subscribeTwoDeviceEnforcement
} from '../lib/starBadgeService';
import { setupAutoOsNotificationPermissionOnFirstTap } from '../lib/deviceNotifications';


const STAR_3D_PALETTES = {
  none: { top: '#FFF7AE', mid: '#FACC15', bottom: '#D97706', stroke: '#FEF3C7' },
  red: { top: '#FFE4E6', mid: '#FB7185', bottom: '#BE123C', stroke: '#FECDD3' },
  green: { top: '#D1FAE5', mid: '#34D399', bottom: '#047857', stroke: '#A7F3D0' },
  gold: { top: '#FEF9C3', mid: '#FACC15', bottom: '#B45309', stroke: '#FEF08A' },
  silver: { top: '#FFFFFF', mid: '#E2E8F0', bottom: '#64748B', stroke: '#F8FAFC' }
};

function Star3DIcon({ colorKey = 'gold', rotated = false }) {
  const pal = STAR_3D_PALETTES[colorKey] || STAR_3D_PALETTES.gold;
  const gradId = `nt-star-3d-grad-${colorKey}`;
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={`nt-star-3d-svg w-7 h-7 select-none transition-transform duration-300 ${
        rotated ? 'rotate-[144deg] scale-110' : 'rotate-0'
      }`}
    >
      <defs>
        <linearGradient id={gradId} x1="15%" y1="10%" x2="85%" y2="95%">
          <stop offset="0%" stopColor={pal.top} />
          <stop offset="50%" stopColor={pal.mid} />
          <stop offset="100%" stopColor={pal.bottom} />
        </linearGradient>
      </defs>
      {/* Đế nổi 3D tạo chiều sâu phía sau ngôi sao */}
      <path
        d="M32 6.5 L39.8 22.3 L57.2 24.8 L44.6 37.1 L47.6 54.4 L32 46.2 L16.4 54.4 L19.4 37.1 L6.8 24.8 L24.2 22.3 Z"
        fill="rgba(15,23,42,0.28)"
        transform="translate(0, 2.2)"
      />
      {/* Mặt chính 3D gradient */}
      <path
        d="M32 5 L39.8 20.8 L57.2 23.3 L44.6 35.6 L47.6 52.9 L32 44.7 L16.4 52.9 L19.4 35.6 L6.8 23.3 L24.2 20.8 Z"
        fill={`url(#${gradId})`}
        stroke={pal.stroke}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Mảng phản chiếu ánh sáng 3D góc trên trái */}
      <path
        d="M32 8.5 L37.8 21.8 L25.2 23.2 L19.5 31.5 L11.4 24.6 L25.4 22.4 Z"
        fill="rgba(255,255,255,0.45)"
      />
    </svg>
  );
}

const STAR_ORBIT_RADIUS = 84;

function readFloatingDockCounts() {
  if (typeof window === 'undefined' || !window.__ntDockCounts) {
    return { notiBadge: 0, chatBadge: 0, openPanel: null };
  }
  return {
    notiBadge: Number(window.__ntDockCounts.notiBadge) || 0,
    chatBadge: Number(window.__ntDockCounts.chatBadge) || 0,
    openPanel: window.__ntDockCounts.openPanel || null
  };
}

function dispatchFloatingDockOpen(panelName) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('nt:dock-open', { detail: { panel: panelName } }));
}

function purgeUsernameFromLocalDeletedCaches(username) {
  if (typeof localStorage === 'undefined' || !username) return;
  const cleanUname = String(username).trim().toLowerCase();
  if (!cleanUname) return;
  try {
    for (let i = 0; i < localStorage.length; i += 1) {
      const k = localStorage.key(i);
      if (!k || !k.includes('nt_deleted_users_v1')) continue;
      const raw = localStorage.getItem(k);
      if (!raw) continue;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.some((x) => String(x || '').toLowerCase() === cleanUname)) {
        const cleaned = parsed.filter((x) => String(x || '').toLowerCase() !== cleanUname);
        localStorage.setItem(k, JSON.stringify(cleaned));
      }
    }
  } catch {
    // Bỏ qua nếu trình duyệt chặn storage
  }
}

export function ContactAdminDock({
  t,
  currentUser,
  users = [],
  open,
  onOpenDockPanel,
  onToggleOpen,
  onClose,
  supportRequests = [],
  onSendSupportRequest,
  onResolveSupportRequest,
  onDeleteSupportRequest,
  onViewProfile
}) {
  const textareaRef = useRef(null);
  const starHubRef = useRef(null);
  const safeguardedUidRef = useRef('');

  const [starMenuOpen, setStarMenuOpen] = useState(false);
  const [starBadgeMap, setStarBadgeMap] = useState({});
  const [evictedDeviceAlert, setEvictedDeviceAlert] = useState(false);

  useEffect(() => subscribeStarBadgeRecords(setStarBadgeMap), []);

  // Tự động xin quyền thông báo ra màn hình điện thoại ở lần chạm đầu tiên
  useEffect(() => {
    setupAutoOsNotificationPermissionOnFirstTap();
  }, []);

  // Giới hạn tối đa 2 thiết bị đăng nhập / tài khoản: khi đăng nhập trên thiết bị thứ 3 -> tự động đăng xuất thiết bị thứ 1
  useEffect(() => {
    if (!currentUser?.id) return undefined;
    return subscribeTwoDeviceEnforcement(currentUser.id, () => {
      setEvictedDeviceAlert(true);
      setTimeout(() => {
        window.location.reload();
      }, 1600);
    });
  }, [currentUser?.id]);
  const [dockCounts, setDockCounts] = useState(() => readFloatingDockCounts());

  const [content, setContent] = useState('');
  const [sending, setSending] = useState(false);
  const [replyDrafts, setReplyDrafts] = useState({});
  const [showAdsModal, setShowAdsModal] = useState(false);
  const [pendingDeleteSupport, setPendingDeleteSupport] = useState(null);
  const [deletingSupport, setDeletingSupport] = useState(false);

  const isAdmin = isAnyAdminRole(currentUser?.systemRole);
  // Vai trò từ Admin trở lên (Admin, Phó Super Admin, Super Admin) có quyền xoá nội dung đã hỗ trợ xong
  const canDeleteResolvedSupport =
    currentUser?.systemRole === SYSTEM_ROLES.ADMIN ||
    currentUser?.systemRole === SYSTEM_ROLES.DEPUTY_SUPER_ADMIN ||
    currentUser?.systemRole === SYSTEM_ROLES.SUPER_ADMIN;

  // Lớp bảo vệ tài khoản đa thiết bị: đảm bảo tài khoản đang đăng nhập không bị lọc nhầm bởi bộ nhớ cũ
  // và luôn giữ bản ghi đầy đủ (kèm usernameLower) trên Firestore khi chuyển thiết bị.
  useEffect(() => {
    if (!currentUser?.id || currentUser.accessStatus === 'revoked') return;
    if (safeguardedUidRef.current === currentUser.id) return;
    safeguardedUidRef.current = currentUser.id;

    const cleanUname = String(currentUser.username || '').trim().toLowerCase();
    if (cleanUname) {
      purgeUsernameFromLocalDeletedCaches(cleanUname);
    }
    try {
      saveUserToFirestore({
        ...currentUser,
        usernameLower: cleanUname || currentUser.usernameLower || '',
        accessStatus: currentUser.accessStatus || 'active',
        isOnline: true,
        lastSeenAt: Date.now()
      });
    } catch {
      // Giữ an toàn không làm gián đoạn giao diện
    }
  }, [currentUser]);

  // Đồng bộ số lượng thông báo từ 💬 Chat & 🌐 Thông báo về nút ⭐️
  useEffect(() => {
    const syncCounts = (evt) => {
      const detail = evt?.detail || readFloatingDockCounts();
      setDockCounts({
        notiBadge: Number(detail.notiBadge) || 0,
        chatBadge: Number(detail.chatBadge) || 0,
        openPanel: detail.openPanel || null
      });
      if (detail.openPanel === 'chat' || detail.openPanel === 'notifications') {
        setStarMenuOpen(false);
      }
    };
    syncCounts();
    window.addEventListener('nt:dock-counts-changed', syncCounts);
    return () => {
      window.removeEventListener('nt:dock-counts-changed', syncCounts);
    };
  }, []);

  // Tự thu gọn vòng xoay ⭐️ khi mở bảng ☎️ Liên hệ Admin
  useEffect(() => {
    if (open) {
      setStarMenuOpen(false);
    }
  }, [open]);

  // Chỉ đóng vòng xoay ⭐️ khi bấm hẳn ra ngoài cụm ⭐️ (vùng đệm bán nguyệt giữ menu không tắt khi bấm lệch nhẹ)
  useEffect(() => {
    if (!starMenuOpen) return undefined;
    const handleOutside = (e) => {
      if (starHubRef.current && !starHubRef.current.contains(e.target)) {
        setStarMenuOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setStarMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside, { passive: true });
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [starMenuOpen]);

  // Chỉ đóng khung ☎️ bằng phím Escape, nút X hoặc bấm từ ⭐️ — không tự đóng khi chạm vào ô nhập trên điện thoại
  useEffect(() => {
    if (!open) return undefined;
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        if (pendingDeleteSupport) {
          setPendingDeleteSupport(null);
        } else {
          onClose();
        }
      }
    };
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open, onClose, pendingDeleteSupport]);

  const unresolvedCount = useMemo(
    () => (supportRequests || []).filter((r) => r && r.status !== 'resolved').length,
    [supportRequests]
  );

  const visibleRequests = useMemo(() => {
    const list = Array.isArray(supportRequests) ? [...supportRequests] : [];
    const filtered = isAdmin
      ? list
      : list.filter(
          (r) =>
            r.userId === currentUser?.id ||
            (r.username && r.username === currentUser?.username)
        );
    return filtered.sort((a, b) => {
      const aResolved = a.status === 'resolved' ? 1 : 0;
      const bResolved = b.status === 'resolved' ? 1 : 0;
      if (aResolved !== bResolved) return aResolved - bResolved;
      return (b.ts || 0) - (a.ts || 0);
    });
  }, [supportRequests, isAdmin, currentUser]);

  const sd = t.supportDock || {
    buttonTitle: 'Liên hệ Admin',
    title: 'Liên hệ Admin',
    adminSubtitlePending: 'yêu cầu đang chờ hỗ trợ',
    adminSubtitleClear: 'Tất cả yêu cầu đã được hỗ trợ',
    userSubtitle: 'Gửi nội dung cần Admin hỗ trợ trực tiếp',
    inputLabel: 'Nội dung cần hỗ trợ',
    inputPlaceholder: 'Nhập nội dung cần hỗ trợ...',
    sendBtn: 'Gửi yêu cầu hỗ trợ',
    sendingBtn: 'Đang gửi...',
    listHeadingAdmin: 'Danh sách yêu cầu hỗ trợ từ thành viên',
    listHeadingUser: 'Yêu cầu hỗ trợ của bạn',
    emptyAdmin: 'Hiện chưa có yêu cầu hỗ trợ nào.',
    emptyUser: 'Bạn chưa gửi yêu cầu hỗ trợ nào.',
    statusPending: 'Cần hỗ trợ',
    statusResolved: 'Đã hỗ trợ',
    markResolvedBtn: 'Đã hỗ trợ',
    replyPlaceholder: 'Ghi chú phản hồi cho user (tùy chọn)...',
    deleteBtn: 'Xoá nội dung đã hỗ trợ',
    deleteConfirmTitle: 'Xác nhận xoá nội dung đã hỗ trợ',
    deleteConfirmDesc:
      'Bạn có chắc chắn muốn xoá nội dung đã hỗ trợ này khỏi hệ thống để làm mới mục Liên hệ Admin không?',
    deleteConfirmBtn: 'Xác nhận xoá'
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = content.trim();
    if (!trimmed || sending) return;
    setSending(true);
    try {
      if (onSendSupportRequest) {
        await onSendSupportRequest(trimmed);
      }
      setContent('');
    } finally {
      setSending(false);
    }
  };

  const handleConfirmDeleteSupport = async () => {
    if (!pendingDeleteSupport || !onDeleteSupportRequest || deletingSupport) return;
    setDeletingSupport(true);
    try {
      await onDeleteSupportRequest(pendingDeleteSupport.id);
      setPendingDeleteSupport(null);
    } finally {
      setDeletingSupport(false);
    }
  };

  const adminSupportBadge = isAdmin ? unresolvedCount : 0;
  const totalStarBadge =
    (dockCounts.notiBadge || 0) + (dockCounts.chatBadge || 0) + adminSupportBadge;
  const shouldShakeAdminSupport = isAdmin && unresolvedCount > 0;
  const anySubPanelOpen =
    open || dockCounts.openPanel === 'chat' || dockCounts.openPanel === 'notifications';

  const openTargetFloatingPanel = (panelName) => {
    setStarMenuOpen(false);
    if (open) onClose();
    if (typeof onOpenDockPanel === 'function') {
      onOpenDockPanel(panelName);
    } else {
      dispatchFloatingDockOpen(panelName);
    }
  };

  const handleStarHubClick = (e) => {
    e.stopPropagation();
    if (anySubPanelOpen) {
      if (open) onClose();
      if (dockCounts.openPanel === 'chat' || dockCounts.openPanel === 'notifications') {
        if (typeof onOpenDockPanel === 'function') {
          onOpenDockPanel(null);
        } else {
          dispatchFloatingDockOpen(null);
        }
      }
      setStarMenuOpen(true);
      return;
    }
    setStarMenuOpen((prev) => !prev);
  };

  const myStarBadge = useMemo(
    () => computeUserStarBadge(currentUser, starBadgeMap),
    [currentUser, starBadgeMap]
  );

  // 4 mục xoay tròn nửa vòng bên phải từ trên xuống dưới quanh nút ⭐:
  // 💬 (-90°: trên) -> 🌐 (-30°: trên-phải) -> ☎️ (+30°: dưới-phải) -> ❤️ (+90°: dưới)
  // Thiết kế kích thước to hơn chút xíu (48x48px) và độ trong suốt thanh thoát giúp đỡ mỏi mắt
  const orbitalItems = [
    {
      id: 'chat',
      emoji: '💬',
      label: t.chatDock?.title || 'Chat & Bạn bè',
      angle: -90,
      delayMs: 0,
      badge: dockCounts.chatBadge || 0,
      btnClass:
        dockCounts.openPanel === 'chat'
          ? 'bg-emerald-500/60 border-emerald-200 ring-2 ring-emerald-300/70'
          : 'bg-emerald-500/25 hover:bg-emerald-500/50 border-white/60',
      onClick: (e) => {
        e.stopPropagation();
        openTargetFloatingPanel('chat');
      }
    },
    {
      id: 'notifications',
      emoji: '🌐',
      label: t.notifications?.fullTitle || 'Thông báo',
      angle: -30,
      delayMs: 40,
      badge: dockCounts.notiBadge || 0,
      btnClass:
        dockCounts.openPanel === 'notifications'
          ? 'bg-sky-500/60 border-sky-200 ring-2 ring-sky-300/70'
          : 'bg-sky-500/25 hover:bg-sky-500/50 border-white/60',
      onClick: (e) => {
        e.stopPropagation();
        openTargetFloatingPanel('notifications');
      }
    },
    {
      id: 'support',
      emoji: '☎️',
      label: sd.buttonTitle,
      angle: 30,
      delayMs: 80,
      badge: adminSupportBadge,
      shake: shouldShakeAdminSupport,
      btnClass: open
        ? 'bg-amber-500/60 border-amber-200 ring-2 ring-amber-300/70'
        : 'bg-amber-500/25 hover:bg-amber-500/50 border-white/60',
      onClick: (e) => {
        e.stopPropagation();
        setStarMenuOpen(false);
        if (dockCounts.openPanel === 'chat' || dockCounts.openPanel === 'notifications') {
          if (typeof onOpenDockPanel === 'function') {
            onOpenDockPanel(null);
          } else {
            dispatchFloatingDockOpen(null);
          }
        }
        onToggleOpen();
      }
    },
    {
      id: 'sponsor',
      emoji: '❤️',
      label: t.sponsorAds?.buttonLabel || 'Xem quảng cáo ủng hộ Nhất Tâm',
      angle: 90,
      delayMs: 120,
      badge: 0,
      btnClass: 'bg-rose-500/25 hover:bg-rose-500/50 border-white/60',
      onClick: (e) => {
        e.stopPropagation();
        setStarMenuOpen(false);
        if (open) onClose();
        if (dockCounts.openPanel === 'chat' || dockCounts.openPanel === 'notifications') {
          if (typeof onOpenDockPanel === 'function') {
            onOpenDockPanel(null);
          } else {
            dispatchFloatingDockOpen(null);
          }
        }
        setShowAdsModal(true);
      }
    }
  ];

  return (
    <>
      {/* GIAO DIỆN THẢ NỔI LÊN KHI CHỌN ☎️ LIÊN HỆ ADMIN */}
      {open && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label={sd.title}
          onMouseDown={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => e.stopPropagation()}
          className="nt-fly-up-left fixed left-2.5 sm:left-4 md:left-6 bottom-[calc(4.45rem+env(safe-area-inset-bottom,0px))] md:bottom-6 z-[55] w-[325px] sm:w-[375px] max-w-[calc(100vw-20px)] max-h-[66dvh] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden"
        >
          {/* Header gọn đẹp, dễ đọc */}
          <div className="px-3.5 py-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-base leading-none shrink-0" aria-hidden="true">☎️</span>
              <div className="min-w-0">
                <h3 className="font-extrabold text-sm truncate">{sd.title}</h3>
                <p className="text-[11px] text-amber-100 truncate">
                  {isAdmin
                    ? unresolvedCount > 0
                      ? `${unresolvedCount} ${sd.adminSubtitlePending}`
                      : sd.adminSubtitleClear
                    : sd.userSubtitle}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.common.close}
              className="p-1 rounded-lg hover:bg-white/15 text-white/90 shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Ô nhập "Nội dung cần hỗ trợ" + nút Gửi */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-amber-50/60 border-b border-slate-200 space-y-2 shrink-0"
          >
            <label
              htmlFor="nt-support-content-input"
              className="block text-xs font-extrabold text-slate-800"
            >
              {sd.inputLabel}
            </label>
            <textarea
              id="nt-support-content-input"
              ref={textareaRef}
              rows={2}
              required
              maxLength={1500}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              onMouseDown={(e) => e.stopPropagation()}
              onTouchStart={(e) => e.stopPropagation()}
              onClick={(e) => e.stopPropagation()}
              placeholder={sd.inputPlaceholder}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
            />
            <button
              type="submit"
              disabled={sending || !content.trim()}
              className="w-full py-2 px-3.5 rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-45 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 shadow-2xs transition"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{sending ? sd.sendingBtn : sd.sendBtn}</span>
            </button>
          </form>

          {/* Danh sách hiển thị Tên user + ID + Nội dung cần hỗ trợ */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2.5 bg-slate-50/70">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 px-0.5">
              {isAdmin ? sd.listHeadingAdmin : sd.listHeadingUser} ({visibleRequests.length})
            </p>

            {visibleRequests.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-500">
                {isAdmin ? sd.emptyAdmin : sd.emptyUser}
              </div>
            ) : (
              visibleRequests.map((item) => {
                const isResolved = item.status === 'resolved';
                const targetUserObj = users.find(
                  (u) =>
                    (item.userId && u.id === item.userId) ||
                    (item.username && u.username === item.username)
                );

                return (
                  <div
                    key={item.id}
                    className={`p-3 rounded-xl border space-y-2 transition ${
                      isResolved
                        ? 'bg-white border-slate-200'
                        : 'bg-amber-50/80 border-amber-300 shadow-2xs'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <User className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                          {targetUserObj && onViewProfile ? (
                            <button
                              type="button"
                              onClick={() => {
                                onClose();
                                onViewProfile(targetUserObj);
                              }}
                              className="font-extrabold text-xs sm:text-sm text-slate-900 hover:text-rose-600 hover:underline truncate text-left"
                            >
                              {item.userName}
                            </button>
                          ) : (
                            <span className="font-extrabold text-xs sm:text-sm text-slate-900 truncate">
                              {item.userName}
                            </span>
                          )}
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-slate-900 text-white">
                            ID: @{item.username}
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-500 mt-0.5 inline-flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span>{new Date(item.createdAt).toLocaleString('vi-VN')}</span>
                        </p>
                      </div>

                      <span
                        className={`shrink-0 text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                          isResolved
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-rose-600 text-white'
                        }`}
                      >
                        {isResolved ? `✓ ${sd.statusResolved}` : sd.statusPending}
                      </span>
                    </div>

                    <p className="text-[13px] sm:text-sm text-slate-900 leading-relaxed whitespace-pre-line break-words bg-white/90 p-2.5 rounded-lg border border-slate-200/80">
                      {item.content}
                    </p>

                    {item.adminReply && (
                      <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 space-y-0.5">
                        <p className="font-bold text-emerald-800">
                          ✓ Phản hồi từ {item.resolvedBy || 'Admin'}:
                        </p>
                        <p className="whitespace-pre-line break-words">{item.adminReply}</p>
                      </div>
                    )}

                    {/* Nút "Đã hỗ trợ" khi yêu cầu đang chờ hỗ trợ */}
                    {isAdmin && !isResolved && (
                      <div className="pt-1 space-y-1.5">
                        <input
                          type="text"
                          value={replyDrafts[item.id] || ''}
                          onChange={(e) =>
                            setReplyDrafts((prev) => ({ ...prev, [item.id]: e.target.value }))
                          }
                          placeholder={sd.replyPlaceholder}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const note = (replyDrafts[item.id] || '').trim();
                            if (onResolveSupportRequest) {
                              onResolveSupportRequest(item.id, note);
                            }
                            setReplyDrafts((prev) => {
                              const next = { ...prev };
                              delete next[item.id];
                              return next;
                            });
                          }}
                          className="w-full py-1.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1 transition"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{sd.markResolvedBtn}</span>
                        </button>
                      </div>
                    )}

                    {/* Nút xoá nội dung đã hỗ trợ (chỉ hiển thị cho Admin, Phó Super Admin, Super Admin sau khi đã hỗ trợ xong) */}
                    {canDeleteResolvedSupport && isResolved && (
                      <div className="pt-1 flex justify-end">
                        <button
                          type="button"
                          onClick={() => setPendingDeleteSupport(item)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-bold transition"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>{sd.deleteBtn}</span>
                        </button>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* Thông báo tự động đăng xuất khi tài khoản đăng nhập thêm ở thiết bị thứ 3 */}
      {evictedDeviceAlert && (
        <div
          role="alert"
          className="fixed inset-0 z-[120] bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-sm w-full p-5 text-center shadow-2xl border border-amber-200 space-y-2.5">
            <div className="text-3xl">📱</div>
            <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
              {t.auth?.deviceEvictedTitle || 'Phiên đăng nhập đã chuyển sang thiết bị mới'}
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              {t.auth?.deviceEvictedDesc ||
                'Tài khoản của bạn đã đăng nhập trên thiết bị thứ 3. Thiết bị này sẽ tự động đăng xuất để đảm bảo giới hạn tối đa 2 thiết bị.'}
            </p>
          </div>
        </div>
      )}

      {/* NÚT ⭐ THAY THẾ VỊ TRÍ CỦA ❤️ — GOM 4 MỤC 💬 🌐 ☎️ ❤️ TO HƠN & TRONG SUỐT DỊU MẮT */}
      <div
        ref={starHubRef}
        data-nt-star-hub="true"
        onMouseDown={(e) => e.stopPropagation()}
        onTouchStart={(e) => e.stopPropagation()}
        className="fixed left-3 sm:left-4 md:left-6 bottom-[calc(8.9rem+env(safe-area-inset-bottom,0px))] md:bottom-28 z-50"
      >
        <div className="relative w-12 h-12 flex items-center justify-center">
          {/* Đĩa bán nguyệt đón chạm dịu nhẹ */}
          {starMenuOpen && (
            <div
              onMouseDown={(e) => e.stopPropagation()}
              onTouchStart={(e) => e.stopPropagation()}
              onClick={(e) => e.stopPropagation()}
              aria-hidden="true"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[232px] h-[232px] rounded-full bg-white/10 backdrop-blur-[2px] border border-dashed border-amber-400/45 transition-all duration-300"
              style={{ clipPath: 'inset(0 0 0 38%)' }}
            />
          )}

          {/* 4 MỤC XOAY TRÒN QUANH ⭐: 💬 (-90°) → 🌐 (-30°) → ☎️ (+30°) → ❤️ (+90°) */}
          {orbitalItems.map((item) => (
            <button
              key={item.id}
              type="button"
              tabIndex={starMenuOpen ? 0 : -1}
              aria-hidden={!starMenuOpen}
              aria-label={item.label}
              title={item.label}
              data-open={starMenuOpen ? 'true' : 'false'}
              onMouseDown={(e) => e.stopPropagation()}
              onTouchStart={(e) => e.stopPropagation()}
              onClick={item.onClick}
              style={{
                '--nt-orbit-angle': `${item.angle}deg`,
                '--nt-orbit-radius': `${STAR_ORBIT_RADIUS}px`,
                transitionDelay: starMenuOpen ? `${item.delayMs}ms` : '0ms'
              }}
              className={`nt-star-orbit-item before:content-[''] before:absolute before:-inset-2 before:rounded-full w-12 h-12 rounded-full border shadow-md backdrop-blur-md flex items-center justify-center cursor-pointer ${item.btnClass}`}
            >
              <span
                className={`nt-star-orbit-emoji text-xl leading-none select-none drop-shadow-xs transition-transform duration-150 ${
                  item.shake && starMenuOpen ? 'nt-gentle-shake' : ''
                }`}
                aria-hidden="true"
              >
                {item.emoji}
              </span>
              {item.badge > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[19px] h-[19px] px-1 rounded-full bg-rose-600/90 text-white text-[10px] font-extrabold flex items-center justify-center ring-2 ring-white/90 shadow-xs">
                  {item.badge > 99 ? '99+' : item.badge}
                </span>
              )}
            </button>
          ))}

          {/* NÚT TRUNG TÂM ⭐ 3D NỔI BẬT + RUNG LẮC CỰC NHẸ NHÀNG LIÊN TỤC TẠI CHỖ */}
          <button
            type="button"
            onMouseDown={(e) => e.stopPropagation()}
            onTouchStart={(e) => e.stopPropagation()}
            onClick={handleStarHubClick}
            aria-expanded={starMenuOpen}
            aria-haspopup="menu"
            aria-label="Tiện ích & Huy hiệu ⭐ Nhất Tâm"
            title={myStarBadge.level > 0 ? `Huy hiệu ⭐ (${myStarBadge.labelVi})` : 'Tiện ích & Thông báo Nhất Tâm'}
            className={`nt-star-3d-orb relative z-10 before:content-[''] before:absolute before:-inset-1 before:rounded-full w-[52px] h-[52px] rounded-full border-2 backdrop-blur-md flex items-center justify-center cursor-pointer active:scale-95 transition-all duration-300 ${
              starMenuOpen || anySubPanelOpen
                ? `opacity-100 ring-4 ring-amber-300/50 ${myStarBadge.hubClass}`
                : `opacity-90 hover:opacity-100 ${myStarBadge.hubClass}`
            }`}
          >
            {/* Vệt ánh bóng kính 3D ở đỉnh nút */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1 left-2.5 w-6 h-2.5 rounded-full bg-white/45 blur-[1px]"
            />
            <Star3DIcon colorKey={myStarBadge.colorKey} rotated={starMenuOpen} />
            {totalStarBadge > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-rose-600 text-white text-[11px] font-extrabold flex items-center justify-center ring-2 ring-white shadow-sm">
                {totalStarBadge > 99 ? '99+' : totalStarBadge}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* GIAO DIỆN XÁC NHẬN TRƯỚC KHI XOÁ NỘI DUNG ĐÃ HỖ TRỢ KHỎI HỆ THỐNG */}
      {pendingDeleteSupport && canDeleteResolvedSupport && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={sd.deleteConfirmTitle}
          onMouseDown={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
          onClick={(e) => e.stopPropagation()}
          className="fixed inset-0 z-[105] bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-red-200 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-red-100 text-red-700 flex items-center justify-center shrink-0">
                  <Trash2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-red-900 text-sm sm:text-base">
                    {sd.deleteConfirmTitle}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {pendingDeleteSupport.userName} (ID: @{pendingDeleteSupport.username})
                  </p>
                </div>
              </div>
              <button
                type="button"
                disabled={deletingSupport}
                onClick={() => setPendingDeleteSupport(null)}
                aria-label={t.common.close}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-red-50/75 border border-red-200 space-y-2 text-xs sm:text-sm">
              <p className="text-red-950 font-medium leading-relaxed">
                {sd.deleteConfirmDesc}
              </p>
              <p className="text-xs text-slate-700 bg-white p-2.5 rounded-lg border border-slate-200 line-clamp-3 break-words">
                “{pendingDeleteSupport.content}”
              </p>
            </div>

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                disabled={deletingSupport}
                onClick={() => setPendingDeleteSupport(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                {t.common.cancel}
              </button>
              <button
                type="button"
                disabled={deletingSupport}
                onClick={handleConfirmDeleteSupport}
                className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 transition"
              >
                <Trash2 className="w-4 h-4" />
                <span>{sd.deleteConfirmBtn}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <SponsorAdsModal
        open={showAdsModal}
        onClose={() => setShowAdsModal(false)}
        t={t}
        currentUser={currentUser}
      />
    </>
  );
}
