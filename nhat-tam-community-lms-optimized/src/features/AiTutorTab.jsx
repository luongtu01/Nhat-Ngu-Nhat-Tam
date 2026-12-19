import React from 'react';
import { BookOpen, Search, BookmarkPlus, Sparkles } from 'lucide-react';
import { TranslatableText } from '../components/TranslatableText';
import { RubyText, RubyToggleControl, useRubyEnabled } from '../components/RubyText';

const SAMPLE_VOCAB = ['思いやり', '把握する', '権利擁護', '誤嚥性肺炎', '褥瘡'];
const SAMPLE_GRAMMAR = ['〜おかげで', '〜せいで', '〜ておく', '〜に違いない', '〜にあたって'];

export function AiTutorTab({
  t,
  aiMode,
  setAiMode,
  aiInput,
  setAiInput,
  aiLoading,
  aiMessages,
  onSendAi,
  onQuickLookup,
  onSaveVocab
}) {
  const mode = aiMode === 'grammar' ? 'grammar' : 'vocab';
  const [showRuby, setShowRuby] = useRubyEnabled(true);
  const samples = mode === 'grammar' ? SAMPLE_GRAMMAR : SAMPLE_VOCAB;

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden flex flex-col h-[72dvh] sm:h-[68dvh]">
      {/* Header Gia sư Ngọc Lâm — Từ điển Từ vựng & Ngữ pháp tiếng Nhật */}
      <div className="p-3.5 bg-gradient-to-r from-slate-900 via-indigo-950 to-rose-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5 text-amber-300" />
          </div>
          <div>
            <h2 className="font-bold text-sm flex items-center gap-1.5">
              <span>Gia sư Ngọc Lâm</span>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/15 text-amber-200">
                {t.ai.dictBadge}
              </span>
            </h2>
            <p className="text-[11px] text-slate-200">
              {t.ai.subtitle}
            </p>
          </div>
        </div>

        {/* Chỉ 2 chế độ chuẩn từ điển: Từ vựng & Ngữ pháp */}
        <div className="flex flex-wrap items-center gap-1.5 self-start sm:self-center">
        <RubyToggleControl enabled={showRuby} onChange={setShowRuby} variant="dark" />
        <div className="flex gap-1 bg-white/15 p-1 rounded-xl text-xs">
          <button
            type="button"
            onClick={() => setAiMode('vocab')}
            className={`px-3 py-1 rounded-lg font-bold transition ${
              mode === 'vocab' ? 'bg-white text-slate-900' : 'text-white/90 hover:bg-white/10'
            }`}
          >
            Từ vựng
          </button>
          <button
            type="button"
            onClick={() => setAiMode('grammar')}
            className={`px-3 py-1 rounded-lg font-bold transition ${
              mode === 'grammar' ? 'bg-white text-slate-900' : 'text-white/90 hover:bg-white/10'
            }`}
          >
            Ngữ pháp
          </button>
        </div>
        </div>
      </div>

      {/* Gợi ý tra nhanh */}
      <div className="px-3.5 py-2 bg-slate-50 border-b border-slate-200 flex items-center gap-1.5 overflow-x-auto">
        <span className="text-[11px] font-semibold text-slate-500 shrink-0">{t.ai.quickLookup}</span>
        {samples.map((term) => (
          <button
            key={term}
            type="button"
            onClick={() => onQuickLookup(term, mode)}
            className="shrink-0 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-rose-400 hover:text-rose-700 transition"
          >
            <RubyText text={term} level="N3" enabled={showRuby} />
          </button>
        ))}
      </div>

      {/* Khu vực kết quả tra cứu từ điển */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/70">
        {aiMessages.map((msg) => (
          <div key={msg.id} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
            <div
              className={`max-w-[92%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-slate-900 text-white rounded-br-sm whitespace-pre-line font-semibold'
                  : 'bg-white border border-slate-200 text-slate-800 rounded-bl-sm shadow-xs'
              }`}
            >
              {msg.sender === 'ai' ? (
                <TranslatableText
                  text={msg.text}
                  t={t}
                  defaultTarget="vi"
                  compact
                  className="text-xs sm:text-sm text-slate-800 whitespace-pre-line leading-relaxed"
                />
              ) : (
                msg.text
              )}
            </div>

            {msg.vocabSuggestion && (
              <div className="mt-1.5 bg-emerald-50 border border-emerald-200 rounded-xl p-2.5 max-w-[92%] flex items-center justify-between gap-3">
                <div className="text-xs min-w-0">
                  <span className="font-bold text-emerald-900 leading-[1.9]"><RubyText text={msg.vocabSuggestion.word} level="N3" enabled={showRuby} /></span>
                  {msg.vocabSuggestion.reading && (
                    <span className="text-emerald-700 ml-1">({msg.vocabSuggestion.reading})</span>
                  )}
                  <p className="text-emerald-800 text-[11px] truncate">{msg.vocabSuggestion.meaning}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onSaveVocab(msg.vocabSuggestion)}
                  className="shrink-0 inline-flex items-center gap-1 bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-semibold px-2.5 py-1.5 rounded-lg"
                >
                  <BookmarkPlus className="w-3.5 h-3.5" />
                  <span>{t.ai.saveVocab}</span>
                </button>
              </div>
            )}
          </div>
        ))}
        {aiLoading && (
          <div className="inline-flex items-center gap-1.5 text-xs text-slate-500 italic">
            <Sparkles className="w-3.5 h-3.5 text-rose-500 animate-pulse" />
            <span>{t.ai.thinking}</span>
          </div>
        )}
      </div>

      {/* Ô nhập từ vựng / cấu trúc ngữ pháp cần tra */}
      <form onSubmit={onSendAi} className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
        <input
          type="text"
          value={aiInput}
          onChange={(e) => setAiInput(e.target.value)}
          placeholder={
            mode === 'grammar'
              ? t.ai.grammarPlaceholder
              : t.ai.vocabPlaceholder
          }
          className="flex-1 bg-slate-100 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
        />
        <button
          type="submit"
          disabled={aiLoading}
          className="px-3.5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-50"
        >
          <Search className="w-4 h-4" />
          <span className="hidden sm:inline">Tra cứu</span>
        </button>
      </form>
    </div>
  );
}
