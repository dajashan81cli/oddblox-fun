import React, { useState } from 'react';

const PEOPLE = [
  { name: 'Leonardo da Vinci', born: 1452, died: 1519, field: 'Art & Science' },
  { name: 'William Shakespeare', born: 1564, died: 1616, field: 'Literature' },
  { name: 'Galileo Galilei', born: 1564, died: 1642, field: 'Astronomy' },
  { name: 'Isaac Newton', born: 1643, died: 1727, field: 'Physics' },
  { name: 'Wolfgang Mozart', born: 1756, died: 1791, field: 'Music' },
  { name: 'Ada Lovelace', born: 1815, died: 1852, field: 'Computing' },
  { name: 'Nikola Tesla', born: 1856, died: 1943, field: 'Electricity' },
  { name: 'Marie Curie', born: 1867, died: 1934, field: 'Physics' },
  { name: 'Albert Einstein', born: 1879, died: 1955, field: 'Physics' },
  { name: 'Frida Kahlo', born: 1907, died: 1954, field: 'Art' },
  { name: 'Lee Byung-chul', born: 1910, died: 1987, field: 'Founder of Samsung' },
  { name: 'Alan Turing', born: 1912, died: 1954, field: 'Computing' },
  { name: 'Katherine Johnson', born: 1918, died: 2020, field: 'NASA Math' },
  { name: 'Tim Berners-Lee', born: 1955, died: 2026, field: 'World Wide Web' },
  { name: 'Steve Jobs', born: 1955, died: 2011, field: 'Technology' },
];

const WhoWasAlive: React.FC = () => {
  const [year, setYear] = useState(1930);
  const alive = PEOPLE.filter((p) => p.born <= year && p.died >= year);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="text-center mb-6">
        <h1 className="font-display text-4xl font-bold">Who Was Alive?</h1>
        <p className="text-slate-600 text-sm mt-1">Slide through history to discover unexpected timeline overlaps.</p>
        <div className="font-mono text-5xl font-extrabold text-violet-700 mt-4">{year}</div>
        <input
          type="range"
          min={1450}
          max={2026}
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
          className="w-full max-w-lg mt-4 accent-violet-600"
        />
        <div className="text-xs font-bold text-slate-500 mt-1">{alive.length} featured legends alive in {year}</div>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-2.5">
        {PEOPLE.map((p) => {
          const isAlive = p.born <= year && p.died >= year;
          const left = ((p.born - 1450) / (2026 - 1450)) * 100;
          const width = ((p.died - p.born) / (2026 - 1450)) * 100;
          return (
            <div key={p.name} className={`flex items-center gap-3 text-xs transition ${isAlive ? 'opacity-100' : 'opacity-35'}`}>
              <div className="w-40 shrink-0">
                <div className="font-bold truncate">{p.name}</div>
                <div className="text-[10px] text-slate-500">{p.born}–{p.died === 2026 ? 'present' : p.died}</div>
              </div>
              <div className="flex-1 h-5 bg-slate-100 rounded-full relative overflow-hidden">
                <div
                  className={`absolute inset-y-0 rounded-full ${isAlive ? 'bg-violet-600' : 'bg-slate-400'}`}
                  style={{ left: `${left}%`, width: `${Math.max(1.5, width)}%` }}
                />
                <div
                  className="absolute inset-y-0 w-0.5 bg-red-500"
                  style={{ left: `${((year - 1450) / (2026 - 1450)) * 100}%` }}
                />
              </div>
              <span className="hidden sm:inline w-28 text-[10px] text-slate-500 truncate text-right">{p.field}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WhoWasAlive;
