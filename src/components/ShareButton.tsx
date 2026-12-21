import React, { useState } from 'react';
import { Share2, Check } from 'lucide-react';
import { sfx } from '../utils/audio';

interface ShareButtonProps {
  text: string;
  label?: string;
  className?: string;
}

export const ShareButton: React.FC<ShareButtonProps> = ({
  text,
  label = 'Share Result',
  className = '',
}) => {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = window.location.href;
    const payload = `${text}\n${url}`;
    sfx.pop();

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: document.title, text, url });
        return;
      } catch {
        // User cancelled or share unsupported; fall back to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(payload);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Copy and share your result:', payload);
    }
  };

  return (
    <button
      onClick={share}
      className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl font-bold text-xs transition ${
        className || 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm'
      }`}
    >
      {copied ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
      {copied ? 'Copied!' : label}
    </button>
  );
};
