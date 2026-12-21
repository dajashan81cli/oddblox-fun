import React, { useState } from 'react';

const SPACE_ITEMS = [
  { name: 'Astronaut', sizeM: 1.8, label: '1.8 m', color: '#e2e8f0', desc: 'About one cozy refrigerator tall.' },
  { name: 'International Space Station', sizeM: 109, label: '109 m', color: '#94a3b8', desc: 'Spans an entire football field.' },
  { name: 'Halley’s Comet', sizeM: 11000, label: '11 km', color: '#bae6fd', desc: 'Visits Earth every 75 years.' },
  { name: 'Phobos (Mars Moon)', sizeM: 22500, label: '22.5 km', color: '#a8a29e', desc: 'Potato-shaped tiny moon.' },
  { name: 'Moon', sizeM: 3.47e6, label: '3,474 km', color: '#cbd5e1', desc: 'Light crosses it in 0.01 seconds.' },
  { name: 'Earth', sizeM: 1.27e7, label: '12,742 km', color: '#3b82f6', desc: 'Our pale blue dot.' },
  { name: 'Neptune', sizeM: 4.92e7, label: '49,244 km', color: '#2563eb', desc: 'Supersonic 2,100 km/h winds.' },
  { name: 'Saturn (incl. rings)', sizeM: 2.82e8, label: '282,000 km', color: '#fde68a', desc: 'Rings are mostly ice chunks.' },
  { name: 'Jupiter', sizeM: 1.4e8, label: '139,820 km', color: '#f59e0b', desc: 'Fits 1,300 Earths inside.' },
  { name: 'The Sun', sizeM: 1.39e9, label: '1.39M km', color: '#facc15', desc: 'Contains 99.86% of solar system mass.' },
  { name: 'Betelgeuse', sizeM: 1.23e12, label: '1.23B km', color: '#ef4444', desc: 'Would swallow Mars if placed at our Sun.' },
  { name: 'TON 618 Black Hole', sizeM: 3.9e14, label: '390B km', color: '#a855f7', desc: 'Event horizon dwarfs whole solar systems.' },
  { name: 'Oort Cloud', sizeM: 1.5e16, label: '1.6 light-yrs', color: '#38bdf8', desc: 'Icy shell cradling our solar system.' },
  { name: 'Milky Way Galaxy', sizeM: 1.0e21, label: '105,700 ly', color: '#c4b5fd', desc: 'Home to 100–400 billion stars.' },
  { name: 'Observable Universe', sizeM: 8.8e26, label: '93B ly', color: '#f472b6', desc: 'Everything light has had time to reach us from.' },
];

const SizeOfSpace: React.FC = () => {
  const [idx, setIdx] = useState(5);
  const cur = SPACE_ITEMS[idx];
  const prev = SPACE_ITEMS[Math.max(0, idx - 1)];
  const ratio = cur.sizeM / prev.sizeM;

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[radial-gradient(circle_at_50%_30%,#1e1b4b_0%,#030712_70%)] text-white flex flex-col justify-between p-6">
      <div className="text-center">
        <h1 className="font-display text-3xl sm:text-4xl font-bold">The Size of Space</h1>
        <p className="text-indigo-200/80 text-sm mt-1">Slide across 26 orders of magnitude — from astronaut to observable universe.</p>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center my-8">
        <div className="flex items-end justify-center gap-12 flex-wrap">
          {idx > 0 && (
            <div className="flex flex-col items-center opacity-80">
              <div
                className="rounded-full transition-all duration-300 shadow-lg"
                style={{
                  width: `${Math.max(10, Math.min(180, 220 / Math.max(1.2, Math.log10(ratio + 1) * 2.2)))}px`,
                  height: `${Math.max(10, Math.min(180, 220 / Math.max(1.2, Math.log10(ratio + 1) * 2.2)))}px`,
                  backgroundColor: prev.color,
                }}
              />
              <div className="text-xs font-bold mt-2">{prev.name}</div>
              <div className="font-mono text-[10px] text-indigo-300">{prev.label}</div>
            </div>
          )}

          <div className="flex flex-col items-center">
            <div
              className="w-56 h-56 sm:w-64 sm:h-64 rounded-full transition-all duration-300 flex items-center justify-center shadow-[0_0_80px_rgba(255,255,255,0.18)]"
              style={{
                background: `radial-gradient(circle at 30% 30%, #fff, ${cur.color} 45%, #000 100%)`,
              }}
            />
            <h2 className="font-display text-3xl font-bold mt-4">{cur.name}</h2>
            <div className="font-mono text-amber-300 font-bold text-lg">{cur.label}</div>
            <p className="text-sm text-indigo-100/80 max-w-md text-center mt-1">{cur.desc}</p>
            {idx > 0 && (
              <div className="mt-2 px-3 py-1 rounded-full bg-white/10 text-[11px] font-mono">
                {ratio >= 1e6 ? `${ratio.toExponential(1)}×` : `${ratio.toLocaleString(undefined, { maximumFractionDigits: 1 })}×`} wider than {prev.name}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-3xl w-full mx-auto bg-white/5 border border-white/15 rounded-2xl p-4">
        <input
          type="range"
          min={0}
          max={SPACE_ITEMS.length - 1}
          value={idx}
          onChange={(e) => setIdx(Number(e.target.value))}
          className="w-full accent-indigo-400"
        />
        <div className="flex justify-between text-[11px] font-mono text-indigo-200 mt-1">
          <span>Astronaut (1.8m)</span>
          <span>{idx + 1} / {SPACE_ITEMS.length}</span>
          <span>Observable Universe</span>
        </div>
      </div>
    </div>
  );
};

export default SizeOfSpace;
