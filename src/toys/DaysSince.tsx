import React, { useState } from 'react';
import { Plus, RotateCcw } from 'lucide-react';
import { loadStorage, saveStorage } from '../utils/storage';
import { sfx } from '../utils/audio';
import { Confetti } from '../components/Confetti';

interface Tracker {
  id: string;
  label: string;
  days: number;
  lastReset: string;
}

const DEFAULTS: Tracker[] = [
  { id: 't1', label: 'A Reply-All email apocalypse', days: 4, lastReset: 'Never (miracle)' },
  { id: 't2', label: 'Someone accidentally pressed Bixby', days: 0, lastReset: 'Just now' },
  { id: 't3', label: 'Dropped phone face-down on tile', days: 19, lastReset: 'Last month' },
  { id: 't4', label: 'Printer refused to print for no reason', days: 1, lastReset: 'Yesterday' },
];

const DaysSince: React.FC = () => {
  const [items, setItems] = useState<Tracker[]>(() => loadStorage('days_since_list', DEFAULTS));
  const [draft, setDraft] = useState('');
  const [confettiKey, setConfettiKey] = useState(0);

  const persist = (next: Tracker[]) => {
    setItems(next);
    saveStorage('days_since_list', next);
  };

  const resetItem = (id: string) => {
    sfx.fail();
    setConfettiKey((k) => k + 1);
    persist(items.map((t) => (t.id === id ? { ...t, days: 0, lastReset: new Date().toLocaleTimeString() } : t)));
  };

  const bump = (id: string) => {
    sfx.pop();
    persist(items.map((t) => (t.id === id ? { ...t, days: t.days + 1 } : t)));
  };

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    persist([{ id: `c-${Date.now()}`, label: draft.trim(), days: 0, lastReset: 'Created today' }, ...items]);
    setDraft('');
    sfx.success();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Confetti burstKey={confettiKey} count={25} />
      <div className="text-center mb-6">
        <h1 className="font-display text-4xl font-bold">Days Since Incident</h1>
        <p className="text-slate-600 text-sm mt-1">Customizable flip-sign boards for everyday chaos.</p>
      </div>

      <form onSubmit={add} className="max-w-md mx-auto flex gap-2 mb-6">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="New incident label..."
          className="flex-1 px-4 py-2 rounded-xl border-2 border-amber-400 bg-white text-sm outline-none"
        />
        <button type="submit" className="px-4 py-2 rounded-xl bg-amber-500 text-amber-950 font-black text-xs flex items-center gap-1">
          <Plus className="w-4 h-4" /> Add Sign
        </button>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {items.map((t) => (
          <div key={t.id} className="bg-amber-300 border-4 border-amber-950 rounded-3xl p-5 shadow-[6px_6px_0_#451a03] text-center">
            <div className="text-[11px] font-black uppercase tracking-widest text-amber-950">This workplace has gone</div>
            <div className="my-3 inline-block bg-slate-950 text-amber-300 font-mono text-6xl font-extrabold px-6 py-2 rounded-2xl shadow-inner">
              {t.days}
            </div>
            <div className="text-xs font-black uppercase tracking-wider text-amber-950">days without</div>
            <div className="font-display text-xl font-bold text-slate-950 mt-1">{t.label}</div>
            <div className="text-[10px] font-bold text-amber-900/75 mt-1">Last reset: {t.lastReset}</div>
            <div className="flex justify-center gap-2 mt-4">
              <button onClick={() => bump(t.id)} className="px-4 py-2 rounded-xl bg-white text-slate-950 font-bold text-xs border border-amber-900/30">
                +1 Safe Day
              </button>
              <button onClick={() => resetItem(t.id)} className="px-4 py-2 rounded-xl bg-red-600 text-white font-bold text-xs inline-flex items-center gap-1">
                <RotateCcw className="w-3.5 h-3.5" /> Reset to 0
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DaysSince;
