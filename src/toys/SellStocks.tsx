import React, { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { sfx } from '../utils/audio';

const HEADLINES = [
  { text: 'Galaxy S27 leaked with 14 cameras', delta: 14 },
  { text: 'Global coffee supply drops 12%', delta: -11 },
  { text: 'AI accidentally invents new triangle', delta: 19 },
  { text: 'Headphone jack petition hits 40M', delta: 9 },
  { text: 'Cloud goes down; everyone stares at ceiling', delta: -16 },
  { text: 'Cat steps on central bank keyboard', delta: 24 },
];

const SellStocks: React.FC = () => {
  const [cash, setCash] = useState(10_000);
  const [shares, setShares] = useState(0);
  const [price, setPrice] = useState(100);
  const [history, setHistory] = useState<number[]>(Array(24).fill(100));
  const [timeLeft, setTimeLeft] = useState(60);
  const [running, setRunning] = useState(false);
  const [headline, setHeadline] = useState('Bell rings at any moment — hit Start Trading!');

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      setTimeLeft((sec) => {
        if (sec <= 1) {
          setRunning(false);
          sfx.gavel();
          return 0;
        }
        return sec - 1;
      });
      setPrice((prev) => {
        let shift = (Math.random() - 0.48) * 14;
        if (Math.random() < 0.14) {
          const h = HEADLINES[Math.floor(Math.random() * HEADLINES.length)];
          shift += h.delta;
          setHeadline(`🚨 ${h.text}`);
        }
        const next = Math.max(12, Math.round((prev + shift) * 100) / 100);
        setHistory((arr) => [...arr.slice(-30), next]);
        return next;
      });
    }, 650);
    return () => clearInterval(t);
  }, [running]);

  const start = () => {
    setCash(10_000);
    setShares(0);
    setPrice(100);
    setHistory(Array(24).fill(100));
    setTimeLeft(60);
    setHeadline('Floor is OPEN! Buy low, panic high!');
    setRunning(true);
    sfx.cash();
  };

  const buy = (max = false) => {
    const qty = max ? Math.floor(cash / price) : Math.min(10, Math.floor(cash / price));
    if (qty <= 0) return;
    setCash((c) => c - qty * price);
    setShares((s) => s + qty);
    sfx.pop();
  };

  const sell = (all = false) => {
    const qty = all ? shares : Math.min(10, shares);
    if (qty <= 0) return;
    setCash((c) => c + qty * price);
    setShares((s) => s - qty);
    sfx.cash();
  };

  const netWorth = cash + shares * price;
  const maxP = Math.max(...history, 120);
  const minP = Math.min(...history, 60);
  const up = history[history.length - 1] >= history[history.length - 2];

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Sell! Sell! Sell!</h1>
          <p className="text-xs font-bold text-slate-500">{headline}</p>
        </div>
        <div className="font-mono text-2xl font-extrabold px-4 py-2 rounded-2xl bg-slate-950 text-amber-300">
          ⏱ {timeLeft}s
        </div>
      </div>

      <div className="bg-slate-950 text-white rounded-3xl p-5 shadow-2xl">
        <div className="grid grid-cols-3 gap-3 mb-4 text-center">
          <div className="bg-white/5 rounded-2xl p-3">
            <div className="text-[11px] text-slate-400">Net Worth</div>
            <div className="font-mono text-xl font-extrabold text-emerald-400">${netWorth.toFixed(0)}</div>
          </div>
          <div className="bg-white/5 rounded-2xl p-3">
            <div className="text-[11px] text-slate-400">$ODD Price</div>
            <div className={`font-mono text-xl font-extrabold ${up ? 'text-emerald-400' : 'text-red-400'}`}>${price.toFixed(2)}</div>
          </div>
          <div className="bg-white/5 rounded-2xl p-3">
            <div className="text-[11px] text-slate-400">Shares Held</div>
            <div className="font-mono text-xl font-extrabold">{shares}</div>
          </div>
        </div>

        <svg viewBox="0 0 600 180" className="w-full h-44 bg-black/40 rounded-2xl p-2 border border-white/10">
          <polyline
            fill="none"
            stroke={up ? '#4ade80' : '#f87171'}
            strokeWidth="4"
            strokeLinejoin="round"
            points={history
              .map((v, i) => {
                const x = (i / Math.max(1, history.length - 1)) * 580 + 10;
                const y = 165 - ((v - minP) / Math.max(1, maxP - minP)) * 148;
                return `${x},${y}`;
              })
              .join(' ')}
          />
        </svg>

        {!running ? (
          <button onClick={start} className="mt-5 w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black text-base flex items-center justify-center gap-2">
            <RotateCcw className="w-4 h-4" /> {timeLeft === 0 ? `Play Again (Final: $${netWorth.toFixed(0)})` : 'Start 60-Second Trading Floor'}
          </button>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-5">
            <button onClick={() => buy(false)} className="py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 font-bold text-sm">BUY 10</button>
            <button onClick={() => buy(true)} className="py-3 rounded-xl bg-emerald-400 text-slate-950 hover:bg-emerald-300 font-black text-sm">ALL IN</button>
            <button onClick={() => sell(false)} className="py-3 rounded-xl bg-red-600 hover:bg-red-500 font-bold text-sm">SELL 10</button>
            <button onClick={() => sell(true)} className="py-3 rounded-xl bg-red-400 text-slate-950 hover:bg-red-300 font-black text-sm">DUMP ALL</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SellStocks;
