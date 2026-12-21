import { loadStorage, saveStorage } from './storage';

let ctx: AudioContext | null = null;
let mutedState: boolean = loadStorage<boolean>('muted', false);

const listeners = new Set<(muted: boolean) => void>();

export function getAudioCtx(): AudioContext | null {
  if (mutedState) return null;
  try {
    if (!ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  } catch {
    return null;
  }
}

export function isMuted(): boolean {
  return mutedState;
}

export function setMuted(m: boolean): void {
  mutedState = m;
  saveStorage('muted', m);
  listeners.forEach((fn) => fn(m));
}

export function toggleMuted(): boolean {
  setMuted(!mutedState);
  if (!mutedState) playTone(523.25, 0.08, 'triangle', 0.08);
  return mutedState;
}

export function subscribeMute(fn: (muted: boolean) => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function playTone(
  freq: number,
  duration = 0.12,
  type: OscillatorType = 'sine',
  volume = 0.1,
  slideTo?: number
): void {
  const ac = getAudioCtx();
  if (!ac) return;
  try {
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, freq), now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + Math.min(0.015, duration * 0.2));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // Ignore audio context edge errors
  }
}

export function playNoiseBurst(duration = 0.15, volume = 0.12, filterFreq = 1200): void {
  const ac = getAudioCtx();
  if (!ac) return;
  try {
    const bufferSize = Math.floor(ac.sampleRate * duration);
    const buffer = ac.createBuffer(1, bufferSize, ac.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = ac.createBufferSource();
    noise.buffer = buffer;
    const filter = ac.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = filterFreq;
    const gain = ac.createGain();
    const now = ac.currentTime;
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ac.destination);
    noise.start(now);
    noise.stop(now + duration);
  } catch {
    // Ignore
  }
}

export const sfx = {
  click: () => playTone(620, 0.045, 'triangle', 0.07, 480),
  pop: () => playTone(320, 0.09, 'sine', 0.1, 660),
  snap: () => {
    playTone(900, 0.04, 'square', 0.04, 420);
    playNoiseBurst(0.03, 0.06, 2600);
  },
  cash: () => {
    playTone(1046.5, 0.07, 'triangle', 0.08);
    setTimeout(() => playTone(1318.5, 0.14, 'triangle', 0.09), 55);
  },
  success: () => {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) =>
      setTimeout(() => playTone(f, 0.16, 'triangle', 0.085), i * 65)
    );
  },
  fail: () => {
    playTone(260, 0.18, 'sawtooth', 0.065, 160);
    setTimeout(() => playTone(185, 0.28, 'sawtooth', 0.065, 110), 140);
  },
  gavel: () => {
    playTone(180, 0.09, 'triangle', 0.14, 65);
    playNoiseBurst(0.05, 0.12, 850);
  },
  shutter: () => {
    playNoiseBurst(0.04, 0.1, 3400);
    setTimeout(() => playNoiseBurst(0.05, 0.08, 2200), 45);
  },
  crack: () => {
    playNoiseBurst(0.11, 0.18, 4200);
    playTone(140, 0.16, 'sawtooth', 0.1, 55);
  },
  boom: () => {
    playTone(110, 0.65, 'sawtooth', 0.14, 28);
    playNoiseBurst(0.55, 0.22, 340);
  },
  paper: () => playNoiseBurst(0.09, 0.07, 1900),
  lever: () => {
    playTone(240, 0.08, 'square', 0.06, 120);
    setTimeout(() => playTone(460, 0.1, 'triangle', 0.07, 300), 70);
  },
  keynote: () => {
    const chord = [130.81, 196.0, 261.63, 329.63, 392.0];
    chord.forEach((f, i) =>
      setTimeout(() => playTone(f, 1.35, i === 0 ? 'sawtooth' : 'triangle', 0.055), i * 85)
    );
  },
  dialup: () => {
    const seq = [1070, 1270, 2100, 1650, 2225, 1800, 2400, 1200];
    seq.forEach((f, i) => setTimeout(() => playTone(f, 0.14, 'square', 0.035), i * 130));
    setTimeout(() => playNoiseBurst(0.7, 0.06, 1800), seq.length * 130);
  },
  note: (midi: number, type: OscillatorType = 'triangle', duration = 0.22, volume = 0.09) => {
    const freq = 440 * Math.pow(2, (midi - 69) / 12);
    playTone(freq, duration, type, volume);
  },
};
