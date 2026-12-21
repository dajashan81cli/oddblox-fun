import React, { useMemo, useRef, useState } from 'react';
import { Hammer, RotateCcw, ArrowLeft } from 'lucide-react';
import { loadStorage, SAMSUNG_STORAGE_KEY, SavedSamsungDesign } from '../utils/storage';
import { PartGraphic } from './samsungData';
import { sfx } from '../utils/audio';
import { AffiliateLink } from '../components/AffiliateLink';
import { ShareButton } from '../components/ShareButton';

const HEIGHTS = [
  { id: 'pocket', label: 'Pocket', meters: 1.1, severity: 0.2 },
  { id: 'stairs', label: 'Concrete Stairs', meters: 4.5, severity: 0.5 },
  { id: 'roof', label: '2-Story Roof', meters: 10, severity: 0.9 },
  { id: 'tower', label: 'Skyscraper', meters: 320, severity: 1.6 },
  { id: 'orbit', label: 'Low Earth Orbit', meters: 400000, severity: 2.8 },
];

const SURFACES = [
  { id: 'carpet', label: 'Plush Carpet', mult: 0.25, color: '#6366f1', emoji: '🧶' },
  { id: 'trampoline', label: 'Trampoline', mult: 0.08, color: '#10b981', emoji: '🤸' },
  { id: 'concrete', label: 'Sidewalk Concrete', mult: 1.15, color: '#64748b', emoji: '🪨' },
  { id: 'marble', label: 'Italian Marble', mult: 1.45, color: '#cbd5e1', emoji: '🏛️' },
  { id: 'water', label: 'Deep Pool', mult: 0.55, color: '#0284c7', emoji: '💧' },
  { id: 'lava', label: 'Volcano Lava', mult: 3.1, color: '#ea580c', emoji: '🌋' },
];

const PhoneDropTest: React.FC<{ onOpenToy?: (id: string) => void }> = ({ onOpenToy }) => {
  const custom = useMemo(() => loadStorage<SavedSamsungDesign | null>(SAMSUNG_STORAGE_KEY, null), []);
  const phoneName = custom?.name || 'Default Galaxy S26 Ultra';
  const bodyColor = custom?.bodyColor || '#1e3a8a';
  const durability = custom?.durabilityScore || 78;
  const weight = custom?.weightGrams || 210;
  const basePrice = custom?.totalPrice || 1199;
  const hasPropeller = custom?.parts.some((p) => p.partId === 'propeller') || false;
  const hasBrick = custom?.parts.some((p) => p.partId === 'nokia-bumper') || false;

  const [heightIdx, setHeightIdx] = useState(2);
  const [surfaceIdx, setSurfaceIdx] = useState(2);
  const [dropping, setDropping] = useState(false);
  const [dropProgress, setDropProgress] = useState(0);
  const [health, setHealth] = useState(100);
  const [cracks, setCracks] = useState<string[]>([]);
  const [lastReport, setLastReport] = useState<{ dmg: number; bill: number; verdict: string } | null>(null);
  const [dropsCount, setDropsCount] = useState(0);
  const rafRef = useRef<number | null>(null);

  const height = HEIGHTS[heightIdx];
  const surface = SURFACES[surfaceIdx];

  const generateCrackPath = () => {
    const sx = 20 + Math.random() * 60;
    const sy = 15 + Math.random() * 70;
    let d = `M ${sx} ${sy}`;
    for (let i = 0; i < 4; i++) {
      const ang = Math.random() * Math.PI * 2;
      const len = 18 + Math.random() * 34;
      const ex = Math.max(0, Math.min(100, sx + Math.cos(ang) * len));
      const ey = Math.max(0, Math.min(100, sy + Math.sin(ang) * len));
      const mx = (sx + ex) / 2 + (Math.random() - 0.5) * 14;
      const my = (sy + ey) / 2 + (Math.random() - 0.5) * 14;
      d += ` M ${sx} ${sy} Q ${mx} ${my} ${ex} ${ey}`;
    }
    return d;
  };

  const triggerDrop = () => {
    if (dropping) return;
    setDropping(true);
    setDropProgress(0);
    sfx.pop();
    const start = performance.now();
    const dur = hasPropeller ? 1100 : Math.max(460, 720 - heightIdx * 40);

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = hasPropeller ? 1 - Math.pow(1 - t, 2) : t * t;
      setDropProgress(eased);
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setDropping(false);
        const rawImpact = (height.severity * 62 * surface.mult * (weight / 200)) / (durability / 75);
        const dmg = hasPropeller
          ? Math.round(rawImpact * 0.12)
          : surface.id === 'trampoline'
          ? 0
          : Math.round(Math.min(100, Math.max(0, rawImpact)));

        setHealth((h) => Math.max(0, h - dmg));
        setDropsCount((c) => c + 1);
        if (dmg > 6) {
          sfx.crack();
          setCracks((prev) => [...prev, generateCrackPath()]);
        } else {
          sfx.success();
        }
        const bill = Math.round((dmg / 100) * basePrice * 0.55);
        const verdict = hasPropeller
          ? 'Rescue propeller gently hovered it down! Minimal ego damage.'
          : surface.id === 'trampoline'
          ? 'BOING! Phone achieved orbital giggles with zero scratches.'
          : hasBrick && dmg < 15
          ? '3310 Armor shattered the floor instead of the phone.'
          : dmg === 0
          ? 'Spotless! Still ready for resale.'
          : dmg < 25
          ? 'Cosmetic scuff & mild owner panic.'
          : dmg < 65
          ? 'Spiderweb screen edition unlocked.'
          : 'Catastrophic confetti of titanium and pixels.';
        setLastReport({ dmg, bill, verdict });
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  const resetPhone = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setDropping(false);
    setDropProgress(0);
    setHealth(100);
    setCracks([]);
    setLastReport(null);
    setDropsCount(0);
    sfx.click();
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-800 text-[11px] font-bold uppercase tracking-wider mb-1.5">
            Samsung Lab • New Original
          </span>
          <h1 className="font-display text-3xl md:text-4xl font-bold">Phone Drop Test</h1>
          <p className="text-slate-600 text-sm mt-1">
            Testing <strong className="text-slate-900">{phoneName}</strong> ({durability} durability pts • {weight}g • ${basePrice.toLocaleString()})
          </p>
        </div>
        {onOpenToy && (
          <button
            onClick={() => onOpenToy('build-a-samsung')}
            className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold flex items-center gap-1.5 hover:border-slate-400"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Edit My Samsung Build
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_320px] gap-5">
        {/* Drop Shaft */}
        <div className="rounded-3xl border border-slate-200 overflow-hidden relative h-[500px] flex flex-col justify-between bg-gradient-to-b from-sky-900 via-sky-700 to-slate-900 shadow-inner">
          {/* Height indicator */}
          <div className="absolute top-4 left-4 bg-black/40 text-white px-3 py-1 rounded-full text-xs font-mono font-bold backdrop-blur-sm">
            Altitude: {height.meters.toLocaleString()} m ({height.label})
          </div>
          <div className="absolute top-4 right-4 bg-black/40 text-white px-3 py-1 rounded-full text-xs font-mono font-bold backdrop-blur-sm">
            Health: {health}%
          </div>

          {/* Falling Phone */}
          <div
            className="absolute left-1/2 transition-none z-10"
            style={{
              top: `${11 + dropProgress * 49}%`,
              transform: `translate(-50%, 0) rotate(${dropping ? dropProgress * 220 : dropProgress === 1 ? 78 : 0}deg)`,
            }}
          >
            <div
              className="w-20 h-36 rounded-2xl border-4 border-slate-300 shadow-2xl relative overflow-hidden"
              style={{ backgroundColor: bodyColor }}
            >
              {/* Tiny preview of custom parts */}
              {(custom?.parts.filter((p) => p.side === 'back').slice(0, 4) || []).map((p) => (
                <div
                  key={p.uid}
                  className="absolute scale-[0.38] pointer-events-none"
                  style={{ left: `${p.x}%`, top: `${p.y}%`, transform: `translate(-50%,-50%) scale(${p.scale})` }}
                >
                  <PartGraphic partId={p.partId} tint={p.tint} />
                </div>
              ))}
              {/* Cracks SVG overlay */}
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none">
                {cracks.map((d, i) => (
                  <path key={i} d={d} stroke="rgba(255,255,255,0.9)" strokeWidth="1.6" fill="none" />
                ))}
              </svg>
              {health === 0 && (
                <div className="absolute inset-0 bg-black/65 flex items-center justify-center text-[10px] font-black text-red-400 text-center p-2">
                  REST IN PIXELS
                </div>
              )}
            </div>
          </div>

          {/* Surface floor */}
          <div
            className="mt-auto h-20 w-full flex items-center justify-center gap-2 text-white font-display font-bold text-lg border-t-4 border-white/25 relative z-20"
            style={{ backgroundColor: surface.color }}
          >
            <span>{surface.emoji}</span> {surface.label}
          </div>
        </div>

        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-3xl p-4 shadow-sm space-y-4">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">Drop Height</div>
              <div className="space-y-1.5">
                {HEIGHTS.map((h, i) => (
                  <button
                    key={h.id}
                    onClick={() => { setHeightIdx(i); sfx.click(); }}
                    className={`w-full px-3 py-2 rounded-xl border text-xs font-bold flex justify-between transition ${
                      heightIdx === i ? 'bg-slate-900 text-white border-slate-900' : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <span>{h.label}</span>
                    <span className="font-mono opacity-75">{h.meters.toLocaleString()}m</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">Surface</div>
              <div className="grid grid-cols-2 gap-1.5">
                {SURFACES.map((s, i) => (
                  <button
                    key={s.id}
                    onClick={() => { setSurfaceIdx(i); sfx.click(); }}
                    className={`px-2.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition ${
                      surfaceIdx === i ? 'bg-orange-600 text-white border-orange-600' : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <span>{s.emoji}</span>
                    <span className="truncate">{s.label.split(' ').slice(-1)[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={triggerDrop}
                disabled={dropping}
                className="flex-1 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md disabled:opacity-50"
              >
                <Hammer className="w-4 h-4" /> {dropping ? 'Falling...' : 'DROP IT!'}
              </button>
              <button
                onClick={resetPhone}
                className="px-3.5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 font-bold text-sm"
                title="Replace Phone"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {lastReport && (
            <div className="bg-slate-950 text-white rounded-3xl p-4 shadow-md animate-pop-in">
              <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300">Drop #{dropsCount} Report</div>
              <p className="text-sm mt-1.5 text-slate-100 leading-snug">{lastReport.verdict}</p>
              <div className="grid grid-cols-2 gap-2 mt-3 text-xs">
                <div className="bg-white/10 rounded-xl p-2">
                  <div className="text-slate-400">Damage</div>
                  <div className="font-mono font-bold text-lg text-red-300">-{lastReport.dmg}%</div>
                </div>
                <div className="bg-white/10 rounded-xl p-2">
                  <div className="text-slate-400">Repair Quote</div>
                  <div className="font-mono font-bold text-lg text-emerald-300">${lastReport.bill}</div>
                </div>
              </div>
              <div className="mt-3">
                <ShareButton
                  label="Share Drop Report"
                  text={`My ${phoneName} took -${lastReport.dmg}% damage dropping from ${height.meters.toLocaleString()}m onto ${surface.label} ($${lastReport.bill} repair!) on oddblox.fun`}
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white"
                />
              </div>
            </div>
          )}

          <AffiliateLink
            query={`Samsung Galaxy ${
              custom?.modelId === 'fold'
                ? 'Z Fold'
                : custom?.modelId === 'flip'
                ? 'Z Flip'
                : 'S Ultra'
            } rugged protective case screen protector`}
            label="Check real Galaxy prices & cases →"
            sublabel={
              health < 100
                ? 'Before your actual phone meets concrete.'
                : 'Compare real Galaxy phones & protective cases'
            }
          />
        </div>
      </div>
    </div>
  );
};

export default PhoneDropTest;
