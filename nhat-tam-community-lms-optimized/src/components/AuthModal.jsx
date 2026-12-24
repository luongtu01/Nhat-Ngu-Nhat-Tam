import { fetchSingleUserFromFirestore } from '../lib/realtimeSyncService';
import React, { useState } from 'react';
import {
  LogIn, UserPlus, X, KeyRound, User, ShieldAlert,
  HeartHandshake, CheckCircle2, AtSign, Loader2, ArrowLeft,
  ExternalLink
} from 'lucide-react';
import { GENDER_OPTIONS, PRIMARY_SUPER_ADMIN_USERNAME, SYSTEM_ROLES } from '../lib/constants';
import { hashPassword, legacyPlainHash } from '../lib/storage';
import { LanguageFlagSwitcher } from './LanguageFlagSwitcher';

const VALID_ID_REGEX = /^[a-zA-Z0-9]+$/;
const FORGOT_PASSWORD_THRESHOLD = 1;

const ADMIN_FACEBOOK_URL = 'https://www.facebook.com/luongtu1st';
const TEAM_FACEBOOK_URL = 'https://www.facebook.com/ThienNguyenNhatNguNhatTam';

function FacebookIcon({ className = 'w-6 h-6' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z" />
    </svg>
  );
}

function renderHighlightedFreeNotice(text) {
  const str = String(text || '');
  const parts = str.split(/(Giảng dạy|Học tập)/g);
  return parts.map((part, idx) =>
    part === 'Giảng dạy' || part === 'Học tập' ? (
      <strong key={idx} className="font-extrabold">
        {part}
      </strong>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

export function AuthModal({
  t,
  lang,
  onChangeLang,
  users,
  onLookupUserByUsername,
  onLoginUser,
  onCreateAccount,
  onClose,
  allowClose = false
}) {
  const [mode, setMode] = useState('login'); // 'login' | 'register' | 'forgot'
  const [loginId, setLoginId] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);

  // Tùy chọn hiện / ẩn mật khẩu bằng icon 👁
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Bộ đếm ngầm số lần nhập sai mật khẩu (không hiển thị cho người dùng)
  const [wrongPasswordAttempts, setWrongPasswordAttempts] = useState(0);

  const [fullName, setFullName] = useState('');
  const [gender, setGender] = useState('Nam');
  const [registerId, setRegisterId] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [loggingIn, setLoggingIn] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const a = t.auth;
  const showForgotPasswordOption = wrongPasswordAttempts >= FORGOT_PASSWORD_THRESHOLD;

  const handleLogin = async (e) => {
    e.preventDefault();
    if (loggingIn) return;
    setError('');
    const rawTrimmed = String(loginId || '')
      .normalize('NFKC')
      .replace(/[\u200B-\u200D\uFEFF\u00A0]/g, '')
      .trim()
      .replace(/^@+/, '');
    const normalizedId = rawTrimmed.toLowerCase();
    if (!normalizedId) return;

    setLoggingIn(true);
    try {
      const localMatches = (users || []).filter(
        (u) =>
          u &&
          u.accessStatus !== 'deleted' &&
          u.deleted !== true &&
          (u.username || '').toLowerCase() === normalizedId
      );

      let cloudCandidates = [];
      let cloudLookupSucceeded = false;

      // Luôn ưu tiên tra cứu trực tiếp bản ghi mới nhất từ Firestore (1 lượt đọc) để tránh lỗi lệch mật khẩu giữa thiết bị 1 & thiết bị 2
      if (typeof onLookupUserByUsername === 'function') {
        const lookupRes = await onLookupUserByUsername(rawTrimmed);
        if (lookupRes && lookupRes.ok === false) {
          if (localMatches.length === 0) {
            setError(
              lookupRes.code === 'resource-exhausted'
                ? 'Hệ thống đang quá tải lượt truy cập miễn phí trong ngày. Vui lòng thử lại sau ít phút.'
                : 'Không thể kết nối máy chủ đăng nhập. Vui lòng kiểm tra mạng và thử lại.'
            );
            return;
          }
        } else if (!lookupRes?.localOnly) {
          cloudLookupSucceeded = true;
          if (Array.isArray(lookupRes?.candidates) && lookupRes.candidates.length > 0) {
            cloudCandidates = lookupRes.candidates;
          } else if (lookupRes?.user) {
            cloudCandidates = [lookupRes.user];
          }
        }
      }

      // Nếu truy vấn theo username trả rỗng nhưng thiết bị có bản ghi cục bộ (tài khoản cũ lệch usernameLower / cache rỗng), xác minh trực tiếp doc ID trên server
      let verifiedLocalFallback = [];
      if (cloudLookupSucceeded && cloudCandidates.length === 0 && localMatches.length > 0) {
        const checks = await Promise.all(
          localMatches.slice(0, 3).map((lm) => fetchSingleUserFromFirestore(lm.id).catch(() => null))
        );
        verifiedLocalFallback = checks.filter(Boolean);
      }

      const candidates = cloudLookupSucceeded
        ? cloudCandidates.length > 0
          ? cloudCandidates
          : verifiedLocalFallback.length > 0
            ? verifiedLocalFallback
            : normalizedId === PRIMARY_SUPER_ADMIN_USERNAME
              ? localMatches
              : []
        : localMatches;

      if (candidates.length === 0) {
        setError(
          lang === 'jp'
            ? 'このユーザーIDは見つかりません。IDをご確認ください。'
            : lang === 'en'
              ? 'No account found with this User ID. Please check again.'
              : lang === 'zh'
                ? '未找到该用户 ID，请检查后重试。'
                : 'Không tìm thấy tài khoản với ID này. Vui lòng kiểm tra lại ID.'
        );
        return;
      }

      const rawPwd = String(loginPassword || '');
      const trimmedPwd = rawPwd.trim();
      const hashedExact = await hashPassword(rawPwd);
      const hashedTrimmed = trimmedPwd && trimmedPwd !== rawPwd ? await hashPassword(trimmedPwd) : hashedExact;
      const legacyExact = legacyPlainHash(rawPwd);
      const legacyTrimmed = trimmedPwd && trimmedPwd !== rawPwd ? legacyPlainHash(trimmedPwd) : legacyExact;

      const shaCandidates = new Set([hashedExact, hashedTrimmed].filter(Boolean));
      const legacyCandidates = new Set([legacyExact, legacyTrimmed].filter(Boolean));

      let matchedUser = null;
      let matchedViaLegacy = false;
      let matchedShaUpgrade = hashedExact;

      for (const cand of candidates) {
        if (!cand) continue;
        if (cand.passwordHash && shaCandidates.has(cand.passwordHash)) {
          matchedUser = cand;
          break;
        }
        if (cand.fallbackPlainB64 && (shaCandidates.has(cand.fallbackPlainB64) || legacyCandidates.has(cand.fallbackPlainB64))) {
          matchedUser = cand;
          matchedViaLegacy = true;
          matchedShaUpgrade = cand.fallbackPlainB64 === legacyTrimmed ? hashedTrimmed : hashedExact;
          break;
        }
        if (cand.passwordHash && legacyCandidates.has(cand.passwordHash)) {
          matchedUser = cand;
          matchedViaLegacy = true;
          matchedShaUpgrade = cand.passwordHash === legacyTrimmed ? hashedTrimmed : hashedExact;
          break;
        }
      }

      if (!matchedUser) {
        if (candidates.every((c) => c.accessStatus === 'revoked')) {
          setError(
            lang === 'jp'
              ? 'このアカウントはアクセス権が停止されています。管理者にお問い合わせください。'
              : lang === 'en'
                ? 'This account has been suspended. Please contact an administrator.'
                : lang === 'zh'
                  ? '该账号已被停止访问权限，请联系管理员。'
                  : 'Tài khoản của bạn đã bị thu hồi quyền truy cập. Vui lòng liên hệ Quản trị viên.'
          );
          return;
        }
        setWrongPasswordAttempts((prev) => prev + 1);
        setError(
          lang === 'jp'
            ? 'パスワードが正しくありません。もう一度ご確認ください。'
            : lang === 'en'
              ? 'Incorrect password. Please try again.'
              : lang === 'zh'
                ? '密码不正确，请重新输入。'
                : 'Mật khẩu chưa chính xác. Vui lòng kiểm tra lại.'
        );
        return;
      }

      if (matchedUser.accessStatus === 'revoked') {
        setError(
          lang === 'jp'
            ? 'このアカウントはアクセス権が停止されています。管理者にお問い合わせください。'
            : lang === 'en'
              ? 'This account has been suspended. Please contact an administrator.'
              : lang === 'zh'
                ? '该账号已被停止访问权限，请联系管理员。'
                : 'Tài khoản của bạn đã bị thu hồi quyền truy cập. Vui lòng liên hệ Quản trị viên.'
        );
        return;
      }

      const finalSnapshot = matchedViaLegacy
        ? { ...matchedUser, passwordHash: matchedShaUpgrade, _upgradePasswordHash: matchedShaUpgrade }
        : matchedUser;

      setWrongPasswordAttempts(0);
      setShowLoginPassword(false);
      onLoginUser(finalSnapshot.id, rememberMe, finalSnapshot);
    } catch (err) {
      console.error('[Auth] handleLogin:', err);
      setError('Có lỗi xảy ra khi đăng nhập. Vui lòng thử lại.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setError('');
    setSuccessMsg('');

    const cleanName = fullName.trim().slice(0, 100);
    const cleanId = registerId.trim().replace(/[^a-zA-Z0-9]/g, '');

    if (!cleanName) {
      setError(lang === 'jp' ? '氏名を入力してください。' : lang === 'en' ? 'Please enter your full name.' : lang === 'zh' ? '请输入姓名。' : 'Vui lòng nhập Họ và tên.');
      return;
    }
    const hasLetterAndNumber = /[a-zA-Z]/.test(cleanId) && /[0-9]/.test(cleanId);
    if (!cleanId || cleanId.length < 6 || cleanId.length > 40 || !VALID_ID_REGEX.test(cleanId) || !hasLetterAndNumber) {
      setError(
        lang === 'jp'
          ? 'ユーザーIDは6〜40文字で、英字と数字の両方を含めてください（特殊文字不可・例：ngoclam01）。'
          : lang === 'en'
            ? 'User ID must be 6–40 characters and include both letters and numbers with no special characters (e.g. ngoclam01).'
            : lang === 'zh'
              ? '用户 ID 需为 6–40 位字符，必须同时包含字母和数字，不能包含特殊符号（如：ngoclam01）。'
              : 'ID phải có từ 6 đến 40 ký tự, bao gồm cả chữ và số, không chứa ký tự đặc biệt (vd: ngoclam01).'
      );
      return;
    }
    if (users.some((u) => (u.username || '').toLowerCase() === cleanId.toLowerCase())) {
      setError(
        lang === 'jp'
          ? `ID「${cleanId}」はすでに使用されています。別のIDをお選びください。`
          : lang === 'en'
            ? `User ID "${cleanId}" is already taken. Please choose another.`
            : lang === 'zh'
              ? `ID “${cleanId}” 已被使用，请更换其他 ID。`
              : `ID "${cleanId}" đã có người sử dụng. Vui lòng chọn ID khác.`
      );
      return;
    }
    if (regPassword.length < 6) {
      setError(
        lang === 'jp'
          ? 'パスワードは6文字以上で設定してください。'
          : lang === 'en'
            ? 'Password must be at least 6 characters long.'
            : lang === 'zh'
              ? '密码长度不能少于 6 位。'
              : 'Mật khẩu phải có tối thiểu 6 ký tự.'
      );
      return;
    }
    if (regPassword !== confirmPassword) {
      setError(
        lang === 'jp'
          ? '確認用パスワードが一致しません。'
          : lang === 'en'
            ? 'Passwords do not match.'
            : lang === 'zh'
              ? '两次输入的密码不一致。'
              : 'Xác nhận Mật khẩu chưa khớp. Vui lòng nhập lại.'
      );
      return;
    }

    setSubmitting(true);
    try {
      const passwordHash = await hashPassword(regPassword);
      const now = new Date().toISOString();

      const newUser = {
        id: 'u_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        username: cleanId,
        usernameLower: cleanId.toLowerCase(),
        name: cleanName,
        gender,
        avatarUrl: '',
        passwordHash,
        systemRole: SYSTEM_ROLES.NORMAL_USER,
        accessStatus: 'active',
        lessonAccessApproved: false,
        isOnline: false,
        lastSeenAt: 0,
        memberType: '',
        bio: '',
        studyGoal: '',
        profileCompleted: false,
        acceptedPolicyVersion: null,
        acceptedPolicyAt: null,
        createdAt: now,
        lastLoginAt: null
      };

      const createRes = await onCreateAccount(newUser);
      if (createRes && createRes.ok === false) {
        if (createRes.code === 'username-exists') {
          setError(
            lang === 'jp'
              ? `ID「${cleanId}」はすでに使用されています。別のIDをお選びください。`
              : lang === 'en'
                ? `User ID "${cleanId}" is already taken. Please choose another.`
                : lang === 'zh'
                  ? `ID “${cleanId}” 已被使用，请更换其他 ID。`
                  : `ID "${cleanId}" đã có người sử dụng. Vui lòng chọn ID khác.`
          );
        } else {
          setError(createRes.message || 'Không thể tạo tài khoản lúc này. Vui lòng thử lại.');
        }
        return;
      }

      setFullName('');
      setGender('Nam');
      setRegisterId('');
      setRegPassword('');
      setConfirmPassword('');
      setShowRegPassword(false);
      setShowConfirmPassword(false);
      setLoginId(cleanId);
      setLoginPassword('');
      setShowLoginPassword(false);
      setMode('login');
      setSuccessMsg(
        lang === 'jp'
          ? `アカウントを作成しました（ID: ${cleanId}）。登録したIDとパスワードでログインしてください。`
          : lang === 'en'
            ? `Account created (ID: ${cleanId}). Please sign in with your ID and password.`
            : lang === 'zh'
              ? `账号创建成功（ID: ${cleanId}）。请使用刚才注册的 ID 和密码登录！`
              : `Tạo tài khoản thành công (ID: ${cleanId}). Vui lòng nhập ID và Mật khẩu vừa đăng ký để đăng nhập!`
      );
    } catch (err) {
      console.error('[Auth] handleRegister:', err);
      setError('Không thể tạo tài khoản do lỗi kết nối tạm thời. Vui lòng thử lại sau vài giây.');
    } finally {
      setSubmitting(false);
    }
  };

  const wrapperClass = allowClose
    ? 'fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3'
    : 'min-h-dvh bg-gradient-to-b from-red-50 via-amber-50/70 to-rose-50 flex items-center justify-center p-3 sm:p-6';

  return (
    <div className={wrapperClass}>
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[94dvh] overflow-y-auto shadow-xl border border-slate-200">
        {/* Header Logo & Slogan */}
        <div className="p-5 bg-gradient-to-br from-red-700 via-rose-700 to-amber-600 text-white relative">
          <div className="absolute right-3 top-3 flex items-center gap-1.5">
            {onChangeLang && <LanguageFlagSwitcher lang={lang} onChange={onChangeLang} />}
            {allowClose && onClose && (
              <button onClick={onClose} className="p-1 hover:bg-white/15 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          <div className="flex flex-col items-center text-center space-y-2 pt-2">
            <div className="w-16 h-16 rounded-2xl bg-white p-1.5 shadow-md ring-4 ring-white/20">
              <img src="/logo.png" alt="Logo" className="w-full h-full object-contain rounded-xl" />
            </div>

            <h1 className="font-extrabold text-lg sm:text-xl leading-tight">
              <span className="block">{t.appName}</span>
              <span className="block text-sm font-semibold text-rose-100 mt-0.5">{t.appSubName}</span>
            </h1>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-bold text-amber-200">
              <HeartHandshake className="w-3.5 h-3.5 shrink-0" />
              <span>{t.slogan}</span>
            </div>

          </div>
        </div>

        {/* Màn hình hỗ trợ "Tôi quên mật khẩu" kết nối trực tiếp Admin qua icon Facebook */}
        {mode === 'forgot' ? (
          <div className="p-5 space-y-4">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-rose-600 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-xl transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{a.backToLogin}</span>
            </button>

            <div className="space-y-1">
              <h2 className="font-extrabold text-slate-900 text-base">
                {a.forgotSupportTitle}
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                {a.forgotSupportDesc}
              </p>
            </div>

            <div className="space-y-3">
              {/* Liên kết 1: Admin Lương Tú (rút gọn bằng icon Facebook) */}
              <a
                href={ADMIN_FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-3.5 rounded-2xl border-2 border-[#1877F2]/25 bg-blue-50/50 hover:bg-blue-50 hover:border-[#1877F2] transition group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#1877F2] text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition">
                  <FacebookIcon className="w-6 h-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-xs sm:text-sm text-slate-900 leading-snug">
                    {a.forgotAdminDirectTitle}
                  </p>
                  <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">
                    {a.forgotAdminDirectSub}
                  </p>
                </div>
                <ExternalLink className="w-4 h-4 text-[#1877F2] shrink-0" />
              </a>

              {/* Liên kết 2: Tập thể Admin Thiện Nguyện Nhật Ngữ Nhất Tâm (rút gọn bằng icon Facebook) */}
              <a
                href={TEAM_FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-3.5 rounded-2xl border-2 border-[#1877F2]/25 bg-blue-50/50 hover:bg-blue-50 hover:border-[#1877F2] transition group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#1877F2] text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition">
                  <FacebookIcon className="w-6 h-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-xs sm:text-sm text-slate-900 leading-snug">
                    {a.forgotTeamTitle}
                  </p>
                  <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">
                    {a.forgotTeamSub}
                  </p>
                </div>
                <ExternalLink className="w-4 h-4 text-[#1877F2] shrink-0" />
              </a>
            </div>
          </div>
        ) : (
          <>
            <div className="mx-4 mt-4 p-3 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-950 flex items-start gap-2 leading-relaxed">
              <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <p>{renderHighlightedFreeNotice(a.freeBanner)}</p>
            </div>

            <div className="flex border-b border-slate-200 text-xs font-bold mt-3">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError('');
                  setShowRegPassword(false);
                  setShowConfirmPassword(false);
                }}
                className={`flex-1 py-3 flex items-center justify-center gap-1.5 border-b-2 transition ${
                  mode === 'login' ? 'border-rose-600 text-rose-700 bg-rose-50/40' : 'border-transparent text-slate-500'
                }`}
              >
                <LogIn className="w-4 h-4" />
                <span>{a.loginTab}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  setError('');
                  setSuccessMsg('');
                  setShowLoginPassword(false);
                }}
                className={`flex-1 py-3 flex items-center justify-center gap-1.5 border-b-2 transition ${
                  mode === 'register' ? 'border-rose-600 text-rose-700 bg-rose-50/40' : 'border-transparent text-slate-500'
                }`}
              >
                <UserPlus className="w-4 h-4" />
                <span>{a.registerTab}</span>
              </button>
            </div>

            <div className="p-4 sm:p-5 space-y-4">
              {successMsg && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-semibold flex items-start gap-2 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{successMsg}</span>
                </div>
              )}

              {error && (
                <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
                  {error}
                </div>
              )}

              {mode === 'login' && (
                <form onSubmit={handleLogin} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">{a.idLabel}</label>
                    <div className="relative">
                      <AtSign className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        autoComplete="username"
                        value={loginId}
                        onChange={(e) => setLoginId(e.target.value)}
                        placeholder={a.idPlaceholder}
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">{a.passwordLabel}</label>
                    <div className="relative">
                      <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type={showLoginPassword ? 'text' : 'password'}
                        required
                        autoComplete="current-password"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        placeholder="••••••"
                        className="w-full pl-9 pr-11 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowLoginPassword((v) => !v)}
                        aria-label={showLoginPassword ? a.hidePasswordAria : a.showPasswordAria}
                        aria-pressed={showLoginPassword}
                        title={showLoginPassword ? a.hidePasswordAria : a.showPasswordAria}
                        className={`absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center text-base leading-none select-none transition ${
                          showLoginPassword
                            ? 'bg-rose-100 ring-1 ring-rose-300'
                            : 'opacity-70 hover:opacity-100 hover:bg-slate-100'
                        }`}
                      >
                        👁
                      </button>
                    </div>

                    {/* Chỉ hiện khi nhập sai mật khẩu quá 5 lần (không hiển thị bất kỳ thông báo đếm lần nào) */}
                    {showForgotPasswordOption && (
                      <div className="mt-2 flex justify-end">
                        <button
                          type="button"
                          onClick={() => {
                            setMode('forgot');
                            setError('');
                          }}
                          className="text-xs font-bold text-rose-600 hover:text-rose-700 hover:underline transition"
                        >
                          {a.forgotPasswordBtn}
                        </button>
                      </div>
                    )}
                  </div>

                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded border-slate-300 text-rose-600 focus:ring-rose-500"
                    />
                    <span className="text-xs font-medium text-slate-700">{a.rememberMe}</span>
                  </label>

                  <button
                    type="submit"
                    disabled={loggingIn}
                    className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white text-xs sm:text-sm font-bold transition shadow-sm inline-flex items-center justify-center gap-1.5"
                  >
                    {loggingIn && <Loader2 className="w-4 h-4 animate-spin" />}
                    <span>{a.loginBtn}</span>
                  </button>

                  <p className="text-center text-xs text-slate-500 pt-1">
                    {a.noAccount}{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setMode('register');
                        setError('');
                        setSuccessMsg('');
                        setShowLoginPassword(false);
                      }}
                      className="font-bold text-rose-600 hover:underline"
                    >
                      {a.registerTab}
                    </button>
                  </p>
                </form>
              )}

              {mode === 'register' && (
                <form onSubmit={handleRegister} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {a.fullNameLabel} *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        maxLength={100}
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={a.fullNamePlaceholder}
                        className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {a.genderLabel} *
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {GENDER_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setGender(opt)}
                          className={`py-2 rounded-xl border text-xs font-bold transition ${
                            gender === opt
                              ? 'border-rose-600 bg-rose-50 text-rose-700'
                              : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          {a.genders?.[opt] || opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {a.idLabel} <span className="font-normal text-slate-500">{a.idHint} *</span>
                    </label>
                    <div className="relative">
                      <AtSign className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        minLength={6}
                        maxLength={40}
                        value={registerId}
                        onChange={(e) => setRegisterId(e.target.value.replace(/[^a-zA-Z0-9]/g, ''))}
                        placeholder="vd: ngoclam01"
                        className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm placeholder:text-slate-300/75 placeholder:font-normal focus:ring-2 focus:ring-rose-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {a.passwordLabel} <span className="font-normal text-slate-500">{a.passwordHint} *</span>
                    </label>
                    <div className="relative">
                      <input
                        type={showRegPassword ? 'text' : 'password'}
                        required
                        minLength={6}
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        placeholder="••••••"
                        className="w-full pl-3 pr-11 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowRegPassword((v) => !v)}
                        aria-label={showRegPassword ? a.hidePasswordAria : a.showPasswordAria}
                        aria-pressed={showRegPassword}
                        title={showRegPassword ? a.hidePasswordAria : a.showPasswordAria}
                        className={`absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center text-base leading-none select-none transition ${
                          showRegPassword
                            ? 'bg-rose-100 ring-1 ring-rose-300'
                            : 'opacity-70 hover:opacity-100 hover:bg-slate-100'
                        }`}
                      >
                        👁
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {a.confirmPasswordLabel} *
                    </label>
                    <div className="relative">
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        required
                        minLength={6}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder={a.confirmPasswordPlaceholder}
                        className="w-full pl-3 pr-11 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword((v) => !v)}
                        aria-label={showConfirmPassword ? a.hidePasswordAria : a.showPasswordAria}
                        aria-pressed={showConfirmPassword}
                        title={showConfirmPassword ? a.hidePasswordAria : a.showPasswordAria}
                        className={`absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center text-base leading-none select-none transition ${
                          showConfirmPassword
                            ? 'bg-rose-100 ring-1 ring-rose-300'
                            : 'opacity-70 hover:opacity-100 hover:bg-slate-100'
                        }`}
                      >
                        👁
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white text-xs sm:text-sm font-bold transition shadow-sm inline-flex items-center justify-center gap-1.5"
                  >
                    {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                    <span>{a.createBtn}</span>
                  </button>
                </form>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
