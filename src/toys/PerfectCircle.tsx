import React, { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { loadStorage, saveStorage } from '../utils/storage';
import { playTone, sfx } from '../utils/audio';
import { ShareButton } from '../components/ShareButton';

interface Pt {
  x: number;
  y: number;
}

const LOGICAL_W = 680;
const LOGICAL_H = 460;
const CX = LOGICAL_W / 2;
const CY = LOGICAL_H / 2;
const BUCKET_COUNT = 72;

function normalizeDelta(da: number): number {
  let d = da;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

function getBucket(angle: number): number {
  const norm = ((angle + Math.PI) / (Math.PI * 2)) % 1;
  const fixed = norm < 0 ? norm + 1 : norm;
  return Math.min(BUCKET_COUNT - 1, Math.floor(fixed * BUCKET_COUNT));
}

function errToHue(err: number): number {
  return Math.round(Math.max(0, Math.min(1, 1 - err)) * 145);
}

interface EvalResult {
  pct: number;
  avgR: number;
  msg: string;
  valid: boolean;
}

const PerfectCircle: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const pointsRef = useRef<Pt[]>([]);
  const bucketsRef = useRef<Set<number>>(new Set());
  const sweptAngleRef = useRef(0);
  const lastAngleRef = useRef(0);
  const lastDistSumRef = useRef(0);
  const liveErrSumRef = useRef(0);
  const startRRef = useRef(0);
  const lastLiveUpdateRef = useRef(0);
  const lastEvalRef = useRef<EvalResult | null>(null);

  const [score, setScore] = useState<number | null>(null);
  const [livePct, setLivePct] = useState<number | null>(null);
  const [best, setBest] = useState<number>(() => loadStorage('circle_best', 0));
  const [status, setStatus] = useState('Draw a circle around the center dot!');
  const [showGuide, setShowGuide] = useState(true);
  const [isDrawing, setIsDrawing] = useState(false);

  const paintScene = useCallback(
    (includeIdeal: boolean) => {
      const c = canvasRef.current;
      if (!c) return;
      const ctx = c.getContext('2d');
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = LOGICAL_W * dpr;
      const targetH = LOGICAL_H * dpr;
      if (c.width !== targetW || c.height !== targetH) {
        c.width = targetW;
        c.height = targetH;
      }

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, LOGICAL_W, LOGICAL_H);

      // Subtle guide ring
      if (showGuide) {
        ctx.save();
        ctx.strokeStyle = 'rgba(255,255,255,0.12)';
        ctx.setLineDash([7, 9]);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(CX, CY, Math.min(LOGICAL_W, LOGICAL_H) * 0.34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Draw ideal best-fit circle after release
      if (includeIdeal && lastEvalRef.current?.valid && lastEvalRef.current.avgR > 0) {
        ctx.save();
        ctx.strokeStyle = 'rgba(56,189,248,0.5)';
        ctx.setLineDash([5, 6]);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(CX, CY, lastEvalRef.current.avgR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Draw stroke segments with live heat color
      const pts = pointsRef.current;
      if (pts.length > 1) {
        const refR = startRRef.current || Math.hypot(pts[0].x - CX, pts[0].y - CY);
        ctx.lineWidth = 7;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let i = 1; i < pts.length; i++) {
          const prev = pts[i - 1];
          const cur = pts[i];
          const curR = Math.hypot(cur.x - CX, cur.y - CY);
          const err = Math.min(1, (Math.abs(curR - refR) / Math.max(45, refR)) * 3.0);
          ctx.strokeStyle = `hsl(${errToHue(err)}, 90%, 58%)`;
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(cur.x, cur.y);
          ctx.stroke();
        }
      }

      // Draw start dot while drawing
      if (pts.length > 0 && drawingRef.current) {
        ctx.fillStyle = 'rgba(255,255,255,0.55)';
        ctx.beginPath();
        ctx.arc(pts[0].x, pts[0].y, 5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Center dot
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(CX, CY, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    },
    [showGuide]
  );

  useEffect(() => {
    paintScene(score !== null);
  }, [showGuide, paintScene, score]);

  const getPt = (e: React.PointerEvent<HTMLCanvasElement>): Pt => {
    const r = e.currentTarget.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * LOGICAL_W,
      y: ((e.clientY - r.top) / r.height) * LOGICAL_H,
    };
  };

  // Fill angular buckets along a segment so fast mouse movements never leave fake gaps
  const recordSegment = (prev: Pt, cur: Pt) => {
    const a1 = Math.atan2(prev.y - CY, prev.x - CX);
    const a2 = Math.atan2(cur.y - CY, cur.x - CX);
    const da = normalizeDelta(a2 - lastAngleRef.current);
    sweptAngleRef.current += da;
    lastAngleRef.current = a2;

    const segSweep = normalizeDelta(a2 - a1);
    const steps = Math.max(1, Math.ceil(Math.abs(segSweep) / ((Math.PI * 2) / BUCKET_COUNT)));
    for (let i = 0; i <= steps; i++) {
      const ang = a1 + (segSweep * i) / steps;
      bucketsRef.current.add(getBucket(ang));
    }
    lastDistSumRef.current += Math.hypot(cur.x - CX, cur.y - CY);
  };

  const evaluate = (): EvalResult => {
    const pts = pointsRef.current;
    if (pts.length < 4) {
      return { pct: 0, avgR: 0, valid: false, msg: 'Hold and drag all the way around the center dot!' };
    }

    // Resample evenly along arc length so speed variations (pausing in one spot) don't skew the score
    let totalLen = 0;
    const cumLen: number[] = [0];
    for (let i = 1; i < pts.length; i++) {
      totalLen += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
      cumLen.push(totalLen);
    }

    const sampleCount = 128;
    const dists: number[] = [];
    let j = 0;
    for (let s = 0; s < sampleCount; s++) {
      const target = (s / (sampleCount - 1)) * totalLen;
      while (j < cumLen.length - 2 && cumLen[j + 1] < target) j++;
      const seg = cumLen[j + 1] - cumLen[j];
      const t = seg > 0 ? (target - cumLen[j]) / seg : 0;
      const sx = pts[j].x + (pts[j + 1].x - pts[j].x) * t;
      const sy = pts[j].y + (pts[j + 1].y - pts[j].y) * t;
      dists.push(Math.hypot(sx - CX, sy - CY));
    }

    const avgR = dists.reduce((a, b) => a + b, 0) / dists.length;
    const minR = Math.min(...dists);
    if (avgR < 40) {
      return { pct: 0, avgR, valid: false, msg: 'Too tiny! Draw a bigger circle around the dot.' };
    }
    if (minR < 16) {
      return { pct: 0, avgR, valid: false, msg: 'Draw around the dot, not through it!' };
    }

    const coverage = bucketsRef.current.size / BUCKET_COUNT;
    const absSweepDeg = (Math.abs(sweptAngleRef.current) * 180) / Math.PI;
    if (coverage < 0.8 || absSweepDeg < 290) {
      return { pct: 0, avgR, valid: false, msg: 'Keep going until you close the loop around the dot!' };
    }

    // Measure radial deviation from best-fit radius centered at the dot
    const relErr = dists.reduce((sum, d) => sum + Math.abs(d - avgR) / avgR, 0) / dists.length;
    const startEndGap = Math.hypot(pts[0].x - pts[pts.length - 1].x, pts[0].y - pts[pts.length - 1].y);
    const gapPenalty = Math.max(0, (startEndGap / avgR - 0.18) * 18);
    const overLapPenalty = absSweepDeg > 410 ? Math.min(25, (absSweepDeg - 410) * 0.15) : 0;
    const coverageFactor = Math.min(1, coverage / 0.94);

    const raw = (1 - relErr * 1.9) * 100 * coverageFactor - gapPenalty - overLapPenalty;
    const pct = Math.max(0, Math.min(100, Number(raw.toFixed(1))));

    const msg =
      pct >= 96
        ? 'UNREAL. Are you a compass?'
        : pct >= 90
        ? 'Shockingly clean circle!'
        : pct >= 80
        ? 'Solid freehand skills.'
        : pct >= 60
        ? 'A lovable potato.'
        : 'Abstract art detected.';
    return { pct, avgR, valid: true, msg };
  };

  const onDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const c = canvasRef.current;
    if (!c) return;
    try {
      c.setPointerCapture(e.pointerId);
    } catch {
      // Ignore pointer capture quirks on some browsers
    }
    const startPt = getPt(e);
    const dist = Math.hypot(startPt.x - CX, startPt.y - CY);
    if (dist < 18) {
      setStatus('Start further out from the center dot!');
      return;
    }

    drawingRef.current = true;
    setIsDrawing(true);
    pointsRef.current = [startPt];
    bucketsRef.current = new Set([getBucket(Math.atan2(startPt.y - CY, startPt.x - CX))]);
    sweptAngleRef.current = 0;
    lastAngleRef.current = Math.atan2(startPt.y - CY, startPt.x - CX);
    lastDistSumRef.current = dist;
    liveErrSumRef.current = 0;
    startRRef.current = dist;
    lastEvalRef.current = null;
    setScore(null);
    setLivePct(100);
    setStatus('Keep going smoothly around the dot...');
    paintScene(false);
  };

  const onMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const p = getPt(e);
    const prev = pointsRef.current[pointsRef.current.length - 1];
    if (Math.hypot(p.x - prev.x, p.y - prev.y) < 1.5) return;

    pointsRef.current.push(p);
    recordSegment(prev, p);

    const refR = startRRef.current;
    const curR = Math.hypot(p.x - CX, p.y - CY);
    const err = Math.min(1, (Math.abs(curR - refR) / Math.max(45, refR)) * 3.0);

    // Paint incremental segment smoothly
    const c = canvasRef.current;
    const ctx = c?.getContext('2d');
    if (c && ctx) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.strokeStyle = `hsl(${errToHue(err)}, 90%, 58%)`;
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(prev.x, prev.y);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
      ctx.restore();
    }

    const now = performance.now();
    const avgR = lastDistSumRef.current / pointsRef.current.length;
    liveErrSumRef.current += Math.abs(curR - avgR) / Math.max(30, avgR);
    if (now - lastLiveUpdateRef.current > 45) {
      lastLiveUpdateRef.current = now;
      const meanErr = liveErrSumRef.current / Math.max(1, pointsRef.current.length - 1);
      setLivePct(Math.max(0, Math.min(100, Number(((1 - meanErr * 1.9) * 100).toFixed(1)))));
    }

    if (pointsRef.current.length % 6 === 0) {
      playTone(240 + (1 - err) * 420, 0.045, 'sine', 0.025);
    }
  };

  const finishStroke = () => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    setIsDrawing(false);
    setLivePct(null);

    const res = evaluate();
    lastEvalRef.current = res;
    if (res.valid) {
      setScore(res.pct);
      setStatus(res.msg);
      paintScene(true);
      if (res.pct > best) {
        setBest(res.pct);
        saveStorage('circle_best', res.pct);
        sfx.success();
      } else {
        sfx.snap();
      }
    } else {
      setScore(null);
      setStatus(res.msg);
      paintScene(false);
      sfx.fail();
    }
  };

  const clear = () => {
    drawingRef.current = false;
    setIsDrawing(false);
    pointsRef.current = [];
    bucketsRef.current.clear();
    lastEvalRef.current = null;
    setScore(null);
    setLivePct(null);
    setStatus('Draw a circle around the center dot!');
    paintScene(false);
  };

  const displayPct = isDrawing ? livePct : score;
  const pctColor =
    displayPct === null
      ? '#ffffff'
      : displayPct >= 90
      ? '#34d399'
      : displayPct >= 75
      ? '#facc15'
      : displayPct >= 50
      ? '#fb923c'
      : '#f87171';

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 text-center">
      <h1 className="font-display text-3xl md:text-4xl font-bold">Draw a Perfect Circle</h1>
      <p className="text-slate-600 text-sm mt-1 mb-5">{status}</p>

      <div className="relative rounded-3xl overflow-hidden bg-slate-950 border-2 border-slate-800 shadow-2xl mx-auto max-w-[680px]">
        <canvas
          ref={canvasRef}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={finishStroke}
          onPointerCancel={finishStroke}
          onLostPointerCapture={finishStroke}
          className="w-full aspect-[680/460] block touch-none cursor-crosshair select-none"
        />
        {displayPct !== null && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="px-4 py-1.5 rounded-2xl -translate-y-10 sm:-translate-y-12">
              <div
                className="font-mono text-4xl sm:text-5xl font-extrabold drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]"
                style={{ color: pctColor }}
              >
                {displayPct.toFixed(1)}%
              </div>
              {!isDrawing && (
                <div className="text-xs font-bold text-white/85 drop-shadow mt-0.5">
                  Best: {best.toFixed(1)}%
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <p className="text-[11px] text-slate-400 mt-2.5">
        {score !== null
          ? 'Cyan dashed ring = ideal circle at your average radius.'
          : 'Tip: Start anywhere outside the dot and loop smoothly back to your starting spot.'}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3 mt-3">
        <button
          onClick={() => setShowGuide((g) => !g)}
          className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold"
        >
          {showGuide ? 'Hide Guide Ring' : 'Show Guide Ring'}
        </button>
        <button
          onClick={clear}
          className="px-4 py-2 rounded-xl bg-[#111318] text-white text-xs font-bold flex items-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Clear
        </button>
        <span className="px-3 py-2 rounded-xl bg-emerald-50 text-emerald-800 font-mono text-xs font-bold">
          Personal Best: {best.toFixed(1)}%
        </span>
        {(score !== null || best > 0) && (
          <ShareButton
            label={`Share ${(score ?? best).toFixed(1)}%`}
            text={`I drew a ${(score ?? best).toFixed(1)}% circle on oddblox.fun! Can you beat it?`}
          />
        )}
      </div>
    </div>
  );
};

export default PerfectCircle;
