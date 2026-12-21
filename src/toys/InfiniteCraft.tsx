import React, { useMemo, useState } from 'react';
import { Trash2, Search, Sparkles, RotateCcw } from 'lucide-react';
import { loadStorage, saveStorage } from '../utils/storage';
import { sfx } from '../utils/audio';

interface ElementItem {
  name: string;
  emoji: string;
  isFirst?: boolean;
}

const STARTERS: ElementItem[] = [
  { name: 'Water', emoji: '💧' },
  { name: 'Fire', emoji: '🔥' },
  { name: 'Wind', emoji: '💨' },
  { name: 'Earth', emoji: '🌍' },
];

// Normalized alphabetical key "a|b" -> [name, emoji]
const RECIPES: Record<string, [string, string]> = {
  'fire|water': ['Steam', '♨️'],
  'earth|water': ['Plant', '🌱'],
  'earth|fire': ['Lava', '🌋'],
  'earth|wind': ['Dust', '🌫️'],
  'water|wind': ['Wave', '🌊'],
  'fire|wind': ['Smoke', '💨'],
  'water|water': ['Lake', '🏞️'],
  'fire|fire': ['Volcano', '🌋'],
  'earth|earth': ['Mountain', '⛰️'],
  'wind|wind': ['Tornado', '🌪️'],
  'lake|water': ['Ocean', '🌊'],
  'earth|lava': ['Stone', '🪨'],
  'lava|water': ['Obsidian', '🖤'],
  'fire|stone': ['Metal', '⚙️'],
  'dust|water': ['Mud', '🟫'],
  'fire|mud': ['Brick', '🧱'],
  'brick|brick': ['House', '🏠'],
  'house|house': ['City', '🏙️'],
  'city|city': ['Country', '🗺️'],
  'plant|water': ['Swamp', '🐊'],
  'plant|plant': ['Tree', '🌳'],
  'tree|tree': ['Forest', '🌲'],
  'fire|plant': ['Ash', '⚫'],
  'stone|wind': ['Sand', '🏖️'],
  'fire|sand': ['Glass', '🪟'],
  'glass|sand': ['Hourglass', '⏳'],
  'metal|water': ['Rust', '🟠'],
  'fire|metal': ['Engine', '🚂'],
  'earth|plant': ['Flower', '🌸'],
  'dust|fire': ['Gunpowder', '💥'],
  'fire|gunpowder': ['Explosion', '💣'],
  'cloud|water': ['Rain', '🌧️'],
  'steam|wind': ['Cloud', '☁️'],
  'cloud|cloud': ['Storm', '⛈️'],
  'storm|storm': ['Lightning', '⚡'],
  'lightning|metal': ['Electricity', '🔌'],
  'electricity|glass': ['Screen', '🖥️'],
  'electricity|metal': ['Circuit', '🧠'],
  'circuit|screen': ['Smartphone', '📱'],
  'circuit|circuit': ['Computer', '💻'],
  'computer|computer': ['Internet', '🌐'],
  'circuit|electricity': ['Robot', '🤖'],
  'robot|smartphone': ['Android', '🤖'],
  'android|smartphone': ['Samsung Galaxy', '✨'],
  'samsung galaxy|samsung galaxy': ['Foldable', '📲'],
  'foldable|screen': ['Galaxy Z Fold', '🦄'],
  'galaxy|smartphone': ['Samsung Ultra', '📸'],
  'lightning|sand': ['Crystal', '💎'],
  'ocean|wind': ['Tsunami', '🌊'],
  'lake|ocean': ['Sea', '🌊'],
  'earth|mud': ['Clay', '🏺'],
  'mud|plant': ['Life', '🧬'],
  'earth|life': ['Human', '🧑'],
  'human|water': ['Swimmer', '🏊'],
  'human|plant': ['Farmer', '🧑‍🌾'],
  'human|metal': ['Knight', '🛡️'],
  'human|smartphone': ['Doomscroller', '😵'],
  'human|internet': ['Meme', '🐸'],
  'human|computer': ['Programmer', '👨‍💻'],
  'coffee|programmer': ['Bug Fix', '✅'],
  'bean|water': ['Coffee', '☕'],
  'earth|mountain': ['Everest', '🏔️'],
  'mountain|wind': ['Avalanche', '❄️'],
  'cloud|rain': ['Rainbow', '🌈'],
  'rainbow|water': ['Unicorn', '🦄'],
  'fire|life': ['Phoenix', '🔥'],
  'lava|life': ['Dragon', '🐉'],
  'dragon|fire': ['Ash Pile', '⚱️'],
  'human|life': ['Love', '❤️'],
  'love|smartphone': ['Text Message', '💬'],
  'fire|sand|': ['Glass', '🪟'],
  'city|ocean': ['Atlantis', '🔱'],
  'earth|human': ['House', '🏠'],
  'house|internet': ['Smart Home', '🏡'],
  'fire|house': ['Fireplace', '🪵'],
  'plant|wind': ['Dandelion', '🌼'],
  'flower|water': ['Perfume', '🧴'],
  'human|music': ['Dancer', '💃'],
  'metal|wind': ['Music', '🎵'],
  'computer|music': ['Chiptune', '🕹️'],
  'music|smartphone': ['Ringtone', '🔔'],
  'ocean|plant': ['Coral', '🪸'],
  'ocean|life': ['Fish', '🐟'],
  'fish|fish': ['School', '🐠'],
  'fish|fire': ['Sushi', '🍣'],
  'bread|fire': ['Toast', '🍞'],
  'plant|stone': ['Wheat', '🌾'],
  'water|wheat': ['Dough', '🥖'],
  'dough|fire': ['Bread', '🍞'],
  'bread|lava': ['Pizza', '🍕'],
  'human|pizza': ['Party', '🎉'],
  'earth|ocean': ['Island', '🏝️'],
  'island|tree': ['Coconut', '🥥'],
  'cloud|fire': ['Sun', '☀️'],
  'cloud|earth': ['Fog', '🌫️'],
  'sun|water': ['Evaporation', '💨'],
  'sun|plant': ['Oxygen', '🫧'],
  'sun|sun': ['Star', '⭐'],
  'star|star': ['Galaxy', '🌌'],
  'galaxy|galaxy': ['Universe', '🪐'],
  'earth|star': ['Moon', '🌙'],
  'moon|water': ['Tide', '🌊'],
  'moon|smartphone': ['100× Space Zoom', '🔭'],
  'galaxy|metal': ['Spaceship', '🚀'],
  'human|spaceship': ['Astronaut', '👨‍🚀'],
  'astronaut|moon': ['Footprint', '👣'],
  'galaxy|robot': ['Alien', '👽'],
  'alien|earth': ['Earth Review', '⭐'],
  'human|time': ['Old Age', '👴'],
  'hourglass|internet': ['Loading Spinner', '⏳'],
  'hourglass|human': ['Time', '🕰️'],
  'computer|time': ['AI', '✨'],
  'ai|samsung galaxy': ['Galaxy AI', '🪄'],
  'ai|meme': ['Brainrot', '🤪'],
  'ai|human': ['Cyborg', '🦾'],
  'coffee|human': ['Productivity', '📈'],
  'fire|water|': ['Steam', '♨️'],
  'earth|star|': ['Moon', '🌙'],
  'cloud|mountain': ['Snow', '❄️'],
  'snow|water': ['Ice', '🧊'],
  'ice|fire': ['Water', '💧'],
  'human|snow': ['Snowman', '⛄'],
  'metal|stone': ['Sword', '⚔️'],
  'lightning|tree': ['Campfire', '🔥'],
  'paper|paper': ['Book', '📖'],
  'tree|water': ['Paper', '📄'],
  'paper|water': ['Soggy Mess', '🫠'],
  'book|internet': ['Wikipedia', '📚'],
  'book|fire': ['Banned Plot', '🚫'],
  'paper|wind': ['Airplane', '✈️'],
  'paper|scissors': ['Confetti', '🎊'],
  'metal|metal': ['Scissors', '✂️'],
  'gold|money': ['Billionaire', '🤑'],
  'earth|gold': ['Treasure', '💰'],
  'metal|sun': ['Gold', '🥇'],
  'paper|gold': ['Money', '💵'],
  'fire|money': ['Inflation', '📉'],
  'money|smartphone': ['Ultra Subscription', '💳'],
  'cat|internet': ['Viral Video', '🎬'],
  'house|life': ['Cat', '🐱'],
  'human|cat': ['Keyboard Destroyer', '⌨️'],
  'water|cat': ['Regret', '😾'],
  'dog|life': ['Good Boy', '🐶'],
  'cat|dog': ['Chaos', '💥'],
  'coffee|milk': ['Latte', '☕'],
  'cloud|cow': ['Milk', '🥛'],
  'earth|life|': ['Human', '🧑'],
  'plant|swamp': ['Moss', '🌿'],
  'sand|water': ['Beach', '🏖️'],
  'beach|sun': ['Vacation', '🕶️'],
  'vacation|smartphone': ['Dropped in Pool', '💦'],
  'glass|water': ['Lens', '🔍'],
  'lens|lens': ['Telescope', '🔭'],
  'lens|samsung galaxy': ['200MP Ring', '📷'],
  'galaxy|pizza': ['Cosmic Slice', '🍕'],
  'samsung galaxy|water': ['IP68 Flex', '💧'],
  'foldable|dust': ['Crunchy Hinge', '😬'],
  'black hole|universe': ['Everything', '♾️'],
  'star|gravity': ['Black Hole', '🕳️'],
  'earth|moon': ['Gravity', '🍎'],
  'gravity|apple': ['Physics', '📐'],
  'tree|sun': ['Apple', '🍎'],
  'apple|samsung galaxy': ['Lawsuit', '⚖️'],
  'black hole|internet': ['Rabbit Hole', '🕳️'],
  'fire|forest': ['Wildfire', '🔥'],
  'ash|plant': ['Fertilizer', '🌿'],
  'crystal|electricity': ['Chip', '🎛️'],
  'chip|chip': ['GPU', '🖥️'],
  'gpu|ai': ['Data Center', '🏢'],
  'data center|electricity': ['Global Warming', '🌡️'],
  'code|coffee': ['App', '📲'],
  'computer|paper': ['Code', '💻'],
  'bug fix|code': ['Another Bug', '🐛'],
  'storm|electricity': ['Power Outage', '🕯️'],
  'fire|paper': ['Receipt', '🧾'],
  'bread|bread': ['Sandwich', '🥪'],
  'mountain|snow': ['Ski Resort', '⛷️'],
  'swamp|fire': ['Gas', '⛽'],
  'gas|engine': ['Car', '🚗'],
  'car|car': ['Traffic Jam', '🚦'],
  'car|electricity': ['EV', '🔋'],
  'car|wind': ['Racecar', '🏎️'],
};

const FALLBACK_EMOJIS = ['✨', '🌀', '🧪', '🔮', '🎭', '🧩', '🪐', '🎈', '🧊', '⚡', '🎁', '🪩', '🌟'];
const PREFIXES = ['Super', 'Quantum', 'Mega', 'Cosmic', 'Cyber', 'Retro', 'Ancient', 'Turbo', 'Spicy', 'Liquid', 'Pocket'];
const SUFFIXES = ['Storm', 'Engine', 'Juice', 'Spirit', 'Bot', 'Cake', 'Portal', 'Beast', 'Vibe', 'Cube', 'Cloud', 'King'];

function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function combine(a: string, b: string): { name: string; emoji: string; isNewProc: boolean } {
  const pair = [a.toLowerCase(), b.toLowerCase()].sort();
  const key = `${pair[0]}|${pair[1]}`;
  if (RECIPES[key]) {
    return { name: RECIPES[key][0], emoji: RECIPES[key][1], isNewProc: false };
  }
  // Smart deterministic fallback so every combo is fun and consistent
  const h = hashStr(key);
  if (a === b) {
    return { name: `${PREFIXES[h % PREFIXES.length]} ${a}`, emoji: FALLBACK_EMOJIS[h % FALLBACK_EMOJIS.length], isNewProc: true };
  }
  const mode = h % 3;
  const wordA = a.split(' ')[0];
  const wordB = b.split(' ')[0];
  const name =
    mode === 0
      ? `${wordA} ${SUFFIXES[(h >> 3) % SUFFIXES.length]}`
      : mode === 1
      ? `${PREFIXES[(h >> 2) % PREFIXES.length]} ${wordB}`
      : `${wordA}-${wordB}`;
  return { name, emoji: FALLBACK_EMOJIS[h % FALLBACK_EMOJIS.length], isNewProc: true };
}

interface PlacedNode {
  uid: string;
  name: string;
  emoji: string;
  x: number;
  y: number;
}

const InfiniteCraft: React.FC = () => {
  const [elements, setElements] = useState<ElementItem[]>(() =>
    loadStorage<ElementItem[]>('infinite_craft_items', STARTERS)
  );
  const [nodes, setNodes] = useState<PlacedNode[]>([]);
  const [search, setSearch] = useState('');
  const [selectedUid, setSelectedUid] = useState<string | null>(null);
  const [lastMsg, setLastMsg] = useState<string>('Click two sidebar items (or drag/click nodes on the board) to craft!');

  const persist = (next: ElementItem[]) => {
    setElements(next);
    saveStorage('infinite_craft_items', next);
  };

  const spawnOnBoard = (el: ElementItem) => {
    const uid = `n-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const x = 18 + Math.random() * 64;
    const y = 20 + Math.random() * 60;
    const nextNode = { uid, name: el.name, emoji: el.emoji, x, y };
    setNodes((prev) => [...prev, nextNode]);
    sfx.pop();

    // Auto-combine if another node is already selected
    if (selectedUid) {
      const other = nodes.find((n) => n.uid === selectedUid);
      if (other) {
        performMerge(other, nextNode);
        setSelectedUid(null);
        return;
      }
    }
    setSelectedUid(uid);
  };

  const performMerge = (a: PlacedNode, b: PlacedNode) => {
    const res = combine(a.name, b.name);
    const exists = elements.some((e) => e.name.toLowerCase() === res.name.toLowerCase());
    if (!exists) {
      const entry: ElementItem = { name: res.name, emoji: res.emoji, isFirst: res.isNewProc };
      persist([entry, ...elements]);
      sfx.success();
      setLastMsg(
        res.isNewProc
          ? `🌟 First Discovery: ${res.emoji} ${res.name} (${a.name} + ${b.name})`
          : `✨ New Element: ${res.emoji} ${res.name}! (${a.name} + ${b.name})`
      );
    } else {
      sfx.snap();
      setLastMsg(`${a.name} + ${b.name} → ${res.emoji} ${res.name}`);
    }
    const merged: PlacedNode = {
      uid: `m-${Date.now()}`,
      name: res.name,
      emoji: res.emoji,
      x: (a.x + b.x) / 2,
      y: (a.y + b.y) / 2,
    };
    setNodes((prev) => [...prev.filter((n) => n.uid !== a.uid && n.uid !== b.uid), merged]);
  };

  const handleNodeClick = (node: PlacedNode) => {
    if (!selectedUid) {
      setSelectedUid(node.uid);
      sfx.click();
      return;
    }
    if (selectedUid === node.uid) {
      // Combine with itself
      performMerge(node, node);
      setSelectedUid(null);
      return;
    }
    const other = nodes.find((n) => n.uid === selectedUid);
    if (other) {
      performMerge(other, node);
    }
    setSelectedUid(null);
  };

  const filtered = useMemo(
    () => elements.filter((e) => e.name.toLowerCase().includes(search.toLowerCase())),
    [elements, search]
  );

  const resetAll = () => {
    persist(STARTERS);
    setNodes([]);
    setSelectedUid(null);
    setLastMsg('Reset back to Water, Fire, Wind & Earth.');
    sfx.click();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-5">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-4 min-h-[620px]">
        {/* Crafting Canvas */}
        <div className="bg-white border border-slate-200 rounded-3xl relative overflow-hidden flex flex-col shadow-sm min-h-[520px]">
          <div className="px-5 py-3.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2 bg-slate-50/70">
            <div>
              <h1 className="font-display text-2xl font-bold leading-none">Infinite Craft</h1>
              <p className="text-xs text-slate-600 mt-1">{lastMsg}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => { setNodes([]); setSelectedUid(null); sfx.click(); }}
                className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold flex items-center gap-1 hover:bg-slate-50"
              >
                <Trash2 className="w-3.5 h-3.5" /> Clear Board
              </button>
              <button
                onClick={resetAll}
                className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold flex items-center gap-1 hover:bg-slate-50"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset Save
              </button>
            </div>
          </div>

          <div
            className="flex-1 relative bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:20px_20px] p-6"
            onClick={() => setSelectedUid(null)}
          >
            {!nodes.length && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none p-6">
                <Sparkles className="w-10 h-10 text-amber-400 mb-3" />
                <div className="font-display text-xl font-bold text-slate-400">Pick any two elements to combine</div>
                <div className="text-xs text-slate-400 mt-1">
                  Try making <strong>Samsung Galaxy</strong>, <strong>Galaxy AI</strong>, <strong>Pizza</strong>, or <strong>Black Hole</strong>!
                </div>
              </div>
            )}

            {nodes.map((node) => {
              const isSel = node.uid === selectedUid;
              return (
                <button
                  key={node.uid}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNodeClick(node);
                  }}
                  style={{ left: `${node.x}%`, top: `${node.y}%`, transform: 'translate(-50%, -50%)' }}
                  className={`absolute px-3.5 py-2 rounded-xl border-2 text-sm font-bold shadow-md flex items-center gap-1.5 transition animate-pop-in select-none whitespace-nowrap ${
                    isSel
                      ? 'bg-amber-100 border-amber-500 scale-110 z-20 ring-4 ring-amber-200/70'
                      : 'bg-white border-slate-200 hover:border-slate-400 hover:scale-105 z-10'
                  }`}
                >
                  <span className="text-lg">{node.emoji}</span>
                  <span>{node.name}</span>
                </button>
              );
            })}
          </div>
          <div className="px-4 py-2 text-[11px] font-medium text-slate-500 border-t border-slate-100 bg-slate-50/50 flex justify-between">
            <span>Tip: Click a selected chip again to combine it with itself!</span>
            <span className="font-mono font-bold text-slate-700">{elements.length} discovered</span>
          </div>
        </div>

        {/* Sidebar Inventory */}
        <div className="bg-white border border-slate-200 rounded-3xl p-4 shadow-sm flex flex-col max-h-[640px]">
          <div className="relative mb-3">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search ${elements.length} elements...`}
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-sm outline-none focus:border-slate-400"
            />
          </div>

          <div className="flex flex-wrap gap-2 overflow-y-auto content-start flex-1 pr-1">
            {filtered.map((el) => (
              <button
                key={el.name}
                onClick={() => spawnOnBoard(el)}
                className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition hover:scale-105 ${
                  el.isFirst
                    ? 'bg-purple-50 border-purple-200 text-purple-900'
                    : 'bg-slate-50 border-slate-200 hover:border-slate-400 text-slate-800'
                }`}
              >
                <span className="text-base">{el.emoji}</span>
                <span>{el.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfiniteCraft;
