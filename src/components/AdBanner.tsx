import React, { useEffect } from 'react';
import { ADS_CONFIG } from '../config';

function isLocalHost(): boolean {
  if (typeof window === 'undefined') return true;
  const h = window.location.hostname;
  return h === 'localhost' || h === '127.0.0.1' || h === '::1';
}

export const AdBanner: React.FC = () => {
  const local = isLocalHost();

  useEffect(() => {
    if (!ADS_CONFIG.enabled || local) return;
    if (document.querySelector(`script[src="${ADS_CONFIG.scriptSrc}"]`)) return;

    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('fetchpriority', 'high');
    script.setAttribute('data-cfasync', 'false');
    script.src = ADS_CONFIG.scriptSrc;
    document.body.appendChild(script);
  }, [local]);

  if (!ADS_CONFIG.enabled) return null;

  return (
    <aside
      aria-label="Advertisement"
      className="w-full max-w-6xl mx-auto px-4 pt-6 pb-10"
    >
      <div className="border border-slate-200 bg-white rounded-3xl p-4 shadow-xs text-center overflow-hidden">
        <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-3">
          Advertisement
        </div>
        {local ? (
          <div className="py-5 px-4 rounded-2xl bg-slate-50 border border-dashed border-slate-200 text-xs text-slate-500 font-medium">
            Adsterra Native Banner slot ready (script pauses on localhost to avoid invalid impressions).
          </div>
        ) : (
          <div id={ADS_CONFIG.containerId} className="min-h-[90px] flex justify-center items-center" />
        )}
      </div>
    </aside>
  );
};
