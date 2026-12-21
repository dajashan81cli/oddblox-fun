import React, { useEffect, useState } from 'react';

const CREATURES = [
  { depth: 0, name: 'Sea Surface', emoji: '🌊', fact: 'Sunlight powers nearly all coastal ocean life.' },
  { depth: 20, name: 'Clownfish', emoji: '🐠', fact: 'Lives inside stinging anemones using protective mucus.' },
  { depth: 45, name: 'Green Sea Turtle', emoji: '🐢', fact: 'Can sleep underwater for up to 5 hours.' },
  { depth: 100, name: 'Great White Shark', emoji: '🦈', fact: 'Detects electrical pulses from prey heartbeats.' },
  { depth: 200, name: 'Twilight Zone Begins', emoji: '🌑', fact: 'Only 1% of sunlight penetrates past 200 meters.' },
  { depth: 332, name: 'Scuba World Record', emoji: '🤿', fact: 'Deepest human scuba dive recorded (Ahmed Gabr, 2014).' },
  { depth: 500, name: 'Blue Whale', emoji: '🐋', fact: 'Largest animal ever to live on Earth — heart weighs ~180 kg.' },
  { depth: 900, name: 'Giant Squid', emoji: '🦑', fact: 'Eyes grow to the size of dinner plates to spot faint light.' },
  { depth: 1200, name: 'Leatherback Turtle', emoji: '🐢', fact: 'Holds the diving depth record among all reptiles.' },
  { depth: 2000, name: 'Midnight Zone', emoji: '✨', fact: 'Zero sunlight remains. Bioluminescence rules the dark.' },
  { depth: 2400, name: 'Sperm Whale', emoji: '🐳', fact: 'Clicks are louder than a jet engine (230 dB).' },
  { depth: 3000, name: 'Vampire Squid', emoji: '🐙', fact: 'Feeds gently on falling "marine snow" detritus.' },
  { depth: 3800, name: 'RMS Titanic Wreck', emoji: '🚢', fact: 'Rests on the North Atlantic seafloor at ~378 atm pressure.' },
  { depth: 4500, name: 'Anglerfish', emoji: '🐡', fact: 'Dangles a glowing bacterial lure in total darkness.' },
  { depth: 6000, name: 'Hadal Zone Trench', emoji: '🕳️', fact: 'Named after Hades — deeper than the Alps are tall.' },
  { depth: 8178, name: 'Mariana Snailfish', emoji: '🐟', fact: 'Soft gelatinous body thrives under crushing pressure.' },
  { depth: 10928, name: 'Challenger Deep', emoji: '🏆', fact: 'Deepest known point in Earth’s oceans — Mount Everest fits inside with room to spare!' },
];

const DeepSea: React.FC = () => {
  const [depth, setDepth] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setDepth(Math.round(ratio * 10928));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const atm = (1 + depth / 10).toFixed(0);
  const temp = Math.max(1.5, 24 - depth * 0.008).toFixed(1);

  return (
    <div
      className="min-h-[380vh] text-white relative transition-colors"
      style={{
        background: 'linear-gradient(180deg, #38bdf8 0%, #0284c7 14%, #1e3a8a 38%, #0b1120 68%, #020617 100%)',
      }}
    >
      {/* Sticky Depth Gauge */}
      <div className="sticky top-[62px] z-30 flex justify-center pt-4 pointer-events-none px-4">
        <div className="bg-black/55 backdrop-blur-md border border-white/20 rounded-full px-5 py-2 flex items-center gap-5 font-mono text-xs sm:text-sm font-bold shadow-xl">
          <span className="text-sky-300">DEPTH: {depth.toLocaleString()} m</span>
          <span className="text-amber-300">{atm} atm</span>
          <span className="text-cyan-200">{temp}°C</span>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 pt-16 pb-28 text-center">
        <h1 className="font-display text-5xl sm:text-6xl font-bold tracking-tight drop-shadow">The Deep Sea</h1>
        <p className="text-sky-100 text-base mt-3 mb-20">Scroll down slowly to sink 10,928 meters to Challenger Deep ↓</p>

        <div className="space-y-44">
          {CREATURES.map((c, i) => (
            <div
              key={c.depth}
              className={`flex flex-col ${i % 2 === 0 ? 'items-start text-left' : 'items-end text-right'} animate-float-slow`}
              style={{ animationDelay: `${i * 0.25}s` }}
            >
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-5 max-w-sm shadow-2xl">
                <div className="text-5xl mb-2">{c.emoji}</div>
                <div className="font-mono text-xs font-bold text-sky-300">{c.depth.toLocaleString()} m</div>
                <h2 className="font-display text-2xl font-bold">{c.name}</h2>
                <p className="text-sm text-sky-100/85 mt-1">{c.fact}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DeepSea;
