import React from 'react';

export interface SamsungModel {
  id: string;
  name: string;
  shortName: string;
  basePrice: number;
  baseWeight: number;
  baseBattery: number;
  baseThickness: number;
  baseDurability: number;
  width: number;
  height: number;
  radius: number;
  hinge?: 'vertical' | 'horizontal';
  tag: string;
}

export interface SamsungPartDef {
  id: string;
  name: string;
  category: 'Cameras' | 'Samsung Tech' | 'Ports & Retro' | 'Absurd';
  price: number;
  weight: number;
  battery?: number;
  mp?: number;
  thickness?: number;
  durability?: number;
  ai?: number;
  defaultSide: 'back' | 'front';
  defaultTint: string;
  blurb: string;
}

export interface ChassisColor {
  name: string;
  body: string;
  frame: string;
  sheen: string;
}

export interface WallpaperDef {
  id: string;
  name: string;
  css: string;
}

export const SAMSUNG_MODELS: SamsungModel[] = [
  {
    id: 'ultra',
    name: 'Galaxy S26 Ultra',
    shortName: 'S26 Ultra',
    basePrice: 549,
    baseWeight: 198,
    baseBattery: 4500,
    baseThickness: 7.4,
    baseDurability: 78,
    width: 240,
    height: 468,
    radius: 18,
    tag: 'Flat titanium slab',
  },
  {
    id: 'fold',
    name: 'Galaxy Z Fold ∞',
    shortName: 'Z Fold',
    basePrice: 899,
    baseWeight: 238,
    baseBattery: 4400,
    baseThickness: 11.2,
    baseDurability: 58,
    width: 316,
    height: 420,
    radius: 22,
    hinge: 'vertical',
    tag: 'Twice the glass, twice the drama',
  },
  {
    id: 'flip',
    name: 'Galaxy Z Flip Clamshell',
    shortName: 'Z Flip',
    basePrice: 649,
    baseWeight: 184,
    baseBattery: 3700,
    baseThickness: 14.1,
    baseDurability: 62,
    width: 232,
    height: 420,
    radius: 30,
    hinge: 'horizontal',
    tag: 'Snaps shut with pure attitude',
  },
  {
    id: 'note',
    name: 'Galaxy Note Throwback',
    shortName: 'Note Classic',
    basePrice: 449,
    baseWeight: 205,
    baseBattery: 4000,
    baseThickness: 8.8,
    baseDurability: 84,
    width: 256,
    height: 458,
    radius: 26,
    tag: 'Chunky, beloved & unapologetic',
  },
];

export const CHASSIS_COLORS: ChassisColor[] = [
  { name: 'Titanium Gray', body: '#6b7280', frame: '#d1d5db', sheen: 'rgba(255,255,255,0.22)' },
  { name: 'Phantom Black', body: '#18181b', frame: '#3f3f46', sheen: 'rgba(255,255,255,0.14)' },
  { name: 'Cobalt Violet', body: '#4c1d95', frame: '#c4b5fd', sheen: 'rgba(216,180,254,0.28)' },
  { name: 'Titanium Blue', body: '#1e3a8a', frame: '#93c5fd', sheen: 'rgba(147,197,253,0.26)' },
  { name: 'Cream Silk', body: '#f5f0e1', frame: '#d6ccb2', sheen: 'rgba(255,255,255,0.45)' },
  { name: 'Jade Mint', body: '#0f766e', frame: '#99f6e4', sheen: 'rgba(153,246,228,0.24)' },
  { name: 'Amber Yellow', body: '#d97706', frame: '#fde68a', sheen: 'rgba(254,240,138,0.3)' },
  { name: 'Burgundy', body: '#7f1d1d', frame: '#fca5a5', sheen: 'rgba(254,202,202,0.22)' },
];

export const WALLPAPERS: WallpaperDef[] = [
  {
    id: 'oneui-aurora',
    name: 'One UI Aurora',
    css: 'radial-gradient(circle at 22% 20%, #38bdf8 0%, #4f46e5 44%, #0b1120 100%)',
  },
  {
    id: 'galaxy-bloom',
    name: 'Galaxy Bloom',
    css: 'radial-gradient(circle at 70% 30%, #f472b6 0%, #7e22ce 48%, #090d16 100%)',
  },
  {
    id: 'mint-wave',
    name: 'Mint Wave',
    css: 'linear-gradient(155deg, #2dd4bf 0%, #0284c7 52%, #0f172a 100%)',
  },
  {
    id: 'desert-gold',
    name: 'Desert Titanium',
    css: 'linear-gradient(160deg, #fde68a 0%, #d97706 50%, #451a03 100%)',
  },
  {
    id: 'retro-matrix',
    name: 'Matrix Grid',
    css: 'radial-gradient(circle at 50% 40%, #22c55e 0%, #052e16 70%, #000000 100%)',
  },
  {
    id: 'pure-black',
    name: 'AMOLED Void',
    css: 'linear-gradient(180deg, #09090b 0%, #18181b 100%)',
  },
];

export const SAMSUNG_PARTS: SamsungPartDef[] = [
  { id: 'cam-200mp', name: '200MP Main Ring', category: 'Cameras', price: 240, weight: 14, mp: 200, thickness: 1.8, durability: -2, ai: 12, defaultSide: 'back', defaultTint: '#111827', blurb: 'So sharp you can count dust on Saturn.' },
  { id: 'cam-periscope', name: '100× Periscope Zoom', category: 'Cameras', price: 320, weight: 22, mp: 50, thickness: 2.6, durability: -4, ai: 15, defaultSide: 'back', defaultTint: '#0f172a', blurb: 'Definitely not enhancing the Moon with AI.' },
  { id: 'cam-triple', name: 'Triple Camera Stack', category: 'Cameras', price: 390, weight: 26, mp: 262, thickness: 2.1, durability: -3, ai: 18, defaultSide: 'back', defaultTint: '#1f2937', blurb: 'Classic floating Galaxy rings.' },
  { id: 'cam-dual', name: 'Dual Ring Cam', category: 'Cameras', price: 150, weight: 12, mp: 62, thickness: 1.2, durability: -1, ai: 6, defaultSide: 'back', defaultTint: '#1e293b', blurb: 'Clean, sensible, suspiciously minimal.' },
  { id: 'cam-laser', name: 'Laser Focus + Flash', category: 'Cameras', price: 65, weight: 4, mp: 0, thickness: 0.4, durability: 0, ai: 5, defaultSide: 'back', defaultTint: '#fef08a', blurb: 'Paints cats red while shooting photos.' },
  { id: 'cam-punch', name: 'Punch-Hole Selfie', category: 'Cameras', price: 75, weight: 3, mp: 12, thickness: 0, durability: -1, ai: 4, defaultSide: 'front', defaultTint: '#020617', blurb: 'Tiny dot, maximum bezel bragging rights.' },
  { id: 'cam-popup', name: 'Pop-Up Selfie Tower', category: 'Cameras', price: 190, weight: 18, mp: 32, thickness: 0.6, durability: -8, ai: 5, defaultSide: 'front', defaultTint: '#334155', blurb: 'Whirrs out dramatically for every selfie.' },
  { id: 'cam-telescope', name: 'Giant Telescope Lens', category: 'Cameras', price: 680, weight: 95, mp: 800, thickness: 18.0, durability: -12, ai: 22, defaultSide: 'back', defaultTint: '#1e293b', blurb: 'Can photograph your neighbor’s thoughts.' },

  { id: 's-pen', name: 'S Pen Stylus', category: 'Samsung Tech', price: 129, weight: 8, battery: 120, thickness: 0.5, durability: 2, ai: 14, defaultSide: 'back', defaultTint: '#38bdf8', blurb: 'Click it 400 times during boring meetings.' },
  { id: 'galaxy-ai', name: 'Galaxy AI Badge', category: 'Samsung Tech', price: 99, weight: 0, thickness: 0, durability: 0, ai: 45, defaultSide: 'back', defaultTint: '#facc15', blurb: 'Adds 45% more marketing buzzwords instantly.' },
  { id: 'samsung-logo', name: 'Samsung Wordmark', category: 'Samsung Tech', price: 49, weight: 0, thickness: 0, durability: 3, ai: 2, defaultSide: 'back', defaultTint: '#e2e8f0', blurb: 'Clean, proud, slightly understated.' },
  { id: 'bixby-btn', name: 'Bixby Button', category: 'Samsung Tech', price: 25, weight: 2, thickness: 0.3, durability: 1, ai: -5, defaultSide: 'back', defaultTint: '#6366f1', blurb: 'Pressed exclusively by accident.' },
  { id: 'power-vol', name: 'Side Button Bar', category: 'Samsung Tech', price: 45, weight: 3, thickness: 0.4, durability: 2, ai: 0, defaultSide: 'front', defaultTint: '#94a3b8', blurb: 'Yes, you actually need to lock the screen.' },
  { id: 'fold-hinge', name: 'Armored Fold Hinge', category: 'Samsung Tech', price: 540, weight: 42, battery: -150, thickness: 3.4, durability: -14, ai: 10, defaultSide: 'back', defaultTint: '#cbd5e1', blurb: 'Rated for 200,000 dramatic slams.' },
  { id: 'cover-screen', name: 'Flex Cover Display', category: 'Samsung Tech', price: 260, weight: 16, battery: 400, thickness: 1.0, durability: -9, ai: 12, defaultSide: 'back', defaultTint: '#38bdf8', blurb: 'Text back without ever opening your phone.' },
  { id: 'ultrasonic-fp', name: 'Ultrasonic Fingerprint', category: 'Samsung Tech', price: 85, weight: 1, thickness: 0, durability: 1, ai: 4, defaultSide: 'front', defaultTint: '#38bdf8', blurb: 'Works 98% of the time unless your thumb is dry.' },
  { id: 'knox-shield', name: 'Knox Security Vault', category: 'Samsung Tech', price: 90, weight: 4, thickness: 0.2, durability: 18, ai: 8, defaultSide: 'back', defaultTint: '#22c55e', blurb: 'Protects your memes like state secrets.' },
  { id: 'vapor-chamber', name: 'XL Vapor Chamber', category: 'Samsung Tech', price: 110, weight: 20, battery: 200, thickness: 0.9, durability: 8, ai: 6, defaultSide: 'back', defaultTint: '#fb923c', blurb: 'Finally keeps Genshin cool in July.' },
  { id: 'powershare', name: 'PowerShare Coil', category: 'Samsung Tech', price: 75, weight: 11, battery: 1200, thickness: 0.8, durability: 2, ai: 3, defaultSide: 'back', defaultTint: '#06b6d4', blurb: 'Sacrifices your battery to save your earbuds.' },
  { id: 'dex-pin', name: 'DeX Desktop Dock', category: 'Samsung Tech', price: 115, weight: 9, battery: 300, thickness: 0.5, durability: 4, ai: 16, defaultSide: 'back', defaultTint: '#a78bfa', blurb: 'Turns your pocket into a shockingly decent PC.' },

  { id: 'usb-c', name: 'USB-C 100W Port', category: 'Ports & Retro', price: 55, weight: 3, battery: 200, thickness: 0.2, durability: 2, ai: 0, defaultSide: 'front', defaultTint: '#94a3b8', blurb: 'Works upside down AND right side up.' },
  { id: 'headphone-jack', name: '3.5mm Headphone Jack', category: 'Ports & Retro', price: 89, weight: 4, thickness: 0.6, durability: 3, ai: 0, defaultSide: 'front', defaultTint: '#f59e0b', blurb: 'A miracle of lost ancient engineering.' },
  { id: 'microsd', name: 'MicroSD 2TB Slot', category: 'Ports & Retro', price: 79, weight: 3, thickness: 0.3, durability: 2, ai: 0, defaultSide: 'back', defaultTint: '#cbd5e1', blurb: 'Cloud subscriptions hate this one trick.' },
  { id: 'removable-bat', name: 'Removable Battery', category: 'Ports & Retro', price: 65, weight: 15, battery: 2500, thickness: 1.5, durability: 14, ai: -2, defaultSide: 'back', defaultTint: '#64748b', blurb: 'Snap back to 100% in 4 seconds flat.' },
  { id: 'ir-blaster', name: 'IR TV Blaster', category: 'Ports & Retro', price: 35, weight: 2, thickness: 0.2, durability: 1, ai: 2, defaultSide: 'back', defaultTint: '#ef4444', blurb: 'Change restaurant TV channels mischievously.' },
  { id: 'home-button', name: 'Physical Home Button', category: 'Ports & Retro', price: 50, weight: 4, thickness: 0.4, durability: 5, ai: -6, defaultSide: 'front', defaultTint: '#f8fafc', blurb: 'Satisfying crunch of 2013 nostalgia.' },
  { id: 'qwerty-keys', name: 'Slide-Out QWERTY', category: 'Ports & Retro', price: 185, weight: 48, thickness: 4.5, durability: 10, ai: -4, defaultSide: 'front', defaultTint: '#1f2937', blurb: 'Type 120 WPM blind under a school desk.' },
  { id: 'antenna', name: 'Retractable TV Antenna', category: 'Ports & Retro', price: 40, weight: 12, thickness: 0.5, durability: -3, ai: -3, defaultSide: 'back', defaultTint: '#e2e8f0', blurb: 'Catches 2 bars of fuzzy cartoon broadcasts.' },
  { id: 'notif-led', name: 'RGB Notification LED', category: 'Ports & Retro', price: 29, weight: 1, thickness: 0.1, durability: 1, ai: 2, defaultSide: 'front', defaultTint: '#22c55e', blurb: 'Missed it every single day since 2018.' },

  { id: 'mini-fan', name: 'Turbo Cooling Fan', category: 'Absurd', price: 140, weight: 52, battery: -450, thickness: 6.0, durability: -4, ai: 11, defaultSide: 'back', defaultTint: '#22d3ee', blurb: 'Doubles as a desktop hovercraft.' },
  { id: 'cup-holder', name: 'Fold-Out Cup Holder', category: 'Absurd', price: 199, weight: 88, thickness: 9.0, durability: -5, ai: 4, defaultSide: 'back', defaultTint: '#f43f5e', blurb: 'Holds an iced latte at up to 2G turns.' },
  { id: 'googly-eyes', name: 'Googly Eyes', category: 'Absurd', price: 12, weight: 2, thickness: 1.4, durability: 2, ai: 9, defaultSide: 'back', defaultTint: '#ffffff', blurb: 'Dramatically increases eye contact.' },
  { id: 'solar-panel', name: 'Roof Solar Panel', category: 'Absurd', price: 210, weight: 38, battery: 3800, thickness: 2.2, durability: 4, ai: 7, defaultSide: 'back', defaultTint: '#1d4ed8', blurb: 'Charges 1% every sunny Tuesday.' },
  { id: 'projector', name: 'Mini Cinema Projector', category: 'Absurd', price: 420, weight: 64, battery: -600, thickness: 5.5, durability: -6, ai: 14, defaultSide: 'back', defaultTint: '#f59e0b', blurb: 'Galaxy Beam lives again!' },
  { id: 'nokia-bumper', name: '3310 Armor Bumper', category: 'Absurd', price: 15, weight: 145, thickness: 7.0, durability: 68, ai: -5, defaultSide: 'back', defaultTint: '#334155', blurb: 'Cracks the concrete instead of the glass.' },
  { id: 'kickstand', name: 'Monitor Stand Legs', category: 'Absurd', price: 999, weight: 180, thickness: 8.5, durability: 6, ai: 0, defaultSide: 'back', defaultTint: '#cbd5e1', blurb: 'Yes, it really costs nine hundred ninety-nine.' },
  { id: 'propeller', name: 'Rescue Propeller', category: 'Absurd', price: 280, weight: 46, battery: -300, thickness: 3.0, durability: 24, ai: 6, defaultSide: 'back', defaultTint: '#ef4444', blurb: 'Deploys automatically when you drop it.' },
  { id: 'rotary-dial', name: 'Rotary Dial Pad', category: 'Absurd', price: 95, weight: 60, thickness: 5.0, durability: 12, ai: -15, defaultSide: 'front', defaultTint: '#d97706', blurb: 'Takes 45 seconds to dial 911.' },
  { id: 'joystick', name: 'Arcade Joystick', category: 'Absurd', price: 110, weight: 32, thickness: 6.5, durability: 4, ai: 3, defaultSide: 'front', defaultTint: '#ef4444', blurb: 'Peak pocket discomfort, peak combos.' },
  { id: 'apple-logo', name: 'Half-Eaten Fruit Logo', category: 'Absurd', price: -250, weight: 1, thickness: 0, durability: -10, ai: -30, defaultSide: 'back', defaultTint: '#e5e7eb', blurb: 'Confuses everyone at the Genius Bar (-$250!).' },
  { id: 'duct-tape', name: 'Emergency Duct Tape', category: 'Absurd', price: 4, weight: 6, thickness: 0.4, durability: 22, ai: -2, defaultSide: 'back', defaultTint: '#94a3b8', blurb: 'Fixes literally anything except your ex.' },
];

export const PART_MAP: Record<string, SamsungPartDef> = Object.fromEntries(
  SAMSUNG_PARTS.map((p) => [p.id, p])
);

export const TINT_PRESETS = ['#111827', '#e2e8f0', '#38bdf8', '#facc15', '#ef4444', '#22c55e', '#a855f7', '#fb923c', '#f472b6'];

export const PartGraphic: React.FC<{ partId: string; tint: string }> = ({ partId, tint }) => {
  switch (partId) {
    case 'cam-200mp':
      return (
        <svg viewBox="0 0 64 64" className="w-14 h-14 drop-shadow-md">
          <circle cx="32" cy="32" r="28" fill="#09090b" stroke={tint === '#111827' ? '#cbd5e1' : tint} strokeWidth="4.5" />
          <circle cx="32" cy="32" r="19" fill="#1e293b" />
          <circle cx="32" cy="32" r="13" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <circle cx="27" cy="26" r="4" fill="#93c5fd" opacity="0.65" />
          <text x="32" y="54" textAnchor="middle" fill="#cbd5e1" fontSize="6" fontWeight="700">200MP</text>
        </svg>
      );
    case 'cam-periscope':
      return (
        <svg viewBox="0 0 68 68" className="w-16 h-16 drop-shadow-md">
          <rect x="6" y="6" width="56" height="56" rx="14" fill="#09090b" stroke={tint === '#0f172a' ? '#cbd5e1' : tint} strokeWidth="4" />
          <rect x="16" y="16" width="36" height="36" rx="7" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
          <rect x="22" y="22" width="24" height="24" rx="4" fill="#0369a1" />
          <circle cx="34" cy="34" r="6" fill="#020617" />
          <circle cx="28" cy="28" r="2.5" fill="#bae6fd" opacity="0.8" />
          <text x="34" y="61" textAnchor="middle" fill="#fef08a" fontSize="6" fontWeight="800">100× SPACE</text>
        </svg>
      );
    case 'cam-triple':
      return (
        <svg viewBox="0 0 58 148" className="w-14 h-36 drop-shadow-md">
          {[26, 74, 122].map((cy, i) => (
            <g key={cy}>
              <circle cx="29" cy={cy} r="20" fill="#09090b" stroke={tint === '#1f2937' ? '#d4d4d8' : tint} strokeWidth="3.5" />
              <circle cx="29" cy={cy} r="10" fill={i === 2 ? '#1d4ed8' : i === 1 ? '#0e7490' : '#312e81'} />
              <circle cx="25" cy={cy - 4} r="3" fill="#bae6fd" opacity="0.7" />
            </g>
          ))}
        </svg>
      );
    case 'cam-dual':
      return (
        <svg viewBox="0 0 56 104" className="w-12 h-24 drop-shadow-md">
          {[26, 78].map((cy) => (
            <g key={cy}>
              <circle cx="28" cy={cy} r="19" fill="#09090b" stroke={tint === '#1e293b' ? '#cbd5e1' : tint} strokeWidth="3.5" />
              <circle cx="28" cy={cy} r="9" fill="#0369a1" />
              <circle cx="24" cy={cy - 3} r="2.8" fill="#e0f2fe" opacity="0.75" />
            </g>
          ))}
        </svg>
      );
    case 'cam-laser':
      return (
        <svg viewBox="0 0 36 68" className="w-8 h-16">
          <circle cx="18" cy="18" r="10" fill="#09090b" stroke="#94a3b8" strokeWidth="2.5" />
          <circle cx="18" cy="18" r="4" fill="#ef4444" />
          <circle cx="18" cy="48" r="10" fill={tint} stroke="#fff" strokeWidth="2.5" />
        </svg>
      );
    case 'cam-punch':
      return (
        <svg viewBox="0 0 28 28" className="w-6 h-6">
          <circle cx="14" cy="14" r="10" fill={tint} stroke="#334155" strokeWidth="2" />
          <circle cx="14" cy="14" r="4" fill="#1e3a8a" />
          <circle cx="11.5" cy="11.5" r="1.6" fill="#93c5fd" />
        </svg>
      );
    case 'cam-popup':
      return (
        <svg viewBox="0 0 48 64" className="w-12 h-14 drop-shadow-md">
          <rect x="6" y="4" width="36" height="56" rx="8" fill={tint} stroke="#e2e8f0" strokeWidth="2.5" />
          <circle cx="24" cy="24" r="10" fill="#020617" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="24" y="50" textAnchor="middle" fill="#e2e8f0" fontSize="6" fontWeight="700">POP UP</text>
        </svg>
      );
    case 'cam-telescope':
      return (
        <svg viewBox="0 0 110 110" className="w-24 h-24 drop-shadow-xl">
          <circle cx="55" cy="55" r="50" fill="#09090b" stroke="#cbd5e1" strokeWidth="6" />
          <circle cx="55" cy="55" r="38" fill="#1e293b" stroke="#475569" strokeWidth="4" strokeDasharray="6 4" />
          <circle cx="55" cy="55" r="24" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="3" />
          <circle cx="46" cy="45" r="7" fill="#bae6fd" opacity="0.6" />
          <text x="55" y="96" textAnchor="middle" fill="#fde047" fontSize="6.5" fontWeight="800">800MP TELESCOPE</text>
        </svg>
      );
    case 's-pen':
      return (
        <svg viewBox="0 0 28 156" className="w-7 h-36 drop-shadow-lg">
          <rect x="7" y="4" width="14" height="14" rx="4" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <rect x="6" y="16" width="16" height="114" rx="6" fill={tint} stroke="#0f172a" strokeWidth="2" />
          <rect x="11" y="58" width="6" height="26" rx="3" fill="#0f172a" opacity="0.45" />
          <polygon points="7,130 21,130 14,152" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.5" />
          <circle cx="14" cy="150" r="2" fill="#020617" />
        </svg>
      );
    case 'galaxy-ai':
      return (
        <div className="px-2.5 py-1 rounded-full border-2 border-white/80 shadow-md flex items-center gap-1" style={{ background: 'linear-gradient(135deg,#2563eb,#7c3aed)' }}>
          <svg viewBox="0 0 24 24" className="w-4 h-4"><path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5Z" fill={tint} /></svg>
          <span className="text-[10px] font-black text-white tracking-wide whitespace-nowrap">Galaxy AI</span>
        </div>
      );
    case 'samsung-logo':
      return (
        <div className="px-3 py-1 rounded-full border border-white/40 bg-black/20 backdrop-blur-sm">
          <span className="font-sans font-extrabold tracking-[0.22em] text-[11px] uppercase whitespace-nowrap" style={{ color: tint }}>SAMSUNG</span>
        </div>
      );
    case 'bixby-btn':
      return (
        <div className="px-2.5 py-1.5 rounded-lg border-2 border-white/60 shadow-md text-[9px] font-black text-white tracking-wider uppercase" style={{ backgroundColor: tint }}>
          BIXBY
        </div>
      );
    case 'power-vol':
      return (
        <svg viewBox="0 0 22 110" className="w-4 h-24">
          <rect x="4" y="4" width="14" height="58" rx="6" fill={tint} stroke="#0f172a" strokeWidth="2" />
          <rect x="4" y="74" width="14" height="30" rx="6" fill={tint} stroke="#0f172a" strokeWidth="2" />
        </svg>
      );
    case 'fold-hinge':
      return (
        <div className="w-6 h-48 rounded-md border-2 border-slate-700 shadow-inner flex flex-col justify-between py-3 items-center" style={{ background: `linear-gradient(90deg, #475569, ${tint}, #475569)` }}>
          <div className="w-3 h-0.5 bg-slate-800/50" />
          <span className="text-[7px] font-black text-slate-900 -rotate-90 tracking-widest whitespace-nowrap">FOLD HINGE</span>
          <div className="w-3 h-0.5 bg-slate-800/50" />
        </div>
      );
    case 'cover-screen':
      return (
        <div className="w-32 h-24 rounded-2xl border-4 border-slate-900 shadow-xl flex flex-col items-center justify-center p-2" style={{ background: `linear-gradient(135deg, #0f172a, ${tint})` }}>
          <span className="font-mono text-white font-black text-xl leading-none">12:04</span>
          <span className="text-[8px] font-bold text-white/80 mt-1">3 unread • 24°C ☀️</span>
        </div>
      );
    case 'ultrasonic-fp':
      return (
        <svg viewBox="0 0 56 56" className="w-12 h-12">
          <circle cx="28" cy="28" r="24" fill="rgba(15,23,42,0.55)" stroke={tint} strokeWidth="2.5" strokeDasharray="4 3" />
          {[16, 12, 8].map((r) => (
            <path key={r} d={`M${28 - r} 30 A${r} ${r} 0 0 1 ${28 + r} 30`} fill="none" stroke={tint} strokeWidth="2" strokeLinecap="round" />
          ))}
          <circle cx="28" cy="34" r="2" fill={tint} />
        </svg>
      );
    case 'knox-shield':
      return (
        <svg viewBox="0 0 54 62" className="w-11 h-12 drop-shadow-md">
          <path d="M27 4 L50 12 V30 C50 45 39 55 27 59 C15 55 4 45 4 30 V12 Z" fill={tint} stroke="#052e16" strokeWidth="3" />
          <path d="M18 30 L24 36 L37 22" stroke="#fff" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'vapor-chamber':
      return (
        <div className="w-24 h-16 rounded-xl border-2 border-amber-200/80 shadow-md flex flex-col justify-center gap-1 p-1.5" style={{ backgroundColor: tint }}>
          {[0, 1, 2, 3].map((i) => <div key={i} className="h-1.5 rounded-full bg-amber-950/35 w-full" />)}
          <span className="text-[7px] font-black text-white text-center">VAPOR COOL</span>
        </div>
      );
    case 'powershare':
      return (
        <svg viewBox="0 0 72 72" className="w-16 h-16 opacity-90">
          <circle cx="36" cy="36" r="28" fill="none" stroke={tint} strokeWidth="5" strokeDasharray="10 5" />
          <circle cx="36" cy="36" r="18" fill="none" stroke={tint} strokeWidth="3" />
          <path d="M38 20 L26 38 H36 L34 52 L46 34 H36 Z" fill="#fef08a" stroke="#0f172a" strokeWidth="1.5" />
        </svg>
      );
    case 'dex-pin':
      return (
        <div className="px-2.5 py-1.5 rounded-md border-2 border-white/60 bg-slate-900 shadow-md flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: tint }} />
          <span className="font-mono text-[9px] font-black text-white">Samsung DeX</span>
        </div>
      );
    case 'usb-c':
      return (
        <div className="w-11 h-5 rounded-full border-2 border-slate-300 bg-slate-950 flex items-center justify-center shadow">
          <div className="w-6 h-1 rounded-full" style={{ backgroundColor: tint }} />
        </div>
      );
    case 'headphone-jack':
      return (
        <svg viewBox="0 0 40 40" className="w-9 h-9 drop-shadow">
          <circle cx="20" cy="20" r="15" fill={tint} stroke="#111827" strokeWidth="3" />
          <circle cx="20" cy="20" r="8" fill="#020617" />
        </svg>
      );
    case 'microsd':
      return (
        <div className="w-14 h-9 rounded-md border-2 border-slate-900 flex flex-col items-center justify-center shadow" style={{ backgroundColor: tint }}>
          <span className="font-mono text-[7px] font-black text-slate-900">microSD</span>
          <span className="font-mono text-[8px] font-extrabold text-red-600">2 TB</span>
        </div>
      );
    case 'removable-bat':
      return (
        <div className="w-28 h-20 rounded-xl border-2 border-dashed border-white/80 flex flex-col items-center justify-center shadow-inner" style={{ backgroundColor: tint }}>
          <span className="text-[16px]">🔋</span>
          <span className="font-mono text-[8px] font-black text-white">EASY SWAP 2500mAh</span>
        </div>
      );
    case 'ir-blaster':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8">
          <circle cx="18" cy="18" r="12" fill="#09090b" stroke="#64748b" strokeWidth="2.5" />
          <circle cx="18" cy="18" r="6" fill={tint} />
        </svg>
      );
    case 'home-button':
      return (
        <div className="w-16 h-7 rounded-full border-[3px] border-slate-400 shadow-md" style={{ backgroundColor: tint }} />
      );
    case 'qwerty-keys':
      return (
        <div className="w-44 p-1.5 rounded-xl border-2 border-slate-500 shadow-xl grid grid-cols-10 gap-0.5" style={{ backgroundColor: tint }}>
          {'QWERTYUIOPASDFGHJKL⌫ZXCVBNM↵!?'.split('').map((k, i) => (
            <div key={i} className="h-4 rounded-[3px] bg-slate-700 text-white text-[7px] font-bold flex items-center justify-center border-b border-black">{k}</div>
          ))}
        </div>
      );
    case 'antenna':
      return (
        <svg viewBox="0 0 28 110" className="w-7 h-24 drop-shadow">
          <rect x="10" y="62" width="8" height="44" rx="2" fill="#475569" />
          <rect x="11.5" y="28" width="5" height="38" fill={tint} />
          <rect x="12.5" y="8" width="3" height="24" fill={tint} />
          <circle cx="14" cy="7" r="5" fill="#ef4444" stroke="#fff" strokeWidth="1.5" />
        </svg>
      );
    case 'notif-led':
      return (
        <div className="w-4 h-4 rounded-full border border-white animate-pulse shadow-lg" style={{ backgroundColor: tint, boxShadow: `0 0 12px ${tint}` }} />
      );
    case 'mini-fan':
      return (
        <svg viewBox="0 0 74 74" className="w-16 h-16 drop-shadow-lg">
          <circle cx="37" cy="37" r="33" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4" />
          <g className="animate-spin-slow" style={{ transformOrigin: '37px 37px', animationDuration: '1.1s' }}>
            {[0, 90, 180, 270].map((a) => (
              <ellipse key={a} cx="37" cy="20" rx="8" ry="13" fill={tint} transform={`rotate(${a} 37 37)`} />
            ))}
          </g>
          <circle cx="37" cy="37" r="7" fill="#fff" />
        </svg>
      );
    case 'cup-holder':
      return (
        <svg viewBox="0 0 88 88" className="w-20 h-20 drop-shadow-xl">
          <circle cx="44" cy="44" r="38" fill={tint} stroke="#fff" strokeWidth="4" />
          <circle cx="44" cy="44" r="28" fill="#451a03" />
          <circle cx="44" cy="44" r="24" fill="#d97706" />
          <path d="M28 40 Q44 30 60 40" stroke="#fef3c7" strokeWidth="4" fill="none" opacity="0.6" />
          <text x="44" y="76" textAnchor="middle" fill="#fff" fontSize="6.5" fontWeight="900">CUP HOLDER</text>
        </svg>
      );
    case 'googly-eyes':
      return (
        <div className="flex gap-1 drop-shadow-md">
          {[0, 1].map((i) => (
            <div key={i} className="w-9 h-9 rounded-full border-2 border-slate-900 flex items-end justify-center pb-1.5" style={{ backgroundColor: tint }}>
              <div className={`w-4 h-4 rounded-full bg-black ${i === 0 ? '-translate-x-0.5' : 'translate-x-1'}`} />
            </div>
          ))}
        </div>
      );
    case 'solar-panel':
      return (
        <div className="w-32 h-20 rounded-lg border-[3px] border-slate-200 grid grid-cols-4 grid-rows-3 gap-0.5 p-0.5 shadow-lg" style={{ backgroundColor: '#0f172a' }}>
          {Array.from({ length: 12 }).map((_, i) => <div key={i} className="rounded-[2px]" style={{ backgroundColor: tint }} />)}
        </div>
      );
    case 'projector':
      return (
        <svg viewBox="0 0 64 44" className="w-16 h-11 drop-shadow-md">
          <rect x="4" y="4" width="56" height="36" rx="8" fill="#18181b" stroke={tint} strokeWidth="3.5" />
          <circle cx="32" cy="22" r="11" fill="#fef08a" stroke="#f59e0b" strokeWidth="3" />
          <text x="32" y="38" textAnchor="middle" fill="#fff" fontSize="5.5" fontWeight="800">BEAM</text>
        </svg>
      );
    case 'nokia-bumper':
      return (
        <div className="w-36 h-12 rounded-2xl border-4 border-slate-400 flex items-center justify-center shadow-lg" style={{ backgroundColor: tint }}>
          <span className="font-mono text-[9px] font-black text-white tracking-widest">🛡️ 3310 ARMOR</span>
        </div>
      );
    case 'kickstand':
      return (
        <svg viewBox="0 0 110 60" className="w-28 h-14 drop-shadow-lg">
          <path d="M22 6 L8 54 H26 L40 6 Z" fill={tint} stroke="#475569" strokeWidth="2.5" />
          <path d="M88 6 L102 54 H84 L70 6 Z" fill={tint} stroke="#475569" strokeWidth="2.5" />
          <rect x="34" y="4" width="42" height="10" rx="3" fill="#64748b" />
        </svg>
      );
    case 'propeller':
      return (
        <svg viewBox="0 0 110 46" className="w-24 h-11 drop-shadow-md">
          <ellipse cx="30" cy="14" rx="28" ry="8" fill={tint} stroke="#111827" strokeWidth="2" />
          <ellipse cx="80" cy="14" rx="28" ry="8" fill={tint} stroke="#111827" strokeWidth="2" />
          <rect x="50" y="12" width="10" height="28" rx="4" fill="#cbd5e1" stroke="#111827" strokeWidth="2" />
          <circle cx="55" cy="14" r="7" fill="#facc15" stroke="#111827" strokeWidth="2" />
        </svg>
      );
    case 'rotary-dial':
      return (
        <svg viewBox="0 0 88 88" className="w-20 h-20 drop-shadow-lg">
          <circle cx="44" cy="44" r="39" fill={tint} stroke="#451a03" strokeWidth="3.5" />
          <circle cx="44" cy="44" r="18" fill="#fef3c7" stroke="#451a03" strokeWidth="2" />
          {Array.from({ length: 10 }).map((_, i) => {
            const a = ((i * 28 - 40) * Math.PI) / 180;
            const cx = 44 + Math.cos(a) * 28;
            const cy = 44 + Math.sin(a) * 28;
            return (
              <g key={i}>
                <circle cx={cx} cy={cy} r="5.5" fill="#fff" stroke="#451a03" strokeWidth="1" />
                <text x={cx} y={cy + 2.5} textAnchor="middle" fontSize="7" fontWeight="900" fill="#111">{i}</text>
              </g>
            );
          })}
        </svg>
      );
    case 'joystick':
      return (
        <svg viewBox="0 0 64 64" className="w-16 h-16 drop-shadow-lg">
          <circle cx="32" cy="36" r="24" fill="#18181b" stroke="#64748b" strokeWidth="3" />
          <rect x="28" y="18" width="8" height="22" rx="3" fill="#cbd5e1" />
          <circle cx="32" cy="16" r="12" fill={tint} stroke="#fff" strokeWidth="2" />
        </svg>
      );
    case 'apple-logo':
      return (
        <svg viewBox="0 0 56 64" className="w-12 h-14 drop-shadow">
          <path d="M29 14 C30 8 35 4 40 4 C39 10 35 14 29 14 Z" fill={tint} />
          <path d="M28 19 C22 15 10 18 8 32 C6 45 16 60 24 60 C27 60 27 57 31 57 C35 57 35 60 39 60 C46 60 52 47 52 40 C43 38 41 28 49 24 C45 18 36 16 28 19 Z" fill={tint} stroke="#475569" strokeWidth="1.5" />
          <text x="28" y="42" textAnchor="middle" fontSize="8" fontWeight="900" fill="#dc2626">-$250</text>
        </svg>
      );
    case 'duct-tape':
      return (
        <div className="w-24 h-7 rounded-sm border border-slate-500/60 shadow-md flex items-center justify-center opacity-90" style={{ backgroundColor: tint, backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 4px, rgba(255,255,255,0.16) 4px, rgba(255,255,255,0.16) 8px)' }}>
          <span className="text-[7px] font-black text-slate-900 tracking-wider uppercase">FIXED</span>
        </div>
      );
    default:
      return <div className="w-10 h-10 rounded-full bg-slate-500" />;
  }
};
