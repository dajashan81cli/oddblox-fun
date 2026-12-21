import React, { useState } from 'react';

const EVENTS = [
  { when: 'Tomorrow', exp: '1 day', title: 'Earth spins once more', emoji: '🌅', temp: '2.73 K cosmic', desc: 'Over 8 billion humans check their phones within 5 minutes of waking.' },
  { when: 'Year 2126', exp: '10² yrs', title: 'Centuries roll over', emoji: '🏙️', temp: '2.73 K', desc: 'Most current skyscrapers will be refurbished museums or smart towers.' },
  { when: '50,000 years', exp: '5×10⁴ yrs', title: 'New constellations shift', emoji: '✨', temp: '2.73 K', desc: 'Niagara Falls erodes backward completely to Lake Erie.' },
  { when: '250 Million years', exp: '2.5×10⁸ yrs', title: 'Pangaea Proxima', emoji: '🗺️', temp: '2.73 K', desc: 'All continents collide again into one massive supercontinent.' },
  { when: '600 Million years', exp: '6×10⁸ yrs', title: 'Final total solar eclipse', emoji: '🌑', temp: '2.73 K', desc: 'The Moon drifts too far away to fully cover the Sun.' },
  { when: '5 Billion years', exp: '5×10⁹ yrs', title: 'Sun becomes a Red Giant', emoji: '🔥', temp: '2.72 K', desc: 'The Sun expands drastically, baking the inner solar system.' },
  { when: '4.5 Billion years', exp: '4.5×10⁹ yrs', title: 'Milkomeda Merger', emoji: '🌌', temp: '2.72 K', desc: 'Milky Way and Andromeda merge gracefully into one giant galaxy.' },
  { when: '100 Trillion years', exp: '10¹⁴ yrs', title: 'Last stars fade out', emoji: '🕯️', temp: '0.1 K', desc: 'The final red dwarfs burn through their fuel. The Stelliferous Era ends.' },
  { when: '10⁴⁰ years', exp: '10⁴⁰ yrs', title: 'Black Hole Era', emoji: '🕳️', temp: '~0.0001 K', desc: 'Only supermassive black holes quietly evaporate via Hawking radiation.' },
  { when: '10¹⁰⁰ years', exp: '10¹⁰⁰ yrs', title: 'Heat Death of the Cosmos', emoji: '♾️', temp: 'Absolute zero', desc: 'Maximum entropy reached. Stillness everywhere forever.' },
];

const UniverseForecast: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const e = EVENTS[idx];

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[radial-gradient(circle_at_50%_15%,#3b0764_0%,#030712_65%)] text-white p-6 flex flex-col justify-center">
      <div className="max-w-2xl mx-auto w-full text-center">
        <div className="text-xs font-mono uppercase tracking-[0.3em] text-purple-300">Universe Forecast</div>
        <h1 className="font-display text-4xl sm:text-5xl font-bold mt-2">{e.when}</h1>
        <div className="font-mono text-sm text-amber-300 mt-1">{e.exp} • Space Temp: {e.temp}</div>

        <div className="mt-8 bg-white/5 border border-white/15 backdrop-blur-md rounded-3xl p-8 shadow-2xl">
          <div className="text-7xl mb-4 animate-float-slow">{e.emoji}</div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold">{e.title}</h2>
          <p className="text-purple-100/85 text-sm sm:text-base mt-2 max-w-md mx-auto">{e.desc}</p>
        </div>

        <div className="mt-8">
          <input
            type="range"
            min={0}
            max={EVENTS.length - 1}
            value={idx}
            onChange={(e) => setIdx(Number(e.target.value))}
            className="w-full accent-purple-400"
          />
          <div className="flex justify-between font-mono text-[11px] text-purple-200 mt-2">
            <span>Tomorrow</span>
            <span>{idx + 1} / {EVENTS.length}</span>
            <span>10¹⁰⁰ Years</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UniverseForecast;
