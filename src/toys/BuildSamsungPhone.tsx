import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  RotateCcw,
  RotateCw,
  Trash2,
  Shuffle,
  Play,
  Copy,
  Layers,
  ZoomIn,
  ZoomOut,
  Hammer,
  Sparkles,
  Image as ImageIcon,
  X,
  Volume2,
  Undo2,
  Redo2,
  Smartphone,
} from 'lucide-react';
import { sfx, playNoiseBurst } from '../utils/audio';
import {
  loadStorage,
  saveStorage,
  SAMSUNG_STORAGE_KEY,
  SavedPhonePart,
  SavedSamsungDesign,
} from '../utils/storage';
import {
  SAMSUNG_MODELS,
  CHASSIS_COLORS,
  WALLPAPERS,
  SAMSUNG_PARTS,
  PART_MAP,
  TINT_PRESETS,
  PartGraphic,
} from './samsungData';
import { Confetti } from '../components/Confetti';
import { AffiliateLink } from '../components/AffiliateLink';
import { ShareButton } from '../components/ShareButton';

const DEFAULT_PARTS: SavedPhonePart[] = [
  { uid: 'init-1', partId: 'cam-triple', side: 'back', x: 22, y: 24, scale: 1, rotate: 0, tint: '#1f2937' },
  { uid: 'init-2', partId: 'cam-laser', side: 'back', x: 44, y: 17, scale: 0.9, rotate: 0, tint: '#fef08a' },
  { uid: 'init-3', partId: 'samsung-logo', side: 'back', x: 50, y: 78, scale: 1.05, rotate: 0, tint: '#e2e8f0' },
  { uid: 'init-4', partId: 'galaxy-ai', side: 'back', x: 50, y: 62, scale: 1, rotate: 0, tint: '#facc15' },
  { uid: 'init-5', partId: 's-pen', side: 'back', x: 91, y: 62, scale: 0.92, rotate: 0, tint: '#38bdf8' },
  { uid: 'init-6', partId: 'cam-punch', side: 'front', x: 50, y: 7, scale: 0.85, rotate: 0, tint: '#020617' },
  { uid: 'init-7', partId: 'ultrasonic-fp', side: 'front', x: 50, y: 78, scale: 1, rotate: 0, tint: '#38bdf8' },
];

type PartCategory = 'All' | 'Cameras' | 'Samsung Tech' | 'Ports & Retro' | 'Absurd';

interface BuildSamsungPhoneProps {
  onOpenToy?: (toyId: string) => void;
}

const TRAY_SCALE_MAP: Record<string, number> = {
  'cam-triple': 0.36,
  's-pen': 0.36,
  'fold-hinge': 0.27,
  'cam-dual': 0.48,
  'power-vol': 0.5,
  'antenna': 0.5,
  'cam-telescope': 0.48,
  'cup-holder': 0.55,
  'rotary-dial': 0.54,
  'qwerty-keys': 0.58,
  'cover-screen': 0.48,
  'solar-panel': 0.48,
  'removable-bat': 0.52,
  'nokia-bumper': 0.52,
  'kickstand': 0.56,
  'propeller': 0.62,
  'vapor-chamber': 0.58,
  'powershare': 0.66,
  'mini-fan': 0.68,
  'cam-periscope': 0.68,
  'cam-200mp': 0.72,
  'cam-popup': 0.66,
  'cam-laser': 0.66,
  'joystick': 0.66,
  'duct-tape': 0.72,
  'googly-eyes': 0.72,
};

const BuildSamsungPhone: React.FC<BuildSamsungPhoneProps> = ({ onOpenToy }) => {
  const saved = useMemo(() => loadStorage<SavedSamsungDesign | null>(SAMSUNG_STORAGE_KEY, null), []);

  const [phoneName, setPhoneName] = useState(saved?.name || 'Galaxy S26 Ultra Pro Max+');
  const [modelId, setModelId] = useState(saved?.modelId || 'ultra');
  const [bodyColor, setBodyColor] = useState(saved?.bodyColor || '#1e3a8a');
  const [wallpaperId, setWallpaperId] = useState(saved?.wallpaperId || 'oneui-aurora');
  const [customWallpaper, setCustomWallpaper] = useState<string | null>(saved?.customWallpaperUrl || null);
  const [parts, setParts] = useState<SavedPhonePart[]>(saved?.parts?.length ? saved.parts : DEFAULT_PARTS);
  const [history, setHistory] = useState<SavedPhonePart[][]>([]);
  const [future, setFuture] = useState<SavedPhonePart[][]>([]);

  const [side, setSide] = useState<'back' | 'front'>('back');
  const [selectedUid, setSelectedUid] = useState<string | null>(null);
  const [category, setCategory] = useState<PartCategory>('All');
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [keynoteOpen, setKeynoteOpen] = useState(false);
  const [confettiKey, setConfettiKey] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  const phoneRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ uid: string; startX: number; startY: number; origX: number; origY: number } | null>(null);

  const model = SAMSUNG_MODELS.find((m) => m.id === modelId) || SAMSUNG_MODELS[0];
  const colorMeta = CHASSIS_COLORS.find((c) => c.body.toLowerCase() === bodyColor.toLowerCase()) || {
    name: 'Custom Finish',
    body: bodyColor,
    frame: '#cbd5e1',
    sheen: 'rgba(255,255,255,0.22)',
  };
  const wallpaper = WALLPAPERS.find((w) => w.id === wallpaperId) || WALLPAPERS[0];

  const stats = useMemo(() => {
    let totalPrice = model.basePrice;
    let weightGrams = model.baseWeight;
    let batteryMah = model.baseBattery;
    let cameraMp = 0;
    let thicknessMm = model.baseThickness;
    let durabilityScore = model.baseDurability;
    let aiScore = 40;

    parts.forEach((p) => {
      const def = PART_MAP[p.partId];
      if (!def) return;
      totalPrice += def.price;
      weightGrams += def.weight;
      batteryMah += def.battery || 0;
      cameraMp += def.mp || 0;
      thicknessMm += def.thickness || 0;
      durabilityScore += def.durability || 0;
      aiScore += def.ai || 0;
    });

    return {
      totalPrice: Math.max(49, totalPrice),
      weightGrams: Math.max(90, weightGrams),
      batteryMah: Math.max(1200, batteryMah),
      cameraMp,
      thicknessMm: Number(Math.max(4.8, thicknessMm).toFixed(1)),
      durabilityScore: Math.max(8, Math.min(180, durabilityScore)),
      aiScore: Math.max(0, Math.min(200, aiScore)),
      pocketFit:
        weightGrams > 420 || thicknessMm > 20
          ? 'Needs a backpack'
          : weightGrams > 290 || thicknessMm > 14
          ? 'Cargo shorts only'
          : weightGrams > 230
          ? 'Slightly chunky'
          : 'Fits skinny jeans',
    };
  }, [model, parts]);

  // Persist live design so Phone Drop Test inherits it seamlessly
  useEffect(() => {
    const payload: SavedSamsungDesign = {
      name: phoneName,
      modelId,
      bodyColor,
      wallpaperId,
      customWallpaperUrl: customWallpaper,
      parts,
      totalPrice: stats.totalPrice,
      weightGrams: stats.weightGrams,
      batteryMah: stats.batteryMah,
      cameraMp: stats.cameraMp,
      durabilityScore: stats.durabilityScore,
      savedAt: Date.now(),
    };
    saveStorage(SAMSUNG_STORAGE_KEY, payload);
  }, [phoneName, modelId, bodyColor, wallpaperId, customWallpaper, parts, stats]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 2100);
  };

  const commitParts = (next: SavedPhonePart[]) => {
    setHistory((h) => [...h.slice(-24), parts]);
    setFuture([]);
    setParts(next);
  };

  const addPart = (partId: string) => {
    const def = PART_MAP[partId];
    if (!def) return;
    sfx.snap();
    if (side !== def.defaultSide) setSide(def.defaultSide);
    const offset = (parts.length % 5) * 4;
    const uid = `${partId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const newPart: SavedPhonePart = {
      uid,
      partId,
      side: def.defaultSide,
      x: Math.min(86, Math.max(14, (partId === 's-pen' ? 88 : 48) + (offset - 8))),
      y: Math.min(86, Math.max(14, (def.category === 'Cameras' ? 28 : 50) + (offset - 8))),
      scale: 1,
      rotate: 0,
      tint: def.defaultTint,
    };
    commitParts([...parts, newPart]);
    setSelectedUid(uid);
    showToast(`Added ${def.name} (${def.price >= 0 ? '+' : ''}$${def.price})`);
  };

  const updateSelected = (patch: Partial<SavedPhonePart>) => {
    if (!selectedUid) return;
    setParts((prev) => prev.map((p) => (p.uid === selectedUid ? { ...p, ...patch } : p)));
  };

  const deleteSelected = () => {
    if (!selectedUid) return;
    sfx.click();
    commitParts(parts.filter((p) => p.uid !== selectedUid));
    setSelectedUid(null);
  };

  const duplicateSelected = () => {
    const src = parts.find((p) => p.uid === selectedUid);
    if (!src) return;
    sfx.snap();
    const uid = `${src.partId}-${Date.now()}`;
    commitParts([...parts, { ...src, uid, x: Math.min(88, src.x + 8), y: Math.min(88, src.y + 8) }]);
    setSelectedUid(uid);
  };

  const moveLayer = (dir: 'up' | 'down') => {
    if (!selectedUid) return;
    const idx = parts.findIndex((p) => p.uid === selectedUid);
    if (idx < 0) return;
    const next = [...parts];
    const swap = dir === 'up' ? Math.min(parts.length - 1, idx + 1) : Math.max(0, idx - 1);
    if (swap === idx) return;
    [next[idx], next[swap]] = [next[swap], next[idx]];
    commitParts(next);
    sfx.click();
  };

  const undo = () => {
    if (!history.length) return;
    const prev = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));
    setFuture((f) => [parts, ...f]);
    setParts(prev);
    sfx.click();
  };

  const redo = () => {
    if (!future.length) return;
    const next = future[0];
    setFuture((f) => f.slice(1));
    setHistory((h) => [...h, parts]);
    setParts(next);
    sfx.click();
  };

  const applyPreset = (type: 'ultra' | 'fold' | 'chaos') => {
    sfx.pop();
    if (type === 'ultra') {
      setModelId('ultra');
      setBodyColor('#1e3a8a');
      setPhoneName('Galaxy S26 Ultra');
      commitParts(DEFAULT_PARTS);
      setSide('back');
    } else if (type === 'fold') {
      setModelId('fold');
      setBodyColor('#4c1d95');
      setPhoneName('Galaxy Z Fold Overkill');
      commitParts([
        { uid: 'f1', partId: 'fold-hinge', side: 'back', x: 50, y: 50, scale: 1.5, rotate: 0, tint: '#cbd5e1' },
        { uid: 'f2', partId: 'cam-triple', side: 'back', x: 18, y: 26, scale: 0.95, rotate: 0, tint: '#1f2937' },
        { uid: 'f3', partId: 'cover-screen', side: 'back', x: 76, y: 36, scale: 0.92, rotate: 0, tint: '#38bdf8' },
        { uid: 'f4', partId: 's-pen', side: 'back', x: 88, y: 74, scale: 0.9, rotate: -14, tint: '#facc15' },
        { uid: 'f5', partId: 'galaxy-ai', side: 'back', x: 24, y: 76, scale: 1.05, rotate: 0, tint: '#facc15' },
        { uid: 'f6', partId: 'knox-shield', side: 'back', x: 74, y: 76, scale: 0.85, rotate: 0, tint: '#22c55e' },
      ]);
      setSide('back');
    } else {
      const m = SAMSUNG_MODELS[Math.floor(Math.random() * SAMSUNG_MODELS.length)];
      const c = CHASSIS_COLORS[Math.floor(Math.random() * CHASSIS_COLORS.length)];
      setModelId(m.id);
      setBodyColor(c.body);
      const count = 8 + Math.floor(Math.random() * 6);
      const picked: SavedPhonePart[] = Array.from({ length: count }, (_, i) => {
        const def = SAMSUNG_PARTS[Math.floor(Math.random() * SAMSUNG_PARTS.length)];
        return {
          uid: `rand-${Date.now()}-${i}`,
          partId: def.id,
          side: Math.random() > 0.25 ? 'back' : 'front',
          x: 15 + Math.random() * 70,
          y: 14 + Math.random() * 72,
          scale: 0.75 + Math.random() * 0.5,
          rotate: (Math.random() - 0.5) * 40,
          tint: TINT_PRESETS[Math.floor(Math.random() * TINT_PRESETS.length)],
        };
      });
      const adjectives = ['Mega', 'Turbo', 'Uncanny', 'Suspicious', 'Ultimate', 'Pocket-Breaking', 'Forbidden'];
      const suffixes = ['Pro+', 'FE', 'Note', 'Ultra Max', 'Lite?', '2099', 'Unfolded'];
      setPhoneName(
        `Galaxy ${adjectives[Math.floor(Math.random() * adjectives.length)]} ${suffixes[Math.floor(Math.random() * suffixes.length)]}`
      );
      commitParts(picked);
      setConfettiKey((k) => k + 1);
      showToast('Randomized a masterpiece!');
    }
    setSelectedUid(null);
  };

  // Dragging parts on the phone canvas
  const onPartPointerDown = (e: React.PointerEvent, p: SavedPhonePart) => {
    e.stopPropagation();
    setSelectedUid(p.uid);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    dragRef.current = {
      uid: p.uid,
      startX: e.clientX,
      startY: e.clientY,
      origX: p.x,
      origY: p.y,
    };
  };

  const onPartPointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current || !phoneRef.current) return;
    const rect = phoneRef.current.getBoundingClientRect();
    const dx = ((e.clientX - dragRef.current.startX) / rect.width) * 100;
    const dy = ((e.clientY - dragRef.current.startY) / rect.height) * 100;
    const nx = Math.max(2, Math.min(98, dragRef.current.origX + dx));
    const ny = Math.max(2, Math.min(98, dragRef.current.origY + dy));
    setParts((prev) => prev.map((p) => (p.uid === dragRef.current!.uid ? { ...p, x: nx, y: ny } : p)));
  };

  const onPartPointerUp = () => {
    if (dragRef.current) {
      dragRef.current = null;
      sfx.snap();
    }
  };

  const onStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ rx: -py * 12, ry: px * 16 });
  };

  const handleWallpaperUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCustomWallpaper(reader.result);
        setSide('front');
        showToast('Custom wallpaper applied!');
      }
    };
    reader.readAsDataURL(file);
  };

  const keynotePitch = useMemo(() => {
    const counts = new Map<string, number>();
    parts.forEach((p) => counts.set(p.partId, (counts.get(p.partId) || 0) + 1));
    const bullets: string[] = [];
    if (stats.cameraMp >= 400) bullets.push(`${stats.cameraMp}MP combined optics — NASA politely asked us to stop.`);
    else if (stats.cameraMp > 0) bullets.push(`${stats.cameraMp}MP crisp Galaxy camera array with night-sky wizardry.`);
    if (counts.has('s-pen')) bullets.push('Integrated S Pen ready for notes, doodles & nervous clicking.');
    if (counts.has('headphone-jack')) bullets.push('The return of the legendary 3.5mm headphone jack.');
    if (counts.has('removable-bat')) bullets.push('Swappable battery door — instant 100% power like 2012.');
    if (counts.has('cup-holder')) bullets.push('Fold-out latte cup holder certified up to 2G cornering.');
    if (counts.has('apple-logo')) bullets.push('Mysterious rival fruit decal knocking $250 off the MSRP.');
    if (counts.has('nokia-bumper')) bullets.push('Brick-grade 3310 armor rated to crack sidewalk pavement.');
    if (counts.has('propeller')) bullets.push('Emergency rescue propeller deploys mid-drop.');
    if (counts.has('projector')) bullets.push('Built-in pocket cinema projector for impromptu movie nights.');
    if (counts.has('galaxy-ai')) bullets.push(`Galaxy AI Score: ${stats.aiScore}/200 — now with 900% more sparkles.`);
    if (!bullets.length) bullets.push('Pure minimalist slab. No buttons, no cameras, just immaculate vibes.');

    const spoken = `Introducing the all-new ${phoneName}. Built in ${colorMeta.name}, featuring ${stats.cameraMp} megapixels of camera power, a ${stats.batteryMah} milliamp-hour battery, weighing just ${stats.weightGrams} grams. Starting at only ${stats.totalPrice} dollars. One more thing — ${bullets[0]}`;
    return { bullets: bullets.slice(0, 5), spoken };
  }, [parts, stats, phoneName, colorMeta.name]);

  const openKeynote = () => {
    setKeynoteOpen(true);
    setConfettiKey((k) => k + 1);
    sfx.keynote();
    setTimeout(() => playNoiseBurst(0.9, 0.06, 1400), 750);
    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(keynotePitch.spoken);
        u.rate = 0.96;
        u.pitch = 0.98;
        window.speechSynthesis.speak(u);
      }
    } catch {
      // Speech synthesis optional
    }
  };

  const closeKeynote = () => {
    setKeynoteOpen(false);
    try {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  };

  const selectedPart = parts.find((p) => p.uid === selectedUid) || null;
  const visibleParts = parts.filter((p) => p.side === side);
  const filteredCatalog = category === 'All' ? SAMSUNG_PARTS : SAMSUNG_PARTS.filter((p) => p.category === category);

  const renderPhoneFace = (faceSide: 'back' | 'front', interactive = true) => {
    const faceParts = parts.filter((p) => p.side === faceSide);
    const isLight = bodyColor.toLowerCase() === '#f5f0e1';
    return (
      <div
        className="relative overflow-visible select-none shadow-[0_32px_70px_-18px_rgba(15,23,42,0.55)] transition-colors duration-300"
        style={{
          width: model.width,
          height: model.height,
          borderRadius: model.radius,
          backgroundColor: faceSide === 'back' ? bodyColor : '#09090b',
          border: `6px solid ${colorMeta.frame}`,
          boxShadow: `inset 0 0 0 1px rgba(255,255,255,0.18), 0 32px 65px -20px rgba(0,0,0,0.48)`,
        }}
        onClick={() => interactive && setSelectedUid(null)}
      >
        {/* Inner Surface */}
        {faceSide === 'back' ? (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              borderRadius: Math.max(4, model.radius - 6),
              background: `linear-gradient(145deg, ${colorMeta.sheen} 0%, transparent 45%, rgba(0,0,0,0.22) 100%)`,
            }}
          >
            {model.hinge === 'vertical' && (
              <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-2.5 bg-gradient-to-r from-black/35 via-white/25 to-black/35 border-x border-black/20" />
            )}
            {model.hinge === 'horizontal' && (
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-2.5 bg-gradient-to-b from-black/35 via-white/25 to-black/35 border-y border-black/20" />
            )}
            {!faceParts.length && (
              <div className={`absolute inset-0 flex items-center justify-center p-6 text-center text-xs font-bold ${isLight ? 'text-slate-600' : 'text-white/50'}`}>
                Click any component on the left to build your Galaxy!
              </div>
            )}
          </div>
        ) : (
          <div
            className="absolute inset-[5px] overflow-hidden pointer-events-none flex flex-col justify-between p-4"
            style={{
              borderRadius: Math.max(4, model.radius - 10),
              background: customWallpaper ? `url(${customWallpaper}) center/cover` : wallpaper.css,
            }}
          >
            <div className="flex items-center justify-between text-[10px] font-bold text-white/90 drop-shadow">
              <span>9:41</span>
              <span className="font-mono">5G+ 100%</span>
            </div>
            <div className="my-auto text-center drop-shadow-lg">
              <div className="font-display text-5xl font-bold text-white tracking-tight leading-none">
                {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}
              </div>
              <div className="text-[11px] font-semibold text-white/85 mt-1.5">{phoneName}</div>
            </div>
            <div className="grid grid-cols-4 gap-2.5 px-2 pb-1">
              {['#22c55e', '#3b82f6', '#f59e0b', '#ec4899'].map((col, idx) => (
                <div key={idx} className="h-9 rounded-xl shadow-md border border-white/25" style={{ backgroundColor: col, opacity: 0.92 }} />
              ))}
            </div>
            {model.hinge === 'vertical' && (
              <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[3px] bg-black/20" />
            )}
            {model.hinge === 'horizontal' && (
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[3px] bg-black/20" />
            )}
          </div>
        )}

        {/* Placed Parts */}
        {faceParts.map((p) => {
          const isSelected = interactive && p.uid === selectedUid;
          return (
            <div
              key={p.uid}
              onPointerDown={interactive ? (e) => onPartPointerDown(e, p) : undefined}
              onPointerMove={interactive ? onPartPointerMove : undefined}
              onPointerUp={interactive ? onPartPointerUp : undefined}
              onClick={interactive ? (e) => { e.stopPropagation(); setSelectedUid(p.uid); } : undefined}
              className={`absolute flex items-center justify-center touch-none ${interactive ? 'cursor-grab active:cursor-grabbing' : ''} ${
                isSelected ? 'ring-2 ring-amber-400 ring-offset-2 ring-offset-transparent rounded-xl z-40' : ''
              }`}
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                transform: `translate(-50%, -50%) scale(${p.scale}) rotate(${p.rotate}deg)`,
              }}
            >
              <PartGraphic partId={p.partId} tint={p.tint} />
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <Confetti burstKey={confettiKey} />

      {/* Header bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-950 text-blue-200 text-[11px] font-bold tracking-wider uppercase mb-2">
            <Sparkles className="w-3 h-3" /> Galaxy Design Lab
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-[#111318] tracking-tight">
            Build a Samsung Phone
          </h1>
          <p className="text-slate-600 text-sm md:text-base mt-1">
            Snap parts onto the back or screen, drag to arrange, customize colors & launch your own Unpacked Keynote.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => applyPreset('ultra')}
            className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold hover:border-slate-400 transition"
          >
            S26 Ultra Preset
          </button>
          <button
            onClick={() => applyPreset('fold')}
            className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold hover:border-slate-400 transition"
          >
            Z Fold Preset
          </button>
          <button
            onClick={() => applyPreset('chaos')}
            className="px-3 py-2 rounded-xl bg-amber-100 border border-amber-300 text-amber-950 text-xs font-bold flex items-center gap-1.5 hover:bg-amber-200 transition"
          >
            <Shuffle className="w-3.5 h-3.5" /> Randomize
          </button>
          {onOpenToy && (
            <button
              onClick={() => onOpenToy('phone-drop-test')}
              className="px-3.5 py-2 rounded-xl bg-orange-600 text-white text-xs font-bold flex items-center gap-1.5 hover:bg-orange-700 transition shadow-sm"
            >
              <Hammer className="w-3.5 h-3.5" /> Drop Test It →
            </button>
          )}
          <button
            onClick={openKeynote}
            className="px-4 py-2 rounded-xl bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 hover:bg-blue-800 transition shadow-md"
          >
            <Play className="w-3.5 h-3.5 fill-current" /> Unpacked Keynote
          </button>
          <ShareButton
            label="Share Build"
            text={`I built the ${phoneName} (${stats.cameraMp}MP, ${stats.batteryMah}mAh, ${stats.weightGrams}g, $${stats.totalPrice.toLocaleString()}) on oddblox.fun!`}
            className="bg-white border border-slate-200 hover:border-slate-400 text-slate-900"
          />
        </div>
      </div>

      {/* Main 3-column workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-[296px_1fr_276px] gap-5 items-start">
        {/* LEFT: Parts Tray */}
        <div className="order-2 lg:order-1 bg-white border border-slate-200 rounded-3xl p-4 shadow-sm lg:max-h-[760px] flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-bold text-base">Parts Tray ({filteredCatalog.length})</h2>
            <span className="text-[11px] font-semibold text-slate-400">Click to attach</span>
          </div>

          <div className="flex flex-wrap gap-1.5 mb-3">
            {(['All', 'Cameras', 'Samsung Tech', 'Ports & Retro', 'Absurd'] as PartCategory[]).map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition ${
                  category === cat
                    ? 'bg-[#111318] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2 overflow-y-auto pr-1 flex-1 min-h-[280px] max-h-[600px]">
            {filteredCatalog.map((part) => (
              <button
                key={part.id}
                onClick={() => addPart(part.id)}
                title={part.blurb}
                className="group p-2.5 rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-blue-50 hover:border-blue-300 transition text-left flex flex-col items-center gap-1.5 overflow-hidden"
              >
                <div className="w-full h-16 flex items-center justify-center overflow-hidden rounded-xl">
                  <div
                    className="flex items-center justify-center transition-transform duration-150 group-hover:scale-110 shrink-0"
                    style={{ transform: `scale(${TRAY_SCALE_MAP[part.id] ?? 0.72})` }}
                  >
                    <PartGraphic partId={part.id} tint={part.defaultTint} />
                  </div>
                </div>
                <div className="w-full text-center">
                  <div className="text-[11px] font-bold text-slate-800 leading-tight line-clamp-2">{part.name}</div>
                  <div className={`font-mono text-[10px] font-bold mt-0.5 ${part.price < 0 ? 'text-emerald-600' : 'text-slate-500'}`}>
                    {part.price >= 0 ? `+$${part.price}` : `-$${Math.abs(part.price)}`}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* CENTER: Interactive Phone Stage */}
        <div
          className="order-1 lg:order-2 bg-gradient-to-b from-slate-100 via-white to-slate-100 border border-slate-200 rounded-3xl p-5 flex flex-col items-center shadow-inner relative min-h-[600px] lg:min-h-[640px]"
          onMouseMove={onStageMouseMove}
          onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        >
          {/* Floating controls */}
          <div className="w-full flex flex-wrap items-center justify-between gap-2 mb-4 z-10">
            <div className="inline-flex bg-slate-200/80 p-1 rounded-xl">
              <button
                onClick={() => { setSide('back'); setSelectedUid(null); sfx.click(); }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                  side === 'back' ? 'bg-white shadow text-slate-900' : 'text-slate-600'
                }`}
              >
                Back View
              </button>
              <button
                onClick={() => { setSide('front'); setSelectedUid(null); sfx.click(); }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                  side === 'front' ? 'bg-white shadow text-slate-900' : 'text-slate-600'
                }`}
              >
                Screen View
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={undo}
                disabled={!history.length}
                title="Undo"
                className="p-2 rounded-xl bg-white border border-slate-200 disabled:opacity-40 hover:bg-slate-50"
              >
                <Undo2 className="w-4 h-4" />
              </button>
              <button
                onClick={redo}
                disabled={!future.length}
                title="Redo"
                className="p-2 rounded-xl bg-white border border-slate-200 disabled:opacity-40 hover:bg-slate-50"
              >
                <Redo2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  commitParts([]);
                  setSelectedUid(null);
                  sfx.click();
                }}
                title="Clear all parts"
                className="p-2 rounded-xl bg-white border border-slate-200 text-red-600 hover:bg-red-50"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 3D Tilt Phone Mount */}
          <div className="flex-1 flex items-center justify-center py-6">
            <div
              ref={phoneRef}
              className="transition-transform duration-150 ease-out"
              style={{
                transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }}
            >
              {renderPhoneFace(side, true)}
            </div>
          </div>

          {/* Selected Part Toolbar */}
          <div className="w-full min-h-[54px] flex items-center justify-center mt-2">
            {selectedPart ? (
              <div className="flex flex-wrap items-center gap-2 bg-[#111318] text-white px-3.5 py-2 rounded-2xl shadow-lg animate-pop-in">
                <span className="text-xs font-bold text-amber-300 mr-1">
                  {PART_MAP[selectedPart.partId]?.name}
                </span>
                <button onClick={() => updateSelected({ scale: Math.max(0.45, selectedPart.scale - 0.12) })} className="p-1 hover:bg-white/15 rounded-lg" title="Shrink">
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <button onClick={() => updateSelected({ scale: Math.min(2.1, selectedPart.scale + 0.12) })} className="p-1 hover:bg-white/15 rounded-lg" title="Enlarge">
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
                <button onClick={() => updateSelected({ rotate: selectedPart.rotate - 15 })} className="p-1 hover:bg-white/15 rounded-lg" title="Rotate left">
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button onClick={() => updateSelected({ rotate: selectedPart.rotate + 15 })} className="p-1 hover:bg-white/15 rounded-lg" title="Rotate right">
                  <RotateCw className="w-3.5 h-3.5" />
                </button>
                <button onClick={() => moveLayer('up')} className="p-1 hover:bg-white/15 rounded-lg" title="Bring forward">
                  <Layers className="w-3.5 h-3.5" />
                </button>
                <button onClick={duplicateSelected} className="p-1 hover:bg-white/15 rounded-lg" title="Duplicate">
                  <Copy className="w-3.5 h-3.5" />
                </button>
                <div className="flex items-center gap-1 ml-1 pl-2 border-l border-white/20">
                  {TINT_PRESETS.slice(0, 6).map((hex) => (
                    <button
                      key={hex}
                      onClick={() => updateSelected({ tint: hex })}
                      className={`w-4 h-4 rounded-full border ${selectedPart.tint === hex ? 'border-white scale-110' : 'border-white/30'}`}
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
                <button onClick={deleteSelected} className="p-1 ml-1 text-red-400 hover:bg-red-500/20 rounded-lg" title="Remove">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="text-xs font-medium text-slate-400">
                Showing {visibleParts.length} {side} part{visibleParts.length === 1 ? '' : 's'} • Drag any part to reposition, click to resize/tint.
              </div>
            )}
          </div>

          {toast && (
            <div className="absolute top-16 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full bg-[#111318] text-white text-xs font-bold shadow-lg pointer-events-none animate-pop-in z-50">
              {toast}
            </div>
          )}
        </div>

        {/* RIGHT: Config & Live Specs */}
        <div className="order-3 space-y-4">
          {/* Price & Spec Sheet */}
          <div className="bg-slate-950 text-white rounded-3xl p-5 shadow-md">
            <div className="text-[11px] font-bold uppercase tracking-widest text-blue-300">Estimated MSRP</div>
            <div className="font-mono text-4xl font-extrabold tracking-tight mt-0.5 text-emerald-300">
              ${stats.totalPrice.toLocaleString()}
            </div>
            <input
              type="text"
              value={phoneName}
              onChange={(e) => setPhoneName(e.target.value)}
              maxLength={40}
              className="mt-3 w-full bg-white/10 border border-white/15 rounded-xl px-3 py-2 text-sm font-bold text-white outline-none focus:border-blue-400"
              aria-label="Phone model name"
            />

            <div className="grid grid-cols-2 gap-2.5 mt-4 text-xs">
              <div className="bg-white/5 rounded-xl p-2.5 border border-white/10">
                <div className="text-slate-400">Cameras</div>
                <div className="font-mono font-bold text-base">{stats.cameraMp} MP</div>
              </div>
              <div className="bg-white/5 rounded-xl p-2.5 border border-white/10">
                <div className="text-slate-400">Battery</div>
                <div className="font-mono font-bold text-base">{stats.batteryMah} mAh</div>
              </div>
              <div className="bg-white/5 rounded-xl p-2.5 border border-white/10">
                <div className="text-slate-400">Weight</div>
                <div className="font-mono font-bold text-base">{stats.weightGrams} g</div>
              </div>
              <div className="bg-white/5 rounded-xl p-2.5 border border-white/10">
                <div className="text-slate-400">Thickness</div>
                <div className="font-mono font-bold text-base">{stats.thicknessMm} mm</div>
              </div>
              <div className="bg-white/5 rounded-xl p-2.5 border border-white/10">
                <div className="text-slate-400">Durability</div>
                <div className="font-mono font-bold text-base text-amber-300">{stats.durabilityScore} pts</div>
              </div>
              <div className="bg-white/5 rounded-xl p-2.5 border border-white/10">
                <div className="text-slate-400">Galaxy AI</div>
                <div className="font-mono font-bold text-base text-blue-300">{stats.aiScore}/200</div>
              </div>
            </div>
            <div className="mt-3 text-[11px] font-semibold text-slate-300 flex items-center justify-between border-t border-white/10 pt-2.5">
              <span>Pocket Fit</span>
              <span className="text-amber-300 font-bold">{stats.pocketFit}</span>
            </div>
          </div>

          {/* Model Selector */}
          <div className="bg-white border border-slate-200 rounded-3xl p-4 shadow-sm space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-500">
              <Smartphone className="w-3.5 h-3.5" /> Form Factor
            </div>
            <div className="grid grid-cols-2 gap-2">
              {SAMSUNG_MODELS.map((m) => (
                <button
                  key={m.id}
                  onClick={() => { setModelId(m.id); sfx.click(); }}
                  className={`p-2.5 rounded-xl border text-left transition ${
                    modelId === m.id
                      ? 'border-blue-600 bg-blue-50 text-blue-950'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="text-xs font-bold">{m.shortName}</div>
                  <div className="text-[10px] text-slate-500">${m.basePrice} base</div>
                </button>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-100">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
                Chassis Color
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {CHASSIS_COLORS.map((c) => (
                  <button
                    key={c.name}
                    title={c.name}
                    onClick={() => { setBodyColor(c.body); sfx.click(); }}
                    className={`w-7 h-7 rounded-full border-2 transition ${
                      bodyColor.toLowerCase() === c.body.toLowerCase()
                        ? 'border-blue-600 scale-110 ring-2 ring-blue-200'
                        : 'border-slate-300'
                    }`}
                    style={{ backgroundColor: c.body }}
                  />
                ))}
                <input
                  type="color"
                  value={bodyColor}
                  onChange={(e) => setBodyColor(e.target.value)}
                  className="w-7 h-7 rounded-full border border-slate-300 cursor-pointer"
                  title="Custom chassis color"
                />
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">Wallpaper</span>
                <label className="text-[11px] font-bold text-blue-700 hover:underline cursor-pointer flex items-center gap-1">
                  <ImageIcon className="w-3 h-3" /> Upload
                  <input type="file" accept="image/*" onChange={handleWallpaperUpload} className="hidden" />
                </label>
              </div>
              <div className="grid grid-cols-6 gap-1.5">
                {WALLPAPERS.map((w) => (
                  <button
                    key={w.id}
                    title={w.name}
                    onClick={() => {
                      setCustomWallpaper(null);
                      setWallpaperId(w.id);
                      setSide('front');
                      sfx.click();
                    }}
                    className={`h-8 rounded-lg border-2 transition ${
                      !customWallpaper && wallpaperId === w.id ? 'border-blue-600 scale-105' : 'border-transparent'
                    }`}
                    style={{ background: w.css }}
                  />
                ))}
              </div>
            </div>
          </div>

          <AffiliateLink
            query={`Samsung Galaxy ${
              modelId === 'fold'
                ? 'Z Fold'
                : modelId === 'flip'
                ? 'Z Flip'
                : modelId === 'note'
                ? 'S Ultra S Pen'
                : 'S Ultra'
            } phone case`}
            label="Check real Galaxy prices & cases →"
            sublabel={`Real-world ${model.shortName} listings & accessories`}
          />
        </div>
      </div>

      {/* UNPACKED KEYNOTE MODAL */}
      {keynoteOpen && (
        <div className="fixed inset-0 z-[100] bg-[radial-gradient(circle_at_50%_20%,#1e3a8a_0%,#05070e_62%,#000_100%)] text-white flex flex-col items-center justify-center p-6 overflow-y-auto">
          <button
            onClick={closeKeynote}
            className="absolute top-5 right-5 p-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20"
            aria-label="Exit Keynote"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="text-[11px] font-mono font-bold tracking-[0.35em] uppercase text-blue-300 mb-3 flex items-center gap-2">
            <Volume2 className="w-4 h-4 animate-pulse" /> Galaxy Unpacked Live
          </div>

          <h2 className="font-display text-4xl md:text-6xl font-bold text-center bg-gradient-to-b from-white to-blue-300 bg-clip-text text-transparent">
            {phoneName}
          </h2>
          <p className="text-blue-200/80 text-sm md:text-base mt-2 text-center max-w-xl">
            {colorMeta.name} • {stats.cameraMp}MP • {stats.batteryMah}mAh • {stats.weightGrams}g • Starting at{' '}
            <span className="font-mono font-bold text-emerald-300">${stats.totalPrice.toLocaleString()}</span>
          </p>

          <div className="my-8 flex items-center justify-center gap-10 flex-wrap">
            <div className="animate-keynote-spin scale-[0.78] sm:scale-[0.88]">
              {renderPhoneFace(side, false)}
            </div>
            <div className="max-w-sm space-y-3 bg-white/5 border border-white/15 backdrop-blur-md rounded-3xl p-5">
              <div className="text-xs font-extrabold uppercase tracking-wider text-amber-300">Keynote Highlights</div>
              <ul className="space-y-2.5 text-sm text-slate-100">
                {keynotePitch.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-blue-400 font-black">✦</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3 flex gap-2 border-t border-white/10">
                <button
                  onClick={() => setSide((s) => (s === 'back' ? 'front' : 'back'))}
                  className="flex-1 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold"
                >
                  Flip ({side === 'back' ? 'Front' : 'Back'})
                </button>
                <ShareButton
                  label="Share"
                  text={`Unveiling my ${phoneName} (${stats.cameraMp}MP, ${stats.batteryMah}mAh, $${stats.totalPrice.toLocaleString()}) on oddblox.fun!`}
                  className="bg-blue-500 hover:bg-blue-600 text-white"
                />
                {onOpenToy && (
                  <button
                    onClick={() => {
                      closeKeynote();
                      onOpenToy('phone-drop-test');
                    }}
                    className="flex-1 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-xs font-bold"
                  >
                    Drop Test It →
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BuildSamsungPhone;
