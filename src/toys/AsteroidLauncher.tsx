import React, { useMemo, useState } from 'react';
import { Flame, RotateCcw } from 'lucide-react';
import { sfx } from '../utils/audio';

const MATERIALS = [
  { id: 'ice', label: 'Comet Ice', density: 900, color: '#7dd3fc' },
  { id: 'stone', label: 'Rocky Stone', density: 3000, color: '#94a3b8' },
  { id: 'iron', label: 'Solid Iron', density: 7870, color: '#475569' },
  { id: 'gold', label: 'Pure Gold', density: 19300, color: '#facc15' },
  { id: 'diamond', label: 'Diamond', density: 3500, color: '#a5f3fc' },
];

const CITIES = [
  { name: 'New York', x: 26, y: 39 },
  { name: 'London', x: 49, y: 31 },
  { name: 'Cairo', x: 57, y: 45 },
  { name: 'Mumbai', x: 69, y: 50 },
  { name: 'Seoul', x: 83, y: 39 },
  { name: 'Tokyo', x: 86, y: 40 },
  { name: 'Sydney', x: 88, y: 74 },
  { name: 'Rio', x: 35, y: 69 },
];

const AsteroidLauncher: React.FC = () => {
  const [matIdx, setMatIdx] = useState(1);
  const [diameter, setDiameter] = useState(180); // meters
  const [speed, setSpeed] = useState(19); // km/s
  const [target, setTarget] = useState({ x: 49, y: 31, name: 'London' });
  const [impacted, setImpacted] = useState(false);

  const mat = MATERIALS[matIdx];

  const physics = useMemo(() => {
    const r = diameter / 2;
    const vol = (4 / 3) * Math.PI * r * r * r;
    const massKg = vol * mat.density;
    const vMs = speed * 1000;
    const joules = 0.5 * massKg * vMs * vMs;
    const megatons = joules / 4.184e15;
    const craterKm = Math.max(0.2, Math.pow(megatons, 0.29) * 1.4);
    const fireballKm = Math.max(0.4, Math.pow(megatons, 0.34) * 2.1);
    const quakeMag = Math.min(11.5, Math.max(2.1, 0.67 * Math.log10(Math.max(1, joules)) - 5.87));
    return {
      megatons: megatons >= 1000 ? `${(megatons / 1000).toFixed(1)} GT` : `${megatons.toFixed(1)} MT`,
      craterKm: craterKm.toFixed(2),
      fireballKm: fireballKm.toFixed(2),
      quakeMag: quakeMag.toFixed(1),
      blastPct: Math.min(28, Math.max(4, Math.log10(Math.max(1, megatons)) * 4.5 + 4)),
    };
  }, [diameter, speed, mat]);

  const launch = () => {
    setImpacted(true);
    sfx.boom();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="mb-4">
        <h1 className="font-display text-3xl md:text-4xl font-bold">Asteroid Launcher</h1>
        <p className="text-slate-600 text-sm">Click anywhere on the map (or pick a city), customize your rock, and calculate the impact physics.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-5">
        {/* Stylized World Map */}
        <div
          className="relative rounded-3xl overflow-hidden bg-gradient-to-b from-[#082f49] via-[#0c4a6e] to-[#082f49] border-2 border-slate-900 shadow-xl cursor-crosshair select-none"
          onClick={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            setTarget({
              x: ((e.clientX - r.left) / r.width) * 100,
              y: ((e.clientY - r.top) / r.height) * 100,
              name: 'Custom Coordinates',
            });
            setImpacted(false);
            sfx.click();
          }}
        >
          <svg viewBox="0 0 100 62" className="w-full h-auto block">
            {/* Simple stylized continents */}
            <path d="M10,14 L28,12 L33,22 L27,31 L20,30 L14,21 Z" fill="#1e7b47" opacity="0.85" />
            <path d="M26,34 L38,38 L35,54 L28,57 L24,45 Z" fill="#1e7b47" opacity="0.85" />
            <path d="M44,14 L58,12 L60,22 L46,24 Z" fill="#1e7b47" opacity="0.85" />
            <path d="M45,25 L61,27 L63,46 L52,51 L45,38 Z" fill="#1e7b47" opacity="0.85" />
            <path d="M59,12 L88,15 L91,29 L75,35 L62,28 Z" fill="#1e7b47" opacity="0.85" />
            <path d="M80,41 L92,42 L91,52 L81,51 Z" fill="#1e7b47" opacity="0.85" />
            {/* Grid */}
            {[20, 40, 60, 80].map((x) => <line key={x} x1={x} y1={0} x2={x} y2={62} stroke="rgba(255,255,255,0.06)" strokeWidth="0.3" />)}
            {[15, 31, 47].map((y) => <line key={y} x1={0} y1={y} x2={100} y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth="0.3" />)}

            {/* Cities */}
            {CITIES.map((c) => (
              <g key={c.name} onClick={(e) => { e.stopPropagation(); setTarget({ x: c.x, y: c.y * 0.62, name: c.name }); setImpacted(false); sfx.click(); }}>
                <circle cx={c.x} cy={c.y * 0.62} r="0.9" fill="#fde047" />
              </g>
            ))}

            {/* Impact / Target Crosshair */}
            {impacted && (
              <g>
                <circle cx={target.x} cy={target.y} r={physics.blastPct * 0.62} fill="#ef4444" opacity="0.28" className="animate-ping" />
                <circle cx={target.x} cy={target.y} r={physics.blastPct * 0.42} fill="#f97316" opacity="0.52" />
                <circle cx={target.x} cy={target.y} r={physics.blastPct * 0.22} fill="#fef08a" opacity="0.9" />
                <circle cx={target.x} cy={target.y} r={physics.blastPct * 0.08} fill="#18181b" />
              </g>
            )}
            <circle cx={target.x} cy={target.y} r="2.2" fill="none" stroke="#fff" strokeWidth="0.6" />
            <circle cx={target.x} cy={target.y} r="0.6" fill="#ef4444" />
          </svg>
          <div className="absolute bottom-3 left-3 bg-black/55 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-mono font-bold">
            Target: {target.name}
          </div>
        </div>

        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-3xl p-4 shadow-sm space-y-4">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">Material</div>
              <div className="flex flex-wrap gap-1.5">
                {MATERIALS.map((m, i) => (
                  <button
                    key={m.id}
                    onClick={() => { setMatIdx(i); setImpacted(false); sfx.click(); }}
                    className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border transition ${
                      matIdx === i ? 'bg-slate-900 text-white border-slate-900' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <label className="block">
              <div className="flex justify-between text-xs font-bold mb-1">
                <span>Diameter</span>
                <span className="font-mono">{diameter} m</span>
              </div>
              <input type="range" min={15} max={1500} value={diameter} onChange={(e) => { setDiameter(Number(e.target.value)); setImpacted(false); }} className="w-full accent-red-600" />
            </label>

            <label className="block">
              <div className="flex justify-between text-xs font-bold mb-1">
                <span>Impact Speed</span>
                <span className="font-mono">{speed} km/s</span>
              </div>
              <input type="range" min={11} max={72} value={speed} onChange={(e) => { setSpeed(Number(e.target.value)); setImpacted(false); }} className="w-full accent-orange-500" />
            </label>

            <div className="flex gap-2">
              <button onClick={launch} className="flex-1 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md">
                <Flame className="w-4 h-4" /> Launch Asteroid
              </button>
              <button onClick={() => setImpacted(false)} className="px-3.5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200">
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="bg-slate-950 text-white rounded-3xl p-4 shadow-md space-y-2.5">
            <div className="text-[11px] font-bold uppercase tracking-widest text-amber-300">Estimated Physics</div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-white/10 rounded-xl p-2.5">
                <div className="text-slate-400">TNT Yield</div>
                <div className="font-mono font-bold text-base text-red-300">{physics.megatons}</div>
              </div>
              <div className="bg-white/10 rounded-xl p-2.5">
                <div className="text-slate-400">Crater Width</div>
                <div className="font-mono font-bold text-base">{physics.craterKm} km</div>
              </div>
              <div className="bg-white/10 rounded-xl p-2.5">
                <div className="text-slate-400">Fireball</div>
                <div className="font-mono font-bold text-base text-orange-300">{physics.fireballKm} km</div>
              </div>
              <div className="bg-white/10 rounded-xl p-2.5">
                <div className="text-slate-400">Earthquake</div>
                <div className="font-mono font-bold text-base text-amber-300">M {physics.quakeMag}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AsteroidLauncher;
