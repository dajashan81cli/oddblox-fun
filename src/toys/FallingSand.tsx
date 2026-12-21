import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, Trash2 } from 'lucide-react';

const W = 160;
const H = 100;

const MATS = [
  { id: 1, name: 'Sand', color: '#f5b942' },
  { id: 2, name: 'Water', color: '#38bdf8' },
  { id: 3, name: 'Stone', color: '#64748b' },
  { id: 4, name: 'Wood', color: '#92400e' },
  { id: 5, name: 'Fire', color: '#f97316' },
  { id: 6, name: 'Lava', color: '#dc2626' },
  { id: 7, name: 'Acid', color: '#84cc16' },
  { id: 8, name: 'Plant', color: '#16a34a' },
  { id: 9, name: 'Gunpowder', color: '#374151' },
  { id: 10, name: 'Oil', color: '#451a03' },
  { id: 11, name: 'Ice', color: '#bae6fd' },
  { id: 12, name: 'Steam', color: '#e2e8f0' },
  { id: 13, name: 'Glass', color: '#a5f3fc' },
  { id: 14, name: 'Virus', color: '#d946ef' },
  { id: 0, name: 'Erase', color: '#090d16' },
];

const RGB: Record<number, [number, number, number]> = {
  0: [12, 16, 28],
  1: [245, 185, 66],
  2: [56, 189, 248],
  3: [100, 116, 139],
  4: [146, 64, 14],
  5: [255, 130, 28],
  6: [220, 38, 38],
  7: [132, 204, 22],
  8: [22, 163, 74],
  9: [55, 65, 81],
  10: [69, 26, 3],
  11: [186, 230, 253],
  12: [226, 232, 240],
  13: [165, 243, 252],
  14: [217, 70, 239],
};

const FallingSand: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gridRef = useRef<Uint8Array>(new Uint8Array(W * H));
  const matRef = useRef<number>(1);
  const brushRef = useRef<number>(4);
  const pauseRef = useRef<boolean>(false);
  const drawingRef = useRef<boolean>(false);

  const [mat, setMat] = useState(1);
  const [brush, setBrush] = useState(4);
  const [paused, setPaused] = useState(false);

  useEffect(() => { matRef.current = mat; }, [mat]);
  useEffect(() => { brushRef.current = brush; }, [brush]);
  useEffect(() => { pauseRef.current = paused; }, [paused]);

  const paintAt = (clientX: number, clientY: number) => {
    const c = canvasRef.current;
    if (!c) return;
    const r = c.getBoundingClientRect();
    const gx = Math.floor(((clientX - r.left) / r.width) * W);
    const gy = Math.floor(((clientY - r.top) / r.height) * H);
    const rad = brushRef.current;
    const g = gridRef.current;
    for (let dy = -rad; dy <= rad; dy++) {
      for (let dx = -rad; dx <= rad; dx++) {
        if (dx * dx + dy * dy <= rad * rad) {
          const nx = gx + dx;
          const ny = gy + dy;
          if (nx >= 0 && nx < W && ny >= 0 && ny < H) {
            if (matRef.current === 0 || g[ny * W + nx] === 0 || matRef.current === 5 || matRef.current === 6) {
              if (matRef.current === 1 || matRef.current === 9 || matRef.current === 2) {
                if (Math.random() < 0.72) g[ny * W + nx] = matRef.current;
              } else {
                g[ny * W + nx] = matRef.current;
              }
            }
          }
        }
      }
    }
  };

  useEffect(() => {
    // Seed a fun little volcano scene
    const g = gridRef.current;
    for (let x = 20; x < 140; x++) {
      g[92 * W + x] = 3;
      g[93 * W + x] = 3;
    }
    for (let y = 78; y < 92; y++) {
      for (let x = 55; x < 105; x++) {
        if (Math.abs(x - 80) < 28 && y === 91) g[y * W + x] = 2;
      }
    }

    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    const img = ctx.createImageData(W, H);
    let raf = 0;

    const swap = (i: number, j: number) => {
      const t = g[i];
      g[i] = g[j];
      g[j] = t;
    };

    const step = () => {
      if (!pauseRef.current) {
        for (let y = H - 2; y >= 0; y--) {
          const ltr = Math.random() < 0.5;
          for (let xi = 0; xi < W; xi++) {
            const x = ltr ? xi : W - 1 - xi;
            const i = y * W + x;
            const cell = g[i];
            if (cell === 0 || cell === 3 || cell === 4 || cell === 13) continue;

            const below = (y + 1) * W + x;
            const bl = x > 0 ? (y + 1) * W + x - 1 : -1;
            const br = x < W - 1 ? (y + 1) * W + x + 1 : -1;
            const left = x > 0 ? y * W + x - 1 : -1;
            const right = x < W - 1 ? y * W + x + 1 : -1;
            const above = y > 0 ? (y - 1) * W + x : -1;

            if (cell === 1 || cell === 9) {
              // Sand / Gunpowder
              if (g[below] === 0 || g[below] === 2 || g[below] === 12) swap(i, below);
              else if (bl >= 0 && (g[bl] === 0 || g[bl] === 2)) swap(i, bl);
              else if (br >= 0 && (g[br] === 0 || g[br] === 2)) swap(i, br);
            } else if (cell === 2 || cell === 10 || cell === 7) {
              // Liquids: Water, Oil, Acid
              if (g[below] === 0) swap(i, below);
              else if (bl >= 0 && g[bl] === 0) swap(i, bl);
              else if (br >= 0 && g[br] === 0) swap(i, br);
              else if (left >= 0 && g[left] === 0 && Math.random() < 0.5) swap(i, left);
              else if (right >= 0 && g[right] === 0 && Math.random() < 0.5) swap(i, right);

              if (cell === 7 && Math.random() < 0.08) {
                const target = [below, left, right, above].filter((n) => n >= 0 && g[n] !== 0 && g[n] !== 7 && g[n] !== 13);
                if (target.length) {
                  const pick = target[Math.floor(Math.random() * target.length)];
                  g[pick] = 0;
                  g[i] = 12;
                }
              }
              if (cell === 2 && Math.random() < 0.02) {
                // Water grows adjacent plant
                [left, right, below].forEach((n) => {
                  if (n >= 0 && g[n] === 8 && above >= 0 && g[above] === 0 && Math.random() < 0.25) {
                    g[above] = 8;
                  }
                });
              }
            } else if (cell === 6) {
              // Lava
              if (Math.random() < 0.35) {
                if (g[below] === 0) swap(i, below);
                else if (bl >= 0 && g[bl] === 0) swap(i, bl);
                else if (br >= 0 && g[br] === 0) swap(i, br);
              }
              [above, below, left, right].forEach((n) => {
                if (n < 0) return;
                if (g[n] === 2) { g[n] = 12; g[i] = 3; }
                else if (g[n] === 4 || g[n] === 8 || g[n] === 10) g[n] = 5;
                else if (g[n] === 11) g[n] = 2;
                else if (g[n] === 1 && Math.random() < 0.04) g[n] = 13;
              });
            } else if (cell === 5) {
              // Fire
              if (Math.random() < 0.1) g[i] = Math.random() < 0.3 ? 12 : 0;
              else {
                if (above >= 0 && g[above] === 0 && Math.random() < 0.65) swap(i, above);
                [above, below, left, right].forEach((n) => {
                  if (n < 0) return;
                  if (g[n] === 4 && Math.random() < 0.06) g[n] = 5;
                  else if (g[n] === 8 && Math.random() < 0.14) g[n] = 5;
                  else if (g[n] === 10 && Math.random() < 0.35) g[n] = 5;
                  else if (g[n] === 9) {
                    // BOOM gunpowder!
                    for (let oy = -4; oy <= 4; oy++) {
                      for (let ox = -4; ox <= 4; ox++) {
                        const nx = x + ox, ny = y + oy;
                        if (nx >= 0 && nx < W && ny >= 0 && ny < H && ox * ox + oy * oy <= 16) {
                          g[ny * W + nx] = Math.random() < 0.7 ? 5 : 12;
                        }
                      }
                    }
                  } else if (g[n] === 2) { g[n] = 12; g[i] = 0; }
                  else if (g[n] === 11) { g[n] = 2; g[i] = 0; }
                });
              }
            } else if (cell === 12) {
              // Steam rises
              if (above >= 0 && g[above] === 0) swap(i, above);
              else if (Math.random() < 0.04) g[i] = 0;
            } else if (cell === 14) {
              // Virus spreads slowly
              const nbs = [above, below, left, right].filter((n) => n >= 0 && g[n] !== 0 && g[n] !== 14 && g[n] !== 5);
              if (nbs.length && Math.random() < 0.07) g[nbs[Math.floor(Math.random() * nbs.length)]] = 14;
              if (Math.random() < 0.008) g[i] = 0;
            }
          }
        }
      }

      // Render pixels
      const data = img.data;
      for (let i = 0; i < W * H; i++) {
        const [r, gr, b] = RGB[g[i]] || RGB[0];
        const j = i * 4;
        const jit = g[i] === 5 ? Math.floor(Math.random() * 45) : g[i] === 1 ? ((i * 13) % 16) - 8 : 0;
        data[j] = Math.max(0, Math.min(255, r + jit));
        data[j + 1] = Math.max(0, Math.min(255, gr + jit));
        data[j + 2] = Math.max(0, Math.min(255, b));
        data[j + 3] = 255;
      }
      ctx.putImageData(img, 0, 0);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Falling Sand Lab</h1>
          <p className="text-slate-600 text-xs sm:text-sm">Mix lava + water for steam, lava + sand for glass, fire + gunpowder for explosions!</p>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-xs font-bold text-slate-600 flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border border-slate-200">
            Brush
            <input type="range" min={1} max={10} value={brush} onChange={(e) => setBrush(Number(e.target.value))} className="w-20 accent-orange-500" />
          </label>
          <button onClick={() => setPaused((p) => !p)} className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold flex items-center gap-1">
            {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />} {paused ? 'Play' : 'Pause'}
          </button>
          <button onClick={() => gridRef.current.fill(0)} className="px-3 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold flex items-center gap-1">
            <Trash2 className="w-3.5 h-3.5" /> Clear
          </button>
        </div>
      </div>

      <div className="rounded-3xl overflow-hidden border-2 border-slate-900 bg-[#0c101c] shadow-2xl">
        <canvas
          ref={canvasRef}
          width={W}
          height={H}
          onPointerDown={(e) => { drawingRef.current = true; paintAt(e.clientX, e.clientY); }}
          onPointerMove={(e) => drawingRef.current && paintAt(e.clientX, e.clientY)}
          onPointerUp={() => { drawingRef.current = false; }}
          onPointerLeave={() => { drawingRef.current = false; }}
          className="w-full h-auto block cursor-crosshair touch-none"
          style={{ imageRendering: 'pixelated' }}
        />
      </div>

      <div className="flex flex-wrap gap-2 mt-4 justify-center">
        {MATS.map((m) => (
          <button
            key={m.id}
            onClick={() => setMat(m.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border-2 flex items-center gap-1.5 transition ${
              mat === m.id ? 'border-slate-900 bg-slate-900 text-white scale-105' : 'border-slate-200 bg-white text-slate-800 hover:border-slate-400'
            }`}
          >
            <span className="w-3 h-3 rounded-full border border-black/20" style={{ backgroundColor: m.color }} />
            {m.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default FallingSand;
