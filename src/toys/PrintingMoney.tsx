import React, { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';

const RATES = [
  { id: 'worker', label: 'Median Worker', perSec: 0.0022, desc: '~$69,000 / year' },
  { id: 'startup', label: 'Popular Indie App', perSec: 0.25, desc: '~$7.8M / year' },
  { id: 'billionaire', label: 'Top Billionaire', perSec: 450, desc: '~$14B / year' },
  { id: 'samsung', label: 'Global Tech Giant', perSec: 6800, desc: '~$215B annual revenue' },
  { id: 'fed', label: 'Global Money Printer', perSec: 95000, desc: 'Illustrative rapid pace' },
];

const PrintingMoney: React.FC = () => {
  const [rateIdx, setRateIdx] = useState(3);
  const [total, setTotal] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const rate = RATES[rateIdx];

  useEffect(() => {
    const t = setInterval(() => {
      setTotal((v) => v + rate.perSec * 0.05);
      setElapsed((e) => e + 0.05);
    }, 50);
    return () => clearInterval(t);
  }, [rate.perSec]);

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gradient-to-b from-green-950 via-emerald-900 to-green-950 text-white px-4 py-12 text-center">
      <h1 className="font-display text-4xl sm:text-5xl font-bold">Printing Money</h1>
      <p className="text-emerald-200 text-sm mt-1">Watch real-time revenue & wealth accumulate since you opened this page.</p>

      <div className="flex flex-wrap justify-center gap-2 mt-6">
        {RATES.map((r, i) => (
          <button
            key={r.id}
            onClick={() => { setRateIdx(i); setTotal(0); setElapsed(0); }}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
              rateIdx === i ? 'bg-yellow-300 text-green-950 border-yellow-300' : 'bg-white/10 border-white/20 hover:bg-white/20'
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>

      <div className="max-w-2xl mx-auto mt-10 bg-black/35 border border-emerald-400/30 rounded-3xl p-10 shadow-2xl">
        <div className="text-xs font-mono uppercase tracking-widest text-emerald-300">{rate.label} • {rate.desc}</div>
        <div className="font-mono text-4xl sm:text-6xl font-extrabold text-yellow-300 mt-3 tracking-tight">
          ${total.toLocaleString(undefined, { minimumFractionDigits: rate.perSec < 1 ? 4 : 0, maximumFractionDigits: rate.perSec < 1 ? 4 : 0 })}
        </div>
        <div className="text-xs text-emerald-200 font-mono mt-3">
          Elapsed: {elapsed.toFixed(1)}s • Rate: ${rate.perSec.toLocaleString()}/sec
        </div>
        <button onClick={() => { setTotal(0); setElapsed(0); }} className="mt-6 px-5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold inline-flex items-center gap-1.5">
          <RotateCcw className="w-3.5 h-3.5" /> Reset Counter
        </button>
      </div>
    </div>
  );
};

export default PrintingMoney;
