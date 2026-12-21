import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { sfx } from '../utils/audio';
import { ShareButton } from '../components/ShareButton';

interface Dilemma {
  title: string;
  setup: string;
  nothingLabel: string;
  pullLabel: string;
  nothingIcon: string;
  pullIcon: string;
  pullPct: number;
  nothingNote: string;
  pullNote: string;
}

const DILEMMAS: Dilemma[] = [
  {
    title: 'The Original',
    setup: 'A runaway trolley speeds toward 5 people. Pull the lever to divert it onto 1 person.',
    nothingLabel: 'Do nothing (5 hit)',
    pullLabel: 'Pull lever (1 hit)',
    nothingIcon: '🧍🧍🧍🧍🧍',
    pullIcon: '🧍',
    pullPct: 79,
    nothingNote: 'Pure deontology. Hands technically clean.',
    pullNote: 'Classic utilitarianism. You saved 4 lives net.',
  },
  {
    title: 'The Best Friend',
    setup: '5 strangers are on the main track. Your best friend is on the side track.',
    nothingLabel: 'Save best friend',
    pullLabel: 'Save 5 strangers',
    nothingIcon: '🧍🧍🧍🧍🧍',
    pullIcon: '🫂',
    pullPct: 38,
    nothingNote: 'Loyalty > math. Respectable (and terrifying).',
    pullNote: 'Brutal objectivity. You probably do not get invited to brunch.',
  },
  {
    title: 'The Rich Guy',
    setup: '5 ordinary people vs. 1 billionaire offering you $10 million to pull the lever.',
    nothingLabel: 'Refuse bribe (5 hit)',
    pullLabel: 'Take $10M (1 hit)',
    nothingIcon: '🧍🧍🧍🧍🧍',
    pullIcon: '🤑💰',
    pullPct: 68,
    nothingNote: 'Wait — you refused to save 5 people AND turned down $10M?',
    pullNote: 'Win-win for everyone except the guy tying himself to tracks.',
  },
  {
    title: 'Five Clones of You',
    setup: 'The trolley heads toward 5 identical clones of you vs. 1 guy who invented pop-up ads.',
    nothingLabel: 'Lose 5 Yous',
    pullLabel: 'Eliminate pop-up ads',
    nothingIcon: '🧑🧑🧑🧑🧑',
    pullIcon: '🪟',
    pullPct: 91,
    nothingNote: 'Bold humility. Humanity remembers your sacrifice.',
    pullNote: 'The global internet just threw a parade in your honor.',
  },
  {
    title: 'Your Phone Collection',
    setup: 'No humans harmed! Just your unsaved Galaxy phone with 12,000 photos vs. a random priceless vase.',
    nothingLabel: 'Crush my phone',
    pullLabel: 'Crush museum vase',
    nothingIcon: '📱',
    pullIcon: '🏺',
    pullPct: 74,
    nothingNote: 'Time to finally check if cloud backup was enabled.',
    pullNote: 'Art is temporary. Your cat memes are eternal.',
  },
  {
    title: 'The Eternal Loop',
    setup: 'Diverting sends the trolley into a cool loop-de-loop that scares everyone slightly more.',
    nothingLabel: 'Normal track',
    pullLabel: 'Cool loop-de-loop',
    nothingIcon: '😐',
    pullIcon: '🎢',
    pullPct: 86,
    nothingNote: 'Boring choice. Zero cinematic flair.',
    pullNote: 'Honestly it made the morning commute thrilling.',
  },
  {
    title: 'The Sentient Roomba',
    setup: 'A trolley approaches 2 lazy humans vs. 1 hardworking Roomba with googly eyes named Gerald.',
    nothingLabel: 'Save Gerald',
    pullLabel: 'Save the humans',
    nothingIcon: '🧍🧍',
    pullIcon: '🤖',
    pullPct: 44,
    nothingNote: 'Gerald survived and swept up the confetti.',
    pullNote: 'Cold-blooded. Gerald only ever wanted crumbs.',
  },
  {
    title: 'Mystery Lever',
    setup: 'One track has 1 duck. The other track is hidden inside a giant mystery cardboard box.',
    nothingLabel: 'Mystery box',
    pullLabel: 'Definitely 1 duck',
    nothingIcon: '📦',
    pullIcon: '🦆',
    pullPct: 33,
    nothingNote: 'It contained 4,000 packing peanuts. Safe!',
    pullNote: 'The duck dodged it anyway. Ducks are unstoppable.',
  },
  {
    title: 'Spoilers Forever',
    setup: '5 movie fans who love chatting during films vs. 1 guy who always texts "k."',
    nothingLabel: 'Hit talkers',
    pullLabel: 'Hit "k." texter',
    nothingIcon: '🍿🍿',
    pullIcon: '💬',
    pullPct: 29,
    nothingNote: 'Cinema peace restored worldwide.',
    pullNote: 'k.',
  },
  {
    title: 'Reply-All Corporate',
    setup: 'The trolley hits 1 innocent intern vs. 50 executives about to send a 1,000-person Reply-All email.',
    nothingLabel: 'Spare intern',
    pullLabel: 'Stop Reply-All',
    nothingIcon: '👨‍💻',
    pullIcon: '📧🔥',
    pullPct: 62,
    nothingNote: 'The intern lives! Prepare for 400 "Please remove me" emails.',
    pullNote: 'IT departments worldwide wept tears of pure gratitude.',
  },
  {
    title: 'Time Traveler Test',
    setup: 'One track deletes the 3.5mm headphone jack from history. The other deletes removable batteries.',
    nothingLabel: 'Lose headphone jack',
    pullLabel: 'Lose swappable battery',
    nothingIcon: '🎧',
    pullIcon: '🔋',
    pullPct: 49,
    nothingNote: 'Welcome back to dongle civilization.',
    pullNote: 'At least wired earbuds still plug right in!',
  },
  {
    title: 'The Trolley Itself',
    setup: 'Pulling the lever stops the trolley softly forever — you just have to admit you were wrong once online.',
    nothingLabel: 'Never admit it',
    pullLabel: 'Say "good point"',
    nothingIcon: '😤',
    pullIcon: '⌨️',
    pullPct: 31,
    nothingNote: 'Unbreakable ego. Classic internet.',
    pullNote: 'You unlocked inner peace. Rare achievement!',
  },
];

const TrolleyProblems: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<'nothing' | 'pull' | null>(null);
  const [pulls, setPulls] = useState(0);
  const [history, setHistory] = useState<Array<'nothing' | 'pull'>>([]);
  const [done, setDone] = useState(false);

  const cur = DILEMMAS[idx];

  const choose = (choice: 'nothing' | 'pull') => {
    if (picked) return;
    setPicked(choice);
    sfx.lever();
    if (choice === 'pull') setPulls((p) => p + 1);
    setHistory((h) => [...h, choice]);
  };

  const next = () => {
    if (idx + 1 >= DILEMMAS.length) {
      setDone(true);
      sfx.success();
    } else {
      setIdx((i) => i + 1);
      setPicked(null);
      sfx.click();
    }
  };

  const restart = () => {
    setIdx(0);
    setPicked(null);
    setPulls(0);
    setHistory([]);
    setDone(false);
    sfx.click();
  };

  const alignment =
    pulls >= 9
      ? 'Chaos Lever Enthusiast'
      : pulls >= 6
      ? 'Pragmatic Utilitarian'
      : pulls >= 3
      ? 'Balanced Bystander'
      : 'Pure Hands Deontologist';

  if (done) {
    return (
      <div className="max-w-xl mx-auto px-4 py-10 text-center">
        <div className="bg-white border-2 border-slate-900 rounded-3xl p-8 shadow-[8px_8px_0_#111318]">
          <div className="text-xs font-mono font-bold uppercase tracking-widest text-red-600">Moral Receipt</div>
          <h1 className="font-display text-3xl font-bold mt-2">{alignment}</h1>
          <p className="text-slate-600 text-sm mt-2">
            You pulled the lever <strong>{pulls}</strong> out of <strong>{DILEMMAS.length}</strong> times ({Math.round((pulls / DILEMMAS.length) * 100)}%).
          </p>
          <div className="flex flex-wrap justify-center gap-1.5 my-5">
            {history.map((h, i) => (
              <span
                key={i}
                className={`px-2 py-1 rounded-md font-mono text-[10px] font-bold ${
                  h === 'pull' ? 'bg-red-100 text-red-800' : 'bg-slate-100 text-slate-700'
                }`}
              >
                #{i + 1} {h === 'pull' ? 'PULL' : 'WAIT'}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            <button onClick={restart} className="px-6 py-2.5 rounded-xl bg-[#111318] text-white font-bold text-xs inline-flex items-center gap-2">
              <RotateCcw className="w-4 h-4" /> Play Again
            </button>
            <ShareButton
              label="Share Receipt"
              text={`My Moral Receipt on oddblox.fun: ${alignment} (pulled ${pulls}/${DILEMMAS.length} levers)!`}
              className="bg-red-600 hover:bg-red-700 text-white"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-3">
        <span>LEVEL {idx + 1} / {DILEMMAS.length}</span>
        <span>Levers Pulled: {pulls}</span>
      </div>

      <div className="bg-white border-2 border-slate-900 rounded-3xl p-6 shadow-[6px_6px_0_#111318]">
        <h1 className="font-display text-2xl sm:text-3xl font-bold">{cur.title}</h1>
        <p className="text-slate-600 text-sm sm:text-base mt-1.5">{cur.setup}</p>

        {/* Animated SVG Track */}
        <svg viewBox="0 0 640 240" className="w-full h-auto my-5 rounded-2xl bg-slate-50 border border-slate-200">
          {/* Upper Track */}
          <path d="M 190 135 Q 270 135 320 68 L 620 68" fill="none" stroke={picked === 'pull' ? '#dc2626' : '#94a3b8'} strokeWidth="8" strokeLinecap="round" />
          {/* Lower Main Track */}
          <path d="M 20 135 L 620 135" fill="none" stroke={picked === 'nothing' ? '#dc2626' : '#475569'} strokeWidth="8" strokeLinecap="round" />
          {/* Trolley */}
          <g
            style={{
              transition: 'transform 0.7s cubic-bezier(0.3, 0.8, 0.2, 1)',
              transform:
                picked === 'pull'
                  ? 'translate(370px, -67px)'
                  : picked === 'nothing'
                  ? 'translate(370px, 0px)'
                  : 'translate(0px, 0px)',
            }}
          >
            <rect x="40" y="84" width="96" height="48" rx="10" fill="#dc2626" stroke="#111827" strokeWidth="3" />
            <rect x="52" y="94" width="20" height="16" rx="3" fill="#fef2f2" />
            <rect x="78" y="94" width="20" height="16" rx="3" fill="#fef2f2" />
            <rect x="104" y="94" width="20" height="16" rx="3" fill="#fef2f2" />
            <circle cx="62" cy="136" r="8" fill="#111827" />
            <circle cx="114" cy="136" r="8" fill="#111827" />
          </g>
          {/* Targets */}
          <text x="540" y="56" textAnchor="middle" fontSize="28">{cur.pullIcon}</text>
          <text x="525" y="182" textAnchor="middle" fontSize="26">{cur.nothingIcon}</text>
          {/* Lever */}
          <g transform="translate(182 185)">
            <rect x="-12" y="16" width="24" height="10" rx="4" fill="#1f2937" />
            <line
              x1="0"
              y1="16"
              x2={picked === 'pull' ? 20 : -14}
              y2="-14"
              stroke="#dc2626"
              strokeWidth="6"
              strokeLinecap="round"
              style={{ transition: 'all 0.25s ease' }}
            />
            <circle cx={picked === 'pull' ? 20 : -14} cy="-14" r="6" fill="#111827" style={{ transition: 'all 0.25s ease' }} />
          </g>
        </svg>

        {!picked ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              onClick={() => choose('nothing')}
              className="py-4 px-5 rounded-2xl border-2 border-slate-300 bg-slate-50 hover:border-slate-900 font-bold text-sm transition"
            >
              {cur.nothingLabel}
            </button>
            <button
              onClick={() => choose('pull')}
              className="py-4 px-5 rounded-2xl border-2 border-red-600 bg-red-600 text-white hover:bg-red-700 font-bold text-sm transition"
            >
              Pull the Lever — {cur.pullLabel}
            </button>
          </div>
        ) : (
          <div className="space-y-4 animate-pop-in">
            <div className="p-4 rounded-2xl bg-slate-100 text-sm">
              <div className="font-bold text-slate-900">
                {picked === 'pull' ? cur.pullNote : cur.nothingNote}
              </div>
              <div className="mt-3 flex h-4 rounded-full overflow-hidden font-mono text-[10px] font-bold">
                <div className="bg-red-600 text-white flex items-center justify-center" style={{ width: `${cur.pullPct}%` }}>
                  {cur.pullPct}% pulled
                </div>
                <div className="bg-slate-400 text-white flex items-center justify-center" style={{ width: `${100 - cur.pullPct}%` }}>
                  {100 - cur.pullPct}%
                </div>
              </div>
            </div>
            <button
              onClick={next}
              className="w-full py-3.5 rounded-2xl bg-[#111318] text-white font-bold text-sm hover:opacity-90 transition"
            >
              {idx + 1 >= DILEMMAS.length ? 'See My Moral Receipt →' : 'Next Dilemma →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrolleyProblems;
