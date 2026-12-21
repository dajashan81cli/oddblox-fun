import React from 'react';
import { ExternalLink } from 'lucide-react';
import { AFFILIATE_CONFIG, buildAffiliateUrl } from '../config';

interface AffiliateLinkProps {
  query: string;
  label?: string;
  sublabel?: string;
  customUrl?: string;
}

export const AffiliateLink: React.FC<AffiliateLinkProps> = ({
  query,
  label = 'Check real Galaxy prices & cases →',
  sublabel,
  customUrl,
}) => {
  if (!AFFILIATE_CONFIG.enabled) return null;
  const href = customUrl || buildAffiliateUrl(query);

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 text-left">
      <a
        href={href}
        target="_blank"
        rel="sponsored noopener noreferrer"
        className="group flex items-center justify-between gap-2 text-xs font-bold text-blue-700 hover:text-blue-900 transition"
      >
        <span className="leading-snug">{label}</span>
        <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-70 group-hover:opacity-100 transition" />
      </a>
      {sublabel && <div className="text-[11px] text-slate-600 mt-0.5">{sublabel}</div>}
      <p className="text-[10px] leading-relaxed text-slate-400 mt-1.5 border-t border-slate-200/80 pt-1.5">
        {AFFILIATE_CONFIG.disclosure}
      </p>
    </div>
  );
};
