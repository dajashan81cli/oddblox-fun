import React, { useState } from 'react';

const LifeInPixels: React.FC = () => {
  const [age, setAge] = useState(24);
  const totalYears = 90;
  const weeksPerYear = 52;
  const livedWeeks = Math.min(totalYears * weeksPerYear, Math.max(0, Math.round(age * weeksPerYear)));
  const totalWeeks = totalYears * weeksPerYear;
  const pct = ((livedWeeks / totalWeeks) * 100).toFixed(1);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="text-center mb-6">
        <span className="inline-block px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800 text-[11px] font-bold uppercase tracking-wider mb-1">
          New Original
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-bold">Life in Pixels</h1>
        <p className="text-slate-600 text-sm mt-1">
          Every single dot is one week of a 90-year life ({totalWeeks.toLocaleString()} weeks total).
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-5">
          <label className="text-sm font-bold flex items-center gap-3 bg-white px-4 py-2 rounded-2xl border border-slate-200 shadow-sm">
            Age: <span className="font-mono text-blue-700 text-lg">{age}</span>
            <input type="range" min={0} max={90} value={age} onChange={(e) => setAge(Number(e.target.value))} className="w-40 accent-blue-600" />
          </label>
          <div className="px-4 py-2 rounded-2xl bg-slate-950 text-sky-300 font-mono text-xs font-bold">
            {livedWeeks.toLocaleString()} lived ({pct}%) • {(totalWeeks - livedWeeks).toLocaleString()} ahead
          </div>
        </div>
      </div>

      <div className="bg-slate-950 rounded-3xl p-4 sm:p-6 shadow-2xl overflow-x-auto">
        <div className="flex flex-wrap justify-center gap-4 text-[11px] font-bold text-slate-300 mb-4">
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-sky-400" /> Childhood (0–12)</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-amber-400" /> Teens & School (13–22)</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-pink-400" /> Adulthood Lived</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-slate-700" /> Future Weeks</span>
        </div>

        <div className="grid gap-[3px] min-w-[520px]" style={{ gridTemplateColumns: 'repeat(52, minmax(0, 1fr))' }}>
          {Array.from({ length: totalWeeks }).map((_, w) => {
            const yr = w / 52;
            const lived = w < livedWeeks;
            const color = !lived
              ? '#1e293b'
              : yr < 13
              ? '#38bdf8'
              : yr < 23
              ? '#facc15'
              : '#f472b6';
            return (
              <div
                key={w}
                title={`Year ${Math.floor(yr)}, Week ${(w % 52) + 1}`}
                className="aspect-square rounded-[2px] transition-colors duration-200 hover:scale-150"
                style={{ backgroundColor: color }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default LifeInPixels;
