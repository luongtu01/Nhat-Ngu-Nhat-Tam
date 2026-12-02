import React, { useMemo, useState } from 'react';
import { AlertTriangle, Copy, Check, ExternalLink, X } from 'lucide-react';
import { copyTextSafely, isStandalonePwa } from '../lib/deviceNotifications';

export function detectInAppBrowser() {
  if (typeof navigator === 'undefined') return false;
  // QUAN TRỌNG: Nếu đang chạy dưới dạng PWA đã cài lên màn hình chính iPhone/Android -> KHÔNG bao giờ báo In-App Browser
  if (isStandalonePwa()) return false;

  const ua = navigator.userAgent || '';
  if (/FBAN|FBAV|FB_IAB|FBIOS|FB4A|Instagram|Zalo|Line|Messenger/i.test(ua)) {
    return true;
  }
  if (typeof window !== 'undefined') {
    const hasFbclid = window.location.search.includes('fbclid=');
    const isIosWebView = /iPhone|iPad|iPod/i.test(ua) && !/Safari/i.test(ua) && !/CriOS|FxiOS/i.test(ua);
    const isAndroidWebView = /Android/i.test(ua) && /; wv\)/i.test(ua);
    if (isIosWebView || isAndroidWebView) return true;
    if (
      hasFbclid &&
      document.referrer &&
      /facebook\.com|l\.facebook\.com/i.test(document.referrer) &&
      /Mobile/i.test(ua)
    ) {
      return true;
    }
  }
  return false;
}

export function InAppBrowserBanner({ t }) {
  const isInApp = useMemo(() => detectInAppBrowser(), []);
  const [copied, setCopied] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  if (!isInApp || dismissed) return null;

  const cleanUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : '';

  const handleCopyUrl = async () => {
    const ok = await copyTextSafely(cleanUrl);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div className="sticky top-0 z-50 pt-safe bg-amber-500 text-white px-3 sm:px-4 py-2.5 text-xs font-medium shadow-md">
      <div className="max-w-5xl mx-auto flex items-start justify-between gap-2.5">
        <div className="flex items-start gap-2 min-w-0">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-100" />
          <div className="space-y-1.5">
            <p className="leading-relaxed font-semibold">
              {t?.fbBanner ||
                'Bạn đang mở từ trình duyệt Facebook / ứng dụng. Hãy bấm dấu 3 chấm (⋯) và chọn "Mở bằng trình duyệt" (Safari / Chrome) để sử dụng ổn định và tải app ra màn hình chính!'}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopyUrl}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white text-amber-900 font-bold text-[11px] hover:bg-amber-50 transition"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Đã sao chép link — hãy dán vào Safari / Chrome' : 'Sao chép link mở Safari / Chrome'}</span>
              </button>
              <span className="inline-flex items-center gap-1 text-[11px] text-amber-100">
                <ExternalLink className="w-3 h-3" />
                <span>Góc trên phải (⋯) → Mở bằng Safari / Chrome</span>
              </span>
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Đóng thông báo"
          className="p-1 rounded-lg hover:bg-white/15 shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
