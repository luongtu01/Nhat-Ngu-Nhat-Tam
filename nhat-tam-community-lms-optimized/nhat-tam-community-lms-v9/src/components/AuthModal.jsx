import React, { useState } from 'react';
import {
  LogIn, UserPlus, X, KeyRound, User, ShieldAlert,
  HeartHandshake, CheckCircle2, AtSign
} from 'lucide-react';
import { APP_SLOGAN, GENDER_OPTIONS, SYSTEM_ROLES } from '../lib/constants';
import { hashPassword } from '../lib/storage';

const VALID_ID_REGEX = /^[a-zA-Z0-9]+$/;

export function AuthModal({
  users,
  onLoginUser,
  onCreateAccount,
  onClose,
  allowClose = false
}) {
  const [mode, setMode] = useState('login'); // 'login' | 'register'

  // Login state
  const [loginId, setLoginId] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);

  // Register state (Họ và tên, Giới tính, ID, Mật khẩu, Xác nhận mật khẩu)
  const [fullName, setFullName] = useState('');
  const [gender, setGender] = useState('Nam');
  const [registerId, setRegisterId] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // --- ĐĂNG NHẬP BẰNG ID & MẬT KHẨU ---
  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    const normalizedId = loginId.trim().toLowerCase();
    const found = users.find(
      (u) => (u.username || '').toLowerCase() === normalizedId
    );

    if (!found) {
      setError('Không tìm thấy tài khoản với ID này. Vui lòng kiểm tra lại ID.');
      return;
    }

    if (found.accessStatus === 'revoked') {
      setError('Tài khoản của bạn đã bị thu hồi quyền truy cập. Vui lòng liên hệ Quản trị viên.');
      return;
    }

    const hashed = await hashPassword(loginPassword);
    const matchPrimary = found.passwordHash === hashed;
    const matchFallback = found.fallbackPlainB64 && found.fallbackPlainB64 === hashed;

    if (!matchPrimary && !matchFallback) {
      setError('Mật khẩu chưa chính xác. Vui lòng kiểm tra lại.');
      return;
    }

    onLoginUser(found.id, rememberMe);
  };

  // --- TẠO TÀI KHOẢN MỚI -> QUAY LẠI MÀN HÌNH ĐĂNG NHẬP ---
  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    const cleanName = fullName.trim();
    const cleanId = registerId.trim();

    if (!cleanName) {
      setError('Vui lòng nhập Họ và tên.');
      return;
    }
    if (!GENDER_OPTIONS.includes(gender)) {
      setError('Vui lòng chọn Giới tính.');
      return;
    }
    if (!cleanId || cleanId.length < 3) {
      setError('ID phải có tối thiểu 3 ký tự (chỉ gồm chữ cái không dấu và số, ví dụ: ngoclam01).');
      return;
    }
    if (!VALID_ID_REGEX.test(cleanId)) {
      setError('ID không được chứa khoảng trắng, dấu tiếng Việt hay ký tự đặc biệt. Ví dụ hợp lệ: ngoclam01');
      return;
    }
    if (users.some((u) => (u.username || '').toLowerCase() === cleanId.toLowerCase())) {
      setError(`ID "${cleanId}" đã có người sử dụng. Vui lòng chọn ID khác.`);
      return;
    }
    if (regPassword.length < 6) {
      setError('Mật khẩu phải có tối thiểu 6 ký tự.');
      return;
    }
    if (regPassword !== confirmPassword) {
      setError('Xác nhận Mật khẩu chưa khớp. Vui lòng nhập lại.');
      return;
    }

    const passwordHash = await hashPassword(regPassword);
    const now = new Date().toISOString();

    const newUser = {
      id: 'u_' + Date.now(),
      username: cleanId,
      name: cleanName,
      gender,
      passwordHash,
      systemRole: SYSTEM_ROLES.NORMAL_USER,
      accessStatus: 'active',
      lessonAccessApproved: false,
      isOnline: false,
      memberType: '',
      bio: '',
      studyGoal: '',
      profileCompleted: false,
      acceptedPolicyVersion: null,
      acceptedPolicyAt: null,
      createdAt: now,
      lastLoginAt: null
    };

    onCreateAccount(newUser);

    // Quay lại giao diện Đăng nhập để người dùng tự nhập ID và Mật khẩu vừa đăng ký
    setFullName('');
    setGender('Nam');
    setRegisterId('');
    setRegPassword('');
    setConfirmPassword('');
    setLoginId('');
    setLoginPassword('');
    setMode('login');
    setSuccessMsg(`Tạo tài khoản thành công (ID: ${cleanId}). Vui lòng điền ID và Mật khẩu vừa đăng ký để đăng nhập!`);
  };

  const wrapperClass = allowClose
    ? 'fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3'
    : 'min-h-screen bg-slate-50 flex items-center justify-center p-3 sm:p-6';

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
            onClick={() => { setMode('register'); setError(''); setSuccessMsg(''); }}
            className={`flex-1 py-3 flex items-center justify-center gap-1.5 border-b-2 transition ${
              mode === 'register' ? 'border-rose-600 text-rose-700 bg-rose-50/40' : 'border-transparent text-slate-500'
            }`}
          >
            <UserPlus className="w-4 h-4" />
            <span>Tạo tài khoản mới</span>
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

          {/* TAB 1: ĐĂNG NHẬP (ID & Mật khẩu) */}
          {mode === 'login' && (
            <form onSubmit={handleLogin} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">ID</label>
                <div className="relative">
                  <AtSign className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    required
                    autoComplete="username"
                    value={loginId}
                    onChange={(e) => setLoginId(e.target.value)}
                    placeholder="Nhập ID của bạn (VD: ngoclam01)"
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
                  onClick={() => { setMode('register'); setError(''); setSuccessMsg(''); }}
                  className="font-bold text-rose-600 hover:underline"
                >
                  Tạo tài khoản mới
                </button>
              </p>
            </form>
          )}

          {/* TAB 2: TẠO TÀI KHOẢN MỚI (Họ tên, Giới tính, ID, Mật khẩu, Xác nhận mật khẩu) */}
          {mode === 'register' && (
            <form onSubmit={handleRegister} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Họ và tên *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Nhập họ và tên của bạn"
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Giới tính *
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
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  ID <span className="font-normal text-slate-500">(Không chứa ký tự đặc biệt, ví dụ: ngoclam01) *</span>
                </label>
                <div className="relative">
                  <AtSign className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    required
                    value={registerId}
                    onChange={(e) => {
                      const val = e.target.value.replace(/[^a-zA-Z0-9]/g, '');
                      setRegisterId(val);
                    }}
                    placeholder="ngoclam01"
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Mật khẩu <span className="font-normal text-slate-500">(tối thiểu 6 ký tự) *</span>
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
                  Xác nhận Mật khẩu *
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

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold transition shadow-sm"
              >
                Tạo tài khoản mới
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
