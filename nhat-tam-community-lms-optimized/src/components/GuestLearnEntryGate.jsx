import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Users, Video, GraduationCap, Trophy, BookOpen, Lock,
  Smartphone, Menu, ChevronDown, ChevronRight, LogIn, X,
  BookMarked, ArrowLeft, CheckCircle2, Sparkles, Home
} from 'lucide-react';
import { TRANSLATIONS } from '../lib/i18n';
import { loadAuthSession, loadLocalState, saveLocalState } from '../lib/storage';
import {
  getLearnFolderById,
  getLearnFolderParamFromUrl,
  getLearnLessonById,
  getLearnLessonParamFromUrl
} from '../data/learnWithNhatTamData';
import { LearnWithNhatTamSection } from '../features/LearnWithNhatTamSection';
import { DokkaiN3Section } from '../features/DokkaiN3Section';
import { getDokkaiLessonById, getDokkaiParamFromUrl } from '../data/dokkaiN3Data';
import { AboutTab } from '../features/AboutTab';
import { LanguageFlagSwitcher } from './LanguageFlagSwitcher';
import { InstallGuideVideoModal } from './InstallGuideVideoModal';
import { UiDomTranslator } from '../lib/uiTranslator';
import {
  APP_VERSION,
  formatAppVersion,
  getEffectiveSystemRole,
  isSuperOrDeputy
} from '../lib/constants';
import { getThemeById } from '../lib/themes';

import { syncBrowserUrl } from '../lib/appRouter';

function clearLearnQueryFromUrl() {
  syncBrowserUrl('/congdong', { replace: true });
}

export function GuestLearnEntryGate({ children }) {
  const sharedLessonId = useMemo(() => getLearnLessonParamFromUrl(), []);
  const sharedLesson = useMemo(() => getLearnLessonById(sharedLessonId), [sharedLessonId]);
  const sharedFolderId = useMemo(() => getLearnFolderParamFromUrl(), []);
  const sharedFolder = useMemo(() => getLearnFolderById(sharedFolderId), [sharedFolderId]);
  const sharedDokkaiId = useMemo(() => getDokkaiParamFromUrl(), []);
  const sharedDokkai = useMemo(() => getDokkaiLessonById(sharedDokkaiId), [sharedDokkaiId]);
  const hasSharedEntry = Boolean(sharedLesson || sharedFolder || sharedDokkai);

  const authSessionUid = useMemo(() => loadAuthSession(), []);
  const loggedInUser = useMemo(() => {
    if (!authSessionUid) return null;
    const savedUsers = loadLocalState('nt_users_v8', []);
    if (Array.isArray(savedUsers)) {
      const found = savedUsers.find((u) => u && u.id === authSessionUid);
      if (found) return found;
    }
    return { id: authSessionUid, name: 'Thành viên', systemRole: 'normal_user' };
  }, [authSessionUid]);

  const isGuestMode = !authSessionUid;
  const isCopyExempt = Boolean(
    loggedInUser && isSuperOrDeputy(getEffectiveSystemRole(loggedInUser))
  );

  // Cả user đã đăng nhập lẫn Khách vào bằng link chia sẻ đều kết nối TRỰC TIẾP tới bài học đó!
  const [handoffToFullApp, setHandoffToFullApp] = useState(false);

  const [lang, setLang] = useState(() => loadLocalState('nt_lang_v14', 'vi'));
  const [activeView, setActiveView] = useState('vocab');
  const [menuOpen, setMenuOpen] = useState(false);
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [showInstallVideoModal, setShowInstallVideoModal] = useState(false);
  const [pendingBackAction, setPendingBackAction] = useState(null);
  const [toastMsg, setToastMsg] = useState('');
  const menuRef = useRef(null);

  useEffect(() => {
    saveLocalState('nt_lang_v14', lang);
  }, [lang]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleOut = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOut);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOut);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [menuOpen]);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  // Không vào từ link chia sẻ -> chạy App chính thức bình thường
  if (!hasSharedEntry) {
    return children;
  }

  // Khi user đã chuyển sang App chính thức (đăng nhập hoặc bấm tab khác khi đã đăng nhập)
  if (handoffToFullApp) {
    if (!isGuestMode) {
      return children;
    }
    const t = TRANSLATIONS[lang] || TRANSLATIONS.vi;
    const lt = t.learnTogether || {};
    return (
      <>
        <div className="sticky top-0 z-[70] bg-indigo-900 text-white px-3 py-2 flex items-center justify-between gap-2 text-xs shadow-md">
          <span className="truncate font-semibold">
            🔒 {lt.loginToContinueNotice || 'Đăng nhập bằng ID Nhất Tâm để tiếp tục xem tất cả các mục'}
          </span>
          <button
            type="button"
            onClick={() => setHandoffToFullApp(false)}
            className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/20 hover:bg-white/30 text-white font-bold transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{lt.backToSharedLessonBtn || 'Quay lại bài học'}</span>
          </button>
        </div>
        {children}
      </>
    );
  }

  const t = TRANSLATIONS[lang] || TRANSLATIONS.vi;
  const lt = t.learnTogether || {};
  const guestLabel = lt.guestAccountLabel || 'Khách';
  const accountBadgeLabel = isGuestMode ? guestLabel : (loggedInUser?.name || guestLabel);
  const activeTheme = getThemeById('cute');

  const enterFullAppOrLogin = () => {
    setMenuOpen(false);
    if (!isGuestMode) {
      clearLearnQueryFromUrl();
    }
    setHandoffToFullApp(true);
  };

  const navItems = [
    { id: 'feed', label: t.tabs.feed, icon: Users, locked: isGuestMode },
    { id: 'classes', label: t.tabs.classes, icon: Video, locked: isGuestMode },
    { id: 'welfare', label: t.tabs.welfare, icon: GraduationCap, locked: isGuestMode },
    { id: 'leaderboard', label: t.tabs.leaderboard || 'Bảng xếp hạng', icon: Trophy, locked: isGuestMode },
    { id: 'vocab', label: t.tabs.vocabOnly, icon: BookOpen, locked: false }
  ];

  const guideItems = [
    {
      icon: '🌐',
      title: t.tabs.feed,
      desc: lt.guideFeedDesc || 'Đăng bài hỏi đáp ngữ pháp, JLPT, 介護, 社会 và chia sẻ kinh nghiệm học tiếng Nhật cùng cộng đồng.'
    },
    {
      icon: '🎥',
      title: t.tabs.classes,
      desc: lt.guideClassesDesc || 'Lớp học tiếng Nhật (N5–N1), Lớp 介護 và Lớp Tự học trực tuyến miễn phí 100% khung giờ 21:00–22:30 giờ Nhật.'
    },
    {
      icon: '🎓',
      title: t.tabs.welfare,
      desc: lt.guideWelfareDesc || '75 bộ đề JLPT (N5–N1), 13 lĩnh vực 介護, 17 lĩnh vực 社会, Kho tài liệu và 21 Bộ sưu tập Quiz xếp hạng.'
    },
    {
      icon: '📘',
      title: t.tabs.vocabOnly,
      desc: lt.guideVocabDesc || 'Học từ vựng, Hán tự & Ngữ pháp chọn lọc trong “Học cùng Nhất Tâm” và tự xây dựng Sổ tay từ vựng cá nhân.'
    }
  ];

  const copyProtectionHandlers = isCopyExempt
    ? {}
    : {
        onCopy: (e) => e.preventDefault(),
        onCut: (e) => e.preventDefault(),
        onContextMenu: (e) => e.preventDefault()
      };

  return (
    <div
      className={`min-h-dvh pb-24 md:pb-10 transition-colors duration-300 ${activeTheme.bgClass} ${
        !isCopyExempt ? 'nt-copy-protected' : ''
      }`}
      {...copyProtectionHandlers}
    >
      <UiDomTranslator lang={lang} />

      {toastMsg && (
        <div className="fixed bottom-20 right-4 z-[110] bg-slate-900 text-white px-4 py-2.5 rounded-2xl shadow-xl text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      <header className={`sticky top-0 z-30 pt-safe border-b shadow-2xs backdrop-blur ${activeTheme.headerClass}`}>
        <div className="max-w-5xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <img
              src="/logo.png"
              alt="Logo"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl object-contain bg-white p-0.5 border border-black/5 shrink-0"
            />
            <div className="min-w-0 leading-tight">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-[13px] sm:text-base text-slate-900 truncate">
                  {t.appName}
                </span>
                <span
                  className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border shrink-0 max-w-[110px] truncate ${
                    isGuestMode
                      ? 'bg-amber-100 text-amber-900 border-amber-300'
                      : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                  }`}
                >
                  {accountBadgeLabel}
                </span>
              </div>
              <span className={`block text-[11px] sm:text-xs font-semibold truncate ${activeTheme.subTitleClass}`}>
                {lt.brandTitle || 'Học cùng Nhất Tâm'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            {!isGuestMode && (
              <button
                type="button"
                onClick={enterFullAppOrLogin}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition whitespace-nowrap"
              >
                <Home className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline">{lt.openMainAppBtn || 'Trang chính'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowInstallModal(true)}
              className={`hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition whitespace-nowrap ${activeTheme.softBtnClass}`}
            >
              <Smartphone className="w-3.5 h-3.5 shrink-0" />
              <span>{t.installBtn}</span>
            </button>

            <LanguageFlagSwitcher lang={lang} onChange={setLang} />

            <div ref={menuRef} className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                className="flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg border bg-white text-slate-700 border-slate-200 hover:bg-slate-50 text-xs font-bold transition whitespace-nowrap"
              >
                <Menu className="w-3.5 h-3.5 shrink-0" />
                <span>{t.tabs.menu}</span>
                <ChevronDown className={`w-3 h-3 transition-transform ${menuOpen ? 'rotate-180' : ''}`} />
              </button>

              {menuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-[300px] max-w-[calc(100vw-20px)] bg-white rounded-2xl shadow-2xl border border-slate-200 z-50 divide-y divide-slate-100 overflow-hidden"
                >
                  <div className="p-3.5 bg-amber-50/70 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-amber-200 text-amber-950 font-black text-sm flex items-center justify-center shrink-0">
                        {accountBadgeLabel.slice(0, 1).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <p className="font-extrabold text-sm text-slate-900 truncate">{accountBadgeLabel}</p>
                        <p className="text-[10px] text-amber-800 truncate">
                          {isGuestMode
                            ? (lt.guestAccountSub || 'Chưa đăng nhập tài khoản')
                            : (loggedInUser?.username ? `@${loggedInUser.username}` : '')}
                        </p>
                      </div>
                    </div>
                    {isGuestMode ? (
                      <button
                        type="button"
                        onClick={enterFullAppOrLogin}
                        className="shrink-0 px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold inline-flex items-center gap-1"
                      >
                        <LogIn className="w-3.5 h-3.5" />
                        <span>{t.auth.loginBtn}</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={enterFullAppOrLogin}
                        className="shrink-0 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center gap-1"
                      >
                        <Home className="w-3.5 h-3.5" />
                        <span>{lt.openMainAppBtn || 'Trang chính'}</span>
                      </button>
                    )}
                  </div>

                  <div className="p-1.5 space-y-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        setActiveView('about');
                      }}
                      className="w-full px-3 py-2.5 rounded-xl hover:bg-slate-50 flex items-center justify-between gap-2 text-left transition"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-7 h-7 flex items-center justify-center text-lg shrink-0">🍀</span>
                        <div className="min-w-0">
                          <p className="font-bold text-xs text-slate-900 truncate">{t.menu.aboutTitle}</p>
                          <p className="text-[10px] text-slate-500 truncate">{t.menu.aboutSub}</p>
                        </div>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        setActiveView('guide');
                      }}
                      className="w-full px-3 py-2.5 rounded-xl hover:bg-indigo-50/60 flex items-center justify-between gap-2 text-left transition"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0">
                          <BookMarked className="w-3.5 h-3.5" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-bold text-xs text-slate-900 truncate">
                            {t.menu.userGuideTitle || 'Hướng dẫn sử dụng Cộng đồng'}
                          </p>
                          <p className="text-[10px] text-slate-500 truncate">
                            {t.menu.userGuideSub || 'Khám phá nhanh các tính năng hỗ trợ học tập'}
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        setShowInstallModal(true);
                      }}
                      className="w-full px-3 py-2.5 rounded-xl hover:bg-rose-50/60 flex items-center justify-between gap-2 text-left transition"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-7 h-7 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                          <Smartphone className="w-3.5 h-3.5" />
                        </div>
                        <span className="font-bold text-xs text-slate-900 truncate">{t.menu.installTitle}</span>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    </button>
                  </div>

                  <div className="p-2 bg-slate-50/70">
                    <button
                      type="button"
                      onClick={enterFullAppOrLogin}
                      className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 transition"
                    >
                      {isGuestMode ? (
                        <>
                          <LogIn className="w-4 h-4" />
                          <span>{t.auth.loginTab} / {t.auth.registerTab}</span>
                        </>
                      ) : (
                        <>
                          <Home className="w-4 h-4" />
                          <span>{lt.openMainAppBtn || 'Mở giao diện chính Nhất Tâm'}</span>
                        </>
                      )}
                    </button>
                    <p className="text-[10px] text-slate-400 text-center mt-1.5">
                      {formatAppVersion(APP_VERSION)}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className={`hidden md:block border-t ${activeTheme.tabBarClass}`}>
          <div className="max-w-5xl mx-auto px-6 flex items-center gap-1 overflow-x-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === 'vocab' && item.id === 'vocab';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (item.id === 'vocab') {
                      setActiveView('vocab');
                    } else {
                      enterFullAppOrLogin();
                    }
                  }}
                  className={`flex items-center gap-2 px-3.5 py-2.5 text-sm font-medium border-b-2 transition whitespace-nowrap ${
                    isActive
                      ? activeTheme.activeTabDesktopClass
                      : item.locked
                        ? 'border-transparent text-slate-400 hover:text-rose-600'
                        : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                  {item.locked && <Lock className="w-3 h-3 text-slate-400" />}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-3 sm:px-6 pt-4 sm:pt-6">
        {activeView === 'about' && (
          <div className="space-y-3">
            <div className="max-w-3xl mx-auto">
              <button
                type="button"
                onClick={() =>
                  setPendingBackAction({
                    label: lt.backToSharedLessonBtn || 'Quay lại bài học',
                    fn: () => setActiveView('vocab')
                  })
                }
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-white border border-slate-200 px-3 py-1.5 rounded-xl shadow-xs transition"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{lt.backToSharedLessonBtn || 'Quay lại bài học'}</span>
              </button>
            </div>
            <AboutTab
              t={t}
              activeTheme={activeTheme}
              onNavigateTab={() => enterFullAppOrLogin()}
            />
          </div>
        )}

        {activeView === 'guide' && (
          <div className="max-w-3xl mx-auto space-y-4">
            <button
              type="button"
              onClick={() =>
                setPendingBackAction({
                  label: lt.backToSharedLessonBtn || 'Quay lại bài học',
                  fn: () => setActiveView('vocab')
                })
              }
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-white border border-slate-200 px-3 py-1.5 rounded-xl shadow-xs transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{lt.backToSharedLessonBtn || 'Quay lại bài học'}</span>
            </button>

            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="font-extrabold text-base sm:text-lg text-slate-900">
                    {t.menu.userGuideTitle || 'Hướng dẫn sử dụng Cộng đồng'}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {t.menu.userGuideSub || 'Khám phá nhanh các tính năng hỗ trợ học tập trên Nhật Ngữ Nhất Tâm'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {guideItems.map((g, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                    <div className="flex items-center gap-2 font-extrabold text-sm text-slate-900">
                      <span className="text-xl">{g.icon}</span>
                      <span>{g.title}</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{g.desc}</p>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={enterFullAppOrLogin}
                className="w-full py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-extrabold transition"
              >
                {isGuestMode ? `${t.auth.loginTab} / ${t.auth.registerTab}` : (lt.openMainAppBtn || 'Mở giao diện chính Nhất Tâm')}
              </button>
            </div>
          </div>
        )}

        {activeView === 'vocab' && (
          <div className="max-w-4xl mx-auto">
            {sharedDokkai ? (
              <DokkaiN3Section
                t={t}
                currentUser={loggedInUser}
                isGuestMode={isGuestMode}
                lockedLessonId={sharedDokkai.id}
                showToast={showToast}
              />
            ) : (
              <LearnWithNhatTamSection
                t={t}
                lang={lang}
                currentUser={loggedInUser}
                isGuestMode={isGuestMode}
                lockedLessonId={isGuestMode && sharedLesson ? sharedLesson.id : null}
                lockedFolderId={isGuestMode && sharedFolder ? sharedFolder.id : null}
                initialLessonId={!isGuestMode && sharedLesson ? sharedLesson.id : null}
                initialFolderId={!isGuestMode && sharedFolder ? sharedFolder.id : null}
                onBackToVocab={!isGuestMode ? enterFullAppOrLogin : undefined}
                onRequireLogin={enterFullAppOrLogin}
                showToast={showToast}
              />
            )}
          </div>
        )}
      </main>

      <nav className={`md:hidden fixed bottom-0 inset-x-0 z-30 pb-safe backdrop-blur border-t flex items-stretch py-1 px-0.5 shadow-lg ${activeTheme.bottomNavClass}`}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === 'vocab' && item.id === 'vocab';
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                if (item.id === 'vocab') {
                  setActiveView('vocab');
                } else {
                  enterFullAppOrLogin();
                }
              }}
              className={`relative flex-1 min-w-0 flex flex-col items-center justify-center py-1 px-0.5 rounded-xl transition ${
                isActive
                  ? activeTheme.activeTabMobileClass
                  : item.locked
                    ? 'text-slate-400'
                    : 'text-slate-600'
              }`}
            >
              <div className="relative">
                <Icon className="w-4 h-4 shrink-0" />
                {item.locked && (
                  <Lock className="w-2.5 h-2.5 text-rose-500 absolute -top-1 -right-2" />
                )}
              </div>
              <span className="text-[9.5px] leading-[1.15] font-semibold mt-0.5 text-center w-full break-words">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Xác nhận quay lại */}
      {pendingBackAction && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[110] bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                  <ArrowLeft className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                    {lt.confirmBackTitle || 'Xác nhận quay lại'}
                  </h4>
                  <p className="text-xs text-indigo-700 font-semibold">{pendingBackAction.label}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPendingBackAction(null)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 border border-slate-200 rounded-xl p-3.5">
              {lt.confirmBackDesc || 'Bạn có chắc chắn muốn quay lại giao diện trước không?'}
            </p>
            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setPendingBackAction(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold"
              >
                {t.common.cancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  const fn = pendingBackAction.fn;
                  setPendingBackAction(null);
                  if (typeof fn === 'function') fn();
                }}
                className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold"
              >
                {lt.confirmBackBtn || 'Xác nhận quay lại'}
              </button>
            </div>
          </div>
        </div>
      )}

      <InstallGuideVideoModal
        open={showInstallVideoModal}
        onClose={() => setShowInstallVideoModal(false)}
        t={t}
      />

      {showInstallModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 pb-8 sm:p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-5 pb-8 sm:pb-7 space-y-4 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-rose-600" />
                <span>{t.installModal.title}</span>
              </h3>
              <button onClick={() => setShowInstallModal(false)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3 text-xs text-slate-700">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <p className="font-bold text-slate-900">{t.installModal.iosTitle}</p>
                <p>• {t.installModal.iosStep1}</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <p className="font-bold text-slate-900">{t.installModal.androidTitle}</p>
                <p>• {t.installModal.androidStep1}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowInstallVideoModal(true)}
              className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-extrabold text-sm shadow-md flex items-center justify-center gap-2 transition"
            >
              <span className="text-lg leading-none" aria-hidden="true">🎬</span>
              <span>{t.installModal.watchVideoBtn}</span>
            </button>

            <div className="pt-1 pb-2">
              <button
                type="button"
                onClick={() => setShowInstallModal(false)}
                className={`w-full py-3 rounded-2xl text-xs sm:text-sm font-extrabold shadow-sm transition ${activeTheme.primaryBtnClass}`}
              >
                {t.common.understood}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
