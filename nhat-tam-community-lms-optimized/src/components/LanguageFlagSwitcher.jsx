import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

function FlagIcon({ code, className = 'w-5 h-3.5 rounded-[2px] shadow-xs border border-slate-200/80 shrink-0' }) {
  if (code === 'vi') {
    return (
      <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
        <rect width="30" height="20" fill="#DA251D" />
        <polygon
          fill="#FFCD00"
          points="15,4.2 16.45,8.65 21.15,8.65 17.35,11.4 18.8,15.85 15,13.1 11.2,15.85 12.65,11.4 8.85,8.65 13.55,8.65"
        />
      </svg>
    );
  }
  if (code === 'jp') {
    return (
      <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
        <rect width="30" height="20" fill="#FFFFFF" />
        <circle cx="15" cy="10" r="5.5" fill="#BC002D" />
      </svg>
    );
  }
  if (code === 'en') {
    return (
      <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
        <rect width="30" height="20" fill="#012169" />
        <path d="M0,0 L30,20 M30,0 L0,20" stroke="#FFFFFF" strokeWidth="4" />
        <path d="M0,0 L30,20 M30,0 L0,20" stroke="#C8102E" strokeWidth="2" />
        <path d="M15,0 V20 M0,10 H30" stroke="#FFFFFF" strokeWidth="6" />
        <path d="M15,0 V20 M0,10 H30" stroke="#C8102E" strokeWidth="3.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
      <rect width="30" height="20" fill="#DE2910" />
      <polygon
        fill="#FFDE00"
        points="6,3.2 6.85,5.8 9.6,5.8 7.38,7.4 8.22,10 6,8.4 3.78,10 4.62,7.4 2.4,5.8 5.15,5.8"
      />
      <circle cx="11.5" cy="3.5" r="0.9" fill="#FFDE00" />
      <circle cx="13" cy="5.5" r="0.9" fill="#FFDE00" />
      <circle cx="13" cy="8.2" r="0.9" fill="#FFDE00" />
      <circle cx="11.5" cy="10.2" r="0.9" fill="#FFDE00" />
    </svg>
  );
}

const FLAG_OPTIONS = [
  { code: 'vi', label: 'Tiếng Việt' },
  { code: 'jp', label: '日本語' },
  { code: 'en', label: 'English' },
  { code: 'zh', label: '中文' }
];

export function LanguageFlagSwitcher({ lang, onChange }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [open]);

  const current = FLAG_OPTIONS.find((item) => item.code === lang) || FLAG_OPTIONS[0];

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={current.label}
        title={current.label}
        className="w-full flex items-center justify-center gap-1.5 px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200/80 border border-slate-200/80 transition"
      >
        <FlagIcon code={current.code} />
        <ChevronDown className="w-3 h-3 text-slate-500" />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-1.5 bg-white rounded-xl shadow-xl border border-slate-200 p-1.5 flex flex-col gap-1 z-50 min-w-[60px]"
        >
          {FLAG_OPTIONS.map((opt) => {
            const active = opt.code === lang;
            return (
              <button
                key={opt.code}
                type="button"
                role="menuitem"
                aria-label={opt.label}
                title={opt.label}
                onClick={() => {
                  onChange(opt.code);
                  setOpen(false);
                }}
                className={`flex items-center justify-center p-1.5 rounded-lg transition ${
                  active
                    ? 'bg-rose-50 ring-2 ring-rose-500'
                    : 'hover:bg-slate-100'
                }`}
              >
                <FlagIcon code={opt.code} className="w-7 h-5 rounded-[3px] shadow-xs border border-slate-200" />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
