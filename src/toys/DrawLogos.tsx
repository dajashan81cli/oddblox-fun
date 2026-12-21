import React, { useRef, useState } from 'react';
import { Eye, RotateCcw } from 'lucide-react';
import { sfx } from '../utils/audio';

const LOGOS = [
  { id: 'samsung', name: 'Samsung Oval', hint: 'Classic tilted blue oval emblem', color: '#1428a0' },
  { id: 'play', name: 'Video Play Badge', hint: 'Rounded red box with white triangle', color: '#dc2626' },
  { id: 'radio', name: 'Music Waves', hint: 'Green circle with 3 curved arcs', color: '#16a34a' },
  { id: 'check', name: 'Swoosh V', hint: 'Simple sweeping check mark', color: '#111827' },
  { id: 'ring', name: 'Olympic Rings', hint: 'Five interlocking circles', color: '#2563eb' },
  { id: 'window', name: 'Window Panes', hint: 'Four tilted window squares', color: '#0284c7' },
];

const ReferenceLogo: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'samsung':
      return (
        <svg viewBox="0 0 240 160" className="w-full h-full">
          <ellipse cx="120" cy="80" rx="92" ry="42" fill="#1428a0" transform="rotate(-12 120 80)" />
          <text x="120" y="88" textAnchor="middle" fill="#fff" fontWeight="900" fontSize="24" letterSpacing="4" transform="rotate(-12 120 80)">SAMSUNG</text>
        </svg>
      );
    case 'play':
      return (
        <svg viewBox="0 0 240 160" className="w-full h-full">
          <rect x="46" y="30" width="148" height="100" rx="24" fill="#dc2626" />
          <polygon points="104,58 104,102 146,80" fill="#fff" />
        </svg>
      );
    case 'radio':
      return (
        <svg viewBox="0 0 240 160" className="w-full h-full">
          <circle cx="120" cy="80" r="56" fill="#16a34a" />
          <path d="M88 64 Q122 50 156 68" fill="none" stroke="#111" strokeWidth="9" strokeLinecap="round" />
          <path d="M93 84 Q121 72 150 88" fill="none" stroke="#111" strokeWidth="8" strokeLinecap="round" />
          <path d="M98 103 Q120 94 143 106" fill="none" stroke="#111" strokeWidth="7" strokeLinecap="round" />
        </svg>
      );
    case 'check':
      return (
        <svg viewBox="0 0 240 160" className="w-full h-full">
          <path d="M62 84 C68 112 92 120 192 56 C126 90 92 94 82 70 Z" fill="#111827" />
        </svg>
      );
    case 'ring':
      return (
        <svg viewBox="0 0 240 160" className="w-full h-full">
          {[
            [70, 68, '#2563eb'], [120, 68, '#111827'], [170, 68, '#dc2626'],
            [95, 96, '#facc15'], [145, 96, '#16a34a'],
          ].map(([cx, cy, stroke], i) => (
            <circle key={i} cx={cx as number} cy={cy as number} r="22" fill="none" stroke={stroke as string} strokeWidth="6" />
          ))}
        </svg>
      );
    case 'window':
    default:
      return (
        <svg viewBox="0 0 240 160" className="w-full h-full">
          <rect x="66" y="28" width="50" height="48" fill="#0284c7" />
          <rect x="124" y="28" width="50" height="48" fill="#0284c7" />
          <rect x="66" y="84" width="50" height="48" fill="#0284c7" />
          <rect x="124" y="84" width="50" height="48" fill="#0284c7" />
        </svg>
      );
  }
};

const DrawLogos: React.FC = () => {
  const [logoIdx, setLogoIdx] = useState(0);
  const [color, setColor] = useState('#1428a0');
  const [revealed, setRevealed] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const downRef = useRef(false);
  const logo = LOGOS[logoIdx];

  const pt = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * e.currentTarget.width,
      y: ((e.clientY - r.top) / r.height) * e.currentTarget.height,
    };
  };

  const onDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const c = canvasRef.current;
    if (!c) return;
    c.setPointerCapture(e.pointerId);
    downRef.current = true;
    const p = pt(e);
    const ctx = c.getContext('2d');
    if (!ctx) return;
    ctx.strokeStyle = color;
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
  };

  const onMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!downRef.current) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const p = pt(e);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  };

  const clear = () => {
    const c = canvasRef.current;
    const ctx = c?.getContext('2d');
    if (c && ctx) ctx.clearRect(0, 0, c.width, c.height);
    setRevealed(false);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <div className="text-center mb-5">
        <h1 className="font-display text-3xl font-bold">Draw Logos From Memory</h1>
        <p className="text-sm text-slate-600">Sketch <strong>{logo.name}</strong> — {logo.hint}</p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-4">
        {LOGOS.map((l, i) => (
          <button
            key={l.id}
            onClick={() => {
              setLogoIdx(i);
              setColor(l.color);
              clear();
              sfx.click();
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
              logoIdx === i ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-200'
            }`}
          >
            {l.name}
          </button>
        ))}
      </div>

      <div className={`grid gap-4 ${revealed ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 max-w-lg mx-auto'}`}>
        <div className="bg-white border-2 border-slate-900 rounded-3xl overflow-hidden shadow-lg">
          <div className="px-4 py-2 text-xs font-bold bg-slate-100 border-b border-slate-200">Your Masterpiece</div>
          <canvas
            ref={canvasRef}
            width={480}
            height={320}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={() => { downRef.current = false; }}
            className="w-full h-auto block cursor-crosshair touch-none"
          />
        </div>
        {revealed && (
          <div className="bg-white border-2 border-emerald-500 rounded-3xl overflow-hidden shadow-lg animate-pop-in">
            <div className="px-4 py-2 text-xs font-bold bg-emerald-50 text-emerald-900 border-b border-emerald-200">Actual Emblem</div>
            <div className="aspect-[3/2] flex items-center justify-center p-4">
              <ReferenceLogo id={logo.id} />
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 mt-5">
        {['#1428a0', '#dc2626', '#16a34a', '#111827', '#facc15', '#ffffff'].map((hex) => (
          <button
            key={hex}
            onClick={() => setColor(hex)}
            className={`w-7 h-7 rounded-full border-2 ${color === hex ? 'border-slate-900 scale-110' : 'border-slate-300'}`}
            style={{ backgroundColor: hex }}
          />
        ))}
        <button onClick={() => { setRevealed(true); sfx.pop(); }} className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold flex items-center gap-1.5">
          <Eye className="w-3.5 h-3.5" /> Reveal Real Logo
        </button>
        <button onClick={clear} className="px-4 py-2 rounded-xl bg-slate-200 text-slate-900 text-xs font-bold flex items-center gap-1.5">
          <RotateCcw className="w-3.5 h-3.5" /> Clear
        </button>
      </div>
    </div>
  );
};

export default DrawLogos;
