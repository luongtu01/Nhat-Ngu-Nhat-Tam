import React from 'react';
import { Sparkles, Send, BookmarkPlus } from 'lucide-react';
import { TranslatableText } from '../components/TranslatableText';

export function AiTutorTab({
  t,
  aiMode,
  setAiMode,
  aiInput,
  setAiInput,
  aiLoading,
  aiMessages,
  onSendAi,
  onSaveVocab
}) {
  return (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden flex flex-col h-[72vh] sm:h-[68vh]">
      <div className="p-3.5 bg-gradient-to-r from-rose-600 to-indigo-700 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 shrink-0" />
          <div>
            <h2 className="font-bold text-sm">Gia sư Ngọc Lâm</h2>
            <p className="text-[11px] text-rose-100">Đồng hành Kaiwa, Ngữ pháp, JLPT, 介護福祉士 & 社会福祉士</p>
          </div>
        </div>
        <div className="flex gap-1 bg-white/15 p-1 rounded-xl text-[11px] flex-wrap">
          {[
            { id: 'kaiwa', label: 'Kaiwa' },
            { id: 'grammar', label: 'Ngữ pháp' },
            { id: 'jlpt', label: 'JLPT' },
            { id: 'welfare_exam', label: 'Phúc lợi' }
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setAiMode(m.id)}
              className={`px-2 py-1 rounded-lg font-semibold transition ${
                aiMode === m.id ? 'bg-white text-rose-700' : 'text-white/90 hover:bg-white/10'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/70">
        {aiMessages.map((msg) => (
          <div key={msg.id} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
            <div
              className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-rose-600 text-white rounded-br-sm whitespace-pre-line'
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
              <div className="mt-1.5 bg-emerald-50 border border-emerald-200 rounded-xl p-2.5 max-w-[90%] flex items-center justify-between gap-3">
                <div className="text-xs">
                  <span className="font-bold text-emerald-900">{msg.vocabSuggestion.word}</span>
                  <span className="text-emerald-700 ml-1">({msg.vocabSuggestion.reading})</span>
                  <p className="text-emerald-800 text-[11px]">{msg.vocabSuggestion.meaning}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onSaveVocab(msg.vocabSuggestion)}
                  className="shrink-0 inline-flex items-center gap-1 bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-semibold px-2.5 py-1.5 rounded-lg"
                >
                  <BookmarkPlus className="w-3.5 h-3.5" />
                  <span>{t.saveVocab}</span>
                </button>
              </div>
            )}
          </div>
        ))}
        {aiLoading && (
          <div className="text-xs text-slate-500 italic">Gia sư Ngọc Lâm đang phân tích nội dung...</div>
        )}
      </div>

      <form onSubmit={onSendAi} className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
        <input
          type="text"
          value={aiInput}
          onChange={(e) => setAiInput(e.target.value)}
          placeholder={t.aiPlaceholder}
          className="flex-1 bg-slate-100 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
        />
        <button
          type="submit"
          disabled={aiLoading}
          className="p-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white disabled:opacity-50"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
