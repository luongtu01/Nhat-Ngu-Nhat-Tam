import React, { useState } from 'react';
import { ShieldCheck, Lock, AlertTriangle, X } from 'lucide-react';
import { LATEST_POLICY_VERSION } from '../lib/constants';

export function PolicyConsentModal({
  t,
  mandatory = true,
  userName,
  onAccept,
  onClose,
  onLogout
}) {
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [agreePrivacy, setAgreePrivacy] = useState(false);
  const p = t.policy;

  const canContinue = agreeTerms && agreePrivacy;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
    >
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90dvh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-4 bg-gradient-to-r from-rose-600 to-indigo-700 text-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-6 h-6 shrink-0" />
            <div>
              <h2 className="font-bold text-sm sm:text-base">{p.title}</h2>
              <p className="text-[11px] text-rose-100">
                {p.subtitle} {LATEST_POLICY_VERSION}
              </p>
            </div>
          </div>
          {!mandatory && onClose && (
            <button onClick={onClose} className="p-1 rounded-lg hover:bg-white/15">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
          {mandatory && (
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 flex items-start gap-2.5 text-xs">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
              <span>
                {p.introPrefix} <strong>{userName}</strong>, {p.introBody} <strong>{LATEST_POLICY_VERSION}</strong>.
              </span>
            </div>
          )}

          <section className="space-y-1.5">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-rose-600" />
              {p.section1Title}
            </h3>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
              <li><strong>{p.s1Item1Title}</strong> {p.s1Item1Body}</li>
              <li><strong>{p.s1Item2Title}</strong> {p.s1Item2Body}</li>
              <li><strong>{p.s1Item3Title}</strong> {p.s1Item3Body}</li>
            </ul>
          </section>

          <section className="space-y-1.5">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-indigo-600" />
              {p.section2Title}
            </h3>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
              <li><strong>{p.s2Item1Title}</strong> {p.s2Item1Body}</li>
              <li><strong>{p.s2Item2Title}</strong> {p.s2Item2Body}</li>
              <li><strong>{p.s2Item3Title}</strong> {p.s2Item3Body}</li>
            </ul>
          </section>
        </div>

        <div className="p-4 sm:p-5 pb-safe bg-slate-50 border-t border-slate-200 space-y-3">
          {mandatory ? (
            <>
              <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-800">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 text-rose-600 focus:ring-rose-500"
                />
                <span>{p.agree1}</span>
              </label>

              <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-800">
                <input
                  type="checkbox"
                  checked={agreePrivacy}
                  onChange={(e) => setAgreePrivacy(e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 text-rose-600 focus:ring-rose-500"
                />
                <span>{p.agree2}</span>
              </label>

              <div className="flex items-center justify-between gap-2 pt-1">
                {onLogout && (
                  <button
                    type="button"
                    onClick={onLogout}
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs font-semibold"
                  >
                    {t.menu.logoutBtn}
                  </button>
                )}
                <button
                  type="button"
                  disabled={!canContinue}
                  onClick={onAccept}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-bold transition"
                >
                  {p.acceptBtn}
                </button>
              </div>
            </>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold"
            >
              {t.common.close}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
