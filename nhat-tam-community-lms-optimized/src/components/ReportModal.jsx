import React, { useState } from 'react';
import {
  Flag, X, Send, CheckCircle2, AlertTriangle, Clock,
  Bug, ShieldAlert, Sparkles
} from 'lucide-react';
import { REPORT_CATEGORIES, REPORT_STATUS_META } from '../lib/constants';

function resolveInitialTab(defaultCategory) {
  if (
    defaultCategory === 'violation_report' ||
    defaultCategory === 'policy_violation' ||
    defaultCategory === 'privacy_violation'
  ) {
    return 'violation_report';
  }
  if (defaultCategory === 'app_feedback' || defaultCategory === 'other_bug') {
    return 'app_feedback';
  }
  return 'app_bug';
}

export function ReportModal({
  context,
  myReports,
  onSubmitReport,
  onClose
}) {
  const [activeTab, setActiveTab] = useState(() =>
    resolveInitialTab(context?.defaultCategory)
  ); // 'app_bug' | 'violation_report' | 'app_feedback' | 'history'
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description.trim()) return;

    const group =
      activeTab === 'violation_report' ? 'policy_privacy' : 'technical_content';

    onSubmitReport({
      group,
      category: activeTab,
      targetType: context?.targetType || 'general',
      targetId: context?.targetId || 'general',
      targetLabel: context?.targetLabel || 'Phản hồi chung trên hệ thống',
      description: description.trim()
    });
    setDescription('');
    setActiveTab('history');
  };

  const tabItems = [
    { id: 'app_bug', label: 'Báo lỗi', icon: Bug },
    { id: 'violation_report', label: 'Báo cáo vi phạm', icon: ShieldAlert },
    { id: 'app_feedback', label: 'Góp ý cải tiến app', icon: Sparkles },
    { id: 'history', label: `Lịch sử (${myReports.length})`, icon: Clock }
  ];

  const placeholderByTab = {
    app_bug:
      'Mô tả chi tiết lỗi bạn gặp phải (ví dụ: lỗi phông chữ, sai chính tả, sai đáp án, lỗi file PDF hoặc lỗi hiển thị)...',
    violation_report:
      'Mô tả chi tiết hành vi vi phạm (ví dụ: hành vi lừa đảo, mạo danh thu phí, chia sẻ tài liệu trái phép hoặc xâm phạm quyền riêng tư)...',
    app_feedback:
      'Nhập ý tưởng hoặc góp ý chi tiết giúp đội ngũ Nhật Ngữ Nhất Tâm cải tiến ứng dụng tốt hơn...'
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="px-4 py-3.5 bg-slate-900 text-white flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Flag className="w-4 h-4 text-rose-400" />
            <h3 className="font-bold text-sm">Báo Lỗi & Phản Hồi Vi Phạm</h3>
          </div>
          <button onClick={onClose} className="p-1 text-slate-300 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tách riêng Báo lỗi / Báo cáo vi phạm / Góp ý cải tiến app / Lịch sử */}
        <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-slate-200 bg-slate-50 text-[11px] font-bold">
          {tabItems.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`py-2.5 px-2 border-b-2 flex items-center justify-center gap-1 transition ${
                  active
                    ? tab.id === 'violation_report'
                      ? 'border-rose-600 text-rose-700 bg-white'
                      : 'border-indigo-600 text-indigo-700 bg-white'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {activeTab !== 'history' ? (
          <form onSubmit={handleSubmit} className="p-4 sm:p-5 space-y-4 overflow-y-auto">
            {context?.targetLabel && (
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                <span className="text-slate-500">Mục liên quan: </span>
                <strong className="text-slate-900">{context.targetLabel}</strong>
              </div>
            )}

            {activeTab === 'violation_report' && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-900 flex items-start gap-2 leading-relaxed">
                <AlertTriangle className="w-4 h-4 shrink-0 text-rose-600 mt-0.5" />
                <span>
                  Mọi hoạt động trên Nhật Ngữ Nhất Tâm đều <strong>hoàn toàn miễn phí</strong>. Báo cáo hành vi lừa đảo, thu phí, vi phạm chính sách hoặc xâm phạm quyền riêng tư sẽ được gửi thẳng bảo mật tới <strong>Admin</strong> để xử lý ngay.
                </span>
              </div>
            )}

            {/* Chỉ giữ lại duy nhất ô Mô tả chi tiết */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-800">
                Mô tả chi tiết *
              </label>
              <textarea
                rows={5}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={placeholderByTab[activeTab]}
                className="w-full rounded-xl border border-slate-300 p-3 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
            </div>

            <button
              type="submit"
              className={`w-full py-2.5 px-4 rounded-xl text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition ${
                activeTab === 'violation_report'
                  ? 'bg-rose-600 hover:bg-rose-700'
                  : 'bg-indigo-600 hover:bg-indigo-700'
              }`}
            >
              <Send className="w-4 h-4" />
              <span>
                {activeTab === 'app_bug'
                  ? 'Gửi báo lỗi'
                  : activeTab === 'violation_report'
                    ? 'Gửi báo cáo vi phạm cho Admin'
                    : 'Gửi góp ý cải tiến app'}
              </span>
            </button>
          </form>
        ) : (
          <div className="p-4 space-y-3 overflow-y-auto">
            {myReports.length === 0 ? (
              <div className="text-center py-8 text-xs text-slate-500">
                Bạn chưa gửi báo cáo hoặc góp ý nào.
              </div>
            ) : (
              myReports.map((rep) => {
                const catObj = REPORT_CATEGORIES.find((c) => c.id === rep.category);
                const statusObj = REPORT_STATUS_META[rep.status] || REPORT_STATUS_META.pending;
                return (
                  <div key={rep.id} className="p-3 rounded-xl border border-slate-200 bg-slate-50/70 space-y-1.5 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-slate-900">{catObj?.label || rep.category}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${statusObj.className}`}>
                        {statusObj.label}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500">Mục: {rep.targetLabel}</p>
                    <p className="text-slate-700 whitespace-pre-line">{rep.description}</p>
                    {rep.adminNote && (
                      <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-[11px] flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5 text-emerald-600" />
                        <span><strong>Phản hồi Admin:</strong> {rep.adminNote}</span>
                      </div>
                    )}
                    <div className="text-[10px] text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{new Date(rep.createdAt).toLocaleString('vi-VN')}</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
    </div>
  );
}
