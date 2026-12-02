import React, { useEffect, useRef, useState } from 'react';
import { RefreshCw } from 'lucide-react';

const TRIGGER_THRESHOLD = 82;
const MAX_PULL = 120;

export function PullToRefresh() {
  const [pullDistance, setPullDistance] = useState(0);
  const [refreshing, setRefreshing] = useState(false);

  const startYRef = useRef(0);
  const startXRef = useRef(0);
  const pullingRef = useRef(false);
  const pullDistRef = useRef(0);

  useEffect(() => {
    const getScrollTop = () =>
      window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;

    const onTouchStart = (e) => {
      if (refreshing || e.touches.length !== 1) return;
      const insideModal = e.target?.closest?.('[role="dialog"], [role="menu"]');
      if (insideModal || getScrollTop() > 2) return;
      startYRef.current = e.touches[0].clientY;
      startXRef.current = e.touches[0].clientX;
      pullingRef.current = true;
      pullDistRef.current = 0;
    };

    const onTouchMove = (e) => {
      if (!pullingRef.current || refreshing || e.touches.length !== 1) return;
      if (getScrollTop() > 2) {
        pullingRef.current = false;
        pullDistRef.current = 0;
        setPullDistance(0);
        return;
      }
      const deltaY = e.touches[0].clientY - startYRef.current;
      const deltaX = Math.abs(e.touches[0].clientX - startXRef.current);
      // Bỏ qua nếu người dùng đang vuốt ngang
      if (deltaX > Math.abs(deltaY) && deltaX > 15) {
        pullingRef.current = false;
        pullDistRef.current = 0;
        setPullDistance(0);
        return;
      }
      if (deltaY > 10) {
        const damped = Math.min(MAX_PULL, Math.round(deltaY * 0.52));
        pullDistRef.current = damped;
        setPullDistance(damped);
      } else {
        pullDistRef.current = 0;
        setPullDistance(0);
      }
    };

    const onTouchEnd = () => {
      if (!pullingRef.current) return;
      pullingRef.current = false;
      if (pullDistRef.current >= TRIGGER_THRESHOLD) {
        setRefreshing(true);
        setPullDistance(66);
        setTimeout(() => {
          window.location.reload();
        }, 420);
      } else {
        pullDistRef.current = 0;
        setPullDistance(0);
      }
    };

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('touchcancel', onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [refreshing]);

  if (pullDistance <= 6 && !refreshing) return null;

  const ready = pullDistance >= TRIGGER_THRESHOLD || refreshing;

  return (
    <div
      aria-live="polite"
      style={{ transform: `translateY(${Math.min(pullDistance, 72) - 44}px)` }}
      className="fixed top-0 inset-x-0 pt-safe z-[90] flex justify-center pointer-events-none transition-transform duration-150"
    >
      <div
        className={`mt-2 px-4 py-2 rounded-full shadow-lg border text-xs font-bold inline-flex items-center gap-2 ${
          ready
            ? 'bg-slate-900 text-white border-slate-700'
            : 'bg-white text-slate-700 border-slate-200'
        }`}
      >
        <RefreshCw
          className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`}
          style={!refreshing ? { transform: `rotate(${pullDistance * 2.5}deg)` } : undefined}
        />
        <span>
          {refreshing
            ? 'Đang tải lại trang này...'
            : ready
              ? 'Thả tay để tải lại trang này'
              : 'Vuốt xuống để tải lại trang này'}
        </span>
      </div>
    </div>
  );
}
