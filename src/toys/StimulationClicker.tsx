import React, { useEffect, useState } from 'react';
import { playTone, sfx } from '../utils/audio';
import { Confetti } from '../components/Confetti';

interface Upgrade {
  id: string;
  name: string;
  cost: number;
  sps: number;
  desc: string;
  emoji: string;
}

const UPGRADES: Upgrade[] = [
  { id: 'bounce', name: 'Bouncing Click Text', cost: 8, sps: 0.5, desc: 'Tiny dopamine sparkles', emoji: '✨' },
  { id: 'news', name: 'Breaking News Ticker', cost: 25, sps: 2, desc: 'Urgent updates about nothing', emoji: '📺' },
  { id: 'dvd', name: 'Bouncing DVD Logo', cost: 60, sps: 5, desc: 'Will it ever hit the corner?', emoji: '📀' },
  { id: 'stocks', name: 'Fake Crypto Chart', cost: 140, sps: 11, desc: 'Numbers go violently sideways', emoji: '📈' },
  { id: 'lofi', name: 'Auto-Beat Synth', cost: 280, sps: 24, desc: 'Web Audio study beats', emoji: '🎧' },
  { id: 'popup', name: 'Popup Achievement Spammer', cost: 550, sps: 48, desc: 'Congrats for breathing!', emoji: '🏆' },
  { id: 'rain', name: 'Emoji Confetti Storm', cost: 1100, sps: 110, desc: 'Pure sensory overload', emoji: '🌧️' },
  { id: 'grass', name: 'Touch Grass Ending', cost: 2500, sps: 0, desc: 'Reclaim your serenity', emoji: '🌿' },
];

const NEWS_ITEMS = [
  'BREAKING: Local human clicks button for 47th time, feels mildly productive',
  'URGENT: DVD logo misses corner by 2 pixels; crowd gasps worldwide',
  'UPDATE: Samsung rumored to add 17th camera ring shaped like a smile',
  'FINANCE: $DOPAMINE coin surges 420% before immediately becoming toast',
  'SCIENCE: Experts confirm clicking faster definitely makes time go sideways',
];

const StimulationClicker: React.FC = () => {
  const [points, setPoints] = useState(0);
  const [owned, setOwned] = useState<Record<string, boolean>>({});
  const [totalClicks, setTotalClicks] = useState(0);
  const [pulse, setPulse] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [serenity, setSerenity] = useState(false);
  const [confettiKey, setConfettiKey] = useState(0);
  const [stockPts, setStockPts] = useState<number[]>([20, 28, 24, 38, 30, 48, 42]);

  const sps = UPGRADES.reduce((s, u) => s + (owned[u.id] ? u.sps : 0), 0);

  useEffect(() => {
    if (serenity) return;
    const t = setInterval(() => {
      if (sps > 0) setPoints((p) => p + sps / 5);
      if (owned.stocks) {
        setStockPts((prev) => [...prev.slice(-14), Math.max(8, Math.min(92, prev[prev.length - 1] + (Math.random() - 0.46) * 24))]);
      }
    }, 200);
    return () => clearInterval(t);
  }, [sps, owned.stocks, serenity]);

  useEffect(() => {
    if (!owned.lofi || serenity) return;
    let step = 0;
    const notes = [261.63, 329.63, 392.0, 329.63, 293.66, 349.23, 440.0, 349.23];
    const t = setInterval(() => {
      playTone(notes[step % notes.length], 0.18, 'triangle', 0.03);
      step++;
    }, 420);
    return () => clearInterval(t);
  }, [owned.lofi, serenity]);

  useEffect(() => {
    if (!owned.popup || serenity) return;
    const msgs = ['+1 Aura!', 'Pro Clicker!', 'Hydration Check!', 'Combo ×42!', 'Still Here!'];
    const t = setInterval(() => {
      setToast(msgs[Math.floor(Math.random() * msgs.length)]);
      setTimeout(() => setToast(null), 1600);
    }, 3400);
    return () => clearInterval(t);
  }, [owned.popup, serenity]);

  const clickMain = () => {
    setPoints((p) => p + 1 + Math.floor(sps * 0.1));
    setTotalClicks((c) => c + 1);
    setPulse(true);
    setTimeout(() => setPulse(false), 90);
    sfx.pop();
    if (owned.bounce && totalClicks % 6 === 0) setConfettiKey((k) => k + 1);
  };

  const buy = (u: Upgrade) => {
    if (points < u.cost || owned[u.id]) return;
    setPoints((p) => p - u.cost);
    setOwned((prev) => ({ ...prev, [u.id]: true }));
    sfx.success();
    setConfettiKey((k) => k + 1);
    if (u.id === 'grass') setSerenity(true);
  };

  if (serenity) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <div className="text-7xl mb-4 animate-float-slow">🌿</div>
        <h1 className="font-display text-4xl font-bold text-emerald-900">Peace Restored.</h1>
        <p className="text-slate-600 mt-2">
          You survived {totalClicks} clicks, silenced the breaking news ticker, and unlocked the rarest web achievement: closing the chaos.
        </p>
        <button
          onClick={() => {
            setSerenity(false);
            setOwned({});
            setPoints(0);
            setTotalClicks(0);
          }}
          className="mt-6 px-6 py-3 rounded-2xl bg-emerald-700 text-white font-bold text-sm"
        >
          Relapse & Play Again
        </button>
      </div>
    );
  }

  return (
    <div className="relative min-h-[calc(100vh-70px)] overflow-hidden bg-gradient-to-b from-fuchsia-50 via-white to-violet-50 pb-16">
      <Confetti burstKey={confettiKey} count={28} />

      {/* Bouncing DVD Logo */}
      {owned.dvd && (
        <div
          className="pointer-events-none fixed z-10 px-3 py-1.5 rounded-lg bg-slate-950 text-cyan-300 font-black text-sm shadow-xl"
          style={{ animation: 'dvdBounce 11s linear infinite' }}
        >
          DVD
        </div>
      )}

      {/* Rain overlay */}
      {owned.rain && (
        <div className="pointer-events-none fixed inset-0 z-0 opacity-30 flex justify-around text-2xl animate-pulse">
          {['🔥', '✨', '🚀', '📱', '💎', '🎉'].map((e, i) => (
            <div key={i} className="mt-10">{e}</div>
          ))}
        </div>
      )}

      {/* News Marquee */}
      {owned.news && (
        <div className="bg-red-600 text-white py-2 overflow-hidden whitespace-nowrap font-bold text-xs tracking-wide border-b-2 border-red-900 relative z-20">
          <div className="inline-block animate-marquee">{NEWS_ITEMS.join('   •••   ')}</div>
        </div>
      )}

      <div className="max-w-4xl mx-auto px-4 pt-10 relative z-20">
        <div className="text-center">
          <div className="font-mono text-5xl sm:text-6xl font-extrabold text-slate-900 tracking-tight">
            {Math.floor(points).toLocaleString()}
          </div>
          <div className="text-xs font-bold uppercase tracking-widest text-fuchsia-700 mt-1">
            Stimulation • {sps.toFixed(1)}/sec
          </div>

          <button
            onClick={clickMain}
            className={`mt-7 w-44 h-44 rounded-full bg-gradient-to-br from-fuchsia-500 to-violet-700 text-white font-display font-bold text-2xl shadow-[0_14px_0_#4c1d95] active:translate-y-2 active:shadow-[0_4px_0_#4c1d95] transition-all border-4 border-white ${
              pulse ? 'scale-110' : ''
            }`}
          >
            CLICK ME
          </button>
        </div>

        {/* Fake stock widget */}
        {owned.stocks && (
          <div className="mt-8 bg-slate-950 text-emerald-400 rounded-2xl p-3 max-w-sm mx-auto shadow-lg">
            <div className="flex justify-between font-mono text-[10px] font-bold mb-1">
              <span>$DOPA/USD</span>
              <span>{(stockPts[stockPts.length - 1] * 12.4).toFixed(2)}</span>
            </div>
            <svg viewBox="0 0 280 54" className="w-full h-12">
              <polyline
                fill="none"
                stroke="#34d399"
                strokeWidth="3"
                points={stockPts.map((v, i) => `${(i / Math.max(1, stockPts.length - 1)) * 280},${54 - (v / 100) * 50}`).join(' ')}
              />
            </svg>
          </div>
        )}

        {/* Upgrades grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {UPGRADES.map((u) => {
            const isOwned = !!owned[u.id];
            const canBuy = points >= u.cost && !isOwned;
            return (
              <button
                key={u.id}
                onClick={() => buy(u)}
                disabled={isOwned || !canBuy}
                className={`p-3.5 rounded-2xl border-2 text-left transition ${
                  isOwned
                    ? 'bg-emerald-50 border-emerald-300 opacity-75'
                    : canBuy
                    ? 'bg-white border-slate-900 shadow-[4px_4px_0_#111318] hover:-translate-y-0.5'
                    : 'bg-slate-50 border-slate-200 opacity-60'
                }`}
              >
                <div className="text-2xl">{u.emoji}</div>
                <div className="font-bold text-xs mt-1">{u.name}</div>
                <div className="text-[11px] text-slate-500">{u.desc}</div>
                <div className="font-mono text-xs font-extrabold mt-2 text-fuchsia-700">
                  {isOwned ? 'ACTIVE ✓' : `${u.cost.toLocaleString()} stim`}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {toast && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-2xl bg-amber-400 text-slate-950 font-black text-sm shadow-2xl border-2 border-slate-900 animate-pop-in">
          🏆 {toast}
        </div>
      )}
    </div>
  );
};

export default StimulationClicker;
