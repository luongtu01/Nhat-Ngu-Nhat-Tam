import React, { useState } from 'react';
import { Globe, Loader2, Copy, Check, EyeOff } from 'lucide-react';
import { getCachedTranslation, setCachedTranslation } from '../lib/storage';
import { copyTextSafely } from '../lib/deviceNotifications';

const LOCAL_GLOSSARY = [
  ['社会福祉士', 'Chuyên viên Công tác Xã hội (社会福祉士)'],
  ['介護福祉士', 'Nhân viên Chăm sóc Phúc lợi (介護福祉士)'],
  ['日常生活自立支援事業', 'Chương trình Hỗ trợ Tự lập Sinh hoạt Hàng ngày'],
  ['成年後見制度', 'Chế độ Giám hộ Người trưởng thành'],
  ['地域生活定着支援センター', 'Trung tâm Hỗ trợ Ổn định Đời sống Cộng đồng'],
  ['保護観察所', 'Cơ quan Quản chế (保護観察所)'],
  ['スクールソーシャルワーカー', 'Nhân viên Công tác Xã hội Trường học (SSW)'],
  ['介護保険制度', 'Chế độ Bảo hiểm Điều dưỡng'],
  ['脱健着患', 'Nguyên tắc cởi bên lành, mặc bên liệt'],
  ['ボディメカニクス', 'Cơ học cơ thể (Body Mechanics)'],
  ['褥瘡', 'Loét tỳ đè (褥瘡)'],
  ['レビー小体型認知症', 'Sa sút trí tuệ thể Lewy'],
  ['誤嚥性肺炎', 'Viêm phổi do sặc/hít nhầm'],
  ['経管栄養', 'Nuôi ăn qua ống thông'],
  ['喀痰吸引', 'Hút đờm'],
  ['敬語', 'Kính ngữ'],
  ['復習授業', 'Buổi học ôn tập']
];

const LANG_LABELS = {
  vi: 'Tiếng Việt',
  ja: '日本語',
  en: 'English',
  zh: '中文'
};

function buildOfflineFallback(text, targetLang) {
  const matched = LOCAL_GLOSSARY.filter(([ja]) => text.includes(ja));
  if (matched.length > 0 && targetLang === 'vi') {
    const terms = matched.map(([ja, vi]) => `• ${ja}: ${vi}`).join('\n');
    return `[Chế độ dịch cục bộ — hãy gắn GEMINI_API_KEY trên Vercel để dịch AI toàn văn]\nThuật ngữ chuyên ngành nhận diện được:\n${terms}`;
  }
  return `[Chế độ cục bộ → ${LANG_LABELS[targetLang] || targetLang}] Chưa cấu hình GEMINI_API_KEY trên Vercel nên chưa thể dịch tự động toàn văn. Sau khi thêm biến GEMINI_API_KEY trong Project Settings, hệ thống sẽ tự động dịch mượt mọi đoạn văn bản tại vị trí này.`;
}

export function TranslatableText({
  text,
  t,
  defaultTarget = 'vi',
  className = 'text-sm text-slate-800 leading-relaxed whitespace-pre-line',
  compact = false,
  hideTranslateControls = false
}) {
  const [targetLang, setTargetLang] = useState(defaultTarget);
  const [translated, setTranslated] = useState('');
  const [translatedLang, setTranslatedLang] = useState('');
  const [showBox, setShowBox] = useState(false);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleTranslate = async (langOverride) => {
    const desiredLang = langOverride || targetLang;
    setShowBox(true);

    if (translated && translatedLang === desiredLang) return;

    const cached = getCachedTranslation(text, desiredLang);
    if (cached) {
      setTranslated(cached);
      setTranslatedLang(desiredLang);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, targetLang: desiredLang })
      });
      const data = await res.json();
      if (data.translatedText) {
        setCachedTranslation(text, desiredLang, data.translatedText);
        setTranslated(data.translatedText);
        setTranslatedLang(desiredLang);
        setLoading(false);
        return;
      }
    } catch {
      // Dùng fallback bên dưới
    }

    setTranslated(buildOfflineFallback(text, desiredLang));
    setTranslatedLang(desiredLang);
    setLoading(false);
  };

  const handleCopy = async () => {
    if (!translated) return;
    const ok = await copyTextSafely(translated);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  if (hideTranslateControls) {
    return <div className={className}>{text}</div>;
  }

  return (
    <div className="space-y-1.5">
      {/* Văn bản ban đầu */}
      <div className={className}>{text}</div>

      {/* Mục "Dịch sang ngôn ngữ khác" */}
      <div className={`flex flex-wrap items-center gap-1.5 ${compact ? 'pt-0.5' : 'pt-1'}`}>
        <select
          value={targetLang}
          onChange={(e) => {
            const next = e.target.value;
            setTargetLang(next);
            if (showBox) handleTranslate(next);
          }}
          aria-label="Ngôn ngữ đích"
          className="text-[11px] bg-slate-100 border border-slate-200 rounded-md px-1.5 py-0.5 text-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        >
          <option value="vi">Tiếng Việt</option>
          <option value="ja">日本語</option>
          <option value="en">English</option>
          <option value="zh">中文</option>
        </select>

        <button
          type="button"
          onClick={() => handleTranslate(targetLang)}
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-600 hover:text-indigo-800 hover:underline transition"
        >
          <Globe className="w-3 h-3" />
          <span>{t?.translateBtn || 'Dịch sang ngôn ngữ khác'}</span>
        </button>

        {showBox && (
          <button
            type="button"
            onClick={() => setShowBox(false)}
            className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-slate-600 ml-1"
          >
            <EyeOff className="w-3 h-3" />
            <span>{t?.hideTranslation || 'Ẩn bản dịch'}</span>
          </button>
        )}
      </div>

      {/* Văn bản được dịch nằm ngay dưới văn bản ban đầu */}
      {showBox && (
        <div className="p-2.5 rounded-xl bg-indigo-50/75 border-l-4 border-indigo-500 text-xs sm:text-sm text-slate-700 space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wide text-indigo-700">
              {t?.translatedHeading || 'Văn bản được dịch'} ({LANG_LABELS[translatedLang || targetLang]})
            </span>
            {!loading && translated && (
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 text-[10px] font-medium text-indigo-600 hover:text-indigo-800"
              >
                {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Đã chép' : 'Sao chép'}</span>
              </button>
            )}
          </div>
          {loading ? (
            <div className="inline-flex items-center gap-1.5 text-xs text-slate-500 py-1">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-indigo-600" />
              <span>Đang dịch văn bản...</span>
            </div>
          ) : (
            <p className="whitespace-pre-line leading-relaxed text-slate-800">{translated}</p>
          )}
        </div>
      )}
    </div>
  );
}
