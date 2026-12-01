import React, { useState } from 'react';
import { ShieldCheck, Lock, AlertTriangle, X } from 'lucide-react';
import { LATEST_POLICY_VERSION } from '../lib/constants';

export function PolicyConsentModal({
  mandatory = true,
  userName,
  onAccept,
  onClose,
  onLogout
}) {
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [agreePrivacy, setAgreePrivacy] = useState(false);

  const canContinue = agreeTerms && agreePrivacy;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 bg-gradient-to-r from-rose-600 to-indigo-700 text-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-6 h-6 shrink-0" />
            <div>
              <h2 className="font-bold text-sm sm:text-base">
                Chính Sách Sử Dụng & Quyền Riêng Tư Bắt Buộc
              </h2>
              <p className="text-[11px] text-rose-100">
                Cộng đồng Học tập Thiện nguyện Nhật Ngữ Nhất Tâm • Phiên bản {LATEST_POLICY_VERSION}
              </p>
            </div>
          </div>
          {!mandatory && onClose && (
            <button onClick={onClose} className="p-1 rounded-lg hover:bg-white/15">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Nội dung chính sách */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
          {mandatory && (
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 flex items-start gap-2.5 text-xs">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
              <span>
                Chào <strong>{userName}</strong>, để tiếp tục sử dụng hệ thống, tất cả thành viên (Học viên, Giáo viên và Admin) bắt buộc phải đọc và xác nhận tuân thủ Chính sách phiên bản <strong>{LATEST_POLICY_VERSION}</strong>.
              </span>
            </div>
          )}

          <section className="space-y-1.5">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-rose-600" />
              1. Chính sách Sử dụng & Bảo vệ Bản quyền Học liệu
            </h3>
            <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
              <li>
                <strong>Không chia sẻ tài liệu & link lớp học:</strong> Toàn bộ giáo án, file PDF, slide giảng dạy và đường link phòng học Microsoft Teams thuộc quyền quản lý nội bộ của Nhóm Thiện Nguyện Nhật Ngữ Nhất Tâm. Nghiêm cấm sao chép, chụp màn hình gỡ watermark, buôn bán hoặc phát tán ra ngoài cộng đồng.
              </li>
              <li>
                <strong>Văn hóa ứng xử thiện nguyện:</strong> Tôn trọng giáo viên, học viên và ban điều phối. Nghiêm cấm spam, quảng cáo trái phép, ngôn từ xúc phạm, kỳ thị hoặc gây chia rẽ.
              </li>
              <li>
                <strong>Trách nhiệm tài khoản:</strong> Mỗi người dùng chịu trách nhiệm về mọi hoạt động phát sinh từ tài khoản của mình và tuân thủ đúng vai trò phân quyền được cấp.
              </li>
            </ul>
          </section>

          <section className="space-y-1.5">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-indigo-600" />
              2. Chính sách Bảo mật & Quyền riêng tư Người dùng
            </h3>
            <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
              <li>
                <strong>Tôn trọng đời tư thành viên:</strong> Nghiêm cấm thu thập, đăng tải công khai email, số điện thoại, địa chỉ, hình ảnh hoặc thông tin nhạy cảm của thành viên khác khi chưa có sự đồng ý rõ ràng.
              </li>
              <li>
                <strong>Phạm vi sử dụng dữ liệu:</strong> Thông tin tài khoản (Họ tên, Email, Giới thiệu bản thân, lớp tham gia) chỉ dùng để vận hành lớp học, gắn watermark chống sao chép giáo án và hỗ trợ luyện thi. Không bán hay chia sẻ dữ liệu cho bên thứ ba.
              </li>
              <li>
                <strong>Xử lý vi phạm & Quyền phản hồi:</strong> Mọi hành vi vi phạm chính sách hoặc xâm phạm quyền riêng tư có thể bị báo cáo trực tiếp qua mục <em>Báo lỗi / Vi phạm</em>. Ban quản trị có quyền thu hồi quyền truy cập lớp học hoặc khóa tài khoản vi phạm.
              </li>
            </ul>
          </section>
        </div>

        {/* Footer xác nhận */}
        <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 space-y-3">
          {mandatory ? (
            <>
              <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-800">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 text-rose-600 focus:ring-rose-500"
                />
                <span>
                  Tôi đã đọc và cam kết tuân thủ <strong>Điều khoản sử dụng & Bảo vệ bản quyền giáo án / link phòng học Microsoft Teams</strong>.
                </span>
              </label>

              <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-800">
                <input
                  type="checkbox"
                  checked={agreePrivacy}
                  onChange={(e) => setAgreePrivacy(e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 text-rose-600 focus:ring-rose-500"
                />
                <span>
                  Tôi đồng ý với <strong>Chính sách quyền riêng tư</strong> và cam kết không xâm phạm thông tin cá nhân của thành viên khác.
                </span>
              </label>

              <div className="flex items-center justify-between gap-2 pt-1">
                {onLogout && (
                  <button
                    type="button"
                    onClick={onLogout}
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs font-semibold"
                  >
                    Đăng xuất
                  </button>
                )}
                <button
                  type="button"
                  disabled={!canContinue}
                  onClick={onAccept}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-bold transition"
                >
                  Tôi cam kết tuân thủ & Tiếp tục
                </button>
              </div>
            </>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold"
            >
              Đóng
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
