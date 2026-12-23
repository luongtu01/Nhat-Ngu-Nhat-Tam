import React, { useState, useRef, useEffect } from 'react';
import {
  User, Edit3, Check, X, ShieldCheck, BookOpen,
  UserPlus, MessageSquare, Camera, Loader2, Trash2, KeyRound
} from 'lucide-react';
import { GENDER_OPTIONS, MEMBER_TYPE_BADGE_CLASS, MEMBER_TYPE_LABELS, ROLE_META, isAnyAdminRole } from '../lib/constants';
import { isUserOnlineNow } from '../lib/realtimeSyncService';
import { maskSensitiveContact, processAndModerateImage } from '../lib/imageUtils';
import { hashPassword } from '../lib/storage';
import { computeUserStarBadge, subscribeStarBadgeRecords } from '../lib/starBadgeService';

// Chỉ cho phép chữ cái không dấu và chữ số (tối thiểu 6 ký tự, không chứa ký tự đặc biệt)
const VALID_NEW_PASSWORD_REGEX = /^[a-zA-Z0-9]+$/;

export function UserProfileModal({
  targetUser,
  currentUser,
  classes,
  friendRelation,
  onUpdateProfile,
  onRecordViolation,
  onSendFriendRequest,
  onRespondFriendRequest,
  onOpenChatWithUser,
  onOpenPolicy,
  onClose,
  showToast
}) {
  const isSelf = targetUser.id === currentUser.id;
  const fileInputRef = useRef(null);

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(targetUser.name);
  const [gender, setGender] = useState(targetUser.gender || 'Khác');
  const [bio, setBio] = useState(targetUser.bio || '');
  const [studyGoal, setStudyGoal] = useState(targetUser.studyGoal || '');
  const [avatarUrl, setAvatarUrl] = useState(targetUser.avatarUrl || '');
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);

  // Mục "Thay đổi mật khẩu mới" (tùy chọn theo sở thích của user)
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmNewPassword, setShowConfirmNewPassword] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [showPasswordChangeConfirm, setShowPasswordChangeConfirm] = useState(false);
  const [starBadgeMap, setStarBadgeMap] = useState({});

  useEffect(() => subscribeStarBadgeRecords(setStarBadgeMap, { targetUserId: targetUser?.id }), [targetUser?.id]);

  // Đồng bộ lại Avatar từ Firestore / IndexedDB
  useEffect(() => {
    setAvatarUrl(targetUser.avatarUrl || '');
  }, [targetUser.id, targetUser.avatarUrl]);

  // Chỉ đồng bộ 4 trường thông tin hồ sơ khi không đang mở form chỉnh sửa (tránh ghi đè lúc user đang gõ)
  useEffect(() => {
    if (editing) return;
    setName(targetUser.name || '');
    setGender(targetUser.gender || 'Khác');
    setBio(targetUser.bio || '');
    setStudyGoal(targetUser.studyGoal || '');
  }, [editing, targetUser.id, targetUser.name, targetUser.gender, targetUser.bio, targetUser.studyGoal]);

  const roleMeta = ROLE_META[targetUser.systemRole] || ROLE_META.normal_user;
  const joinedClasses = classes.filter(
    (c) => c.teacherIds.includes(targetUser.id) || c.studentIds.includes(targetUser.id)
  );

  const resetPasswordFields = () => {
    setNewPassword('');
    setConfirmNewPassword('');
    setShowNewPassword(false);
    setShowConfirmNewPassword(false);
    setPasswordError('');
    setShowPasswordChangeConfirm(false);
  };

  const handleOpenEdit = () => {
    resetPasswordFields();
    setEditing(true);
  };

  const handleCancelEdit = () => {
    resetPasswordFields();
    setEditing(false);
  };

  const handleAvatarFileChange = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setUploadingAvatar(true);
    try {
      const result = await processAndModerateImage(file, {
        maxDim: 240,
        quality: 0.78,
        squareCrop: true,
        maxBytes: 55_000
      });
      if (!result.ok) {
        if (result.blocked && onRecordViolation) {
          onRecordViolation({
            userId: currentUser.id,
            userName: currentUser.name,
            username: currentUser.username,
            source: 'avatar_upload',
            reason: result.reason,
            excerpt: 'Tải ảnh đại diện (Avatar) có nội dung nhạy cảm bị hệ thống chặn'
          });
        }
        if (showToast) {
          showToast(result.reason || result.error || 'Không thể dùng ảnh này làm Avatar.');
        }
        return;
      }

      setAvatarUrl(result.dataUrl);
      await onUpdateProfile(targetUser.id, {
        avatarUrl: result.dataUrl,
        avatarUpdatedAt: Date.now()
      });
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleRemoveAvatar = async () => {
    setUploadingAvatar(true);
    try {
      setAvatarUrl('');
      await onUpdateProfile(targetUser.id, {
        avatarUrl: '',
        avatarUpdatedAt: Date.now()
      });
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleNewPasswordChange = (val) => {
    setNewPassword(val);
    if (!val) {
      setConfirmNewPassword('');
      setPasswordError('');
      return;
    }
    if (!VALID_NEW_PASSWORD_REGEX.test(val)) {
      setPasswordError('Mật khẩu mới không được chứa ký tự đặc biệt (chỉ dùng chữ không dấu và số).');
    } else if (val.length < 6) {
      setPasswordError('Mật khẩu mới phải có tối thiểu 6 chữ số / ký tự.');
    } else if (confirmNewPassword && val !== confirmNewPassword) {
      setPasswordError('Xác nhận mật khẩu mới chưa khớp.');
    } else {
      setPasswordError('');
    }
  };

  const handleConfirmNewPasswordChange = (val) => {
    setConfirmNewPassword(val);
    if (!newPassword) {
      setPasswordError('');
      return;
    }
    if (!VALID_NEW_PASSWORD_REGEX.test(newPassword)) {
      setPasswordError('Mật khẩu mới không được chứa ký tự đặc biệt (chỉ dùng chữ không dấu và số).');
    } else if (newPassword.length < 6) {
      setPasswordError('Mật khẩu mới phải có tối thiểu 6 chữ số / ký tự.');
    } else if (val !== newPassword) {
      setPasswordError('Xác nhận mật khẩu mới chưa khớp.');
    } else {
      setPasswordError('');
    }
  };

  const executeSaveProfile = async () => {
    if (!name.trim() || savingProfile) return;
    const trimmedNewPw = newPassword.trim();
    let passwordPatch = {};

    if (trimmedNewPw.length > 0) {
      const hashedNewPw = await hashPassword(trimmedNewPw);
      passwordPatch = {
        passwordHash: hashedNewPw,
        fallbackPlainB64: '',
        passwordUpdatedAt: Date.now()
      };
    }

    setSavingProfile(true);
    try {
      await onUpdateProfile(targetUser.id, {
        name: name.trim(),
        gender,
        bio: bio.trim(),
        studyGoal: studyGoal.trim(),
        ...passwordPatch,
        profileUpdatedAt: Date.now()
      });
      resetPasswordFields();
      setEditing(false);
    } finally {
      setSavingProfile(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!name.trim() || savingProfile) return;

    const trimmedNewPw = newPassword.trim();

    if (trimmedNewPw.length > 0) {
      if (!VALID_NEW_PASSWORD_REGEX.test(trimmedNewPw)) {
        setPasswordError('Mật khẩu mới không được chứa ký tự đặc biệt (chỉ dùng chữ không dấu và số).');
        return;
      }
      if (trimmedNewPw.length < 6) {
        setPasswordError('Mật khẩu mới phải có tối thiểu 6 chữ số / ký tự.');
        return;
      }
      if (trimmedNewPw !== confirmNewPassword.trim()) {
        setPasswordError('Xác nhận mật khẩu mới chưa khớp. Vui lòng kiểm tra lại.');
        return;
      }

      // Hiển thị giao diện xác nhận lại trước khi tiến hành thay đổi mật khẩu mới
      setShowPasswordChangeConfirm(true);
      return;
    }

    await executeSaveProfile();
  };

  // Chặn tuyệt đối thao tác copy / cắt / chuột phải khi xem hồ sơ user khác
  const blockCopyProps = !isSelf
    ? {
        onCopy: (e) => {
          e.preventDefault();
          if (showToast) showToast('Không được phép sao chép thông tin cá nhân của thành viên khác.');
        },
        onCut: (e) => e.preventDefault(),
        onContextMenu: (e) => e.preventDefault()
      }
    : {};

  const displayBio = isSelf
    ? targetUser.bio
    : maskSensitiveContact(targetUser.bio);

  const displayGoal = isSelf
    ? targetUser.studyGoal
    : maskSensitiveContact(targetUser.studyGoal);

  const currentAvatar = isSelf ? avatarUrl : targetUser.avatarUrl;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3"
    >
      <div
        {...blockCopyProps}
        className={`bg-white rounded-2xl max-w-md w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 ${
          !isSelf ? 'no-select' : ''
        }`}
      >
        <div className="px-4 py-3.5 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-rose-400" />
            <h3 className="font-bold text-sm">
              {isSelf ? 'Hồ Sơ & Giới Thiệu Bản Thân' : 'Thông Tin Thành Viên'}
            </h3>
          </div>
          <button onClick={onClose} className="p-1 text-slate-300 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3.5">
              {/* Avatar + nút Thêm ảnh đại diện cho chính chủ */}
              <div className="relative shrink-0">
                {currentAvatar ? (
                  <img
                    src={currentAvatar}
                    alt={targetUser.name}
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-rose-200 shadow-xs"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-rose-500 to-indigo-600 text-white font-bold text-xl flex items-center justify-center">
                    {targetUser.name.slice(0, 1).toUpperCase()}
                  </div>
                )}
                <span
                  className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full ring-2 ring-white ${
                    isUserOnlineNow(targetUser) ? 'bg-emerald-500' : 'bg-slate-300'
                  }`}
                />
              </div>

              <div className="min-w-0">
                <h4 className="font-bold text-slate-900 text-base truncate">{targetUser.name}</h4>
                <p className="text-[11px] text-slate-500">
                  ID: <strong>@{targetUser.username}</strong> • Giới tính: <strong>{targetUser.gender || 'Khác'}</strong>
                </p>
                {(() => {
                  const targetStar = computeUserStarBadge(targetUser, starBadgeMap);
                  return (
                    <div className="flex flex-wrap items-center gap-1.5 mt-1">
                      {isAnyAdminRole(targetUser.systemRole) && (
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${roleMeta.badgeClass}`}>
                          {roleMeta.label}
                        </span>
                      )}
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${MEMBER_TYPE_BADGE_CLASS[targetUser.memberType || 'member'] || 'bg-slate-100 text-slate-700'}`}>
                        {MEMBER_TYPE_LABELS[targetUser.memberType || 'member'] || 'Thành viên'}
                      </span>
                      {targetStar.level > 0 && (
                        <span
                          title={`Huy hiệu ⭐ — ${targetStar.labelVi}`}
                          className={`inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${targetStar.pillClass}`}
                        >
                          <span className="nt-star-shimmer text-xs leading-none" style={targetStar.starTintStyle}>
                            ⭐
                          </span>
                          <span>{targetStar.labelVi}</span>
                        </span>
                      )}
                    </div>
                  );
                })()}
              </div>
            </div>

            {isSelf && !editing && (
              <button
                type="button"
                onClick={handleOpenEdit}
                className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:bg-indigo-50 px-2.5 py-1.5 rounded-lg shrink-0"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Sửa</span>
              </button>
            )}
          </div>

          {/* Nút thêm / đổi ảnh Avatar cho chính chủ */}
          {isSelf && (
            <div className="flex items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,.heic,.heif"
                onChange={handleAvatarFileChange}
                className="hidden"
              />
              <button
                type="button"
                disabled={uploadingAvatar}
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-xs font-bold transition"
              >
                {uploadingAvatar ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Camera className="w-3.5 h-3.5" />
                )}
                <span>{uploadingAvatar ? 'Đang lưu ảnh...' : currentAvatar ? 'Đổi ảnh Avatar' : 'Thêm ảnh Avatar'}</span>
              </button>
              {currentAvatar && (
                <button
                  type="button"
                  onClick={handleRemoveAvatar}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Gỡ ảnh</span>
                </button>
              )}
            </div>
          )}

          {/* Hành động Kết bạn / Chat khi xem hồ sơ thành viên khác */}
          {!isSelf && (
            <div className="flex gap-2">
              {friendRelation === 'friend' && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenChatWithUser(targetUser.id);
                  }}
                  className="flex-1 py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Nhắn tin (Chat)</span>
                </button>
              )}
              {friendRelation === 'none' && (
                <button
                  type="button"
                  onClick={() => onSendFriendRequest(targetUser.id)}
                  className="flex-1 py-2 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>Thêm bạn</span>
                </button>
              )}
              {friendRelation === 'sent' && (
                <div className="flex-1 py-2 px-3 rounded-xl bg-slate-100 text-slate-600 text-xs font-semibold text-center">
                  Đã gửi lời mời kết bạn (Chờ đồng ý)
                </div>
              )}
              {typeof friendRelation === 'object' && friendRelation?.type === 'received' && (
                <button
                  type="button"
                  onClick={() => onRespondFriendRequest(friendRelation.requestId, 'accepted')}
                  className="flex-1 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Đồng ý kết bạn</span>
                </button>
              )}
            </div>
          )}

          {editing ? (
            <form onSubmit={handleSave} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Tên hiển thị</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Giới tính</label>
                <div className="grid grid-cols-3 gap-2">
                  {GENDER_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setGender(opt)}
                      className={`py-1.5 rounded-xl border text-xs font-bold ${
                        gender === opt
                          ? 'border-rose-600 bg-rose-50 text-rose-700'
                          : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Giới thiệu bản thân ({bio.length}/500)
                </label>
                <textarea
                  rows={4}
                  maxLength={500}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Nhập giới thiệu bản thân của bạn..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Mục tiêu học tập</label>
                <input
                  type="text"
                  value={studyGoal}
                  onChange={(e) => setStudyGoal(e.target.value)}
                  placeholder="Nhập mục tiêu học tập của bạn (VD: Đỗ JLPT N2, 介護福祉士...)"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                />
              </div>

              {/* MỤC THAY ĐỔI MẬT KHẨU MỚI (TÙY CHỌN CHO TẤT CẢ USER) */}
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                <div className="flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                  <label className="text-xs font-bold text-slate-800">
                    Thay đổi mật khẩu mới
                  </label>
                </div>
                <p className="text-[11px] text-slate-500 leading-snug">
                  Tùy chọn (bỏ trống nếu giữ mật khẩu cũ). Tối thiểu 6 chữ số / ký tự và không chứa ký tự đặc biệt.
                </p>

                {/* Ô nhập mật khẩu mới có icon 👁 ở ngoài cùng bên phải */}
                <div className="relative">
                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={newPassword}
                    onChange={(e) => handleNewPasswordChange(e.target.value)}
                    placeholder="Nhập mật khẩu mới..."
                    className="w-full pl-3 pr-11 py-2 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword((v) => !v)}
                    aria-label={showNewPassword ? 'Ẩn mật khẩu mới' : 'Hiện mật khẩu mới'}
                    aria-pressed={showNewPassword}
                    title={showNewPassword ? 'Ẩn mật khẩu mới' : 'Hiện mật khẩu mới'}
                    className={`absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center text-base leading-none select-none transition ${
                      showNewPassword
                        ? 'bg-rose-100 ring-1 ring-rose-300'
                        : 'opacity-70 hover:opacity-100 hover:bg-slate-100'
                    }`}
                  >
                    👁
                  </button>
                </div>

                {/* Ô xác nhận mật khẩu mới (hiện ngay khi user nhập mật khẩu mới, cũng có 👁) */}
                {newPassword.length > 0 && (
                  <div className="relative">
                    <input
                      type={showConfirmNewPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={confirmNewPassword}
                      onChange={(e) => handleConfirmNewPasswordChange(e.target.value)}
                      placeholder="Nhập lại mật khẩu mới để xác nhận..."
                      className="w-full pl-3 pr-11 py-2 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmNewPassword((v) => !v)}
                      aria-label={showConfirmNewPassword ? 'Ẩn xác nhận mật khẩu' : 'Hiện xác nhận mật khẩu'}
                      aria-pressed={showConfirmNewPassword}
                      title={showConfirmNewPassword ? 'Ẩn xác nhận mật khẩu' : 'Hiện xác nhận mật khẩu'}
                      className={`absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center text-base leading-none select-none transition ${
                        showConfirmNewPassword
                          ? 'bg-rose-100 ring-1 ring-rose-300'
                          : 'opacity-70 hover:opacity-100 hover:bg-slate-100'
                      }`}
                    >
                      👁
                    </button>
                  </div>
                )}

                {passwordError && (
                  <p className="text-[11px] font-semibold text-rose-600 leading-snug">
                    {passwordError}
                  </p>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="flex-1 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={savingProfile || !name.trim() || Boolean(passwordError)}
                  className="flex-1 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white text-xs font-bold inline-flex items-center justify-center gap-1"
                >
                  {savingProfile ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Check className="w-4 h-4" />
                  )}
                  <span>{savingProfile ? 'Đang lưu...' : 'Lưu hồ sơ'}</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-3">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Giới thiệu bản thân
                </p>
                <p className="text-xs sm:text-sm text-slate-800 whitespace-pre-line leading-relaxed">
                  {displayBio || 'Thành viên này chưa cập nhật phần giới thiệu bản thân.'}
                </p>
              </div>

              {displayGoal && (
                <div className="text-xs text-slate-700 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-rose-600 shrink-0" />
                  <span><strong>Mục tiêu:</strong> {displayGoal}</span>
                </div>
              )}

              <div className="space-y-1.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Lớp học đang tham gia ({joinedClasses.length})
                </p>
                {joinedClasses.length === 0 ? (
                  <p className="text-xs text-slate-400 italic">Chưa được gán vào lớp học nào.</p>
                ) : (
                  <div className="flex flex-wrap gap-1.5">
                    {joinedClasses.map((c) => {
                      const asTeacher = c.teacherIds.includes(targetUser.id);
                      return (
                        <span
                          key={c.id}
                          className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-800 border border-indigo-100"
                        >
                          {c.code} ({asTeacher ? 'Giáo viên' : 'Học viên'})
                        </span>
                      );
                    })}
                  </div>
                )}
              </div>

              {!isSelf && (
                <p className="text-[10px] text-slate-400 italic">
                  Thông tin Email / Số điện thoại cá nhân được bảo vệ và không cho phép sao chép.
                </p>
              )}

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                {isSelf ? (
                  <button
                    type="button"
                    onClick={onOpenPolicy}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:underline"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Đã đồng ý Chính sách ({targetUser.acceptedPolicyVersion})</span>
                  </button>
                ) : null}
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Giao diện xác nhận lại trước khi user thay đổi mật khẩu mới trong mục Hồ sơ */}
      {showPasswordChangeConfirm && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Xác nhận thay đổi mật khẩu mới"
          className="fixed inset-0 z-[70] bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-2xl border border-rose-200 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                  <KeyRound className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                    Xác nhận thay đổi mật khẩu mới
                  </h4>
                  <p className="text-xs text-slate-500">
                    @{targetUser.username}
                  </p>
                </div>
              </div>
              <button
                type="button"
                disabled={savingProfile}
                onClick={() => setShowPasswordChangeConfirm(false)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 border border-slate-200 rounded-xl p-3.5">
              Bạn có chắc chắn muốn thay đổi mật khẩu mới cho tài khoản{' '}
              <strong className="text-slate-900">{targetUser.name}</strong> không?
            </p>

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                disabled={savingProfile}
                onClick={() => setShowPasswordChangeConfirm(false)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                Hủy
              </button>
              <button
                type="button"
                disabled={savingProfile}
                onClick={executeSaveProfile}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 transition"
              >
                {savingProfile ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Check className="w-4 h-4" />
                )}
                <span>Xác nhận thay đổi</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
