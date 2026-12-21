import React, { useState } from 'react';
import { Sparkles, RotateCcw } from 'lucide-react';
import { playTone, sfx } from '../utils/audio';

interface Star {
  x: number;
  y: number;
  r: number;
}

const ADJ = ['Silent', 'Golden', 'Wandering', 'Electric', 'Ancient', 'Velvet', 'Cosmic'];
const NOUN = ['Fox', 'Teapot', 'Galaxy', 'Compass', 'Owl', 'Accordion', 'Turtle', 'Lantern'];

function makeStars(): Star[] {
  return Array.from({ length: 58 }, () => ({
    x: 5 + Math.random() * 90,
    y: 7 + Math.random() * 86,
    r: 1.5 + Math.random() * 2.5,
  }));
}

const ConstellationDraw: React.FC = () => {
  const [stars, setStars] = useState<Star[]>(() => makeStars());
  const [chain, setChain] = useState<number[]>([]);
  const [title, setTitle] = useState('Click stars to weave a constellation');

  const clickStar = (idx: number) => {
    setChain((prev) => [...prev, idx]);
    playTone(360 + idx * 9, 0.14, 'triangle', 0.06);
  };

  const nameIt = () => {
    const n = `The ${ADJ[Math.floor(Math.random() * ADJ.length)]} ${NOUN[Math.floor(Math.random() * NOUN.length)]}`;
    setTitle(n);
    sfx.success();
  };

  const reset = () => {
    setChain([]);
    setStars(makeStars());
    setTitle('Click stars to weave a constellation');
    sfx.click();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 text-center">
      <h1 className="font-display text-3xl sm:text-4xl font-bold">Constellation Draw</h1>
      <p className="text-sm font-bold text-indigo-700 mt-1 mb-4">{title}</p>

      <div className="rounded-3xl overflow-hidden border-2 border-slate-900 bg-[radial-gradient(circle_at_50%_40%,#1e3a8a_0%,#020617_75%)] shadow-2xl">
        <svg viewBox="0 0 100 62" className="w-full h-auto block cursor-pointer">
          {chain.length > 1 && (
            <polyline
              points={chain.map((i) => `${stars[i].x},${stars[i].y * 0.62}`).join(' ')}
              fill="none"
              stroke="#93c5fd"
              strokeWidth="0.45"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
          {stars.map((s, i) => {
            const active = chain.includes(i);
            return (
              <g key={i} onClick={() => clickStar(i)}>
                <circle cx={s.x} cy={s.y * 0.62} r={active ? 1.8 : 1.1} fill="#fef08a" opacity={active ? 0.35 : 0.12} />
                <circle cx={s.x} cy={s.y * 0.62} r={active ? 0.85 : s.r * 0.22} fill={active ? '#fde047' : '#e2e8f0'} />
                <circle cx={s.x} cy={s.y * 0.62} r="2.2" fill="transparent" />
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex flex-wrap justify-center gap-3 mt-4">
        <button onClick={nameIt} disabled={chain.length < 2} className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold flex items-center gap-1.5 disabled:opacity-40">
          <Sparkles className="w-3.5 h-3.5" /> Mythologize Name
        </button>
        <button onClick={() => setChain([])} className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold">
          Clear Lines
        </button>
        <button onClick={reset} className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold flex items-center gap-1.5">
          <RotateCcw className="w-3.5 h-3.5" /> New Night Sky
        </button>
      </div>
    </div>
  );
};

export default ConstellationDraw;
