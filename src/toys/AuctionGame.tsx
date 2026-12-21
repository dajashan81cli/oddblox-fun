import React, { useState } from 'react';
import { Gavel, RotateCcw } from 'lucide-react';
import { sfx } from '../utils/audio';

const LOTS = [
  { title: 'First Unopened 2007 Smartphone', price: 190_000, emoji: '📱', year: '2007', hint: 'Mint factory seal, collector craze.' },
  { title: 'Blue Square on Blue Canvas', price: 4_200_000, emoji: '🟦', year: '1961', hint: 'Minimalist modern art prestige.' },
  { title: 'Duct-Taped Banana', price: 6_200_000, emoji: '🍌', year: '2019', hint: 'Yes, the buyer actually ate it.' },
  { title: '1999 Holographic Card', price: 420_000, emoji: '🃏', year: '1999', hint: 'PSA 10 shiny dragon vibes.' },
  { title: 'Moon Dust Vacuum Bag', price: 1_800_000, emoji: '🌕', year: '1969', hint: 'Real Apollo lunar sample.' },
  { title: 'Vintage Hand-Drawn Logo Sketch', price: 85_000, emoji: '✏️', year: '1978', hint: 'Coffee stains included.' },
  { title: 'Rare Mechanical Wristwatch', price: 17_800_000, emoji: '⌚', year: '1968', hint: 'Worn by a famous actor.' },
  { title: 'Fossilized T-Rex Tooth', price: 32_000, emoji: '🦖', year: '66M BCE', hint: 'Sharp enough for steak night.' },
  { title: 'Prototype Wooden Game Controller', price: 115_000, emoji: '🎮', year: '1983', hint: 'One of two surviving units.' },
  { title: 'Tiny Golden Rubber Duck', price: 14_500, emoji: '🦆', year: '2022', hint: '24-karat bath luxury.' },
];

const AuctionGame: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [guess, setGuess] = useState(100_000);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const lot = LOTS[idx];

  const submit = () => {
    sfx.gavel();
    const ratio = Math.min(guess, lot.price) / Math.max(guess, lot.price);
    const pts = Math.round(ratio * 1000);
    setScore((s) => s + pts);
    setRevealed(true);
  };

  const next = () => {
    if (idx + 1 >= LOTS.length) {
      setDone(true);
      sfx.success();
    } else {
      setIdx((i) => i + 1);
      setRevealed(false);
      setGuess(250_000);
      sfx.click();
    }
  };

  const reset = () => {
    setIdx(0);
    setGuess(100_000);
    setRevealed(false);
    setScore(0);
    setDone(false);
  };

  if (done) {
    return (
      <div className="max-w-lg mx-auto px-4 py-12 text-center">
        <div className="bg-amber-50 border-2 border-amber-900 rounded-3xl p-8 shadow-lg">
          <div className="text-5xl mb-3">🏛️</div>
          <h1 className="font-display text-3xl font-bold text-amber-950">Auction Complete!</h1>
          <div className="font-mono text-5xl font-extrabold text-amber-700 my-4">{score.toLocaleString()}</div>
          <p className="text-sm text-amber-900/80 mb-6">
            out of {(LOTS.length * 1000).toLocaleString()} pts —{' '}
            {score > 6500 ? 'Master Appraiser!' : score > 4000 ? 'Sharp Art Dealer' : 'Keep browsing yard sales!'}
          </p>
          <button onClick={reset} className="px-6 py-3 rounded-xl bg-amber-950 text-white font-bold text-sm inline-flex items-center gap-2">
            <RotateCcw className="w-4 h-4" /> Play Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex justify-between text-xs font-bold text-slate-500 mb-3">
        <span>LOT {idx + 1} / {LOTS.length}</span>
        <span className="font-mono text-amber-700">Score: {score}</span>
      </div>

      <div className="bg-white border-2 border-amber-900/20 rounded-3xl p-6 shadow-xl text-center">
        <div className="w-36 h-36 mx-auto rounded-3xl bg-gradient-to-br from-amber-100 to-orange-100 border-4 border-amber-300 flex items-center justify-center text-7xl shadow-inner">
          {lot.emoji}
        </div>
        <h1 className="font-display text-2xl font-bold mt-4">{lot.title}</h1>
        <p className="text-xs font-semibold text-slate-500 mt-1">{lot.year} • {lot.hint}</p>

        <div className="mt-6">
          <div className="font-mono text-3xl font-extrabold text-amber-800">${guess.toLocaleString()}</div>
          <input
            type="range"
            min={3}
            max={7.5}
            step={0.02}
            value={Math.log10(Math.max(1000, guess))}
            onChange={(e) => setGuess(Math.round(Math.pow(10, Number(e.target.value)) / 500) * 500)}
            disabled={revealed}
            className="w-full mt-3 accent-amber-700"
          />
          <div className="flex justify-between text-[10px] font-mono text-slate-400">
            <span>$1,000</span>
            <span>$100K</span>
            <span>$1M</span>
            <span>$31M</span>
          </div>
        </div>

        {!revealed ? (
          <button
            onClick={submit}
            className="mt-6 w-full py-3.5 rounded-2xl bg-amber-900 hover:bg-amber-950 text-white font-bold text-sm flex items-center justify-center gap-2"
          >
            <Gavel className="w-4 h-4" /> Place Final Bid
          </button>
        ) : (
          <div className="mt-6 p-4 rounded-2xl bg-amber-50 border border-amber-200 space-y-3 animate-pop-in">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-700">Hammer Price</div>
            <div className="font-mono text-4xl font-extrabold text-slate-900">${lot.price.toLocaleString()}</div>
            <div className="text-xs text-slate-600">
              Your bid was off by <strong>${Math.abs(guess - lot.price).toLocaleString()}</strong>
            </div>
            <button onClick={next} className="w-full py-3 rounded-xl bg-slate-900 text-white font-bold text-sm">
              {idx + 1 >= LOTS.length ? 'See Final Rank →' : 'Next Lot →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuctionGame;
