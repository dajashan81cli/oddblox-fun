import React, { useState } from 'react';
import { Shuffle, ExternalLink } from 'lucide-react';
import { sfx } from '../utils/audio';

const WONDERS = [
  { name: 'Salar de Uyuni Mirror', country: 'Bolivia', coords: '-20.1338, -67.4891', color: 'linear-gradient(135deg,#7dd3fc,#e0f2fe,#93c5fd)', emoji: '🪞', fact: 'The world’s largest salt flat turns into a surreal sky mirror after light rain.' },
  { name: 'Darvaza Gas Crater', country: 'Turkmenistan', coords: '40.2526, 58.4397', color: 'linear-gradient(135deg,#7c2d12,#ea580c,#facc15)', emoji: '🔥', fact: 'A glowing 69-meter desert crater burning continuously since 1971.' },
  { name: 'Socotra Dragon Trees', country: 'Yemen', coords: '12.5000, 54.0000', color: 'linear-gradient(135deg,#991b1b,#b45309,#fde68a)', emoji: '🌳', fact: 'Umbrella-shaped alien trees that ooze crimson sap.' },
  { name: 'Lake Hillier Pink Lagoon', country: 'Australia', coords: '-34.0950, 123.2030', color: 'linear-gradient(135deg,#ec4899,#f9a8d4,#0284c7)', emoji: '🩷', fact: 'Naturally bubblegum-pink coastal lake right next to deep blue ocean.' },
  { name: 'Blood Falls Glacier', country: 'Antarctica', coords: '-77.7219, 162.2731', color: 'linear-gradient(135deg,#e2e8f0,#dc2626,#7f1d1d)', emoji: '🧊', fact: 'Iron-rich ancient brine stains stark white Antarctic ice deep red.' },
  { name: 'Giant’s Causeway', country: 'Northern Ireland', coords: '55.2408, -6.5116', color: 'linear-gradient(135deg,#334155,#0f766e,#94a3b8)', emoji: '🪨', fact: 'Over 40,000 interlocking hexagonal basalt columns formed by cooled lava.' },
  { name: 'Waitomo Glowworm Caves', country: 'New Zealand', coords: '-38.2608, 175.1036', color: 'linear-gradient(135deg,#020617,#0f766e,#38bdf8)', emoji: '✨', fact: 'Boat beneath a living starry sky of bioluminescent larvae.' },
  { name: 'Cappadocia Balloons', country: 'Turkey', coords: '38.6431, 34.8289', color: 'linear-gradient(135deg,#f59e0b,#fb7185,#4f46e5)', emoji: '🎈', fact: 'Hundreds of hot air balloons lift above ancient volcanic fairy chimneys at dawn.' },
];

const StreetViewWonders: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const w = WONDERS[idx];

  const randomize = () => {
    const next = (idx + 1 + Math.floor(Math.random() * (WONDERS.length - 1))) % WONDERS.length;
    setIdx(next);
    sfx.pop();
  };

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(w.coords)}`;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h1 className="font-display text-3xl font-bold">Wonders of Street View</h1>
          <p className="text-slate-600 text-sm">Bizarre, breathtaking real coordinates across planet Earth.</p>
        </div>
        <button onClick={randomize} className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs flex items-center gap-1.5 shadow">
          <Shuffle className="w-3.5 h-3.5" /> Random Wonder
        </button>
      </div>

      <div className="rounded-3xl overflow-hidden border-2 border-slate-900 shadow-2xl bg-white">
        <div className="h-72 flex flex-col items-center justify-center text-white relative p-6" style={{ background: w.color }}>
          <div className="text-8xl drop-shadow-xl animate-float-slow">{w.emoji}</div>
          <div className="absolute bottom-3 left-3 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full font-mono text-xs font-bold">
            📍 {w.coords}
          </div>
          <div className="absolute bottom-3 right-3 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold">
            {w.country}
          </div>
        </div>
        <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold">{w.name}</h2>
            <p className="text-slate-600 text-sm mt-1">{w.fact}</p>
          </div>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="shrink-0 px-4 py-2.5 rounded-xl bg-[#111318] text-white text-xs font-bold inline-flex items-center gap-1.5 hover:opacity-90"
          >
            Open on Maps <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-5">
        {WONDERS.map((item, i) => (
          <button
            key={item.name}
            onClick={() => { setIdx(i); sfx.click(); }}
            className={`p-3 rounded-2xl border text-left transition ${
              i === idx ? 'border-amber-500 bg-amber-50' : 'border-slate-200 bg-white hover:border-slate-400'
            }`}
          >
            <div className="text-2xl">{item.emoji}</div>
            <div className="font-bold text-xs mt-1 leading-tight">{item.name}</div>
            <div className="text-[10px] text-slate-500">{item.country}</div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default StreetViewWonders;
