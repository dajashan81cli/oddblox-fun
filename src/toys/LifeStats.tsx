import React, { useEffect, useState } from 'react';

const LifeStats: React.FC = () => {
  const [dob, setDob] = useState('2002-05-15');
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(t);
  }, []);

  const birthMs = new Date(dob).getTime();
  const valid = !Number.isNaN(birthMs) && birthMs < now;
  const secs = valid ? (now - birthMs) / 1000 : 0;
  const days = secs / 86400;
  const years = days / 365.2425;

  const metrics = [
    { label: 'Heartbeats', value: Math.floor(secs * 1.2), emoji: '❤️', sub: '~72 bpm average' },
    { label: 'Breaths Taken', value: Math.floor(secs * 0.27), emoji: '🫁', sub: '~16 per minute' },
    { label: 'Times You Blinked', value: Math.floor(secs * 0.28), emoji: '👀', sub: '15–20 per minute' },
    { label: 'Days Alive', value: Math.floor(days), emoji: '📅', sub: `${years.toFixed(2)} Earth years` },
    { label: 'Hours Slept', value: Math.floor(days * 7.8), emoji: '😴', sub: '≈ 1/3 of your life' },
    { label: 'Km Traveled Around Sun', value: Math.floor(secs * 29.78), emoji: '🌍', sub: 'Earth moves ~30 km/sec' },
    { label: 'Full Moons Seen', value: Math.floor(days / 29.53), emoji: '🌕', sub: 'Lunar cycles elapsed' },
    { label: 'Steps Walked (est.)', value: Math.floor(days * 6800), emoji: '👟', sub: 'Roughly 6,800/day' },
    { label: 'Pizzas Eaten (est.)', value: Math.floor(years * 14), emoji: '🍕', sub: 'Very scientific estimate' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="font-display text-4xl font-bold">Life Stats</h1>
        <p className="text-slate-600 text-sm mt-1">Enter your birthdate and watch your cosmic odometer tick live.</p>
        <input
          type="date"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
          className="mt-4 px-5 py-2.5 rounded-2xl border-2 border-rose-300 bg-white font-mono font-bold text-slate-900 shadow-sm outline-none focus:border-rose-500"
        />
      </div>

      {!valid ? (
        <div className="text-center text-sm font-bold text-rose-600">Pick a birthdate in the past!</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {metrics.map((m) => (
            <div key={m.label} className="bg-white border border-rose-200 rounded-3xl p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-rose-700">{m.label}</span>
                <span className="text-2xl">{m.emoji}</span>
              </div>
              <div className="font-mono text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
                {m.value.toLocaleString()}
              </div>
              <div className="text-[11px] text-slate-500 mt-1">{m.sub}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LifeStats;
