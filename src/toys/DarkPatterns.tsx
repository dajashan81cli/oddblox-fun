import React, { useState } from 'react';
import { ShieldAlert, RotateCcw } from 'lucide-react';
import { sfx } from '../utils/audio';

const DarkPatterns: React.FC = () => {
  const [stage, setStage] = useState(0);
  const [opt1, setOpt1] = useState(true);
  const [opt2, setOpt2] = useState(true);

  const beat = () => {
    sfx.success();
    setStage((s) => s + 1);
  };

  const trap = (msg: string) => {
    sfx.fail();
    alert(msg);
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-10">
      <div className="text-center mb-6">
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[11px] font-bold uppercase tracking-wider mb-1">
          <ShieldAlert className="w-3 h-3" /> UX Awareness Museum
        </span>
        <h1 className="font-display text-3xl font-bold">Dark Patterns</h1>
        <p className="text-sm text-slate-600">Try to cancel a fake subscription past 5 sneaky deceptive tricks.</p>
      </div>

      <div className="bg-zinc-900 text-white border-2 border-yellow-400 rounded-3xl p-6 shadow-2xl min-h-[260px] flex flex-col justify-center">
        {stage === 0 && (
          <div className="text-center space-y-5">
            <div className="text-xs font-mono text-yellow-400">TRICK 1/5 • CONFIRMSHAMING</div>
            <h2 className="font-display text-2xl font-bold">Keep your 12% coupon?</h2>
            <button onClick={() => trap('Trap! You stayed subscribed.')} className="w-full py-3.5 rounded-xl bg-emerald-500 text-slate-950 font-black text-base">
              YES! I love saving smart money!
            </button>
            <button onClick={beat} className="text-[10px] text-zinc-500 hover:text-zinc-300 underline">
              no thanks, i prefer paying full price and feeling sad
            </button>
          </div>
        )}

        {stage === 1 && (
          <div className="text-center space-y-4">
            <div className="text-xs font-mono text-yellow-400">TRICK 2/5 • MISDIRECTION COLORS</div>
            <h2 className="font-display text-2xl font-bold">Confirm Cancellation</h2>
            <div className="grid grid-cols-2 gap-3">
              <button onClick={beat} className="py-3 rounded-xl bg-emerald-500 text-slate-950 font-black text-sm">
                Yes, Cancel
              </button>
              <button onClick={() => trap('Sneaky! Red was actually "Do NOT Cancel".')} className="py-3 rounded-xl bg-red-600 text-white font-black text-sm">
                Abort Cancel
              </button>
            </div>
          </div>
        )}

        {stage === 2 && (
          <div className="space-y-4">
            <div className="text-xs font-mono text-yellow-400 text-center">TRICK 3/5 • DOUBLE-NEGATIVE CHECKBOXES</div>
            <label className="flex items-start gap-2 text-xs bg-white/5 p-3 rounded-xl">
              <input type="checkbox" checked={opt1} onChange={(e) => setOpt1(e.target.checked)} className="mt-1" />
              <span>Do NOT uncheck this box if you do NOT wish to continue NOT receiving weekly promo spam.</span>
            </label>
            <label className="flex items-start gap-2 text-xs bg-white/5 p-3 rounded-xl">
              <input type="checkbox" checked={opt2} onChange={(e) => setOpt2(e.target.checked)} className="mt-1" />
              <span>Uncheck to avoid keeping automatic $9.99/mo backup insurance active.</span>
            </label>
            <button
              onClick={() => (!opt1 && !opt2 ? beat() : trap('Read carefully! Uncheck BOTH boxes to escape.'))}
              className="w-full py-3 rounded-xl bg-yellow-400 text-zinc-950 font-black text-sm"
            >
              Submit Preferences
            </button>
          </div>
        )}

        {stage === 3 && (
          <div className="text-center space-y-4">
            <div className="text-xs font-mono text-yellow-400">TRICK 4/5 • FAKE URGENCY</div>
            <h2 className="font-display text-2xl font-bold text-red-400">⚠️ ONLY 00:09 LEFT!</h2>
            <p className="text-xs text-zinc-300">2,418 imaginary shoppers are staring at your shopping cart right now.</p>
            <div className="flex gap-2 justify-center">
              <button onClick={() => trap('Fear of missing out got you!')} className="px-4 py-2.5 rounded-xl bg-red-600 font-bold text-xs">
                RENEW NOW!
              </button>
              <button onClick={beat} className="px-4 py-2.5 rounded-xl border border-zinc-600 text-zinc-300 font-bold text-xs">
                Ignore Fake Timer
              </button>
            </div>
          </div>
        )}

        {stage === 4 && (
          <div className="text-center space-y-4">
            <div className="text-xs font-mono text-yellow-400">TRICK 5/5 • TINY HIDDEN EXIT</div>
            <h2 className="font-display text-2xl font-bold">Are you 1000% sure?</h2>
            <p className="text-xs text-zinc-400">
              Your loyalty badge will vanish forever. To leave, tap the quiet period at the end of this sentence
              <button onClick={beat} className="text-yellow-400 font-black px-0.5 hover:scale-150 inline-block transition">.</button>
            </p>
            <button onClick={() => trap('Still trapped! Look at the end of the sentence.')} className="w-full py-3 rounded-xl bg-blue-600 font-bold text-sm">
              Keep My Subscription
            </button>
          </div>
        )}

        {stage >= 5 && (
          <div className="text-center space-y-3 animate-pop-in">
            <div className="text-5xl">🏆</div>
            <h2 className="font-display text-2xl font-bold text-emerald-400">Subscription Canceled!</h2>
            <p className="text-xs text-zinc-300">
              You spotted confirmshaming, color misdirection, double negatives, fake urgency, and hidden exits.
            </p>
            <button onClick={() => setStage(0)} className="mt-2 px-4 py-2 rounded-xl bg-yellow-400 text-zinc-950 font-bold text-xs inline-flex items-center gap-1">
              <RotateCcw className="w-3.5 h-3.5" /> Replay
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DarkPatterns;
