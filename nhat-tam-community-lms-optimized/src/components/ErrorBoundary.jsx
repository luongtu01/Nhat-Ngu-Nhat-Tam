import React from 'react';
import { RefreshCw, AlertTriangle } from 'lucide-react';

async function purgeAllCachesAndReload() {
  try {
    if ('caches' in window) {
      const names = await caches.keys();
      await Promise.all(names.map((n) => caches.delete(n)));
    }
    if ('serviceWorker' in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map((r) => r.unregister()));
    }
  } catch {
    // Bỏ qua nếu trình duyệt hạn chế cache API
  }
  const url = new URL(window.location.href);
  url.searchParams.set('_refresh', String(Date.now()));
  window.location.replace(url.toString());
}

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: String(error?.message || '').slice(0, 180)
    };
  }

  componentDidCatch(error) {
    console.error('[App ErrorBoundary]', error);
    const msg = String(error?.message || '');
    const isChunkError = /Loading chunk|Failed to fetch dynamically imported module|Importing a module script failed|Unexpected token '<'/i.test(msg);
    if (isChunkError && !sessionStorage.getItem('nt_chunk_reloaded_v23')) {
      sessionStorage.setItem('nt_chunk_reloaded_v23', '1');
      purgeAllCachesAndReload();
    }
  }

  handleReload = () => {
    purgeAllCachesAndReload();
  };

  handleResetCache = async () => {
    try {
      sessionStorage.clear();
    } catch {
      // Bỏ qua
    }
    await purgeAllCachesAndReload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-rose-200 shadow-lg text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div className="space-y-1.5">
              <h2 className="font-bold text-slate-900 text-base">
                Ứng dụng vừa gặp sự cố hiển thị
              </h2>
              <p className="text-xs text-slate-500 leading-relaxed">
                Trình duyệt có thể đang giữ bộ nhớ tạm của phiên bản cũ. Hãy bấm tải lại để khôi phục giao diện Nhật Ngữ Nhất Tâm.
              </p>
              {this.state.errorMessage && (
                <p className="text-[11px] font-mono text-rose-700 bg-rose-50 border border-rose-100 rounded-lg px-2.5 py-1.5 break-words">
                  Chi tiết kỹ thuật: {this.state.errorMessage}
                </p>
              )}
            </div>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={this.handleReload}
                className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Tải lại ứng dụng</span>
              </button>
              <button
                type="button"
                onClick={this.handleResetCache}
                className="w-full py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
              >
                Xóa bộ nhớ tạm cũ & Khởi động lại
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
