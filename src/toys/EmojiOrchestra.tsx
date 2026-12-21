import React, { useEffect, useRef, useState } from 'react';
import { Trash2, Plus } from 'lucide-react';
import { playTone } from '../utils/audio';

const SCALE = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
const EMOJIS = ['🎵', '🐸', '🔔', '⭐', '🪩', '🍊', '💎'];

interface Ball {
  x: number;
  y: number;
  vx: number;
  vy: number;
  emoji: string;
}

interface Peg {
  x: number;
  y: number;
  r: number;
  note: number;
}

const EmojiOrchestra: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ballsRef = useRef<Ball[]>([]);
  const pegsRef = useRef<Peg[]>([
    { x: 180, y: 180, r: 22, note: 0 },
    { x: 340, y: 240, r: 22, note: 2 },
    { x: 480, y: 180, r: 22, note: 4 },
    { x: 260, y: 340, r: 24, note: 3 },
    { x: 420, y: 340, r: 24, note: 5 },
    { x: 560, y: 300, r: 20, note: 6 },
  ]);
  const [mode, setMode] = useState<'drop' | 'peg'>('drop');

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    const spawn = () => {
      ballsRef.current.push({
        x: 120 + Math.random() * 440,
        y: 28,
        vx: (Math.random() - 0.5) * 2.2,
        vy: 0,
        emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
      });
    };
    spawn();

    const loop = () => {
      ctx.clearRect(0, 0, c.width, c.height);

      // Draw pegs
      pegsRef.current.forEach((p) => {
        ctx.fillStyle = `hsl(${(p.note * 45) % 360}, 85%, 60%)`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#111827';
        ctx.stroke();
      });

      // Update & draw balls
      const alive: Ball[] = [];
      ctx.font = '26px serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (const b of ballsRef.current) {
        b.vy += 0.24;
        b.x += b.vx;
        b.y += b.vy;

        if (b.x < 16 || b.x > c.width - 16) b.vx *= -0.82;

        for (const p of pegsRef.current) {
          const dx = b.x - p.x;
          const dy = b.y - p.y;
          const dist = Math.hypot(dx, dy);
          const minD = p.r + 14;
          if (dist < minD && dist > 0.01) {
            const nx = dx / dist;
            const ny = dy / dist;
            const dot = b.vx * nx + b.vy * ny;
            b.vx = (b.vx - 2 * dot * nx) * 0.88;
            b.vy = (b.vy - 2 * dot * ny) * 0.88;
            b.x = p.x + nx * minD;
            b.y = p.y + ny * minD;
            playTone(SCALE[p.note % SCALE.length], 0.16, 'triangle', 0.07);
          }
        }

        ctx.fillText(b.emoji, b.x, b.y);
        if (b.y < c.height + 40) alive.push(b);
      }
      ballsRef.current = alive;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const onClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * e.currentTarget.width;
    const y = ((e.clientY - r.top) / r.height) * e.currentTarget.height;
    if (mode === 'drop') {
      ballsRef.current.push({ x, y, vx: (Math.random() - 0.5) * 2.5, vy: 0, emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)] });
    } else {
      pegsRef.current.push({ x, y, r: 22, note: Math.floor(Math.random() * SCALE.length) });
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 text-center">
      <span className="inline-block px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-800 text-[11px] font-bold uppercase tracking-wider mb-1">
        New Original
      </span>
      <h1 className="font-display text-3xl sm:text-4xl font-bold">Emoji Orchestra</h1>
      <p className="text-slate-600 text-sm mb-4">Click to drop bouncy musical emojis — or switch to Add Bumper to sculpt your own instrument.</p>

      <div className="flex flex-wrap justify-center gap-2 mb-3">
        <button onClick={() => setMode('drop')} className={`px-4 py-2 rounded-xl text-xs font-bold ${mode === 'drop' ? 'bg-orange-600 text-white' : 'bg-white border border-slate-200'}`}>
          Drop Emojis
        </button>
        <button onClick={() => setMode('peg')} className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1 ${mode === 'peg' ? 'bg-pink-600 text-white' : 'bg-white border border-slate-200'}`}>
          <Plus className="w-3.5 h-3.5" /> Add Musical Bumper
        </button>
        <button onClick={() => { for (let i = 0; i < 6; i++) ballsRef.current.push({ x: 100 + i * 95, y: 20, vx: (Math.random() - 0.5) * 2, vy: 0, emoji: EMOJIS[i % EMOJIS.length] }); }} className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold">
          Drop Chorus (×6)
        </button>
        <button onClick={() => { pegsRef.current = []; ballsRef.current = []; }} className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold">
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

      <canvas
        ref={canvasRef}
        width={680}
        height={440}
        onClick={onClick}
        className="w-full h-auto block rounded-3xl border-2 border-slate-900 bg-gradient-to-b from-amber-50 to-orange-100 shadow-xl cursor-pointer"
      />
    </div>
  );
};

export default EmojiOrchestra;
