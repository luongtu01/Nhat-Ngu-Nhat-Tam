import React, { useState, useEffect, useRef } from 'react';
import { Wrench, Clock, ShieldCheck, LogIn, X, Eye, EyeOff } from 'lucide-react';
import { TRANSLATIONS } from '../lib/i18n';
import { APP_VERSION, formatAppVersion } from '../lib/constants';
import {
  enforceMaintenanceLogoutSync,
  getMaintenanceState,
  isMaintenanceExemptSession,
  loginMaintenanceSuperAdmin
} from '../lib/maintenanceSchedule';
import { loadLocalState, saveLocalState } from '../lib/storage';
import { sweepStaleAndMaintenanceOnlineUsersInFirestore, syncUserPresence } from '../lib/realtimeSyncService';
import { LanguageFlagSwitcher } from './LanguageFlagSwitcher';

export function MaintenanceGate({ children }) {
  const initialGateRef = useRef(null);
  if (initialGateRef.current === null) {
    const nowMs = Date.now();
    const enforced = enforceMaintenanceLogoutSync(nowMs);
    initialGateRef.current = {
      maint: getMaintenanceState(nowMs),
      enforced
    };
  }

  const [maintState, setMaintState] = useState(() => initialGateRef.current.maint);
  const [sessionUid, setSessionUid] = useState(() => initialGateRef.current.enforced.activeUid);
  const [wasAutoLoggedOut, setWasAutoLoggedOut] = useState(() => initialGateRef.current.enforced.loggedOut);
  const [lang, setLang] = useState(() => loadLocalState('nt_lang_v14', 'vi'));

  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [adminIdInput, setAdminIdInput] = useState('');
  const [adminPassInput, setAdminPassInput] = useState('');
  const [showAdminPass, setShowAdminPass] = useState(false);
  const [adminLoginError, setAdminLoginError] = useState('');
  const [adminLoggingIn, setAdminLoggingIn] = useState(false);

  const prevMaintRef = useRef(maintState.isMaintenance);
  const sweptMaintRef = useRef(false);

  useEffect(() => {
    const prevUid = initialGateRef.current?.enforced?.previousUid;
    if (initialGateRef.current?.enforced?.loggedOut && prevUid) {
      try {
        syncUserPresence(prevUid, false, { force: true });
      } catch {}
    }
  }, []);

  useEffect(() => {
    saveLocalState('nt_lang_v14', lang);
  }, [lang]);

  useEffect(() => {
    const fastMode = maintState.isMaintenance || maintState.isApproachingMaintenance;
    const intervalMs = fastMode ? 1000 : 15_000;

    const runCheck = () => {
      const nowMs = Date.now();
      const next = getMaintenanceState(nowMs);
      const enforced = enforceMaintenanceLogoutSync(nowMs);

      if (enforced.loggedOut && enforced.previousUid) {
        setWasAutoLoggedOut(true);
        setSessionUid(null);
        try {
          syncUserPresence(enforced.previousUid, false, { force: true });
        } catch {}
        try {
          window.dispatchEvent(new CustomEvent('nt_maintenance_force_logout'));
        } catch {}
      } else {
        setSessionUid((prevUid) => (prevUid === enforced.activeUid ? prevUid : enforced.activeUid));
      }

      setMaintState((prev) => {
        if (
          !prev.isMaintenance &&
          !next.isMaintenance &&
          prev.isApproachingMaintenance === next.isApproachingMaintenance
        ) {
          return prev;
        }
        return next;
      });
    };

    const timer = setInterval(runCheck, intervalMs);
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        runCheck();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [maintState.isMaintenance, maintState.isApproachingMaintenance]);

  useEffect(() => {
    if (!maintState.isMaintenance) {
      sweptMaintRef.current = false;
      if (prevMaintRef.current) {
        setShowAdminLogin(false);
        setAdminLoginError('');
      }
      prevMaintRef.current = false;
      return;
    }

    prevMaintRef.current = true;
    if (sessionUid && isMaintenanceExemptSession(sessionUid) && !sweptMaintRef.current) {
      sweptMaintRef.current = true;
      sweepStaleAndMaintenanceOnlineUsersInFirestore({ force: true });
    }
  }, [maintState.isMaintenance, sessionUid]);

  const canBypassInMaintenance = Boolean(sessionUid && isMaintenanceExemptSession(sessionUid));

  const t = TRANSLATIONS[lang] || TRANSLATIONS.vi;
  const mt = t.maintenance || {
    title: 'Hệ thống đang bảo trì',
    subtitle: 'Nhật Ngữ Nhất Tâm đang tiến hành bảo trì định kỳ hằng ngày để nâng cao tốc độ và độ ổn định.',
    scheduleLabel: 'Khung giờ bảo trì hằng ngày',
    scheduleValue: '00:00 – 03:59:59 (Giờ Nhật Bản)',
    reopenNote: 'Sau 04:00 (Giờ Nhật Bản), tất cả thành viên có thể đăng nhập và sử dụng ứng dụng như bình thường.',
    countdownLabel: 'Thời gian mở lại hệ thống sau',
    hoursUnit: 'Giờ',
    minutesUnit: 'Phút',
    secondsUnit: 'Giây',
    jstClockLabel: 'Giờ Nhật Bản hiện tại',
    autoLoggedOutNotice: 'Tất cả tài khoản đã được tự động đăng xuất khi bước vào khung giờ bảo trì hệ thống.',
    adminBypassBanner: 'Chế độ bảo trì (00:00 – 03:59:59 JST) • Chỉ tài khoản luongtu1st đang hoạt động • Mở lại sau',
    adminLoginTrigger: 'Đăng nhập bảo trì',
    adminLoginTitle: 'Đăng nhập bảo trì hệ thống',
    adminIdPlaceholder: 'Nhập ID đăng nhập...',
    adminPassPlaceholder: 'Nhập mật khẩu...',
    adminLoginBtn: 'Đăng nhập',
    adminOnlyError: 'Hệ thống đang bảo trì (00:00 – 03:59:59 giờ Nhật Bản). Chỉ tài khoản ID: luongtu1st mới có thể đăng nhập trong khung giờ này!',
    adminWrongPassError: 'Mật khẩu không chính xác. Vui lòng thử lại.'
  };

  // Cho phép Khách mở link chia sẻ bài học tĩnh (học liệu đã nhúng sẵn, 0 lượt ghi Firestore) kể cả khung giờ bảo trì
  let isPublicSharedLessonLink = false;
  if (typeof window !== 'undefined') {
    try {
      const qs = new URLSearchParams(window.location.search || '');
      isPublicSharedLessonLink = Boolean(
        qs.get('learn') || qs.get('lesson') || qs.get('learn_folder') || qs.get('learnFolder') || qs.get('dokkai')
      );
    } catch {}
  }

  if (!maintState.isMaintenance || isPublicSharedLessonLink) {
    return children;
  }

  if (canBypassInMaintenance) {
    return (
      <>
        <div className="sticky top-0 z-[80] bg-slate-900 text-amber-200 border-b border-amber-500/30 px-3 py-1.5 flex items-center justify-center gap-2 text-[11px] sm:text-xs font-bold shadow-sm">
          <Wrench className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span className="truncate">
            {mt.adminBypassBanner} <strong className="text-white font-mono">{maintState.countdown.formatted}</strong>
          </span>
        </div>
        {children}
      </>
    );
  }

  const handleAdminMaintenanceLogin = async (e) => {
    e.preventDefault();
    if (adminLoggingIn) return;
    setAdminLoginError('');
    setAdminLoggingIn(true);
    try {
      const res = await loginMaintenanceSuperAdmin(adminIdInput, adminPassInput);
      if (res.ok) {
        setSessionUid(res.userId);
        setShowAdminLogin(false);
        setAdminIdInput('');
        setAdminPassInput('');
        window.location.reload();
      } else if (res.reason === 'wrong_password') {
        setAdminLoginError(mt.adminWrongPassError);
      } else {
        setAdminLoginError(mt.adminOnlyError);
      }
    } finally {
      setAdminLoggingIn(false);
    }
  };

  return (
    <div className="min-h-dvh bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white flex flex-col items-center justify-center p-4 sm:p-6 relative overflow-hidden">
      <div className="fixed top-3 right-3 sm:top-5 sm:right-5 z-20">
        <LanguageFlagSwitcher lang={lang} onChange={setLang} />
      </div>

      <div className="max-w-md w-full bg-white/10 backdrop-blur-md border border-white/15 rounded-3xl p-6 sm:p-7 shadow-2xl text-center space-y-5">
        <div className="flex flex-col items-center gap-3">
          <div className="relative">
            <img
              src="/logo.png"
              alt={t.appName}
              className="w-16 h-16 rounded-2xl bg-white p-1.5 shadow-lg object-contain"
            />
            <span className="absolute -bottom-1.5 -right-1.5 w-7 h-7 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shadow-md">
              <Wrench className="w-4 h-4" />
            </span>
          </div>

          <div className="space-y-1">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
              {t.appName}
            </p>
            <h1 className="font-black text-xl sm:text-2xl text-white">
              {mt.title}
            </h1>
            <p className="text-xs sm:text-sm text-indigo-100/90 leading-relaxed">
              {mt.subtitle}
            </p>
          </div>
        </div>

        <div className="bg-slate-950/55 border border-white/15 rounded-2xl p-4 space-y-2.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
            {mt.countdownLabel}
          </p>
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { value: maintState.countdown.hours, label: mt.hoursUnit },
              { value: maintState.countdown.minutes, label: mt.minutesUnit },
              { value: maintState.countdown.seconds, label: mt.secondsUnit }
            ].map((unit) => (
              <div
                key={unit.label}
                className="bg-white/10 border border-white/15 rounded-2xl py-3 px-2 flex flex-col items-center justify-center"
              >
                <span className="font-mono font-black text-2xl sm:text-3xl text-white tracking-wider">
                  {unit.value}
                </span>
                <span className="text-[10px] font-bold text-indigo-200 uppercase mt-0.5">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-1 flex items-center justify-center gap-1.5 text-xs text-indigo-200 font-semibold">
            <Clock className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <span>
              {mt.jstClockLabel}: <strong className="text-white font-mono">{maintState.jstTimeFormatted}</strong>
            </span>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-3.5 text-left space-y-1.5 text-xs text-indigo-100 leading-relaxed">
          <p>
            <strong className="text-amber-300">{mt.scheduleLabel}:</strong>{' '}
            <span className="font-bold text-white">{mt.scheduleValue}</span>
          </p>
          <p>{mt.reopenNote}</p>
        </div>

        {wasAutoLoggedOut && (
          <div className="p-3 rounded-xl bg-amber-500/20 border border-amber-300/40 text-xs text-amber-100 font-medium leading-relaxed">
            {mt.autoLoggedOutNotice}
          </div>
        )}

        <div className="pt-1 flex items-center justify-between gap-2 text-[11px] text-indigo-200/70">
          <span>{formatAppVersion(APP_VERSION)}</span>
          <button
            type="button"
            onClick={() => {
              setShowAdminLogin(true);
              setAdminLoginError('');
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-indigo-100 hover:text-white font-bold transition"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
            <span>{mt.adminLoginTrigger}</span>
          </button>
        </div>
      </div>

      {showAdminLogin && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <form
            onSubmit={handleAdminMaintenanceLogin}
            className="bg-white text-slate-900 rounded-3xl max-w-sm w-full p-5 shadow-2xl border border-slate-200 space-y-3.5"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="font-extrabold text-sm sm:text-base text-slate-900">
                  {mt.adminLoginTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAdminLogin(false)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5">
              <input
                type="text"
                required
                autoComplete="username"
                value={adminIdInput}
                onChange={(e) => setAdminIdInput(e.target.value)}
                placeholder={mt.adminIdPlaceholder}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />

              <div className="relative">
                <input
                  type={showAdminPass ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={adminPassInput}
                  onChange={(e) => setAdminPassInput(e.target.value)}
                  placeholder={mt.adminPassPlaceholder}
                  className="w-full pl-3.5 pr-10 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowAdminPass((v) => !v)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700"
                >
                  {showAdminPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {adminLoginError && (
              <p className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl p-2.5">
                {adminLoginError}
              </p>
            )}

            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowAdminLogin(false)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold"
              >
                {t.common.cancel}
              </button>
              <button
                type="submit"
                disabled={adminLoggingIn}
                className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5"
              >
                <LogIn className="w-4 h-4" />
                <span>{mt.adminLoginBtn}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
