import React, { useState } from 'react';
import { ShieldCheck, RotateCcw } from 'lucide-react';
import { sfx } from '../utils/audio';
import { Confetti } from '../components/Confetti';

const GRID_TRAFFIC = [
  { e: '🚦', ok: true }, { e: '🌳', ok: false }, { e: '🏠', ok: false },
  { e: '🚗', ok: false }, { e: '🚦', ok: true }, { e: '☁️', ok: false },
  { e: '🚲', ok: false }, { e: '🐈', ok: false }, { e: '🚦', ok: true },
];

const NotARobot: React.FC = () => {
  const [level, setLevel] = useState(1);
  const [dodgePos, setDodgePos] = useState({ x: 0, y: 0 });
  const [dodges, setDodges] = useState(0);
  const [selected, setSelected] = useState<number[]>([]);
  const [duckAngle, setDuckAngle] = useState(90);
  const [oddPick, setOddPick] = useState<number | null>(null);
  const [textVal, setTextVal] = useState('');
  const [sliderVal, setSliderVal] = useState(10);
  const [rhythm, setRhythm] = useState(0);
  const [existential, setExistential] = useState('');
  const [err, setErr] = useState('');
  const [confettiKey, setConfettiKey] = useState(0);

  const TOTAL = 8;

  const advance = () => {
    setErr('');
    sfx.success();
    if (level === TOTAL) {
      setConfettiKey((k) => k + 1);
    }
    setLevel((l) => l + 1);
  };

  const fail = (msg: string) => {
    setErr(msg);
    sfx.fail();
  };

  const restart = () => {
    setLevel(1);
    setDodgePos({ x: 0, y: 0 });
    setDodges(0);
    setSelected([]);
    setDuckAngle(90);
    setOddPick(null);
    setTextVal('');
    setSliderVal(10);
    setRhythm(0);
    setExistential('');
    setErr('');
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-10">
      <Confetti burstKey={confettiKey} />
      <div className="text-center mb-6">
        <h1 className="font-display text-3xl font-bold">I&apos;m Not a Robot</h1>
        <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mt-1">
          {level <= TOTAL ? `Verification Step ${level} of ${TOTAL}` : 'Certified Human'}
        </p>
      </div>

      <div className="bg-white border-2 border-slate-200 rounded-3xl p-6 shadow-lg min-h-[270px] flex flex-col justify-center">
        {level === 1 && (
          <div className="text-center space-y-4">
            <p className="text-sm font-semibold text-slate-600">Standard check. Click the checkbox.</p>
            <button
              onClick={advance}
              className="mx-auto flex items-center gap-3 px-6 py-4 rounded-xl border-2 border-slate-300 hover:border-blue-500 bg-slate-50 transition"
            >
              <span className="w-7 h-7 rounded border-2 border-slate-500 bg-white inline-block" />
              <span className="font-bold">I&apos;m not a robot</span>
            </button>
          </div>
        )}

        {level === 2 && (
          <div className="text-center space-y-4 h-48 relative">
            <p className="text-sm font-semibold text-slate-600">Click the checkbox again. (Wait, why is it nervous?)</p>
            <button
              onMouseEnter={() => {
                if (dodges < 4) {
                  setDodges((d) => d + 1);
                  setDodgePos({ x: (Math.random() - 0.5) * 200, y: (Math.random() - 0.5) * 90 });
                  sfx.pop();
                }
              }}
              onClick={advance}
              style={{ transform: `translate(${dodgePos.x}px, ${dodgePos.y}px)` }}
              className="mt-6 px-5 py-3 rounded-xl border-2 border-blue-500 bg-blue-50 font-bold text-sm transition-transform duration-150"
            >
              ☐ Catch me ({Math.max(0, 4 - dodges)} left)
            </button>
          </div>
        )}

        {level === 3 && (
          <div className="space-y-4">
            <p className="text-sm font-bold text-center">Select ALL squares containing traffic lights:</p>
            <div className="grid grid-cols-3 gap-2 max-w-[260px] mx-auto">
              {GRID_TRAFFIC.map((cell, i) => {
                const active = selected.includes(i);
                return (
                  <button
                    key={i}
                    onClick={() => {
                      sfx.click();
                      setSelected((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]));
                    }}
                    className={`h-20 rounded-xl text-3xl border-2 transition ${
                      active ? 'border-blue-600 bg-blue-50 scale-95' : 'border-slate-200 bg-slate-50'
                    }`}
                  >
                    {cell.e}
                  </button>
                );
              })}
            </div>
            <button
              onClick={() => {
                const correct = GRID_TRAFFIC.map((g, i) => (g.ok ? i : -1)).filter((x) => x >= 0);
                if (selected.length === correct.length && correct.every((c) => selected.includes(c))) advance();
                else fail('Nice try, toaster. Check EVERY traffic light.');
              }}
              className="w-full py-2.5 rounded-xl bg-blue-600 text-white font-bold text-sm"
            >
              Verify Selection
            </button>
          </div>
        )}

        {level === 4 && (
          <div className="text-center space-y-5">
            <p className="text-sm font-bold">Rotate the duck until it stands upright (0°):</p>
            <div className="text-7xl transition-transform duration-200 inline-block" style={{ transform: `rotate(${duckAngle}deg)` }}>
              🦆
            </div>
            <div className="flex justify-center gap-3">
              <button onClick={() => { setDuckAngle((a) => (a - 45 + 360) % 360); sfx.click(); }} className="px-4 py-2 rounded-xl bg-slate-100 font-bold text-sm">⟲ -45°</button>
              <button onClick={() => { setDuckAngle((a) => (a + 45) % 360); sfx.click(); }} className="px-4 py-2 rounded-xl bg-slate-100 font-bold text-sm">⟳ +45°</button>
            </div>
            <button
              onClick={() => (duckAngle === 0 ? advance() : fail('That duck is dizzy. Try 0°.'))}
              className="w-full py-2.5 rounded-xl bg-blue-600 text-white font-bold text-sm"
            >
              Submit Upright Duck
            </button>
          </div>
        )}

        {level === 5 && (
          <div className="space-y-4 text-center">
            <p className="text-sm font-bold">Spot the single imposter emoji:</p>
            <div className="grid grid-cols-5 gap-2 max-w-[280px] mx-auto">
              {Array.from({ length: 15 }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setOddPick(i);
                    if (i === 11) advance();
                    else fail('Nope! Look closer at the eyes.');
                  }}
                  className={`h-12 text-2xl rounded-xl border ${oddPick === i ? 'border-red-400 bg-red-50' : 'border-slate-200 hover:bg-slate-50'}`}
                >
                  {i === 11 ? '😀' : '😃'}
                </button>
              ))}
            </div>
          </div>
        )}

        {level === 6 && (
          <div className="space-y-4 text-center">
            <p className="text-sm font-bold">Type the wavy ancient text below:</p>
            <div className="font-mono text-3xl font-black italic tracking-[0.28em] text-slate-700 bg-slate-100 rounded-xl py-4 line-through decoration-blue-400/50 select-none skew-x-[-14deg]">
              H U M 4 N
            </div>
            <input
              value={textVal}
              onChange={(e) => setTextVal(e.target.value)}
              placeholder="No spaces..."
              className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-200 text-center font-mono font-bold outline-none focus:border-blue-500"
            />
            <button
              onClick={() => (textVal.trim().toUpperCase() === 'HUM4N' ? advance() : fail('Read carefully: H-U-M-4-N.'))}
              className="w-full py-2.5 rounded-xl bg-blue-600 text-white font-bold text-sm"
            >
              Confirm Text
            </button>
          </div>
        )}

        {level === 7 && (
          <div className="space-y-4 text-center">
            <p className="text-sm font-bold">Slide the peace bar to EXACTLY <strong>73%</strong>:</p>
            <input
              type="range"
              min={0}
              max={100}
              value={sliderVal}
              onChange={(e) => setSliderVal(Number(e.target.value))}
              className="w-full accent-blue-600"
            />
            <div className="font-mono text-2xl font-bold">{sliderVal}%</div>
            <button
              onClick={() => (sliderVal === 73 ? advance() : fail('Humans have steady hands. Hit 73 exactly!'))}
              className="w-full py-2.5 rounded-xl bg-blue-600 text-white font-bold text-sm"
            >
              Lock It In
            </button>
          </div>
        )}

        {level === 8 && (
          <div className="space-y-4 text-center">
            <p className="text-sm font-bold">Final Question: Why does toast always fall butter-side down?</p>
            <div className="grid gap-2">
              {['Because of gravity & spin height', 'Because the universe enjoys mild drama', 'To keep the dog employed'].map((ans) => (
                <button
                  key={ans}
                  onClick={() => { setExistential(ans); sfx.click(); }}
                  className={`p-3 rounded-xl border-2 text-xs font-bold transition ${
                    existential === ans ? 'border-blue-600 bg-blue-50' : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {ans}
                </button>
              ))}
            </div>
            <button
              onClick={() => {
                if (!existential) fail('Pick any human-sounding answer!');
                else {
                  setRhythm(rhythm + 1);
                  advance();
                }
              }}
              className="w-full py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-sm"
            >
              Prove My Humanity
            </button>
          </div>
        )}

        {level > TOTAL && (
          <div className="text-center space-y-3 py-4 animate-pop-in">
            <ShieldCheck className="w-16 h-16 text-emerald-500 mx-auto" />
            <h2 className="font-display text-2xl font-bold">Confirmed: 99.2% Human</h2>
            <p className="text-sm text-slate-600">You passed every absurd test. (We&apos;re still watching your duck skills.)</p>
            <button onClick={restart} className="mt-2 px-5 py-2.5 rounded-xl bg-[#111318] text-white text-xs font-bold inline-flex items-center gap-1.5">
              <RotateCcw className="w-3.5 h-3.5" /> Test Again
            </button>
          </div>
        )}

        {err && <div className="mt-4 text-center text-xs font-bold text-red-600 animate-shake">{err}</div>}
      </div>
    </div>
  );
};

export default NotARobot;
