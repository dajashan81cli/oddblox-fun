import React, { useEffect, useRef, useState } from 'react';
import { VolumeX } from 'lucide-react';
import { getAudioCtx } from '../utils/audio';

const CHANNELS = [
  { id: 'rain', label: 'Soft Rain', emoji: '🌧️', freq: 950, q: 0.5, type: 'noise' as const },
  { id: 'ocean', label: 'Deep Ocean', emoji: '🌊', freq: 240, q: 0.8, type: 'noise' as const },
  { id: 'fire', label: 'Cozy Fire', emoji: '🔥', freq: 480, q: 1.4, type: 'noise' as const },
  { id: 'wind', label: 'Mountain Wind', emoji: '💨', freq: 620, q: 2.2, type: 'noise' as const },
  { id: 'space', label: 'Deep Space Drone', emoji: '🪐', freq: 72, q: 1, type: 'osc' as const },
  { id: 'hum', label: 'Subway Hum', emoji: '🚇', freq: 58, q: 1, type: 'osc' as const },
  { id: 'purr', label: 'Cat Purr', emoji: '🐈', freq: 28, q: 1, type: 'osc' as const },
  { id: 'chime', label: 'Warm Fifth Pad', emoji: '✨', freq: 220, q: 1, type: 'osc' as const },
];

const AmbientChaos: React.FC = () => {
  const [levels, setLevels] = useState<Record<string, number>>({});
  const nodesRef = useRef<Record<string, { gain: GainNode; stop: () => void }>>({});

  useEffect(() => {
    return () => {
      Object.values(nodesRef.current).forEach((n) => {
        try { n.stop(); } catch { /* ignore */ }
      });
      nodesRef.current = {};
    };
  }, []);

  const ensureNode = (ch: typeof CHANNELS[number]) => {
    if (nodesRef.current[ch.id]) return nodesRef.current[ch.id];
    const ac = getAudioCtx();
    if (!ac) return null;
    const gain = ac.createGain();
    gain.gain.value = 0;
    gain.connect(ac.destination);

    if (ch.type === 'noise') {
      const buf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const src = ac.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const filter = ac.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = ch.freq;
      filter.Q.value = ch.q;
      src.connect(filter);
      filter.connect(gain);
      src.start();
      nodesRef.current[ch.id] = { gain, stop: () => src.stop() };
    } else {
      const osc = ac.createOscillator();
      osc.type = ch.id === 'chime' ? 'triangle' : 'sine';
      osc.frequency.value = ch.freq;
      osc.connect(gain);
      osc.start();
      nodesRef.current[ch.id] = { gain, stop: () => osc.stop() };
    }
    return nodesRef.current[ch.id];
  };

  const update = (id: string, val: number) => {
    setLevels((p) => ({ ...p, [id]: val }));
    const ch = CHANNELS.find((c) => c.id === id);
    if (!ch) return;
    const node = ensureNode(ch);
    if (node) {
      node.gain.gain.value = (val / 100) * (ch.type === 'noise' ? 0.22 : 0.08);
    }
  };

  const applyPreset = (preset: Record<string, number>) => {
    CHANNELS.forEach((c) => update(c.id, preset[c.id] || 0));
  };

  const muteAll = () => {
    CHANNELS.forEach((c) => update(c.id, 0));
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 text-white px-4 py-10">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
          <div>
            <h1 className="font-display text-4xl font-bold">Ambient Chaos</h1>
            <p className="text-teal-200/80 text-sm">Real-time Web Audio soundscape mixer — zero external audio files.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => applyPreset({ rain: 55, fire: 42, purr: 35 })} className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold">
              Stormy Cabin
            </button>
            <button onClick={() => applyPreset({ space: 65, wind: 25, chime: 30 })} className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold">
              Deep Space
            </button>
            <button onClick={() => applyPreset({ rain: 30, ocean: 50, hum: 45, wind: 40 })} className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold">
              Total Chaos
            </button>
            <button onClick={muteAll} className="px-3 py-1.5 rounded-xl bg-red-500/80 hover:bg-red-500 text-xs font-bold flex items-center gap-1">
              <VolumeX className="w-3.5 h-3.5" /> Silence
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {CHANNELS.map((c) => {
            const val = levels[c.id] || 0;
            return (
              <div
                key={c.id}
                className={`rounded-3xl p-5 border transition ${
                  val > 0 ? 'bg-teal-500/20 border-teal-300/60' : 'bg-white/5 border-white/15'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-3xl">{c.emoji}</span>
                  <span className="font-mono text-xs font-bold text-teal-200">{val}%</span>
                </div>
                <div className="font-bold text-sm mb-3">{c.label}</div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={val}
                  onChange={(e) => update(c.id, Number(e.target.value))}
                  className="w-full accent-teal-300"
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AmbientChaos;
