import React, { useEffect, useState } from 'react';

const COLORS = ['#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#ec4899', '#8b5cf6', '#facc15'];

export const Confetti: React.FC<{ burstKey: number; count?: number }> = ({ burstKey, count = 42 }) => {
  const [pieces, setPieces] = useState<
    Array<{ id: number; left: number; color: string; delay: number; dur: number; size: number; rot: number }>
  >([]);

  useEffect(() => {
    if (!burstKey) return;
    setPieces(
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        color: COLORS[i % COLORS.length],
        delay: Math.random() * 0.45,
        dur: 2.1 + Math.random() * 1.4,
        size: 7 + Math.random() * 7,
        rot: Math.random() * 360,
      }))
    );
    const t = setTimeout(() => setPieces([]), 4000);
    return () => clearTimeout(t);
  }, [burstKey, count]);

  if (!pieces.length) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[999] overflow-hidden">
      {pieces.map((p) => (
        <div
          key={p.id}
          style={{
            position: 'absolute',
            left: `${p.left}%`,
            top: '-24px',
            width: `${p.size}px`,
            height: `${p.size * 0.65}px`,
            backgroundColor: p.color,
            borderRadius: '2px',
            transform: `rotate(${p.rot}deg)`,
            animation: `confettiFall ${p.dur}s ease-in ${p.delay}s forwards`,
          }}
        />
      ))}
    </div>
  );
};
