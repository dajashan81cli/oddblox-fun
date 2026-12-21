import React, { useState } from 'react';

const BIO = [
  { name: 'DNA Helix Width', size: '2.5 nm', emoji: '🧬', fact: 'Encodes the blueprint for every living organism.' },
  { name: 'Influenza Virus', size: '100 nm', emoji: '🦠', fact: 'Smaller than a single wavelength of visible light.' },
  { name: 'E. coli Bacterium', size: '2 µm', emoji: '🧫', fact: 'Can divide into two new cells every 20 minutes.' },
  { name: 'Red Blood Cell', size: '8 µm', emoji: '🩸', fact: 'Carries oxygen through ~100,000 km of vessels.' },
  { name: 'Human Hair Width', size: '70 µm', emoji: '💇', fact: 'Just visible to the naked eye.' },
  { name: 'Tardigrade', size: '0.5 mm', emoji: '🐻', fact: 'Survives boiling, freezing & even outer space!' },
  { name: 'Ant', size: '5 mm', emoji: '🐜', fact: 'Can lift up to 50× its own body weight.' },
  { name: 'Hummingbird', size: '8 cm', emoji: '🐦', fact: 'Only bird that can hover and fly backwards.' },
  { name: 'House Cat', size: '46 cm', emoji: '🐈', fact: 'Sleeps up to 16 hours per day on your keyboard.' },
  { name: 'Human', size: '1.7 m', emoji: '🧍', fact: 'Made of ~37 trillion cooperating cells.' },
  { name: 'Giraffe', size: '5.5 m', emoji: '🦒', fact: 'Same number of neck vertebrae as humans (7!).' },
  { name: 'Blue Whale', size: '30 m', emoji: '🐋', fact: 'Tongue alone weighs as much as an elephant.' },
  { name: 'Giant Sequoia', size: '84 m', emoji: '🌲', fact: 'Over 2,000 years old and still growing.' },
  { name: 'Pando Aspen Forest', size: '430,000 m²', emoji: '🌳', fact: 'One single interconnected living organism weighing 6,000 tons.' },
];

const SizeOfLife: React.FC = () => {
  const [idx, setIdx] = useState(5);
  const item = BIO[idx];
  return (
    <div className="max-w-3xl mx-auto px-4 py-10 text-center">
      <h1 className="font-display text-4xl font-bold text-emerald-950">Size of Life</h1>
      <p className="text-slate-600 text-sm mt-1">From microscopic DNA strands to the largest living organism on Earth.</p>

      <div className="mt-8 bg-gradient-to-br from-emerald-50 to-teal-100 border-2 border-emerald-300 rounded-3xl p-10 shadow-lg">
        <div
          className="text-8xl inline-block transition-transform duration-300"
          style={{ transform: `scale(${0.7 + (idx / BIO.length) * 0.6})` }}
        >
          {item.emoji}
        </div>
        <h2 className="font-display text-3xl font-bold text-emerald-950 mt-5">{item.name}</h2>
        <div className="font-mono text-2xl font-extrabold text-emerald-700 mt-1">{item.size}</div>
        <p className="text-sm text-emerald-900/80 max-w-md mx-auto mt-2">{item.fact}</p>

        <input
          type="range"
          min={0}
          max={BIO.length - 1}
          value={idx}
          onChange={(e) => setIdx(Number(e.target.value))}
          className="w-full mt-8 accent-emerald-600"
        />
        <div className="flex justify-between font-mono text-xs text-emerald-800 mt-1">
          <span>2.5 nm (DNA)</span>
          <span>{idx + 1} / {BIO.length}</span>
          <span>430k m² (Pando)</span>
        </div>
      </div>
    </div>
  );
};

export default SizeOfLife;
