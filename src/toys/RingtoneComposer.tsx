import React, { useEffect, useState } from 'react';
import { Play, Square, Trash2 } from 'lucide-react';
import { playTone } from '../utils/audio';

const NOTES = [
  { label: 'C5', freq: 523.25 },
  { label: 'A4', freq: 440.0 },
  { label: 'G4', freq: 392.0 },
  { label: 'F4', freq: 349.23 },
  { label: 'E4', freq: 329.63 },
  { label: 'D4', freq: 293.66 },
  { label: 'C4', freq: 261.63 },
];

const STEPS = 16;

function makeEmpty(): boolean[][] {
  return NOTES.map(() => Array(STEPS).fill(false));
}

function makePreset(type: 'galaxy' | 'retro' | 'alarm'): boolean[][] {
  const g = makeEmpty();
  if (type === 'galaxy') {
    [[4, 0], [2, 2], [1, 4], [0, 6], [2, 8], [4, 10], [5, 12], [6, 14]].forEach(([r, c]) => (g[r][c] = true));
  } else if (type === 'retro') {
    [[0, 0], [2, 1], [4, 2], [2, 3], [1, 4], [3, 6], [0, 8], [2, 10], [4, 11], [2, 12], [1, 14]].forEach(([r, c]) => (g[r][c] = true));
  } else {
    [[0, 0], [0, 2], [0, 4], [2, 6], [0, 8], [0, 10], [1, 12], [1, 14]].forEach(([r, c]) => (g[r][c] = true));
  }
  return g;
}

const RingtoneComposer: React.FC = () => {
  const [grid, setGrid] = useState<boolean[][]>(() => makePreset('galaxy'));
  const [playing, setPlaying] = useState(false);
  const [step, setStep] = useState(-1);
  const [bpm, setBpm] = useState(140);
  const [wave, setWave] = useState<OscillatorType>('triangle');

  useEffect(() => {
    if (!playing) {
      setStep(-1);
      return;
    }
    const ms = (60 / bpm / 2) * 1000;
    let cur = 0;
    const t = setInterval(() => {
      setStep(cur);
      grid.forEach((row, r) => {
        if (row[cur]) playTone(NOTES[r].freq, Math.min(0.24, ms / 1000 * 1.4), wave, 0.08);
      });
      cur = (cur + 1) % STEPS;
    }, ms);
    return () => clearInterval(t);
  }, [playing, bpm, wave, grid]);

  const toggle = (r: number, c: number) => {
    setGrid((prev) => prev.map((row, ri) => (ri === r ? row.map((v, ci) => (ci === c ? !v : v)) : row)));
    if (!grid[r][c]) playTone(NOTES[r].freq, 0.14, wave, 0.08);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-fuchsia-100 text-fuchsia-800 text-[11px] font-bold uppercase tracking-wider mb-1">
            New Original
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold">Ringtone Composer</h1>
          <p className="text-slate-600 text-sm">Program classic flip-phone & Galaxy chime loops on a 16-step synth sequencer.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button onClick={() => setPlaying((p) => !p)} className={`px-5 py-2.5 rounded-xl font-bold text-xs text-white flex items-center gap-1.5 ${playing ? 'bg-red-600' : 'bg-indigo-600'}`}>
            {playing ? <Square className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            {playing ? 'Stop' : 'Play Loop'}
          </button>
          <button onClick={() => setGrid(makePreset('galaxy'))} className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold">Galaxy Chime</button>
          <button onClick={() => setGrid(makePreset('retro'))} className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold">Flip Phone</button>
          <button onClick={() => setGrid(makePreset('alarm'))} className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold">7AM Alarm</button>
          <button onClick={() => setGrid(makeEmpty())} className="px-3 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold"><Trash2 className="w-3.5 h-3.5" /></button>
        </div>
      </div>

      <div className="bg-slate-950 rounded-3xl p-5 shadow-2xl overflow-x-auto">
        <div className="flex flex-wrap items-center gap-4 mb-4 text-xs text-white">
          <label className="flex items-center gap-2 font-bold">
            BPM <input type="range" min={80} max={220} value={bpm} onChange={(e) => setBpm(Number(e.target.value))} className="accent-pink-400" />
            <span className="font-mono text-pink-300 w-8">{bpm}</span>
          </label>
          <div className="flex gap-1.5">
            {(['triangle', 'square', 'sine', 'sawtooth'] as OscillatorType[]).map((w) => (
              <button
                key={w}
                onClick={() => setWave(w)}
                className={`px-2.5 py-1 rounded-lg capitalize font-bold ${wave === w ? 'bg-pink-500 text-white' : 'bg-white/10 text-slate-300'}`}
              >
                {w}
              </button>
            ))}
          </div>
        </div>

        <div className="min-w-[660px] space-y-1.5">
          {NOTES.map((note, r) => (
            <div key={note.label} className="flex items-center gap-1.5">
              <div className="w-9 font-mono text-xs font-bold text-indigo-300 text-right pr-1">{note.label}</div>
              {Array.from({ length: STEPS }).map((_, c) => {
                const on = grid[r][c];
                const isNow = step === c;
                return (
                  <button
                    key={c}
                    onClick={() => toggle(r, c)}
                    className={`flex-1 h-9 rounded-lg transition border ${
                      on
                        ? 'bg-gradient-to-br from-pink-500 to-violet-500 border-pink-300 shadow-[0_0_12px_rgba(236,72,153,0.5)]'
                        : isNow
                        ? 'bg-white/25 border-white/50'
                        : c % 4 === 0
                        ? 'bg-white/10 border-white/10'
                        : 'bg-white/5 border-white/5'
                    } ${isNow && on ? 'scale-110' : ''}`}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RingtoneComposer;
