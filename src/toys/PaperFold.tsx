import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { sfx } from '../utils/audio';

const MILESTONES = [
  { minM: 0.0001, label: 'Single Sheet of Paper', emoji: '📄' },
  { minM: 0.01, label: 'Thickness of a Smartphone', emoji: '📱' },
  { minM: 1.7, label: 'Average Human Height', emoji: '🧍' },
  { minM: 93, label: 'Statue of Liberty', emoji: '🗽' },
  { minM: 828, label: 'Burj Khalifa', emoji: '🏙️' },
  { minM: 8849, label: 'Mount Everest', emoji: '🏔️' },
  { minM: 100_000, label: 'Edge of Outer Space', emoji: '✨' },
  { minM: 408_000, label: 'International Space Station', emoji: '🚀' },
  { minM: 12_742_000, label: 'Diameter of Earth', emoji: '🌍' },
  { minM: 384_400_000, label: 'THE MOON! (384,400 km)', emoji: '🌕' },
];

const fmtHeight = (m: number) => {
  if (m < 0.01) return `${(m * 1000).toFixed(1)} mm`;
  if (m < 1) return `${(m * 100).toFixed(1)} cm`;
  if (m < 1000) return `${m.toFixed(1)} m`;
  return `${(m / 1000).toLocaleString(undefined, { maximumFractionDigits: 1 })} km`;
};

const PaperFold: React.FC = () => {
  const [folds, setFolds] = useState(0);
  const thicknessM = 0.0001 * Math.pow(2, folds);
  const milestone = [...MILESTONES].reverse().find((x) => thicknessM >= x.minM) || MILESTONES[0];

  const fold = () => {
    if (folds >= 42) return;
    setFolds((f) => f + 1);
    sfx.paper();
    if (folds + 1 === 42) sfx.keynote();
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-10 text-center">
      <h1 className="font-display text-4xl font-bold">Paper</h1>
      <p className="text-slate-600 text-sm mt-1">One 0.1mm sheet folded 42 times reaches the Moon.</p>

      <div className="mt-8 bg-amber-50 border-2 border-amber-300 rounded-3xl p-8 shadow-lg">
        <div className="text-7xl mb-3 animate-float-slow">{milestone.emoji}</div>
        <div className="font-mono text-5xl font-extrabold text-blue-950">{folds} folds</div>
        <div className="font-mono text-xl font-bold text-amber-800 mt-1">{fmtHeight(thicknessM)} tall</div>
        <div className="text-sm font-bold text-slate-700 mt-2">≈ {milestone.label}</div>

        {/* Visual stack preview */}
        <div className="mt-6 flex flex-col items-center justify-end h-28">
          {Array.from({ length: Math.min(18, Math.max(1, Math.ceil(folds / 2.2) + 1)) }).map((_, i) => (
            <div
              key={i}
              className="h-1.5 rounded-sm bg-white border border-blue-900/40 transition-all"
              style={{ width: `${Math.max(40, 220 - folds * 3.8)}px` }}
            />
          ))}
        </div>

        <div className="flex justify-center gap-3 mt-6">
          <button
            onClick={fold}
            disabled={folds >= 42}
            className="px-7 py-3.5 rounded-2xl bg-blue-900 hover:bg-blue-950 text-white font-bold text-sm shadow-md disabled:opacity-50"
          >
            {folds >= 42 ? 'Reached the Moon! 🌕' : 'Fold Paper (×2 Height)'}
          </button>
          <button
            onClick={() => { setFolds(0); sfx.click(); }}
            className="px-4 py-3.5 rounded-2xl bg-white border border-slate-300 font-bold text-sm"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaperFold;
