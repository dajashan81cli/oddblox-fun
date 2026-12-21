import React, { useMemo, useState } from 'react';
import { Receipt, RotateCcw } from 'lucide-react';
import { sfx } from '../utils/audio';
import { Confetti } from '../components/Confetti';

const BILLIONAIRES = [
  { id: 'gates', name: 'Bill Gates', wealth: 100_000_000_000, emoji: '💻', tagline: 'Software fortune' },
  { id: 'elon', name: 'Elon Musk', wealth: 250_000_000_000, emoji: '🚀', tagline: 'Rockets & memes' },
  { id: 'galaxy', name: 'Galaxy CEO', wealth: 25_000_000_000, emoji: '📱', tagline: 'Infinite camera rings' },
];

const ITEMS = [
  { id: 'bigmac', name: 'Big Mac', price: 3, emoji: '🍔' },
  { id: 'coffee', name: 'Iced Coffee', price: 6, emoji: '☕' },
  { id: 'movie', name: 'Movie Ticket', price: 14, emoji: '🎟️' },
  { id: 'book', name: 'Hardcover Book', price: 25, emoji: '📚' },
  { id: 'game', name: 'Video Game', price: 70, emoji: '🎮' },
  { id: 'buds', name: 'Galaxy Buds Pro', price: 249, emoji: '🎧' },
  { id: 'watch', name: 'Smartwatch Ultra', price: 649, emoji: '⌚' },
  { id: 's26', name: 'Galaxy S26 Ultra', price: 1_299, emoji: '📱' },
  { id: 'fold', name: 'Galaxy Z Fold', price: 1_899, emoji: '📲' },
  { id: 'pc', name: 'Gaming Rig', price: 3_500, emoji: '🖥️' },
  { id: 'rolex', name: 'Luxury Watch', price: 18_000, emoji: '💎' },
  { id: 'car', name: 'Sports Sedan', price: 65_000, emoji: '🚗' },
  { id: 'tesla', name: 'Supercar', price: 280_000, emoji: '🏎️' },
  { id: 'house', name: 'Suburban Home', price: 450_000, emoji: '🏡' },
  { id: 'concert', name: 'Private Concert', price: 1_500_000, emoji: '🎤' },
  { id: 'mansion', name: 'Beach Mansion', price: 12_000_000, emoji: '🏰' },
  { id: 'jet', name: 'Private Jet', price: 68_000_000, emoji: '🛩️' },
  { id: 'island', name: 'Private Island', price: 140_000_000, emoji: '🏝️' },
  { id: 'f1', name: 'F1 Race Team', price: 850_000_000, emoji: '🏁' },
  { id: 'yacht', name: 'Megayacht', price: 500_000_000, emoji: '🛥️' },
  { id: 'cruise', name: 'Cruise Ship', price: 930_000_000, emoji: '🚢' },
  { id: 'nba', name: 'NBA Franchise', price: 3_500_000_000, emoji: '🏀' },
  { id: 'tower', name: 'Skyscraper', price: 2_100_000_000, emoji: '🏙️' },
  { id: 'moon', name: 'Moon Base', price: 18_000_000_000, emoji: '🌙' },
];

const fmt = (n: number) => `$${n.toLocaleString()}`;

const SpendMoney: React.FC = () => {
  const [ownerIdx, setOwnerIdx] = useState(0);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [confettiKey, setConfettiKey] = useState(0);

  const owner = BILLIONAIRES[ownerIdx];
  const spent = useMemo(
    () => ITEMS.reduce((sum, item) => sum + (cart[item.id] || 0) * item.price, 0),
    [cart]
  );
  const remaining = owner.wealth - spent;
  const pctSpent = (spent / owner.wealth) * 100;

  const buy = (id: string, price: number, qty = 1) => {
    const affordable = Math.floor(remaining / price);
    const actual = Math.min(affordable, qty);
    if (actual <= 0) return;
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + actual }));
    sfx.cash();
    if (remaining - actual * price === 0) setConfettiKey((k) => k + 1);
  };

  const sell = (id: string, qty = 1) => {
    const owned = cart[id] || 0;
    if (!owned) return;
    setCart((prev) => ({ ...prev, [id]: Math.max(0, owned - qty) }));
    sfx.click();
  };

  const receiptItems = ITEMS.filter((i) => (cart[i.id] || 0) > 0);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <Confetti burstKey={confettiKey} />

      {/* Persona switch */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
        {BILLIONAIRES.map((b, i) => (
          <button
            key={b.id}
            onClick={() => {
              setOwnerIdx(i);
              setCart({});
              sfx.click();
            }}
            className={`px-4 py-2 rounded-2xl text-xs font-bold border flex items-center gap-2 transition ${
              ownerIdx === i ? 'bg-[#111318] text-white border-[#111318]' : 'bg-white border-slate-200 hover:border-slate-400'
            }`}
          >
            <span className="text-base">{b.emoji}</span>
            <span>{b.name}</span>
          </button>
        ))}
      </div>

      {/* Hero Counter */}
      <div className="sticky top-[62px] z-30 bg-gradient-to-r from-emerald-700 to-emerald-500 text-white rounded-3xl p-5 shadow-lg mb-6 text-center">
        <div className="text-xs uppercase tracking-widest font-bold text-emerald-100">
          {owner.name}&apos;s Remaining Balance
        </div>
        <div className="font-mono text-3xl sm:text-5xl font-extrabold tracking-tight mt-1">
          {fmt(remaining)}
        </div>
        <div className="mt-3 h-2 rounded-full bg-black/20 overflow-hidden max-w-md mx-auto">
          <div className="h-full bg-yellow-300 transition-all duration-300" style={{ width: `${Math.min(100, pctSpent)}%` }} />
        </div>
        <div className="text-[11px] font-bold text-emerald-100 mt-1.5">
          {pctSpent.toFixed(4)}% spent {remaining === 0 && '• YOU BROKE A BILLIONAIRE!'}
        </div>
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
        {ITEMS.map((item) => {
          const owned = cart[item.id] || 0;
          const canBuy = remaining >= item.price;
          return (
            <div key={item.id} className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col items-center text-center shadow-sm">
              <div className="text-4xl mb-2">{item.emoji}</div>
              <div className="font-display font-bold text-sm">{item.name}</div>
              <div className="font-mono text-emerald-600 font-bold text-sm mt-0.5">{fmt(item.price)}</div>
              <div className="grid grid-cols-3 gap-1.5 w-full mt-3">
                <button
                  onClick={() => sell(item.id)}
                  disabled={!owned}
                  className="py-1.5 rounded-lg bg-slate-100 text-slate-700 font-bold text-xs disabled:opacity-40 hover:bg-slate-200"
                >
                  Sell
                </button>
                <div className="py-1.5 rounded-lg border border-slate-200 font-mono text-xs font-bold flex items-center justify-center">
                  {owned}
                </div>
                <button
                  onClick={() => buy(item.id, item.price)}
                  disabled={!canBuy}
                  className="py-1.5 rounded-lg bg-emerald-600 text-white font-bold text-xs disabled:opacity-40 hover:bg-emerald-700"
                >
                  Buy
                </button>
              </div>
              {remaining >= item.price * 10 && (
                <button
                  onClick={() => buy(item.id, item.price, 100)}
                  className="mt-1.5 text-[10px] font-bold text-emerald-700 hover:underline"
                >
                  + Buy 100×
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Receipt */}
      {receiptItems.length > 0 && (
        <div className="mt-8 bg-white border-2 border-dashed border-slate-300 rounded-3xl p-6 max-w-lg mx-auto shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-bold text-xl flex items-center gap-2">
              <Receipt className="w-5 h-5" /> Your Receipt
            </h2>
            <button onClick={() => setCart({})} className="text-xs font-bold text-slate-500 hover:text-red-600 flex items-center gap-1">
              <RotateCcw className="w-3.5 h-3.5" /> Clear
            </button>
          </div>
          <div className="space-y-2 text-sm font-mono">
            {receiptItems.map((item) => (
              <div key={item.id} className="flex justify-between gap-2">
                <span className="truncate">{item.emoji} {item.name} × {cart[item.id]}</span>
                <span className="font-bold text-emerald-700 shrink-0">{fmt(item.price * cart[item.id])}</span>
              </div>
            ))}
            <div className="pt-3 border-t border-slate-200 flex justify-between font-bold text-base">
              <span>TOTAL</span>
              <span>{fmt(spent)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SpendMoney;
