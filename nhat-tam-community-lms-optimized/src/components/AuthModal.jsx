import React, { useState, useEffect } from 'react';
import {
  LogIn, UserPlus, X, KeyRound, User, Mail,
  ShieldAlert, HeartHandshake, CheckCircle2, Loader2, Sparkles
} from 'lucide-react';
import { APP_SLOGAN, SYSTEM_ROLES } from '../lib/constants';
import { hashPassword } from '../lib/storage';

function GoogleLogo() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29A7.12 7.12 0 0 1 4.9 12c0-.79.14-1.56.37-2.29V6.62H1.29A11.99 11.99 0 0 0 0 12c0 1.94.46 3.77 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

function slugifyUsername(fullName) {
  const base = fullName
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '')
    .slice(0, 16);
  return base || 'user' + String(Date.now()).slice(-4);
}

function loadGoogleGsiScript() {
  return new Promise((resolve, reject) => {
    if (window.google?.accounts?.oauth2) {
      resolve(window.google);
      return;
    }
    const existing = document.querySelector('script[data-google-gsi="true"]');
    if (existing) {
      existing.addEventListener('load', () => resolve(window.google));
      existing.addEventListener('error', reject);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.dataset.googleGsi = 'true';
    script.onload = () => resolve(window.google);
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

export function AuthModal({
  users,
  onLoginUser,
  onRegisterUser,
  onClose,
  allowClose = false
}) {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [registerMethod, setRegisterMethod] = useState('direct'); // 'direct' | 'email' | 'google'

  // Login state
  const [identifier, setIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);

  // Shared registration completion fields (Họ tên, Mật khẩu, Xác nhận mật khẩu)
  const [fullName, setFullName] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Email OTP verification state
  const [emailInput, setEmailInput] = useState('');
  const [otpToken, setOtpToken] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [otpDemoCode, setOtpDemoCode] = useState('');
  const [otpInfoMsg, setOtpInfoMsg] = useState('');
  const [otpCooldown, setOtpCooldown] = useState(0);
  const [otpLoading, setOtpLoading] = useState(false);
  const [emailVerified, setEmailVerified] = useState(false);

  // Google account connection state
  const [googleEmailInput, setGoogleEmailInput] = useState('');
  const [googleOtpToken, setGoogleOtpToken] = useState('');
  const [googleOtpInput, setGoogleOtpInput] = useState('');
  const [googleOtpDemo, setGoogleOtpDemo] = useState('');
  const [googleInfoMsg, setGoogleInfoMsg] = useState('');
  const [googleLoading, setGoogleLoading] = useState(false);
  const [googleConnectedEmail, setGoogleConnectedEmail] = useState('');

  const [error, setError] = useState('');

  useEffect(() => {
    if (otpCooldown <= 0) return;
    const t = setTimeout(() => setOtpCooldown((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [otpCooldown]);

  const resetRegisterSubState = (nextMethod) => {
    setRegisterMethod(nextMethod);
    setError('');
    setFullName('');
    setRegPassword('');
    setConfirmPassword('');
    setEmailVerified(false);
    setOtpToken('');
    setOtpInput('');
    setOtpDemoCode('');
    setOtpInfoMsg('');
    setGoogleConnectedEmail('');
    setGoogleOtpToken('');
    setGoogleOtpInput('');
    setGoogleOtpDemo('');
    setGoogleInfoMsg('');
  };

  // --- ĐĂNG NHẬP ---
  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    const normalizedInput = identifier.trim().toLowerCase();
    const found = users.find(
      (u) =>
        (u.username && u.username.toLowerCase() === normalizedInput) ||
        (u.email && u.email.toLowerCase() === normalizedInput) ||
        u.name.trim().toLowerCase() === normalizedInput
    );

    if (!found) {
      setError('Không tìm thấy tài khoản với ID, Email hoặc Họ tên này.');
      return;
    }

    if (found.accessStatus === 'revoked') {
      setError('Tài khoản của bạn đã bị thu hồi quyền truy cập. Vui lòng liên hệ Quản trị viên.');
      return;
    }

    const hashed = await hashPassword(loginPassword);
    const matchPrimary = found.passwordHash === hashed;
    const matchFallback = found.fallbackPlainB64 && found.fallbackPlainB64 === hashed;
    const isDemoUser = found.passwordHash.startsWith('demo_') && loginPassword === '123456';

    if (!matchPrimary && !matchFallback && !isDemoUser) {
      setError('Mật khẩu chưa chính xác. Vui lòng kiểm tra lại.');
      return;
    }

    onLoginUser(found.id, rememberMe);
  };

  // --- GỬI MÃ OTP XÁC THỰC EMAIL ---
  const sendOtpToEmail = async (targetEmail, forGoogle = false) => {
    const cleanEmail = targetEmail.trim().toLowerCase();
    setError('');

    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Vui lòng nhập địa chỉ Email hợp lệ.');
      return;
    }
    if (forGoogle && !cleanEmail.endsWith('@gmail.com') && !cleanEmail.endsWith('@googlemail.com')) {
      setError('Vui lòng nhập địa chỉ tài khoản Google (@gmail.com).');
      return;
    }
    if (users.some((u) => u.email && u.email.toLowerCase() === cleanEmail)) {
      setError('Email này đã được đăng ký tài khoản. Vui lòng chuyển sang tab Đăng nhập.');
      return;
    }

    if (forGoogle) setGoogleLoading(true);
    else setOtpLoading(true);

    try {
      const res = await fetch('/api/send-verification-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: cleanEmail })
      });
      const data = await res.json();
      if (!res.ok || !data.sent) {
        setError(data.error || 'Không thể gửi mã xác thực lúc này.');
      } else if (forGoogle) {
        setGoogleOtpToken(data.token);
        setGoogleOtpDemo(data.demoCode || '');
        setGoogleInfoMsg(data.message || `Đã gửi mã xác thực tới ${cleanEmail}.`);
        setOtpCooldown(60);
      } else {
        setOtpToken(data.token);
        setOtpDemoCode(data.demoCode || '');
        setOtpInfoMsg(data.message || `Đã gửi mã xác thực tới ${cleanEmail}.`);
        setOtpCooldown(60);
      }
    } catch {
      // Fallback chạy offline / local preview
      const localCode = String(Math.floor(100000 + Math.random() * 900000));
      const localToken = `local:${cleanEmail}:${localCode}`;
      if (forGoogle) {
        setGoogleOtpToken(localToken);
        setGoogleOtpDemo(localCode);
        setGoogleInfoMsg('Mã xác thực tạm thời (chế độ cục bộ) đã được tạo bên dưới.');
      } else {
        setOtpToken(localToken);
        setOtpDemoCode(localCode);
        setOtpInfoMsg('Mã xác thực tạm thời (chế độ cục bộ) đã được tạo bên dưới.');
      }
      setOtpCooldown(60);
    } finally {
      if (forGoogle) setGoogleLoading(false);
      else setOtpLoading(false);
    }
  };

  const verifyOtpCode = async (targetEmail, code, token, forGoogle = false) => {
    const cleanEmail = targetEmail.trim().toLowerCase();
    const cleanCode = code.trim();
    setError('');

    if (cleanCode.length !== 6) {
      setError('Vui lòng nhập đủ 6 chữ số của mã xác thực.');
      return;
    }

    if (forGoogle) setGoogleLoading(true);
    else setOtpLoading(true);

    try {
      let verified = false;
      if (token.startsWith('local:')) {
        verified = token === `local:${cleanEmail}:${cleanCode}`;
      } else {
        const res = await fetch('/api/verify-email-code', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: cleanEmail, code: cleanCode, token })
        });
        const data = await res.json();
        verified = Boolean(res.ok && data.verified);
        if (!verified) {
          setError(data.error || 'Mã xác thực không chính xác.');
        }
      }

      if (verified) {
        if (forGoogle) {
          setGoogleConnectedEmail(cleanEmail);
          setFullName((prev) => prev || cleanEmail.split('@')[0]);
        } else {
          setEmailVerified(true);
        }
      } else if (token.startsWith('local:')) {
        setError('Mã xác thực chưa chính xác. Vui lòng nhập lại.');
      }
    } catch {
      setError('Không thể kết nối máy chủ xác thực. Vui lòng thử lại.');
    } finally {
      if (forGoogle) setGoogleLoading(false);
      else setOtpLoading(false);
    }
  };

  // --- KẾT NỐI TÀI KHOẢN GOOGLE QUA GOOGLE OAUTH (NẾU CÓ VITE_GOOGLE_CLIENT_ID) ---
  const handleGoogleOAuthConnect = async () => {
    setError('');
    const googleClientId = import.meta.env?.VITE_GOOGLE_CLIENT_ID;
    if (!googleClientId || googleClientId.includes('your_google_oauth_client_id')) {
      setGoogleInfoMsg('Nhập địa chỉ Gmail của bạn bên dưới để nhận mã xác thực và kết nối tài khoản Google với app Nhất Tâm.');
      return;
    }

    setGoogleLoading(true);
    try {
      const g = await loadGoogleGsiScript();
      const tokenClient = g.accounts.oauth2.initTokenClient({
        client_id: googleClientId,
        scope: 'openid email profile',
        callback: async (tokenResponse) => {
          if (!tokenResponse?.access_token) {
            setError('Đăng nhập Google đã bị hủy.');
            setGoogleLoading(false);
            return;
          }
          try {
            const infoRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
              headers: { Authorization: `Bearer ${tokenResponse.access_token}` }
            });
            const profile = await infoRes.json();
            const gEmail = String(profile?.email || '').toLowerCase();
            if (!gEmail) {
              setError('Không lấy được email từ tài khoản Google.');
            } else if (users.some((u) => u.email && u.email.toLowerCase() === gEmail)) {
              setError('Tài khoản Google này đã tồn tại trên hệ thống. Vui lòng chuyển sang tab Đăng nhập.');
            } else {
              setGoogleConnectedEmail(gEmail);
              setFullName(profile?.name || gEmail.split('@')[0]);
            }
          } catch {
            setError('Không thể xác thực thông tin từ Google. Vui lòng thử lại.');
          } finally {
            setGoogleLoading(false);
          }
        }
      });
      tokenClient.requestAccessToken();
    } catch {
      setError('Không thể mở cửa sổ đăng nhập Google. Vui lòng xác thực bằng Gmail bên dưới.');
      setGoogleLoading(false);
    }
  };

  // --- HOÀN TẤT TẠO TÀI KHOẢN (Cả 3 phương thức: Tạo ngay / Email / Google) ---
  const handleCompleteRegistration = async (e) => {
    e.preventDefault();
    setError('');

    const trimmedName = fullName.trim();
    if (!trimmedName) {
      setError('Vui lòng nhập Họ và tên của bạn.');
      return;
    }
    if (regPassword.length < 6) {
      setError('Mật khẩu đăng nhập phải có tối thiểu 6 ký tự.');
      return;
    }
    if (regPassword !== confirmPassword) {
      setError('Xác nhận mật khẩu chưa khớp. Vui lòng kiểm tra lại.');
      return;
    }

    let finalEmail = '';
    let username = slugifyUsername(trimmedName);

    if (registerMethod === 'email') {
      if (!emailVerified) {
        setError('Vui lòng xác thực mã gửi vào Email trước.');
        return;
      }
      finalEmail = emailInput.trim().toLowerCase();
      username = finalEmail.split('@')[0];
    } else if (registerMethod === 'google') {
      if (!googleConnectedEmail) {
        setError('Vui lòng đăng nhập và kết nối tài khoản Google trước.');
        return;
      }
      finalEmail = googleConnectedEmail;
      username = finalEmail.split('@')[0];
    } else {
      // Tạo tài khoản ngay trực tiếp trên app
      const duplicateName = users.some(
        (u) => u.name.trim().toLowerCase() === trimmedName.toLowerCase() && u.authProvider === 'direct'
      );
      if (duplicateName) {
        setError('Họ và tên này đã được đăng ký trực tiếp trên app. Vui lòng thêm tên đệm/ký tự phân biệt hoặc đăng nhập.');
        return;
      }
      if (users.some((u) => (u.username || '').toLowerCase() === username)) {
        username = `${username}${String(Date.now()).slice(-3)}`;
      }
    }

    const passwordHash = await hashPassword(regPassword);
    const now = new Date().toISOString();

    const newUser = {
      id: 'u_' + Date.now(),
      username,
      name: trimmedName,
      email: finalEmail,
      passwordHash,
      authProvider: registerMethod, // 'direct' | 'email' | 'google'
      systemRole: SYSTEM_ROLES.NORMAL_USER,
      accessStatus: 'active',
      memberType: '', // Sẽ chọn bắt buộc ở màn hình sau khi đăng nhập thành công
      bio: '',
      studyGoal: '',
      profileCompleted: false,
      acceptedPolicyVersion: null,
      acceptedPolicyAt: null,
      createdAt: now,
      lastLoginAt: now
    };

    onRegisterUser(newUser, rememberMe);
  };

  const wrapperClass = allowClose
    ? 'fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3'
    : 'min-h-screen bg-slate-50 flex items-center justify-center p-3 sm:p-6';

  const registerOptions = [
    {
      id: 'direct',
      label: 'Tạo tài khoản ngay',
      icon: Sparkles,
      activeStyle: 'border-rose-500 bg-rose-50 text-rose-800'
    },
    {
      id: 'email',
      label: 'Tạo tài khoản bằng Email',
      icon: Mail,
      activeStyle: 'border-indigo-500 bg-indigo-50 text-indigo-800'
    },
    {
      id: 'google',
      label: 'Tạo tài khoản bằng Google',
      icon: GoogleLogo,
      activeStyle: 'border-emerald-500 bg-emerald-50 text-emerald-800'
    }
  ];

  const showFinalForm =
    registerMethod === 'direct' ||
    (registerMethod === 'email' && emailVerified) ||
    (registerMethod === 'google' && Boolean(googleConnectedEmail));

  return (
    <div className={wrapperClass}>
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[94vh] overflow-y-auto shadow-xl border border-slate-200">
        {/* Header Logo & Slogan */}
        <div className="p-5 bg-gradient-to-br from-rose-600 to-rose-700 text-white relative">
          {allowClose && onClose && (
            <button
              onClick={onClose}
              className="absolute right-3 top-3 p-1 hover:bg-white/15 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          )}

          <div className="flex flex-col items-center text-center space-y-2">
            <div className="w-16 h-16 rounded-2xl bg-white p-1.5 shadow-md ring-4 ring-white/20">
              <img
                src="/logo.png"
                alt="Logo Nhật Ngữ Nhất Tâm"
                className="w-full h-full object-contain rounded-xl"
              />
            </div>

            <h1 className="font-extrabold text-lg sm:text-xl leading-tight">
              <span className="block">Nhật Ngữ Nhất Tâm</span>
              <span className="block text-sm font-semibold text-rose-100 mt-0.5">Cộng đồng</span>
            </h1>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-bold text-amber-200">
              <HeartHandshake className="w-3.5 h-3.5 shrink-0" />
              <span>{APP_SLOGAN}</span>
            </div>
          </div>
        </div>

        {/* Cảnh báo hoàn toàn miễn phí & chống lừa đảo */}
        <div className="mx-4 mt-4 p-3 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-950 flex items-start gap-2 leading-relaxed">
          <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <p>
            Các hoạt động dạy học và học tập trên Nhất Tâm đều{' '}
            <strong className="text-rose-700 uppercase">hoàn toàn miễn phí</strong>. Người dùng cần cảnh giác với các chiêu trò lừa đảo, thu phí. Nếu phát hiện, hãy{' '}
            <strong>báo cáo ngay cho Admin</strong>.
          </p>
        </div>

        {/* Tab Đăng nhập / Tạo tài khoản mới */}
        <div className="flex border-b border-slate-200 text-xs font-bold mt-3">
          <button
            type="button"
            onClick={() => { setMode('login'); setError(''); }}
            className={`flex-1 py-3 flex items-center justify-center gap-1.5 border-b-2 transition ${
              mode === 'login' ? 'border-rose-600 text-rose-700 bg-rose-50/40' : 'border-transparent text-slate-500'
            }`}
          >
            <LogIn className="w-4 h-4" />
            <span>Đăng nhập</span>
          </button>
          <button
            type="button"
            onClick={() => { setMode('register'); setError(''); }}
            className={`flex-1 py-3 flex items-center justify-center gap-1.5 border-b-2 transition ${
              mode === 'register' ? 'border-rose-600 text-rose-700 bg-rose-50/40' : 'border-transparent text-slate-500'
            }`}
          >
            <UserPlus className="w-4 h-4" />
            <span>Tạo tài khoản mới</span>
          </button>
        </div>

        <div className="p-4 sm:p-5 space-y-4">
          {error && (
            <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
              {error}
            </div>
          )}

          {/* TAB 1: ĐĂNG NHẬP */}
          {mode === 'login' && (
            <form onSubmit={handleLogin} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  ID, Email hoặc Họ và tên
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    required
                    autoComplete="username"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="Nhập ID, Email hoặc Họ và tên đã đăng ký"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Mật khẩu</label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="password"
                    required
                    autoComplete="current-password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-slate-300 text-rose-600 focus:ring-rose-500"
                />
                <span className="text-xs font-medium text-slate-700">Ghi nhớ mật khẩu</span>
              </label>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold transition shadow-sm"
              >
                Đăng nhập
              </button>

              <p className="text-center text-xs text-slate-500 pt-1">
                Chưa có tài khoản?{' '}
                <button
                  type="button"
                  onClick={() => { setMode('register'); setError(''); }}
                  className="font-bold text-rose-600 hover:underline"
                >
                  Tạo tài khoản mới
                </button>
              </p>
            </form>
          )}

          {/* TAB 2: TẠO TÀI KHOẢN MỚI (3 phương thức: Tạo ngay / Email / Google) */}
          {mode === 'register' && (
            <div className="space-y-4">
              <div className="space-y-1.5">
                {registerOptions.map((opt) => {
                  const Icon = opt.icon;
                  const active = registerMethod === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => resetRegisterSubState(opt.id)}
                      className={`w-full py-2.5 px-3.5 rounded-xl border text-xs font-bold flex items-center gap-2.5 transition ${
                        active
                          ? opt.activeStyle
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* BƯỚC 1 CHO EMAIL: GỬI MÃ CODE & NHẬP MÃ XÁC THỰC */}
              {registerMethod === 'email' && !emailVerified && (
                <div className="p-3.5 rounded-xl bg-indigo-50/60 border border-indigo-200 space-y-3">
                  <p className="text-xs font-bold text-indigo-950">
                    Bước 1: Xác thực địa chỉ Email của bạn
                  </p>
                  <div className="flex gap-2">
                    <input
                      type="email"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      placeholder="Nhập địa chỉ Email..."
                      className="flex-1 px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                    />
                    <button
                      type="button"
                      disabled={otpLoading || otpCooldown > 0}
                      onClick={() => sendOtpToEmail(emailInput, false)}
                      className="shrink-0 px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white text-xs font-bold inline-flex items-center gap-1"
                    >
                      {otpLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : null}
                      <span>{otpCooldown > 0 ? `Gửi lại (${otpCooldown}s)` : 'Gửi mã code'}</span>
                    </button>
                  </div>

                  {otpInfoMsg && (
                    <p className="text-[11px] text-indigo-900 leading-relaxed">{otpInfoMsg}</p>
                  )}

                  {otpDemoCode && (
                    <div className="p-2.5 rounded-xl bg-white border border-indigo-200 text-xs flex items-center justify-between">
                      <span className="text-slate-600">Mã xác thực của bạn:</span>
                      <strong className="text-base tracking-widest text-rose-600 font-extrabold">
                        {otpDemoCode}
                      </strong>
                    </div>
                  )}

                  {otpToken && (
                    <div className="space-y-2 pt-1">
                      <label className="block text-xs font-semibold text-slate-700">
                        Nhập mã code 6 chữ số đã gửi vào Email
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          inputMode="numeric"
                          maxLength={6}
                          value={otpInput}
                          onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, ''))}
                          placeholder="000000"
                          className="flex-1 px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm font-bold tracking-widest text-center focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                        />
                        <button
                          type="button"
                          disabled={otpLoading || otpInput.length !== 6}
                          onClick={() => verifyOtpCode(emailInput, otpInput, otpToken, false)}
                          className="shrink-0 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white text-xs font-bold"
                        >
                          Xác thực
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* BƯỚC 1 CHO GOOGLE: ĐĂNG NHẬP & KẾT NỐI TÀI KHOẢN GOOGLE */}
              {registerMethod === 'google' && !googleConnectedEmail && (
                <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-200 space-y-3">
                  <p className="text-xs font-bold text-emerald-950">
                    Bước 1: Đăng nhập & kết nối tài khoản Google với app Nhất Tâm
                  </p>

                  {import.meta.env?.VITE_GOOGLE_CLIENT_ID &&
                    !import.meta.env.VITE_GOOGLE_CLIENT_ID.includes('your_google_oauth_client_id') && (
                      <button
                        type="button"
                        disabled={googleLoading}
                        onClick={handleGoogleOAuthConnect}
                        className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-xs font-bold flex items-center justify-center gap-2 shadow-xs"
                      >
                        {googleLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <GoogleLogo />}
                        <span>Đăng nhập bằng Google để kết nối ngay</span>
                      </button>
                    )}

                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-slate-700">
                      Xác thực tài khoản Google (@gmail.com)
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="email"
                        value={googleEmailInput}
                        onChange={(e) => setGoogleEmailInput(e.target.value)}
                        placeholder="tenban@gmail.com"
                        className="flex-1 px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                      />
                      <button
                        type="button"
                        disabled={googleLoading || otpCooldown > 0}
                        onClick={() => sendOtpToEmail(googleEmailInput, true)}
                        className="shrink-0 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white text-xs font-bold inline-flex items-center gap-1"
                      >
                        {googleLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : null}
                        <span>{otpCooldown > 0 ? `${otpCooldown}s` : 'Xác thực Gmail'}</span>
                      </button>
                    </div>
                  </div>

                  {googleInfoMsg && (
                    <p className="text-[11px] text-emerald-900 leading-relaxed">{googleInfoMsg}</p>
                  )}

                  {googleOtpDemo && (
                    <div className="p-2.5 rounded-xl bg-white border border-emerald-200 text-xs flex items-center justify-between">
                      <span className="text-slate-600">Mã xác thực Google:</span>
                      <strong className="text-base tracking-widest text-rose-600 font-extrabold">
                        {googleOtpDemo}
                      </strong>
                    </div>
                  )}

                  {googleOtpToken && (
                    <div className="flex gap-2 pt-1">
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        value={googleOtpInput}
                        onChange={(e) => setGoogleOtpInput(e.target.value.replace(/\D/g, ''))}
                        placeholder="Nhập mã 6 số"
                        className="flex-1 px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm font-bold tracking-widest text-center focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                      />
                      <button
                        type="button"
                        disabled={googleLoading || googleOtpInput.length !== 6}
                        onClick={() => verifyOtpCode(googleEmailInput, googleOtpInput, googleOtpToken, true)}
                        className="shrink-0 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 text-white text-xs font-bold"
                      >
                        Kết nối
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* BƯỚC 2 (HOẶC TẠO NGAY): ĐIỀN HỌ TÊN, MẬT KHẨU & XÁC NHẬN MẬT KHẨU */}
              {showFinalForm && (
                <form onSubmit={handleCompleteRegistration} className="space-y-3">
                  {registerMethod === 'email' && emailVerified && (
                    <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-semibold flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                      <span className="truncate">Đã kết nối Email: {emailInput.trim().toLowerCase()}</span>
                    </div>
                  )}

                  {registerMethod === 'google' && googleConnectedEmail && (
                    <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-semibold flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                      <span className="truncate">Đã kết nối Google: {googleConnectedEmail}</span>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Họ và tên *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Nhập họ và tên của bạn"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Mật khẩu đăng nhập (tối thiểu 6 ký tự) *
                    </label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="••••••"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Xác nhận lại mật khẩu đăng nhập *
                    </label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Nhập lại mật khẩu"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                    />
                  </div>

                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded border-slate-300 text-rose-600 focus:ring-rose-500"
                    />
                    <span className="text-xs font-medium text-slate-700">Ghi nhớ mật khẩu</span>
                  </label>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold transition shadow-sm"
                  >
                    {registerMethod === 'email'
                      ? 'Hoàn tất tạo tài khoản bằng Email'
                      : registerMethod === 'google'
                        ? 'Hoàn tất tạo tài khoản bằng Google'
                        : 'Tạo tài khoản ngay'}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
