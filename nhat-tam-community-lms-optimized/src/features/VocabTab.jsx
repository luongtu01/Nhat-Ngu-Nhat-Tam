import React, { useState } from 'react';
import { Trash2, Plus, Search } from 'lucide-react';
import { TranslatableText } from '../components/TranslatableText';

export function VocabTab({ t, vocabList, onAddVocab, onDeleteVocab }) {
  const [query, setQuery] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [word, setWord] = useState('');
  const [reading, setReading] = useState('');
  const [meaning, setMeaning] = useState('');
  const [level, setLevel] = useState('N3');
  const [example, setExample] = useState('');

  const filtered = vocabList.filter((v) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      v.word.toLowerCase().includes(q) ||
      v.reading.toLowerCase().includes(q) ||
      v.meaning.toLowerCase().includes(q) ||
      v.level.toLowerCase().includes(q)
    );
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!word.trim() || !meaning.trim()) return;
    onAddVocab({
      word: word.trim(),
      reading: reading.trim(),
      meaning: meaning.trim(),
      level,
      example: example.trim()
    });
    setWord('');
    setReading('');
    setMeaning('');
    setExample('');
    setShowAdd(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-bold text-slate-900 text-base sm:text-lg">
          Kho Từ Vựng Cá Nhân ({vocabList.length} từ)
        </h2>
        <button
          type="button"
          onClick={() => setShowAdd((v) => !v)}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Thêm từ mới</span>
        </button>
      </div>

      {showAdd && (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <input
            type="text"
            required
            value={word}
            onChange={(e) => setWord(e.target.value)}
            placeholder="Từ vựng / Kanji *"
            className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
          />
          <input
            type="text"
            value={reading}
            onChange={(e) => setReading(e.target.value)}
            placeholder="Cách đọc (Hiragana)"
            className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
          />
          <input
            type="text"
            required
            value={meaning}
            onChange={(e) => setMeaning(e.target.value)}
            placeholder="Nghĩa tiếng Việt *"
            className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
          />
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
          >
            <option value="N5">N5</option>
            <option value="N4">N4</option>
            <option value="N3">N3</option>
            <option value="N2">N2</option>
            <option value="N1">N1</option>
            <option value="福祉">社会福祉士</option>
            <option value="介護">介護福祉士</option>
          </select>
          <input
            type="text"
            value={example}
            onChange={(e) => setExample(e.target.value)}
            placeholder="Câu ví dụ tiếng Nhật (tùy chọn)"
            className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-300 text-xs"
          />
          <button
            type="submit"
            className="sm:col-span-2 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold"
          >
            Lưu vào sổ tay từ vựng
          </button>
        </form>
      )}

      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Tìm từ vựng theo Kanji, Hiragana, nghĩa hoặc cấp độ (N3, 福祉, 介護)..."
          className="w-full pl-9 pr-3 py-2 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {filtered.map((v) => (
          <div key={v.id} className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-rose-50 text-rose-700">
                  {v.level}
                </span>
                <h3 className="font-bold text-lg text-slate-900 mt-1">{v.word}</h3>
                <p className="text-xs text-indigo-600 font-medium">{v.reading}</p>
              </div>
              <button
                type="button"
                onClick={() => onDeleteVocab(v.id)}
                className="text-slate-400 hover:text-rose-600 p-1"
                title="Xóa từ"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs sm:text-sm font-medium text-slate-800">{v.meaning}</p>
            {v.example && (
              <div className="pt-2 border-t border-slate-100">
                <TranslatableText
                  text={v.example}
                  t={t}
                  defaultTarget="vi"
                  compact
                  className="text-xs text-slate-600 italic"
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
