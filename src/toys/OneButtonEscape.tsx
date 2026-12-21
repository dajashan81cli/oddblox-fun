import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { sfx } from '../utils/audio';
import { Confetti } from '../components/Confetti';

const ROOMS = [
  'Press it once.',
  'Press it 5 times fast.',
  'Do NOT press it for 4 seconds. Wait calmly.',
  'HOLD the button down for 2 full seconds.',
  'Double-click quickly!',
  'Find the secret tiny dot — the big button lies.',
  'Press it when the counter hits a multiple of 3.',
];

const OneButtonEscape: React.FC = () => {
  const [room, setRoom] = useState(0);
  const [count, setCount] = useState(0);
  const [tick, setTick] = useState(1);
  const [holding, setHolding] = useState(false);
  const [won, setWon] = useState(false);
  const [confettiKey, setConfettiKey] = useState(0);
  const timerRef = useRef<number | null>(null);
  const lastTapRef = useRef(0);

  const next = () => {
    sfx.success();
    setCount(0);
    setHolding(false);
    if (room + 1 >= ROOMS.length) {
      setWon(true);
      setConfettiKey((k) => k + 1);
    } else {
      setRoom((r) => r + 1);
    }
  };

  // Room 2 (Wait 4s)
  useEffect(() => {
    if (room !== 2 || won) return;
    const t = setTimeout(next, 4000);
    return () => clearTimeout(t);
  }, [room, count, won]);

  // Room 6 (Counter)
  useEffect(() => {
    if (room !== 6 || won) return;
    const t = setInterval(() => setTick((v) => v + 1), 650);
    return () => clearInterval(t);
  }, [room, won]);

  const onDown = () => {
    sfx.pop();
    if (room === 0) {
      next();
    } else if (room === 1) {
      if (count + 1 >= 5) next();
      else setCount((c) => c + 1);
    } else if (room === 2) {
      setCount((c) => c + 1); // resets wait timer!
      sfx.fail();
    } else if (room === 3) {
      setHolding(true);
      timerRef.current = window.setTimeout(next, 1900);
    } else if (room === 4) {
      const now = Date.now();
      if (now - lastTapRef.current < 340) next();
      lastTapRef.current = now;
    } else if (room === 5) {
      sfx.fail();
    } else if (room === 6) {
      if (tick % 3 === 0) next();
      else sfx.fail();
    }
  };

  const onUp = () => {
    if (room === 3 && holding) {
      setHolding(false);
      if (timerRef.current) clearTimeout(timerRef.current);
    }
  };

  const restart = () => {
    setRoom(0);
    setCount(0);
    setWon(false);
    setHolding(false);
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gradient-to-b from-red-950 via-red-900 to-slate-950 text-white flex flex-col items-center justify-center px-4 text-center relative">
      <Confetti burstKey={confettiKey} />
      <span className="px-3 py-1 rounded-full bg-white/10 text-red-200 font-mono text-xs font-bold mb-3">
        {won ? 'ESCAPED!' : `ROOM ${room + 1} / ${ROOMS.length}`}
      </span>
      <h1 className="font-display text-3xl sm:text-4xl font-bold max-w-lg">
        {won ? 'You Mastered The Button!' : ROOMS[room]}
      </h1>
      {room === 1 && <div className="font-mono text-amber-300 mt-2">{count} / 5</div>}
      {room === 3 && <div className="font-mono text-amber-300 mt-2">{holding ? 'Keep holding...' : 'Press & hold'}</div>}
      {room === 6 && <div className="font-mono text-4xl font-extrabold text-yellow-300 mt-3">{tick}</div>}

      {!won ? (
        <div className="mt-10 relative">
          <button
            onPointerDown={onDown}
            onPointerUp={onUp}
            onPointerLeave={onUp}
            className={`w-48 h-48 rounded-full bg-gradient-to-b from-red-400 to-red-600 border-4 border-red-200 shadow-[0_18px_0_#7f1d1d,0_25px_50px_rgba(0,0,0,0.6)] active:translate-y-3 active:shadow-[0_4px_0_#7f1d1d] transition-all font-display font-bold text-2xl ${
              holding ? 'scale-95 translate-y-2' : ''
            }`}
          >
            {room === 2 ? 'WAIT' : 'PRESS'}
          </button>
          {room === 5 && (
            <button
              onClick={next}
              title="secret"
              className="absolute -bottom-16 right-0 w-4 h-4 rounded-full bg-red-300/60 hover:bg-emerald-400 transition"
              aria-label="Tiny secret exit"
            />
          )}
        </div>
      ) : (
        <button onClick={restart} className="mt-8 px-6 py-3 rounded-2xl bg-white text-slate-950 font-bold text-sm inline-flex items-center gap-2">
          <RotateCcw className="w-4 h-4" /> Play Again
        </button>
      )}
    </div>
  );
};

export default OneButtonEscape;
