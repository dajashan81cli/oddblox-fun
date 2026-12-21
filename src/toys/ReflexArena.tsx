import React, { useRef, useState } from 'react';
import { sfx } from '../utils/audio';

const SENTENCE = 'The quick galaxy phone snaps crisp moon photos with one clever tap.';

const ReflexArena: React.FC = () => {
  const [tab, setTab] = useState<'reaction' | 'aim' | 'typing'>('reaction');

  // Reaction state
  const [rPhase, setRPhase] = useState<'idle' | 'wait' | 'go' | 'done' | 'early'>('idle');
  const [rMs, setRMs] = useState<number | null>(null);
  const startRef = useRef(0);
  const tRef = useRef<number | null>(null);

  // Aim state
  const [aimPos, setAimPos] = useState({ x: 50, y: 50 });
  const [aimHits, setAimHits] = useState(0);
  const [aimActive, setAimActive] = useState(false);
  const [aimStart, setAimStart] = useState(0);
  const [aimResult, setAimResult] = useState<number | null>(null);

  // Typing state
  const [typed, setTyped] = useState('');
  const [typeStart, setTypeStart] = useState<number | null>(null);
  const [wpm, setWpm] = useState<number | null>(null);

  const startReaction = () => {
    setRPhase('wait');
    setRMs(null);
    tRef.current = window.setTimeout(() => {
      startRef.current = performance.now();
      setRPhase('go');
      sfx.pop();
    }, 1500 + Math.random() * 2500);
  };

  const clickReaction = () => {
    if (rPhase === 'wait') {
      if (tRef.current) clearTimeout(tRef.current);
      setRPhase('early');
      sfx.fail();
    } else if (rPhase === 'go') {
      const ms = Math.round(performance.now() - startRef.current);
      setRMs(ms);
      setRPhase('done');
      sfx.success();
    } else {
      startReaction();
    }
  };

  const hitTarget = () => {
    sfx.snap();
    if (!aimActive) {
      setAimActive(true);
      setAimHits(1);
      setAimResult(null);
      setAimStart(performance.now());
      setAimPos({ x: 12 + Math.random() * 76, y: 15 + Math.random() * 70 });
      return;
    }
    if (aimHits + 1 >= 10) {
      setAimActive(false);
      setAimResult(Math.round((performance.now() - aimStart) / 10));
      setAimHits(0);
      sfx.success();
    } else {
      setAimHits((h) => h + 1);
      setAimPos({ x: 12 + Math.random() * 76, y: 15 + Math.random() * 70 });
    }
  };

  const onType = (val: string) => {
    if (!typeStart && val.length > 0) setTypeStart(performance.now());
    setTyped(val);
    if (val === SENTENCE && typeStart) {
      const mins = (performance.now() - typeStart) / 60000;
      const words = SENTENCE.split(' ').length;
      setWpm(Math.round(words / mins));
      sfx.success();
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 text-center">
      <span className="inline-block px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800 text-[11px] font-bold uppercase tracking-wider mb-1">
        New Original
      </span>
      <h1 className="font-display text-3xl sm:text-4xl font-bold">Reflex Arena</h1>
      <div className="flex justify-center gap-2 mt-4 mb-6">
        {([['reaction', '⚡ Reaction Speed'], ['aim', '🎯 Aim Targets'], ['typing', '⌨️ Typing Sprint']] as const).map(([id, label]) => (
          <button
            key={id}
            onClick={() => { setTab(id); sfx.click(); }}
            className={`px-4 py-2 rounded-xl text-xs font-bold border transition ${
              tab === id ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'reaction' && (
        <button
          onClick={clickReaction}
          className={`w-full h-80 rounded-3xl font-display font-bold text-3xl text-white shadow-xl transition-colors ${
            rPhase === 'go' ? 'bg-emerald-500' : rPhase === 'wait' ? 'bg-red-600' : rPhase === 'early' ? 'bg-amber-600' : 'bg-blue-600'
          }`}
        >
          {rPhase === 'idle' && 'Click to Start Reaction Test'}
          {rPhase === 'wait' && 'Wait for Green...'}
          {rPhase === 'go' && 'CLICK NOW!'}
          {rPhase === 'early' && 'Too early! Click to retry'}
          {rPhase === 'done' && `${rMs} ms — Click to go again!`}
        </button>
      )}

      {tab === 'aim' && (
        <div className="bg-slate-950 rounded-3xl h-80 relative overflow-hidden shadow-xl border-2 border-slate-800">
          <div className="absolute top-3 left-4 font-mono text-xs font-bold text-sky-300">
            {aimActive ? `Target ${aimHits} / 10` : aimResult ? `Average: ${aimResult} ms per target!` : 'Hit 10 targets as fast as possible!'}
          </div>
          <button
            onClick={hitTarget}
            style={{ left: `${aimPos.x}%`, top: `${aimPos.y}%`, transform: 'translate(-50%, -50%)' }}
            className="absolute w-14 h-14 rounded-full bg-red-500 border-4 border-white shadow-lg flex items-center justify-center text-white font-black text-xs hover:scale-105 transition-transform"
          >
            🎯
          </button>
        </div>
      )}

      {tab === 'typing' && (
        <div className="bg-white border-2 border-slate-900 rounded-3xl p-6 shadow-xl text-left space-y-4">
          <div className="font-mono text-lg font-bold leading-relaxed select-none">
            {SENTENCE.split('').map((ch, i) => (
              <span
                key={i}
                className={
                  i >= typed.length ? 'text-slate-400' : typed[i] === ch ? 'text-emerald-600' : 'text-red-600 bg-red-100'
                }
              >
                {ch}
              </span>
            ))}
          </div>
          <input
            value={typed}
            onChange={(e) => onType(e.target.value)}
            placeholder="Start typing the sentence above..."
            className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 font-mono text-sm outline-none focus:border-blue-500"
          />
          {wpm !== null && (
            <div className="flex items-center justify-between p-4 rounded-2xl bg-emerald-50 border border-emerald-300">
              <span className="font-display text-2xl font-bold text-emerald-900">⚡ {wpm} WPM!</span>
              <button onClick={() => { setTyped(''); setTypeStart(null); setWpm(null); }} className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold">
                Try Again
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ReflexArena;
