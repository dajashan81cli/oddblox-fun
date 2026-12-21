import React, { useState } from 'react';
import { Plus, Check } from 'lucide-react';
import { loadStorage, saveStorage } from '../utils/storage';
import { sfx } from '../utils/audio';

const DEFAULT_ITEMS = [
  'Be born', 'Take first steps', 'Say first word', 'Learn to ride a bike', 'Lose a baby tooth',
  'Make a best friend', 'Learn to swim', 'Stay up past midnight', 'Play in the snow', 'Break a bone',
  'Get your first phone', 'Stay awake all night', 'Cook a meal alone', 'Go on a rollercoaster', 'Build a fort',
  'Win a trophy or medal', 'Have a crush', 'Graduate school', 'Learn a musical instrument', 'Speak in front of a crowd',
  'Travel to another country', 'Fly on an airplane', 'See the ocean', 'Watch a total eclipse', 'Spot a shooting star',
  'Climb a mountain', 'Go camping under the stars', 'Adopt a pet', 'Learn to drive', 'Earn your first paycheck',
  'Live on your own', 'Attend a live concert', 'Run a 5K', 'Write a song or story', 'Pull a harmless prank',
  'Build something from scratch', 'Read a book in one sitting', 'Go viral (or close!)', 'Eat spicy food & regret it', 'Bake bread from scratch',
  'See the Northern Lights', 'Meet someone famous', 'Vote in an election', 'Volunteer for a cause', 'Go on a solo trip',
  'Learn a second language', 'Watch the sunrise after a long night', 'Take a road trip', 'Swim in a waterfall', 'Try scuba diving',
  'Solve a Rubik’s cube', 'Build a custom PC', 'Own a dream gadget', 'Plant a tree', 'Forgive someone deeply',
  'Teach someone a new skill', 'Fall in love', 'Host a dinner party', 'Try a completely new career', 'Save up an emergency fund',
  'Have zero unread emails', 'Make your parents proud', 'Dance in the rain', 'Keep a journal for a year', 'Turn 50',
  'Look back and smile',
];

const LifeChecklist: React.FC = () => {
  const [customItems, setCustomItems] = useState<string[]>(() => loadStorage('checklist_custom', []));
  const [checked, setChecked] = useState<string[]>(() => loadStorage('checklist_done', ['Be born']));
  const [draft, setDraft] = useState('');

  const all = [...DEFAULT_ITEMS, ...customItems];

  const toggle = (item: string) => {
    const next = checked.includes(item) ? checked.filter((x) => x !== item) : [...checked, item];
    setChecked(next);
    saveStorage('checklist_done', next);
    sfx.pop();
  };

  const addItem = (e: React.FormEvent) => {
    e.preventDefault();
    const v = draft.trim();
    if (!v || all.includes(v)) return;
    const next = [...customItems, v];
    setCustomItems(next);
    saveStorage('checklist_custom', next);
    setDraft('');
    sfx.success();
  };

  const pct = Math.round((checked.length / Math.max(1, all.length)) * 100);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="text-center mb-6">
        <h1 className="font-display text-4xl font-bold">Life Checklist</h1>
        <p className="text-slate-600 text-sm mt-1">
          How many milestones have you unlocked? Progress saves automatically in your browser.
        </p>
        <div className="max-w-md mx-auto mt-4">
          <div className="flex justify-between font-mono text-xs font-bold text-emerald-800 mb-1">
            <span>{checked.length} / {all.length} completed</span>
            <span>{pct}%</span>
          </div>
          <div className="h-3 rounded-full bg-emerald-100 overflow-hidden">
            <div className="h-full bg-emerald-600 transition-all duration-300" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>

      <form onSubmit={addItem} className="max-w-md mx-auto flex gap-2 mb-6">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Add your own bucket-list item..."
          className="flex-1 px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm outline-none focus:border-emerald-500"
        />
        <button type="submit" className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center gap-1">
          <Plus className="w-4 h-4" /> Add
        </button>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
        {all.map((item) => {
          const done = checked.includes(item);
          return (
            <button
              key={item}
              onClick={() => toggle(item)}
              className={`p-3.5 rounded-2xl border-2 text-left flex items-center gap-3 transition ${
                done ? 'bg-emerald-50 border-emerald-500 text-emerald-950' : 'bg-white border-slate-200 hover:border-slate-400'
              }`}
            >
              <span className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 ${done ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-slate-300'}`}>
                {done && <Check className="w-4 h-4" />}
              </span>
              <span className={`text-sm font-semibold ${done ? 'line-through opacity-75' : ''}`}>{item}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default LifeChecklist;
