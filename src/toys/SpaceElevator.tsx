import React, { useEffect, useState } from 'react';

const STOPS = [
  { alt: 35786, label: 'Geostationary Orbit', emoji: '🛰️', desc: 'Satellites hover over one exact spot on Earth — the anchor of a real space elevator!' },
  { alt: 20200, label: 'GPS Satellites', emoji: '📡', desc: '24+ orbiting clocks powering your map apps.' },
  { alt: 2000, label: 'Van Allen Radiation', emoji: '☢️', desc: 'Magnetic belts trapping high-energy solar particles.' },
  { alt: 540, label: 'Hubble Telescope', emoji: '🔭', desc: 'Orbiting cleanly above Earth’s blurry atmosphere.' },
  { alt: 408, label: 'International Space Station', emoji: '🚀', desc: 'Astronauts see 16 sunrises every single day.' },
  { alt: 100, label: 'Kármán Line (Space!)', emoji: '✨', desc: 'Official border where atmosphere gives way to outer space.' },
  { alt: 39, label: 'Stratosphere Jump', emoji: '🪂', desc: 'Highest skydives leap from near-black daytime skies.' },
  { alt: 11, label: 'Cruising Airliners', emoji: '✈️', desc: 'Where flight attendants hand out tiny pretzels.' },
  { alt: 8.8, label: 'Mount Everest Peak', emoji: '🏔️', desc: '8,849 meters above sea level.' },
  { alt: 0.8, label: 'Burj Khalifa Spire', emoji: '🏙️', desc: 'Tallest building built by humans.' },
  { alt: 0, label: 'Ground Floor Lobby', emoji: '🛗', desc: 'Scroll UP (or click milestones below) to ride into orbit!' },
];

const SpaceElevator: React.FC = () => {
  const [altKm, setAltKm] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'auto' });
    const onScroll = () => {
      const maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const frac = 1 - Math.min(1, Math.max(0, window.scrollY / maxS));
      setAltKm(Math.round(Math.pow(frac, 2.2) * 35786));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const gravityPct = Math.max(2, Math.round(100 * Math.pow(6371 / (6371 + altKm), 2)));

  return (
    <div
      className="min-h-[340vh] text-white relative"
      style={{
        background: 'linear-gradient(180deg, #020617 0%, #0f172a 24%, #1e3a8a 52%, #0284c7 76%, #bae6fd 100%)',
      }}
    >
      <div className="sticky top-[62px] z-30 flex justify-center pt-4 pointer-events-none px-4">
        <div className="bg-black/60 backdrop-blur-md border border-white/20 rounded-full px-5 py-2 flex items-center gap-5 font-mono text-xs sm:text-sm font-bold shadow-xl">
          <span className="text-sky-300">ALTITUDE: {altKm.toLocaleString()} km</span>
          <span className="text-emerald-300">GRAVITY: {gravityPct}%</span>
        </div>
      </div>

      {/* Central Elevator Cable */}
      <div className="pointer-events-none fixed inset-y-0 left-1/2 -translate-x-1/2 w-1 bg-white/25 z-0" />

      <div className="max-w-3xl mx-auto px-6 py-24 space-y-36 relative z-10 text-center">
        {STOPS.map((s) => (
          <div key={s.label} className="bg-black/45 backdrop-blur-md border border-white/20 rounded-3xl p-6 max-w-md mx-auto shadow-2xl">
            <div className="text-5xl mb-2">{s.emoji}</div>
            <div className="font-mono text-xs font-bold text-amber-300">{s.alt.toLocaleString()} km</div>
            <h2 className="font-display text-2xl font-bold mt-0.5">{s.label}</h2>
            <p className="text-sm text-sky-100/85 mt-1">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SpaceElevator;
